var Bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qh=0,pc=1,eu=2;var $r=1,Ta=2,Gs=3,zi=0,Ht=1,On=2,Qi=0,Hi=1,es=2,mc=3,gc=4,tu=5;var ts=100,nu=101,iu=102,su=103,ru=104,ou=200,au=201,lu=202,cu=203,xc=204,_c=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Xo=0,Yo=1,qo=2,ws=3,Zo=4,$o=5,Jo=6,Ko=7,yc=0,yu=1,vu=2,si=0,vc=1,Mc=2,Sc=3,Jr=4,Ec=5,bc=6,wc=7;var Tc=300,ns=301,Vs=302,Aa=303,Ra=304,rn=1e3,ei=1001,jo=1002,qt=1003,Mu=1004;var Kr=1005;var fn=1006,Ca=1007;var vi=1008;var xn=1009,Ac=1010,Rc=1011,Ws=1012,Pa=1013,qn=1014,zn=1015,Zn=1016,Ia=1017,Da=1018,is=1020,Cc=35902,Pc=35899,Ic=1021,Dc=1022,$n=1023,gi=1026,Mi=1027,La=1028,Na=1029,ki=1030,Ua=1031;var Fa=1033,jr=33776,Qr=33777,eo=33778,to=33779,Ba=35840,Oa=35841,za=35842,Ha=35843,ka=36196,Ga=37492,Va=37496,Wa=37488,Xa=37489,no=37490,Ya=37491,qa=37808,Za=37809,$a=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,io=36285,dl=36286;var pr=2300,Qo=2301,Vo=2302,nc=2303,ic=2400,sc=2401,rc=2402;var Su=3200;var fl=0,Eu=1,Jn="",lt="srgb",mr="srgb-linear",gr="linear",Mt="srgb";var Wo=7680;var bu=519,wu=512,Tu=513,Au=514,Lc=515,Ru=516,Cu=517,Nc=518,Uc=519,Fc=35044;var Bc="300 es",Fn=2e3,Ts=2001;function $d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=xr("canvas");return i.style.display="block",i}var dh={},As=null;function _r(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Iu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Iu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Iu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in dh||(dh[e]=!0,Qe(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu={[Xo]:Xo,[qo]:Jo,[Zo]:Zo,[ws]:$o,[Yo]:Yo,[Jo]:qo,[Ko]:Ko,[$o]:ws},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,hr=Math.PI/180,Rs=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Oc(i,e){return(i%e+e)%e}function Kd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jd(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Qd(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function ef(i,e=1){return e-Math.abs(Oc(i,e*2)-e)}function tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rf(i,e){return i+Math.random()*(e-i)}function of(i){return i*(.5-Math.random())}function af(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lf(i){return i*hr}function cf(i){return i*Rs}function hf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function uf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function df(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),m=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kc(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zt={DEG2RAD:hr,RAD2DEG:Rs,generateUUID:Si,clamp:ct,euclideanModulo:Oc,mapLinear:Kd,inverseLerp:jd,lerp:ur,damp:Qd,pingpong:ef,smoothstep:tf,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:of,seededRandom:af,degToRad:lf,radToDeg:cf,isPowerOfTwo:hf,ceilPowerOfTwo:uf,floorPowerOfTwo:zc,setQuaternionFromProperEuler:df,normalize:kc,denormalize:Hc},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],m=r[o+0],p=r[o+1],d=r[o+2],M=r[o+3];if(f!==M||l!==m||c!==p||h!==d){let u=l*m+c*p+h*d+f*M;u<0&&(m=-m,p=-p,d=-d,M=-M,u=-u);let g=1-a;if(u<.9995){let y=Math.acos(u),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+m*a,c=c*g+p*a,h=h*g+d*a,f=f*g+M*a}else{l=l*g+m*a,c=c*g+p*a,h=h*g+d*a,f=f*g+M*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],m=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*f+l*p-c*m,e[t+1]=l*d+h*m+c*f-a*p,e[t+2]=c*d+h*p+a*m-l*f,e[t+3]=h*d-a*f-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),m=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=m*h*f+c*p*d,this._y=c*p*f-m*h*d,this._z=c*h*d+m*p*f,this._w=c*h*f-m*p*d;break;case"YXZ":this._x=m*h*f+c*p*d,this._y=c*p*f-m*h*d,this._z=c*h*d-m*p*f,this._w=c*h*f+m*p*d;break;case"ZXY":this._x=m*h*f-c*p*d,this._y=c*p*f+m*h*d,this._z=c*h*d+m*p*f,this._w=c*h*f-m*p*d;break;case"ZYX":this._x=m*h*f-c*p*d,this._y=c*p*f+m*h*d,this._z=c*h*d-m*p*f,this._w=c*h*f+m*p*d;break;case"YZX":this._x=m*h*f+c*p*d,this._y=c*p*f+m*h*d,this._z=c*h*d-m*p*f,this._w=c*h*f-m*p*d;break;case"XZY":this._x=m*h*f-c*p*d,this._y=c*p*f-m*h*d,this._z=c*h*d+m*p*f,this._w=c*h*f+m*p*d;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],m=n+a+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new B,ph=new Zt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],m=n[2],p=n[5],d=n[8],M=s[0],u=s[3],g=s[6],y=s[1],S=s[4],v=s[7],A=s[2],E=s[5],_=s[8];return r[0]=o*M+a*y+l*A,r[3]=o*u+a*S+l*E,r[6]=o*g+a*v+l*_,r[1]=c*M+h*y+f*A,r[4]=c*u+h*S+f*E,r[7]=c*g+h*v+f*_,r[2]=m*M+p*y+d*A,r[5]=m*u+p*S+d*E,r[8]=m*g+p*v+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,m=a*l-h*r,p=c*r-o*l,d=t*f+n*m+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=m*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new it,mh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var mt=ff();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=xr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pf=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var mf=0,Nl=new B,pn=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=fn,o=vi,a=$n,l=xn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Si(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Tc;pn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],m=l[1],p=l[5],d=l[9],M=l[2],u=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(f-M)<.01&&Math.abs(d-u)<.01){if(Math.abs(h+m)<.1&&Math.abs(f+M)<.1&&Math.abs(d+u)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(p+1)/2,A=(g+1)/2,E=(h+m)/4,_=(f+M)/4,x=(d+u)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=_/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=x/r),this.set(n,s,r,t),this}let y=Math.sqrt((u-d)*(u-d)+(f-M)*(f-M)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(u-d)/y,this.y=(f-M)/y,this.z=(m-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,m,p,d,M,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,m,p,d,M,u)}set(e,t,n,s,r,o,a,l,c,h,f,m,p,d,M,u){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=m,g[3]=p,g[7]=d,g[11]=M,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let m=o*h,p=o*f,d=a*h,M=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=m-M*c,t[9]=-a*l,t[2]=M-m*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*h,p=l*f,d=c*h,M=c*f;t[0]=m+M*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=M+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*h,p=l*f,d=c*h,M=c*f;t[0]=m-M*a,t[4]=-o*f,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=M-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*h,p=o*f,d=a*h,M=a*f;t[0]=l*h,t[4]=d*c-p,t[8]=m*c+M,t[1]=l*f,t[5]=M*c+m,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,p=o*c,d=a*l,M=a*c;t[0]=l*h,t[4]=M-m*f,t[8]=d*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+d,t[10]=m-M*f}else if(e.order==="XZY"){let m=o*l,p=o*c,d=a*l,M=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=m*f+M,t[5]=o*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=a*h,t[10]=M*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,xf)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),wi.crossVectors(n,Tn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),wi.crossVectors(n,Tn)),wi.normalize(),fo.crossVectors(Tn,wi),s[0]=wi.x,s[4]=fo.x,s[8]=Tn.x,s[1]=wi.y,s[5]=fo.y,s[9]=Tn.y,s[2]=wi.z,s[6]=fo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],m=n[9],p=n[13],d=n[2],M=n[6],u=n[10],g=n[14],y=n[3],S=n[7],v=n[11],A=n[15],E=s[0],_=s[4],x=s[8],D=s[12],T=s[1],C=s[5],L=s[9],b=s[13],P=s[2],H=s[6],F=s[10],N=s[14],Y=s[3],O=s[7],Z=s[11],V=s[15];return r[0]=o*E+a*T+l*P+c*Y,r[4]=o*_+a*C+l*H+c*O,r[8]=o*x+a*L+l*F+c*Z,r[12]=o*D+a*b+l*N+c*V,r[1]=h*E+f*T+m*P+p*Y,r[5]=h*_+f*C+m*H+p*O,r[9]=h*x+f*L+m*F+p*Z,r[13]=h*D+f*b+m*N+p*V,r[2]=d*E+M*T+u*P+g*Y,r[6]=d*_+M*C+u*H+g*O,r[10]=d*x+M*L+u*F+g*Z,r[14]=d*D+M*b+u*N+g*V,r[3]=y*E+S*T+v*P+A*Y,r[7]=y*_+S*C+v*H+A*O,r[11]=y*x+S*L+v*F+A*Z,r[15]=y*D+S*b+v*N+A*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],m=e[10],p=e[14],d=e[3],M=e[7],u=e[11],g=e[15],y=l*p-c*m,S=a*p-c*f,v=a*m-l*f,A=o*p-c*h,E=o*m-l*h,_=o*f-a*h;return t*(M*y-u*S+g*v)-n*(d*y-u*A+g*E)+s*(d*S-M*A+g*_)-r*(d*v-M*E+u*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],m=e[10],p=e[11],d=e[12],M=e[13],u=e[14],g=e[15],y=t*a-n*o,S=t*l-s*o,v=t*c-r*o,A=n*l-s*a,E=n*c-r*a,_=s*c-r*l,x=h*M-f*d,D=h*u-m*d,T=h*g-p*d,C=f*u-m*M,L=f*g-p*M,b=m*g-p*u,P=y*b-S*L+v*C+A*T-E*D+_*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=(a*b-l*L+c*C)*H,e[1]=(s*L-n*b-r*C)*H,e[2]=(M*_-u*E+g*A)*H,e[3]=(m*E-f*_-p*A)*H,e[4]=(l*T-o*b-c*D)*H,e[5]=(t*b-s*T+r*D)*H,e[6]=(u*v-d*_-g*S)*H,e[7]=(h*_-m*v+p*S)*H,e[8]=(o*L-a*T+c*x)*H,e[9]=(n*T-t*L-r*x)*H,e[10]=(d*E-M*v+g*y)*H,e[11]=(f*v-h*E-p*y)*H,e[12]=(a*D-o*C-l*x)*H,e[13]=(t*C-n*D+s*x)*H,e[14]=(M*S-d*A-u*y)*H,e[15]=(h*A-f*S+m*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,m=r*c,p=r*h,d=r*f,M=o*h,u=o*f,g=a*f,y=l*c,S=l*h,v=l*f,A=n.x,E=n.y,_=n.z;return s[0]=(1-(M+g))*A,s[1]=(p+v)*A,s[2]=(d-S)*A,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(m+g))*E,s[6]=(u+y)*E,s[7]=0,s[8]=(d+S)*_,s[9]=(u-y)*_,s[10]=(1-(m+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),d,M;if(l)d=r/(o-r),M=o*r/(o-r);else if(a===Fn)d=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ts)d=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),m=-(t+e)/(t-e),p=-(n+s)/(n-s),d,M;if(l)d=1/(o-r),M=o/(o-r);else if(a===Fn)d=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ts)d=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new B,Gn=new ot,gf=new B(0,0,0),xf=new B(1,1,1),wi=new B,fo=new B,Tn=new B,xh=new ot,_h=new Zt,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],m=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,yh=new B,ls=new Zt,ci=new ot,po=new B,js=new B,yf=new B,vf=new Zt,vh=new B(1,0,0),Mh=new B(0,1,0),Sh=new B(0,0,1),Eh={type:"added"},Mf={type:"removed"},cs={type:"childadded",child:null},Ul={type:"childremoved",child:null},Pt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Pn,n=new Zt,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new it}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(js,po,this.up):ci.lookAt(po,js,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ci),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mf),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),m=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pt.DEFAULT_UP=new B(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let u=t.getJointPose(M,n),g=this._getHandJoint(c,M);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Oc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fl(o,r,e+1/3),this.g=Fl(o,r,e),this.b=Fl(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return mt.workingToColorSpace(nn.copy(this),e),Math.round(ct(nn.r*255,0,255))*65536+Math.round(ct(nn.g*255,0,255))*256+Math.round(ct(nn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=lt){mt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(mo);let n=ur(Ti.h,mo.h,t),s=ur(Ti.s,mo.s,t),r=ur(Ti.l,mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new De;De.NAMES=Nu;var Mr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new B,hi=new B,Bl=new B,ui=new B,hs=new B,us=new B,bh=new B,Ol=new B,zl=new B,Hl=new B,kl=new Dt,Gl=new Dt,Vl=new Dt,pi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),hi.subVectors(n,t),Bl.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(hi),l=Vn.dot(Bl),c=hi.dot(hi),h=hi.dot(Bl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(c*l-a*h)*m,d=(o*h-a*l)*m;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return kl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),hi.subVectors(e,t),Vn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Ol.subVectors(e,n);let l=hs.dot(Ol),c=us.dot(Ol);if(l<=0&&c<=0)return t.copy(n);zl.subVectors(e,s);let h=hs.dot(zl),f=us.dot(zl);if(h>=0&&f<=h)return t.copy(s);let m=l*f-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(hs,o);Hl.subVectors(e,r);let p=hs.dot(Hl),d=us.dot(Hl);if(d>=0&&p<=d)return t.copy(r);let M=p*c-l*d;if(M<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(us,a);let u=h*d-p*f;if(u<=0&&f-h>=0&&p-d>=0)return bh.subVectors(r,s),a=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(bh,a);let g=1/(u+M+m);return o=M*g,a=m*g,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),xo.subVectors(this.max,Qs),ds.subVectors(e.a,Qs),fs.subVectors(e.b,Qs),ps.subVectors(e.c,Qs),Ai.subVectors(fs,ds),Ri.subVectors(ps,fs),Xi.subVectors(ds,ps);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return!Wl(t,ds,fs,ps,xo)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,ds,fs,ps,xo))?!1:(_o.crossVectors(Ai,Ri),t=[_o.x,_o.y,_o.z],Wl(t,ds,fs,ps,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new B,new B,new B,new B,new B,new B,new B,new B],Wn=new B,go=new ti,ds=new B,fs=new B,ps=new B,Ai=new B,Ri=new B,Xi=new B,Qs=new B,xo=new B,_o=new B,Yi=new B;function Wl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ot=new B,yo=new Ce,Ef=0,gt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kc(e,this.array)}};var Sr=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bf=new ti,er=new B,Xl=new B,ni=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Xl)),this.expandByPoint(er.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wf=0,Un=new ot,Yl=new Pt,ms=new B,An=new ti,tr=new ti,Yt=new B,dt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?Er:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(An.min,tr.min),An.expandByPoint(Yt),Yt.addVectors(An.max,tr.max),An.expandByPoint(Yt)):(An.expandByPoint(tr.min),An.expandByPoint(tr.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Yt.add(ms)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new B,l[D]=new B;let h=new B,f=new B,m=new B,p=new Ce,d=new Ce,M=new Ce,u=new B,g=new B;function y(D,T,C){c[D]=c[T]=c[C]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,T),m.fromBufferAttribute(n,C),p.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),M.fromBufferAttribute(r,C),f.sub(h),m.sub(h),d.sub(p),M.sub(p);let L=1/(d.x*M.y-M.x*d.y);isFinite(L)&&(u.copy(f).multiplyScalar(M.y).addScaledVector(m,-d.y).multiplyScalar(L),g.copy(m).multiplyScalar(d.x).addScaledVector(f,-M.x).multiplyScalar(L),a[D].add(u),a[T].add(u),a[C].add(u),l[D].add(g),l[T].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,T=S.length;D<T;++D){let C=S[D],L=C.start,b=C.count;for(let P=L,H=L+b;P<H;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new B,A=new B,E=new B,_=new B;function x(D){E.fromBufferAttribute(s,D),_.copy(E);let T=a[D];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),A.crossVectors(_,T);let L=A.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,L)}for(let D=0,T=n.count;D<T;++D)c[D]&&x(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let m=0,p=e.count;m<p;m+=3){let d=e.getX(m+0),M=e.getX(m+1),u=e.getX(m+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,m=new c.constructor(l.length*h),p=0,d=0;for(let M=0,u=l.length;M<u;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let g=0;g<h;g++)m[d++]=c[p++]}return new gt(m,h,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let m=c[h],p=e(m,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,m=c.length;f<m;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let m=0,p=f.length;m<p;m++)h.push(f[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new B,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kc(e,this.data.array)}},ql=new B,Tf=new B,Af=new it,Rn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rf=0,Yn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Hi,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,nr=new B,xs=new B,_s=new B,ys=new Ce,ir=new Ce,Uu=new ot,vo=new B,sr=new B,Mo=new B,Th=new Ce,Zl=new Ce,Ah=new Ce,Ji=class extends Pt{constructor(e=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ds(n,3,0,!1)),gs.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;So(vo.set(-.5,-.5,0),_s,o,xs,s,r),So(sr.set(.5,-.5,0),_s,o,xs,s,r),So(Mo.set(.5,.5,0),_s,o,xs,s,r),Th.set(0,0),Zl.set(1,0),Ah.set(1,1);let a=e.ray.intersectTriangle(vo,sr,Mo,!1,nr);if(a===null&&(So(sr.set(-.5,.5,0),_s,o,xs,s,r),Zl.set(0,1),a=e.ray.intersectTriangle(vo,Mo,sr,!1,nr),a===null))return;let l=e.ray.origin.distanceTo(nr);l<e.near||l>e.far||t.push({distance:l,point:nr.clone(),uv:pi.getInterpolation(nr,vo,sr,Mo,Th,Zl,Ah,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function So(i,e,t,n,s,r){ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*ys.x-s*ys.y,ir.y=s*ys.x+r*ys.y):ir.copy(ys),i.copy(e),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(Uu)}var fi=new B,$l=new B,Eo=new B,bo=new B,Ii=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),bo.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=bo.dot(this.direction),l=-bo.dot(Eo),c=bo.lengthSq(),h=Math.abs(1-o*o),f,m,p,d;if(h>0)if(f=o*l-a,m=o*a-l,d=r*h,f>=0)if(m>=-d)if(m<=d){let M=1/h;f*=M,m*=M,p=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m<=-d?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c):m<=d?(f=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($l).addScaledVector(Eo,m),p}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-m.z)*f,l=(e.max.z-m.z)*f):(a=(e.max.z-m.z)*f,l=(e.min.z-m.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,m=e.y-o.y,p=e.z-o.z,d=t.x-o.x,M=t.y-o.y,u=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),A=Math.abs(c),E=Math.abs(h),_,x,D,T,C,L,b,P,H,F,N,Y;if(v>=A&&v>=E?(D=l,L=f,H=d,Y=g,l>=0?(_=c,x=h,T=m,C=p,b=M,P=u,F=y,N=S):(_=h,x=c,T=p,C=m,b=u,P=M,F=S,N=y)):A>=E?(D=c,L=m,H=M,Y=y,c>=0?(_=h,x=l,T=p,C=f,b=u,P=d,F=S,N=g):(_=l,x=h,T=f,C=p,b=d,P=u,F=g,N=S)):(D=h,L=p,H=u,Y=S,h>=0?(_=l,x=c,T=f,C=m,b=d,P=M,F=g,N=y):(_=c,x=l,T=m,C=f,b=M,P=d,F=y,N=g)),D===0)return null;let O=_/D,Z=x/D,V=1/D,ie=T-O*L,Q=C-Z*L,G=b-O*H,ee=P-Z*H,le=F-O*Y,me=N-Z*Y,q=le*ee-me*G,pe=ie*me-Q*le,Be=G*Q-ee*ie;if(s){if(q<0||pe<0||Be<0)return null}else if((q<0||pe<0||Be<0)&&(q>0||pe>0||Be>0))return null;let se=q+pe+Be;if(se===0)return null;let Ie=V*(q*L+pe*H+Be*Y);return(se>0?Ie<0:Ie>0)?null:this.at(Ie/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ls=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rh=new ot,qi=new Ii,wo=new ni,Ch=new B,To=new B,Ao=new B,Ro=new B,Jl=new B,Co=new B,Ph=new B,Po=new B,ve=class extends Pt{constructor(e=new dt,t=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Jl.fromBufferAttribute(f,e),o?Co.addScaledVector(Jl,h):Co.addScaledVector(Jl.sub(t),h))}t.add(Co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(wo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(wo,Ch)===null||qi.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,M=m.length;d<M;d++){let u=m[d],g=o[u.materialIndex],y=Math.max(u.start,p.start),S=Math.min(a.count,Math.min(u.start+u.count,p.start+p.count));for(let v=y,A=S;v<A;v+=3){let E=a.getX(v),_=a.getX(v+1),x=a.getX(v+2);s=Io(this,g,e,n,c,h,f,E,_,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let u=d,g=M;u<g;u+=3){let y=a.getX(u),S=a.getX(u+1),v=a.getX(u+2);s=Io(this,o,e,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,M=m.length;d<M;d++){let u=m[d],g=o[u.materialIndex],y=Math.max(u.start,p.start),S=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let v=y,A=S;v<A;v+=3){let E=v,_=v+1,x=v+2;s=Io(this,g,e,n,c,h,f,E,_,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let u=d,g=M;u<g;u+=3){let y=u,S=u+1,v=u+2;s=Io(this,o,e,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Cf(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,To),i.getVertexPosition(l,Ao),i.getVertexPosition(c,Ro);let h=Cf(i,e,t,n,To,Ao,Ro,Ph);if(h){let f=new B;pi.getBarycoord(Ph,To,Ao,Ro,f),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,f,new Ce)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,f,new Ce)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new B,materialIndex:0};pi.getNormal(To,Ao,Ro,m.normal),h.face=m,h.barycoord=f}return h}var wr=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=qt,h=qt,f,m){super(null,o,a,l,c,h,s,r,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new ot,Ih=new ot,Do=[],Dh=new ti,Pf=new ot,rr=new ve,or=new ni,In=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Dh.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),or.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Ih.multiplyMatrices(n,vs),rr.matrixWorld=Ih,rr.raycast(e,Do);for(let o=0,a=Do.length;o<a;o++){let l=Do[o];l.instanceId=r,l.object=this,t.push(l)}Do.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,La,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zi=new ni,If=new Ce(.5,.5),Lo=new B,Di=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],m=r[6],p=r[7],d=r[8],M=r[9],u=r[10],g=r[11],y=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,g-d,A-y).normalize(),s[1].setComponents(c+o,p+h,g+d,A+y).normalize(),s[2].setComponents(c+a,p+f,g+M,A+S).normalize(),s[3].setComponents(c-a,p-f,g-M,A-S).normalize(),n)s[4].setComponents(l,m,u,v).normalize(),s[5].setComponents(c-l,p-m,g-u,A-v).normalize();else if(s[4].setComponents(c-l,p-m,g-u,A-v).normalize(),t===Fn)s[5].setComponents(c+l,p+m,g+u,A+v).normalize();else if(t===Ts)s[5].setComponents(l,m,u,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=If.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new ot,ia=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xi=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sa=new B,ra=new B,Nh=new ot,ar=new Ii,No=new ni,Kl=new B,Uh=new B,Us=class extends Pt{constructor(e=new dt,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sa.fromBufferAttribute(t,s-1),ra.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sa.distanceTo(ra);e.setAttribute("lineDistance",new _t(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Nh.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let M=p,u=d-1;M<u;M+=c){let g=h.getX(M),y=h.getX(M+1),S=Uo(this,e,ar,l,g,y,M);S&&t.push(S)}if(this.isLineLoop){let M=h.getX(d-1),u=h.getX(p),g=Uo(this,e,ar,l,M,u,d-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let M=p,u=d-1;M<u;M+=c){let g=Uo(this,e,ar,l,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){let M=Uo(this,e,ar,l,d-1,p,d-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),t.distanceSqToSegment(sa,ra,Kl,Uh)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kl);if(!(c<e.near||c>e.far))return{distance:c,point:Uh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new B,Bh=new B,Tr=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fh.fromBufferAttribute(t,s),Bh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(Bh);e.setAttribute("lineDistance",new _t(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var on=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new ot,oc=new Ii,Fo=new ni,Bo=new B,mn=class extends Pt{constructor(e=new dt,t=new on){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Oh.copy(s).invert(),oc.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=m,M=p;d<M;d++){let u=c.getX(d);Bo.fromBufferAttribute(f,u),zh(Bo,u,l,s,e,t,this)}}else{let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=m,M=p;d<M;d++)Bo.fromBufferAttribute(f,d),zh(Bo,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zh(i,e,t,n,s,r,o){let a=oc.distanceSqToPoint(i);if(a<t){let l=new B;oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ar=class extends pn{constructor(e=[],t=ns,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wt=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends pn{constructor(e,t,n=qn,s,r,o,a=qt,l=qt,c,h=gi,f=1){if(h!==gi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends _i{constructor(e,t=qn,n=ns,s,r,o=qt,a=qt,l,c=gi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ke=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],m=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function d(M,u,g,y,S,v,A,E,_,x,D){let T=v/_,C=A/x,L=v/2,b=A/2,P=E/2,H=_+1,F=x+1,N=0,Y=0,O=new B;for(let Z=0;Z<F;Z++){let V=Z*C-b;for(let ie=0;ie<H;ie++){let Q=ie*T-L;O[M]=Q*y,O[u]=V*S,O[g]=P,c.push(O.x,O.y,O.z),O[M]=0,O[u]=0,O[g]=E>0?1:-1,h.push(O.x,O.y,O.z),f.push(ie/_),f.push(1-Z/x),N+=1}}for(let Z=0;Z<x;Z++)for(let V=0;V<_;V++){let ie=m+V+H*Z,Q=m+V+H*(Z+1),G=m+(V+1)+H*(Z+1),ee=m+(V+1)+H*Z;l.push(ie,Q,ee),l.push(Q,G,ee),Y+=6}a.addGroup(p,Y,D),p+=Y,m+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rt=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],m=[],p=[],d=0,M=[],u=n/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2));function y(){let v=new B,A=new B,E=0,_=(t-e)/n;for(let x=0;x<=r;x++){let D=[],T=x/r,C=T*(t-e)+e;for(let L=0;L<=s;L++){let b=L/s,P=b*l+a,H=Math.sin(P),F=Math.cos(P);A.x=C*H,A.y=-T*n+u,A.z=C*F,f.push(A.x,A.y,A.z),v.set(H,_,F).normalize(),m.push(v.x,v.y,v.z),p.push(b,1-T),D.push(d++)}M.push(D)}for(let x=0;x<s;x++)for(let D=0;D<r;D++){let T=M[D][x],C=M[D+1][x],L=M[D+1][x+1],b=M[D][x+1];(e>0||D!==0)&&(h.push(T,C,b),E+=3),(t>0||D!==r-1)&&(h.push(C,L,b),E+=3)}c.addGroup(g,E,0),g+=E}function S(v){let A=d,E=new Ce,_=new B,x=0,D=v===!0?e:t,T=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,u*T,0),m.push(0,T,0),p.push(.5,.5),d++;let C=d;for(let L=0;L<=s;L++){let P=L/s*l+a,H=Math.cos(P),F=Math.sin(P);_.x=D*F,_.y=u*T,_.z=D*H,f.push(_.x,_.y,_.z),m.push(0,T,0),E.x=H*.5+.5,E.y=F*.5*T+.5,p.push(E.x,E.y),d++}for(let L=0;L<s;L++){let b=A+L,P=C+L;v===!0?h.push(P,P+1,b):h.push(P+1,P,b),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class i extends Rt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oa=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new B,v=new B,A=new B;for(let E=0;E<t.length;E+=3)p(t[E+0],S),p(t[E+1],v),p(t[E+2],A),l(S,v,A,y)}function l(y,S,v,A){let E=A+1,_=[];for(let x=0;x<=E;x++){_[x]=[];let D=y.clone().lerp(v,x/E),T=S.clone().lerp(v,x/E),C=E-x;for(let L=0;L<=C;L++)L===0&&x===E?_[x][L]=D:_[x][L]=D.clone().lerp(T,L/C)}for(let x=0;x<E;x++)for(let D=0;D<2*(E-x)-1;D++){let T=Math.floor(D/2);D%2===0?(m(_[x][T+1]),m(_[x+1][T]),m(_[x][T])):(m(_[x][T+1]),m(_[x+1][T+1]),m(_[x+1][T]))}}function c(y){let S=new B;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new B;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=u(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(v,1-A)}d(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],A=o[y+4],E=Math.max(S,v,A),_=Math.min(S,v,A);E>.9&&_<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function p(y,S){let v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function d(){let y=new B,S=new B,v=new B,A=new B,E=new Ce,_=new Ce,x=new Ce;for(let D=0,T=0;D<r.length;D+=9,T+=6){y.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),E.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),x.set(o[T+4],o[T+5]),A.copy(y).add(S).add(v).divideScalar(3);let C=u(A);M(E,T+0,y,C),M(_,T+2,S,C),M(x,T+4,v,C)}}function M(y,S,v,A){A<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=A/2/Math.PI+.5)}function u(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Pr=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,p=(o-h)/m;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new ot;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ct(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ct(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*h-p*f+this.aX,c=m*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},aa=class extends Fs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;m*=h,p*=h,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Hh=new B,kh=new B,jl=new Gc,Ql=new Gc,ec=new Gc,Bn=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kh.subVectors(s[0],s[1]).add(s[0]),c=kh);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(m),p),u=Math.pow(m.distanceToSquared(h),p);M<1e-4&&(M=1),d<1e-4&&(d=M),u<1e-4&&(u=M),jl.initNonuniformCatmullRom(c.x,f.x,m.x,h.x,d,M,u),Ql.initNonuniformCatmullRom(c.y,f.y,m.y,h.y,d,M,u),ec.initNonuniformCatmullRom(c.z,f.z,m.z,h.z,d,M,u)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,f.x,m.x,h.x,this.tension),Ql.initCatmullRom(c.y,f.y,m.y,h.y,this.tension),ec.initCatmullRom(c.z,f.z,m.z,h.z,this.tension));return n.set(jl.calc(l),Ql.calc(l),ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Df(i,e){let t=1-i;return t*t*e}function Lf(i,e){return 2*(1-i)*i*e}function Nf(i,e){return i*i*e}function dr(i,e,t,n){return Df(i,e)+Lf(i,t)+Nf(i,n)}function Uf(i,e){let t=1-i;return t*t*t*e}function Ff(i,e){let t=1-i;return 3*t*t*i*e}function Bf(i,e){return 3*(1-i)*i*i*e}function Of(i,e){return i*i*i*e}function fr(i,e,t,n,s){return Uf(i,e)+Ff(i,t)+Bf(i,n)+Of(i,s)}var Ir=class extends Dn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Dn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y),fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends Dn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Dn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Dn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends Dn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,l.x,c.x,h.x,f.x),Gh(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:Bn,CubicBezierCurve:Ir,CubicBezierCurve3:la,EllipseCurve:Fs,LineCurve:Dr,LineCurve3:ca,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Nr,SplineCurve:Ur}),ua=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fr=class extends ua{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Lr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ir(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Fs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class extends Fr{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function zf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let m=t;m<s;m+=t){let p=i[m],d=i[m+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Br(r,o,t,a,l,c,0),o}function Fu(i,e,t,n,s){let r;if(s===tp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vh(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(zr(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Nt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$f(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kf(i,n,s,r):Hf(i)){e.push(l.i,i.i,c.i),zr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gf(Ki(i),e),Br(i,e,t,n,s,r,2)):o===2&&Vf(i,e,t,n,s,r):Br(Ki(i),e,t,n,s,r,1);break}}}function Hf(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),m=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=m&&d.y>=f&&d.y<=p&&lr(s,a,r,l,o,c,d.x,d.y)&&Nt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function kf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,m=o.y,p=Math.min(a,l,c),d=Math.min(h,f,m),M=Math.max(a,l,c),u=Math.max(h,f,m),g=ac(p,d,e,t,n),y=ac(M,u,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=y;){if(S.x>=p&&S.x<=M&&S.y>=d&&S.y<=u&&S!==s&&S!==o&&lr(a,h,l,f,c,m,S.x,S.y)&&Nt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=M&&v.y>=d&&v.y<=u&&v!==s&&v!==o&&lr(a,h,l,f,c,m,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=M&&S.y>=d&&S.y<=u&&S!==s&&S!==o&&lr(a,h,l,f,c,m,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=M&&v.y>=d&&v.y<=u&&v!==s&&v!==o&&lr(a,h,l,f,c,m,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&Ou(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function Vf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jf(o,a)){let l=zu(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Br(o,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kf(c))}s.sort(Xf);for(let r=0;r<s.length;r++)t=Yf(s[r],t);return t}function Xf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yf(i,e){let t=qf(i,e);if(!t)return e;let n=zu(t,i);return Ki(n,n.next),Ki(t,t.next)}function qf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Bu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Zf(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Zf(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function $f(i,e,t,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ac(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bu(i,e,t,n,s,r,o,a)}function jf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qf(i,e)&&(Or(i,e)&&Or(e,i)&&ep(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Os(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function Ou(i,e,t,n){let s=zo(Nt(i,e,t)),r=zo(Nt(i,e,n)),o=zo(Nt(t,n,i)),a=zo(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Oo(i,t,e)||r===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function Qf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ou(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function ep(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vh(i,e,t,n){let s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cc=class{static triangulate(e,t,n=2){return zf(e,t,n)}},$i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wh(e),Xh(n,e);let o=e.length;t.forEach(Wh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xh(n,t[l]);let a=cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Li=class i extends dt{constructor(e=new Bs([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:np,S,v=!1,A,E,_,x;if(g){S=g.getSpacedPoints(h),v=!0,m=!1;let j=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,j),E=new B,_=new B,x=new B}m||(u=0,p=0,d=0,M=0);let D=a.extractPoints(c),T=D.shape,C=D.holes;if(!$i.isClockWise(T)){T=T.reverse();for(let j=0,R=C.length;j<R;j++){let W=C[j];$i.isClockWise(W)&&(C[j]=W.reverse())}}function b(j){let W=10000000000000001e-36,te=j[0];for(let ce=1;ce<=j.length;ce++){let we=ce%j.length,Se=j[we],Ne=Se.x-te.x,He=Se.y-te.y,Je=Ne*Ne+He*He,X=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(te.x),Math.abs(te.y)),_e=W*X*X;if(Je<=_e){j.splice(we,1),ce--;continue}te=Se}}b(T),C.forEach(b);let P=C.length,H=T;for(let j=0;j<P;j++){let R=C[j];T=T.concat(R)}function F(j,R,W){return R||tt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(R,W)}let N=T.length;function Y(j,R,W){let te,ce,we,Se=j.x-R.x,Ne=j.y-R.y,He=W.x-j.x,Je=W.y-j.y,X=Se*Se+Ne*Ne,_e=Se*Je-Ne*He;if(Math.abs(_e)>Number.EPSILON){let je=Math.sqrt(X),at=Math.sqrt(He*He+Je*Je),Me=R.x-Ne/je,z=R.y+Se/je,ge=W.x-Je/at,ye=W.y+He/at,U=((ge-Me)*Je-(ye-z)*He)/(Se*Je-Ne*He);te=Me+Se*U-j.x,ce=z+Ne*U-j.y;let w=te*te+ce*ce;if(w<=2)return new Ce(te,ce);we=Math.sqrt(w/2)}else{let je=!1;Se>Number.EPSILON?He>Number.EPSILON&&(je=!0):Se<-Number.EPSILON?He<-Number.EPSILON&&(je=!0):Math.sign(Ne)===Math.sign(Je)&&(je=!0),je?(te=-Ne,ce=Se,we=Math.sqrt(X)):(te=Se,ce=Ne,we=Math.sqrt(X/2))}return new Ce(te/we,ce/we)}let O=[];for(let j=0,R=H.length,W=R-1,te=j+1;j<R;j++,W++,te++)W===R&&(W=0),te===R&&(te=0),O[j]=Y(H[j],H[W],H[te]);let Z=[],V,ie=O.concat();for(let j=0,R=P;j<R;j++){let W=C[j];V=[];for(let te=0,ce=W.length,we=ce-1,Se=te+1;te<ce;te++,we++,Se++)we===ce&&(we=0),Se===ce&&(Se=0),V[te]=Y(W[te],W[we],W[Se]);Z.push(V),ie=ie.concat(V)}let Q;if(u===0)Q=$i.triangulateShape(H,C);else{let j=[],R=[];for(let W=0;W<u;W++){let te=W/u,ce=p*Math.cos(te*Math.PI/2),we=d*Math.sin(te*Math.PI/2)+M;for(let Se=0,Ne=H.length;Se<Ne;Se++){let He=F(H[Se],O[Se],we);pe(He.x,He.y,-ce),te===0&&j.push(He)}for(let Se=0,Ne=P;Se<Ne;Se++){let He=C[Se];V=Z[Se];let Je=[];for(let X=0,_e=He.length;X<_e;X++){let je=F(He[X],V[X],we);pe(je.x,je.y,-ce),te===0&&Je.push(je)}te===0&&R.push(Je)}}Q=$i.triangulateShape(j,R)}let G=Q.length,ee=d+M;for(let j=0;j<N;j++){let R=m?F(T[j],ie[j],ee):T[j];v?(_.copy(A.normals[0]).multiplyScalar(R.x),E.copy(A.binormals[0]).multiplyScalar(R.y),x.copy(S[0]).add(_).add(E),pe(x.x,x.y,x.z)):pe(R.x,R.y,0)}for(let j=1;j<=h;j++)for(let R=0;R<N;R++){let W=m?F(T[R],ie[R],ee):T[R];v?(_.copy(A.normals[j]).multiplyScalar(W.x),E.copy(A.binormals[j]).multiplyScalar(W.y),x.copy(S[j]).add(_).add(E),pe(x.x,x.y,x.z)):pe(W.x,W.y,f/h*j)}for(let j=u-1;j>=0;j--){let R=j/u,W=p*Math.cos(R*Math.PI/2),te=d*Math.sin(R*Math.PI/2)+M;for(let ce=0,we=H.length;ce<we;ce++){let Se=F(H[ce],O[ce],te);pe(Se.x,Se.y,f+W)}for(let ce=0,we=C.length;ce<we;ce++){let Se=C[ce];V=Z[ce];for(let Ne=0,He=Se.length;Ne<He;Ne++){let Je=F(Se[Ne],V[Ne],te);v?pe(Je.x,Je.y+S[h-1].y,S[h-1].x+W):pe(Je.x,Je.y,f+W)}}}le(),me();function le(){let j=s.length/3;if(m){let R=0,W=N*R;for(let te=0;te<G;te++){let ce=Q[te];Be(ce[2]+W,ce[1]+W,ce[0]+W)}R=h+u*2,W=N*R;for(let te=0;te<G;te++){let ce=Q[te];Be(ce[0]+W,ce[1]+W,ce[2]+W)}}else{for(let R=0;R<G;R++){let W=Q[R];Be(W[2],W[1],W[0])}for(let R=0;R<G;R++){let W=Q[R];Be(W[0]+N*h,W[1]+N*h,W[2]+N*h)}}n.addGroup(j,s.length/3-j,0)}function me(){let j=s.length/3,R=0;q(H,R),R+=H.length;for(let W=0,te=C.length;W<te;W++){let ce=C[W];q(ce,R),R+=ce.length}n.addGroup(j,s.length/3-j,1)}function q(j,R){let W=j.length;for(;--W>=0;){let te=W,ce=W-1;ce<0&&(ce=j.length-1);for(let we=0,Se=h+u*2;we<Se;we++){let Ne=N*we,He=N*(we+1),Je=R+te+Ne,X=R+ce+Ne,_e=R+ce+He,je=R+te+He;se(Je,X,_e,je)}}}function pe(j,R,W){l.push(j),l.push(R),l.push(W)}function Be(j,R,W){Ie(j),Ie(R),Ie(W);let te=s.length/3,ce=y.generateTopUV(n,s,te-3,te-2,te-1);$(ce[0]),$(ce[1]),$(ce[2])}function se(j,R,W,te){Ie(j),Ie(R),Ie(te),Ie(R),Ie(W),Ie(te);let ce=s.length/3,we=y.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);$(we[0]),$(we[1]),$(we[3]),$(we[1]),$(we[2]),$(we[3])}function Ie(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function $(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ip(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new i(n,e.options)}},np={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],m=e[s*3],p=e[s*3+1],d=e[s*3+2],M=e[r*3],u=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-f),new Ce(m,1-d),new Ce(M,1-g)]:[new Ce(a,1-l),new Ce(h,1-f),new Ce(p,1-d),new Ce(u,1-g)]}};function ip(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ln=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,m=t/l,p=[],d=[],M=[],u=[];for(let g=0;g<h;g++){let y=g*m-o;for(let S=0;S<c;S++){let v=S*f-r;d.push(v,-y,0),M.push(0,0,1),u.push(S/a),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;p.push(S,v,E),p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(M,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $t=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,m=new B,p=[],d=[],M=[],u=[];for(let g=0;g<=n;g++){let y=[],S=g/n,v=o+S*a,A=e*Math.cos(v),E=Math.sqrt(e*e-A*A),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let D=x/t,T=s+D*r;f.x=-E*Math.cos(T),f.y=A,f.z=E*Math.sin(T),d.push(f.x,f.y,f.z),m.copy(f).normalize(),M.push(m.x,m.y,m.z),u.push(D+_,1-S),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let S=h[g][y+1],v=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&p.push(S,v,E),(g!==n-1||l<Math.PI)&&p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(M,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ji=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],m=new B,p=new B,d=new B;for(let M=0;M<=n;M++){let u=o+M/n*a;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(e+t*Math.cos(u))*Math.cos(y),p.y=(e+t*Math.cos(u))*Math.sin(y),p.z=t*Math.sin(u),c.push(p.x,p.y,p.z),m.x=e*Math.cos(y),m.y=e*Math.sin(y),d.subVectors(p,m).normalize(),h.push(d.x,d.y,d.z),f.push(g/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let u=1;u<=s;u++){let g=(s+1)*M+u-1,y=(s+1)*(M-1)+u-1,S=(s+1)*(M-1)+u,v=(s+1)*M+u;l.push(g,y,v),l.push(y,S,v)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ii=class i extends dt{constructor(e=new Nr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Ce,h=new B,f=[],m=[],p=[],d=[];M(),this.setIndex(d),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2));function M(){for(let S=0;S<t;S++)u(S);u(r===!1?t:0),y(),g()}function u(S){h=e.getPointAt(S/t,h);let v=o.normals[S],A=o.binormals[S];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,x=Math.sin(_),D=-Math.cos(_);l.x=D*v.x+x*A.x,l.y=D*v.y+x*A.y,l.z=D*v.z+x*A.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let A=(s+1)*(S-1)+(v-1),E=(s+1)*S+(v-1),_=(s+1)*S+v,x=(s+1)*(S-1)+v;d.push(A,E,x),d.push(E,_,x)}}function y(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yh(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var ml={clone:ss,merge:ln},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},da=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fa=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=e,a=2*t-n;break;case rc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=e,l=2*n-t;break;case rc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),M=d*d,u=M*d,g=-m*u+2*m*M-m*d,y=(1+m)*u+(-1.5-2*m)*M+(-.5+m)*d+1,S=(-1-p)*u+(1.5+p)*M+.5*d,v=p*u-p*M;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+S*o[l+A]+v*o[f+A];return r}},ga=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*h;return r}},xa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_a=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-t)/(s-t),M=1-d;for(let u=0;u!==a;++u)r[u]=o[c+u]*M+o[l+u]*d;return r}let m=a*2,p=e-1;for(let d=0;d!==a;++d){let M=o[c+d],u=o[l+d],g=p*m+d*2,y=f[g],S=f[g+1],v=e*m+d*2,A=h[v],E=h[v+1],_=lp(n,t,y,A,s);r[d]=Hu(_,M,S,E,u)}return r}};function Hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ap(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function lp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Hu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ap(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ho(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ho(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ho(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,m=f-n,p=f+n;for(let d=0;d!==n;++d){let M=t[f+d];if(M!==t[m+d]||M!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,m=o*n;for(let p=0;p!==n;++p)t[m+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Qo;var Ui=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=pr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var va=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="number";var Ma=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="vector";var Ea=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,m=c.length;f<m;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new Ea,ba=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tc=new ot,$h=new B,Jh=new B,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new B,Go=new Zt,Qn=new B,Vr=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Go,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ko,Go,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new B,Kh=new Ce,jh=new Ce,sn=class extends Vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hc=class extends Gr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xr=class extends Vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends Gr{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,Es=1,Hs=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ss,Es,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ss,Es,e,t);r.layers=this.layers,this.add(r);let o=new sn(Ss,Es,e,t);o.layers=this.layers,this.add(o);let a=new sn(Ss,Es,e,t);a.layers=this.layers,this.add(a);let l=new sn(Ss,Es,e,t);l.layers=this.layers,this.add(l);let c=new sn(Ss,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,m,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},wa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",cp=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",hp="[^"+Wc.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Xc),dp=/(WCOD+)?/.source.replace("WCOD",hp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),mp=new RegExp("^"+up+dp+fp+pp+"$"),gp=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(e){let t=mp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=dc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var qr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ks=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Zr=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Yc(i,e,t,n){let s=xp(n);switch(t){case Ic:return i*e;case La:return i*e/s.components*s.byteLength;case Na:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case Ua:return i*e*2/s.components*s.byteLength;case Dc:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Fa:return i*e*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case za:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ga:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case no:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case xn:case Ac:return{byteLength:1,components:1};case Ws:case Rc:case Zn:return{byteLength:2,components:1};case Ia:case Da:return{byteLength:2,components:4};case qn:case Pa:case zn:return{byteLength:4,components:1};case Cc:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,d)=>p.start-d.start);let m=0;for(let p=1;p<f.length;p++){let d=f[m],M=f[p];M.start<=d.start+d.count+1?d.count=Math.max(d.count,M.start+M.count-d.start):(++m,f[m]=M)}f.length=m+1;for(let p=0,d=f.length;p<d;p++){let M=f[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,vm=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,$0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Ep,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Dp,begin_vertex:Lp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:kp,color_fragment:Gp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:Xp,common:Yp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Zp,displacementmap_vertex:$p,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:em,envmap_common_pars_fragment:tm,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:dm,lights_pars_begin:fm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:_m,lights_physical_fragment:ym,lights_physical_pars_fragment:vm,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:Em,lightprobes_pars_fragment:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Dm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Bm,morphtarget_pars_vertex:Om,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:km,normal_pars_fragment:Gm,normal_pars_vertex:Vm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:$m,opaque_fragment:Jm,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:e0,dithering_pars_fragment:t0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:o0,shadowmask_pars_fragment:a0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:v0,worldpos_vertex:M0,background_vert:S0,background_frag:E0,backgroundCube_vert:b0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:A0,depth_vert:R0,depth_frag:C0,distance_vert:P0,distance_frag:I0,equirect_vert:D0,equirect_frag:L0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:B0,meshlambert_vert:O0,meshlambert_frag:z0,meshmatcap_vert:H0,meshmatcap_frag:k0,meshnormal_vert:G0,meshnormal_frag:V0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:q0,meshtoon_vert:Z0,meshtoon_frag:$0,points_vert:J0,points_frag:K0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:eg,sprite_frag:tg},Ge={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},oi={basic:{uniforms:ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ln([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ln([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new De(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ln([Ge.points,Ge.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ln([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ln([Ge.common,Ge.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ln([Ge.sprite,Ge.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:ln([Ge.common,Ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:ln([Ge.lights,Ge.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var gl={r:0,b:0,g:0},ng=new ot,hd=new it;hd.set(-1,0,0,0,1,0,0,0,1);function ig(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,l,c,h=null,f=0,m=null;function p(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=e.get(S,v)}return S}function d(y){let S=!1,v=p(y);v===null?u(o,a):v&&v.isColor&&(u(v,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,S){let v=p(S);v&&v.isCubeTexture?(c===void 0&&(c=new ve(new ke(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ss(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Mt,(h!==v||f!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ve(new Ln(2,2),new an({name:"BackgroundMaterial",uniforms:ss(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,S){y.getRGB(gl,Vc(i)),t.buffers.color.setClear(gl.r,gl.g,gl.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,u(o,a)},render:d,addToRenderList:M,dispose:g}}function sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(C,L,b,P,H){let F=!1,N=f(C,P,b,L);r!==N&&(r=N,c(r.object)),F=p(C,P,b,H),F&&d(C,P,b,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(C,L,b,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,b,P){let H=P.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let N=C.isInstancedMesh===!0?C.id:0,Y=F[N];Y===void 0&&(Y={},F[N]=Y);let O=Y[b.id];O===void 0&&(O={},Y[b.id]=O);let Z=O[H];return Z===void 0&&(Z=m(l()),O[H]=Z),Z}function m(C){let L=[],b=[],P=[];for(let H=0;H<t;H++)L[H]=0,b[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:b,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,L,b,P){let H=r.attributes,F=L.attributes,N=0,Y=b.getAttributes();for(let O in Y)if(Y[O].location>=0){let V=H[O],ie=F[O];if(ie===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),V===void 0||V.attribute!==ie||ie&&V.data!==ie.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function d(C,L,b,P){let H={},F=L.attributes,N=0,Y=b.getAttributes();for(let O in Y)if(Y[O].location>=0){let V=F[O];V===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let ie={};ie.attribute=V,V&&V.data&&(ie.data=V.data),H[O]=ie,N++}r.attributes=H,r.attributesNum=N,r.index=P}function M(){let C=r.newAttributes;for(let L=0,b=C.length;L<b;L++)C[L]=0}function u(C){g(C,0)}function g(C,L){let b=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;b[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),H[C]!==L&&(i.vertexAttribDivisor(C,L),H[C]=L)}function y(){let C=r.newAttributes,L=r.enabledAttributes;for(let b=0,P=L.length;b<P;b++)L[b]!==C[b]&&(i.disableVertexAttribArray(b),L[b]=0)}function S(C,L,b,P,H,F,N){N===!0?i.vertexAttribIPointer(C,L,b,H,F):i.vertexAttribPointer(C,L,b,P,H,F)}function v(C,L,b,P){M();let H=P.attributes,F=b.getAttributes(),N=L.defaultAttributeValues;for(let Y in F){let O=F[Y];if(O.location>=0){let Z=H[Y];if(Z===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let V=Z.normalized,ie=Z.itemSize,Q=e.get(Z);if(Q===void 0)continue;let G=Q.buffer,ee=Q.type,le=Q.bytesPerElement,me=ee===i.INT||ee===i.UNSIGNED_INT||Z.gpuType===Pa;if(Z.isInterleavedBufferAttribute){let q=Z.data,pe=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Be=Z.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)g(O.location+se,q.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<O.locationSize;se++)u(O.location+se);i.bindBuffer(i.ARRAY_BUFFER,G);for(let se=0;se<O.locationSize;se++)S(O.location+se,ie/O.locationSize,ee,V,pe*le,(Be+ie/O.locationSize*se)*le,me)}else{if(Z.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)g(O.location+q,Z.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let q=0;q<O.locationSize;q++)u(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<O.locationSize;q++)S(O.location+q,ie/O.locationSize,ee,V,ie*le,ie/O.locationSize*q*le,me)}}else if(N!==void 0){let V=N[Y];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}y()}function A(){D();for(let C in n){let L=n[C];for(let b in L){let P=L[b];for(let H in P){let F=P[H];for(let N in F)h(F[N].object),delete F[N];delete P[H]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let b in L){let P=L[b];for(let H in P){let F=P[H];for(let N in F)h(F[N].object),delete F[N];delete P[H]}}delete n[C.id]}function _(C){for(let L in n){let b=n[L];for(let P in b){let H=b[P];if(H[C.id]===void 0)continue;let F=H[C.id];for(let N in F)h(F[N].object),delete F[N];delete H[C.id]}}}function x(C){for(let L in n){let b=n[L],P=C.isInstancedMesh===!0?C.id:0,H=b[P];if(H!==void 0){for(let F in H){let N=H[F];for(let Y in N)h(N[Y].object),delete N[Y];delete H[F]}delete b[P],Object.keys(b).length===0&&delete n[L]}}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:u,disableUnusedAttributes:y}}function rg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let p=0;p<h;p++)m+=c[p];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==$n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let x=_===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==xn&&_!==zn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:E}}function ag(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||n!==0||s;return s=m,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){t=h(f,m,0)},this.setState=function(f,m,p){let d=f.clippingPlanes,M=f.clipIntersection,u=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!u)r?h(null):c();else{let y=r?0:n,S=y*4,v=g.clippingState||null;l.value=v,v=h(d,m,S,p);for(let A=0;A!==S;++A)v[A]=t[A];g.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,m,p,d){let M=f!==null?f.length:0,u=null;if(M!==0){if(u=l.value,d!==!0||u===null){let g=p+M*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(u===null||u.length<g)&&(u=new Float32Array(g));for(let S=0,v=p;S!==M;++S,v+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(u,v),u[v+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,u}}var oo=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Qi});r.uniforms.tEquirect.value=t;let o=new ve(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=fn),new Hs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gu=256,lg=3,cg=20,ud=256,dd=16,hg=3,ug=new B,dg=new De,Ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new ve(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ug}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(dg));let u=new Hs(n,s,h);return u.position.copy(a),u.update(l,e),l.autoClear=f,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,zc(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===Vs?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vu(e,!1,!1),n=Math.log2(e)-lg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ns||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fg(),this._integrationMaterial=pg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vu(i,e,t){return new oo(i,{minFilter:vi,generateMipmaps:e,type:Zn,colorSpace:mr,depthBuffer:t})}function ao(i,e,t){return new an({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Ht,blending:Qi,depthTest:!1,depthWrite:!1})}function fg(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function pg(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function mg(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function Wu(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xu(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,p=!1){return m==null?null:p?o(m):r(m)}function r(m){if(m&&m.isTexture){let p=m.mapping;if(p===Aa||p===Ra)if(e.has(m)){let d=e.get(m).texture;return a(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let M=new oo(d.height);return M.fromEquirectangularTexture(i,m),e.set(m,M),m.addEventListener("dispose",c),a(M.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let p=m.mapping,d=p===Aa||p===Ra,M=p===ns||p===Vs;if(d||M){let u=t.get(m),g=u!==void 0?u.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Ys(i)),u=d?n.fromEquirectangular(m,u):n.fromCubemap(m,u),u.texture.pmremVersion=m.pmremVersion,t.set(m,u),u.texture;if(u!==void 0)return u.texture;{let y=m.image;return d&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Ys(i)),u=d?n.fromEquirectangular(m):n.fromCubemap(m),u.texture.pmremVersion=m.pmremVersion,t.set(m,u),m.addEventListener("dispose",h),u.texture):null}}}return m}function a(m,p){return p===Aa?m.mapping=ns:p===Ra&&(m.mapping=Vs),m}function l(m){let p=0,d=6;for(let M=0;M<d;M++)m[M]!==void 0&&p++;return p===d}function c(m){let p=m.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(m){let p=m.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let u in d.attributes)e.remove(d.attributes[u]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let M=r.get(d);M&&(e.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(d){let M=d.attributes;for(let u in M)e.update(M[u],i.ARRAY_BUFFER)}function f(d){let M=d.index,u=d.attributes.position,g=0;if(u===void 0)return;let y=M!==null?M.array.length:u.array.length/3-1,S=u.count>=65535?Er:Sr,v=new S(Math.ceil(y/3)*6,1),A=v.array;if(M!==null){let _=M.array;g=M.version;for(let x=0,D=0;x<y;x+=3){let T=_[x+0],C=_[x+1],L=_[x+2];A[D++]=T,A[D++]=C,A[D++]=C,A[D++]=L,A[D++]=L,A[D++]=T}}else{g=u.version;for(let _=0,x=0;_<y;_+=3){let D=_+0,T=_+1,C=_+2;A[x++]=D,A[x++]=T,A[x++]=T,A[x++]=C,A[x++]=C,A[x++]=D}}v.version=g;let E=r.get(d);E&&e.remove(E),r.set(d,v)}function m(d){let M=r.get(d);if(M){let u=d.index;u!==null&&M.version<u.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:m,dispose:p}}function yg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,f*o,p),t.update(m,n,p))}function h(f,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,p);let M=0;for(let u=0;u<p;u++)M+=m[u];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==f){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),M===!0&&(S=3);let v=a.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*f),_=new yr(E,v,A,f);_.type=zn,_.needsUpdate=!0;let x=S*4;for(let T=0;T<f;T++){let C=u[T],L=g[T],b=y[T],P=v*A*4*T;for(let H=0;H<C.count;H++){let F=H*x;p===!0&&(s.fromBufferAttribute(C,H),E[P+F+0]=s.x,E[P+F+1]=s.y,E[P+F+2]=s.z,E[P+F+3]=0),d===!0&&(s.fromBufferAttribute(L,H),E[P+F+4]=s.x,E[P+F+5]=s.y,E[P+F+6]=s.z,E[P+F+7]=0),M===!0&&(s.fromBufferAttribute(b,H),E[P+F+8]=s.x,E[P+F+9]=s.y,E[P+F+10]=s.z,E[P+F+11]=b.itemSize===4?s.w:1)}}m={count:f,texture:_,size:new Ce(v,A)},n.set(a,m),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Sg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,m=e.get(c,f);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return m}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Eg={[vc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function bg(i,e,t,n,s,r){let o=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ve(h,f),p=new Xr(-1,1,1,-1,0,1),d=null,M=null,u=!1,g,y=null,S=[],v=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let _=0;_<S.length;_++){let x=S[_];x.setSize&&x.setSize(A,E)}},this.setEffects=function(A){S=A,v=S.length>0&&S[0].isRenderPass===!0;let E=o.width,_=o.height;S.length>0&&a===null&&(a=new Cn(E,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(E,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&S.some(D=>D.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new _i(E,_),r===!0&&(c.format=Mi,c.type=is)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let D=0;D<S.length;D++){let T=S[D];T.setSize&&T.setSize(E,_),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(A,E){if(u||A.toneMapping===si&&S.length===0)return!1;if(y=E,E!==null){let _=E.width,x=E.height;(o.width!==_||o.height!==x)&&this.setSize(_,x)}return v===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=si,!0},this.hasRenderPass=function(){return v},this.end=function(A,E){A.toneMapping=g,u=!0;let _=o,x=a;for(let D=0;D<S.length;D++){let T=S[D];T.enabled!==!1&&(T.render(A,x,_,E),T.needsSwap!==!1&&(_=x,x=x===a?l:a))}if(d!==A.outputColorSpace||M!==A.toneMapping){d=A.outputColorSpace,M=A.toneMapping,f.defines={},mt.getTransfer(d)===Mt&&(f.defines.SRGB_TRANSFER="");let D=Eg[M];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(m,p),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var fd=new pn,pd=new _i(1,1),md=new Rr(1),gd=new yr,xd=new na,_d=new Ar,Yu=[],qu=[],Zu=new Float32Array(16),$u=new Float32Array(9),Ju=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Gt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Gt(t,n)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Gt(t,n)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Uc,i.needsUpdate=!0),i}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(pd):r=fd,t.setTexture2D(e||r,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(md):r=_d,t.setTextureCube(e||r,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function Wg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Lg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Bg;case 36295:return Og;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Xg(i,e){i.uniform1fv(this.addr,e)}function Yg(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zg(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kg(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jg(i,e){i.uniform1iv(this.addr,e)}function Qg(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function ox(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(pd):o=fd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ax(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function lx(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(md):o=_d;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cx(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gd,r[o])}function hx(i){switch(i){case 5126:return Xg;case 35664:return Yg;case 35665:return qg;case 35666:return Zg;case 35674:return $g;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}var $c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wg(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hx(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function ux(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),o=qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ku(t,c===void 0?new $c(a,i,e):new Jc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Kc(a),Ku(t,f)),t=f}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ux(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dx=37297,fx=0;function px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qu=new it;function mx(i){mt._getMatrix(Qu,mt.workingColorSpace,i);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(e),a)}else return r}function gx(i,e){let t=mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xx={[vc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[Jr]:"ACESFilmic",[bc]:"AgX",[wc]:"Neutral",[Ec]:"Custom"};function _x(i,e){let t=xx[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new B;function yx(){mt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(Ex,bx)}function bx(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(wx,Tx)}function Tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ax={[$r]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Rx(i){return Ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[Vs]:"ENVMAP_MODE_REFRACTION"};function Px(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[yc]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Px(t),f=Dx(t),m=vx(t),p=Mx(r),d=s.createProgram(),M,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),M.length>0&&(M+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),u.length>0&&(u+=`
`)):(M=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),u=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ht.tonemapping_pars_fragment:"",t.toneMapping!==si?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=jc(o),o=td(o,t),o=nd(o,t),a=jc(a),a=td(a,t),a=nd(a,t),o=id(o),a=id(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,u=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=g+M+o,S=g+u+a,v=ju(s,s.VERTEX_SHADER,y),A=ju(s,s.FRAGMENT_SHADER,S);s.attachShader(d,v),s.attachShader(d,A),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(v)||"",b=s.getShaderInfoLog(A)||"",P=C.trim(),H=L.trim(),F=b.trim(),N=!0,Y=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,A);else{let O=ed(s,v,"vertex"),Z=ed(s,A,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+O+`
`+Z)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(H===""||F==="")&&(Y=!1);Y&&(T.diagnostics={runnable:N,programLog:P,vertexShader:{log:H,prefix:M},fragmentShader:{log:F,prefix:u}})}s.deleteShader(v),s.deleteShader(A),_=new Xs(s,d),x=Sx(s,d)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(d,dx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=A,this}var Nx=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=Nx++,this.code=e,this.usedTimes=0}};function Ux(i){return i===ki||i===no||i===io}function Fx(i,e,t,n,s,r){let o=new vr,a=new Qc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,x,D,T,C,L){let b=T.fog,P=C.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||H,F),Y=m[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=Z!==void 0?Z.length:0,ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let Q,G,ee,le;if(Y){let Fe=oi[Y];Q=Fe.vertexShader,G=Fe.fragmentShader}else{Q=_.vertexShader,G=_.fragmentShader;let Fe=a.getVertexShaderStage(_),ut=a.getFragmentShaderStage(_);a.update(_,Fe,ut),ee=Fe.id,le=ut.id}let me=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),pe=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,se=!!_.map,Ie=!!_.matcap,$=!!N,j=$&&N.isPMREMTexture===!0,R=!!_.aoMap,W=!!_.lightMap,te=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,we=!!_.displacementMap,Se=!!_.emissiveMap,Ne=!!_.metalnessMap,He=!!_.roughnessMap,Je=_.anisotropy>0,X=_.clearcoat>0,_e=_.diffuseRoughness>0,je=_.dispersion>0,at=_.retroreflectivity>0,Me=_.iridescence>0,z=_.sheen>0,ge=_.transmission>0,ye=Je&&!!_.anisotropyMap,U=X&&!!_.clearcoatMap,w=X&&!!_.clearcoatNormalMap,J=X&&!!_.clearcoatRoughnessMap,xe=_e&&!!_.diffuseRoughnessMap,ue=Me&&!!_.iridescenceMap,Te=Me&&!!_.iridescenceThicknessMap,Ee=z&&!!_.sheenColorMap,ne=z&&!!_.sheenRoughnessMap,he=!!_.specularMap,be=!!_.specularColorMap,k=!!_.specularIntensityMap,de=ge&&!!_.transmissionMap,oe=ge&&!!_.thicknessMap,Pe=!!_.gradientMap,Ae=!!_.alphaMap,Le=_.alphaTest>0,Ye=!!_.alphaHash,nt=!!_.extensions,Re=si;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Re=i.toneMapping);let Xe=j?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,et={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:G,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:pe,instancingColor:pe&&C.instanceColor!==null,instancingMorph:pe&&C.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:Ie,envMap:$,envMapMode:$&&N.mapping,envMapPMREM:j,envMapMaxLod:j?Xe.length-1:null,envMapSize:j?Xe[0].width:null,aoMap:R,lightMap:W,bumpMap:te,normalMap:ce,displacementMap:we,emissiveMap:Se,normalMapObjectSpace:ce&&_.normalMapType===Eu,normalMapTangentSpace:ce&&_.normalMapType===fl,packedNormalMap:ce&&_.normalMapType===fl&&Ux(_.normalMap.format),metalnessMap:Ne,roughnessMap:He,anisotropy:Je,anisotropyMap:ye,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:_e,diffuseRoughnessMap:xe,dispersion:je,retroreflection:at,iridescence:Me,iridescenceMap:ue,iridescenceThicknessMap:Te,sheen:z,sheenColorMap:Ee,sheenRoughnessMap:ne,specularMap:he,specularColorMap:be,specularIntensityMap:k,transmission:ge,transmissionMap:de,thicknessMap:oe,gradientMap:Pe,opaque:_.transparent===!1&&_.blending===Hi&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Le,alphaHash:Ye,combine:_.combine,mapUv:se&&p(_.map.channel),aoMapUv:R&&p(_.aoMap.channel),lightMapUv:W&&p(_.lightMap.channel),bumpMapUv:te&&p(_.bumpMap.channel),normalMapUv:ce&&p(_.normalMap.channel),displacementMapUv:we&&p(_.displacementMap.channel),emissiveMapUv:Se&&p(_.emissiveMap.channel),metalnessMapUv:Ne&&p(_.metalnessMap.channel),roughnessMapUv:He&&p(_.roughnessMap.channel),anisotropyMapUv:ye&&p(_.anisotropyMap.channel),clearcoatMapUv:U&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(_.sheenRoughnessMap.channel),specularMapUv:he&&p(_.specularMap.channel),specularColorMapUv:be&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:de&&p(_.transmissionMap.channel),thicknessMapUv:oe&&p(_.thicknessMap.channel),alphaMapUv:Ae&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ce||Je),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(se||Ae),fog:!!b,useFog:_.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ie,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===On,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function M(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)x.push(D),x.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(u(x,_),g(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function u(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let x=m[_.type],D;if(x){let T=oi[x];D=ml.clone(T.uniforms)}else D=_.uniforms;return D}function S(_,x){let D=h.get(x);return D!==void 0?++D.usedTimes:(D=new Lx(i,x,_,s),c.push(D),h.set(x,D)),D}function v(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:E}}function Bx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function a(m,p,d,M,u,g){let y=i[e];return y===void 0?(y={id:m.id,object:m,geometry:p,material:d,materialVariant:o(m),groupOrder:M,renderOrder:m.renderOrder,z:u,group:g},i[e]=y):(y.id=m.id,y.object=m,y.geometry=p,y.material=d,y.materialVariant=o(m),y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=u,y.group=g),e++,y}function l(m,p,d,M,u,g,y){y.reversedDepth===!0&&(u=-u);let S=a(m,p,d,M,u,g);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):t.push(S)}function c(m,p,d,M,u,g){let y=a(m,p,d,M,u,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):t.unshift(y)}function h(m,p){t.length>1&&t.sort(m||Ox),n.length>1&&n.sort(p||rd),s.length>1&&s.sort(p||rd)}function f(){for(let m=e,p=i.length;m<p;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new De};break;case"SpotLight":t={position:new B,direction:new B,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gx=0;function Vx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wx(i){let e=new Hx,t=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ot,o=new ot;function a(c){let h=0,f=0,m=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,d=0,M=0,u=0,g=0,y=0,S=0,v=0,A=0,E=0,_=0,x=0,D=0,T=0;c.sort(Vx);for(let L=0,b=c.length;L<b;L++){let P=c[L],H=P.color,F=P.intensity,N=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ki?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*F,f+=H.g*F,m+=H.b*F;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],F);T++}else if(P.isSunLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[d]=V,n.sunShadowMap[d]=Y;let ie=Z.getViewportCount();for(let Q=0;Q<ie;Q++)n.sunShadowMatrix[M+Q]=Z.getMatrix(Q),n.sunShadowCascade[M+Q]=Z._cascadeData[Q];M+=ie,d++}n.sun[p]=O,p++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=P.shadow.matrix,A++}n.directional[u]=O,u++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(H).multiplyScalar(F),O.distance=N,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[y]=O;let Z=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,Z.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[y]=Z.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=Y,_++}y++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(H).multiplyScalar(F),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=O,S++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let Z=P.shadow,V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=O,g++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(F),O.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[v]=O,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=m;let C=n.hash;(C.sunLength!==p||C.directionalLength!==u||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==v||C.numSunShadows!==d||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==x||C.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=u,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-D,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=T,C.sunLength=p,C.directionalLength=u,C.pointLength=g,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=v,C.numSunShadows=d,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=x,C.numLightProbes=T,n.version=Gx++)}function l(c,h){let f=0,m=0,p=0,d=0,M=0,u=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let A=n.directional[m];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(v.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let A=n.hemi[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}}}return{setup:a,setupView:l,state:n}}function ad(i){let e=new Wx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,m)=>f.priority-m.priority||f.id-m.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ad(i),e.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Zx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$x=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ld=new ot,so=new B,Zc=new B;function Jx(i,e,t){let n=new Di,s=new Ce,r=new Ce,o=new Dt,a=new fa,l=new pa,c={},h=t.maxTextureSize,f={[zi]:Ht,[Ht]:zi,[On]:On},m=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Yx,fragmentShader:qx}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new dt;d.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(d,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(E,_,x){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===Ta&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let D=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Qi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let b=g!==this.type;b&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){let F=E[P],N=F.shadow;if(N===void 0){Qe("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Y=N.getFrameExtents();s.multiply(Y),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,N.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=O,N.map===null||b===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Gs){if(F.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Cn(s.x,s.y,{format:ki,type:Zn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new _i(s.x,s.y,zn),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=gi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt}else F.isPointLight?(N.map=new oo(s.x),N.map.depthTexture=new Rr(s.x,qn)):(N.map=new Cn(s.x,s.y),N.map.depthTexture=new _i(s.x,s.y,qn)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=gi,this.type===$r?(N.map.depthTexture.compareFunction=O?Nc:Lc,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,x);let V=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:x.layers;for(let ie=0;ie<Z;ie++){let Q=N.getCamera(ie);if(F.isPointLight){let G=N.camera,ee=N.matrix,le=F.distance||G.far;le!==G.far&&(G.far=le,G.updateProjectionMatrix()),so.setFromMatrixPosition(F.matrixWorld),G.position.copy(so),Zc.copy(G.position),Zc.add(Zx[ie]),G.up.copy($x[ie]),G.lookAt(Zc),G.updateMatrixWorld(),ee.makeTranslation(-so.x,-so.y,-so.z),ld.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N._frustum.setFromProjectionMatrix(ld,G.coordinateSystem,G.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(N.map),i.clear());let G=N.getViewport(ie);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),L.viewport(o)}n=N.getFrustum(ie),v(_,x,Q,F,V,this.type)}N.isPointLightShadow!==!0&&this.type===Gs&&y(N,x),N.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(D,T,C)};function y(E,_){let x=e.update(M);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(s.x,s.y,{format:ki,type:Zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,x,m,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,x,p,M,null)}function S(E,_,x,D){let T=null,C=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=x.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,b=_.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let H=P[b];H===void 0&&(H=T.clone(),P[b]=H,_.addEventListener("dispose",A)),T=H}if(T.visible=_.visible,T.wireframe=_.wireframe,D===Gs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=x}return T}function v(E,_,x,D,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Gs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let P=e.update(E),H=E.material;if(Array.isArray(H)){let F=P.groups;for(let N=0,Y=F.length;N<Y;N++){let O=F[N],Z=H[O.materialIndex];if(Z&&Z.visible){let V=S(E,Z,D,C);E.onBeforeShadow(i,E,_,x,P,V,O),i.renderBufferDirect(x,null,P,V,E,O),E.onAfterShadow(i,E,_,x,P,V,O)}}}else if(H.visible){let F=S(E,H,D,C);E.onBeforeShadow(i,E,_,x,P,F,null),i.renderBufferDirect(x,null,P,F,E,null),E.onAfterShadow(i,E,_,x,P,F,null)}}let b=E.children;for(let P=0,H=b.length;P<H;P++)v(b[P],_,x,D,T,C)}function A(E){E.target.removeEventListener("dispose",A);for(let x in c){let D=c[x],T=E.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function Kx(i,e){function t(){let k=!1,de=new Dt,oe=null,Pe=new Dt(0,0,0,0);return{setMask:function(Ae){oe!==Ae&&!k&&(i.colorMask(Ae,Ae,Ae,Ae),oe=Ae)},setLocked:function(Ae){k=Ae},setClear:function(Ae,Le,Ye,nt,Re){Re===!0&&(Ae*=nt,Le*=nt,Ye*=nt),de.set(Ae,Le,Ye,nt),Pe.equals(de)===!1&&(i.clearColor(Ae,Le,Ye,nt),Pe.copy(de))},reset:function(){k=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,oe=null,Pe=null,Ae=null;return{setReversed:function(Le){if(de!==Le){let Ye=e.get("EXT_clip_control");Le?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),de=Le;let nt=Ae;Ae=null,this.setClear(nt)}},getReversed:function(){return de},setTest:function(Le){Le?q(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Le){oe!==Le&&!k&&(i.depthMask(Le),oe=Le)},setFunc:function(Le){if(de&&(Le=Lu[Le]),Pe!==Le){switch(Le){case Xo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Le}},setLocked:function(Le){k=Le},setClear:function(Le){Ae!==Le&&(Ae=Le,de&&(Le=1-Le),i.clearDepth(Le))},reset:function(){k=!1,oe=null,Pe=null,Ae=null,de=!1}}}function s(){let k=!1,de=null,oe=null,Pe=null,Ae=null,Le=null,Ye=null,nt=null,Re=null;return{setTest:function(Xe){k||(Xe?q(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Xe){de!==Xe&&!k&&(i.stencilMask(Xe),de=Xe)},setFunc:function(Xe,et,Fe){(oe!==Xe||Pe!==et||Ae!==Fe)&&(i.stencilFunc(Xe,et,Fe),oe=Xe,Pe=et,Ae=Fe)},setOp:function(Xe,et,Fe){(Le!==Xe||Ye!==et||nt!==Fe)&&(i.stencilOp(Xe,et,Fe),Le=Xe,Ye=et,nt=Fe)},setLocked:function(Xe){k=Xe},setClear:function(Xe){Re!==Xe&&(i.clearStencil(Xe),Re=Xe)},reset:function(){k=!1,de=null,oe=null,Pe=null,Ae=null,Le=null,Ye=null,nt=null,Re=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},m={},p=new WeakMap,d=[],M=null,u=!1,g=null,y=null,S=null,v=null,A=null,E=null,_=null,x=new De(0,0,0),D=0,T=!1,C=null,L=null,b=null,P=null,H=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=Y>=2);let Z=null,V={},ie=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),G=new Dt().fromArray(ie),ee=new Dt().fromArray(Q);function le(k,de,oe,Pe){let Ae=new Uint8Array(4),Le=i.createTexture();i.bindTexture(k,Le),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<oe;Ye++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(de+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Le}let me={};me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(ws),te(!1),ce(pc),q(i.CULL_FACE),R(Qi);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Be(k,de){return m[k]!==de?(i.bindFramebuffer(k,de),m[k]=de,k===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=de),!0):!1}function se(k,de){let oe=d,Pe=!1;if(k){oe=p.get(de),oe===void 0&&(oe=[],p.set(de,oe));let Ae=k.textures;if(oe.length!==Ae.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Ye=Ae.length;Le<Ye;Le++)oe[Le]=i.COLOR_ATTACHMENT0+Le;oe.length=Ae.length,Pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(oe)}function Ie(k){return M!==k?(i.useProgram(k),M=k,!0):!1}let $={[ts]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};$[su]=i.MIN,$[ru]=i.MAX;let j={[ou]:i.ZERO,[au]:i.ONE,[lu]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,de,oe,Pe,Ae,Le,Ye,nt,Re,Xe){if(k===Qi){u===!0&&(pe(i.BLEND),u=!1);return}if(u===!1&&(q(i.BLEND),u=!0),k!==tu){if(k!==g||Xe!==T){if((y!==ts||A!==ts)&&(i.blendEquation(i.FUNC_ADD),y=ts,A=ts),Xe)switch(k){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",k);break}else switch(k){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",k);break}S=null,v=null,E=null,_=null,x.set(0,0,0),D=0,g=k,T=Xe}return}Ae=Ae||de,Le=Le||oe,Ye=Ye||Pe,(de!==y||Ae!==A)&&(i.blendEquationSeparate($[de],$[Ae]),y=de,A=Ae),(oe!==S||Pe!==v||Le!==E||Ye!==_)&&(i.blendFuncSeparate(j[oe],j[Pe],j[Le],j[Ye]),S=oe,v=Pe,E=Le,_=Ye),(nt.equals(x)===!1||Re!==D)&&(i.blendColor(nt.r,nt.g,nt.b,Re),x.copy(nt),D=Re),g=k,T=!1}function W(k,de){k.side===On?pe(i.CULL_FACE):q(i.CULL_FACE);let oe=k.side===Ht;de&&(oe=!oe),te(oe),k.blending===Hi&&k.transparent===!1?R(Qi):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pe=k.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function ce(k){k!==Qh?(q(i.CULL_FACE),k!==L&&(k===pc?i.cullFace(i.BACK):k===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),L=k}function we(k){k!==b&&(N&&i.lineWidth(k),b=k)}function Se(k,de,oe){k?(q(i.POLYGON_OFFSET_FILL),(P!==de||H!==oe)&&(P=de,H=oe,o.getReversed()&&(de=-de,oe=-oe),i.polygonOffset(de,oe))):pe(i.POLYGON_OFFSET_FILL)}function Ne(k){k?q(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function He(k){k===void 0&&(k=i.TEXTURE0+F-1),Z!==k&&(i.activeTexture(k),Z=k)}function Je(k,de,oe){oe===void 0&&(Z===null?oe=i.TEXTURE0+F-1:oe=Z);let Pe=V[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},V[oe]=Pe),(Pe.type!==k||Pe.texture!==de)&&(Z!==oe&&(i.activeTexture(oe),Z=oe),i.bindTexture(k,de||me[k]),Pe.type=k,Pe.texture=de)}function X(){let k=V[Z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function at(){try{i.texSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function Me(){try{i.texSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function ye(){try{i.texStorage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function U(){try{i.texStorage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function J(){try{i.texImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function xe(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function ue(k,de){f[k]!==de&&(i.pixelStorei(k,de),f[k]=de)}function Te(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function Ee(k){ee.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function ne(k,de){let oe=c.get(de);oe===void 0&&(oe=new WeakMap,c.set(de,oe));let Pe=oe.get(k);Pe===void 0&&(Pe=i.getUniformBlockIndex(de,k.name),i.uniformBlockBinding(de,Pe,Pe),oe.set(k,Pe))}function he(k,de,oe){let Ae=c.get(de).get(k);l[Ae]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,oe),l[Ae]=oe)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,V={},m={},l={},p=new WeakMap,d=[],M=null,u=!1,g=null,y=null,S=null,v=null,A=null,E=null,_=null,x=new De(0,0,0),D=0,T=!1,C=null,L=null,b=null,P=null,H=null,G.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:pe,bindFramebuffer:Be,drawBuffers:se,useProgram:Ie,setBlending:R,setMaterial:W,setFlipSided:te,setCullFace:ce,setLineWidth:we,setPolygonOffset:Se,setScissorTest:Ne,activeTexture:He,bindTexture:Je,unbindTexture:X,compressedTexImage2D:_e,compressedTexImage3D:je,texImage2D:w,texImage3D:J,pixelStorei:ue,getParameter:xe,updateUBOMapping:ne,uniformBlockBinding:he,texStorage2D:ye,texStorage3D:U,texSubImage2D:at,texSubImage3D:Me,compressedTexSubImage2D:z,compressedTexSubImage3D:ge,scissor:Te,viewport:Ee,reset:be}}function jx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,f=new Set,m,p=new WeakMap,d=new Set,M=new FinalizationRegistry(U=>d.delete(U)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,w){return u?new OffscreenCanvas(U,w):xr("canvas")}function y(U,w,J){let xe=1,ue=ye(U);if((ue.width>J||ue.height>J)&&(xe=J/Math.max(ue.width,ue.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Te=Math.floor(xe*ue.width),Ee=Math.floor(xe*ue.height);m===void 0&&(m=g(Te,Ee));let ne=w?g(Te,Ee):m;return ne.width=Te,ne.height=Ee,ne.getContext("2d").drawImage(U,0,0,Te,Ee),Qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Te+"x"+Ee+")."),ne}else return"data"in U&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function S(U){return U.generateMipmaps}function v(U){i.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(U,w,J,xe,ue,Te=!1){if(U!==null){if(i[U]!==void 0)return i[U];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ee;xe&&(Ee=e.get("EXT_texture_norm16"),Ee||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8),J===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.R16_EXT),J===i.SHORT&&Ee&&(ne=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),w===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8),J===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RG16_EXT),J===i.SHORT&&Ee&&(ne=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGB16_EXT),J===i.SHORT&&Ee&&(ne=Ee.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let he=Te?gr:mt.getTransfer(ue);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=he===Mt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGBA16_EXT),J===i.SHORT&&Ee&&(ne=Ee.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(U,w){let J;return U?w===null||w===qn||w===is?J=i.DEPTH24_STENCIL8:w===zn?J=i.DEPTH32F_STENCIL8:w===Ws&&(J=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===is?J=i.DEPTH_COMPONENT24:w===zn?J=i.DEPTH_COMPONENT32F:w===Ws&&(J=i.DEPTH_COMPONENT16),J}function x(U,w){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==qt&&U.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function D(U){let w=new WeakRef(U);n.get(U).__ref=w,d.add(w),M.register(U,w,w)}function T(U){let w=n.get(U).__ref;w!==void 0&&(d.delete(w),M.unregister(w))}function C(U){b(U.target)}function L(U){P(U.target)}function b(U){U.removeEventListener("dispose",C),T(U),F(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function P(U){U.removeEventListener("dispose",L),T(U),Y(U)}function H(){for(let U of d){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):b(w))}d.clear(),f.clear()}function F(U){let w=n.get(U);if(w.__webglInit===void 0)return;let J=U.source,xe=p.get(J);if(xe){let ue=xe[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&N(U),Object.keys(xe).length===0&&p.delete(J)}n.remove(U)}function N(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let J=U.source,xe=p.get(J);delete xe[w.__cacheKey],o.memory.textures--}function Y(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&b(J),U.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let Te=0;Te<w.__webglFramebuffer[ue].length;Te++)i.deleteFramebuffer(w.__webglFramebuffer[ue][Te]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let xe=U.textures;for(let ue=0,Te=xe.length;ue<Te;ue++){let Ee=n.get(xe[ue]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(xe[ue])}n.remove(U)}let O=0;function Z(){O=0}function V(){return O}function ie(U){O=U}function Q(){let U=O;return U>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,U}function G(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function ee(U,w){let J=n.get(U);if(U.isVideoTexture&&z(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let xe=U.image;if(xe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{W(J,U,w);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function le(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){W(J,U,w);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function me(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){W(J,U,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function q(U,w){let J=n.get(U);if(U.version>0&&J.__version!==U.version){te(J,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let pe={[rn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},Be={[qt]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},se={[wu]:i.NEVER,[Uc]:i.ALWAYS,[Tu]:i.LESS,[Lc]:i.LEQUAL,[Au]:i.EQUAL,[Nc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function Ie(U,w){if(w.type===zn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Ca||w.magFilter===Kr||w.magFilter===vi||w.minFilter===fn||w.minFilter===Ca||w.minFilter===Kr||w.minFilter===vi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,pe[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,pe[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,pe[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Be[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Be[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qt||w.minFilter!==Kr&&w.minFilter!==vi||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $(U,w){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",C),D(w));let xe=w.source,ue=p.get(xe);ue===void 0&&(ue={},p.set(xe,ue));let Te=G(w);if(Te!==U.__cacheKey){ue[Te]===void 0&&(ue[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[Te].usedTimes++;let Ee=ue[U.__cacheKey];Ee!==void 0&&(ue[U.__cacheKey].usedTimes--,Ee.usedTimes===0&&N(w)),U.__cacheKey=Te,U.__webglTexture=ue[Te].texture}return J}function j(U,w,J){return Math.floor(Math.floor(U/J)/w)}function R(U,w,J,xe){let Te=U.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,xe,w.data);else{Te.sort((k,de)=>k.start-de.start);let Ee=0;for(let k=1;k<Te.length;k++){let de=Te[Ee],oe=Te[k],Pe=de.start+de.count,Ae=j(oe.start,w.width,4),Le=j(de.start,w.width,4);oe.start<=Pe+1&&Ae===Le&&j(oe.start+oe.count-1,w.width,4)===Ae?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++Ee,Te[Ee]=oe)}Te.length=Ee+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,de=Te.length;k<de;k++){let oe=Te[k],Pe=Math.floor(oe.start/4),Ae=Math.ceil(oe.count/4),Le=Pe%w.width,Ye=Math.floor(Pe/w.width),nt=Ae,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ye,nt,Re,J,xe,w.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function W(U,w,J){let xe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xe=i.TEXTURE_3D);let ue=$(U,w),Te=w.source;t.bindTexture(xe,U.__webglTexture,i.TEXTURE0+J);let Ee=n.get(Te);if(Te.version!==Ee.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Re=mt.getPrimaries(mt.workingColorSpace),Xe=w.colorSpace===Jn?null:mt.getPrimaries(w.colorSpace),et=w.colorSpace===Jn||Re===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let he=y(w.image,!1,s.maxTextureSize);he=ge(w,he);let be=r.convert(w.format,w.colorSpace),k=r.convert(w.type),de=E(w.internalFormat,be,k,w.normalized,w.colorSpace,w.isVideoTexture);Ie(xe,w);let oe,Pe=w.mipmaps,Ae=w.isVideoTexture!==!0,Le=Ee.__version===void 0||ue===!0,Ye=Te.dataReady,nt=x(w,he);if(w.isDepthTexture)de=_(w.format===Mi,w.type),Le&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,de,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,de,he.width,he.height,0,be,k,null));else if(w.isDataTexture)if(Pe.length>0){Ae&&Le&&t.texStorage2D(i.TEXTURE_2D,nt,de,Pe[0].width,Pe[0].height);for(let Re=0,Xe=Pe.length;Re<Xe;Re++)oe=Pe[Re],Ae?Ye&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,oe.width,oe.height,be,k,oe.data):t.texImage2D(i.TEXTURE_2D,Re,de,oe.width,oe.height,0,be,k,oe.data);w.generateMipmaps=!1}else Ae?(Le&&t.texStorage2D(i.TEXTURE_2D,nt,de,he.width,he.height),Ye&&R(w,he,be,k)):t.texImage2D(i.TEXTURE_2D,0,de,he.width,he.height,0,be,k,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,Pe[0].width,Pe[0].height,he.depth);for(let Re=0,Xe=Pe.length;Re<Xe;Re++)if(oe=Pe[Re],w.format!==$n)if(be!==null)if(Ae){if(Ye)if(w.layerUpdates.size>0){let et=Yc(oe.width,oe.height,w.format,w.type);for(let Fe of w.layerUpdates){let ut=oe.data.subarray(Fe*et/oe.data.BYTES_PER_ELEMENT,(Fe+1)*et/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Fe,oe.width,oe.height,1,be,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,oe.width,oe.height,he.depth,be,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,de,oe.width,oe.height,he.depth,0,oe.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,oe.width,oe.height,he.depth,be,k,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,de,oe.width,oe.height,he.depth,0,be,k,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&Le&&t.texStorage2D(i.TEXTURE_2D,nt,de,Pe[0].width,Pe[0].height);for(let Re=0,Xe=Pe.length;Re<Xe;Re++)oe=Pe[Re],w.format!==$n?be!==null?Ae?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,oe.width,oe.height,be,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,de,oe.width,oe.height,0,oe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ye&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,oe.width,oe.height,be,k,oe.data):t.texImage2D(i.TEXTURE_2D,Re,de,oe.width,oe.height,0,be,k,oe.data)}else if(w.isDataArrayTexture)if(Ae){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,he.width,he.height,he.depth),Ye)if(w.layerUpdates.size>0){let Re=Yc(he.width,he.height,w.format,w.type);for(let Xe of w.layerUpdates){let et=he.data.subarray(Xe*Re/he.data.BYTES_PER_ELEMENT,(Xe+1)*Re/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,he.width,he.height,1,be,k,et)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,be,k,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,he.width,he.height,he.depth,0,be,k,he.data);else if(w.isData3DTexture)Ae?(Le&&t.texStorage3D(i.TEXTURE_3D,nt,de,he.width,he.height,he.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,be,k,he.data)):t.texImage3D(i.TEXTURE_3D,0,de,he.width,he.height,he.depth,0,be,k,he.data);else if(w.isFramebufferTexture){if(Le)if(Ae)t.texStorage2D(i.TEXTURE_2D,nt,de,he.width,he.height);else{let Re=he.width,Xe=he.height;for(let et=0;et<nt;et++)t.texImage2D(i.TEXTURE_2D,et,de,Re,Xe,0,be,k,null),Re>>=1,Xe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),he.parentNode!==Re){Re.appendChild(he),f.add(w),Re.onpaint=Xe=>{let et=Xe.changedElements;for(let Fe of f)et.includes(Fe.image)&&(Fe.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let et=i.RGBA,Fe=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Fe,ut,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ae&&Le){let Re=ye(Pe[0]);t.texStorage2D(i.TEXTURE_2D,nt,de,Re.width,Re.height)}for(let Re=0,Xe=Pe.length;Re<Xe;Re++)oe=Pe[Re],Ae?Ye&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,be,k,oe):t.texImage2D(i.TEXTURE_2D,Re,de,be,k,oe);w.generateMipmaps=!1}else if(Ae){if(Le){let Re=ye(he);t.texStorage2D(i.TEXTURE_2D,nt,de,Re.width,Re.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,k,he)}else t.texImage2D(i.TEXTURE_2D,0,de,be,k,he);S(w)&&w.mipmapsAutoUpdate===!0&&v(xe),Ee.__version=Te.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function te(U,w,J){if(w.image.length!==6)return;let xe=$(U,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let Te=n.get(ue);if(ue.version!==Te.__version||xe===!0){t.activeTexture(i.TEXTURE0+J);let Ee=mt.getPrimaries(mt.workingColorSpace),ne=w.colorSpace===Jn?null:mt.getPrimaries(w.colorSpace),he=w.colorSpace===Jn||Ee===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let be=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Fe=0;Fe<6;Fe++)!be&&!k?de[Fe]=y(w.image[Fe],!0,s.maxCubemapSize):de[Fe]=k?w.image[Fe].image:w.image[Fe],de[Fe]=ge(w,de[Fe]);let oe=de[0],Pe=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),Le=E(w.internalFormat,Pe,Ae,w.normalized,w.colorSpace),Ye=w.isVideoTexture!==!0,nt=Te.__version===void 0||xe===!0,Re=ue.dataReady,Xe=x(w,oe);Ie(i.TEXTURE_CUBE_MAP,w);let et;if(w.isDepthTexture){if(Le=_(w.format===Mi,w.type),nt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,oe.width,oe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,oe.width,oe.height,0,Pe,Ae,null)}else if(be){Ye&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Le,oe.width,oe.height);for(let Fe=0;Fe<6;Fe++){et=de[Fe].mipmaps;for(let ut=0;ut<et.length;ut++){let Tt=et[ut];w.format!==$n?Pe!==null?Ye?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut,0,0,Tt.width,Tt.height,Pe,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut,Le,Tt.width,Tt.height,0,Tt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut,0,0,Tt.width,Tt.height,Pe,Ae,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut,Le,Tt.width,Tt.height,0,Pe,Ae,Tt.data)}}}else{if(et=w.mipmaps,Ye&&nt){et.length>0&&Xe++;let Fe=ye(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Le,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(k){Ye?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,de[Fe].width,de[Fe].height,Pe,Ae,de[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,de[Fe].width,de[Fe].height,0,Pe,Ae,de[Fe].data);for(let ut=0;ut<et.length;ut++){let It=et[ut].image[Fe].image;Ye?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut+1,0,0,It.width,It.height,Pe,Ae,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut+1,Le,It.width,It.height,0,Pe,Ae,It.data)}}else{Ye?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Pe,Ae,de[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,Pe,Ae,de[Fe]);for(let ut=0;ut<et.length;ut++){let Tt=et[ut];Ye?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut+1,0,0,Pe,Ae,Tt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ut+1,Le,Pe,Ae,Tt.image[Fe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Te.__version=ue.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function ce(U,w,J,xe,ue,Te){let Ee=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),he=E(J.internalFormat,Ee,ne,J.normalized,J.colorSpace),be=n.get(w),k=n.get(J);if(k.__renderTarget=w,!be.__hasExternalTextures){let de=Math.max(1,w.width>>Te),oe=Math.max(1,w.height>>Te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Te,he,de,oe,w.depth,0,Ee,ne,null):t.texImage2D(ue,Te,he,de,oe,0,Ee,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ue,k.__webglTexture,0,at(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ue,k.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(U,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let xe=w.depthTexture,ue=xe&&xe.isDepthTexture?xe.type:null,Te=_(w.stencilBuffer,ue),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),Te,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,U)}else{let xe=w.textures;for(let ue=0;ue<xe.length;ue++){let Te=xe[ue],Ee=r.convert(Te.format,Te.colorSpace),ne=r.convert(Te.type),he=E(Te.internalFormat,Ee,ne,Te.normalized,Te.colorSpace);Me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),he,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(U,w,J){let xe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(w.depthTexture);ue.__renderTarget=w;let Te=xe?w.depthTexture.image[0]:w.depthTexture.image;(!ue.__webglTexture||Te.width!==w.width||Te.height!==w.height)&&(Te.width=w.width,Te.height=w.height,w.depthTexture.needsUpdate=!0),xe?q(w.depthTexture,0):ee(w.depthTexture,0);let Ee=ue.__webglTexture,ne=at(w),he=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,be=w.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===gi)Me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,he,Ee,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,he,Ee,0);else if(w.depthTexture.format===Mi)Me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,he,Ee,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,he,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(U){let w=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let xe=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xe){let ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xe.removeEventListener("dispose",ue)};xe.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=xe}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let xe=0;xe<6;xe++)Se(w.__webglFramebuffer[xe],U,xe);else U.texture.mipmaps.length>0?Se(w.__webglFramebuffer[0],U,0):Se(w.__webglFramebuffer,U,0);else if(J){w.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[xe]),w.__webglDepthbuffer[xe]===void 0)w.__webglDepthbuffer[xe]=i.createRenderbuffer(),we(w.__webglDepthbuffer[xe],U,!1);else{let ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Te)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),we(w.__webglDepthbuffer,U,!1);else{let ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(U,w,J){let xe=n.get(U);w!==void 0&&ce(xe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ne(U)}function Je(U){let w=U.texture,J=n.get(U),xe=n.get(w);U.addEventListener("dispose",L),D(U);let ue=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=w.version,o.memory.textures++),Te){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let he=0;he<w.mipmaps.length;he++)J.__webglFramebuffer[ne][he]=i.createFramebuffer()}else J.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)J.__webglFramebuffer[ne]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ne=0,he=ue.length;ne<he;ne++){let be=n.get(ue[ne]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Me(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<ue.length;ne++){let he=ue[ne];J.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let be=r.convert(he.format,he.colorSpace),k=r.convert(he.type),de=E(he.internalFormat,be,k,he.normalized,he.colorSpace,U.isXRRenderTarget===!0),oe=at(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,de,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),we(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ce(J.__webglFramebuffer[ne][he],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,he);else ce(J.__webglFramebuffer[ne],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ne=0,he=ue.length;ne<he;ne++){let be=ue[ne],k=n.get(be),de=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,k.__webglTexture),Ie(de,be),ce(J.__webglFramebuffer,U,be,i.COLOR_ATTACHMENT0+ne,de,0),S(be)&&v(de)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,xe.__webglTexture),Ie(ne,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)ce(J.__webglFramebuffer[he],U,w,i.COLOR_ATTACHMENT0,ne,he);else ce(J.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,ne,0);S(w)?v(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ne(U)}function X(U){let w=U.textures;for(let J=0,xe=w.length;J<xe;J++){let ue=w[J];if(S(ue)&&ue.mipmapsAutoUpdate===!0){let Te=A(U),Ee=n.get(ue).__webglTexture;t.bindTexture(Te,Ee),v(Te),t.unbindTexture()}}}let _e=[];function je(U){if(U.samples>0){if(Me(U)===!1){let w=U.textures,J=U.width,xe=U.height,ue=i.COLOR_BUFFER_BIT,Te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(U),ne=w.length>1;if(ne)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<w.length;be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let k=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,J,xe,0,0,J,xe,ue,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+be),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&_e.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let k=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function at(U){return Math.min(s.maxSamples,U.samples)}function Me(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function z(U){let w=o.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function ge(U,w){let J=U.colorSpace,xe=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==mr&&J!==Jn&&(mt.getTransfer(J)===Mt?(xe!==$n||ue!==xn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",J)),w}function ye(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=Z,this.getTextureUnits=V,this.setTextureUnits=ie,this.setTexture2D=ee,this.setTexture2DArray=le,this.setTexture3D=me,this.setTextureCube=q,this.rebindTextures=He,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Me,this.dispose=H}function Qx(i,e){function t(n,s=Jn){let r,o=mt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Rc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Dc)return i.RGB;if(n===$n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===za||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===no||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Za||n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===io||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,m=null,p=null,d=null,M=typeof XRWebGLBinding<"u",u=new th,g={},y=t.getContextAttributes(),S=null,v=null,A=[],E=[],_=new Ce,x=null,D=null,T=new sn;T.viewport=new Dt;let C=new sn;C.viewport=new Dt;let L=[T,C],b=new wa,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=A[G];return ee===void 0&&(ee=new Ps,A[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=A[G];return ee===void 0&&(ee=new Ps,A[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=A[G];return ee===void 0&&(ee=new Ps,A[G]=ee),ee.getHandSpace()};function F(G){let ee=E.indexOf(G.inputSource);if(ee===-1)return;let le=A[ee];le!==void 0&&(le.update(G.inputSource,G.frame,c||o),le.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let G=0;G<A.length;G++){let ee=E[G];ee!==null&&(E[G]=null,A[G].disconnect(ee))}P=null,H=null,u.reset();for(let G in g)delete g[G];if(e.setRenderTarget(S),p=null,m=null,f=null,s=null,v=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,q=null;y.depth&&(q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Mi:gi,me=y.stencil?is:qn);let pe={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(pe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new Cn(m.textureWidth,m.textureHeight,{format:$n,type:xn,depthTexture:new _i(m.textureWidth,m.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Cn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Y(G){for(let ee=0;ee<G.removed.length;ee++){let le=G.removed[ee],me=E.indexOf(le);me>=0&&(E[me]=null,A[me].disconnect(le))}for(let ee=0;ee<G.added.length;ee++){let le=G.added[ee],me=E.indexOf(le);if(me===-1){for(let pe=0;pe<A.length;pe++)if(pe>=E.length){E.push(le),me=pe;break}else if(E[pe]===null){E[pe]=le,me=pe;break}if(me===-1)break}let q=A[me];q&&q.connect(le)}}function O(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ee=G.near,le=G.far;u.texture!==null&&(u.depthNear>0&&(ee=u.depthNear),u.depthFar>0&&(le=u.depthFar)),b.near=C.near=T.near=ee,b.far=C.far=T.far=le,(P!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,H=b.far),b.layers.mask=G.layers.mask|6,T.layers.mask=b.layers.mask&-5,C.layers.mask=b.layers.mask&-3;let me=G.parent,q=b.cameras;O(b,me);for(let pe=0;pe<q.length;pe++)O(q[pe],me);b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,b,me)};function Z(G,ee,le){le===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Rs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(G){l=G,m!==null&&(m.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(b)},this.getCameraTexture=function(G){return g[G]};let V=null;function ie(G,ee){if(h=ee.getViewerPose(c||o),d=ee,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;le.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let se=0;se<le.length;se++){let Ie=le[se],$=null;if(p!==null)$=p.getViewport(Ie);else{let R=f.getViewSubImage(m,Ie);$=R.viewport,se===0&&(e.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(v))}let j=L[se];j===void 0&&(j=new sn,j.layers.enable(se),j.viewport=new Dt,L[se]=j),j.matrix.fromArray(Ie.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ie.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),se===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(j)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let se=f.getDepthInformation(le[0]);se&&se.isValid&&se.texture&&u.init(se,s.renderState)}if(q&&q.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let se=0;se<le.length;se++){let Ie=le[se].camera;if(Ie){let $=g[Ie];$||($=new Cr,g[Ie]=$);let j=f.getCameraImage(Ie);$.sourceTexture=j}}}}for(let le=0;le<A.length;le++){let me=E[le],q=A[le];me!==null&&q!==void 0&&q.update(me,ee,c||o)}V&&V(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),d=null}let Q=new cd;Q.setAnimationLoop(ie),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},n_=new ot,yd=new it;yd.set(-1,0,0,0,1,0,0,0,1);function i_(i,e){function t(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Vc(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),f(u,g)):g.isMeshPhongMaterial?(r(u,g),h(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),m(u,g),g.isMeshPhysicalMaterial&&p(u,g,v)):g.isMeshMatcapMaterial?(r(u,g),d(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),M(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(o(u,g),g.isLineDashedMaterial&&a(u,g)):g.isPointsMaterial?l(u,g,y,S):g.isSpriteMaterial?c(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,t(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===Ht&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,t(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===Ht&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,t(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,t(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,v=y.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(yd),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,u.aoMapTransform))}function o(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform))}function a(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,y,S){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*y,u.scale.value=S*.5,g.map&&(u.map.value=g.map,t(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function c(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function f(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function m(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function p(u,g,y){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,u.specularIntensityMapTransform))}function d(u,g){g.matcap&&(u.matcap.value=g.matcap)}function M(u,g){let y=e.get(g).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",u));let A=S.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let S=i.createBuffer(),v=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,_=v.length;E<_;E++){let x=v[E];if(Array.isArray(x))for(let D=0,T=x.length;D<T;D++)h(x[D],E,D,A);else h(x,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,A){if(m(y,S,v,A)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let x=0;for(let D=0;D<_.length;D++){let T=_[D],C=M(T,!0);f(T,y.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function m(y,S,v,A){let E=y.value,_=S+"_"+v;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let x=A[_],D=!1;for(let T=0;T<E.length;T++)p(E[T],x,T)===!0&&(D=!0);return D}return p(E,A,_)}function p(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let A=S[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function d(y){let S=y.uniforms,v=0,A=16;for(let _=0,x=S.length;_<x;_++){let D=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,C=D.length;T<C;T++){let L=D[T],b=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(S[_])||Array.isArray(L.value),H=v;for(let N=0,Y=b.length;N<Y;N++){let O=b[N],Z=M(O,P),V=v%A,ie=V%Z.boundary,Q=V+ie;v+=ie,Q!==0&&A-Q<Z.storage&&(v+=A-Q),N===0&&(H=v),v+=Z.storage}let F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((v-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let E=v%A;return E>0&&(v+=A-E),y.__size=v,y.__cache={},this}function M(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function u(y){let S=y.target;S.removeEventListener("dispose",u),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function o_(){return ri===null&&(ri=new wr(r_,16,16,ki,Zn),ri.name="DFG_LUT",ri.minFilter=fn,ri.magFilter=fn,ri.wrapS=ei,ri.wrapT=ei,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var _l=class{constructor(e={}){let{canvas:t=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:p=xn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let M=p,u=new Set([Fa,Ua,Na]),g=new Set([xn,qn,Ws,is,Ia,Da]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,E=null,_=[],x=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,b=null,P=null,H=null;this._outputColorSpace=lt;let F=0,N=0,Y=null,O=-1,Z=null,V=new Dt,ie=new Dt,Q=null,G=new De(0),ee=0,le=t.width,me=t.height,q=1,pe=null,Be=null,se=new Dt(0,0,le,me),Ie=new Dt(0,0,le,me),$=!1,j=new Di,R=new ia,W=!1,te=!1,ce=new ot,we=new B,Se=new Dt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Je(){return Y===null?q:1}let X=n;function _e(I,K){return t.getContext(I,K)}let je,at,Me,z,ge,ye,U,w,J,xe,ue,Te,Ee,ne,he,be,k,de,oe,Pe,Ae,Le,Ye;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),X===null){let K="webgl2";if(X=_e(K,I),X===null)throw _e(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(I){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),tt("WebGLRenderer: "+I.message),I}function nt(){je=new xg(X),je.init(),Ae=new Qx(X,je),at=new og(X,je,e,Ae),Me=new Kx(X,je),at.reversedDepthBuffer&&m&&Me.buffers.depth.setReversed(!0),b=X.createFramebuffer(),P=X.createFramebuffer(),H=X.createFramebuffer(),z=new vg(X),ge=new Bx,ye=new jx(X,je,Me,ge,at,Ae,z),U=new gg(T),w=new Sp(X),Le=new sg(X,w),J=new _g(X,w,z,Le),xe=new Sg(X,J,w,Le,z),de=new Mg(X,at,ye),he=new ag(ge),ue=new Fx(T,U,je,at,Le,he),Te=new i_(T,ge),Ee=new zx,ne=new Xx(je),k=new ig(T,U,Me,xe,d,l),be=new Jx(T,xe,at),Ye=new s_(X,z,at,Me),oe=new rg(X,je,z),Pe=new yg(X,je,z),z.programs=ue.programs,T.capabilities=at,T.extensions=je,T.properties=ge,T.renderLists=Ee,T.shadowMap=be,T.state=Me,T.info=z}M!==xn&&(D=new bg(M,t.width,t.height,a,s,r));let Re=new nh(T,X);this.xr=Re,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=je.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=je.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(le,me,!1))},this.getSize=function(I){return I.set(le,me)},this.setSize=function(I,K,fe=!0){if(Re.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}le=I,me=K,t.width=Math.floor(I*q),t.height=Math.floor(K*q),fe===!0&&(t.style.width=I+"px",t.style.height=K+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(le*q,me*q).floor()},this.setDrawingBufferSize=function(I,K,fe){le=I,me=K,q=fe,t.width=Math.floor(I*fe),t.height=Math.floor(K*fe),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(M===xn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(V)},this.getViewport=function(I){return I.copy(se)},this.setViewport=function(I,K,fe,re){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,K,fe,re),Me.viewport(V.copy(se).multiplyScalar(Je()).round())},this.getScissor=function(I){return I.copy(Ie)},this.setScissor=function(I,K,fe,re){I.isVector4?Ie.set(I.x,I.y,I.z,I.w):Ie.set(I,K,fe,re),Me.scissor(ie.copy(Ie).multiplyScalar(Je()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(I){Me.setScissorTest($=I)},this.setOpaqueSort=function(I){pe=I},this.setTransparentSort=function(I){Be=I},this.getClearColor=function(I){return I.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,fe=!0){let re=0;if(I){let ae=!1;if(Y!==null){let ze=Y.texture.format;ae=u.has(ze)}if(ae){let ze=Y.texture.type,qe=g.has(ze),Oe=k.getClearColor(),Ve=k.getClearAlpha(),Ke=Oe.r,st=Oe.g,ft=Oe.b;qe?(y[0]=Ke,y[1]=st,y[2]=ft,y[3]=Ve,X.clearBufferuiv(X.COLOR,0,y)):(S[0]=Ke,S[1]=st,S[2]=ft,S[3]=Ve,X.clearBufferiv(X.COLOR,0,S))}else re|=X.COLOR_BUFFER_BIT}K&&(re|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&X.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),k.dispose(),Ee.dispose(),ne.dispose(),ye.dispose(),ge.dispose(),U.dispose(),xe.dispose(),J.dispose(),Le.dispose(),Ye.dispose(),ue.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",En),Re.removeEventListener("sessionend",Ft),Kt.stop()};function Xe(I){I.preventDefault(),_r("WebGLRenderer: Context Lost."),C=!0}function et(){_r("WebGLRenderer: Context Restored."),C=!1;let I=z.autoReset,K=be.enabled,fe=be.autoUpdate,re=be.needsUpdate,ae=be.type;nt(),z.autoReset=I,be.enabled=K,be.autoUpdate=fe,be.needsUpdate=re,be.type=ae}function Fe(I){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ut(I){let K=I.target;K.removeEventListener("dispose",ut),Tt(K)}function Tt(I){It(I),ge.remove(I)}function It(I){let K=ge.get(I).programs;K!==void 0&&(K.forEach(function(fe){ue.releaseProgram(fe)}),I.isShaderMaterial&&ue.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,fe,re,ae,ze){K===null&&(K=Ne);let qe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Oe=ho(I,K,fe,re,ae);Me.setMaterial(re,qe);let Ve=fe.index,Ke=1;if(re.wireframe===!0){if(Ve=J.getWireframeAttribute(fe),Ve===void 0)return;Ke=2}let st=fe.drawRange,ft=fe.attributes.position,Ze=st.start*Ke,pt=(st.start+st.count)*Ke;ze!==null&&(Ze=Math.max(Ze,ze.start*Ke),pt=Math.min(pt,(ze.start+ze.count)*Ke)),Ve!==null?(Ze=Math.max(Ze,0),pt=Math.min(pt,Ve.count)):ft!=null&&(Ze=Math.max(Ze,0),pt=Math.min(pt,ft.count));let Bt=pt-Ze;if(Bt<0||Bt===1/0)return;Le.setup(ae,re,Oe,fe,Ve);let At,bt=oe;if(Ve!==null&&(At=w.get(Ve),bt=Pe,bt.setIndex(At)),ae.isMesh)re.wireframe===!0?(Me.setLineWidth(re.wireframeLinewidth*Je()),bt.setMode(X.LINES)):bt.setMode(X.TRIANGLES);else if(ae.isLine){let Qt=re.linewidth;Qt===void 0&&(Qt=1),Me.setLineWidth(Qt*Je()),ae.isLineSegments?bt.setMode(X.LINES):ae.isLineLoop?bt.setMode(X.LINE_LOOP):bt.setMode(X.LINE_STRIP)}else ae.isPoints?bt.setMode(X.POINTS):ae.isSprite&&bt.setMode(X.TRIANGLES);if(ae.isBatchedMesh)if(je.get("WEBGL_multi_draw"))bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Qt=ae._multiDrawStarts,$e=ae._multiDrawCounts,un=ae._multiDrawCount,yt=Ve?w.get(Ve).bytesPerElement:1,Vi=ge.get(re).currentProgram.getUniforms();for(let en=0;en<un;en++)Vi.setValue(X,"_gl_DrawID",en),bt.render(Qt[en]/yt,$e[en])}else if(ae.isInstancedMesh)bt.renderInstances(Ze,Bt,ae.count);else if(fe.isInstancedBufferGeometry){let Qt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,$e=Math.min(fe.instanceCount,Qt);bt.renderInstances(Ze,Bt,$e)}else bt.render(Ze,Bt)};function gn(I,K,fe,re){L!==null&&I.isNodeMaterial&&L.setObject(re,I),W===!0&&he.setState(I,fe,!1),I.transparent===!0&&I.side===On&&I.forceSinglePass===!1?(I.side=Ht,I.needsUpdate=!0,jn(I,K,re),I.side=zi,I.needsUpdate=!0,jn(I,K,re),I.side=On):jn(I,K,re)}this.compile=function(I,K,fe=null){fe===null&&(fe=I),L!==null&&L.renderStart(I,K,fe),E=ne.get(fe),E.init(K),x.push(E),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(E.pushLight(ae),ae.castShadow&&E.pushShadow(ae))}),I!==fe&&I.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(E.pushLight(ae),ae.castShadow&&E.pushShadow(ae))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),te=this.localClippingEnabled,W=he.init(this.clippingPlanes,te),W===!0&&he.setGlobalState(this.clippingPlanes,K),L!==null&&be.render(E.state.shadowsArray,fe,K);let re=new Set;return I.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ze=ae.material;if(ze)if(Array.isArray(ze))for(let qe=0;qe<ze.length;qe++){let Oe=ze[qe];gn(Oe,fe,K,ae),re.add(Oe)}else gn(ze,fe,K,ae),re.add(ze)}),E=x.pop(),L!==null&&L.renderEnd(),re},this.compileAsync=function(I,K,fe=null){let re=this.compile(I,K,fe);return new Promise(ae=>{function ze(){if(re.forEach(function(qe){let Ve=ge.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&re.delete(qe)}),re.size===0){ae(I);return}setTimeout(ze,10)}je.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Et=null;function Ut(I){Et&&Et(I)}function En(){Kt.stop()}function Ft(){Kt.start()}let Kt=new cd;Kt.setAnimationLoop(Ut),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(I){Et=I,Re.setAnimationLoop(I),I===null?Kt.stop():Kt.start()},Re.addEventListener("sessionstart",En),Re.addEventListener("sessionend",Ft),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(I,K);let fe=Re.enabled===!0&&Re.isPresenting===!0,re=D!==null&&(Y===null||fe)&&D.begin(T,Y);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(K),K=Re.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,K,Y),E=ne.get(I,x.length),E.init(K),E.state.textureUnits=ye.getTextureUnits(),x.push(E),ce.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?R.setFromArrayCamera(K):j.setFromProjectionMatrix(ce,Fn,K.reversedDepth),te=this.localClippingEnabled,W=he.init(this.clippingPlanes,te),A=Ee.get(I,_.length),A.init(),_.push(A),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let qe=T.xr.getDepthSensingMesh();qe!==null&&ai(qe,K,-1/0,T.sortObjects)}ai(I,K,0,T.sortObjects),A.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&A.sort(pe,Be),He=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,He&&k.addToRenderList(A,I),this.info.autoReset===!0&&this.info.reset(),W===!0&&he.beginShadows();let ae=E.state.shadowsArray;if(be.render(ae,I,K),W===!0&&he.endShadows(),(re&&D.hasRenderPass())===!1){let qe=A.opaque,Oe=A.transmissive;if(E.setupLights(),K.isArrayCamera){let Ve=K.cameras;if(Oe.length>0)for(let Ke=0,st=Ve.length;Ke<st;Ke++){let ft=Ve[Ke];Kn(qe,Oe,I,ft)}He&&k.render(I);for(let Ke=0,st=Ve.length;Ke<st;Ke++){let ft=Ve[Ke];jt(A,I,ft,ft.viewport)}}else Oe.length>0&&Kn(qe,Oe,I,K),He&&k.render(I),jt(A,I,K)}Y!==null&&N===0&&(ye.updateMultisampleRenderTarget(Y),ye.updateRenderTargetMipmap(Y)),re&&D.end(T),I.isScene===!0&&I.onAfterRender(T,I,K),Le.resetDefaultState(),O=-1,Z=null,x.pop(),x.length>0?(E=x[x.length-1],ye.setTextureUnits(E.state.textureUnits),W===!0&&he.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function ai(I,K,fe,re){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let qe=K.isArrayCamera?R:j;if(!I.frustumCulled||I.intersectsFrustum(qe)){re&&Se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ce);let Oe=xe.update(I),Ve=I.material;Ve.visible&&A.push(I,Oe,Ve,fe,Se.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let qe=K.isArrayCamera?R:j;if(!I.frustumCulled||I.intersectsFrustum(qe)){let Oe=xe.update(I),Ve=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Se.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Se.copy(Oe.boundingSphere.center)),Se.applyMatrix4(I.matrixWorld).applyMatrix4(ce)),Array.isArray(Ve)){let Ke=Oe.groups;for(let st=0,ft=Ke.length;st<ft;st++){let Ze=Ke[st],pt=Ve[Ze.materialIndex];pt&&pt.visible&&A.push(I,Oe,pt,fe,Se.z,Ze,K)}}else Ve.visible&&A.push(I,Oe,Ve,fe,Se.z,null,K)}}}let ze=I.children;for(let qe=0,Oe=ze.length;qe<Oe;qe++)ai(ze[qe],K,fe,re)}function jt(I,K,fe,re){let{opaque:ae,transmissive:ze,transparent:qe}=I;E.setupLightsView(fe),W===!0&&he.setGlobalState(T.clippingPlanes,fe),re&&Me.viewport(V.copy(re)),ae.length>0&&hn(ae,K,fe),ze.length>0&&hn(ze,K,fe),qe.length>0&&hn(qe,K,fe),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Kn(I,K,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[re.id]===void 0){let Ze=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[re.id]=new Cn(1,1,{generateMipmaps:!0,type:Ze?Zn:xn,minFilter:vi,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let ze=E.state.transmissionRenderTarget[re.id],qe=re.viewport||V;ze.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);let Oe=T.getRenderTarget(),Ve=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(ze),T.getClearColor(G),ee=T.getClearAlpha(),ee<1&&T.setClearColor(16777215,.5),T.clear(),He&&k.render(fe);let st=T.toneMapping;T.toneMapping=si;let ft=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),E.setupLightsView(re),W===!0&&he.setGlobalState(T.clippingPlanes,re),hn(I,fe,re),ye.updateMultisampleRenderTarget(ze),ye.updateRenderTargetMipmap(ze),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let pt=0,Bt=K.length;pt<Bt;pt++){let At=K[pt],{object:bt,geometry:Qt,material:$e,group:un}=At;if($e.side===On&&bt.layers.test(re.layers)){let yt=$e.side;$e.side=Ht,$e.needsUpdate=!0,bn(bt,fe,re,Qt,$e,un),$e.side=yt,$e.needsUpdate=!0,Ze=!0}}Ze===!0&&(ye.updateMultisampleRenderTarget(ze),ye.updateRenderTargetMipmap(ze))}T.setRenderTarget(Oe,Ve,Ke),T.setClearColor(G,ee),ft!==void 0&&(re.viewport=ft),T.toneMapping=st}function hn(I,K,fe){let re=K.isScene===!0?K.overrideMaterial:null;for(let ae=0,ze=I.length;ae<ze;ae++){let qe=I[ae],{object:Oe,geometry:Ve,group:Ke}=qe,st=qe.material;st.allowOverride===!0&&re!==null&&(st=re),Oe.layers.test(fe.layers)&&bn(Oe,K,fe,Ve,st,Ke)}}function bn(I,K,fe,re,ae,ze){L!==null&&ae.isNodeMaterial&&L.setObject(I,ae),I.onBeforeRender(T,K,fe,re,ae,ze),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ae.onBeforeRender(T,K,fe,re,I,ze),ae.transparent===!0&&ae.side===On&&ae.forceSinglePass===!1?(ae.side=Ht,ae.needsUpdate=!0,T.renderBufferDirect(fe,K,re,ae,I,ze),ae.side=zi,ae.needsUpdate=!0,T.renderBufferDirect(fe,K,re,ae,I,ze),ae.side=On):T.renderBufferDirect(fe,K,re,ae,I,ze),I.onAfterRender(T,K,fe,re,ae,ze)}function wn(I){let K=0;for(let fe of I)fe.texture!==null&&K++;return K}function jn(I,K,fe){K.isScene!==!0&&(K=Ne);let re=ge.get(I),ae=E.state.lights,ze=E.state.shadowsArray,qe=ae.state.version,Oe=ue.getParameters(I,ae.state,ze,K,fe,E.state.lightProbeGridArray),Ve=ue.getProgramCacheKey(Oe),Ke=re.programs;re.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,re.fog=K.fog;let st=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;re.envMap=U.get(I.envMap||re.environment,st),re.envMapRotation=re.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",ut),Ke=new Map,re.programs=Ke,re.programVariants=new Map);let ft=Ke.get(Ve);if(ft!==void 0){if(re.currentProgram===ft&&re.lightsStateVersion===qe)return Ks(I,Oe),ft}else Oe.uniforms=ue.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,fe,Oe),I.onBeforeCompile(Oe,T),ft=ue.acquireProgram(Oe,Ve),Ke.set(Ve,ft),re.uniforms=Oe.uniforms;let Ze=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ze.clippingPlanes=he.uniform),Ks(I,Oe),re.needsLights=Pl(I),re.lightsStateVersion=qe,re.needsLights&&(Ze.ambientLightColor.value=ae.state.ambient,Ze.lightProbe.value=ae.state.probe,Ze.sunLights.value=ae.state.sun,Ze.sunLightShadows.value=ae.state.sunShadow,Ze.directionalLights.value=ae.state.directional,Ze.directionalLightShadows.value=ae.state.directionalShadow,Ze.spotLights.value=ae.state.spot,Ze.spotLightShadows.value=ae.state.spotShadow,Ze.rectAreaLights.value=ae.state.rectArea,Ze.ltc_1.value=ae.state.rectAreaLTC1,Ze.ltc_2.value=ae.state.rectAreaLTC2,Ze.pointLights.value=ae.state.point,Ze.pointLightShadows.value=ae.state.pointShadow,Ze.hemisphereLights.value=ae.state.hemi,Ze.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ze.sunShadowCascade.value=ae.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ae.state.spotLightMatrix,Ze.spotLightMap.value=ae.state.spotLightMap,Ze.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=wn(E.state.lightProbeGridArray),re.currentProgram=ft,re.uniformsList=null,ft}function Al(I,K,fe,re,ae){let ze=ge.get(I),qe=ze.currentProgram.id+","+re+","+ae,Oe=ze.programVariants.get(qe);return Oe===void 0?(Oe=jn(I,K,fe),ze.programVariants.set(qe,Oe)):(ze.currentProgram=Oe,ze.uniformsList=null,ze.outputColorSpace=re,ze.toneMapping=ae),Oe}function Rl(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Xs.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Ks(I,K){let fe=ge.get(I);fe.outputColorSpace=K.outputColorSpace,fe.batching=K.batching,fe.batchingColor=K.batchingColor,fe.instancing=K.instancing,fe.instancingColor=K.instancingColor,fe.instancingMorph=K.instancingMorph,fe.skinning=K.skinning,fe.morphTargets=K.morphTargets,fe.morphNormals=K.morphNormals,fe.morphColors=K.morphColors,fe.morphTargetsCount=K.morphTargetsCount,fe.numClippingPlanes=K.numClippingPlanes,fe.numIntersection=K.numClipIntersection,fe.vertexAlphas=K.vertexAlphas,fe.vertexTangents=K.vertexTangents,fe.toneMapping=K.toneMapping}function ho(I,K,fe,re,ae){K.isScene!==!0&&(K=Ne),ye.resetTextureUnits();let ze=K.fog,qe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?K.environment:null,Oe=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:mt.workingColorSpace,Ve=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ke=U.get(re.envMap||qe,Ve),st=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ft=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ze=!!fe.morphAttributes.position,pt=!!fe.morphAttributes.normal,Bt=!!fe.morphAttributes.color,At=si;re.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(At=T.toneMapping);let bt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Qt=bt!==void 0?bt.length:0,$e=ge.get(re),un=E.state.lights;if(W===!0&&(te===!0||I!==Z)){let Lt=I===Z&&re.id===O;he.setState(re,I,Lt)}let yt=!1,Vi=!1;re.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==un.state.version||ae.isBatchedMesh&&$e.batching===!1||!ae.isBatchedMesh&&$e.batching===!0||ae.isBatchedMesh&&$e.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&$e.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&$e.instancing===!1||!ae.isInstancedMesh&&$e.instancing===!0||ae.isSkinnedMesh&&$e.skinning===!1||!ae.isSkinnedMesh&&$e.skinning===!0||ae.isInstancedMesh&&$e.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&$e.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&$e.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&$e.instancingMorph===!1&&ae.morphTexture!==null||$e.envMap!==Ke||re.fog===!0&&$e.fog!==ze||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==he.numPlanes||$e.numIntersection!==he.numIntersection)||$e.vertexAlphas!==st||$e.vertexTangents!==ft||$e.morphTargets!==Ze||$e.morphNormals!==pt||$e.morphColors!==Bt||$e.morphTargetsCount!==Qt||$e.numLightProbeGrids!==wn(E.state.lightProbeGridArray)?yt=!0:($e.outputColorSpace!==Oe||$e.toneMapping!==At)&&(Vi=!0):(yt=!0,$e.__version=re.version);let en=$e.currentProgram;(yt===!0||Vi===!0)&&(en=Vi===!0?Al(re,K,ae,Oe,At):jn(re,K,ae),L&&re.isNodeMaterial&&L.onUpdateProgram(re,en,$e));let uo=!1,bi=!1,Wi=!1,xt=en.getUniforms(),Jt=$e.uniforms;if(Me.useProgram(en.program)&&(uo=!0,bi=!0,Wi=!0),re.id!==O&&(O=re.id,bi=!0),uo||Z!==I){Me.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xt.setValue(X,"projectionMatrix",I.projectionMatrix),xt.setValue(X,"viewMatrix",I.matrixWorldInverse);let Xt=xt.map.cameraPosition;Xt!==void 0&&Xt.setValue(X,we.setFromMatrixPosition(I.matrixWorld)),at.logarithmicDepthBuffer&&xt.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xt.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),Z!==I&&(Z=I,bi=!0,Wi=!0)}if($e.needsLights&&(un.state.sunShadowMap.length>0&&xt.setValue(X,"sunShadowMap",un.state.sunShadowMap,ye),un.state.directionalShadowMap.length>0&&xt.setValue(X,"directionalShadowMap",un.state.directionalShadowMap,ye),un.state.spotShadowMap.length>0&&xt.setValue(X,"spotShadowMap",un.state.spotShadowMap,ye),un.state.pointShadowMap.length>0&&xt.setValue(X,"pointShadowMap",un.state.pointShadowMap,ye)),ae.isSkinnedMesh){xt.setOptional(X,ae,"bindMatrix"),xt.setOptional(X,ae,"bindMatrixInverse");let Lt=ae.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),xt.setValue(X,"boneTexture",Lt.boneTexture,ye))}ae.isBatchedMesh&&(xt.setOptional(X,ae,"batchingTexture"),xt.setValue(X,"batchingTexture",ae._matricesTexture,ye),xt.setOptional(X,ae,"batchingIdTexture"),xt.setValue(X,"batchingIdTexture",ae._indirectTexture,ye),xt.setOptional(X,ae,"batchingColorTexture"),ae._colorsTexture!==null&&xt.setValue(X,"batchingColorTexture",ae._colorsTexture,ye));let kn=fe.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&de.update(ae,fe,en),(bi||$e.receiveShadow!==ae.receiveShadow)&&($e.receiveShadow=ae.receiveShadow,xt.setValue(X,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&K.environment!==null&&(Jt.envMapIntensity.value=K.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=o_()),bi){if(xt.setValue(X,"toneMappingExposure",T.toneMappingExposure),$e.needsLights&&Cl(Jt,Wi),ze&&re.fog===!0&&Te.refreshFogUniforms(Jt,ze),Te.refreshMaterialUniforms(Jt,re,q,me,E.state.transmissionRenderTarget[I.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Lt=v,Xt=0;for(let li of E.state.lightProbeGridArray)li.texture!==null&&(Lt.textures[Xt]=li.texture,Lt.min[Xt]=li.boundingBox.min,Lt.max[Xt]=li.boundingBox.max,Lt.resolution[Xt]=li.resolution,Xt++);for(let li in Lt)Lt[li].length=Xt;Jt.probesSH.value=Lt.textures,Jt.probesMin.value=Lt.min,Jt.probesMax.value=Lt.max,Jt.probesResolution.value=Lt.resolution}Xs.upload(X,Rl($e),Jt,ye)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Xs.upload(X,Rl($e),Jt,ye),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xt.setValue(X,"center",ae.center),xt.setValue(X,"modelViewMatrix",ae.modelViewMatrix),xt.setValue(X,"normalMatrix",ae.normalMatrix),xt.setValue(X,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Lt=re.uniformsGroups;for(let Xt=0,li=Lt.length;Xt<li;Xt++){let uh=Lt[Xt];Ye.update(uh,en),Ye.bind(uh,en)}}return en}function Cl(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Pl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(I,K,fe){let re=ge.get(I);re.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ge.get(I.texture).__webglTexture=K,ge.get(I.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let fe=ge.get(I);fe.__webglFramebuffer=K,fe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,fe=0){Y=I,F=K,N=fe;let re=null,ae=!1,ze=!1;if(I){let Oe=ge.get(I);if(Oe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(X.FRAMEBUFFER,Oe.__webglFramebuffer),V.copy(I.viewport),ie.copy(I.scissor),Q=I.scissorTest,Me.viewport(V),Me.scissor(ie),Me.setScissorTest(Q),O=-1;return}else if(Oe.__webglFramebuffer===void 0)ye.setupRenderTarget(I);else if(Oe.__hasExternalTextures)ye.rebindTextures(I,ge.get(I.texture).__webglTexture,ge.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let st=I.depthTexture;if(Oe.__boundDepthTexture!==st){if(st!==null&&ge.has(st)&&(I.width!==st.image.width||I.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ze=!0);let Ke=ge.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?re=Ke[K][fe]:re=Ke[K],ae=!0):I.samples>0&&ye.useMultisampledRTT(I)===!1?re=ge.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?re=Ke[fe]:re=Ke,V.copy(I.viewport),ie.copy(I.scissor),Q=I.scissorTest}else V.copy(se).multiplyScalar(q).floor(),ie.copy(Ie).multiplyScalar(q).floor(),Q=$;if(fe!==0&&(re=b),Me.bindFramebuffer(X.FRAMEBUFFER,re)&&Me.drawBuffers(I,re),Me.viewport(V),Me.scissor(ie),Me.setScissorTest(Q),ae){let Oe=ge.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,fe)}else if(ze){let Oe=K;for(let Ve=0;Ve<I.textures.length;Ve++){let Ke=ge.get(I.textures[Ve]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ve,Ke.__webglTexture,fe,Oe)}}else if(I!==null&&fe!==0){let Oe=ge.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Oe.__webglTexture,fe)}O=-1};function hh(I){let K=ge.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=at.textureFormatReadable(I.format),K.__typeReadable=at.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,fe,re,ae,ze,qe,Oe=0){if(!(I&&I.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ge.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){Me.bindFramebuffer(X.FRAMEBUFFER,Ve);try{let Ke=I.textures[Oe],st=Ke.format,ft=Ke.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);let Ze=hh(Ke);if(Ze.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-re&&fe>=0&&fe<=I.height-ae&&X.readPixels(K,fe,re,ae,Ae.convert(st),Ae.convert(ft),ze)}finally{let Ke=Y!==null?ge.get(Y).__webglFramebuffer:null;Me.bindFramebuffer(X.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,K,fe,re,ae,ze,qe,Oe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ge.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(K>=0&&K<=I.width-re&&fe>=0&&fe<=I.height-ae){Me.bindFramebuffer(X.FRAMEBUFFER,Ve);let Ke=I.textures[Oe],st=Ke.format,ft=Ke.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);let Ze=hh(Ke);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,pt),X.bufferData(X.PIXEL_PACK_BUFFER,ze.byteLength,X.STREAM_READ),X.readPixels(K,fe,re,ae,Ae.convert(st),Ae.convert(ft),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Bt=Y!==null?ge.get(Y).__webglFramebuffer:null;Me.bindFramebuffer(X.FRAMEBUFFER,Bt);let At=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Du(X,At,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,pt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ze),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(pt),X.deleteSync(At),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,fe=0){let re=Math.pow(2,-fe),ae=Math.floor(I.image.width*re),ze=Math.floor(I.image.height*re),qe=K!==null?K.x:0,Oe=K!==null?K.y:0;ye.setTexture2D(I,0),X.copyTexSubImage2D(X.TEXTURE_2D,fe,0,0,qe,Oe,ae,ze),Me.unbindTexture()},this.copyTextureToTexture=function(I,K,fe=null,re=null,ae=0,ze=0){let qe,Oe,Ve,Ke,st,ft,Ze,pt,Bt,At=I.isCompressedTexture?I.mipmaps[ze]:I.image;if(fe!==null)qe=fe.max.x-fe.min.x,Oe=fe.max.y-fe.min.y,Ve=fe.isBox3?fe.max.z-fe.min.z:1,Ke=fe.min.x,st=fe.min.y,ft=fe.isBox3?fe.min.z:0;else{let xt=Math.pow(2,-ae);qe=Math.floor(At.width*xt),Oe=Math.floor(At.height*xt),I.isDataArrayTexture?Ve=At.depth:I.isData3DTexture?Ve=Math.floor(At.depth*xt):Ve=1,Ke=0,st=0,ft=0}re!==null?(Ze=re.x,pt=re.y,Bt=re.z):(Ze=0,pt=0,Bt=0);let bt=Ae.convert(K.format),Qt=Ae.convert(K.type),$e;K.isData3DTexture?(ye.setTexture3D(K,0),$e=X.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ye.setTexture2DArray(K,0),$e=X.TEXTURE_2D_ARRAY):(ye.setTexture2D(K,0),$e=X.TEXTURE_2D),Me.activeTexture(X.TEXTURE0),Me.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,K.flipY),Me.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Me.pixelStorei(X.UNPACK_ALIGNMENT,K.unpackAlignment);let un=Me.getParameter(X.UNPACK_ROW_LENGTH),yt=Me.getParameter(X.UNPACK_IMAGE_HEIGHT),Vi=Me.getParameter(X.UNPACK_SKIP_PIXELS),en=Me.getParameter(X.UNPACK_SKIP_ROWS),uo=Me.getParameter(X.UNPACK_SKIP_IMAGES);Me.pixelStorei(X.UNPACK_ROW_LENGTH,At.width),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,At.height),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Ke),Me.pixelStorei(X.UNPACK_SKIP_ROWS,st),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,ft);let bi=I.isDataArrayTexture||I.isData3DTexture,Wi=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let xt=ge.get(I),Jt=ge.get(K),kn=ge.get(xt.__renderTarget),Lt=ge.get(Jt.__renderTarget);Me.bindFramebuffer(X.READ_FRAMEBUFFER,kn.__webglFramebuffer),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<Ve;Xt++)bi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.get(I).__webglTexture,ae,ft+Xt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.get(K).__webglTexture,ze,Bt+Xt)),X.blitFramebuffer(Ke,st,Ke+qe,st+Oe,Ze,pt,Ze+qe,pt+Oe,X.DEPTH_BUFFER_BIT,X.NEAREST);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ae!==0||I.isRenderTargetTexture||ge.has(I)){let xt=ge.get(I),Jt=ge.get(K);Me.bindFramebuffer(X.READ_FRAMEBUFFER,P),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,H);for(let kn=0;kn<Ve;kn++)bi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xt.__webglTexture,ae,ft+kn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xt.__webglTexture,ae),Wi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Jt.__webglTexture,ze,Bt+kn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Jt.__webglTexture,ze),ae!==0?X.blitFramebuffer(Ke,st,Ke+qe,st+Oe,Ze,pt,Ze+qe,pt+Oe,X.COLOR_BUFFER_BIT,X.NEAREST):Wi?X.copyTexSubImage3D($e,ze,Ze,pt,Bt+kn,Ke,st,qe,Oe):X.copyTexSubImage2D($e,ze,Ze,pt,Ke,st,qe,Oe);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Wi?I.isDataTexture||I.isData3DTexture?X.texSubImage3D($e,ze,Ze,pt,Bt,qe,Oe,Ve,bt,Qt,At.data):K.isCompressedArrayTexture?X.compressedTexSubImage3D($e,ze,Ze,pt,Bt,qe,Oe,Ve,bt,At.data):X.texSubImage3D($e,ze,Ze,pt,Bt,qe,Oe,Ve,bt,Qt,At):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ze,Ze,pt,qe,Oe,bt,Qt,At.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ze,Ze,pt,At.width,At.height,bt,At.data):X.texSubImage2D(X.TEXTURE_2D,ze,Ze,pt,qe,Oe,bt,Qt,At);Me.pixelStorei(X.UNPACK_ROW_LENGTH,un),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,yt),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Vi),Me.pixelStorei(X.UNPACK_SKIP_ROWS,en),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,uo),ze===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&X.generateMipmap($e),Me.unbindTexture()},this.initRenderTarget=function(I){ge.get(I).__webglFramebuffer===void 0&&ye.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ye.setTextureCube(I,0):I.isData3DTexture?ye.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ye.setTexture2DArray(I,0):ye.setTexture2D(I,0),Me.unbindTexture()},this.resetState=function(){F=0,N=0,Y=null,Me.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var vd={type:"change"},sh={type:"start"},Sd={type:"end"},Ml=new Ii,Md=new Rn,a_=Math.cos(70*zt.DEG2RAD),Vt=new B,_n=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,Sl=class extends Zr{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Zt,this._lastTargetPosition=new B,this._quat=new Zt().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ks,this._sphericalDelta=new ks,this._scale=1,this._panOffset=new B,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new B,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=c_.bind(this),this._onPointerDown=l_.bind(this),this._onPointerUp=h_.bind(this),this._onContextMenu=x_.bind(this),this._onMouseWheel=f_.bind(this),this._onKeyDown=p_.bind(this),this._onTouchStart=m_.bind(this),this._onTouchMove=g_.bind(this),this._onMouseDown=u_.bind(this),this._onMouseMove=d_.bind(this),this._interceptControlDown=__.bind(this),this._interceptControlUp=y_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vd),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ml.origin.copy(this.object.position),Ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ml.direction))<a_?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ml.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(vd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function l_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function c_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function h_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sd),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function u_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=vt.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(sh)}function d_(i){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function f_(i){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(i.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sd))}function p_(i){this.enabled!==!1&&this._handleKeyDown(i)}function m_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(i),this.state=vt.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(i),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=vt.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(sh)}function g_(i){switch(this._trackPointer(i),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=vt.NONE}}function x_(i){this.enabled!==!1&&i.preventDefault()}function __(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zs=class i extends ve{constructor(){let e=i.SkyShader,t=new an({name:e.name,uniforms:ml.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ht,depthWrite:!1});super(new ke(1,1,1),t),this.isSky=!0}};Zs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new B},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $s(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],m=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[m].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ed(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<f;++m){let p=[];for(let M=0;M<o[h].length;++M)p.push(o[h][M][m]);let d=Ed(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new gt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let m=0,p=h.count;m<p;m++)for(let d=0;d<t;d++){let M=h.getComponent(m,d);a.setComponent(m+f,d,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function El(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function vn(i,{colorSpace:e=Jn,repeatX:t=1,repeatY:n=1,anisotropy:s=8}={}){let r=new wt(i);return r.wrapS=rn,r.wrapT=rn,r.repeat.set(t,n),r.colorSpace=e,r.anisotropy=s,r.needsUpdate=!0,r}function bd(i){let e=new De(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]}function wd({lanesPerDirection:i=3,weathering:e=.35}={}){let s=El(41091),r=yn(1024,1024),o=yn(1024,1024),a=yn(1024,1024),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#2b2e33",l.fillRect(0,0,1024,1024),c.fillStyle="rgb(208,208,208)",c.fillRect(0,0,1024,1024),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,1024,1024);let f=l.getImageData(0,0,1024,1024),m=c.getImageData(0,0,1024,1024),p=h.getImageData(0,0,1024,1024),d=f.data,M=m.data,u=p.data;for(let T=0;T<1024*1024;T++){let C=(s()-.5)*26,L=s()>.965?24:s()<.035?-18:0,b=T*4,P=42+C+L;d[b]=Math.max(18,Math.min(95,P+1)),d[b+1]=Math.max(18,Math.min(96,P+2)),d[b+2]=Math.max(20,Math.min(102,P+5)),d[b+3]=255;let H=Math.max(135,Math.min(248,212-L*.8+C*.6));M[b]=M[b+1]=M[b+2]=H,M[b+3]=255;let F=Math.max(70,Math.min(200,128+C*1.4+L*1.5));u[b]=u[b+1]=u[b+2]=F,u[b+3]=255}l.putImageData(f,0,0),c.putImageData(m,0,0),h.putImageData(p,0,0);let g=.075,y=.032,S=.5-g-y;function v(T,C){for(let L of[-.26,.26]){let b=(T+L*C)*1024,P=C*.24*1024,H=l.createLinearGradient(b-P,0,b+P,0);H.addColorStop(0,"rgba(14,15,18,0)"),H.addColorStop(.5,`rgba(12,13,16,${.26+e*.18})`),H.addColorStop(1,"rgba(14,15,18,0)"),l.fillStyle=H,l.fillRect(b-P,0,P*2,1024);let F=c.createLinearGradient(b-P,0,b+P,0);F.addColorStop(0,"rgba(140,140,140,0)"),F.addColorStop(.5,`rgba(120,120,120,${.32+e*.14})`),F.addColorStop(1,"rgba(140,140,140,0)"),c.fillStyle=F,c.fillRect(b-P,0,P*2,1024)}}let A=S/i;for(let T=0;T<2;T++){let C=T===0?g:.5+y;for(let L=0;L<i;L++)v(C+(L+.5)*A,A)}let E=Math.round(6+e*18);l.strokeStyle="rgba(15,16,18,0.62)",c.strokeStyle="rgba(110,110,110,0.55)";for(let T=0;T<E;T++){let C=(g+s()*(1-g*2))*1024,L=s()*1024;l.lineWidth=1.5+s()*1.8,l.beginPath(),l.moveTo(C,L);for(let b=0;b<14;b++)C+=(s()-.5)*32,L+=(s()-.35)*44,l.lineTo(C,L);l.stroke()}let _=Math.max(.58,.94-e*.28);l.fillStyle=`rgba(232,235,238,${_})`,l.fillRect(g*1024-4,0,7,1024),l.fillRect((1-g)*1024-3,0,7,1024),l.fillStyle=`rgba(234,179,48,${_})`,l.fillRect((.5-y-.008)*1024,0,7,1024),l.fillRect((.5+y+.001)*1024,0,7,1024),l.fillStyle=`rgba(228,232,236,${_})`;let x=4,D=1024/x;for(let T=0;T<2;T++){let C=T===0?g:.5+y;for(let L=1;L<i;L++){let b=(C+L*A)*1024-3;for(let P=0;P<x;P++)l.fillRect(b,P*D+22,6,D*.42)}}return l.fillStyle="#3e4249",l.fillRect(0,1010,1024,14),l.fillStyle="#181a1e",l.fillRect(0,1016,1024,3),c.fillStyle="rgb(95,95,95)",c.fillRect(0,1010,1024,14),h.fillStyle="rgb(185,185,185)",h.fillRect(0,1010,1024,14),h.fillStyle="rgb(45,45,45)",h.fillRect(0,1016,1024,3),{map:vn(r,{colorSpace:lt}),roughnessMap:vn(o),bumpMap:vn(a)}}function Td({paintColor:i="#b83b24",weathering:e=.35}={}){let s=El(88317),[r,o,a]=bd(i),l=yn(512,512),c=yn(512,512),h=yn(512,512),f=l.getContext("2d"),m=c.getContext("2d"),p=h.getContext("2d");f.fillStyle=`rgb(${r},${o},${a})`,f.fillRect(0,0,512,512),m.fillStyle="rgb(112,112,112)",m.fillRect(0,0,512,512),p.fillStyle="rgb(128,128,128)",p.fillRect(0,0,512,512);for(let S=0;S<420;S++){let v=s()*512,A=s()*512,E=24+s()*90,_=24+s()*120,x=(s()-.5)*20;f.fillStyle=`rgba(${Math.max(0,Math.min(255,r+x))},${Math.max(0,Math.min(255,o+x))},${Math.max(0,Math.min(255,a+x))},0.16)`,f.fillRect(v,A,E,_);let D=Math.round(92+s()*68);m.fillStyle=`rgba(${D},${D},${D},0.22)`,m.fillRect(v,A,E,_)}let d=4,M=4,u=512/d,g=512/M;for(let S=0;S<M;S++){let v=S*g;f.fillStyle="rgba(0,0,0,0.28)",f.fillRect(0,v,512,3),f.fillStyle="rgba(255,255,255,0.08)",f.fillRect(0,v+3,512,2),p.fillStyle="rgb(55,55,55)",p.fillRect(0,v,512,3);for(let A=10;A<512;A+=18)f.fillStyle="rgba(0,0,0,0.22)",f.beginPath(),f.arc(A,v+10,2.3,0,Math.PI*2),f.fill(),p.fillStyle="rgb(220,220,220)",p.beginPath(),p.arc(A,v+10,2.4,0,Math.PI*2),p.fill()}for(let S=0;S<d;S++){let v=S*u;f.fillStyle="rgba(0,0,0,0.24)",f.fillRect(v,0,3,512),p.fillStyle="rgb(60,60,60)",p.fillRect(v,0,3,512)}let y=Math.round(18+e*75);for(let S=0;S<y;S++){let v=s()*512,A=Math.floor(s()*M)*g+4,E=26+s()*(90+e*140),_=2+s()*7,x=f.createLinearGradient(0,A,0,A+E);x.addColorStop(0,`rgba(92,42,22,${.25+e*.4})`),x.addColorStop(.55,`rgba(74,36,20,${.12+e*.22})`),x.addColorStop(1,"rgba(74,36,20,0)"),f.fillStyle=x,f.fillRect(v,A,_,E);let D=m.createLinearGradient(0,A,0,A+E);D.addColorStop(0,`rgba(235,235,235,${.4+e*.45})`),D.addColorStop(1,"rgba(235,235,235,0)"),m.fillStyle=D,m.fillRect(v,A,_,E)}return{map:vn(l,{colorSpace:lt,repeatX:2,repeatY:4}),roughnessMap:vn(c,{repeatX:2,repeatY:4}),bumpMap:vn(h,{repeatX:2,repeatY:4})}}function rh({tideStain:i=!1,weathering:e=.35}={}){let s=El(i?55201:33019),r=yn(512,512),o=yn(512,512),a=yn(512,512),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#919496",l.fillRect(0,0,512,512),c.fillStyle="rgb(214,214,214)",c.fillRect(0,0,512,512),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,512,512);for(let f=0;f<650;f++){let m=s()*512,p=s()*512,d=10+s()*55,M=Math.round(122+(s()-.5)*44);l.fillStyle=`rgba(${M},${M},${M-2},0.16)`,l.fillRect(m,p,d,d*.7);let u=Math.round(110+s()*36);h.fillStyle=`rgba(${u},${u},${u},0.2)`,h.fillRect(m,p,d,d*.7)}for(let f=0;f<512;f+=64){l.fillStyle="rgba(40,42,45,0.22)",l.fillRect(0,f,512,2),h.fillStyle="rgb(82,82,82)",h.fillRect(0,f,512,2);for(let m=32;m<512;m+=64)l.fillStyle="rgba(32,34,36,0.34)",l.beginPath(),l.arc(m,f+32,3,0,Math.PI*2),l.fill(),h.fillStyle="rgb(60,60,60)",h.beginPath(),h.arc(m,f+32,3,0,Math.PI*2),h.fill()}for(let f=0;f<36+e*40;f++){let m=s()*512,p=s()*512*.5,d=60+s()*220,M=l.createLinearGradient(0,p,0,p+d);M.addColorStop(0,`rgba(48,50,48,${.18+e*.18})`),M.addColorStop(1,"rgba(48,50,48,0)"),l.fillStyle=M,l.fillRect(m,p,4+s()*14,d)}if(i){let f=l.createLinearGradient(0,281.6,0,512);f.addColorStop(0,"rgba(28,36,28,0)"),f.addColorStop(.45,"rgba(38,52,35,0.52)"),f.addColorStop(.75,"rgba(20,30,24,0.78)"),f.addColorStop(1,"rgba(14,19,18,0.88)"),l.fillStyle=f,l.fillRect(0,512*.55,512,512*.45);let m=c.createLinearGradient(0,512*.62,0,512);m.addColorStop(0,"rgba(214,214,214,0)"),m.addColorStop(.6,"rgba(75,75,75,0.75)"),m.addColorStop(1,"rgba(42,42,42,0.92)"),c.fillStyle=m,c.fillRect(0,512*.62,512,512*.38)}return{map:vn(r,{colorSpace:lt,repeatX:i?2:3,repeatY:i?1:2}),roughnessMap:vn(o,{repeatX:i?2:3,repeatY:i?1:2}),bumpMap:vn(a,{repeatX:i?2:3,repeatY:i?1:2})}}function Ad({paintColor:i="#b83b24"}={}){let[n,s,r]=bd(i),o=yn(256,256),a=yn(256,256),l=o.getContext("2d"),c=a.getContext("2d"),h=Math.round(n*.72+54),f=Math.round(s*.72+54),m=Math.round(r*.72+56);l.fillStyle=`rgb(${h},${f},${m})`,l.fillRect(0,0,256,256),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,256,256);for(let p=-256;p<512;p+=10)l.strokeStyle="rgba(0,0,0,0.22)",l.lineWidth=2.5,l.beginPath(),l.moveTo(p,0),l.lineTo(p+256*.5,256),l.stroke(),l.strokeStyle="rgba(255,255,255,0.16)",l.lineWidth=1.6,l.beginPath(),l.moveTo(p+3,0),l.lineTo(p+3+256*.5,256),l.stroke(),c.strokeStyle="rgb(215,215,215)",c.lineWidth=4,c.beginPath(),c.moveTo(p+4,0),c.lineTo(p+4+256*.5,256),c.stroke();return{map:vn(o,{colorSpace:lt,repeatX:60,repeatY:2}),bumpMap:vn(a,{repeatX:60,repeatY:2})}}function oh({route:i="101",title:e="BAY CROSSING",subtitle:t="EXPRESS LANES  \xB7  STAY IN LANE"}={}){let r=yn(512,192),o=r.getContext("2d");o.fillStyle="#0e5a3a",o.fillRect(0,0,512,192),o.strokeStyle="#e8ece9",o.lineWidth=7,o.strokeRect(10,10,492,172),o.fillStyle="#f2f4f2",o.fillRect(28,30,74,62),o.fillStyle="#111614",o.font="700 13px sans-serif",o.textAlign="center",o.fillText("ROUTE",65,48),o.font="800 32px sans-serif",o.fillText(i,65,82),o.fillStyle="#f4f6f4",o.textAlign="left",o.font="700 36px sans-serif",o.fillText(e,120,70),o.font="600 17px sans-serif",o.fillStyle="#cfe5d9",o.fillText(t,120,102),o.fillStyle="#f4f6f4";for(let a of[125,256,387])o.fillRect(a-5,126,10,26),o.beginPath(),o.moveTo(a-16,148),o.lineTo(a+16,148),o.lineTo(a,170),o.closePath(),o.fill();return vn(r,{colorSpace:lt,repeatX:1,repeatY:1})}function Rd(){let t=El(77301),n=yn(256,512),s=n.getContext("2d");s.fillStyle="#2b2e33",s.fillRect(0,0,256,512);let r=s.getImageData(0,0,256,512);for(let o=0;o<256*512;o++){let a=(t()-.5)*22,l=o*4;r.data[l]=Math.max(20,Math.min(82,43+a)),r.data[l+1]=Math.max(20,Math.min(84,45+a)),r.data[l+2]=Math.max(24,Math.min(90,49+a)),r.data[l+3]=255}return s.putImageData(r,0,0),s.fillStyle="rgba(245, 185, 50, 0.9)",s.fillRect(14,0,8,512),s.fillStyle="rgba(232, 236, 240, 0.9)",s.fillRect(234,0,8,512),s.strokeStyle="rgba(238, 242, 246, 0.52)",s.lineWidth=10,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(256*.3,512*.62),s.lineTo(256*.5,512*.42),s.lineTo(256*.7,512*.62),s.stroke(),vn(n,{colorSpace:lt,repeatX:1,repeatY:4})}function ah({direction:i="up",title:e="UPPER DECK",subtitle:t="TRANSFER RAMP  \u2197"}={}){let r=yn(512,160),o=r.getContext("2d");return o.fillStyle=i==="up"?"#0d5c3e":"#124270",o.fillRect(0,0,512,160),o.strokeStyle="#f1f5f9",o.lineWidth=7,o.strokeRect(10,10,492,140),o.fillStyle=i==="up"?"#34d399":"#38bdf8",o.beginPath(),i==="up"?(o.moveTo(64,38),o.lineTo(100,114),o.lineTo(28,114)):(o.moveTo(64,118),o.lineTo(100,42),o.lineTo(28,42)),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.textAlign="left",o.font="800 38px sans-serif",o.fillText(e,124,76),o.fillStyle="#dbeafe",o.font="600 21px sans-serif",o.fillText(t,124,118),vn(r,{colorSpace:lt,repeatX:1,repeatY:1})}var lh={mainSpan:448,sideSpan:176,approachLength:144,bayLength:16,deckWidth:38,walkwayWidth:2.5,deckClearance:52,deckCamber:6.5,towerHeight:174,trussDepth:9.8,doubleDeck:!0,cableRadius:.56,paintColor:"#b83c24",weathering:.35,lanesPerDirection:3};function v_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Wt(i){let e=i.filter(Boolean).map(v_);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function Ue(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new ke(i,e,t);if(o||a||l){let h=new ot().makeRotationFromEuler(new Pn(o,a,l));c.applyMatrix4(h)}return(n||s||r)&&c.translate(n,s,r),c}function Mn(i,e,t,n){let s=new B().subVectors(e,i),r=s.length();if(r<1e-4)return null;let o=new ke(t,n,r),a=new B().addVectors(i,e).multiplyScalar(.5),l=new Zt().setFromUnitVectors(new B(0,0,1),s.clone().normalize()),c=new ot().compose(a,l,new B(1,1,1));return o.applyMatrix4(c),o}function Cd(i=1.15,e=.72,t=.24){let n=new Bs,s=e/2,r=t/2;return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,.14),n.lineTo(r+.08,.36),n.lineTo(r,i),n.lineTo(-r,i),n.lineTo(-r-.08,.36),n.lineTo(-s,.14),n.closePath(),n}function M_(i,e,t,n){let s=.075*i,r=.032*i,a=(i*.5-s-r)/e,l=r+(n+.5)*a;return t*l}function Ld(i,e){let t=.075*i,n=.032*i,r=(i*.5-t-n)/e,o=Math.max(.95,n+.12),a=n+r+.35;return{innerEdge:o,outerEdge:a,width:a-o,center:(o+a)*.5}}function S_(i,e,t,n={}){let{openCenterSlots:s=!1,openMedianTop:r=!1,openMedianBottom:o=!1,openTopPlusX:a=!1,openBottomPlusX:l=!1,openTopMinusX:c=!1,openBottomMinusX:h=!1}=n,f=i.bayLength,m=i.deckWidth,p=m/2,d=i.walkwayWidth,M=p+.42,u=.78,g=Ld(m,i.lanesPerDirection),y=[];if(s&&i.doubleDeck){let N=p-.3-g.outerEdge,Y=g.outerEdge+N*.5;y.push(Ue(N,u,f,-Y,-u/2,0)),y.push(Ue(N,u,f,Y,-u/2,0)),y.push(Ue(g.innerEdge*2,u,f,0,-u/2,0))}else{let N=new ke(m-.6,u,f);N.translate(0,-u/2,0),y.push(N)}if(a&&y.push(Ue(4.8,u,f,p+1.85,-u/2,0)),c&&y.push(Ue(4.8,u,f,-(p+1.85),-u/2,0)),i.doubleDeck){let N=new ke(m-.6,u,f);N.translate(0,t-u/2,0),y.push(N),l&&y.push(Ue(4.8,u,f,p+1.85,t-u/2,0)),h&&y.push(Ue(4.8,u,f,-(p+1.85),t-u/2,0))}let S=Wt(y),v=[],A=Cd(1.18,.78,.24),E=Cd(1.05,.65,.26);if(!r){let N=new Li(A,{depth:f,bevelEnabled:!1});N.translate(0,0,-f/2),v.push(N)}if(s&&i.doubleDeck)for(let N of[-1,1])v.push(Ue(.42,.88,f,N*(g.outerEdge+.21),.44,0)),v.push(Ue(.32,.78,f,N*(g.innerEdge-.16),.39,0));for(let N of[-1,1])if(!(N===1&&a||N===-1&&c)){let O=new Li(E,{depth:f,bevelEnabled:!1});O.translate(N*(p-.38),0,-f/2),v.push(O),v.push(Ue(d,.34,f,N*(p+d/2),.12,0))}if(i.doubleDeck){if(!o){let N=new Li(A,{depth:f,bevelEnabled:!1});N.translate(0,t,-f/2),v.push(N)}for(let N of[-1,1])if(!(N===1&&l||N===-1&&h)){let O=new Li(E,{depth:f,bevelEnabled:!1});O.translate(N*(p-.38),t,-f/2),v.push(O),v.push(Ue(.7,.28,f,N*(p+.05),t+.14,0))}}let _=Wt(v),x=[],D=-.62,T=-e;for(let N of[-1,1]){let Y=N*M,O=N===1&&l||N===-1&&h,Z=N===1&&a||N===-1&&c;x.push(Ue(.98,.88,f,Y,D,0)),x.push(Ue(.98,.88,f,Y,T,0));let V=O?[-f/2+.38,f/2-.38]:[-f/2+.28,0,f/2-.28];for(let ie of V){let Q=O?.96:.7;x.push(Ue(Q,e-.6,.82,Y,(D+T)/2,ie)),x.push(Ue(1.18,1.45,1.6,Y,D-.35,ie)),x.push(Ue(1.18,1.45,1.6,Y,T+.35,ie))}if(O){x.push(Ue(1.12,1.35,f,Y,D-.6,0));for(let ie of[-1,1]){let Q=new B(Y,D-2.6,ie*(f/2-.5)),G=new B(Y,D-.9,ie*(f/2-2.6));x.push(Mn(Q,G,.85,.72))}}else{let ie=new B(Y,T+.35,-f/2+.3),Q=new B(Y,D-.35,0),G=new B(Y,T+.35,f/2-.3);x.push(Mn(ie,Q,.58,.54)),x.push(Mn(Q,G,.58,.54));let ee=i.doubleDeck?.3:.36,le=new B(Y,D-.35,-f/2+.3),me=new B(Y,T+.35,0),q=new B(Y,D-.35,f/2-.3);x.push(Mn(le,me,ee,ee)),x.push(Mn(me,q,ee,ee))}for(let ie of[-6,-2,2,6]){let Q=new B(Y,D-1.5,ie),G=new B(N*(p+d-.15),-.05,ie);x.push(Mn(Q,G,.26,.28))}if(!Z){let ie=N*(p+d-.14);x.push(Ue(.16,.12,f,ie,1.42,0)),x.push(Ue(.12,.1,f,ie,.42,0));for(let Q=-f/2+.8;Q<=f/2-.4;Q+=1.6){let G=Math.abs(Q%4)<.9;x.push(Ue(G?.18:.08,1.25,G?.18:.08,ie,.84,Q))}}i.doubleDeck&&!O&&(x.push(Ue(.14,.26,f,N*(p+.16),t+1.1,0)),x.push(Ue(.14,.14,f,N*(p+.16),t+1.85,0)))}if(s&&i.doubleDeck){let N=M-g.outerEdge,Y=g.outerEdge+N*.5;for(let O of[-6,-2,2,6])x.push(Ue(N,.95,.44,-Y,D-.5,O)),x.push(Ue(N,.95,.44,Y,D-.5,O));for(let O of[-1,1])x.push(Ue(.55,1.05,f,O*(g.outerEdge+.24),D-.48,0)),x.push(Ue(.45,1.05,f,O*(g.innerEdge-.18),D-.48,0)),x.push(Ue(.14,.14,f,O*(g.outerEdge+.22),1.18,0));x.push(Ue(g.innerEdge*1.9,1.05,f,0,D-.5,0))}else for(let N of[-6,-2,2,6])x.push(Ue(M*2,.95,.44,0,D-.5,N));let C=i.doubleDeck?t-u-.35:T;for(let N of i.doubleDeck?[-6,-2,2,6]:[-f/2+.3,0,f/2-.3])x.push(Ue(M*2,.72,.52,0,C,N));let L=i.doubleDeck?C-.35:T;x.push(Mn(new B(-M,L,-f/2+.4),new B(M,L,f/2-.4),.38,.32)),x.push(Mn(new B(M,L,-f/2+.4),new B(-M,L,f/2-.4),.38,.32));for(let N of[-p*.72,-p*.42,0,p*.42,p*.72])s&&i.doubleDeck&&Math.abs(N)>g.innerEdge&&Math.abs(N)<g.outerEdge||x.push(Ue(.32,.68,f,N,D-.42,0)),i.doubleDeck&&x.push(Ue(.32,.62,f,N,C,0));let b=Wt(x),P=[];if(s||P.push(Ue(m-.5,.06,.42,0,.02,f/2-.21)),i.doubleDeck){P.push(Ue(m-.5,.06,.42,0,t+.02,f/2-.21));for(let N of[-p*.78,p*.78])P.push(Ue(.55,.32,f,N,D-1.12,0))}else P.push(Ue(2.1,.14,f,0,T+.38,0));for(let N of[-1,1])P.push(Ue(.75,.75,1.1,N*(p+1.05),D+.35,0));let H=Wt(P),F=null;if(i.doubleDeck){let N=[],Y=s?p*.68:p*.52;for(let O of[-Y,Y])for(let Z of[-4,4])N.push(Ue(2.4,.18,.42,O,D-1.06,Z));F=Wt(N)}return{asphaltGeo:S,concreteGeo:_,steelGeo:b,darkGeo:H,lowerLightGeo:F}}function Pd(i,e,t,n){let s=new rt;s.position.set(0,0,i);let r=e.deckWidth/2+1.15,o=14,a=e.towerHeight,l=e.deckClearance,c=[];c.push(Ue(r*2+16,22,18,0,-4,0)),c.push(Ue(r*2+12,12,14,0,8,0));for(let D of[-1,1]){let T=new Rt(7.2,8.6,24,6);T.translate(D*(r+7.2),-2,0),c.push(T),c.push(Ue(10.8,4.5,12.2,D*r,o+1.8,0))}let h=new ve(Wt(c),n.tideConcrete);h.castShadow=!0,h.receiveShadow=!0,s.add(h);let f=[];f.push(Ue(r*2+17.6,2.8,19.2,0,1.9,0));for(let D of[-1,1]){let T=new Rt(8.2,8.2,2.8,6);T.translate(D*(r+7.2),1.9,0),f.push(T)}let m=new ve(Wt(f),n.fenderDark);m.receiveShadow=!0,s.add(m);let p=[],d=o+3.6,M=a-d,u=[{t0:0,t1:.28,wx:7.4,wz:9.8},{t0:.28,t1:.56,wx:6.4,wz:8.2},{t0:.56,t1:.82,wx:5.5,wz:6.7},{t0:.82,t1:1,wx:4.7,wz:5.4}];for(let D of[-1,1]){let T=D*r;p.push(Ue(9.2,1.4,11.2,T,d+.7,0));for(let C of u){let L=d+C.t0*M,b=d+C.t1*M,P=b-L,H=(L+b)/2;p.push(Ue(C.wx,P,C.wz,T,H,0)),p.push(Ue(C.wx+1.05,P-.6,C.wz*.58,T,H,0)),p.push(Ue(C.wx*.6,P-.6,C.wz+1.15,T,H,0)),p.push(Ue(C.wx+1.5,.95,C.wz+1.5,T,b-.35,0))}}let g=l+26,y=a-8,S=4;for(let D=0;D<S;D++){let T=D/(S-1),C=g+T*(y-g),L=6.2-T*1.1,b=4.6-T*.9,P=r*2-4.4;p.push(Ue(P,L,b,0,C,0)),p.push(Ue(P,1.1,b+.9,0,C+L*.45,0)),p.push(Ue(P,1.1,b+.9,0,C-L*.45,0));for(let H=-P*.38;H<=P*.38;H+=P*.19)p.push(Ue(.75,L-.5,b+.65,H,C,0));for(let H of[-1,1]){let F=new B(H*(r-2.6),C-L*.5-5.2,0),N=new B(H*(r-8.2),C-L*.3,0);p.push(Mn(F,N,b*.72,2.1))}}let v=l-t-2.2;if(p.push(Ue(r*2-4.5,4.2,5.2,0,v,0)),v-d>10){let D=(d+v)*.5;p.push(Ue(r*2-4.8,2.8,4,0,D,0));for(let[T,C]of[[d+2,D],[D,v-1.5]])p.push(Mn(new B(-r+3.2,T,0),new B(r-3.2,C,0),1.4,1.6)),p.push(Mn(new B(r-3.2,T,0),new B(-r+3.2,C,0),1.4,1.6))}let A=new ve(Wt(p),n.steel);A.castShadow=!0,A.receiveShadow=!0,s.add(A);let E=[],_=[];for(let D of[-1,1]){let T=D*r;E.push(Ue(3.6,2.8,6.2,T,a+.6,0));let C=new Rt(1.7,1.9,6.4,12,1,!1,0,Math.PI);C.rotateZ(Math.PI/2),C.rotateY(Math.PI/2),C.translate(T,a+1.8,0),E.push(C),E.push(Ue(.22,7.5,.22,T,a+5.6,0));let L=new ve(new $t(.68,12,10),n.beaconRed);L.position.set(T,a+9.4,0),s.add(L),_.push(L)}let x=new ve(Wt(E),n.darkSteel);return x.castShadow=!0,s.add(x),{group:s,z:i,beacons:_}}function Id(i,e,t,n,s,r){let o=new rt;o.position.set(0,0,i);let a=s.deckWidth/2+1.15,l=[],c=t+14,h=t-n-1.6;l.push(Ue(s.deckWidth+16,h+14,34,0,(h-14)/2,e*14));for(let d of[-1,1])l.push(Ue(9.5,c+14,32,d*(a+3.4),(c-14)/2,e*14)),l.push(Ue(11.2,c*.72,18,d*(a+3.6),(c*.72-14)/2,e*18));l.push(Ue(s.deckWidth+16,4.6,8.5,0,t+11.5,e*4));let f=new ve(Wt(l),r.concrete);f.castShadow=!0,f.receiveShadow=!0,o.add(f);let m=[];for(let d of[-1,1])m.push(Ue(3.2,4.2,2.2,d*a,t+2.5,-e*2.5));let p=new ve(Wt(m),r.darkSteel);return o.add(p),o}function Dd(i,e,t,n,s,r){let o=new rt,a=e>i?1:-1,l=Math.abs(e-i),c=36,h=[];for(let f=32;f<=l-12;f+=c){let m=i+a*f,p=t(m)-n-1.2,d=p+16;for(let M of[-1,1]){let u=new Rt(2.1,2.8,d,10);u.translate(M*(s.deckWidth*.34),p-d/2,m),h.push(u)}h.push(Ue(s.deckWidth+1.5,3.2,4.4,0,p-1.4,m)),h.push(Ue(s.deckWidth*.68+2,2.4,3.2,0,p*.45,m))}if(h.length){let f=new ve(Wt(h),r.concrete);f.castShadow=!0,f.receiveShadow=!0,o.add(f)}return o}function E_(i,e,t,n){let s=new rt,r=t.deckWidth/2,o=oh({route:"101",title:t.doubleDeck?"SPLIT DECK":"BAY CROSSING",subtitle:t.doubleDeck?"CENTER & SIDE RAMPS  \xB7  CROSSOVER AHEAD":"MAIN SPAN  \xB7  6 EXPRESS LANES"}),a=oh({route:"01",title:"BAY CROSSING",subtitle:"CENTER TUNNEL RAMPS  \xB7  WATCH ONCOMING"}),l=new We({map:o,roughness:.42,metalness:.12}),c=new We({map:a,roughness:.42,metalness:.12});return i.forEach((h,f)=>{let m=new rt,p=e(h);m.position.set(0,p,h);let d=[],M=9.4;for(let g of[-1,1])d.push(Ue(.55,M,.55,g*(r+.1),M/2,0)),d.push(Ue(.55,M,.55,g*(r+.1),M/2,1.3));d.push(Ue(t.deckWidth+.8,.38,.38,0,M-.2,0)),d.push(Ue(t.deckWidth+.8,.38,.38,0,M-.2,1.3)),d.push(Ue(t.deckWidth+.8,.38,.38,0,M-1.6,0)),d.push(Ue(t.deckWidth+.8,.38,.38,0,M-1.6,1.3));let u=new ve(Wt(d),n.galvanized);u.castShadow=!0,m.add(u);for(let g of[-1,1]){let y=new ve(new ke(11.8,4.1,.2),f%2===0?l:c);y.position.set(g*(r*.54),M-1.1,.65),g<0&&(y.rotation.y=Math.PI),m.add(y)}s.add(m)}),s}function Nd(i={}){let e={...lh,...i},t=Math.max(12,Math.round(e.mainSpan/e.bayLength)|0),n=t%2===0?t:t+1,s=Math.max(6,Math.round(e.sideSpan/e.bayLength)|0),r=Math.max(4,Math.round(e.approachLength/e.bayLength)|0);e.mainSpan=n*e.bayLength,e.sideSpan=s*e.bayLength,e.approachLength=r*e.bayLength;let o=e.doubleDeck?Math.max(e.trussDepth,9.8):e.trussDepth,a=-(o-.88),l=e.mainSpan/2,c=l+e.sideSpan,h=c+e.approachLength,f=e.deckWidth/2+1.15,m=Ld(e.deckWidth,e.lanesPerDirection);function p(z,ge="top"){let ye=Math.min(1,Math.abs(z)/h),U=e.deckCamber*(1-ye*ye*1.45),w=e.deckClearance+U;return ge==="bottom"&&e.doubleDeck?w+a:w}function d(z){return(p(z+.25)-p(z-.25))/(2*.25)}let M=e.towerHeight+1.2,u=p(0)+3.4,g=p(c)+2.6;function y(z){let ge=Math.abs(z);if(ge<=l){let J=ge/l;return u+(M-u)*(J*J)}let ye=Math.min(1,(ge-l)/e.sideSpan),U=M*(1-ye)+g*ye,w=11.5*Math.sin(ye*Math.PI);return U-w}let S=wd({lanesPerDirection:e.lanesPerDirection,weathering:e.weathering}),v=Td({paintColor:e.paintColor,weathering:e.weathering}),A=rh({tideStain:!1,weathering:e.weathering}),E=rh({tideStain:!0,weathering:e.weathering}),_=Ad({paintColor:e.paintColor}),x={asphalt:new We({map:S.map,roughnessMap:S.roughnessMap,bumpMap:S.bumpMap,bumpScale:.12,roughness:.92,metalness:.05}),steel:new We({map:v.map,roughnessMap:v.roughnessMap,bumpMap:v.bumpMap,bumpScale:.09,roughness:.56,metalness:.42}),concrete:new We({map:A.map,roughnessMap:A.roughnessMap,bumpMap:A.bumpMap,bumpScale:.14,roughness:.9,metalness:.04}),tideConcrete:new We({map:E.map,roughnessMap:E.roughnessMap,bumpMap:E.bumpMap,bumpScale:.16,roughness:.86,metalness:.06}),cable:new We({map:_.map,bumpMap:_.bumpMap,bumpScale:.12,roughness:.44,metalness:.62}),suspenderSteel:new We({color:"#b7bec7",roughness:.34,metalness:.82}),darkSteel:new We({color:"#2b2f36",roughness:.52,metalness:.72}),galvanized:new We({color:"#8e969e",roughness:.45,metalness:.7}),fenderDark:new We({color:"#1e2022",roughness:.88,metalness:.08}),lampGlow:new We({color:"#fff5dc",emissive:new De("#ffb85c"),emissiveIntensity:1.6,roughness:.2}),tunnelLight:new We({color:"#fff4d8",emissive:new De("#ffcf86"),emissiveIntensity:2.8,roughness:.25}),beaconRed:new We({color:"#ff3b30",emissive:new De("#ff2a1f"),emissiveIntensity:4,roughness:.2}),navGreen:new We({color:"#34d399",emissive:new De("#10b981"),emissiveIntensity:3.5,roughness:.2}),rampAsphalt:new We({map:Rd(),roughness:.88,metalness:.06}),rampUpGlow:new We({color:"#6ee7b7",emissive:new De("#10b981"),emissiveIntensity:3.6,roughness:.2}),rampDownGlow:new We({color:"#7dd3fc",emissive:new De("#0ea5e9"),emissiveIntensity:3.6,roughness:.2}),crossoverGlow:new We({color:"#fde68a",emissive:new De("#f59e0b"),emissiveIntensity:3.2,roughness:.2}),rampSignUp:new We({map:ah({direction:"up",title:"UPPER DECK",subtitle:"CLIMB RAMP  \u25B2"}),roughness:.4,metalness:.1}),rampSignDown:new We({map:ah({direction:"down",title:"LOWER DECK",subtitle:"UNDERGROUND RAMP  \u25BC"}),roughness:.4,metalness:.1})},D=new rt;D.name="Level1_ProceduralSuspensionBridge";let T=n+s*2+r*2,C=-h+e.bayLength/2,L=z=>C+z*e.bayLength,b=Array.from({length:T},()=>({openCenterSlots:!1,openMedianTop:!1,openMedianBottom:!1,openTopPlusX:!1,openBottomPlusX:!1,openTopMinusX:!1,openBottomMinusX:!1})),P=[],H=[],F=[];if(e.doubleDeck){let z=r+1,ge=r+s+2,ye=r+s+Math.floor(n/2),U=r+s+n+1,w=ge+1,J=w+4,xe=Math.max(J+5,ye+2),ue=Math.min(r+s+n-3,xe+4);J<xe-2&&P.push({id:"center-st1",startBay:w,endBay:J,plusX:{fromDeck:"top",toDeck:"bottom",label:"Center Underground Ramp \u25BC"},minusX:{fromDeck:"bottom",toDeck:"top",label:"Oncoming Climb Ramp \u25B2"}}),ue-xe>=4&&P.push({id:"center-st2",startBay:xe,endBay:ue,plusX:{fromDeck:"bottom",toDeck:"top",label:"Center Climb Ramp \u25B2"},minusX:{fromDeck:"top",toDeck:"bottom",label:"Oncoming Underground Ramp \u25BC"}});for(let ne of P){for(let k=ne.startBay;k<=ne.endBay;k++)b[k].openCenterSlots=!0;let he=[ne.startBay-2,ne.startBay-1],be=[ne.endBay+1,ne.endBay+2];for(let k of[he,be]){let de=k.filter(oe=>oe>=2&&oe<T-2&&!b[oe].openCenterSlots);if(de.length){for(let oe of de)b[oe].openMedianTop=!0,b[oe].openMedianBottom=!0;F.push({zStart:L(de[0])-e.bayLength/2,zEnd:L(de[de.length-1])+e.bayLength/2})}}}ye-1>=0&&!b[ye].openCenterSlots&&!b[ye-1].openCenterSlots&&(b[ye-1].openMedianTop=!0,b[ye-1].openMedianBottom=!0,b[ye].openMedianTop=!0,b[ye].openMedianBottom=!0,F.push({zStart:L(ye-1)-e.bayLength/2,zEnd:L(ye)+e.bayLength/2}));let Te=4,Ee=[{id:"side-south-r",sideSign:1,entryBay:z,exitBay:z+Te+1,fromDeck:"top",toDeck:"bottom",label:"South Outer Lower Ramp \u25BC"},{id:"side-south-l",sideSign:-1,entryBay:z,exitBay:z+Te+1,fromDeck:"bottom",toDeck:"top",label:"South Oncoming Upper Ramp \u25B2"},{id:"side-north-r",sideSign:1,entryBay:U,exitBay:U+Te+1,fromDeck:"bottom",toDeck:"top",label:"North Outer Upper Ramp \u25B2"},{id:"side-north-l",sideSign:-1,entryBay:U,exitBay:U+Te+1,fromDeck:"top",toDeck:"bottom",label:"North Oncoming Lower Ramp \u25BC"}];for(let ne of Ee)if(ne.entryBay>=1&&ne.exitBay<T-1){let he=L(ne.entryBay),be=L(ne.exitBay);he<-l&&be>-l||he<l&&be>l||(H.push(ne),ne.sideSign===1?(b[ne.entryBay][ne.fromDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0,b[ne.exitBay][ne.toDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0):(b[ne.entryBay][ne.fromDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0,b[ne.exitBay][ne.toDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0))}}let N=new Map;function Y(z){let ge=[z.openCenterSlots?1:0,z.openMedianTop?1:0,z.openMedianBottom?1:0,z.openTopPlusX?1:0,z.openBottomPlusX?1:0,z.openTopMinusX?1:0,z.openBottomMinusX?1:0].join("");return N.has(ge)||N.set(ge,S_(e,o,a,z)),N.get(ge)}let O=new rt;O.name="ModularDeckBays";let Z=[];for(let z=0;z<T;z++){let ge=L(z),ye=p(ge),U=d(ge),w=Math.abs(ge)<=l?"main":Math.abs(ge)<=c?"side":"approach",J=b[z],xe=Y(J),ue=new rt;ue.position.set(0,ye,ge),ue.rotation.x=-Math.atan(U);let Te=new ve(xe.asphaltGeo,x.asphalt);Te.receiveShadow=!0,ue.add(Te);let Ee=new ve(xe.concreteGeo,x.concrete);Ee.castShadow=!0,Ee.receiveShadow=!0,ue.add(Ee);let ne=new ve(xe.steelGeo,x.steel);ne.castShadow=!0,ne.receiveShadow=!0,ue.add(ne);let he=new ve(xe.darkGeo,x.darkSteel);if(ue.add(he),xe.lowerLightGeo){let be=new ve(xe.lowerLightGeo,x.tunnelLight);ue.add(be)}if(J.openMedianTop)for(let be of[-5.5,0,5.5]){let k=new ve(new ke(.42,.08,1.8),x.crossoverGlow);if(k.position.set(0,.04,be),ue.add(k),e.doubleDeck&&J.openMedianBottom){let de=new ve(new ke(.42,.08,1.8),x.crossoverGlow);de.position.set(0,a+.04,be),ue.add(de)}}O.add(ue),Z.push({index:z,zone:w,flags:J,z:ge,baseY:ye,basePitch:-Math.atan(U),group:ue})}D.add(O);let V=[];if(e.doubleDeck){let z=new rt;z.name="AllInterDeckTransferRamps";let ge=e.deckWidth/2;for(let w of P){let J=L(w.startBay)-e.bayLength/2,xe=L(w.endBay)+e.bayLength/2,ue=J+6,Te=xe-6,Ee=Te-ue;for(let ne of[1,-1]){let he=ne===1?w.plusX:w.minusX,be=he.toDeck==="top",k=ne*m.center,de=m.width-.36,oe=It=>{let gn=Math.max(0,Math.min(1,(It-ue)/Ee)),Et=gn*gn*(3-2*gn);return p(It,he.fromDeck)*(1-Et)+p(It,he.toDeck)*Et},Pe=It=>(oe(It+.25)-oe(It-.25))/(2*.25),Ae=new rt,Le=[],Ye=[],nt=18,Re=(xe-J)/nt;for(let It=0;It<nt;It++){let gn=J+It*Re,Et=gn+Re,Ut=(gn+Et)*.5,En=oe(gn),Ft=oe(Et),Kt=(En+Ft)*.5,ai=Ft-En,jt=Math.hypot(Re,ai)+.08,Kn=-Math.atan2(ai,Re),hn=new ve(new ke(de,.52,jt),x.rampAsphalt);if(hn.position.set(k,Kt-.26,Ut),hn.rotation.x=Kn,hn.receiveShadow=!0,Ae.add(hn),Le.push(Ue(de+.25,.72,jt,k,Kt-.85,Ut,Kn,0,0)),It%3===1){let bn=p(Ut,"bottom"),wn=Math.max(.4,Kt-.85-bn);wn>.5&&(Le.push(Ue(.28,wn,.45,k-de*.46,bn+wn/2,Ut)),Le.push(Ue(.28,wn,.45,k+de*.46,bn+wn/2,Ut)))}It%2===0&&(Ye.push(Ue(.14,.14,1.2,k-de*.45,Kt+.16,Ut,Kn,0,0)),Ye.push(Ue(.14,.14,1.2,k+de*.45,Kt+.16,Ut,Kn,0,0)))}let Xe=J-2,et=p(Xe,he.fromDeck),Fe=he.fromDeck==="top"?6.2:5.5;Le.push(Ue(.32,Fe,.32,k-de*.48,et+Fe/2,Xe)),Le.push(Ue(.32,Fe,.32,k+de*.48,et+Fe/2,Xe)),Le.push(Ue(de+.4,.34,.34,k,et+Fe,Xe));let ut=new ve(new ke(de*.92,1.45,.18),be?x.rampSignUp:x.rampSignDown);ut.position.set(k,et+Fe-.65,Xe-.18),ut.rotation.y=Math.PI,Ae.add(ut);let Tt=new ve(Wt(Le),x.steel);Tt.castShadow=!0,Tt.receiveShadow=!0,Ae.add(Tt),Ae.add(new ve(Wt(Ye),be?x.rampUpGlow:x.rampDownGlow)),z.add(Ae),V.push({id:`${w.id}-${ne>0?"r":"l"}`,kind:"center",label:he.label,fromDeck:he.fromDeck,toDeck:he.toDeck,sideSign:ne,zEntryStart:J-6,zSlopeStart:ue,zSlopeEnd:Te,zExitEnd:xe+6,centerX:k,width:de,minX:Math.min(ne*m.innerEdge,ne*m.outerEdge)+.35,maxX:Math.max(ne*m.innerEdge,ne*m.outerEdge)-.35,getY:oe,getSlope:Pe})}}let ye=5.2,U=ye/2;for(let w of H){let J=w.sideSign,xe=J*(ge+4.55),ue=L(w.entryBay)-e.bayLength/2,Te=L(w.entryBay)+e.bayLength/2,Ee=L(w.exitBay)-e.bayLength/2,ne=L(w.exitBay)+e.bayLength/2,he=Ee-Te,be=w.toDeck==="top",k=Et=>{let Ut=Math.max(0,Math.min(1,(Et-Te)/he)),En=Ut*Ut*(3-2*Ut);return p(Et,w.fromDeck)*(1-En)+p(Et,w.toDeck)*En},de=Et=>(k(Et+.25)-k(Et-.25))/(2*.25),oe=new rt,Pe=[],Ae=[],Le=[],Ye=22,nt=(ne-ue)/Ye;for(let Et=0;Et<Ye;Et++){let Ut=ue+Et*nt,En=Ut+nt,Ft=(Ut+En)*.5,Kt=k(Ut),ai=k(En),jt=(Kt+ai)*.5,Kn=ai-Kt,hn=Math.hypot(nt,Kn)+.08,bn=-Math.atan2(Kn,nt),wn=new ve(new ke(ye-.5,.55,hn),x.rampAsphalt);wn.position.set(xe,jt-.28,Ft),wn.rotation.x=bn,wn.receiveShadow=!0,oe.add(wn),Pe.push(Ue(ye+.35,.85,hn,xe,jt-.92,Ft,bn,0,0));let jn=xe+J*(U-.15),Al=xe-J*(U-.15);if(Ae.push(Ue(.45,1.05,hn,jn,jt+.5,Ft,bn,0,0)),Pe.push(Ue(.14,.14,hn,jn,jt+1.38,Ft,bn,0,0)),Ft<Te+1.2||Ft>Ee-1.2||Ae.push(Ue(.42,.95,hn,Al,jt+.45,Ft,bn,0,0)),Et%2===0&&Le.push(Ue(.16,.26,.72,jn-J*.28,jt+.88,Ft,bn,0,0)),Et%2===1){let Ks=J*(ge+.45),ho=p(Ft,"top")-o,Cl=p(Ft,"top")-.65;Pe.push(Mn(new B(Ks,jt-1.05,Ft),new B(jn-J*.15,jt-1.05,Ft),.46,.52));let Pl=jt-1.05>ho+2.4?ho+.2:Cl-.2;Pe.push(Mn(new B(Ks,Pl,Ft),new B(xe+J*(U*.55),jt-1.15,Ft),.42,.44))}}let Re=ue+3,Xe=p(Re,w.fromDeck),et=be?5.6:6.4;Pe.push(Ue(.4,et,.4,J*(ge+1.5),Xe+et/2,Re)),Pe.push(Ue(.4,et,.4,xe+J*U,Xe+et/2,Re)),Pe.push(Ue(ye+1.8,.42,.42,xe-J*.2,Xe+et,Re));let Fe=new ve(new ke(5.2,1.55,.18),be?x.rampSignUp:x.rampSignDown);Fe.position.set(xe-J*.25,Xe+et-.65,Re-.22),Fe.rotation.y=Math.PI,oe.add(Fe);for(let Et=0;Et<4;Et++){let Ut=ue+2+Et*3.5,En=p(Ut,w.fromDeck);Le.push(Ue(.28,.12,1.2,J*(ge+1.25+Et*.65),En+.08,Ut))}let ut=new ve(Wt(Pe),x.steel);ut.castShadow=!0,ut.receiveShadow=!0,oe.add(ut);let Tt=new ve(Wt(Ae),x.concrete);Tt.castShadow=!0,Tt.receiveShadow=!0,oe.add(Tt),oe.add(new ve(Wt(Le),be?x.rampUpGlow:x.rampDownGlow)),z.add(oe);let It=xe-J*(U-.65),gn=xe+J*(U-.85);V.push({id:w.id,kind:"side",label:w.label,fromDeck:w.fromDeck,toDeck:w.toDeck,sideSign:J,entryBay:w.entryBay,exitBay:w.exitBay,zEntryStart:ue,zSlopeStart:Te,zSlopeEnd:Ee,zExitEnd:ne,centerX:xe,width:ye,minX:Math.min(It,gn),maxX:Math.max(It,gn),getY:k,getSlope:de})}D.add(z)}let ie={...x,steel:x.steel.clone(),concrete:x.concrete.clone(),tideConcrete:x.tideConcrete.clone(),darkSteel:x.darkSteel.clone(),fenderDark:x.fenderDark.clone(),beaconRed:x.beaconRed},Q=[Pd(-l,e,o,ie),Pd(l,e,o,ie)];Q.forEach(z=>D.add(z.group));let G=[];for(let z of[-1,1]){let ge=[];for(let xe=0;xe<=140;xe++){let ue=-c+xe/140*(c*2);ge.push(new B(z*f,y(ue),ue))}let U=new Bn(ge),w=new ii(U,160,e.cableRadius,14,!1),J=new ve(w,x.cable);J.castShadow=!0,D.add(J),G.push({side:z,curve:U,mesh:J})}let ee=Z.filter(z=>z.zone!=="approach"&&Math.abs(Math.abs(z.z)-l)>=8),le=new Rt(.085,.085,1,8),me=new Rt(e.cableRadius+.16,e.cableRadius+.16,1.05,12);me.rotateX(Math.PI/2);let q=[];for(let z of ee)for(let ge of[-1,1]){let ye=z.flags;ge===1&&(ye.openTopPlusX||ye.openBottomPlusX)||ge===-1&&(ye.openTopMinusX||ye.openBottomMinusX)||q.push({bay:z,s:ge})}let pe=new In(le,x.suspenderSteel,q.length*2),Be=new In(me,x.darkSteel,q.length);pe.castShadow=!0;let se=new Pt,Ie=[],$=0,j=0;for(let{bay:z,s:ge}of q){let ye=z.z,U=y(ye),w=z.baseY-.35,J=Math.max(1,U-w),xe=y(ye+.5)-y(ye-.5),ue=ge*f;se.position.set(ue,U,ye),se.rotation.set(-Math.atan(xe),0,0),se.scale.set(1,1,1),se.updateMatrix(),Be.setMatrixAt(j++,se.matrix);for(let Te of[-.18,.18])se.position.set(ue,w+J/2,ye+Te),se.rotation.set(0,0,0),se.scale.set(1,J,1),se.updateMatrix(),pe.setMatrixAt($,se.matrix),Ie.push({bayIndex:z.index,instanceId:$,side:ge,x:ue,z:ye+Te,topY:U,bottomY:w}),$++}pe.instanceMatrix.needsUpdate=!0,Be.instanceMatrix.needsUpdate=!0,D.add(pe),D.add(Be);let R=[Id(-c,-1,p(-c),o,e,ie),Id(c,1,p(c),o,e,ie)];R.forEach(z=>D.add(z));let W=[Dd(-c,-h,p,o,e,ie),Dd(c,h,p,o,e,ie)];W.forEach(z=>D.add(z));let te=Z.filter((z,ge)=>ge%2===0&&!z.flags.openMedianTop),ce=[];ce.push(Ue(.24,9.5,.24,0,4.75,0));for(let z of[-1,1])ce.push(Mn(new B(0,8.6,0),new B(z*2.8,9.6,0),.14,.14)),ce.push(Ue(.95,.22,.42,z*3.1,9.6,0));let we=new In(Wt(ce),x.galvanized,te.length),Se=new In(new ke(.75,.14,.34),x.lampGlow,te.length*2),Ne=0;te.forEach((z,ge)=>{se.position.set(0,z.baseY+1,z.z),se.rotation.set(0,0,0),se.scale.set(1,1,1),se.updateMatrix(),we.setMatrixAt(ge,se.matrix);for(let ye of[-1,1])se.position.set(ye*3.1,z.baseY+10.46,z.z),se.updateMatrix(),Se.setMatrixAt(Ne++,se.matrix)}),we.instanceMatrix.needsUpdate=!0,Se.instanceMatrix.needsUpdate=!0,D.add(we),D.add(Se);let He=E_([-c-32,-l*.82,l*.82,c+32],p,e,x);D.add(He);let Je=p(0)-o-1;for(let z of[-1,1]){let ge=new ve(new $t(.62,10,8),x.navGreen);ge.position.set(z*(e.deckWidth/2+.8),Je,0),D.add(ge)}let X=0;D.traverse(z=>{if(z.isMesh&&z.geometry){let ge=z.geometry,ye=ge.index?ge.index.count/3:(ge.attributes.position?.count||0)/3;X+=ye*(z.isInstancedMesh?z.count:1)}});function _e(){D.traverse(z=>{z.geometry&&z.geometry.dispose()}),Object.values(x).forEach(z=>{z.map&&z.map.dispose(),z.roughnessMap&&z.roughnessMap.dispose(),z.bumpMap&&z.bumpMap.dispose(),z.dispose()}),[ie.steel,ie.concrete,ie.tideConcrete,ie.darkSteel,ie.fenderDark].forEach(z=>z.dispose())}function je(z){z&&(Object.values(x).forEach(ge=>z.attachToMaterial(ge)),He.traverse(ge=>{ge.isMesh&&ge.material&&ge.material!==x.galvanized&&z.attachToMaterial(ge.material)}))}let at=p(l,"top")-o-.35,Me=p(0,"top")-o-.35;return{root:D,params:e,effectiveTrussD:o,lowerDeckOffsetY:a,centerSlot:m,deckBays:Z,deckRamps:V,medianOpenZones:F,towers:Q,mainCables:G,suspenders:Ie,ropeInst:pe,bandInst:Be,poleInst:we,bulbInst:Se,lampBays:te,anchorages:R,viaducts:W,mats:x,getDeckY:p,getDeckSlope:d,getMainCableY:y,getLaneX:(z,ge)=>M_(e.deckWidth,e.lanesPerDirection,z,ge),attachWindSway:je,suspHalfLen:c,deckUndersideTowerY:at,deckUndersideMidY:Me,totalLength:h*2,totalHalfLen:h,stats:{totalLengthMeters:Math.round(h*2),mainSpanMeters:e.mainSpan,towerHeightMeters:e.towerHeight,bayCount:Z.length,centerRampCount:V.filter(z=>z.kind==="center").length,sideRampCount:V.filter(z=>z.kind==="side").length,rampCount:V.length,crossoverCount:F.length,suspenderCount:Ie.length,decks:e.doubleDeck?2:1,triangles:Math.round(X)},dispose:_e}}function b_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function w_(){let i=document.createElement("canvas");i.width=256,i.height=64;let e=i.getContext("2d");e.fillStyle="#f2f4f7",e.fillRect(0,0,256,64),e.fillStyle="#f97316";for(let n=-64;n<320;n+=48)e.beginPath(),e.moveTo(n,0),e.lineTo(n+24,0),e.lineTo(n+8,64),e.lineTo(n-16,64),e.closePath(),e.fill();let t=new wt(i);return t.wrapS=rn,t.wrapT=rn,t.colorSpace=lt,t}function Ud(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#121316",t.fillRect(0,0,256,128),t.strokeStyle="#f59e0b",t.lineWidth=4,t.strokeRect(4,4,248,120),t.fillStyle="#fbbf24";let n=i>=0?1:-1,s=[66,128,190];for(let o of s)for(let a=-34;a<=34;a+=11){let l=o-Math.abs(a)*.65*n;t.beginPath(),t.arc(l,64+a,4.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(l+12*n,64+a,4.2,0,Math.PI*2),t.fill()}let r=new wt(e);return r.colorSpace=lt,r}function Fd(i){let e=new rt,t=new ve(new ke(.42,.06,.42),i.rubber);t.position.y=.03,e.add(t);let n=new ve(new yi(.16,.78,10),i.orange);n.position.y=.44,e.add(n);let s=new ve(new Rt(.088,.115,.14,10),i.reflective);return s.position.y=.52,e.add(s),e}function T_(i){let e=new rt,t=new ve(new ke(2.2,.55,6.2),i.darkMetal);t.position.set(0,.62,0),e.add(t);let n=new ve(new ke(2.15,1.55,2.2),i.workYellow);n.position.set(0,1.62,1.75),n.castShadow=!0,e.add(n);let s=new ve(new ke(2.02,.68,1.85),i.glass);s.position.set(0,1.88,1.85),e.add(s);let r=new ve(new ke(2.26,.72,3.6),i.workYellow);r.position.set(0,1.24,-1.15),r.castShadow=!0,e.add(r);let o=new Rt(.16,.16,3.1,8);o.rotateX(Math.PI/2);for(let c of[-.55,0,.55]){let h=new ve(o,i.steelPlate);h.position.set(c,1.68,-1.15),e.add(h)}let a=new Rt(.46,.46,.32,12);a.rotateZ(Math.PI/2);for(let c of[-1.06,1.06])for(let h of[-1.9,1.85]){let f=new ve(a,i.rubber);f.position.set(c,.46,h),e.add(f)}let l=new ve(new ke(1.15,.22,.28),i.amberGlow);return l.position.set(0,2.52,1.65),e.add(l),e}function A_(i,e,t){let n=new rt,s=i*.48,r=new Rt(s,s,e,14,1,!0,-Math.PI/2,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let o=new ve(r,t.domeCanopy);o.position.set(0,1.45,0),o.castShadow=!0,n.add(o);let a=new ji(s+.04,.075,8,16,Math.PI);for(let c=-e/2;c<=e/2+.01;c+=e/4){let h=new ve(a,t.orange);h.position.set(0,1.45,c),n.add(h)}for(let c of[-s,s])for(let h of[-e/2,0,e/2]){let f=new ve(new ke(.14,1.5,.14),t.darkMetal);f.position.set(c,.75,h),n.add(f)}let l=new ve(new ke(i*.78,.08,e*.84),t.steelPlate);return l.position.set(0,.04,0),n.add(l),n}function Bd(i,{count:e=4,seed:t=2026}={}){let n=b_(t),s=new rt;s.name="ProceduralRoadworkZones";let r=w_(),o=Ud(1),a=Ud(-1),l={orange:new We({color:"#f97316",roughness:.42,metalness:.05}),reflective:new We({color:"#f8fafc",emissive:"#e2e8f0",emissiveIntensity:.45,roughness:.25}),rubber:new We({color:"#1a1c20",roughness:.9}),barrier:new We({map:r,roughness:.58,metalness:.04}),workYellow:new We({color:"#eab308",roughness:.42,metalness:.25}),darkMetal:new We({color:"#2b2f38",roughness:.5,metalness:.72}),steelPlate:new We({color:"#525864",roughness:.55,metalness:.78}),glass:new We({color:"#1b2430",roughness:.14,metalness:.75}),amberGlow:new We({color:"#fde68a",emissive:new De("#f59e0b"),emissiveIntensity:4.5,roughness:.2}),floodGlow:new We({color:"#ffffff",emissive:new De("#fff5d6"),emissiveIntensity:4.2,roughness:.2}),arrowRight:new We({map:o,emissiveMap:o,emissive:new De("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),arrowLeft:new We({map:a,emissiveMap:a,emissive:new De("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),domeCanopy:new We({color:"#e5e7eb",roughness:.65,metalness:.05,side:On})},c=[],h=i.params,f=i.totalHalfLen-95,m=(h.deckWidth*.5-.107*h.deckWidth)/h.lanesPerDirection,p=h.doubleDeck?["top","bottom"]:["top"],d=0;for(;c.length<e&&d<e*20;){d++;let y=p[c.length%p.length],S=n()<.5?1:-1,v=S,A=n()<.65?h.lanesPerDirection-1:0,E=A===0?1:A-1,_=(n()*2-1)*f,x=36+Math.floor(n()*3)*10;if(c.some(R=>R.deck===y&&R.sideSign===S&&Math.abs(R.zCenter-_)<135)||i.deckRamps?.length&&i.deckRamps.some(W=>{if(W.sideSign!==S)return!1;if(W.kind==="center"&&A===0)return _>W.zEntryStart-45&&_<W.zExitEnd+45;if(W.kind==="side"&&A===h.lanesPerDirection-1){let te=W.fromDeck===y&&Math.abs(_-W.zEntryStart)<58,ce=W.toDeck===y&&Math.abs(_-W.zExitEnd)<58;return te||ce}return!1}))continue;let T=i.getLaneX(S,A),C=i.getLaneX(S,E),L=C>T?1:-1,b=_-v*(x/2+28),P=_-v*(x/2),H=_+v*(x/2),F=new rt,N=i.getDeckY(_,y),Y=i.getDeckSlope(_);F.position.set(0,0,0);let O=(R,W,te,ce=0)=>{let we=i.getDeckY(te,y),Se=i.getDeckSlope(te);R.position.set(W,we,te),R.rotation.order="YXZ",R.rotation.y=ce,R.rotation.x=-Math.atan(Se)*(Math.cos(ce)>=0?1:-1),F.add(R)},Z=9,V=T-L*(m*.45),ie=T+L*(m*.48);for(let R=0;R<Z;R++){let W=R/(Z-1),te=V*(1-W)+ie*W,ce=b+v*(W*28);O(Fd(l),te,ce,0)}let Q=Math.floor(x/5.5);for(let R=0;R<=Q;R++){let W=P+v*(R*(x/Q));if(R%2===0){let te=new ve(new ke(.45,.92,3.6),l.barrier);te.castShadow=!0;let ce=new rt;te.position.y=.46,ce.add(te),O(ce,ie,W,0)}else O(Fd(l),ie,W,0)}let G=new rt,ee=new ve(new ke(2.1,.42,2.4),l.darkMetal);ee.position.y=.6,G.add(ee);let le=new ve(new ke(.18,2.2,.18),l.darkMetal);le.position.y=1.65,G.add(le);let me=v*L>0?l.arrowLeft:l.arrowRight,q=new ve(new ke(2.8,1.45,.18),me);q.position.y=2.85,G.add(q),O(G,T,P+v*2.5,v>0?Math.PI:0);let pe=A_(Math.min(m*.9,3.6),11.5,l);O(pe,T,_-v*3,0);let Be=T_(l);O(Be,T,H-v*7.5,v>0?0:Math.PI);let se=new rt,Ie=new ve(new ke(1.1,.75,1.4),l.workYellow);Ie.position.y=.4,se.add(Ie);let $=new ve(new ke(.12,4.4,.12),l.darkMetal);$.position.y=2.6,se.add($);let j=new ve(new ke(1.2,.32,.25),l.floodGlow);j.position.y=4.85,se.add(j),O(se,T-L*.6,_+v*6.5,0),s.add(F),c.push({deck:y,sideSign:S,dir:v,laneIdx:A,mergeLaneIdx:E,laneX:T,mergeX:C,zCenter:_,zUpstream:b,zWorkStart:P,zWorkEnd:H,yMid:N,slopeMid:Y})}function M(y){let S=.5+.5*Math.sin(y*7.5);l.amberGlow.emissiveIntensity=1.6+S*5.2,l.arrowLeft.emissiveIntensity=1.1+(Math.floor(y*2.6)%2?2.4:.35),l.arrowRight.emissiveIntensity=1.1+(Math.floor(y*2.6)%2?2.4:.35)}function u(){s.traverse(y=>{y.geometry&&y.geometry.dispose()}),r.dispose(),o.dispose(),a.dispose(),Object.values(l).forEach(y=>y.dispose())}function g(y){y&&Object.values(l).forEach(S=>y.attachToMaterial(S))}return{root:s,zones:c,update:M,attachWindSway:g,dispose:u}}var R_=["#d8dde6","#1e2430","#b91c1c","#1d4ed8","#374151","#f3f4f6","#0f766e","#d97706","#4338ca","#3f6212"];function C_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bl(i,e,t,n,s){let r=new Rt(t,t,n,12);r.rotateZ(Math.PI/2);let o=new Rt(t*.56,t*.56,n+.03,10);o.rotateZ(Math.PI/2);for(let[a,l]of e){let c=new ve(r,s.tire);c.position.set(a,t,l),i.add(c);let h=new ve(o,s.alloy);h.position.set(a,t,l),i.add(h)}}function Od(i,e,t){let n=new rt;if(i==="sedan"||i==="player"){let f=i==="player",m=f?4.75:4.55,p=f?2.02:1.88,d=new ve(new ke(p,f?.58:.66,m),e);d.position.set(0,f?.62:.68,0),d.castShadow=!0,n.add(d);let M=new ve(new ke(p*.84,f?.48:.56,m*.5),e);M.position.set(0,f?1.12:1.24,-.2),M.castShadow=!0,n.add(M);let u=new ve(new ke(p*.86,f?.36:.42,m*.44),t.glass);u.position.set(0,f?1.13:1.25,-.18),n.add(u);let g=new ve(new ke(p*.82,.16,.08),t.headlight);g.position.set(0,.72,m/2+.02),n.add(g);let y=new ve(new ke(p*.86,.16,.08),f?t.playerTail:t.taillight);if(y.position.set(0,.76,-m/2-.02),n.add(y),f){let S=new ve(new ke(p*.96,.09,.42),t.carbon);S.position.set(0,1.18,-m/2+.28),n.add(S);for(let A of[-.62,.62]){let E=new ve(new ke(.08,.3,.24),t.carbon);E.position.set(A,1,-m/2+.28),n.add(E)}let v=new ve(new ke(p+.06,.12,.48),t.carbon);v.position.set(0,.28,m/2-.1),n.add(v)}return bl(n,[[-p*.48,1.38],[p*.48,1.38],[-p*.48,-1.38],[p*.48,-1.38]],.36,.26,t),{mesh:n,length:m}}if(i==="suv"){let p=new ve(new ke(2.04,.78,4.95),e);p.position.set(0,.82,0),p.castShadow=!0,n.add(p);let d=new ve(new ke(2.04*.9,.68,4.95*.64),e);d.position.set(0,1.5,-.32),d.castShadow=!0,n.add(d);let M=new ve(new ke(2.04*.92,.48,4.95*.58),t.glass);M.position.set(0,1.52,-.3),n.add(M);for(let y of[-.72,.72]){let S=new ve(new ke(.08,.09,2.2),t.alloy);S.position.set(y,1.88,-.35),n.add(S)}let u=new ve(new ke(2.04*.82,.19,.08),t.headlight);u.position.set(0,.88,4.95/2+.02),n.add(u);let g=new ve(new ke(2.04*.84,.2,.08),t.taillight);return g.position.set(0,.92,-4.95/2-.02),n.add(g),bl(n,[[-2.04*.48,1.52],[2.04*.48,1.52],[-2.04*.48,-1.52],[2.04*.48,-1.52]],.42,.28,t),{mesh:n,length:4.95}}if(i==="truck"){let p=new ve(new ke(2.26,2.1,2.2),e);p.position.set(0,1.58,8.2/2-1.2),p.castShadow=!0,n.add(p);let d=new ve(new ke(2.1,.85,1.9),t.glass);d.position.set(0,1.92,8.2/2-1.04),n.add(d);let M=new ve(new ke(2.46,2.75,5.7),t.cargoWhite);M.position.set(0,2.15,-1.15),M.castShadow=!0,n.add(M);let u=new ve(new ke(1.9,.45,8.2-.5),t.carbon);u.position.set(0,.62,0),n.add(u);let g=new ve(new ke(1.9,.22,.08),t.headlight);g.position.set(0,.92,8.2/2-.08),n.add(g);let y=new ve(new ke(2.2,.24,.08),t.taillight);return y.position.set(0,.88,-8.2/2+.1),n.add(y),bl(n,[[-1.12,2.7],[1.12,2.7],[-1.14,-2.1],[1.14,-2.1],[-1.14,-3.15],[1.14,-3.15]],.48,.32,t),{mesh:n,length:8.2}}let s=11.4,r=2.55,o=new ve(new ke(r,2.55,s),e);o.position.set(0,1.82,0),o.castShadow=!0,n.add(o);let a=new ve(new ke(r+.04,1.05,s-.55),t.glass);a.position.set(0,2.18,.08),n.add(a);let l=new ve(new ke(1.6,.34,3.6),t.cargoWhite);l.position.set(0,3.22,-.4),n.add(l);let c=new ve(new ke(2.15,.24,.08),t.headlight);c.position.set(0,.95,s/2+.02),n.add(c);let h=new ve(new ke(2.2,.28,.08),t.taillight);return h.position.set(0,1.05,-s/2-.02),n.add(h),bl(n,[[-1.2,3.55],[1.2,3.55],[-1.2,-3.2],[1.2,-3.2]],.5,.34,t),{mesh:n,length:s}}function zd(i,e=[],{vehicleCount:t=68,seed:n=9182}={}){let s=C_(n),r=new rt;r.name="ProceduralBridgeTraffic";let o={glass:new We({color:"#151d28",roughness:.1,metalness:.85}),tire:new We({color:"#15171a",roughness:.92}),alloy:new We({color:"#cbd5e1",roughness:.28,metalness:.88}),carbon:new We({color:"#1c1f24",roughness:.45,metalness:.55}),cargoWhite:new We({color:"#e5e7eb",roughness:.62,metalness:.14}),headlight:new We({color:"#ffffff",emissive:new De("#f0f7ff"),emissiveIntensity:3.2}),taillight:new We({color:"#dc2626",emissive:new De("#ef4444"),emissiveIntensity:2.6}),playerTail:new We({color:"#ff2a2a",emissive:new De("#ff1f3d"),emissiveIntensity:4.6}),playerPaint:new We({color:"#e11d48",roughness:.22,metalness:.65}),busPaint:new We({color:"#1e40af",roughness:.38,metalness:.35})},a=R_.map(y=>new We({color:y,roughness:.28,metalness:.58})),l=i.params,c=i.totalHalfLen-10,h=l.doubleDeck?["top","bottom"]:["top"],f=[];for(let y=0;y<t;y++){let S=h[y%h.length],v=s()<.5?1:-1,A=v,E=Math.floor(s()*l.lanesPerDirection),_=s(),x="sedan";E===l.lanesPerDirection-1&&_>.52?x=_>.8?"bus":"truck":_>.66&&(x="suv");let D=x==="bus"?o.busPaint:a[Math.floor(s()*a.length)],{mesh:T,length:C}=Od(x,D,o),L=(s()*2-1)*c,b=i.getLaneX(v,E),P=x==="bus"||x==="truck"?16+s()*5:E===0?27+s()*8:21+s()*6;T.position.set(b,i.getDeckY(L,S),L),r.add(T);let H={bus:{windSail:1.58,grip:1.75,bodyRollGain:.048,recoverRate:1.65},truck:{windSail:1.42,grip:1.95,bodyRollGain:.042,recoverRate:1.85},suv:{windSail:.96,grip:2.45,bodyRollGain:.032,recoverRate:2.55},sedan:{windSail:.68,grip:3,bodyRollGain:.022,recoverRate:3.2}},F=H[x]||H.sedan;f.push({mesh:T,type:x,length:C,deck:S,sideSign:v,dir:A,baseLane:E,currentLane:E,x:b,z:L,speed:P,targetSpeed:P,yaw:0,windSlipVx:0,bodyRoll:0,windPhase:s()*Math.PI*2,falling:!1,fallY:0,fallVy:0,fallPitch:0,fallRoll:0,...F})}let p=Od("player",o.playerPaint,o).mesh;p.visible=!1,r.add(p);let d={active:!1,deck:"top",sideSign:1,x:i.getLaneX(1,1),z:-i.totalHalfLen+70,y:i.getDeckY(-i.totalHalfLen+70,"top"),worldPos:new B(i.getLaneX(1,1),i.getDeckY(-i.totalHalfLen+70,"top"),-i.totalHalfLen+70),worldRoll:0,vx:0,windDriftVx:0,bodyRoll:0,falling:!1,fallVy:0,fallTimer:0,speed:38,minSpeed:10,maxSpeed:68,steerInput:0,throttleInput:0,activeRamp:null,nearbyRamp:null,inCrossover:!1,oncoming:!1,mesh:p};function M(y){y==="bottom"&&!i.params.doubleDeck&&(y="top"),d.deck=y,d.activeRamp=null;let S=i.params.deckWidth*.5-1.95;Math.abs(d.x)>S&&(d.x=i.getLaneX(d.x>=0?1:-1,i.params.lanesPerDirection-1))}function u(y,S=null,v=[],A=null){let E=i.totalHalfLen-8,_=i.params.deckWidth*.5,x=i.deckRamps||[],D=i.medianOpenZones||[],T=i.centerSlot||{innerEdge:1.3,outerEdge:6.4};function C(L,b,P,H,F,N,Y,O){if(S){let Z=S.transformPoint(b,P,H),V=Z.sway;return L.position.set(Z.x,Z.y,Z.z),L.rotation.order="YXZ",L.rotation.y=(F>0?0:Math.PI)+N+Math.atan(V.dDxDz)*F,L.rotation.x=-Math.atan(Y+V.dDyDz)*F,L.rotation.z=(V.roll+O)*F,Z}return L.position.set(b,P,H),L.rotation.order="YXZ",L.rotation.y=(F>0?0:Math.PI)+N,L.rotation.x=-Math.atan(Y)*F,L.rotation.z=O*F,{x:b,y:P,z:H,sway:null}}for(let L=0;L<f.length;L++){let b=f[L];if(b.falling){b.fallVy-=22*y,b.fallY+=b.fallVy*y,b.z+=b.dir*b.speed*.72*y,b.x+=b.windSlipVx*y,b.fallPitch+=1.8*y,b.fallRoll+=(L%2===0?1.4:-1.4)*y,b.mesh.position.set(b.x,b.fallY,b.z),b.mesh.rotation.set(b.fallPitch,b.dir>0?0:Math.PI,b.fallRoll),b.fallY<-14&&(b.falling=!1,b.z=b.dir>0?-E+12:E-12,b.x=i.getLaneX(b.sideSign,b.baseLane),b.windSlipVx=0,b.speed=b.targetSpeed*.8);continue}let P=b.baseLane,H=b.targetSpeed;if(!b.activeRamp&&b.dir===1)for(let se of x){if(se.sideSign!==b.sideSign||se.fromDeck!==b.deck)continue;let Ie=se.kind==="center"&&b.baseLane===0&&L%2===0,$=se.kind==="side"&&b.baseLane===i.params.lanesPerDirection-1&&L%3===0;if((Ie||$)&&b.z>=se.zEntryStart-2&&b.z<=se.zSlopeStart-2){b.activeRamp=se;break}}if(b.activeRamp){let se=b.activeRamp,Ie=se.kind==="center"?0:b.baseLane,j=(b.z<se.zSlopeEnd?se.centerX:i.getLaneX(b.sideSign,Ie))-b.x,R=Math.max(-5.5,Math.min(5.5,j*2.8));b.x+=R*y;let W=Math.min(b.targetSpeed,24);b.speed+=(W-b.speed)*Math.min(1,y*4),b.z+=b.speed*y;let te=se.getY(b.z),ce=se.getSlope(b.z),we=Math.atan2(R,Math.max(8,b.speed));C(b.mesh,b.x,te,b.z,1,we,ce,-R*.01),b.z>=se.zExitEnd&&(b.deck=se.toDeck,b.activeRamp=null);continue}if(b.deck==="top"&&b.baseLane===0)for(let se of x){if(se.kind!=="center"||se.sideSign!==b.sideSign)continue;let Ie=(se.zEntryStart-b.z)*b.dir,$=(b.z-se.zExitEnd)*b.dir;if(b.z>=se.zEntryStart-60&&b.z<=se.zExitEnd+60||Ie<65&&$<25){P=1;break}}for(let se of e){if(se.deck!==b.deck||se.sideSign!==b.sideSign||se.laneIdx!==P)continue;let Ie=(se.zUpstream-b.z)*b.dir,$=(b.z-se.zWorkEnd)*b.dir;Ie<95&&$<18&&(P=se.mergeLaneIdx,Ie<65&&$<5&&(H=Math.min(H,19)))}let F=!1;for(let se=0;se<v.length;se++){let Ie=v[se];if(Ie.deck!==b.deck)continue;let $=(Ie.z-b.z)*b.dir;if($>-6&&$<85){let j=i.getLaneX(b.sideSign,P);if(j>=Ie.minX-1.3&&j<=Ie.maxX+1.3){let R=P===0?2:0,W=i.getLaneX(b.sideSign,R);!v.some(ce=>ce.deck===b.deck&&Math.abs(ce.z-Ie.z)<28&&W>=ce.minX-1.2&&W<=ce.maxX+1.2)?(P=R,H=Math.min(H,14)):$<48&&(F=!0,H=$<14?0:Math.min(H,($-10)*.45))}}}let N=i.getLaneX(b.sideSign,P);for(let se=0;se<f.length;se++){if(L===se)continue;let Ie=f[se];if(Ie.activeRamp||Ie.deck!==b.deck||Ie.sideSign!==b.sideSign||Math.abs(Ie.x-N)>2.35&&Math.abs(Ie.x-b.x)>2.35)continue;let $=(Ie.z-b.z)*b.dir-(Ie.length+b.length)*.5;if($>0&&$<34){let j=Math.max(.15,($-5)/29);H=Math.min(H,Ie.speed*.96+(1-j)*-4),$<7&&(H=Math.min(H,Math.max(4,Ie.speed*.7)))}}let Y=0,O=0;if(S){let se=S.sampleAt(b.z),Ie=b.deck==="bottom"?.45:1,$=-9.81*Math.sin(se.roll),j=-se.latAccel*.95,R=1+.28*Math.sin(b.z*.045+b.windPhase),W=se.windCrossAccel*Ie*b.windSail*R,te=$+j+W,ce=Math.max(0,Math.abs(te)-b.grip*.36);Y=Math.sign(te)*ce*.92,O=zt.clamp(-te*b.bodyRollGain,-.22,.22),se.intensity>.65&&(H*=1-(se.intensity-.65)*.48)}let Z=H<b.speed?16:6.5;b.speed+=Math.sign(H-b.speed)*Math.min(Math.abs(H-b.speed),Z*y),b.speed=Math.max(F?0:3,b.speed),b.windSlipVx+=Y*y,b.windSlipVx*=Math.exp(-b.recoverRate*y),b.windSlipVx=zt.clamp(b.windSlipVx,-5.8,5.8);let V=N-b.x,Q=zt.clamp(V*(b.recoverRate*.85),-4.6,4.6)+b.windSlipVx;b.x+=Q*y;let G=b.sideSign===1?1.55:-(_-1.75),ee=b.sideSign===1?_-1.75:-1.55;b.x<G?(b.x=G,b.windSlipVx=Math.max(0,b.windSlipVx*-.25)):b.x>ee&&(b.x=ee,b.windSlipVx=Math.min(0,b.windSlipVx*-.25)),b.bodyRoll+=(O-b.bodyRoll)*Math.min(1,y*7.5);let le=Math.atan2(Q*1.15,Math.max(8,b.speed))*(b.dir>0?1:-1);b.yaw+=(le-b.yaw)*Math.min(1,y*8),b.z+=b.dir*b.speed*y,b.z>E?(b.z=-E,b.x=i.getLaneX(b.sideSign,b.baseLane),b.windSlipVx=0):b.z<-E&&(b.z=E,b.x=i.getLaneX(b.sideSign,b.baseLane),b.windSlipVx=0);let me=A?A.sampleRoadAt(b.z,b.x,b.deck):null;if(me?.inGap){b.falling=!0,b.fallY=b.mesh.position.y,b.fallVy=-2.5,b.fallPitch=.25*b.dir,b.fallRoll=b.bodyRoll;continue}me&&Math.abs(me.roll)>.08&&(b.windSlipVx+=-9.81*Math.sin(me.roll)*.85*y);let q=me?me.y:i.getDeckY(b.z,b.deck),pe=me?me.pitchSlope:i.getDeckSlope(b.z),Be=me?me.roll:0;C(b.mesh,b.x,q,b.z,b.dir,b.yaw,pe,b.bodyRoll+Be)}if(d.active){if(p.visible=!0,d.falling){d.fallTimer+=y,d.fallVy-=21*y,d.y+=d.fallVy*y,d.z+=d.speed*.82*y,d.worldPos.set(d.x,d.y,d.z),p.position.set(d.x,d.y,d.z),p.rotation.x+=.9*y,p.rotation.z+=.65*y,(d.fallTimer>2.3||d.y<-12)&&(d.falling=!1,d.fallTimer=0,d.z=-E+32,d.x=i.getLaneX(1,1),d.y=i.getDeckY(d.z,d.deck),d.speed=36,d.vx=0,d.windDriftVx=0);return}let L=d.throttleInput>0?22:d.throttleInput<0?34:5,b=d.throttleInput>0?d.maxSpeed:d.throttleInput<0?d.minSpeed:38;d.speed+=Math.sign(b-d.speed)*Math.min(Math.abs(b-d.speed),L*y),d.z+=d.speed*y,d.z>E-12&&(d.z=-E+20,d.activeRamp=null,d.x=Math.max(-(_-2),Math.min(_-2,d.x)));let P=d.x>=0?1:-1;d.sideSign=P,d.oncoming=d.x<-.5,d.inCrossover=D.some(q=>d.z>=q.zStart-1&&d.z<=q.zEnd+1);let H=d.inCrossover?-(_-1.95):P===1?1.55:-(_-1.95),F=d.inCrossover||P===1?_-1.95:-1.55,N=null;if(!d.activeRamp){for(let q of x)if(q.fromDeck===d.deck){if(q.kind==="center"){if(d.z>=q.zEntryStart&&d.z<=q.zSlopeStart+4&&d.x>=q.minX-.5&&d.x<=q.maxX+.5){d.activeRamp=q;break}}else if(q.kind==="side"&&q.sideSign===P&&d.z>=q.zEntryStart-2&&d.z<=q.zSlopeStart+2){N=q,q.sideSign===1?F=Math.max(F,q.maxX):H=Math.min(H,q.minX),Math.abs(d.x)>_+.65&&d.z>=q.zSlopeStart-1.5&&(d.activeRamp=q);break}}}if(!d.activeRamp&&d.deck==="top")for(let q of x)q.kind!=="center"||q.fromDeck==="top"||q.sideSign!==P||d.z>=q.zEntryStart+3&&d.z<=q.zExitEnd-4&&(q.sideSign===1?H=Math.max(H,T.outerEdge+1.1):F=Math.min(F,-(T.outerEdge+1.1)));let Y=i.getDeckY(d.z,d.deck),O=i.getDeckSlope(d.z);if(d.activeRamp){let q=d.activeRamp;if(d.z<q.zSlopeEnd)H=q.minX,F=q.maxX,Y=q.getY(d.z),O=q.getSlope(d.z);else if(d.z<=q.zExitEnd+2){if(d.deck=q.toDeck,q.kind==="side"){if(q.sideSign===1?(H=1.55,F=q.maxX):(H=q.minX,F=-1.55),d.z>q.zExitEnd-8&&Math.abs(d.x)>_-1.95&&d.steerInput===0){let pe=q.sideSign*(_-2.4);d.x+=(pe-d.x)*Math.min(1,y*6)}}else H=q.sideSign===1?1.55:-(_-1.95),F=q.sideSign===1?_-1.95:-1.55;Y=i.getDeckY(d.z,d.deck),O=i.getDeckSlope(d.z)}else d.deck=q.toDeck,d.activeRamp=null,d.x=Math.max(-(_-2),Math.min(_-2,d.x)),Y=i.getDeckY(d.z,d.deck),O=i.getDeckSlope(d.z)}let Z=0,V=-d.vx*.012;if(S){let q=S.sampleAt(d.z),pe=d.deck==="bottom"?.45:1,Be=-9.81*Math.sin(q.roll)-q.latAccel*.85+q.windCrossAccel*pe*.62,se=Math.max(0,Math.abs(Be)-1.15);Z=Math.sign(Be)*se*.85,V+=zt.clamp(-Be*.016,-.11,.11)}d.windDriftVx+=Z*y,d.windDriftVx*=Math.exp(-3.4*y),d.windDriftVx=zt.clamp(d.windDriftVx,-6.5,6.5);let ie=-d.steerInput*14.2;d.vx+=(ie-d.vx)*Math.min(1,y*11);let Q=d.vx+d.windDriftVx;if(d.x=Math.max(H,Math.min(F,d.x+Q*y)),(d.x<=H+.02||d.x>=F-.02)&&(d.vx*=.25,d.windDriftVx*=.2),!d.activeRamp&&d.deck==="top"&&v.length)for(let q=0;q<v.length;q++){let pe=v[q];if(d.z>=pe.zStart-2.4&&d.z<=pe.zEnd+2.4&&d.x>=pe.minX-1&&d.x<=pe.maxX+1){let Be=d.x>=pe.x?1:-1;d.x=Be>0?pe.maxX+1.15:pe.minX-1.15,d.vx=Be*6.5,d.speed=Math.max(d.minSpeed,d.speed*.55)}}if(!d.activeRamp&&N&&Math.abs(d.x)>_+.2&&(Y=N.getY(d.z),O=N.getSlope(d.z)),d.nearbyRamp=null,!d.activeRamp){let q=175;for(let pe of x){if(pe.fromDeck!==d.deck||pe.sideSign!==P)continue;let Be=pe.zEntryStart-d.z;Be>-14&&Be<q&&(q=Be,d.nearbyRamp={ramp:pe,dist:Math.max(0,Math.round(Be))})}}let G=!d.activeRamp&&A?A.sampleRoadAt(d.z,d.x,d.deck):null;if(G?.inGap){d.falling=!0,d.fallVy=2,d.fallTimer=0;return}G&&(Y=G.y,O=G.pitchSlope,Math.abs(G.roll)>.08&&(d.windDriftVx+=-9.81*Math.sin(G.roll)*.72*y)),d.y=Y,d.bodyRoll+=(V-d.bodyRoll)*Math.min(1,y*9);let ee=Math.atan2(Q,Math.max(12,d.speed))*.85,le=G?G.roll:0,me=C(p,d.x,Y,d.z,1,ee,O,d.bodyRoll+le);d.worldPos.set(me.x,me.y,me.z),d.worldRoll=(me.sway?me.sway.roll:0)+le}else p.visible=!1,d.nearbyRamp=null,d.inCrossover=!1}function g(){r.traverse(y=>{y.geometry&&y.geometry.dispose()}),Object.values(o).forEach(y=>y.dispose()),a.forEach(y=>y.dispose())}return{root:r,vehicles:f,player:d,setPlayerDeck:M,update:u,dispose:g}}var cn={calm:{label:"Calm Glass",intensity:.1,deepColor:"#062536",shallowColor:"#0e4d64",foamTint:"#e8f3f8",windSpeed:.55},choppy:{label:"Coastal Chop",intensity:.42,deepColor:"#072230",shallowColor:"#0d4a5c",foamTint:"#eef5f8",windSpeed:.95},violent:{label:"Violent Storm",intensity:.82,deepColor:"#071821",shallowColor:"#143c44",foamTint:"#dce6ec",windSpeed:1.42},hurricane:{label:"Hurricane Surge",intensity:1,deepColor:"#041017",shallowColor:"#123238",foamTint:"#d4dfe6",windSpeed:1.75}},P_=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWindSpeed;
  uniform float uWaterLevel;
  uniform float uDeckUndersideTower;
  uniform float uDeckUndersideMid;
  uniform float uShoreHalfLen;
  uniform float uDeckHalfWidth;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;
  varying float vWaveHeight;
  varying float vUnderDeckKiss;

  // Compute one Gerstner wave contribution (displacement + tangent + binormal)
  vec3 gerstnerWave(vec4 wave, vec2 xz, float time, float ampScale, inout vec3 tangent, inout vec3 binormal) {
    float steepness = wave.z * ampScale;
    float wavelength = wave.w;
    float k = 6.2831853 / wavelength;
    float c = sqrt(9.81 / k);
    vec2 d = normalize(wave.xy);
    float f = k * (dot(d, xz) - c * time);
    float a = steepness / k;

    float cosF = cos(f);
    float sinF = sin(f);

    tangent += vec3(
      -d.x * d.x * (steepness * sinF),
       d.x * (steepness * cosF),
      -d.x * d.y * (steepness * sinF)
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sinF),
       d.y * (steepness * cosF),
      -d.y * d.y * (steepness * sinF)
    );

    return vec3(
      d.x * (a * cosF),
      a * sinF,
      d.y * (a * cosF)
    );
  }

  void main() {
    vec4 worldRaw = modelMatrix * vec4(position, 1.0);
    vec2 xz = worldRaw.xz;

    // Fade extreme vertex displacement very far toward the horizon so distant sea stays artifact-free
    float dist = length(xz);
    float horizonAtten = 1.0 - smoothstep(1350.0, 2900.0, dist);

    // Richer, taller wave envelope: gentle 0.5m swells -> towering 9-13m storm surge swells!
    float amp = mix(0.08, 1.32, pow(clamp(uIntensity, 0.0, 1.0), 1.2)) * horizonAtten;
    float t = uTime * uWindSpeed;

    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    vec3 disp = vec3(0.0);

    // 8 Multi-directional Gerstner swells (primary ocean trains + crossing wind chop)
    disp += gerstnerWave(vec4( 0.92,  0.38, 0.27, 165.0), xz, t * 0.95, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.55,  0.84, 0.22, 102.0), xz, t * 1.05, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.98, -0.22, 0.19,  70.0), xz, t * 1.12, amp, tangent, binormal);
    disp += gerstnerWave(vec4(-0.32,  0.94, 0.16,  48.0), xz, t * 1.18, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.78, -0.62, 0.14,  31.0), xz, t * 1.25, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.26,  0.96, 0.11,  19.0), xz, t * 1.35, amp, tangent, binormal);
    disp += gerstnerWave(vec4(-0.74, -0.67, 0.09,  13.5), xz, t * 1.48, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.64,  0.76, 0.08,   9.2), xz, t * 1.62, amp, tangent, binormal);

    vec3 displacedWorld = vec3(worldRaw.x + disp.x, uWaterLevel + disp.y, worldRaw.z + disp.z);

    // \u2500\u2500 Under-Deck Surge Ceiling Safety Clamp \u2500\u2500
    // Lets rising storm swells surge right up to kiss the very underside of the lower bridge deck truss,
    // while strictly clamping crests beneath the bottom steelwork so waves NEVER clip through the road!
    float bridgeMaskX = 1.0 - smoothstep(uDeckHalfWidth + 6.0, uDeckHalfWidth + 38.0, abs(displacedWorld.x));
    float bridgeMaskZ = 1.0 - smoothstep(uShoreHalfLen - 18.0, uShoreHalfLen + 25.0, abs(displacedWorld.z));
    float bridgeMask = bridgeMaskX * bridgeMaskZ;

    float zu = min(1.0, abs(displacedWorld.z) / max(1.0, uShoreHalfLen));
    float localDeckUnderside = mix(uDeckUndersideMid, uDeckUndersideTower, min(1.0, zu * zu * 1.45));
    float maxAllowedY = localDeckUnderside - 0.85;

    // Smoothly cap waves underneath the bridge deck footprint while tracking how close crests surge!
    float over = displacedWorld.y - maxAllowedY;
    float excess = max(0.0, over + 0.55) / 2.4;
    float softCappedY = maxAllowedY - 0.55 + 0.55 * (excess / (1.0 + excess));
    if (over > -0.55 && bridgeMask > 0.001) {
      displacedWorld.y = mix(displacedWorld.y, min(maxAllowedY, softCappedY), bridgeMask);
    }

    // Track under-deck kissing intensity for churning white impact foam beneath the girders!
    vUnderDeckKiss = smoothstep(localDeckUnderside - 5.2, localDeckUnderside - 0.9, displacedWorld.y) * bridgeMask;

    vec3 n = normalize(cross(binormal, tangent));

    vWorldPos = displacedWorld;
    vNormal = n;
    vWaveHeight = disp.y;

    // Crest folding metric: high elevation + pinched steepness produces crisp breaking whitecaps
    float steepSlope = 1.0 - clamp(n.y, 0.0, 1.0);
    vCrest = clamp((disp.y * 0.20 + steepSlope * 1.95) * (0.28 + uIntensity * 1.15), 0.0, 1.5);

    gl_Position = projectionMatrix * viewMatrix * vec4(displacedWorld, 1.0);
  }
`,I_=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWindSpeed;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyTopColor;
  uniform vec3 uSkyHorizonColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uFoamTint;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uTowerHalfSpan;
  uniform float uShoreHalfLen;
  uniform float uLightningFlash;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;
  varying float vWaveHeight;
  varying float vUnderDeckKiss;

  // Fast procedural value noise & FBM for micro-ripples & aerated lacy ocean foam
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(11.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  // Analytical micro-ripple normal perturbation so even close-up water looks ultra-crisp
  vec3 microNormal(vec2 xz, float t, float detailAmp) {
    float e = 0.18;
    vec2 uv1 = xz * 0.17 + vec2(t * 0.42, t * 0.24);
    vec2 uv2 = xz * 0.41 + vec2(-t * 0.31, t * 0.52);
    float h0 = fbm(uv1) * 0.65 + fbm(uv2) * 0.35;
    float hx = fbm(uv1 + vec2(e, 0.0)) * 0.65 + fbm(uv2 + vec2(e, 0.0)) * 0.35;
    float hz = fbm(uv1 + vec2(0.0, e)) * 0.65 + fbm(uv2 + vec2(0.0, e)) * 0.35;
    return normalize(vec3((h0 - hx) * detailAmp, 1.0, (h0 - hz) * detailAmp));
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    float dist = length(cameraPosition - vWorldPos);
    float detailFade = 1.0 - smoothstep(180.0, 1300.0, dist);

    // Blend macro Gerstner normal with multi-scale wind ripple micro-normals
    float rippleStrength = mix(0.65, 2.35, uIntensity) * detailFade;
    vec3 mN = microNormal(vWorldPos.xz, uTime * uWindSpeed, rippleStrength);
    vec3 N = normalize(vec3(vNormal.x + mN.x * 0.55, vNormal.y, vNormal.z + mN.z * 0.55));
    vec3 L = normalize(uSunDir);

    // Physically-based Schlick Fresnel (F0 = 0.02 for seawater)
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    // Sky reflection gradient with subtle storm-cloud darkening
    vec3 R = reflect(-V, N);
    float reflElev = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uSkyHorizonColor, uSkyTopColor, pow(reflElev, 0.55));
    // Add subtle sun halo reflection on water
    float sunReflDot = max(dot(R, L), 0.0);
    skyRefl += uSunColor * pow(sunReflDot, mix(14.0, 6.0, uIntensity)) * (0.28 + 0.15 * uLightningFlash);

    // Deep marine trough vs shallow sunlit crest + Subsurface Scattering (SSS) through tall backlit wave peaks!
    float heightMix = smoothstep(-2.5, 4.5, vWaveHeight);
    vec3 waterBody = mix(uDeepColor, uShallowColor, heightMix * 0.72 + 0.12);
    float backLit = pow(max(dot(V, -L + N * 0.55), 0.0), 3.0);
    float sssMask = smoothstep(0.15, 1.0, vCrest) * (0.35 + uIntensity * 0.85);
    vec3 sssColor = vec3(0.06, 0.44, 0.42) * (uSunColor * 0.85 + vec3(0.15)) * (backLit * 1.45 + 0.25) * sssMask;
    waterBody += sssColor;

    // Combine body & sky Fresnel reflection
    vec3 color = mix(waterBody, skyRefl, clamp(fresnel * 0.94, 0.04, 0.94));

    // Crisp sun specular glitter path (sharper on calm glass, broader on stormy chop)
    vec3 H = normalize(L + V);
    float specPow = mix(420.0, 68.0, uIntensity);
    float spec = pow(max(dot(N, H), 0.0), specPow) * mix(2.2, 0.9, uIntensity);
    color += uSunColor * spec * (0.45 + 0.55 * detailFade);

    // \u2500\u2500 Whitewater Crest Foam, Wind Streaks & Bridge Caisson Pier Collision Foam \u2500\u2500
    float foamNoise = fbm(vWorldPos.xz * 0.14 + vec2(uTime * 0.28 * uWindSpeed, uTime * 0.14));
    float lacyNoise = fbm(vWorldPos.xz * 0.42 - vec2(uTime * 0.18, uTime * 0.33));

    // 1. Breaking wave whitecaps (virtually zero on Calm Glass, thick streaking whitecaps in Violent Storm!)
    float crestThresh = mix(1.08, 0.38, uIntensity);
    float whitecaps = smoothstep(crestThresh, crestThresh + 0.34, vCrest + (foamNoise - 0.45) * 0.52);
    whitecaps *= smoothstep(0.28, 0.75, lacyNoise + uIntensity * 0.28);

    // Wind-driven foam streaks (Langmuir streaks) in heavy storms
    float streakCoord = fbm(vec2(vWorldPos.x * 0.045 + uTime * 0.08, vWorldPos.z * 0.18 - uTime * 0.12));
    float windStreaks = smoothstep(0.62, 0.84, streakCoord) * smoothstep(0.45, 0.95, uIntensity) * 0.48;

    // 2. Churning foam collars around BOTH concrete bridge caisson piers (0, \xB1uTowerHalfSpan)
    vec2 dPier1 = (vWorldPos.xz - vec2(0.0, -uTowerHalfSpan)) / vec2(32.0, 14.5);
    vec2 dPier2 = (vWorldPos.xz - vec2(0.0,  uTowerHalfSpan)) / vec2(32.0, 14.5);
    float pierDist = min(length(dPier1), length(dPier2));
    float pierRing = smoothstep(1.62 + uIntensity * 0.55, 0.86, pierDist);
    float pierPulse = 0.65 + 0.35 * sin(pierDist * 14.0 - uTime * (2.6 + uIntensity * 2.8));
    float pierFoam = pierRing * smoothstep(0.24, 0.72, lacyNoise + pierPulse * 0.36) * (0.42 + uIntensity * 0.68);

    // 3. Shoreline coastal surf foam near North & South rocky cliffs
    float shoreSurf = smoothstep(uShoreHalfLen - 165.0, uShoreHalfLen - 115.0, abs(vWorldPos.z));
    float shoreFoam = shoreSurf * smoothstep(0.32, 0.72, foamNoise + 0.2 * sin(abs(vWorldPos.z) * 0.3 - uTime * 2.2)) * (0.3 + uIntensity * 0.55);

    // 4. Churning white surge impact foam where towering swells lick the very bottom of the bridge deck girders!
    float underDeckFoam = vUnderDeckKiss * smoothstep(0.18, 0.72, lacyNoise + 0.35) * 0.92;

    float totalFoam = clamp(whitecaps + windStreaks + pierFoam + shoreFoam + underDeckFoam, 0.0, 0.96);
    vec3 litFoam = uFoamTint * (0.52 + 0.55 * max(dot(N, L), 0.15) * uSunColor + vec3(0.25 * uLightningFlash));
    color = mix(color, litFoam, totalFoam);

    // Exponential atmospheric horizon fog matching scene.fog
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    color = mix(color, uFogColor + vec3(0.18 * uLightningFlash), clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;function D_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(235, 244, 250, 0.92)"),t.addColorStop(.42,"rgba(218, 232, 242, 0.45)"),t.addColorStop(1,"rgba(200, 220, 235, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function Hd({towerHalfSpan:i=224,shoreHalfLen:e=544}={}){let t=new rt;t.name="ProceduralGerstnerOcean";let n=220,s=new Ln(2,2,n,n);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let C=0;C<r.count;C++){let L=r.getX(C),b=r.getZ(C),P=Math.sign(L)*(Math.abs(L)*650+Math.pow(Math.abs(L),2.75)*2600),H=Math.sign(b)*(Math.abs(b)*780+Math.pow(Math.abs(b),2.75)*2500);r.setXYZ(C,P,0,H)}s.computeBoundingSphere();let o={uTime:{value:0},uIntensity:{value:cn.choppy.intensity},uWindSpeed:{value:cn.choppy.windSpeed},uWaterLevel:{value:33.5},uDeckUndersideTower:{value:42},uDeckUndersideMid:{value:48.2},uDeckHalfWidth:{value:22},uSunDir:{value:new B(.5,.3,.8).normalize()},uSunColor:{value:new De(16765601)},uSkyTopColor:{value:new De(3829672)},uSkyHorizonColor:{value:new De(13085326)},uDeepColor:{value:new De(cn.choppy.deepColor)},uShallowColor:{value:new De(cn.choppy.shallowColor)},uFoamTint:{value:new De(cn.choppy.foamTint)},uFogColor:{value:new De(12164484)},uFogDensity:{value:42e-5},uTowerHalfSpan:{value:i},uShoreHalfLen:{value:e},uLightningFlash:{value:0}},a=new an({vertexShader:P_,fragmentShader:I_,uniforms:o}),l=new ve(s,a);l.frustumCulled=!1,t.add(l);let c=280,h=new Float32Array(c*3),f=[];for(let C=0;C<c;C++){let L=C%2===0?-1:1,b=C/c*Math.PI*16+C%7*.4,P=16+C%13*1.45,H=9+C%9*.95;f.push({pierSign:L,angle:b,radX:P,radZ:H,phase:C*.37%1,speed:.38+C%11*.045,rise:5.5+C%7*2.1})}let m=new dt;m.setAttribute("position",new gt(h,3));let p=D_(),d=new on({map:p,color:new De("#dce8f0"),size:13.5,transparent:!0,opacity:0,depthWrite:!1,blending:Hi}),M=new mn(m,d);M.frustumCulled=!1,t.add(M);let u={intensity:cn.choppy.intensity,windSpeed:cn.choppy.windSpeed,surgeNorm:.88,deepColor:new De(cn.choppy.deepColor),shallowColor:new De(cn.choppy.shallowColor),foamTint:new De(cn.choppy.foamTint)};function g(){return Math.max(8,o.uDeckUndersideTower.value-5)*u.surgeNorm}function y(C){u.surgeNorm=Math.max(0,Math.min(1,Number(C)))}function S(C){let L=cn[C]||cn.choppy;u.intensity=L.intensity,u.windSpeed=L.windSpeed,u.deepColor.set(L.deepColor),u.shallowColor.set(L.shallowColor),u.foamTint.set(L.foamTint)}function v(C){let L=Math.max(0,Math.min(1,Number(C)));u.intensity=L,u.windSpeed=.5+L*1.25,u.deepColor.set("#062536").lerp(new De("#041017"),L),u.shallowColor.set("#0e4d64").lerp(new De("#123238"),L)}function A(C,L,b=42,P=48.2,H=38){o.uTowerHalfSpan.value=C,o.uShoreHalfLen.value=L,o.uDeckUndersideTower.value=b,o.uDeckUndersideMid.value=P,o.uDeckHalfWidth.value=H*.5+3}function E({sunDir:C,sunColor:L,skyTop:b,skyHorizon:P,fogColor:H,fogDensity:F}){C&&o.uSunDir.value.copy(C).normalize(),L!==void 0&&o.uSunColor.value.set(L),b!==void 0&&o.uSkyTopColor.value.set(b),P!==void 0&&o.uSkyHorizonColor.value.set(P),H!==void 0&&o.uFogColor.value.set(H),F!==void 0&&(o.uFogDensity.value=F)}function _(C,L,b=0){let P=1-Math.exp(-C*2.4);o.uIntensity.value+=(u.intensity-o.uIntensity.value)*P,o.uWindSpeed.value+=(u.windSpeed-o.uWindSpeed.value)*P,o.uWaterLevel.value+=(g()-o.uWaterLevel.value)*(1-Math.exp(-C*1.8)),o.uDeepColor.value.lerp(u.deepColor,P),o.uShallowColor.value.lerp(u.shallowColor,P),o.uFoamTint.value.lerp(u.foamTint,P),o.uLightningFlash.value=b,o.uTime.value+=C;let H=o.uIntensity.value,F=o.uWaterLevel.value,N=o.uDeckUndersideTower.value-.6,Y=Math.max(0,(H-.16)/.84);if(d.opacity=Y*.58,d.size=10+Y*15,Y>.01){let O=o.uTowerHalfSpan.value,Z=m.attributes.position.array;for(let V=0;V<c;V++){let ie=f[V],Q=(ie.phase+L*ie.speed*(.85+H*.95))%1,G=Math.sin(Q*Math.PI);if(V>=c*.7&&u.surgeNorm>.45){let ee=(V*37%100/100-.5)*O*1.85,le=(V%2===0?-1:1)*(12+V%9*1.5)+Q*(10+H*16),me=Math.min(N+2.5,F+G*(4+H*8.5));Z[V*3]=le,Z[V*3+1]=me,Z[V*3+2]=ee}else{let ee=Math.cos(ie.angle)*ie.radX+Q*(8+H*16),le=ie.pierSign*O+Math.sin(ie.angle)*ie.radZ+Q*(3+H*6),me=Math.min(N+4,F-.5+G*ie.rise*(.45+H*1.15));Z[V*3]=ee,Z[V*3+1]=me,Z[V*3+2]=le}}m.attributes.position.needsUpdate=!0}}function x(){s.dispose(),a.dispose(),m.dispose(),d.dispose(),p.dispose()}let D=[[.92,.38,.27,165,.95],[.55,.84,.22,102,1.05],[.98,-.22,.19,70,1.12],[-.32,.94,.16,48,1.18],[.78,-.62,.14,31,1.25],[.26,.96,.11,19,1.35],[-.74,-.67,.09,13.5,1.48],[.64,.76,.08,9.2,1.62]].map(([C,L,b,P,H])=>{let F=Math.hypot(C,L),N=Math.PI*2/P,Y=Math.sqrt(9.81/N);return{dx:C/F,dz:L/F,steep:b,k:N,c:Y,tMul:H}});function T(C,L){let b=Math.hypot(C,L),P=1-Math.max(0,Math.min(1,(b-1350)/1550)),H=Math.max(0,Math.min(1,o.uIntensity.value)),F=(.08+(1.32-.08)*Math.pow(H,1.2))*P,N=o.uTime.value*o.uWindSpeed.value,Y=o.uWaterLevel.value;for(let O=0;O<D.length;O++){let Z=D[O],ie=Z.steep*F/Z.k,Q=Z.k*(Z.dx*C+Z.dz*L-Z.c*(N*Z.tMul));Y+=ie*Math.sin(Q)}return Y}return{group:t,uniforms:o,setPreset:S,setIntensity:v,setSurgeLevel:y,setBridgeBounds:A,syncEnvironment:E,sampleWaveHeight:T,update:_,dispose:x}}var Sn={clear:{label:"High Cirrus",coverage:.24,density:.52,storminess:0,speed:.5},cumulus:{label:"Fair Cumulus",coverage:.5,density:.82,storminess:.12,speed:.85},overcast:{label:"Storm Front",coverage:.84,density:1,storminess:.85,speed:1.45},tempest:{label:"Dark Tempest",coverage:.94,density:1.15,storminess:1,speed:1.85}},L_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,N_=`
  uniform float uTime;
  uniform float uCoverage;
  uniform float uDensity;
  uniform float uStorminess;
  uniform float uSpeed;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLitColor;
  uniform vec3 uCloudShadowColor;
  uniform vec3 uFogColor;
  uniform float uLightningFlash;
  uniform vec2 uLightningCenter;

  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.03 + vec2(9.2, 5.7);
      a *= 0.5;
    }
    return v;
  }

  float sampleCloud(vec2 uv, float t, float coverage) {
    // Domain-warped organic cumulus billow shapes
    vec2 drift = vec2(t * 0.022, t * 0.011);
    vec2 warp = vec2(
      fbm5(uv * 0.55 + drift * 0.7),
      fbm5(uv * 0.55 - drift * 0.5 + vec2(4.3, 8.1))
    );
    float base = fbm5(uv + drift + warp * 0.65);
    float detail = fbm5(uv * 2.35 + drift * 1.45 - warp * 0.3);
    float n = base * 0.76 + detail * 0.24;

    float threshold = mix(0.76, 0.22, clamp(coverage, 0.0, 1.0));
    float softness = mix(0.24, 0.34, coverage);
    return smoothstep(threshold, threshold + softness, n);
  }

  void main() {
    vec3 dir = normalize(vDir);
    if (dir.y <= 0.005) discard;

    // Perspective projection onto a curved atmospheric cloud ceiling!
    float curv = dir.y + 0.16;
    vec2 cloudUV = (dir.xz / curv) * 0.72;
    float t = uTime * uSpeed;

    float c = sampleCloud(cloudUV, t, uCoverage);
    if (c < 0.004) discard;

    // Secondary high wispy layer for extra realism & depth
    float cirrus = sampleCloud(cloudUV * 1.65 + vec2(12.4, -7.1), t * 0.65, uCoverage * 0.78) * 0.42;
    float density = clamp((c + cirrus * (1.0 - c * 0.5)) * uDensity, 0.0, 1.0);

    // Directional sun self-shadowing (sample slightly toward sun on cloud plane!)
    vec3 L = normalize(uSunDir);
    vec2 sunStep = L.xz * 0.14;
    float cTowardSun = sampleCloud(cloudUV + sunStep, t, uCoverage);
    float cFarSun = sampleCloud(cloudUV + sunStep * 2.2, t, uCoverage);
    float shadow = clamp((cTowardSun * 0.65 + cFarSun * 0.35), 0.0, 1.0);

    // Beer-Lambert optical transmittance + Henyey-Greenstein silver lining near the sun!
    float sunAlign = max(dot(dir, L), 0.0);
    float silverLining = pow(sunAlign, 8.0) * (1.0 - shadow * 0.72) * (1.0 - uStorminess * 0.48);
    float warmRim = pow(sunAlign, 3.0) * 0.35 * (1.0 - uStorminess * 0.55);

    // Sculpted cloud lighting (bright golden/white sunlit tops vs cool dark storm bases)
    float litFactor = clamp(1.0 - shadow * mix(0.68, 0.92, uStorminess), 0.12, 1.0);
    vec3 baseShadow = mix(uCloudShadowColor, vec3(0.11, 0.13, 0.17), uStorminess * 0.82);
    vec3 baseLit = mix(uCloudLitColor, vec3(0.46, 0.51, 0.57), uStorminess * 0.72);
    vec3 col = mix(baseShadow, baseLit, litFactor);
    col += uSunColor * (silverLining * 1.25 + warmRim);

    // Internal Storm Sheet-Lightning Flash glowing inside brooding thunderheads!
    if (uLightningFlash > 0.01) {
      float dBolt = length(cloudUV - uLightningCenter);
      float boltGlow = exp(-dBolt * 0.85) * uLightningFlash * (0.45 + c * 0.9);
      col += vec3(0.78, 0.88, 1.0) * boltGlow * 2.6;
    }

    // Smooth atmospheric fade right down into the horizon fog so there is NEVER a hard horizon seam!
    float horizonFade = smoothstep(0.015, 0.24, dir.y);
    col = mix(uFogColor, col, smoothstep(0.02, 0.32, dir.y));
    float alpha = clamp(density * horizonFade * mix(0.86, 0.98, uStorminess), 0.0, 0.96);

    gl_FragColor = vec4(col, alpha);
  }
`;function U_(){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),s=[[128,72,62,.42],[82,74,48,.38],[176,76,46,.38],[110,56,42,.36],[150,58,38,.34],[52,82,30,.26],[206,84,28,.26]];for(let[o,a,l,c]of s){let h=n.createRadialGradient(o,a-l*.2,l*.1,o,a,l);h.addColorStop(0,`rgba(255,255,255,${c})`),h.addColorStop(.55,`rgba(232,238,245,${c*.55})`),h.addColorStop(1,"rgba(215,224,235,0)"),n.fillStyle=h,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}let r=new wt(t);return r.colorSpace=lt,r}function kd(){let i=new rt;i.name="ProceduralVolumetricClouds";let e=new $t(4800,48,28,0,Math.PI*2,0,Math.PI*.52),t={uTime:{value:0},uCoverage:{value:Sn.cumulus.coverage},uDensity:{value:Sn.cumulus.density},uStorminess:{value:Sn.cumulus.storminess},uSpeed:{value:Sn.cumulus.speed},uSunDir:{value:new B(.5,.3,.8).normalize()},uSunColor:{value:new De(16765601)},uCloudLitColor:{value:new De(16773596)},uCloudShadowColor:{value:new De(5003886)},uFogColor:{value:new De(12164484)},uLightningFlash:{value:0},uLightningCenter:{value:new Ce(.8,-.6)}},n=new an({vertexShader:L_,fragmentShader:N_,uniforms:t,side:Ht,transparent:!0,depthWrite:!1}),s=new ve(e,n);s.renderOrder=1,s.frustumCulled=!1,i.add(s);let r=U_(),o=new Pi({map:r,color:new De("#e6ded6"),transparent:!0,opacity:.28,depthWrite:!1,fog:!0}),a=[],l=34;for(let g=0;g<l;g++){let y=new Ji(o),S=g/l*Math.PI*2+g%5*.35,v=260+g%7*185,A=Math.cos(S)*v,E=Math.sin(S)*v*1.15,_=135+g%9*28,x=240+g%6*85,D=95+g%5*32;y.position.set(A,_,E),y.scale.set(x,D,1),i.add(y),a.push({sprite:y,baseX:A,y:_,z:E,driftSpeed:3.5+g%6*1.4})}let c={coverage:Sn.cumulus.coverage,density:Sn.cumulus.density,storminess:Sn.cumulus.storminess,speed:Sn.cumulus.speed},h=0,f=3.5;function m(g){let y=Sn[g]||Sn.cumulus;c.coverage=y.coverage,c.density=y.density,c.storminess=y.storminess,c.speed=y.speed}function p(g){let y=Math.max(0,Math.min(1,Number(g)));c.coverage=y,c.density=.45+y*.72,c.storminess=Math.max(0,(y-.55)/.45),c.speed=.45+y*1.3}function d({sunDir:g,sunColor:y,cloudLit:S,cloudShadow:v,fogColor:A}){g&&t.uSunDir.value.copy(g).normalize(),y!==void 0&&t.uSunColor.value.set(y),S!==void 0&&(t.uCloudLitColor.value.set(S),o.color.set(S)),v!==void 0&&t.uCloudShadowColor.value.set(v),A!==void 0&&t.uFogColor.value.set(A)}function M(g,y){let S=1-Math.exp(-g*2.2);t.uCoverage.value+=(c.coverage-t.uCoverage.value)*S,t.uDensity.value+=(c.density-t.uDensity.value)*S,t.uStorminess.value+=(c.storminess-t.uStorminess.value)*S,t.uSpeed.value+=(c.speed-t.uSpeed.value)*S,t.uTime.value+=g,y&&s.position.set(y.x,0,y.z),t.uStorminess.value>.62&&(f-=g,f<=0&&(h=.7+Math.random()*.45,t.uLightningCenter.value.set((Math.random()-.5)*3.2,(Math.random()-.5)*3.2),f=3.2+Math.random()*5.8)),h=Math.max(0,h-g*4.5),t.uLightningFlash.value=h;let v=t.uCoverage.value,A=t.uStorminess.value;o.opacity=Math.max(0,(v-.22)*.44);let E=t.uSpeed.value;for(let _ of a)_.sprite.position.x+=_.driftSpeed*E*g,_.sprite.position.x>1650&&(_.sprite.position.x=-1650),_.sprite.position.y=_.y-A*34;return h}function u(){e.dispose(),n.dispose(),r.dispose(),o.dispose()}return{group:i,uniforms:t,setPreset:m,setCoverage:p,syncEnvironment:d,update:M,dispose:u}}var Gi={calm:{label:"Light Breeze",intensity:.12,speedKmh:16,latAmp:.16,rollAmpDeg:.45,heaveAmp:.08,steadyBow:.12},breeze:{label:"Coastal Wind",intensity:.42,speedKmh:58,latAmp:.85,rollAmpDeg:2.4,heaveAmp:.34,steadyBow:.45},gale:{label:"Storm Gale",intensity:.76,speedKmh:112,latAmp:2.15,rollAmpDeg:6.2,heaveAmp:.88,steadyBow:1.05},hurricane:{label:"Hurricane Wind",intensity:1,speedKmh:168,latAmp:3.45,rollAmpDeg:9.8,heaveAmp:1.42,steadyBow:1.65}};function Gd({halfMain:i=224,suspHalfLen:e=400,totalHalfLen:t=544,deckClearance:n=52,deckCamber:s=6.5}={}){let r={uHalfMain:{value:i},uSuspHalfLen:{value:e},uTotalHalfLen:{value:t},uDeckClearance:{value:n},uDeckCamber:{value:s},uSteadyBow:{value:.4},uLat1:{value:0},uLat2:{value:0},uRoll1:{value:0},uRoll2:{value:0},uHeave1:{value:0},uHeave2:{value:0}},o=Gi.breeze.intensity,a=Gi.breeze.intensity,l=1,c=0,h=0,f=0,m=58,p=1,d=0;function M({halfMain:x,suspHalfLen:D,totalHalfLen:T,deckClearance:C,deckCamber:L}){r.uHalfMain.value=x,r.uSuspHalfLen.value=D,r.uTotalHalfLen.value=T,r.uDeckClearance.value=C,r.uDeckCamber.value=L}function u(x){o=(Gi[x]||Gi.breeze).intensity}function g(x){o=Math.max(0,Math.min(1,Number(x)||0))}function y(x){let D=r.uHalfMain.value,T=r.uSuspHalfLen.value,C=Math.abs(x);if(C>=T)return{m1:0,m2:0,side:0,dm1dz:0,dm2dz:0};if(C<D){let N=(x+D)/(2*D),Y=Math.sin(Math.PI*N),O=Math.sin(2*Math.PI*N),Z=Math.PI/(2*D)*Math.cos(Math.PI*N),V=2*Math.PI/(2*D)*Math.cos(2*Math.PI*N);return{m1:Y,m2:O,side:0,dm1dz:Z,dm2dz:V}}let L=Math.max(1,T-D),b=(C-D)/L,P=x>=0?1:-1,H=-.36*Math.sin(Math.PI*b),F=-.36*(Math.PI/L)*Math.cos(Math.PI*b)*P;return{m1:0,m2:0,side:H,dm1dz:F,dm2dz:0}}function S(x){let D=r.uTotalHalfLen.value,T=Math.min(1,Math.abs(x)/D),C=r.uDeckCamber.value*(1-T*T*1.45);return r.uDeckClearance.value+C-2.2}function v(x){let D=Math.min(.05,x);c+=D,a+=(o-a)*Math.min(1,D*2.4);let T=Math.pow(a,1.35),C=.82+.24*Math.sin(c*.44+.7)+.14*Math.sin(c*1.13+2.1),L=1+.12*Math.sin(c*2.15+.4)*a;p=Math.max(.45,Math.min(1.38,C*L)),m=Math.round((10+a*158)*(.86+.16*p));let b=1.02,P=1.68,H=1.46,F=2.24,N=1.82,Y=2.65,O=3.5*T*p,Z=zt.degToRad(9.8)*T*p,V=1.42*T*p,ie=1.65*T*(.78+.22*p)*l,Q=Math.sin(c*b),G=Math.sin(c*P+1.15),ee=Math.sin(c*H+.6),le=Math.sin(c*F+2.05),me=Math.sin(c*N+1.4),q=Math.sin(c*Y+.3),pe=O*.84*Q,Be=O*.34*G,se=Z*.78*ee,Ie=Z*.42*le,$=V*.74*me,j=V*.36*q;r.uSteadyBow.value=ie,r.uLat1.value=pe,r.uLat2.value=Be,r.uRoll1.value=se,r.uRoll2.value=Ie,r.uHeave1.value=$,r.uHeave2.value=j,h=-b*b*pe,f=-P*P*Be,d=(2.85*T*p+1.1*T*Math.sin(c*2.4+.9))*l}function A(x){let{m1:D,m2:T,side:C,dm1dz:L,dm2dz:b}=y(x),P=r,H=P.uSteadyBow.value*(D+C*.55)+P.uLat1.value*(D+C)+P.uLat2.value*T,F=P.uHeave1.value*(D+C*.45)+P.uHeave2.value*T,N=P.uRoll1.value*(D+C*.45)+P.uRoll2.value*T,Y=h*(D+C)+f*T,O=P.uHeave1.value*(L*(Math.abs(x)<P.uHalfMain.value?1:.45))+P.uHeave2.value*b,Z=(P.uSteadyBow.value+P.uLat1.value)*L+P.uLat2.value*b,V=Math.abs(x)<P.uSuspHalfLen.value?1:.48;return{dx:H,dy:F,roll:N,latAccel:Y,dDyDz:O,dDxDz:Z,pivotY:S(x),windCrossAccel:d*V,intensity:a,gust:p}}function E(x,D,T,C=null){let L=A(T),b=D-L.pivotY,P=Math.cos(L.roll),H=Math.sin(L.roll),F=x*P-b*H,N=x*H+b*P,Y=F+L.dx,O=L.pivotY+N+L.dy;return C?(C.set(Y,O,T),C):{x:Y,y:O,z:T,sway:L}}function _(x){if(!x||x.userData?.windSwayAttached)return;x.userData=x.userData||{},x.userData.windSwayAttached=!0;let D=x.onBeforeCompile;x.onBeforeCompile=(T,C)=>{D&&D(T,C),T.uniforms.uHalfMain=r.uHalfMain,T.uniforms.uSuspHalfLen=r.uSuspHalfLen,T.uniforms.uTotalHalfLen=r.uTotalHalfLen,T.uniforms.uDeckClearance=r.uDeckClearance,T.uniforms.uDeckCamber=r.uDeckCamber,T.uniforms.uSteadyBow=r.uSteadyBow,T.uniforms.uLat1=r.uLat1,T.uniforms.uLat2=r.uLat2,T.uniforms.uRoll1=r.uRoll1,T.uniforms.uRoll2=r.uRoll2,T.uniforms.uHeave1=r.uHeave1,T.uniforms.uHeave2=r.uHeave2,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
        uniform float uHalfMain;
        uniform float uSuspHalfLen;
        uniform float uTotalHalfLen;
        uniform float uDeckClearance;
        uniform float uDeckCamber;
        uniform float uSteadyBow;
        uniform float uLat1;
        uniform float uLat2;
        uniform float uRoll1;
        uniform float uRoll2;
        uniform float uHeave1;
        uniform float uHeave2;

        vec3 evalBridgeWindSway(vec3 wp, out float outRoll) {
          float az = abs(wp.z);
          outRoll = 0.0;
          if (az >= uSuspHalfLen) return wp;

          float m1 = 0.0;
          float m2 = 0.0;
          float side = 0.0;

          if (az < uHalfMain) {
            float u = (wp.z + uHalfMain) / (2.0 * uHalfMain);
            m1 = sin(3.14159265 * u);
            m2 = sin(6.28318530 * u);
          } else {
            float sideLen = max(1.0, uSuspHalfLen - uHalfMain);
            float v = (az - uHalfMain) / sideLen;
            side = -0.36 * sin(3.14159265 * v);
          }

          float dx = uSteadyBow * (m1 + side * 0.55) + uLat1 * (m1 + side) + uLat2 * m2;
          float dy = uHeave1 * (m1 + side * 0.45) + uHeave2 * m2;
          float roll = uRoll1 * (m1 + side * 0.45) + uRoll2 * m2;
          outRoll = roll;

          float nu = min(1.0, az / uTotalHalfLen);
          float pivotY = uDeckClearance + uDeckCamber * (1.0 - nu * nu * 1.45) - 2.2;
          float relY = wp.y - pivotY;
          float cs = cos(roll);
          float sn = sin(roll);

          vec3 outP;
          outP.x = (wp.x * cs - relY * sn) + dx;
          outP.y = pivotY + (wp.x * sn + relY * cs) + dy;
          outP.z = wp.z;
          return outP;
        }
        `),T.vertexShader=T.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        {
          vec4 nLocalP = vec4( position, 1.0 );
          #ifdef USE_INSTANCING
            nLocalP = instanceMatrix * nLocalP;
          #endif
          vec4 nWorldP = modelMatrix * nLocalP;
          float nRoll = 0.0;
          evalBridgeWindSway(nWorldP.xyz, nRoll);
          float nCs = cos(nRoll);
          float nSn = sin(nRoll);
          objectNormal = normalize(vec3(
            objectNormal.x * nCs - objectNormal.y * nSn,
            objectNormal.x * nSn + objectNormal.y * nCs,
            objectNormal.z
          ));
        }
        `),T.vertexShader=T.vertexShader.replace("#include <project_vertex>",`
        vec4 swayLocalPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          swayLocalPos = instanceMatrix * swayLocalPos;
        #endif
        vec4 swayWorldPos = modelMatrix * swayLocalPos;
        float swayRollAngle = 0.0;
        swayWorldPos.xyz = evalBridgeWindSway(swayWorldPos.xyz, swayRollAngle);
        vec4 mvPosition = viewMatrix * swayWorldPos;
        gl_Position = projectionMatrix * mvPosition;
        `),T.vertexShader=T.vertexShader.replace("#include <worldpos_vertex>",`
        #if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
          vec4 worldPosition = swayWorldPos;
        #endif
        `)},x.customProgramCacheKey=()=>"frontier-bridge-wind-sway-v1",x.needsUpdate=!0}return{uniforms:r,setBridgeBounds:M,setPreset:u,setIntensity:g,update:v,sampleAt:A,transformPoint:E,attachToMaterial:_,getState:()=>({intensity:a,windKmh:m,gust:p,midSpanRollDeg:Number(zt.radToDeg(r.uRoll1.value).toFixed(1)),midSpanLatM:Number((r.uSteadyBow.value+r.uLat1.value).toFixed(2))})}}function wl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function F_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Tl(i){let e=i.filter(Boolean).map(F_);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function B_(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;let s=n.getContext("2d");t.fillStyle="#b59d7a",t.fillRect(0,0,512,512),s.fillStyle="#c8c8c8",s.fillRect(0,0,512,512);let r=wl(8421);for(let c=0;c<140;c++){let h=r()*512,f=r()*512,m=16+r()*68,p=r()>.45,d=t.createRadialGradient(h,f,2,h,f,m);d.addColorStop(0,p?"rgba(222, 208, 182, 0.24)":"rgba(128, 102, 72, 0.22)"),d.addColorStop(1,"rgba(181, 157, 122, 0)"),t.fillStyle=d,t.beginPath(),t.arc(h,f,m,0,Math.PI*2),t.fill()}for(let c=0;c<2400;c++){let h=r()*512,f=r()*512,m=1+r()*3.5;t.fillStyle=r()>.5?"rgba(235, 224, 198, 0.22)":"rgba(92, 73, 52, 0.26)",t.fillRect(h,f,m,m*.7),s.fillStyle=r()>.5?"rgba(245, 245, 245, 0.25)":"rgba(100, 100, 100, 0.28)",s.fillRect(h,f,m,m*.7)}let o=[];for(let c=0;c<42;c++)o.push({x:r()*512,y:r()*512});t.strokeStyle="rgba(68, 52, 36, 0.62)",t.lineWidth=1.6,s.strokeStyle="rgba(25, 25, 25, 0.85)",s.lineWidth=2.4;for(let c=0;c<o.length;c++){let h=o[c];for(let f=c+1;f<o.length;f++){let m=o[f],p=m.x-h.x,d=m.y-h.y;if(Math.hypot(p,d)<118){let u=(h.x+m.x)*.5+(r()-.5)*14,g=(h.y+m.y)*.5+(r()-.5)*14;t.beginPath(),t.moveTo(h.x,h.y),t.quadraticCurveTo(u,g,m.x,m.y),t.stroke(),s.beginPath(),s.moveTo(h.x,h.y),s.quadraticCurveTo(u,g,m.x,m.y),s.stroke()}}}let a=new wt(e);a.wrapS=a.wrapT=rn,a.repeat.set(42,42),a.colorSpace=lt;let l=new wt(n);return l.wrapS=l.wrapT=rn,l.repeat.set(42,42),{map:a,bumpMap:l}}function O_(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#e3dac8",e.fillRect(0,0,256,256);let t=wl(9911);for(let s=0;s<650;s++){let r=t()*256,o=t()*256;e.fillStyle=t()>.5?"rgba(255,250,240,0.28)":"rgba(125,108,84,0.22)",e.fillRect(r,o,1+t()*14,1+t()*2.5)}e.strokeStyle="rgba(86, 72, 54, 0.35)",e.lineWidth=1;for(let s=0;s<24;s++){let r=t()*256,o=t()*256;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(t()-.5)*44,o+(t()-.5)*18),e.stroke()}let n=new wt(i);return n.wrapS=n.wrapT=rn,n.colorSpace=lt,n}function z_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(218, 194, 158, 0.72)"),t.addColorStop(.5,"rgba(196, 168, 130, 0.32)"),t.addColorStop(1,"rgba(180, 150, 110, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function Ei(i,e){let t=-3.8*Math.exp(-(i*i)/57600),n=Math.sin(i*.011+e*.008)*1.9+Math.cos(i*.023-e*.019)*1.05+Math.sin(i*.048+e*.052)*.42,s=Math.pow(Math.min(1,Math.abs(i)/920),1.8)*28;return Math.max(-6.5,t+n+s-.8)}function H_({length:i=68,scale:e=1,curveBend:t=.28,seed:n=1}){let s=wl(n),r=[],o=Math.round(24+s()*8),a=[];for(let S=0;S<=o;S++){let v=S/o,A=(v-.5)*i,E=Math.sin(v*Math.PI*1.65+n)*i*.12*t,_=Math.sin(v*Math.PI)*2.1*e+.55*e;a.push(new B(E,_,A))}let l=new Bn(a);for(let S=0;S<o;S++){let v=S/o,A=l.getPoint(v),E=l.getTangent(v).normalize(),_=new Zt().setFromUnitVectors(new B(0,0,1),E),x=Math.sin(Math.pow(v,.72)*Math.PI*.88+.14),D=(.42+x*1.15)*e,T=i/o*.68,C=new Rt(D*.88,D,T,9);C.rotateX(Math.PI/2);let L=new ot().compose(A,_,new B(1,1,1));C.applyMatrix4(L),r.push(C);let b=(.7+x*2.35)*e,P=new ke(D*.34,b,T*.52);P.translate(0,D*.55+b*.45,0),P.applyMatrix4(L),r.push(P);let H=new ke(D*2.4,D*.28,T*.4);H.applyMatrix4(L),r.push(H)}let c=Math.round(11+s()*5);for(let S=0;S<c;S++){let v=S/Math.max(1,c-1),A=.36+v*.48,E=l.getPoint(A),_=l.getTangent(A).normalize(),x=new B().crossVectors(new B(0,1,0),_).normalize(),D=new B(0,1,0),T=Math.sin(v*Math.PI*.88+.16),C=(3.4+T*7.6)*e,L=(3.6+T*6.8)*e,b=(.24+T*.3)*e;for(let P of[-1,1]){let H=s()<.16,F=H?.55+s()*.25:1,N=[],Y=6;for(let V=0;V<=Y;V++){let ie=V/Y*F,Q=ie*Math.PI*.92,G=Math.sin(Q)*C+(ie>.65?(ie-.65)*1.4*e:0),ee=(1-Math.cos(Q))*L*.58-(ie>.7?(ie-.7)*2.2*e:0),le=-Math.sin(ie*Math.PI*.8)*1.9*e,me=E.clone().addScaledVector(x,P*G).addScaledVector(D,ee-.4*e).addScaledVector(_,le);N.push(me)}let O=new Bn(N),Z=new ii(O,10,b*(H?.9:1),6,!1);r.push(Z)}}let h=l.getPoint(1),f=l.getTangent(1).normalize(),m=new Zt().setFromUnitVectors(new B(0,0,1),f),p=new ot().compose(h,m,new B(e,e,e)),d=new $t(3.4,12,9);d.scale(1.15,.82,1.38),d.translate(0,1.9,2.8),d.applyMatrix4(p),r.push(d);for(let S of[-1,1]){let v=new ji(1.18,.34,6,12,Math.PI*1.35);v.rotateY(S*Math.PI*.48),v.translate(S*3.1,2.35,4.6),v.applyMatrix4(p),r.push(v);let A=new ke(.65,.72,4.2);A.translate(S*3.2,1.25,4.2),A.applyMatrix4(p),r.push(A)}let M=new yi(2.8,12.8,8);M.scale(1.1,1,.46),M.rotateX(Math.PI/2),M.translate(0,1.85,11.4),M.applyMatrix4(p),r.push(M);for(let S of[-1,1]){let v=[new B(S*3.1,.45,1.8),new B(S*3.5,.15,7.2),new B(S*2.1,.25,13),new B(S*.45,.45,17.2)],A=new Bn(v),E=new ii(A,10,.58,7,!1);E.applyMatrix4(p),r.push(E);for(let _=0;_<7;_++){let x=6.2+_*1.48,D=S*(2.6-_*.28),T=new yi(.24,1.35,5);T.rotateX(Math.PI),T.translate(D,1.05,x),T.applyMatrix4(p),r.push(T);let C=new yi(.2,1.1,5);C.translate(D*1.04,.65,x+.5),C.applyMatrix4(p),r.push(C)}}let u=l.getPoint(.84),g=l.getTangent(.84).normalize(),y=new B().crossVectors(new B(0,1,0),g).normalize();for(let S of[-1,1]){let v=u.clone().addScaledVector(y,S*4.4*e),A=new ke(3.2*e,.45*e,4.6*e);A.rotateZ(S*.22),A.translate(v.x,v.y+.3*e,v.z),r.push(A);for(let E=0;E<4;E++){let _=(4.8+(3-E)*1.4)*e,x=new Rt(.18*e,.28*e,_,6);x.rotateZ(S*(Math.PI/2-.12)),x.rotateY((E-1.5)*.22),x.translate(v.x+S*(2.2+_*.45),v.y+.12*e,v.z+(E-1.5)*1.15*e),r.push(x)}}return Tl(r)}function k_(i=42,e=11.5){let t=[],n=new ke(.9,1.3,i);n.translate(0,.5,0),t.push(n);let s=14;for(let o=0;o<s;o++){let a=o/(s-1),l=(a-.5)*i,c=Math.sin(a*Math.PI*.9+.15),h=e*.5*c,f=3.5+c*3.4;for(let m of[-1,1]){let p=[new B(0,.6,l),new B(m*h*.68,1.3,l),new B(m*h,f*.58,l),new B(m*h*.92,f,l)],d=new Bn(p);t.push(new ii(d,7,.34,5,!1))}}let r=new Rt(.32,.52,22,8);return r.rotateZ(.45),r.rotateX(.18),r.translate(2.5,7.2,-3),t.push(r),Tl(t)}function G_(){let i=[],e=new Rt(.22,.26,3.6,7);e.rotateZ(Math.PI/2),i.push(e);for(let t of[-1,1]){let n=new $t(.42,7,6);n.translate(t*1.85,.16,.18),i.push(n);let s=new $t(.38,7,6);s.translate(t*1.85,-.14,-.16),i.push(s)}return Tl(i)}function V_(){let i=new Bn([new B(-2.6,.1,0),new B(-.9,1.15,.3),new B(1.1,1.05,.15),new B(2.8,.05,-.25)]);return new ii(i,9,.21,6,!1)}function W_(){let i=[],e=new $t(1.15,9,7);e.scale(1,.88,1.25),e.translate(0,.85,0),i.push(e);let t=new ke(1.1,.72,1.75);return t.translate(0,.52,1.35),i.push(t),Tl(i)}function Vd({halfMain:i=224}={}){let e=new rt;e.name="ProceduralDrySeabedAndSkeletons",e.visible=!1;let{map:t,bumpMap:n}=B_(),s=O_(),r=z_(),o=160,a=new Ln(4600,4600,o,o);a.rotateX(-Math.PI/2);let l=a.attributes.position;for(let Q=0;Q<l.count;Q++){let G=l.getX(Q),ee=l.getZ(Q);l.setY(Q,Ei(G,ee))}a.computeVertexNormals();let c=new We({map:t,bumpMap:n,bumpScale:.45,color:new De("#ccb592"),roughness:.96,metalness:.02}),h=new ve(a,c);h.receiveShadow=!0,e.add(h);let f=new We({map:s,color:new De("#ebe2cf"),roughness:.82,metalness:.03}),m=new We({color:new De("#5d4332"),roughness:.92,metalness:.16}),p=new We({color:new De("#8a775e"),roughness:.95,metalness:.04}),d=[{x:48,z:-28,yaw:.62,length:84,scale:1.18,bend:.35,seed:101},{x:-66,z:68,yaw:-2.35,length:76,scale:1.05,bend:-.32,seed:202},{x:88,z:-i+52,yaw:1.48,length:64,scale:.95,bend:.25,seed:303},{x:-84,z:i-46,yaw:-.95,length:68,scale:1,bend:-.28,seed:404},{x:34,z:i+92,yaw:2.15,length:58,scale:.88,bend:.3,seed:505}];for(let Q of d){let G=H_({length:Q.length,scale:Q.scale,curveBend:Q.bend,seed:Q.seed}),ee=new ve(G,f),le=Ei(Q.x,Q.z)-.6;ee.position.set(Q.x,le,Q.z),ee.rotation.y=Q.yaw,ee.rotation.z=(Q.seed%2===0?1:-1)*.08,ee.castShadow=!0,ee.receiveShadow=!0,e.add(ee)}let M=[{x:-118,z:-92,yaw:.55,roll:.28,len:46,beam:12},{x:132,z:118,yaw:-1.15,roll:-.24,len:38,beam:10.5}];for(let Q of M){let G=k_(Q.len,Q.beam),ee=new ve(G,m);ee.position.set(Q.x,Ei(Q.x,Q.z)-.5,Q.z),ee.rotation.set(.06,Q.yaw,Q.roll),ee.castShadow=!0,ee.receiveShadow=!0,e.add(ee)}let u=wl(40499),g=new Pt,y=120,S=110,v=46,A=95,E=G_(),_=V_(),x=W_(),D=new Pr(1,1),T=new In(E,f,y),C=new In(_,f,S),L=new In(x,f,v),b=new In(D,p,A);function P(){let Q=(u()-.5)*860,G=24+Math.pow(u(),.7)*290,ee=(u()>.5?1:-1)*G*(u()<.25?.35:1);return Math.abs(ee)<34&&(Math.abs(Q-i)<18||Math.abs(Q+i)<18)?{x:ee+(ee>=0?38:-38),z:Q}:{x:ee,z:Q}}for(let Q=0;Q<y;Q++){let{x:G,z:ee}=P(),le=.75+u()*2.1;g.position.set(G,Ei(G,ee)+.2*le,ee),g.rotation.set((u()-.5)*.4,u()*Math.PI*2,(u()-.5)*.35),g.scale.setScalar(le),g.updateMatrix(),T.setMatrixAt(Q,g.matrix)}for(let Q=0;Q<S;Q++){let{x:G,z:ee}=P(),le=.8+u()*2.4;g.position.set(G,Ei(G,ee)+.1*le,ee),g.rotation.set((u()-.5)*.8,u()*Math.PI*2,(u()-.5)*.6),g.scale.setScalar(le),g.updateMatrix(),C.setMatrixAt(Q,g.matrix)}for(let Q=0;Q<v;Q++){let{x:G,z:ee}=P(),le=.75+u()*1.9;g.position.set(G,Ei(G,ee)+.15*le,ee),g.rotation.set((u()-.5)*.5,u()*Math.PI*2,(u()-.5)*.45),g.scale.setScalar(le),g.updateMatrix(),L.setMatrixAt(Q,g.matrix)}for(let Q=0;Q<A;Q++){let{x:G,z:ee}=P(),le=2.2+u()*8.5,me=1.1+u()*4.2,q=2.2+u()*7.8;g.position.set(G,Ei(G,ee)+me*.25,ee),g.rotation.set(u()*.6,u()*Math.PI*2,u()*.6),g.scale.set(le,me,q),g.updateMatrix(),b.setMatrixAt(Q,g.matrix)}[T,C,L,b].forEach(Q=>{Q.instanceMatrix.needsUpdate=!0,Q.castShadow=!0,Q.receiveShadow=!0,e.add(Q)});let H=240,F=new Float32Array(H*3),N=[];for(let Q=0;Q<H;Q++){let G=(u()-.5)*650,ee=(u()-.5)*900,le=1.5+u()*24;N.push({x:G,z:ee,h:le,speed:12+u()*22,phase:u()*Math.PI*2}),F[Q*3]=G,F[Q*3+1]=Ei(G,ee)+le,F[Q*3+2]=ee}let Y=new dt;Y.setAttribute("position",new gt(F,3));let O=new on({map:r,color:new De("#d9be94"),size:16,transparent:!0,opacity:.22,depthWrite:!1}),Z=new mn(Y,O);Z.frustumCulled=!1,e.add(Z);function V(Q,G,ee=.4){if(!e.visible)return;let le=.25+ee*1.9;O.opacity=Math.min(.55,.14+ee*.38),O.size=13+ee*16;let me=Y.attributes.position.array;for(let q=0;q<H;q++){let pe=N[q];pe.x+=pe.speed*le*Q,pe.x>340&&(pe.x=-340);let Be=Ei(pe.x,pe.z)+pe.h+Math.sin(G*1.1+pe.phase)*2.2;me[q*3]=pe.x,me[q*3+1]=Be,me[q*3+2]=pe.z}Y.attributes.position.needsUpdate=!0}function ie(){e.traverse(Q=>{Q.geometry&&Q.geometry.dispose()}),t.dispose(),n.dispose(),s.dispose(),r.dispose(),c.dispose(),f.dispose(),m.dispose(),p.dispose(),O.dispose()}return{group:e,update:V,dispose:ie}}function Wd(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function X_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function rs(i){let e=i.filter(Boolean).map(X_);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function St(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new ke(i,e,t);return(o||a||l)&&c.applyMatrix4(new ot().makeRotationFromEuler(new Pn(o,a,l))),(n||s||r)&&c.translate(n,s,r),c}function Y_(i,e="PACIFIC FREIGHT"){let t=document.createElement("canvas");t.width=512,t.height=128;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,512,128),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1;for(let o=16;o<128;o+=16)n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke();for(let o=0;o<512;o+=32)n.beginPath(),n.moveTo(o,0),n.lineTo(o,128),n.stroke();n.fillStyle="rgba(236, 240, 244, 0.78)",n.fillRect(0,96,512,5),n.fillStyle="#7a2119",n.fillRect(0,101,512,27);let s=Wd(i.length*1337);for(let o=0;o<48;o++){let a=s()*512,l=18+s()*64;n.fillStyle=s()>.45?"rgba(138, 66, 30, 0.34)":"rgba(210, 218, 224, 0.16)",n.fillRect(a,4+s()*24,1.5+s()*3.2,l)}n.fillStyle="rgba(242, 246, 250, 0.86)",n.font="700 22px system-ui, sans-serif",n.textAlign="center",n.fillText(e,256,54),n.strokeStyle="rgba(240,245,250,0.75)",n.lineWidth=2,n.beginPath(),n.arc(256,84,7,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(244,84),n.lineTo(268,84),n.stroke();let r=new wt(t);return r.wrapS=rn,r.colorSpace=lt,r}function q_(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,128);for(let s=0;s<256;s+=8)t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(s,6,3,116),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(s+3,6,2,116);t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,0,256,7),t.fillRect(0,121,256,7),t.fillStyle="rgba(255,255,255,0.72)",t.fillRect(18,22,62,11),t.fillRect(18,37,36,5);let n=new wt(e);return n.colorSpace=lt,n}function ch(i){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);i==="spark"?(n.addColorStop(0,"rgba(255,252,215,1)"),n.addColorStop(.35,"rgba(255,158,44,0.92)"),n.addColorStop(1,"rgba(255,60,10,0)")):i==="splash"?(n.addColorStop(0,"rgba(242,249,255,0.95)"),n.addColorStop(.45,"rgba(220,238,248,0.55)"),n.addColorStop(1,"rgba(200,224,238,0)")):(n.addColorStop(0,"rgba(36,38,44,0.88)"),n.addColorStop(.55,"rgba(56,60,68,0.44)"),n.addColorStop(1,"rgba(70,74,82,0)")),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new wt(e);return s.colorSpace=lt,s}function Z_(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(240,248,255,0.72)"),t.addColorStop(.28,"rgba(232,244,252,0.44)"),t.addColorStop(1,"rgba(220,238,248,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(64,4),e.lineTo(124,248),e.lineTo(90,254),e.lineTo(64,66),e.lineTo(38,254),e.lineTo(4,248),e.closePath(),e.fill();let n=new wt(i);return n.colorSpace=lt,n}function $_({length:i=166,beam:e=26,hullColor:t="#1a2938",lineName:n="FRONTIER MARITIME",seed:s=1,containerMats:r,sharedMats:o}){let a=Wd(s),l=new rt,c=[],h=[],f=[],m=[],p=[],d=[],M=i*.5,u=i*.62;c.push(St(e,6.4,u,0,-2,-4)),h.push(St(e,9.6,u,0,5.8,-4));let g=u*.5-4,y=M-g,S=7;for(let q=0;q<S;q++){let pe=(q+.5)/S,Be=y/S+.6,se=g+pe*y,Ie=e*Math.max(.11,1-Math.pow(pe,1.3)),$=e*Math.max(.18,1-Math.pow(pe,1.9)),j=Math.pow(pe,1.5)*3.6;c.push(St(Ie,6.2,Be,0,-2,se)),h.push(St($,9.6+j,Be,0,5.8+j*.5,se))}let v=new $t(3.4,12,8);v.scale(.82,.88,2.35),v.translate(0,-2.5,M+1.8),c.push(v);for(let q of[-1,1])p.push(St(1.1,2.4,1.8,q*(e*.34),9.6,g+y*.55,0,q*.28,0)),p.push(St(.5,1.8,1.2,q*(e*.35),8.2,g+y*.55));h.push(St(e*.72,3.2,.85,0,14,g+3.5,.22,0,0));let A=-u*.5-4,E=Math.abs(-M-A);for(let q=0;q<4;q++){let pe=(q+.5)/4,Be=A-pe*E,se=e*(1-pe*.26);c.push(St(se*.88,5.6,E/4+.7,0,-1.8,Be)),h.push(St(se,9.6,E/4+.7,0,5.8,Be))}f.push(St(e-.8,.7,u+E,0,10.6,-10)),f.push(St(e*.68,1.2,y*.76,0,12.2,g+y*.38));for(let q of[-1,1])h.push(St(.7,1.65,u,q*(e*.5-.35),11.4,-4)),m.push(St(.2,1.1,u,q*(e*.5-.2),12.6,-4));let _=-M*.42;m.push(St(e*.78,7.2,19.5,0,14.2,_)),m.push(St(e*.72,6.8,16.5,0,21.2,_-.6)),m.push(St(e*.68,4.4,13.5,0,26.8,_-1));for(let q of[14.8,18.2,21.8,25])p.push(St(e*.79,.72,.4,0,q,_+(q<19?9.75:7.65)));m.push(St(e+6.4,3.3,5.2,0,30.4,_+4.4)),p.push(St(e+6.55,1.55,5.4,0,30.75,_+4.5));for(let q of[-1,1]){let pe=new Rt(1.15,1.15,7.2,8);pe.rotateX(Math.PI/2),pe.scale(1,.85,1),pe.translate(q*(e*.44),17.8,_+1),d.push(pe),m.push(St(1.8,.35,.35,q*(e*.4),19.2,_-1.4)),m.push(St(1.8,.35,.35,q*(e*.4),19.2,_+3.4))}h.push(St(5.2,11.4,7.4,0,31.8,_-5.2)),p.push(St(3.8,2.4,5.8,0,38.2,_-5.2)),m.push(St(1.05,10.5,1.05,0,36.8,_+3.4)),m.push(St(8.2,.45,.55,0,39.2,_+3.4));let x=r.map(()=>[]),D=[];for(let q=_+18.5;q<g-4;q+=13.6)D.push(q);for(let q=_-17.5;q>-M+10;q-=13.6)D.push(q);let T=2.55,C=2.65,L=12.2,b=Math.max(5,Math.floor((e-3.2)/(T+.22)));for(let q of D){f.push(St(e-2.4,4.8,.65,0,13.2,q-6.8));for(let pe=0;pe<b;pe++){let Be=(pe-(b-1)*.5)*(T+.22),se=q>g-22?4:5,Ie=2+Math.floor(a()*(se-1));for(let $=0;$<Ie;$++){let j=11+($+.5)*(C+.06),R=Math.floor(a()*x.length);x[R].push(St(T,C,L,Be,j,q))}}}for(let q of[g-16,_+32])m.push(St(1.6,17.5,1.6,0,19.2,q)),m.push(St(.95,.95,20,0,27.6,q+9,-.32,0,0));let P=Y_(t,n),H=new We({map:P,roughness:.66,metalness:.36}),F=new ve(rs(c),o.hullRed),N=new ve(rs(h),H),Y=new ve(rs(f),o.deckSteel),O=new ve(rs(m),o.superWhite),Z=new ve(rs(p),o.darkSteel),V=new ve(rs(d),o.lifeboatOrange);[F,N,Y,O,Z,V].forEach(q=>{q.castShadow=!0,q.receiveShadow=!0,l.add(q)}),x.forEach((q,pe)=>{if(!q.length)return;let Be=new ve(rs(q),r[pe]);Be.castShadow=!0,Be.receiveShadow=!0,l.add(Be)});let ie=new ve(new ke(5.6,.45,.5),o.superWhite);ie.position.set(0,42.3,_+3.4),l.add(ie);let Q=new ve(new $t(.68,8,6),o.portRed);Q.position.set(-(e*.5+3),31,_+4.8),l.add(Q);let G=new ve(new $t(.68,8,6),o.stbdGreen);G.position.set(e*.5+3,31,_+4.8),l.add(G);let ee=new ve(new $t(.75,8,6),o.mastWhite);ee.position.set(0,43.2,_+3.4),l.add(ee);let le=new Ln(e*1.6,i*1.45);le.rotateX(-Math.PI/2),le.translate(0,.4,-i*.22);let me=new ve(le,o.wakeFoam);return l.add(me),{ship:l,radarScanner:ie,length:i,beam:e,hullMat:H,hullTex:P}}function Xd({halfMain:i=224,deckWidth:e=38}={}){let t=new rt;t.name="ProceduralCargoShips";let n=Z_(),s=ch("smoke"),r=ch("spark"),o=ch("splash"),a={hullRed:new We({color:"#7f231c",roughness:.78,metalness:.22}),deckSteel:new We({color:"#434c54",roughness:.85,metalness:.35}),superWhite:new We({color:"#e8ebef",roughness:.56,metalness:.14}),darkSteel:new We({color:"#151c24",roughness:.32,metalness:.76}),lifeboatOrange:new We({color:"#e85d1a",roughness:.42,metalness:.12}),crateWood:new We({color:"#9c7448",roughness:.88,metalness:.05}),portRed:new We({color:"#ff3b30",emissive:"#ff261b",emissiveIntensity:3.4}),stbdGreen:new We({color:"#34d399",emissive:"#10b981",emissiveIntensity:3.4}),mastWhite:new We({color:"#fff7e0",emissive:"#ffdf9e",emissiveIntensity:3.2}),wakeFoam:new Ls({map:n,transparent:!0,opacity:.55,depthWrite:!1})},c=["#c43427","#1e5d9e","#0d8594","#d9731e","#2b7a4b","#b88a28"].map(R=>q_(R)),h=c.map(R=>new We({map:R,roughness:.66,metalness:.36})),f=[{id:"vessel-alpha",line:"PACIFIC TITAN",zLane:-52,xStart:-460,dir:1,speed:12.5,length:170,beam:26.5,hull:"#19293b",seed:11},{id:"vessel-beta",line:"NORTHSTAR LINE",zLane:78,xStart:420,dir:-1,speed:11,length:158,beam:24.5,hull:"#26333d",seed:22},{id:"vessel-gamma",line:"ATLAS CARGO",zLane:-138,xStart:180,dir:1,speed:10.2,length:150,beam:23.5,hull:"#1b332c",seed:33}],m=[],p=[],d=[];for(let R of f){let W=$_({length:R.length,beam:R.beam,hullColor:R.hull,lineName:R.line,seed:R.seed,containerMats:h,sharedMats:a});p.push(W.hullMat),d.push(W.hullTex),t.add(W.ship),m.push({...R,mesh:W.ship,radarScanner:W.radarScanner,x:R.xStart,z:R.zLane,y:0,yaw:R.dir>0?Math.PI/2:-Math.PI/2,targetYaw:R.dir>0?Math.PI/2:-Math.PI/2,pitch:0,roll:0,state:"cruising",targetImpactZ:R.zLane,wedgeX:0,wedgeZ:0,wedgeRoll:0,slewDir:1,slewProgress:0,vx:0,vz:0})}let M=[],u=new ke(2.6,2.7,12),g=new ke(3.2,2.5,4.2);for(let R=0;R<14;R++){let W=R>=10,te=new ve(W?g:u,W?a.crateWood:h[R%h.length]);te.castShadow=!0,te.receiveShadow=!0,te.visible=!1,t.add(te),M.push({mesh:te,isCrate:W,halfW:W?1.6:1.3,halfH:W?1.25:1.35,halfL:W?2.1:6,radius:W?2.1:4.2,active:!1,inWater:!1,onBridge:!1,settled:!1,delay:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,pitch:0,yaw:0,roll:0,vpitch:0,vyaw:0,vroll:0,splashed:!1})}let y=95,S=new Float32Array(y*3),v=Array.from({length:y},(R,W)=>({phase:W/y%1,speed:.18+W%7*.035,rad:3.5+W%9*1.4,ang:W*1.7})),A=new dt;A.setAttribute("position",new gt(S,3));let E=new on({map:s,size:28,transparent:!0,opacity:0,depthWrite:!1}),_=new mn(A,E);_.frustumCulled=!1,t.add(_);let x=130,D=new Float32Array(x*3),T=Array.from({length:x},()=>({vx:0,vy:0,vz:0,life:0})),C=new dt;C.setAttribute("position",new gt(D,3));let L=new on({map:r,size:5.5,transparent:!0,opacity:0,depthWrite:!1,blending:es}),b=new mn(C,L);b.frustumCulled=!1,t.add(b);let P=90,H=new Float32Array(P*3),F=Array.from({length:P},()=>({vx:0,vy:0,vz:0,life:0})),N=new dt;N.setAttribute("position",new gt(H,3));let Y=new on({map:o,size:16,transparent:!0,opacity:0,depthWrite:!1}),O=new mn(N,Y);O.frustumCulled=!1,t.add(O);let Z=null,V=null,ie=!0,Q=24,G=null;function ee(R){Z=R}function le(R){G=R}function me(R){ie=!!R}function q(R,W,te){let ce=0;for(let we=0;we<P&&ce<26;we++){if(F[we].life>.05)continue;let Se=Math.random()*Math.PI*2,Ne=4+Math.random()*11;H[we*3]=R+(Math.random()-.5)*4,H[we*3+1]=W+1,H[we*3+2]=te+(Math.random()-.5)*4,F[we]={vx:Math.cos(Se)*Ne,vy:10+Math.random()*14,vz:Math.sin(Se)*Ne,life:.9+Math.random()*.7},ce++}N.attributes.position.needsUpdate=!0,Y.opacity=.85}function pe(R=null){if(!Z)return null;se();let W=m[0],te=(Z.params.mainSpan||i*2)*.5,ce=R!==null?Math.max(-(te-48),Math.min(te-48,R)):(Math.random()-.5)*(te*1.32),we=Math.random()<.5?-1:1;return W.dir=-we,W.targetImpactZ=ce,W.z=ce,W.x=we*(W.length*.5+148),W.yaw=W.dir>0?Math.PI/2:-Math.PI/2,W.targetYaw=W.yaw,W.slewDir=Math.random()<.5?1:-1,W.slewProgress=0,W.state="charging",W.speed=27.5,{shipId:W.id,targetZ:Math.round(ce),approachSide:we}}function Be(R,W,te){if(!Z)return;let ce=Z.params.deckWidth*.5,we=Z.getDeckY(W,"top"),Se=-te;M.forEach((Ne,He)=>{Ne.active=!0,Ne.inWater=!1,Ne.settled=!1,Ne.splashed=!1,Ne.onBridge=!0,Ne.delay=He*.095;let Je=6.5+He%4*2.85,X=(He-6.5)*3.8+R.slewDir*He*.9;Ne.x=te*(ce+3.5+He%3*1.8),Ne.y=we+Je,Ne.z=W+X*.65;let je=He===9||He===13?22+He%3*4:7.5+He%5*3.4;Ne.vx=Se*je,Ne.vy=2.5+He%4*2.4,Ne.vz=R.slewDir*(3.2+He%4*2.1)+(He%2===0?1:-1)*2.4,Ne.pitch=(He%3-1)*.25,Ne.yaw=He*.67%Math.PI,Ne.roll=Se*(.28+He%3*.16),Ne.vpitch=(He%2===0?1:-1)*(1.2+He%3*.7),Ne.vyaw=R.slewDir*(1.5+He%4*.55),Ne.vroll=Se*(2.2+He%3*.95),Ne.mesh.visible=!1});for(let Ne=0;Ne<x;Ne++){let He=Math.random()*Math.PI*2,Je=9+Math.random()*28;D[Ne*3]=te*ce,D[Ne*3+1]=we-1.5+Math.random()*5,D[Ne*3+2]=W+(Math.random()-.5)*16,T[Ne]={vx:Se*(6+Math.random()*19)+Math.cos(He)*Je*.4,vy:6+Math.random()*17,vz:Math.sin(He)*Je*.75+R.slewDir*8,life:.8+Math.random()*1.25}}C.attributes.position.needsUpdate=!0,L.opacity=1}function se(){V=null,E.opacity=0,L.opacity=0,Y.opacity=0,M.forEach(R=>{R.active=!1,R.settled=!1,R.inWater=!1,R.mesh.visible=!1}),m.forEach((R,W)=>{let te=f[W];R.state="cruising",R.dir=te.dir,R.speed=te.speed,R.x=te.xStart,R.z=te.zLane,R.yaw=te.dir>0?Math.PI/2:-Math.PI/2,R.targetYaw=R.yaw,R.wedgeRoll=0,R.slewProgress=0})}function Ie(){if(!V)return[];let R=(Z?.params.deckWidth||e)*.5,W=[];for(let te of M){if(!te.active||te.delay>0||te.inWater||!te.onBridge||Math.abs(te.x)>R+1)continue;let ce=te.halfW+Math.abs(Math.sin(te.yaw))*(te.halfL-te.halfW),we=te.halfW+Math.abs(Math.cos(te.yaw))*(te.halfL-te.halfW);W.push({deck:"top",x:te.x,z:te.z,minX:te.x-ce,maxX:te.x+ce,zStart:te.z-we,zEnd:te.z+we})}return W}function $(R,W,te,ce,we=null){if(!t.visible||!te)return{cameraShake:0,impactAlert:null};let Se=(Z?.params.deckWidth||e)*.5,Ne=(Z?.params.mainSpan||i*2)*.5;ie&&!V&&te.uniforms.uIntensity.value>.78&&te.uniforms.uWaterLevel.value>22&&(Q-=R,Q<=0&&(pe(),Q=50));for(let _e of m){if(_e.radarScanner&&(_e.radarScanner.rotation.y+=R*2.4),_e.state==="cruising")_e.x+=_e.dir*_e.speed*R,_e.x>820&&(_e.x=-820),_e.x<-820&&(_e.x=820),Math.abs(_e.z)>Ne-32&&(_e.z=Math.sign(_e.z)*(Ne-45));else if(_e.state==="charging"){_e.x+=_e.dir*_e.speed*R;let ne=_e.x+_e.dir*(_e.length*.5),he=-_e.dir,be=he*(Se+1.2);if(_e.dir>0?ne>=be:ne<=be){_e.state="wedged";let de=(.76+Math.random()*.24)*_e.slewDir*he;_e.targetYaw=_e.yaw+de,_e.wedgeX=be-_e.dir*(_e.length*.43),_e.wedgeZ=_e.z,_e.slewProgress=0,_e.wedgeRoll=he*.23;let oe=Z?Z.getDeckY(_e.z,"top"):54;V={ship:_e,z:_e.z,sideSign:he,xEdge:he*Se,deckY:oe,shake:1,smokeAlpha:.86,triggeredFailure:!1,elapsedSinceHit:0},Be(_e,_e.z,he),G&&G({z:_e.z,sideSign:he,shipId:_e.id})}}else if(_e.state==="wedged"){_e.slewProgress=Math.min(1,_e.slewProgress+R*.42);let ne=1-Math.pow(1-_e.slewProgress,3),he=_e.dir>0?Math.PI/2:-Math.PI/2;_e.yaw=he+(_e.targetYaw-he)*ne;let be=-_e.dir,k=Math.sin(_e.yaw),de=Math.cos(_e.yaw),oe=be*(Se-4.5);_e.x=oe-k*(_e.length*.44)+Math.sin(W*1.9)*.4,_e.z=_e.wedgeZ+_e.slewDir*ne*18-de*(_e.length*.14)*ne;let Pe=be*(.24-.08*ne)+Math.sin(W*1.35)*.035;_e.wedgeRoll+=(Pe-_e.wedgeRoll)*Math.min(1,R*3.5)}let je=Math.sin(_e.yaw),at=Math.cos(_e.yaw),Me=_e.length*.38,z=_e.beam*.45,ge=te.sampleWaveHeight(_e.x+je*Me,_e.z+at*Me),ye=te.sampleWaveHeight(_e.x-je*Me,_e.z-at*Me),U=te.sampleWaveHeight(_e.x-at*z,_e.z+je*z),w=te.sampleWaveHeight(_e.x+at*z,_e.z-je*z),J=(ge+ye+U+w)*.25,xe=_e.state==="cruising"&&Math.abs(_e.x)<Se+_e.length*.55?Math.min(J-1.2,(Z?.deckUndersideTowerY||44)-24):J-1.4,ue=Math.atan2(ye-ge,Me*2)*.85,Te=Math.atan2(w-U,z*2)*.92+_e.wedgeRoll,Ee=1-Math.exp(-R*4.5);_e.y+=(xe-_e.y)*Ee,_e.pitch+=(ue-_e.pitch)*Ee,_e.roll+=(Te-_e.roll)*Ee,_e.mesh.position.set(_e.x,_e.y,_e.z),_e.mesh.rotation.order="YXZ",_e.mesh.rotation.y=_e.yaw,_e.mesh.rotation.x=_e.pitch,_e.mesh.rotation.z=_e.roll}let He=0;if(V){V.elapsedSinceHit+=R,V.shake=Math.max(0,V.shake-R*.58),He=V.shake;for(let Me=0;Me<M.length;Me++){let z=M[Me];if(!z.active)continue;if(z.delay>0){z.delay-=R,z.delay<=0&&(z.mesh.visible=!0);continue}let ge=Z?Z.getDeckY(z.z,"top"):V.deckY,ye=we?we.sampleRoadAt(z.z,z.x,"top"):null,U=ye?.inGap||!1,w=ye?ye.y:ge,J=ye?ye.roll:0,xe=Math.abs(z.x)<=Se+.6&&!U;if(z.onBridge=xe&&!z.inWater&&z.y>=w-2,z.inWater){let Ee=te.sampleWaveHeight(z.x,z.z);z.vy+=((Ee-.35-z.y)*9.5-z.vy*2.8)*R,z.vx*=Math.exp(-R*1.4),z.vz*=Math.exp(-R*1.4),z.x+=z.vx*R,z.y+=z.vy*R,z.z+=z.vz*R,z.pitch+=(Math.sin(W*1.7+Me)*.14-z.pitch)*Math.min(1,R*3),z.roll+=(Math.cos(W*1.4+Me)*.18-z.roll)*Math.min(1,R*3),z.mesh.position.set(z.x,z.y,z.z),z.mesh.rotation.set(z.pitch,z.yaw,z.roll);continue}z.vy-=21.5*R,z.onBridge&&Math.abs(J)>.08&&(z.vx+=-Math.sin(J)*14.5*R,z.settled=!1),z.settled||(z.x+=z.vx*R,z.y+=z.vy*R,z.z+=z.vz*R,z.pitch+=z.vpitch*R,z.yaw+=z.vyaw*R,z.roll+=z.vroll*R);let ue=w+z.halfH;if(z.onBridge&&z.y<=ue){z.y=ue,Math.abs(z.vy)>2.4?(z.vy=-z.vy*.24,z.vx*=.62,z.vz*=.62,z.vpitch*=.35,z.vyaw*=.48,z.vroll*=.35,V.shake=Math.max(V.shake,.22)):(z.vy=0,z.vx*=Math.exp(-R*5.8),z.vz*=Math.exp(-R*5.8),z.vpitch*=Math.exp(-R*9),z.vyaw*=Math.exp(-R*7),z.vroll*=Math.exp(-R*9),z.pitch*=Math.exp(-R*9),z.roll*=Math.exp(-R*9),Math.hypot(z.vx,z.vz)<.18&&Math.abs(J)<.08&&(z.settled=!0));let Ee=Se-1.6;Math.abs(z.x)>Ee&&Math.abs(z.vx)<13&&(z.x=Math.sign(z.x)*Ee,z.vx*=-.25)}let Te=te.sampleWaveHeight(z.x,z.z);if(!z.onBridge&&z.y<=Te+.5&&(z.inWater=!0,z.y=Te,z.vy*=.2,z.splashed||(z.splashed=!0,q(z.x,Te,z.z))),z.onBridge)for(let Ee=Me+1;Ee<M.length;Ee++){let ne=M[Ee];if(!ne.active||ne.delay>0||!ne.onBridge||ne.inWater||Math.abs(z.y-ne.y)>2.4)continue;let he=ne.x-z.x,be=ne.z-z.z,k=Math.hypot(he,be),de=(z.radius+ne.radius)*.56;if(k>.001&&k<de){let oe=(de-k)*.5,Pe=he/k,Ae=be/k;z.x-=Pe*oe,z.z-=Ae*oe,ne.x+=Pe*oe,ne.z+=Ae*oe,z.vx-=Pe*1.4,z.vz-=Ae*1.4,ne.vx+=Pe*1.4,ne.vz+=Ae*1.4}}if(z.onBridge&&ce){let Ee=ce.transformPoint(z.x,z.y,z.z);z.mesh.position.set(Ee.x,Ee.y,Ee.z),z.mesh.rotation.order="YXZ",z.mesh.rotation.y=z.yaw,z.mesh.rotation.x=z.pitch+(ye?-Math.atan(ye.pitchSlope):0),z.mesh.rotation.z=Ee.sway.roll+J+z.roll}else z.mesh.position.set(z.x,z.y,z.z),z.mesh.rotation.set(z.pitch,z.yaw,z.roll)}let _e=ce?ce.transformPoint(V.xEdge,V.deckY,V.z):{x:V.xEdge,y:V.deckY,z:V.z},je=ce?10+ce.getState().intensity*36:16;E.opacity=V.smokeAlpha*.6;let at=A.attributes.position.array;for(let Me=0;Me<y;Me++){let z=v[Me],ge=(z.phase+W*z.speed)%1;at[Me*3]=_e.x+Math.cos(z.ang+W*.4)*z.rad*(.4+ge)+ge*je,at[Me*3+1]=_e.y-2+ge*48,at[Me*3+2]=_e.z+Math.sin(z.ang+W*.3)*z.rad*(.4+ge)}if(A.attributes.position.needsUpdate=!0,L.opacity>.01){let Me=0,z=C.attributes.position.array;for(let ge=0;ge<x;ge++){let ye=T[ge];ye.life>0&&(ye.life-=R,ye.vy-=18*R,z[ge*3]+=ye.vx*R,z[ge*3+1]+=ye.vy*R,z[ge*3+2]+=ye.vz*R,Me++)}C.attributes.position.needsUpdate=!0,L.opacity=Me>0?Math.min(1,Me/(x*.45)):0}if(Y.opacity>.01){let Me=0,z=N.attributes.position.array;for(let ge=0;ge<P;ge++){let ye=F[ge];ye.life>0&&(ye.life-=R,ye.vy-=22*R,z[ge*3]+=ye.vx*R,z[ge*3+1]+=ye.vy*R,z[ge*3+2]+=ye.vz*R,Me++)}N.attributes.position.needsUpdate=!0,Y.opacity=Me>0?Math.min(.85,Me/18):0}}let Je=m.find(_e=>_e.state==="charging"),X=V?{type:"wedged",z:Math.round(V.z),sideSign:V.sideSign}:Je?{type:"incoming",z:Math.round(Je.z),distM:Math.round(Math.abs(Je.x)-Je.length*.5)}:null;return{cameraShake:He,impactAlert:X}}function j(){t.traverse(R=>{R.geometry&&R.geometry.dispose()}),Object.values(a).forEach(R=>R.dispose()),p.forEach(R=>R.dispose()),d.forEach(R=>R.dispose()),h.forEach(R=>R.dispose()),c.forEach(R=>R.dispose()),n.dispose(),s.dispose(),r.dispose(),o.dispose(),E.dispose(),L.dispose(),Y.dispose()}return{root:t,ships:m,cargoItems:M,setBridge:ee,setOnSmashImpact:le,setAutoRogue:me,triggerShipSmash:pe,clearWreck:se,getActiveRoadBlockers:Ie,getActiveImpact:()=>V,update:$,dispose:j}}var Js={clear:{label:"Clear",rain:0,snow:0,mist:.06,fogColor:null},rain:{label:"Rain",rain:.58,snow:0,mist:.36,fogColor:7306376},storm:{label:"Downpour",rain:1,snow:0,mist:.68,fogColor:5134692},snow:{label:"Snow",rain:0,snow:.62,mist:.44,fogColor:12766422},blizzard:{label:"Blizzard",rain:0,snow:1,mist:.84,fogColor:13687522}};function J_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function K_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,28);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(236,244,252,0.75)"),t.addColorStop(1,"rgba(220,235,248,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function j_(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=[[128,68,66,.34],[76,72,52,.3],[180,70,50,.3],[108,56,44,.25],[152,58,42,.25]];for(let[s,r,o,a]of t){let l=e.createRadialGradient(s,r,o*.1,s,r,o);l.addColorStop(0,`rgba(232,238,244,${a})`),l.addColorStop(.55,`rgba(216,225,234,${a*.52})`),l.addColorStop(1,"rgba(205,216,226,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let n=new wt(i);return n.colorSpace=lt,n}function Yd(){let i=new rt;i.name="ProceduralWeatherFX";let e=J_(7731),t=3200,n=190,s=115,r=Array.from({length:t},()=>({x:(e()-.5)*n,y:(e()-.5)*s,z:(e()-.5)*n,speed:48+e()*26,len:1.8+e()*1.6})),o=new Float32Array(t*6),a=new dt;a.setAttribute("position",new gt(o,3));let l=new xi({color:new De("#c8dce8"),transparent:!0,opacity:0,depthWrite:!1}),c=new Tr(a,l);c.frustumCulled=!1,c.visible=!1,i.add(c);let h=3e3,f=200,m=115,p=Array.from({length:h},()=>({x:(e()-.5)*f,y:(e()-.5)*m,z:(e()-.5)*f,fallSpeed:3.4+e()*3.8,phase:e()*Math.PI*2,swirlFreq:.9+e()*1.4})),d=new Float32Array(h*3),M=new dt;M.setAttribute("position",new gt(d,3));let u=K_(),g=new on({map:u,color:new De("#f2f7fc"),size:1.15,transparent:!0,opacity:0,depthWrite:!1}),y=new mn(M,g);y.frustumCulled=!1,y.visible=!1,i.add(y);let S=j_(),v=new Pi({map:S,color:new De("#cbd5df"),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),A=56,E=[];for(let F=0;F<A;F++){let N=new Ji(v),O=(F/(A-1)*2-1)*510+(e()-.5)*28,Z=(e()-.5)*68,V=-4+e()*24,ie=46+e()*58;N.scale.set(ie*1.85,ie*.72,1),N.visible=!1,i.add(N),E.push({sprite:N,x:Z,z:O,hOff:V,driftSpeed:4.5+e()*7.5,phase:e()*Math.PI*2})}let _="clear",x={rain:0,snow:0,mist:.06},D={rain:0,snow:0,mist:.06},T=new De(12164484),C=!1;function L(F){_=F;let N=Js[F]||Js.clear;D.rain=N.rain,D.snow=N.snow,D.mist=N.mist,N.fogColor!==null?(T.setHex(N.fogColor),C=!0):C=!1}function b(F){D.mist=Math.max(0,Math.min(1,Number(F)||0))}function P(F,N,Y,O,Z=.4,V=12164484,ie=38e-5){let Q=1-Math.exp(-F*2.2);if(x.rain+=(D.rain-x.rain)*Q,x.snow+=(D.snow-x.snow)*Q,x.mist+=(D.mist-x.mist)*Q,x.rain>.015){c.visible=!0,l.opacity=Math.min(.62,x.rain*.58);let q=6+Z*34,pe=n*.5,Be=s*.5,se=a.attributes.position.array;for(let Ie=0;Ie<t;Ie++){let $=r[Ie];$.y-=$.speed*(.7+x.rain*.55)*F,$.x+=q*F;let j=$.x-Y.x,R=$.y-Y.y,W=$.z-Y.z;j>pe?$.x-=n:j<-pe&&($.x+=n),R<-Be?$.y+=s:R>Be&&($.y-=s),W>pe?$.z-=n:W<-pe&&($.z+=n);let te=$.len*(.7+x.rain*.55),ce=-(q/$.speed)*te,we=Ie*6;se[we]=$.x,se[we+1]=$.y,se[we+2]=$.z,se[we+3]=$.x+ce,se[we+4]=$.y+te,se[we+5]=$.z}a.attributes.position.needsUpdate=!0}else c.visible=!1;if(x.snow>.015){y.visible=!0,g.opacity=Math.min(.88,x.snow*.85),g.size=.85+x.snow*.7;let q=3+Z*26,pe=f*.5,Be=m*.5,se=M.attributes.position.array;for(let Ie=0;Ie<h;Ie++){let $=p[Ie];$.y-=$.fallSpeed*(.7+x.snow*.65)*F,$.x+=(q+Math.sin(N*$.swirlFreq+$.phase)*3.8)*F,$.z+=Math.cos(N*$.swirlFreq*.8+$.phase)*2.6*F,$.x-Y.x>pe?$.x-=f:$.x-Y.x<-pe&&($.x+=f),$.y-Y.y<-Be?$.y+=m:$.y-Y.y>Be&&($.y-=m),$.z-Y.z>pe?$.z-=f:$.z-Y.z<-pe&&($.z+=f),se[Ie*3]=$.x,se[Ie*3+1]=$.y,se[Ie*3+2]=$.z}M.attributes.position.needsUpdate=!0}else y.visible=!1;let G=Math.max(0,(x.mist-.14)/.86);if(G>.01){v.opacity=G*.42;let q=new De(V);C&&q.lerp(T,Math.min(.75,G*.85)),v.color.copy(q);let pe=.35+Z*2.2;for(let Be=0;Be<E.length;Be++){let se=E[Be];se.sprite.visible=!0,se.x+=se.driftSpeed*pe*F,se.x>65&&(se.x=-65);let Ie=O?O.getDeckY(se.z,"top"):54;se.sprite.position.set(se.x,Ie+se.hOff+Math.sin(N*.45+se.phase)*2.2,se.z)}}else for(let q=0;q<E.length;q++)E[q].sprite.visible=!1;O?.mats?.asphalt&&(O.mats.asphalt.roughness=Math.max(.32,.92-x.rain*.56+x.snow*.06),O.mats.asphalt.metalness=.05+x.rain*.22);let ee=Math.pow(x.mist,1.75)*.0044,le=ie+ee,me=new De(V);return C&&me.lerp(T,Math.min(.82,Math.max(x.rain,x.snow,G)*.85)),{effectiveFogDensity:le,effectiveFogColor:me,rain:x.rain,snow:x.snow,mist:x.mist,preset:_}}function H(){a.dispose(),l.dispose(),M.dispose(),g.dispose(),u.dispose(),v.dispose(),S.dispose()}return{root:i,setPreset:L,setMistLevel:b,getPreset:()=>_,update:P,dispose:H}}function Q_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255,252,220,1)"),t.addColorStop(.35,"rgba(255,168,52,0.92)"),t.addColorStop(1,"rgba(255,60,12,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}var lo=class{constructor(e,t,n,s,r,o=1){this.segCount=n,this.nodes=[],this.prev=[];let a=e.distanceTo(t);this.segLen=a/n,this.windPushDir=o;for(let c=0;c<=n;c++){let h=c/n,f=new B().lerpVectors(e,t,h);this.nodes.push(f.clone());let m=f.clone();c>n*.4&&(m.x-=o*(.45+h*1.15),m.y-=.2+h*.5,m.z-=(Math.random()-.5)*.9),this.prev.push(m)}let l=new Float32Array((n+1)*3);this.geo=new dt,this.geo.setAttribute("position",new gt(l,3)),this.line=new Us(this.geo,r),this.line.frustumCulled=!1,this.syncGeometry()}update(e,t,n=.5){let s=Math.min(.033,e),r=-24,o=this.windPushDir*(4.5+n*22),a=.985;for(let c=1;c<=this.segCount;c++){let h=this.nodes[c],f=this.prev[c],m=(h.x-f.x)*a,p=(h.y-f.y)*a,d=(h.z-f.z)*a;f.copy(h);let M=Math.sin(t*6.5+c*.9)*(1.8+n*7.5);h.x+=m+(o+M)*s*s,h.y+=p+r*s*s,h.z+=d+Math.cos(t*5.2+c)*3.5*s*s}let l=new B;for(let c=0;c<4;c++)for(let h=0;h<this.segCount;h++){let f=this.nodes[h],m=this.nodes[h+1];l.subVectors(m,f);let p=l.length();if(p<1e-4)continue;let d=(p-this.segLen)/p;h===0?m.addScaledVector(l,-d):(f.addScaledVector(l,d*.5),m.addScaledVector(l,-d*.5))}this.syncGeometry()}syncGeometry(){let e=this.geo.attributes.position.array;for(let t=0;t<=this.segCount;t++)e[t*3]=this.nodes[t].x,e[t*3+1]=this.nodes[t].y,e[t*3+2]=this.nodes[t].z;this.geo.attributes.position.needsUpdate=!0}dispose(){this.geo.dispose()}};function qd(){let i=new rt;i.name="BridgeFailureSystem";let e=new xi({color:"#cfd6de",linewidth:2}),t=new xi({color:"#c95335",linewidth:3}),n=Q_(),s=160,r=new Float32Array(s*3),o=Array.from({length:s},()=>({vx:0,vy:0,vz:0,life:0})),a=new dt;a.setAttribute("position",new gt(r,3));let l=new on({map:n,size:5.2,transparent:!0,opacity:0,depthWrite:!1,blending:es}),c=new mn(a,l);c.frustumCulled=!1,i.add(c);let h=null,f=[],m=[],p=[],d=[],M=new Set,u={mode:"intact",elapsed:0,autoRandomFail:!1,autoTimer:18,shipTriggersFailure:!0,snapOriginBay:-1,snapSide:1,snapZ:0,unzipRadius:0,unzipTimer:0,mainCableSnapped:!1,snappedBaySet:new Set,splitBayIdx:-1,splitZ:0,southAngle:0,northAngle:0,southVel:0,northVel:0,southTargetAngle:.44,northTargetAngle:.52,southRoll:0,northRoll:0,cameraShake:0,statusText:""},g=[],y=new Pt,S=new ot().makeScale(0,0,0);function v(F){if(C(),h=F,f=[],m=[],p=[],g=[],!!F){if(F.ropeInst)for(let N=0;N<F.ropeInst.count;N++){let Y=new ot;F.ropeInst.getMatrixAt(N,Y),f.push(Y)}if(F.poleInst)for(let N=0;N<F.poleInst.count;N++){let Y=new ot;F.poleInst.getMatrixAt(N,Y),m.push(Y)}if(F.bulbInst)for(let N=0;N<F.bulbInst.count;N++){let Y=new ot;F.bulbInst.getMatrixAt(N,Y),p.push(Y)}for(let N=0;N<F.deckBays.length;N++)g.push({dy:0,dz:0,roll:0,pitch:0,velY:0,velRoll:0})}}function A(F,N,Y,O=24){let Z=0;for(let V=0;V<s&&Z<O;V++){if(o[V].life>.05)continue;let ie=Math.random()*Math.PI*2,Q=6+Math.random()*18;r[V*3]=F+(Math.random()-.5)*2.5,r[V*3+1]=N+(Math.random()-.5)*2.5,r[V*3+2]=Y+(Math.random()-.5)*2.5,o[V]={vx:Math.cos(ie)*Q,vy:3+Math.random()*14,vz:Math.sin(ie)*Q,life:.55+Math.random()*.85},Z++}a.attributes.position.needsUpdate=!0,l.opacity=1}function E(F,N=0,Y=!0){if(!h?.ropeInst||!h?.suspenders)return!1;let O=!1,Z=!1;for(let V of h.suspenders)if(V.bayIndex===F&&!(N!==0&&V.side!==N)&&!M.has(V.instanceId)&&(M.add(V.instanceId),h.ropeInst.setMatrixAt(V.instanceId,S),O=!0,Y&&!Z&&d.length<36)){Z=!0;let ie=new B(V.x,V.topY,V.z),Q=new B(V.x,V.bottomY,V.z),G=new lo(ie,Q,7,.14,e,V.side);d.push(G),i.add(G.line),A(V.x,V.topY-.5,V.z,18)}return O&&(h.ropeInst.instanceMatrix.needsUpdate=!0),O}function _(F){if(!h?.mainCables||u.mainCableSnapped)return;u.mainCableSnapped=!0;let N=F<0?0:1,Y=h.mainCables[N];Y&&(Y.visible=!1);let O=h.params.mainSpan/2,Z=h.params.towerHeight+1.2,V=F*(h.params.deckWidth/2+1.15),ie=h.getMainCableY(u.snapZ),Q=new lo(new B(V,Z,-O),new B(V,ie,u.snapZ),16,.56,t,F),G=new lo(new B(V,Z,O),new B(V,ie,u.snapZ),16,.56,t,F);d.push(Q,G),i.add(Q.line,G.line),A(V,ie,u.snapZ,45),u.cameraShake=1}function x(F=null){if(!h)return-1;let N=h.deckBays.filter(O=>O.zone==="main");if(N.length<6)return-1;let Y=N.slice(3,N.length-3);if(F!==null&&Number.isFinite(F)){let O=Y[0],Z=1/0;for(let V of Y){let ie=Math.abs(V.z-F);ie<Z&&(Z=ie,O=V)}return O.index}return Y[Math.floor(Math.random()*Y.length)].index}function D({z:F=null,side:N=null}={}){if(!h)return null;u.mode!=="intact"&&C();let Y=x(F);if(Y<0)return null;u.mode="cable_snap",u.elapsed=0,u.snapOriginBay=Y,u.snapSide=N===-1||N===1?N:Math.random()<.5?-1:1,u.snapZ=h.deckBays[Y].z,u.unzipRadius=0,u.unzipTimer=1.15,u.mainCableSnapped=!1,u.snappedBaySet.clear(),u.cameraShake=.45,u.statusText=`CABLE FATIGUE DETECTED @ ${Math.round(u.snapZ)}m (${u.snapSide>0?"+X":"-X"} SIDE)`;let O=u.snapSide*(h.params.deckWidth/2+1.15);return A(O,h.getMainCableY(u.snapZ),u.snapZ,32),{mode:"cable_snap",bayIndex:Y,z:Math.round(u.snapZ),side:u.snapSide}}function T({z:F=null}={}){if(!h)return null;u.mode!=="intact"&&C();let N=x(F);if(N<0)return null;u.mode="split",u.elapsed=0,u.splitBayIdx=N,u.splitZ=h.deckBays[N].z,u.southAngle=0,u.northAngle=0,u.southVel=0,u.northVel=0,u.southTargetAngle=.38+Math.random()*.14,u.northTargetAngle=.42+Math.random()*.14,u.southRoll=0,u.northRoll=0,u.cameraShake=1,u.statusText=`CRITICAL STRUCTURAL SPLIT @ ${Math.round(u.splitZ)}m \u2014 BRIDGE SEPARATING!`;let Y=h.getDeckY(u.splitZ,"top");return A(0,Y-3,u.splitZ,55),E(N,0,!0),{mode:"split",bayIndex:N,z:Math.round(u.splitZ)}}function C(){for(u.mode="intact",u.elapsed=0,u.snapOriginBay=-1,u.splitBayIdx=-1,u.mainCableSnapped=!1,u.snappedBaySet.clear(),u.cameraShake=0,u.statusText="";d.length;){let F=d.pop();i.remove(F.line),F.dispose()}if(M.clear(),l.opacity=0,!!h){for(let F=0;F<h.deckBays.length;F++){let N=h.deckBays[F];N.group.position.set(0,N.baseY,N.z),N.group.rotation.set(-Math.atan(N.slope),0,0),g[F]&&(g[F].dy=0,g[F].dz=0,g[F].roll=0,g[F].pitch=0,g[F].velY=0,g[F].velRoll=0)}if(h.ropeInst&&f.length){for(let F=0;F<f.length;F++)h.ropeInst.setMatrixAt(F,f[F]);h.ropeInst.instanceMatrix.needsUpdate=!0}if(h.mainCables&&h.mainCables.forEach(F=>{F&&(F.visible=!0)}),h.poleInst&&m.length){for(let F=0;F<m.length;F++)h.poleInst.setMatrixAt(F,m[F]);h.poleInst.instanceMatrix.needsUpdate=!0}if(h.bulbInst&&p.length){for(let F=0;F<p.length;F++)h.bulbInst.setMatrixAt(F,p[F]);h.bulbInst.instanceMatrix.needsUpdate=!0}}}function L(){if(!h?.poleInst||!h?.bulbInst||!h?.lampBays)return;let F=0;h.lampBays.forEach((N,Y)=>{let O=g[N.index],Z=N.baseY+(O?O.dy:0),V=N.z+(O?O.dz:0),ie=-Math.atan(N.slope)+(O?O.pitch:0),Q=O?O.roll:0;y.position.set(0,Z+1,V),y.rotation.order="YXZ",y.rotation.set(ie,0,Q),y.scale.set(1,1,1),y.updateMatrix(),h.poleInst.setMatrixAt(Y,y.matrix);for(let G of[-1,1]){let ee=G*3.1,le=10.46,me=ee*Math.cos(Q)-le*Math.sin(Q),q=ee*Math.sin(Q)+le*Math.cos(Q);y.position.set(me,Z+q,V),y.rotation.set(ie,0,Q),y.updateMatrix(),h.bulbInst.setMatrixAt(F++,y.matrix)}}),h.poleInst.instanceMatrix.needsUpdate=!0,h.bulbInst.instanceMatrix.needsUpdate=!0}function b(F,N=0,Y="top"){if(!h)return{y:54,pitchSlope:0,roll:0,inGap:!1,collapsed:!1};let O=h.getDeckY(F,Y),Z=h.getDeckSlope(F);if(u.mode==="intact")return{y:O,pitchSlope:Z,roll:0,inGap:!1,collapsed:!1};let V=h.params.mainSpan/2;if(Math.abs(F)>V)return{y:O,pitchSlope:Z,roll:0,inGap:!1,collapsed:!1};if(u.mode==="cable_snap"){let ie=h.deckBays,Q=0,G=1/0;for(let me=0;me<ie.length;me++){let q=Math.abs(ie[me].z-F);q<G&&(G=q,Q=me)}let ee=g[Q]||{dy:0,roll:0,pitch:0},le=N*Math.sin(ee.roll);return{y:O+ee.dy+le,pitchSlope:Z-Math.tan(ee.pitch),roll:ee.roll,inGap:!1,collapsed:Math.abs(ee.roll)>.24}}if(u.mode==="split"){let ie=-V+(u.splitZ+V)*Math.cos(u.southAngle),Q=V-(V-u.splitZ)*Math.cos(u.northAngle);if(u.elapsed>.55&&F>ie-2&&F<Q+2)return{y:O-12,pitchSlope:0,roll:0,inGap:!0,collapsed:!0};if(F<=u.splitZ){let G=Math.max(0,F+V),ee=-G*Math.sin(u.southAngle),le=u.southRoll*(G/Math.max(1,u.splitZ+V));return{y:O+ee+N*Math.sin(le),pitchSlope:Z-Math.tan(u.southAngle),roll:le,inGap:!1,collapsed:u.southAngle>.14}}else{let G=Math.max(0,V-F),ee=-G*Math.sin(u.northAngle),le=u.northRoll*(G/Math.max(1,V-u.splitZ));return{y:O+ee+N*Math.sin(le),pitchSlope:Z+Math.tan(u.northAngle),roll:le,inGap:!1,collapsed:u.northAngle>.14}}}return{y:O,pitchSlope:Z,roll:0,inGap:!1,collapsed:!1}}function P(F,N,Y=.4){let O=Math.min(.05,F);u.cameraShake=Math.max(0,u.cameraShake-O*.72),u.autoRandomFail&&u.mode==="intact"&&h&&(u.autoTimer-=O,u.autoTimer<=0&&(u.autoTimer=28+Math.random()*24,Math.random()<.52?D():T()));for(let V=0;V<d.length;V++)d[V].update(O,N,Y);if(l.opacity>.01){let V=0,ie=a.attributes.position.array;for(let Q=0;Q<s;Q++){let G=o[Q];G.life>0&&(G.life-=O,G.vy-=20*O,ie[Q*3]+=G.vx*O,ie[Q*3+1]+=G.vy*O,ie[Q*3+2]+=G.vz*O,V++)}a.attributes.position.needsUpdate=!0,l.opacity=V>0?Math.min(1,V/32):0}if(!h||u.mode==="intact")return{mode:"intact",cameraShake:u.cameraShake,statusText:""};u.elapsed+=O;let Z=h.params.mainSpan/2;if(u.mode==="cable_snap"){if(u.unzipTimer-=O,u.unzipTimer<=0&&u.unzipRadius<=7){let G=u.unzipRadius,ee=G===0?[u.snapOriginBay]:[u.snapOriginBay-G,u.snapOriginBay+G];for(let le of ee){let me=h.deckBays[le];me&&me.zone==="main"&&(E(le,u.snapSide,!0),u.snappedBaySet.add(le))}u.unzipRadius++,u.unzipTimer=Math.max(.22,.44-u.unzipRadius*.032),u.cameraShake=Math.max(u.cameraShake,.42),u.statusText=`CABLES SNAPPING! (${u.snappedBaySet.size} SUSPENDERS FAILED \xB7 DECK TILTING)`,u.unzipRadius===5&&!u.mainCableSnapped&&(_(u.snapSide),u.statusText="MAIN SUSPENSION CABLE SNAPPED! \u2014 SEVERE DECK ROLL & SAG!")}let V=Math.min(1,u.snappedBaySet.size/11),ie=-10.8*V*(u.mainCableSnapped?1.32:1),Q=-u.snapSide*zt.degToRad(26.5)*V*(u.mainCableSnapped?1.2:1);for(let G=0;G<h.deckBays.length;G++){let ee=h.deckBays[G],le=g[G];if(ee.zone!=="main")continue;let me=Math.abs(G-u.snapOriginBay),q=Math.sin(Math.PI*Math.max(0,Math.min(1,(ee.z+Z)/(2*Z)))),pe=Math.exp(-(me*me)/Math.max(2.5,u.unzipRadius*u.unzipRadius*.72))*q,Be=ie*pe,se=Q*pe+Math.sin(N*2.1+G*.25)*.03*pe;le.velY+=((Be-le.dy)*14-le.velY*3.8)*O,le.dy+=le.velY*O,le.velRoll+=((se-le.roll)*12-le.velRoll*3.6)*O,le.roll+=le.velRoll*O;let Ie=g[Math.max(0,G-1)]?.dy||0,$=g[Math.min(h.deckBays.length-1,G+1)]?.dy||0;le.pitch=-Math.atan2($-Ie,h.params.bayLength*2),ee.group.position.set(0,ee.baseY+le.dy,ee.z),ee.group.rotation.order="YXZ",ee.group.rotation.set(-Math.atan(ee.slope)+le.pitch,0,le.roll)}L()}if(u.mode==="split"){let V=u.southTargetAngle-u.southAngle;if(u.southVel+=(V*3.4-u.southVel*2.1)*O,u.southAngle=Math.max(0,u.southAngle+u.southVel*O),u.elapsed>.22){let G=u.northTargetAngle-u.northAngle;u.northVel+=(G*3.8-u.northVel*2.2)*O,u.northAngle=Math.max(0,u.northAngle+u.northVel*O)}u.southRoll=zt.degToRad(6.5)*(u.southAngle/u.southTargetAngle),u.northRoll=-zt.degToRad(8)*(u.northAngle/u.northTargetAngle);let ie=h.getDeckY(-Z,"top"),Q=h.getDeckY(Z,"top");for(let G=0;G<h.deckBays.length;G++){let ee=h.deckBays[G],le=g[G];if(ee.zone==="main")if(G<=u.splitBayIdx){let me=ee.z- -Z,q=-Z+me*Math.cos(u.southAngle),pe=-me*Math.sin(u.southAngle),Be=me/Math.max(1,u.splitZ+Z);le.dy=pe,le.dz=q-ee.z,le.pitch=u.southAngle,le.roll=u.southRoll*Be,-pe>3.5&&E(G,0,G%2===0),ee.group.position.set(0,ee.baseY+le.dy,q),ee.group.rotation.order="YXZ",ee.group.rotation.set(-Math.atan(ee.slope)+le.pitch,0,le.roll)}else{let me=Z-ee.z,q=Z-me*Math.cos(u.northAngle),pe=-me*Math.sin(u.northAngle),Be=me/Math.max(1,Z-u.splitZ);le.dy=pe,le.dz=q-ee.z,le.pitch=-u.northAngle,le.roll=u.northRoll*Be,-pe>3.5&&E(G,0,G%2===0),ee.group.position.set(0,ee.baseY+le.dy,q),ee.group.rotation.order="YXZ",ee.group.rotation.set(-Math.atan(ee.slope)+le.pitch,0,le.roll)}}u.southAngle>.25&&(u.statusText=`BRIDGE SPLIT IN 2 @ ${Math.round(u.splitZ)}m \u2014 CHASM OPEN!`),L()}return{mode:u.mode,cameraShake:u.cameraShake,statusText:u.statusText}}function H(){C(),e.dispose(),t.dispose(),a.dispose(),l.dispose(),n.dispose()}return{root:i,setBridge:v,triggerCableSnap:D,triggerBridgeSplit:T,repairBridge:C,sampleRoadAt:b,setAutoRandomFail:F=>{u.autoRandomFail=!!F,F&&(u.autoTimer=10+Math.random()*14)},setShipTriggersFailure:F=>{u.shipTriggersFailure=!!F},getShipTriggersFailure:()=>u.shipTriggersFailure,getState:()=>({mode:u.mode,autoRandomFail:u.autoRandomFail,shipTriggersFailure:u.shipTriggersFailure,statusText:u.statusText,snappedSuspenders:M.size,mainCableSnapped:u.mainCableSnapped,splitZ:u.splitZ}),update:P,dispose:H}}var co={golden:{label:"Golden Hour Bay",elevation:9.5,azimuth:132,turbidity:6.5,rayleigh:2.6,mieCoefficient:.008,mieDirectionalG:.86,sunColor:16765601,sunIntensity:3.1,hemiSky:10405352,hemiGround:2831936,hemiIntensity:.9,skyTop:2973332,skyHorizon:13870978,cloudLit:16770244,cloudShadow:4936552,fogColor:12164484,fogDensity:36e-5,exposure:.96,lampGlow:2.2,tunnelGlow:3},midday:{label:"Midday Clear",elevation:44,azimuth:145,turbidity:2.2,rayleigh:1.35,mieCoefficient:.003,mieDirectionalG:.78,sunColor:16775403,sunIntensity:3.3,hemiSky:12771320,hemiGround:3885138,hemiIntensity:1.1,skyTop:2911928,skyHorizon:12244718,cloudLit:16777215,cloudShadow:6782102,fogColor:12571878,fogDensity:22e-5,exposure:1,lampGlow:.25,tunnelGlow:2.4},storm:{label:"Pacific Storm",elevation:18,azimuth:165,turbidity:14,rayleigh:.9,mieCoefficient:.025,mieDirectionalG:.65,sunColor:12110040,sunIntensity:1.45,hemiSky:8097182,hemiGround:2041904,hemiIntensity:1.05,skyTop:2437696,skyHorizon:7307148,cloudLit:10135734,cloudShadow:2304820,fogColor:7306890,fogDensity:78e-5,exposure:.88,lampGlow:3.2,tunnelGlow:3.8},twilight:{label:"Twilight Dusk",elevation:1.4,azimuth:118,turbidity:9,rayleigh:3.4,mieCoefficient:.012,mieDirectionalG:.9,sunColor:16747602,sunIntensity:1.5,hemiSky:3887994,hemiGround:1251620,hemiIntensity:.68,skyTop:1253435,skyHorizon:7554378,cloudLit:16751473,cloudShadow:2238008,fogColor:2897739,fogDensity:55e-5,exposure:.88,lampGlow:5.5,tunnelGlow:4.8}};function Zd(i,e,t,n,s){let c=new Ln(950,520,56,40);c.rotateX(-Math.PI/2);let h=c.attributes.position,f=new Float32Array(h.count*3),m=new De("#52514e"),p=new De("#6e665c"),d=new De("#3a4d34"),M=new De("#3b3a36"),u=new De;for(let S=0;S<h.count;S++){let v=h.getX(S),A=h.getZ(S),_=(i+A)*e-(t-160),x=Math.max(0,Math.min(1,_/150)),D=x*x*(3-2*x),T=Math.sin(v*.009+e*1.1)*34+Math.cos(A*.013-v*.005)*26+Math.sin(v*.028+A*.022)*11+Math.cos(v*.065-A*.05)*4.5,C=-18+D*(78+T+Math.min(95,Math.abs(v)*.22)),L=Math.abs(v);if(L<56&&_>-24){let b=Math.max(0,Math.min(1,(L-24)/32)),P=b*b*(3-2*b);C=(n-s-2.4)*(1-P)+C*P}if(h.setY(S,C),C<5)u.copy(M);else if(C<34)u.copy(m).lerp(p,Math.abs(Math.sin(C*.24)));else{let b=Math.max(0,Math.min(1,(C-30)/38));u.copy(p).lerp(d,b*.82)}f[S*3]=u.r,f[S*3+1]=u.g,f[S*3+2]=u.b}c.setAttribute("color",new gt(f,3)),c.computeVertexNormals();let g=new We({vertexColors:!0,roughness:.94,metalness:.02}),y=new ve(c,g);return y.position.set(0,0,i),y.receiveShadow=!0,y}function ey(){let i=document.getElementById("viewport"),e=new _l({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(i.clientWidth,i.clientHeight),e.toneMapping=Jr,e.toneMappingExposure=.96,e.shadowMap.enabled=!0,e.shadowMap.type=Ta,i.appendChild(e.domElement);let t=new Is;t.fog=new Mr(12164484,42e-5);let n=new sn(50,i.clientWidth/i.clientHeight,.6,6500);n.position.set(275,132,345);let s=new Sl(n,e.domElement);s.enableDamping=!0,s.dampingFactor=.06,s.maxPolarAngle=Math.PI*.495,s.minDistance=6,s.maxDistance=1600,s.target.set(0,68,0);let r=new Yr(16765601,3.1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=20,r.shadow.camera.far=1600;let o=460;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.bias=-45e-5,t.add(r);let a=new kr(10405352,2831936,.9);t.add(a);let l=new Wr(16766617,0,75,1.5);t.add(l);let c=new Zs;c.scale.setScalar(1e4),t.add(c);let h=new Ys(e),f=null,m=Hd({towerHalfSpan:224,shoreHalfLen:544});t.add(m.group);let p=Vd({halfMain:224});t.add(p.group);let d=kd();t.add(d.group);let M=Xd({halfMain:224,deckWidth:38});t.add(M.root);let u=Yd();t.add(u.root);let g=qd();t.add(g.root);let y=Gd(),S=-1,v=null;M.setOnSmashImpact(({z:$,sideSign:j})=>{g.getShipTriggersFailure()&&g.getState().mode==="intact"&&(S=1,v={z:$,sideSign:j})});let A={...lh},E={trafficCount:72,constructionCount:4,constructionSeed:2026,activeDeck:"top",driveMode:!1,worldMode:"ocean",surgeLevel:.88,oceanPreset:"choppy",oceanIntensity:cn.choppy.intensity,cloudPreset:"cumulus",cloudCoverage:Sn.cumulus.coverage,windPreset:"breeze",windIntensity:Gi.breeze.intensity,weatherFxPreset:"clear",mistLevel:Js.clear.mist},_="golden",x=null,D=null,T=null,C=[],L=null,b=new Set;function P($){E.windPreset=$;let j=Gi[$]||Gi.breeze;E.windIntensity=j.intensity,y.setPreset($);let R=document.getElementById("param-wind"),W=document.getElementById("param-wind-val");R&&(R.value=String(j.intensity)),W&&(W.textContent=`${j.speedKmh} km/h`),me()}function H($){E.weatherFxPreset=$;let j=Js[$]||Js.clear;E.mistLevel=j.mist,u.setPreset($);let R=document.getElementById("param-mist"),W=document.getElementById("param-mist-val");R&&(R.value=String(j.mist)),W&&(W.textContent=`${Math.round(j.mist*100)}%`),$==="blizzard"?(Y("tempest"),P("gale")):$==="storm"?(Y("overcast"),P("gale")):$==="snow"&&Y("overcast"),me()}function F($){E.worldMode=$==="dry"?"dry":"ocean";let j=E.worldMode==="dry";m.group.visible=!j,M.root.visible=!j,p.group.visible=j,j&&M.clearWreck();let R=document.getElementById("surge-field");R&&(R.style.opacity=j?"0.42":"1"),me()}function N($,{syncWind:j=!0}={}){E.oceanPreset=$;let R=cn[$]||cn.choppy;E.oceanIntensity=R.intensity,m.setPreset($);let W=document.getElementById("param-waves"),te=document.getElementById("param-waves-val");W&&(W.value=String(R.intensity)),te&&(te.textContent=`${Math.round(R.intensity*100)}%`),j&&P({calm:"calm",choppy:"breeze",violent:"gale",hurricane:"hurricane"}[$]||"breeze"),me()}function Y($){E.cloudPreset=$;let j=Sn[$]||Sn.cumulus;E.cloudCoverage=j.coverage,d.setPreset($);let R=document.getElementById("param-clouds"),W=document.getElementById("param-clouds-val");R&&(R.value=String(j.coverage)),W&&(W.textContent=`${Math.round(j.coverage*100)}%`),me()}function O($,{autoAtmosphere:j=!1}={}){_=$;let R=co[$]||co.golden,W=c.material.uniforms;W.turbidity.value=R.turbidity,W.rayleigh.value=R.rayleigh,W.mieCoefficient.value=R.mieCoefficient,W.mieDirectionalG.value=R.mieDirectionalG;let te=zt.degToRad(90-R.elevation),ce=zt.degToRad(R.azimuth),we=new B().setFromSphericalCoords(1,te,ce);W.sunPosition.value.copy(we),r.position.copy(we).multiplyScalar(680),r.color.setHex(R.sunColor),r.intensity=R.sunIntensity,a.color.setHex(R.hemiSky),a.groundColor.setHex(R.hemiGround),a.intensity=R.hemiIntensity,t.fog.color.setHex(R.fogColor),t.fog.density=R.fogDensity,e.toneMappingExposure=R.exposure,m.syncEnvironment({sunDir:we,sunColor:R.sunColor,skyTop:R.skyTop,skyHorizon:R.skyHorizon,fogColor:R.fogColor,fogDensity:R.fogDensity}),d.syncEnvironment({sunDir:we,sunColor:R.sunColor,cloudLit:R.cloudLit,cloudShadow:R.cloudShadow,fogColor:R.fogColor}),j&&($==="storm"?(N("violent",{syncWind:!1}),Y("overcast"),P("gale"),H("storm")):$==="midday"?(N("calm",{syncWind:!1}),Y("clear"),P("calm"),H("clear")):$==="golden"?(N("choppy",{syncWind:!1}),Y("cumulus"),P("breeze"),H("clear")):$==="twilight"&&(N("choppy",{syncWind:!1}),Y("cumulus"),P("breeze"),H("rain"))),x?.mats?.lampGlow&&(x.mats.lampGlow.emissiveIntensity=R.lampGlow),x?.mats?.tunnelLight&&(x.mats.tunnelLight.emissiveIntensity=R.tunnelGlow),f&&f.dispose();let Se=new Is,Ne=new Zs;Ne.scale.setScalar(1e3),Object.keys(W).forEach(He=>{Ne.material.uniforms[He].value=W[He].value.clone?W[He].value.clone():W[He].value}),Ne.material.uniforms.showSunDisc&&(Ne.material.uniforms.showSunDisc.value=!1),Se.add(Ne),f=h.fromScene(Se,.04),t.environment=f.texture,Ne.geometry.dispose(),Ne.material.dispose(),me()}function Z(){x&&(D&&(t.remove(D.root),D.dispose()),T&&(t.remove(T.root),T.dispose()),D=Bd(x,{count:E.constructionCount,seed:E.constructionSeed}),D.attachWindSway(y),t.add(D.root),T=zd(x,D.zones,{vehicleCount:E.trafficCount,seed:E.constructionSeed+77}),T.player.active=E.driveMode,T.setPlayerDeck(E.activeDeck),t.add(T.root),le())}function V(){x&&(t.remove(x.root),x.dispose()),C.forEach(we=>{t.remove(we),we.geometry.dispose(),we.material.dispose()}),C=[],x=Nd(A),x.attachWindSway(y),t.add(x.root);let $=x.totalLength/2,j=x.params.mainSpan/2;y.setBridgeBounds({halfMain:j,suspHalfLen:x.suspHalfLen,totalHalfLen:$,deckClearance:x.params.deckClearance,deckCamber:x.params.deckCamber}),m.setBridgeBounds(j,$,x.deckUndersideTowerY,x.deckUndersideMidY,x.params.deckWidth),m.setSurgeLevel(E.surgeLevel),M.setBridge(x),g.setBridge(x);let R=x.getDeckY($,"top"),W=Zd($+115,1,$,R,x.effectiveTrussD),te=Zd(-($+115),-1,$,R,x.effectiveTrussD);C=[W,te],C.forEach(we=>t.add(we)),!A.doubleDeck&&E.activeDeck==="bottom"&&(E.activeDeck="top");let ce=co[_];x.mats.lampGlow&&(x.mats.lampGlow.emissiveIntensity=ce.lampGlow),x.mats.tunnelLight&&(x.mats.tunnelLight.emissiveIntensity=ce.tunnelGlow),Z(),me()}function ie(){let $=(x?.params.mainSpan||448)/2,j=x?.getDeckY(0,"top")||58,R=x?.getDeckY(0,"bottom")||49,W=x?.params.towerHeight||174,te=-$-75,ce=x?.deckRamps?.find(X=>X.kind==="center"),we=ce?ce.zEntryStart-16:-170,Se=x?.getDeckY(we,"top")||j,Ne=x?.deckRamps?.find(X=>X.kind==="side"&&X.sideSign===1),He=Ne?(Ne.zEntryStart+Ne.zSlopeEnd)*.5:-330,Je=Ne?Ne.getY(He):j-4;return{hero:{pos:[265,132,330],target:[0,68,0]},topDeck:{pos:[8,(x?.getDeckY(te,"top")||54)+2.7,te],target:[6,j+3,$*.45]},bottomDeck:{pos:[8,(x?.getDeckY(te,"bottom")||45)+2.6,te],target:[6,R+2.8,$*.45]},centerSplit:{pos:[.5,Se+13.5,we-32],target:[0,Se-2.5,we+52]},ramp:{pos:[(x?.params.deckWidth||38)*.5+34,Je+14,He-54],target:[(x?.params.deckWidth||38)*.5+3,Je+2,He+12]},truss:{pos:[44,j-19,$*.35],target:[0,j-5,-$*.15]},waterline:E.worldMode==="dry"?{pos:[115,22,42],target:[32,4,-22]}:{pos:[92,Math.max(24,(x?.deckUndersideTowerY||42)-4),$*.38],target:[0,(x?.deckUndersideMidY||48)-5,-18]},saddle:{pos:[44,W+10,-$+38],target:[16,W-22,20]}}}function Q($){E.driveMode=$,T&&(T.player.active=$,$&&(T.setPlayerDeck(E.activeDeck),L=null)),s.enabled=!$,document.getElementById("drive-banner")?.classList.toggle("visible",$),me()}function G($){A.doubleDeck||($="top"),E.activeDeck=$,T&&T.setPlayerDeck($),E.driveMode||ee($==="bottom"?"bottomDeck":"topDeck"),me()}function ee($){$==="bottomDeck"&&!A.doubleDeck&&($="topDeck"),E.driveMode&&Q(!1);let j=ie()[$];j&&($==="topDeck"&&(E.activeDeck="top"),$==="bottomDeck"&&(E.activeDeck="bottom"),L={pos:new B(...j.pos),target:new B(...j.target)},document.querySelectorAll("[data-cam]").forEach(R=>R.classList.toggle("active",R.dataset.cam===$)),me())}function le(){let $=x?.stats;if(!$)return;let j=document.getElementById("bridge-stats");j&&(j.innerHTML=`
        <span><b>${$.decks===2?"Double Deck":"Single Deck"}</b> (${$.decks*6} Lanes)</span>
        <span><b>${$.centerRampCount||0}</b> Center + <b>${$.sideRampCount||0}</b> Side Ramps</span>
        <span><b>${$.crossoverCount||0}</b> Split Crossovers</span>
        <span><b>${T?.vehicles.length||0}</b> Vehicles</span>
        <span><b>${D?.zones.length||0}</b> Roadwork</span>
      `)}function me(){document.querySelectorAll("[data-env]").forEach(Se=>Se.classList.toggle("active",Se.dataset.env===_)),document.querySelectorAll("[data-paint]").forEach(Se=>Se.classList.toggle("active",Se.dataset.paint===A.paintColor)),document.querySelectorAll("[data-ocean]").forEach(Se=>Se.classList.toggle("active",Se.dataset.ocean===E.oceanPreset)),document.querySelectorAll("[data-cloud]").forEach(Se=>Se.classList.toggle("active",Se.dataset.cloud===E.cloudPreset)),document.querySelectorAll("[data-wind]").forEach(Se=>Se.classList.toggle("active",Se.dataset.wind===E.windPreset)),document.querySelectorAll("[data-world]").forEach(Se=>Se.classList.toggle("active",Se.dataset.world===E.worldMode)),document.querySelectorAll("[data-wx]").forEach(Se=>Se.classList.toggle("active",Se.dataset.wx===E.weatherFxPreset));let $=document.querySelector('[data-cam="waterline"]');$&&($.textContent=E.worldMode==="dry"?"Dry Seabed Bones":"Under-Deck Waves");let j=document.getElementById("btn-double-deck");j&&(j.textContent=A.doubleDeck?"Double Deck: ON":"Double Deck: OFF",j.classList.toggle("active",A.doubleDeck));let R=document.querySelector('[data-cam="bottomDeck"]');R&&(R.disabled=!A.doubleDeck);let W=document.querySelector('[data-cam="centerSplit"]');W&&(W.disabled=!A.doubleDeck);let te=document.querySelector('[data-cam="ramp"]');te&&(te.disabled=!A.doubleDeck);let ce=document.getElementById("btn-switch-deck");ce&&(ce.disabled=!A.doubleDeck,ce.textContent=E.activeDeck==="top"?"Deck: TOP (Switch \u2193)":"Deck: BOTTOM (Switch \u2191)",ce.classList.toggle("active",E.activeDeck==="bottom"));let we=document.getElementById("btn-drive-mode");we&&(we.textContent=E.driveMode?"Exit Drive Mode":"Drive & Weave",we.classList.toggle("active",E.driveMode))}function q(){document.querySelectorAll("[data-env]").forEach(R=>{R.addEventListener("click",()=>O(R.dataset.env,{autoAtmosphere:!0}))}),document.querySelectorAll("[data-world]").forEach(R=>{R.addEventListener("click",()=>F(R.dataset.world))}),document.querySelectorAll("[data-wind]").forEach(R=>{R.addEventListener("click",()=>P(R.dataset.wind))}),document.getElementById("param-wind")?.addEventListener("input",R=>{let W=Number(R.target.value);E.windPreset="custom",E.windIntensity=W,y.setIntensity(W);let te=document.getElementById("param-wind-val");te&&(te.textContent=`${Math.round(10+W*158)} km/h`),me()}),document.getElementById("param-surge")?.addEventListener("input",R=>{let W=Number(R.target.value);E.surgeLevel=W,m.setSurgeLevel(W);let te=document.getElementById("param-surge-val");te&&(te.textContent=W>=.85?`${Math.round(W*100)}% (Under-Deck!)`:`${Math.round(W*100)}%`)}),document.querySelectorAll("[data-wx]").forEach(R=>{R.addEventListener("click",()=>H(R.dataset.wx))}),document.getElementById("param-mist")?.addEventListener("input",R=>{let W=Number(R.target.value);E.mistLevel=W,u.setMistLevel(W);let te=document.getElementById("param-mist-val");te&&(te.textContent=`${Math.round(W*100)}%`)}),document.getElementById("btn-ship-smash")?.addEventListener("click",()=>{if(E.worldMode!=="ocean"&&F("ocean"),E.surgeLevel<.78){E.surgeLevel=.88,m.setSurgeLevel(.88);let W=document.getElementById("param-surge"),te=document.getElementById("param-surge-val");W&&(W.value="0.88"),te&&(te.textContent="88% (Under-Deck!)")}let R=M.triggerShipSmash();R&&!E.driveMode&&(L={pos:new B(R.approachSide*135,92,R.targetZ+118),target:new B(R.approachSide*25,52,R.targetZ)})}),document.getElementById("btn-clear-ship")?.addEventListener("click",()=>{M.clearWreck(),S=-1}),document.getElementById("btn-snap-cables")?.addEventListener("click",()=>{let R=g.triggerCableSnap();R&&!E.driveMode&&(L={pos:new B(R.side*96,108,R.z+115),target:new B(0,56,R.z)})}),document.getElementById("btn-split-bridge")?.addEventListener("click",()=>{let R=g.triggerBridgeSplit();R&&!E.driveMode&&(L={pos:new B(165,118,R.z+135),target:new B(0,40,R.z)})}),document.getElementById("btn-repair-bridge")?.addEventListener("click",()=>{g.repairBridge(),S=-1}),document.getElementById("btn-auto-fail")?.addEventListener("click",R=>{let W=!g.getState().autoRandomFail;g.setAutoRandomFail(W),R.currentTarget.textContent=W?"Auto Random Fail: ON":"Auto Random Fail: OFF",R.currentTarget.classList.toggle("active",W)}),document.getElementById("btn-ship-causes-fail")?.addEventListener("click",R=>{let W=!g.getShipTriggersFailure();g.setShipTriggersFailure(W),R.currentTarget.textContent=W?"Ship Causes Snap: ON":"Ship Causes Snap: OFF",R.currentTarget.classList.toggle("active",W)}),document.querySelectorAll("[data-ocean]").forEach(R=>{R.addEventListener("click",()=>N(R.dataset.ocean,{syncWind:!0}))}),document.querySelectorAll("[data-cloud]").forEach(R=>{R.addEventListener("click",()=>Y(R.dataset.cloud))}),document.getElementById("param-waves")?.addEventListener("input",R=>{let W=Number(R.target.value);E.oceanPreset="custom",E.oceanIntensity=W,m.setIntensity(W);let te=document.getElementById("param-waves-val");te&&(te.textContent=`${Math.round(W*100)}%`),me()}),document.getElementById("param-clouds")?.addEventListener("input",R=>{let W=Number(R.target.value);E.cloudPreset="custom",E.cloudCoverage=W,d.setCoverage(W);let te=document.getElementById("param-clouds-val");te&&(te.textContent=`${Math.round(W*100)}%`),me()}),document.querySelectorAll("[data-cam]").forEach(R=>{R.addEventListener("click",()=>ee(R.dataset.cam))}),document.querySelectorAll("[data-paint]").forEach(R=>{R.addEventListener("click",()=>{A.paintColor=R.dataset.paint,me(),V()})}),document.getElementById("btn-double-deck")?.addEventListener("click",()=>{A.doubleDeck=!A.doubleDeck,V()}),document.getElementById("btn-switch-deck")?.addEventListener("click",()=>{G(E.activeDeck==="top"?"bottom":"top")}),document.getElementById("btn-drive-mode")?.addEventListener("click",()=>{Q(!E.driveMode)}),document.getElementById("btn-randomize-roadwork")?.addEventListener("click",()=>{E.constructionSeed=Math.floor(Math.random()*999999),Z()});let $=(R,W,te)=>{let ce=document.getElementById(R),we=document.getElementById(R+"-val");ce&&(ce.addEventListener("input",()=>{A[W]=Number(ce.value),we&&(we.textContent=te(A[W]))}),ce.addEventListener("change",()=>V()))};$("param-span","mainSpan",R=>`${R}m`),$("param-tower","towerHeight",R=>`${R}m`),$("param-width","deckWidth",R=>`${R}m`),$("param-weather","weathering",R=>`${Math.round(R*100)}%`);let j=(R,W,te)=>{let ce=document.getElementById(R),we=document.getElementById(R+"-val");ce&&(ce.addEventListener("input",()=>{E[W]=Number(ce.value),we&&(we.textContent=te(E[W]))}),ce.addEventListener("change",()=>Z()))};j("param-traffic","trafficCount",R=>`${R} cars`),j("param-roadwork","constructionCount",R=>`${R} zones`),document.getElementById("btn-toggle-panel")?.addEventListener("click",()=>{document.getElementById("param-panel")?.classList.toggle("collapsed")}),window.addEventListener("keydown",R=>{let W=R.key.toLowerCase();b.add(W),W==="q"&&A.doubleDeck?G(E.activeDeck==="top"?"bottom":"top"):W==="f"&&Q(!E.driveMode)}),window.addEventListener("keyup",R=>b.delete(R.key.toLowerCase()))}s.addEventListener("start",()=>{L=null}),window.addEventListener("resize",()=>{let $=i.clientWidth,j=i.clientHeight;n.aspect=$/j,n.updateProjectionMatrix(),e.setSize($,j)}),V(),O("golden"),q();let pe=new qr,Be=new B,se=new B;function Ie(){requestAnimationFrame(Ie);let $=Math.min(.05,pe.getDelta()),j=pe.elapsedTime;y.update($);let R=y.getState();if(S>0&&(S-=$,S<=0&&v)){let{z:Je,sideSign:X}=v;v=null,Math.random()<.68?g.triggerCableSnap({z:Je,side:X}):g.triggerBridgeSplit({z:Je})}let W=g.update($,j,R.intensity),te=d.update($,n.position),ce={cameraShake:0,impactAlert:null};E.worldMode==="ocean"?(m.update($,j,te),ce=M.update($,j,m,y,g)):p.update($,j,R.intensity);let we=co[_]||co.golden,Se=u.update($,j,n.position,x,R.intensity,we.fogColor,we.fogDensity);t.fog.density=Se.effectiveFogDensity,t.fog.color.copy(Se.effectiveFogColor),m.uniforms.uFogDensity.value=Se.effectiveFogDensity,m.uniforms.uFogColor.value.copy(Se.effectiveFogColor),r.intensity=we.sunIntensity+te*2.2;let Ne=document.getElementById("wind-telemetry");if(Ne&&(W.mode!=="intact"&&W.statusText?Ne.innerHTML=`<span style="color:#fda4af;font-weight:700;">\u26A0 ${W.statusText}</span>`:ce.impactAlert?.type==="wedged"?Ne.innerHTML=`<span style="color:#fda4af;font-weight:700;">\u26A0 SHIP IMPACT @ ${ce.impactAlert.z}m \xB7 CARGO SPILLED ON TOP DECK!</span>`:ce.impactAlert?.type==="incoming"?Ne.innerHTML=`<span style="color:#fcd34d;font-weight:700;">\u26A0 ROGUE CARGO SHIP INCOMING (${Math.max(0,ce.impactAlert.distM)}m)</span>`:Ne.innerHTML=`Wind <b>${R.windKmh} km/h</b> \xB7 Sway <b>${R.midSpanLatM>=0?"+":""}${R.midSpanLatM}m</b> \xB7 Bank <b>${R.midSpanRollDeg>=0?"+":""}${R.midSpanRollDeg}\xB0</b>`),x?.mats?.beaconRed&&(x.mats.beaconRed.emissiveIntensity=2.4+2.8*(.5+.5*Math.sin(j*2.8))),D&&D.update(j),T){if(E.driveMode){let X=b.has("a")||b.has("arrowleft")?-1:0,_e=b.has("d")||b.has("arrowright")?1:0,je=b.has("w")||b.has("arrowup")?1:0,at=b.has("s")||b.has("arrowdown")?-1:0;T.player.steerInput=X+_e,T.player.throttleInput=je+at}let Je=E.worldMode==="ocean"?M.getActiveRoadBlockers():[];if(T.update($,y,Je,g),E.driveMode&&x){let X=T.player,_e=X.worldPos,je=y.transformPoint(X.x,(Number.isFinite(X.y)?X.y:x.getDeckY(X.z,X.deck))+1.55,X.z+24);Be.set(_e.x-X.vx*.08,_e.y+3.45,_e.z-10.4),se.set(je.x,je.y,je.z);let at=1-Math.exp(-$*9.5);n.position.lerp(Be,at),n.lookAt(se),E.activeDeck!==X.deck&&(E.activeDeck=X.deck,me());let Me=document.getElementById("drive-speed");if(Me){let ge=X.activeRamp?X.activeRamp.toDeck==="top"?"\u25B2 CLIMBING TO TOP DECK":"\u25BC UNDERGROUND TO BOTTOM DECK":`${X.deck==="bottom"?"BOTTOM DECK":"TOP DECK"}${X.oncoming?" \xB7 ONCOMING!":""}`;Me.textContent=`${Math.round(X.speed*3.6)} km/h \xB7 ${ge}`}let z=document.getElementById("ramp-prompt");if(z)if(X.activeRamp)z.style.display="inline-flex",z.textContent=X.activeRamp.toDeck==="top"?`\u25B2 ${X.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 UPPER DECK`:`\u25BC ${X.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 LOWER DECK`;else if(X.inCrossover)z.style.display="inline-flex",z.textContent="\u21C4 SPLIT MEDIAN OPEN \u2014 Cross into Oncoming Lane!";else if(X.nearbyRamp){z.style.display="inline-flex";let ge=X.nearbyRamp.ramp,ye=ge.toDeck==="top"?"UPPER \u25B2":"LOWER \u25BC",U=ge.kind==="center"?"INNER LANE (Center Slot)":"OUTER EDGE (Side Ramp)";z.textContent=`RAMP IN ${X.nearbyRamp.dist}m \xB7 ${U} \u2192 ${ye}`}else z.style.display="none"}}if(x&&A.doubleDeck){let Je=x.getDeckY(n.position.z,"top"),X=x.getDeckY(n.position.z,"bottom"),_e=Math.abs(n.position.x)<A.deckWidth*.65&&n.position.y<Je-1.2&&n.position.y>X-2;l.intensity=_e?42:0,l.position.set(n.position.x,X+5.6,n.position.z+10)}else l.intensity=0;if(!E.driveMode){if(L){let Je=1-Math.exp(-$*4.5);n.position.lerp(L.pos,Je),s.target.lerp(L.target,Je),n.position.distanceTo(L.pos)<.5&&s.target.distanceTo(L.target)<.5&&(L=null)}s.update()}let He=Math.max(ce.cameraShake||0,W.cameraShake||0);if(He>.01){let Je=He*1.95;n.position.x+=(Math.random()-.5)*Je,n.position.y+=(Math.random()-.5)*Je}e.render(t,n)}Ie()}ey();export{ey as bootBridgeViewer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
