var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kh=0,fc=1,jh=2;var qr=1,wa=2,zs=3,Oi=0,Ot=1,On=2,ji=0,zi=1,Zr=2,pc=3,mc=4,Qh=5;var Qi=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,gc=204,xc=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Vo=0,Wo=1,Xo=2,Ss=3,Yo=4,qo=5,Zo=6,$o=7,_c=0,xu=1,_u=2,si=0,yc=1,vc=2,Mc=3,$r=4,Sc=5,Ec=6,bc=7;var wc=300,es=301,Hs=302,Ta=303,Aa=304,pn=1e3,ei=1001,Jo=1002,Yt=1003,yu=1004;var Jr=1005;var un=1006,Ra=1007;var yi=1008;var mn=1009,Tc=1010,Ac=1011,ks=1012,Ca=1013,Yn=1014,zn=1015,qn=1016,Pa=1017,Ia=1018,ts=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,Zn=1023,gi=1026,vi=1027,Da=1028,La=1029,Hi=1030,Na=1031;var Ua=1033,Kr=33776,jr=33777,Qr=33778,eo=33779,Fa=35840,Ba=35841,Oa=35842,za=35843,Ha=36196,ka=37492,Ga=37496,Va=37488,Wa=37489,to=37490,Xa=37491,Ya=37808,qa=37809,Za=37810,$a=37811,Ja=37812,Ka=37813,ja=37814,Qa=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,no=36285,ul=36286;var dr=2300,Ko=2301,ko=2302,tc=2303,nc=2400,ic=2401,sc=2402;var vu=3200;var dl=0,Mu=1,$n="",at="srgb",fr="srgb-linear",pr="linear",vt="srgb";var Go=7680;var Su=519,Eu=512,bu=513,wu=514,Dc=515,Tu=516,Au=517,Lc=518,Nc=519,Uc=35044;var Fc="300 es",Un=2e3,Es=2001;function Yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=mr("canvas");return i.style.display="block",i}var hh={},bs=null;function gr(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function Cu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Cu(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Cu(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ar(...i){let e=i.join(" ");e in hh||(hh[e]=!0,Ze(...i))}function Pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Iu={[Vo]:Vo,[Xo]:Zo,[Yo]:Yo,[Ss]:qo,[Wo]:Wo,[Zo]:Xo,[$o]:$o,[qo]:Ss},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,lr=Math.PI/180,ws=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Zd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $d(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function Jd(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function Kd(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ef(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tf(i,e){return i+Math.random()*(e-i)}function nf(i){return i*(.5-Math.random())}function sf(i){i!==void 0&&(uh=i);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rf(i){return i*lr}function of(i){return i*ws}function af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*f,a*h,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hc(i,e){if(e.constructor===Float32Array)return i;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rn={DEG2RAD:lr,RAD2DEG:ws,generateUUID:Mi,clamp:st,euclideanModulo:Bc,mapLinear:Zd,inverseLerp:$d,lerp:cr,damp:Jd,pingpong:Kd,smoothstep:jd,smootherstep:Qd,randInt:ef,randFloat:tf,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:lf,floorPowerOfTwo:Oc,setQuaternionFromProperEuler:cf,normalize:Hc,denormalize:zc},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],d=r[o+2],S=r[o+3];if(u!==S||l!==p||c!==f||h!==d){let m=l*p+c*f+h*d+u*S;m<0&&(p=-p,f=-f,d=-d,S=-S,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+S*a}else{l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+S*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*f-c*p,e[t+1]=l*d+h*p+c*u-a*f,e[t+2]=c*d+h*f+a*p-l*u,e[t+3]=h*d-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new L,dh=new qt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],S=s[0],m=s[3],g=s[6],y=s[1],v=s[4],M=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*S+a*y+l*w,r[3]=o*m+a*v+l*T,r[6]=o*g+a*M+l*x,r[1]=c*S+h*y+u*w,r[4]=c*m+h*v+u*T,r[7]=c*g+h*M+u*x,r[2]=p*S+f*y+d*w,r[5]=p*m+f*v+d*T,r[8]=p*g+f*M+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=t*u+n*p+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Qe,fh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hf(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:at}}}),i}var ft=hf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=mr("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uf=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var df=0,Ll=new L,dn=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=un,o=yi,a=Zn,l=mn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Mi(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wc;dn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],S=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-S)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+S)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,w=(g+1)/2,T=(h+p)/4,x=(u+S)/4,_=(d+m)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-d)*(m-d)+(u-S)*(u-S)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-S)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,p,f,d,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,p,f,d,S,m)}set(e,t,n,s,r,o,a,l,c,h,u,p,f,d,S,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*u,d=a*h,S=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+d*c,t[5]=p-S*c,t[9]=-a*l,t[2]=S-p*c,t[6]=d+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,d=c*h,S=c*u;t[0]=p+S*a,t[4]=d*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-d,t[6]=S+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,d=c*h,S=c*u;t[0]=p-S*a,t[4]=-o*u,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*h,t[9]=S-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*u,d=a*h,S=a*u;t[0]=l*h,t[4]=d*c-f,t[8]=p*c+S,t[1]=l*u,t[5]=S*c+p,t[9]=f*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=S-p*u,t[8]=d*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+d,t[10]=p-S*u}else if(e.order==="XZY"){let p=o*l,f=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+S,t[5]=o*h,t[9]=f*u-d,t[2]=d*u-f,t[6]=a*h,t[10]=S*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),bi.crossVectors(n,bn),bi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),bi.crossVectors(n,bn)),bi.normalize(),ho.crossVectors(bn,bi),s[0]=bi.x,s[4]=ho.x,s[8]=bn.x,s[1]=bi.y,s[5]=ho.y,s[9]=bn.y,s[2]=bi.z,s[6]=ho.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],S=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],w=n[15],T=s[0],x=s[4],_=s[8],I=s[12],A=s[1],R=s[5],E=s[9],F=s[13],C=s[2],O=s[6],V=s[10],U=s[14],Z=s[3],G=s[7],K=s[11],ne=s[15];return r[0]=o*T+a*A+l*C+c*Z,r[4]=o*x+a*R+l*O+c*G,r[8]=o*_+a*E+l*V+c*K,r[12]=o*I+a*F+l*U+c*ne,r[1]=h*T+u*A+p*C+f*Z,r[5]=h*x+u*R+p*O+f*G,r[9]=h*_+u*E+p*V+f*K,r[13]=h*I+u*F+p*U+f*ne,r[2]=d*T+S*A+m*C+g*Z,r[6]=d*x+S*R+m*O+g*G,r[10]=d*_+S*E+m*V+g*K,r[14]=d*I+S*F+m*U+g*ne,r[3]=y*T+v*A+M*C+w*Z,r[7]=y*x+v*R+M*O+w*G,r[11]=y*_+v*E+M*V+w*K,r[15]=y*I+v*F+M*U+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],d=e[3],S=e[7],m=e[11],g=e[15],y=l*f-c*p,v=a*f-c*u,M=a*p-l*u,w=o*f-c*h,T=o*p-l*h,x=o*u-a*h;return t*(S*y-m*v+g*M)-n*(d*y-m*w+g*T)+s*(d*v-S*w+g*x)-r*(d*M-S*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],d=e[12],S=e[13],m=e[14],g=e[15],y=t*a-n*o,v=t*l-s*o,M=t*c-r*o,w=n*l-s*a,T=n*c-r*a,x=s*c-r*l,_=h*S-u*d,I=h*m-p*d,A=h*g-f*d,R=u*m-p*S,E=u*g-f*S,F=p*g-f*m,C=y*F-v*E+M*R+w*A-T*I+x*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return e[0]=(a*F-l*E+c*R)*O,e[1]=(s*E-n*F-r*R)*O,e[2]=(S*x-m*T+g*w)*O,e[3]=(p*T-u*x-f*w)*O,e[4]=(l*A-o*F-c*I)*O,e[5]=(t*F-s*A+r*I)*O,e[6]=(m*M-d*x-g*v)*O,e[7]=(h*x-p*M+f*v)*O,e[8]=(o*E-a*A+c*_)*O,e[9]=(n*A-t*E-r*_)*O,e[10]=(d*T-S*M+g*y)*O,e[11]=(u*M-h*T-f*y)*O,e[12]=(a*I-o*R-l*_)*O,e[13]=(t*R-n*I+s*_)*O,e[14]=(S*v-d*w-m*y)*O,e[15]=(h*w-u*v+p*y)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,S=o*h,m=o*u,g=a*u,y=l*c,v=l*h,M=l*u,w=n.x,T=n.y,x=n.z;return s[0]=(1-(S+g))*w,s[1]=(f+M)*w,s[2]=(d-v)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(p+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(d+v)*x,s[9]=(m-y)*x,s[10]=(1-(p+S))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kn.copy(this);let c=1/o,h=1/a,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),d,S;if(l)d=r/(o-r),S=o*r/(o-r);else if(a===Un)d=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Es)d=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),d,S;if(l)d=1/(o-r),S=o/(o-r);else if(a===Un)d=-2/(o-r),S=-(o+r)/(o-r);else if(a===Es)d=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new L,kn=new lt,ff=new L(0,0,0),pf=new L(1,1,1),bi=new L,ho=new L,bn=new L,mh=new lt,gh=new qt,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mf=0,xh=new L,rs=new qt,ci=new lt,uo=new L,Js=new L,gf=new L,xf=new qt,_h=new L(1,0,0),yh=new L(0,1,0),vh=new L(0,0,1),Mh={type:"added"},_f={type:"removed"},os={type:"childadded",child:null},Nl={type:"childremoved",child:null},Lt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Rn,n=new qt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Qe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Js,uo,this.up):ci.lookAt(uo,Js,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ci),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),os.child=e,this.dispatchEvent(os),os.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_f),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var it=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yf={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),g=this._getHandJoint(c,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Bc(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ul(o,r,e+1/3),this.g=Ul(o,r,e),this.b=Ul(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=at){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return ft.workingToColorSpace(tn.copy(this),e),Math.round(st(tn.r*255,0,255))*65536+Math.round(st(tn.g*255,0,255))*256+Math.round(st(tn.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=at){ft.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(fo);let n=cr(wi.h,fo.h,t),s=cr(wi.s,fo.s,t),r=cr(wi.l,fo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new we;we.NAMES=Du;var yr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new L,hi=new L,Fl=new L,ui=new L,as=new L,ls=new L,Sh=new L,Bl=new L,Ol=new L,zl=new L,Hl=new Rt,kl=new Rt,Gl=new Rt,pi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),hi.subVectors(n,t),Fl.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(hi),l=Gn.dot(Fl),c=hi.dot(hi),h=hi.dot(Fl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hl.setScalar(0),kl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),hi.subVectors(e,t),Gn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Gn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),Bl.subVectors(e,n);let l=as.dot(Bl),c=ls.dot(Bl);if(l<=0&&c<=0)return t.copy(n);Ol.subVectors(e,s);let h=as.dot(Ol),u=ls.dot(Ol);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);zl.subVectors(e,r);let f=as.dot(zl),d=ls.dot(zl);if(d>=0&&f<=d)return t.copy(r);let S=f*c-l*d;if(S<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(ls,a);let m=h*d-f*u;if(m<=0&&u-h>=0&&f-d>=0)return Sh.subVectors(r,s),a=(u-h)/(u-h+(f-d)),t.copy(s).addScaledVector(Sh,a);let g=1/(m+S+p);return o=S*g,a=p*g,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),mo.subVectors(this.max,Ks),cs.subVectors(e.a,Ks),hs.subVectors(e.b,Ks),us.subVectors(e.c,Ks),Ti.subVectors(hs,cs),Ai.subVectors(us,hs),Wi.subVectors(cs,us);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!Vl(t,cs,hs,us,mo)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,cs,hs,us,mo))?!1:(go.crossVectors(Ti,Ai),t=[go.x,go.y,go.z],Vl(t,cs,hs,us,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,po=new ti,cs=new L,hs=new L,us=new L,Ti=new L,Ai=new L,Wi=new L,Ks=new L,mo=new L,go=new L,Xi=new L;function Vl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bt=new L,xo=new Ee,vf=0,Mt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.array)}};var vr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mf=new ti,js=new L,Wl=new L,ni=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Wl)),this.expandByPoint(js.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sf=0,Nn=new lt,Xl=new Lt,ds=new L,wn=new ti,Qs=new ti,Xt=new L,mt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?Mr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(wn.min,Qs.min),wn.expandByPoint(Xt),Xt.addVectors(wn.max,Qs.max),wn.expandByPoint(Xt)):(wn.expandByPoint(Qs.min),wn.expandByPoint(Qs.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(e,c),Xt.add(ds)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let h=new L,u=new L,p=new L,f=new Ee,d=new Ee,S=new Ee,m=new L,g=new L;function y(I,A,R){c[I]=c[A]=c[R]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,R),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,A),S.fromBufferAttribute(r,R),u.sub(h),p.sub(h),d.sub(f),S.sub(f);let E=1/(d.x*S.y-S.x*d.y);isFinite(E)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(p,-d.y).multiplyScalar(E),g.copy(p).multiplyScalar(d.x).addScaledVector(u,-S.x).multiplyScalar(E),a[I].add(m),a[A].add(m),a[R].add(m),l[I].add(g),l[A].add(g),l[R].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,A=v.length;I<A;++I){let R=v[I],E=R.start,F=R.count;for(let C=E,O=E+F;C<O;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new L,w=new L,T=new L,x=new L;function _(I){T.fromBufferAttribute(s,I),x.copy(T);let A=a[I];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(x,A);let E=w.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,E)}for(let I=0,A=n.count;I<A;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),S=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*h;for(let g=0;g<h;g++)p[d++]=c[f++]}return new Mt(p,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new L,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.data.array)}},Yl=new L,Ef=new L,bf=new Qe,Tn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yl.subVectors(n,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bf.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wf=0,Xn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=zi,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=xc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,er=new L,ps=new L,ms=new L,gs=new Ee,tr=new Ee,Lu=new lt,_o=new L,nr=new L,yo=new L,bh=new Ee,ql=new Ee,wh=new Ee,$i=class extends Lt{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sr(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Cs(n,3,0,!1)),fs.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=fs,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;vo(_o.set(-.5,-.5,0),ms,o,ps,s,r),vo(nr.set(.5,-.5,0),ms,o,ps,s,r),vo(yo.set(.5,.5,0),ms,o,ps,s,r),bh.set(0,0),ql.set(1,0),wh.set(1,1);let a=e.ray.intersectTriangle(_o,nr,yo,!1,er);if(a===null&&(vo(nr.set(-.5,.5,0),ms,o,ps,s,r),ql.set(0,1),a=e.ray.intersectTriangle(_o,yo,nr,!1,er),a===null))return;let l=e.ray.origin.distanceTo(er);l<e.near||l>e.far||t.push({distance:l,point:er.clone(),uv:pi.getInterpolation(er,_o,nr,yo,bh,ql,wh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vo(i,e,t,n,s,r){gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*gs.x-s*gs.y,tr.y=s*gs.x+r*gs.y):tr.copy(gs),i.copy(e),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(Lu)}var fi=new L,Zl=new L,Mo=new L,So=new L,Pi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let S=1/h;u*=S,p*=S,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(Mo,p),f}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,p=e.y-o.y,f=e.z-o.z,d=t.x-o.x,S=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),x,_,I,A,R,E,F,C,O,V,U,Z;if(M>=w&&M>=T?(I=l,E=u,O=d,Z=g,l>=0?(x=c,_=h,A=p,R=f,F=S,C=m,V=y,U=v):(x=h,_=c,A=f,R=p,F=m,C=S,V=v,U=y)):w>=T?(I=c,E=p,O=S,Z=y,c>=0?(x=h,_=l,A=f,R=u,F=m,C=d,V=v,U=g):(x=l,_=h,A=u,R=f,F=d,C=m,V=g,U=v)):(I=h,E=f,O=m,Z=v,h>=0?(x=l,_=c,A=u,R=p,F=d,C=S,V=g,U=y):(x=c,_=l,A=p,R=u,F=S,C=d,V=y,U=g)),I===0)return null;let G=x/I,K=_/I,ne=1/I,fe=A-G*E,H=R-K*E,N=F-G*O,k=C-K*O,le=V-G*Z,xe=U-K*Z,ee=le*k-xe*N,oe=fe*xe-H*le,j=N*H-k*fe;if(s){if(ee<0||oe<0||j<0)return null}else if((ee<0||oe<0||j<0)&&(ee>0||oe>0||j>0))return null;let J=ee+oe+j;if(J===0)return null;let B=ne*(ee*E+oe*O+j*Z);return(J>0?B<0:B>0)?null:this.at(B/J,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Th=new lt,Yi=new Pi,Eo=new ni,Ah=new L,bo=new L,wo=new L,To=new L,$l=new L,Ao=new L,Rh=new L,Ro=new L,ye=class extends Lt{constructor(e=new mt,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($l.fromBufferAttribute(u,e),o?Ao.addScaledVector($l,h):Ao.addScaledVector($l.sub(t),h))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Eo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Eo,Ah)===null||Yi.origin.distanceToSquared(Ah)>(e.far-e.near)**2))&&(Th.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,S=p.length;d<S;d++){let m=p[d],g=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=v;M<w;M+=3){let T=a.getX(M),x=a.getX(M+1),_=a.getX(M+2);s=Co(this,g,e,n,c,h,u,T,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let m=d,g=S;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Co(this,o,e,n,c,h,u,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,S=p.length;d<S;d++){let m=p[d],g=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=v;M<w;M+=3){let T=M,x=M+1,_=M+2;s=Co(this,g,e,n,c,h,u,T,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=d,g=S;m<g;m+=3){let y=m,v=m+1,M=m+2;s=Co(this,o,e,n,c,h,u,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tf(i,e,t,n,s,r,o,a){let l;if(e.side===Ot?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,bo),i.getVertexPosition(l,wo),i.getVertexPosition(c,To);let h=Tf(i,e,t,n,bo,wo,To,Rh);if(h){let u=new L;pi.getBarycoord(Rh,bo,wo,To,u),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,u,new Ee)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,u,new Ee)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new L,materialIndex:0};pi.getNormal(bo,wo,To,p.normal),h.face=p,h.barycoord=u}return h}var Er=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Yt,h=Yt,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new lt,Ch=new lt,Po=[],Ph=new ti,Af=new lt,ir=new ye,sr=new ni,Cn=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Ph.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),sr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Ch.multiplyMatrices(n,xs),ir.matrixWorld=Ch,ir.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){let l=Po[o];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,Da,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new ni,Rf=new Ee(.5,.5),Io=new L,Ii=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],S=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-d,w-y).normalize(),s[1].setComponents(c+o,f+h,g+d,w+y).normalize(),s[2].setComponents(c+a,f+u,g+S,w+v).normalize(),s[3].setComponents(c-a,f-u,g-S,w-v).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,f-p,g-m,w-M).normalize();else if(s[4].setComponents(c-l,f-p,g-m,w-M).normalize(),t===Un)s[5].setComponents(c+l,f+p,g+m,w+M).normalize();else if(t===Es)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Rf.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new lt,ta=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ds=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},na=new L,ia=new L,Dh=new lt,rr=new Pi,Do=new ni,Jl=new L,Lh=new L,sa=class extends Lt{constructor(e=new mt,t=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)na.fromBufferAttribute(t,s-1),ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);e.setAttribute("lineDistance",new gt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Dh.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let S=f,m=d-1;S<m;S+=c){let g=h.getX(S),y=h.getX(S+1),v=Lo(this,e,rr,l,g,y,S);v&&t.push(v)}if(this.isLineLoop){let S=h.getX(d-1),m=h.getX(f),g=Lo(this,e,rr,l,S,m,d-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let S=f,m=d-1;S<m;S+=c){let g=Lo(this,e,rr,l,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){let S=Lo(this,e,rr,l,d-1,f,d-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),t.distanceSqToSegment(na,ia,Jl,Lh)>n)return;Jl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jl);if(!(c<e.near||c>e.far))return{distance:c,point:Lh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Nh=new L,Uh=new L,br=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Uh);e.setAttribute("lineDistance",new gt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pn=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fh=new lt,rc=new Pi,No=new ni,Uo=new L,Fn=class extends Lt{constructor(e=new mt,t=new Pn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Fh.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=p,S=f;d<S;d++){let m=c.getX(d);Uo.fromBufferAttribute(u,m),Bh(Uo,m,l,s,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=p,S=f;d<S;d++)Uo.fromBufferAttribute(u,d),Bh(Uo,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bh(i,e,t,n,s,r,o){let a=rc.distanceSqToPoint(i);if(a<t){let l=new L;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends dn{constructor(e=[],t=es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ct=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends dn{constructor(e,t,n=Yn,s,r,o,a=Yt,l=Yt,c,h=gi,u=1){if(h!==gi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends xi{constructor(e,t=Yn,n=es,s,r,o=Yt,a=Yt,l,c=gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},He=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function d(S,m,g,y,v,M,w,T,x,_,I){let A=M/x,R=w/_,E=M/2,F=w/2,C=T/2,O=x+1,V=_+1,U=0,Z=0,G=new L;for(let K=0;K<V;K++){let ne=K*R-F;for(let fe=0;fe<O;fe++){let H=fe*A-E;G[S]=H*y,G[m]=ne*v,G[g]=C,c.push(G.x,G.y,G.z),G[S]=0,G[m]=0,G[g]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(fe/x),u.push(1-K/_),U+=1}}for(let K=0;K<_;K++)for(let ne=0;ne<x;ne++){let fe=p+ne+O*K,H=p+ne+O*(K+1),N=p+(ne+1)+O*(K+1),k=p+(ne+1)+O*K;l.push(fe,H,k),l.push(H,N,k),Z+=6}a.addGroup(f,Z,I),f+=Z,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pt=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,S=[],m=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(f,2));function y(){let M=new L,w=new L,T=0,x=(t-e)/n;for(let _=0;_<=r;_++){let I=[],A=_/r,R=A*(t-e)+e;for(let E=0;E<=s;E++){let F=E/s,C=F*l+a,O=Math.sin(C),V=Math.cos(C);w.x=R*O,w.y=-A*n+m,w.z=R*V,u.push(w.x,w.y,w.z),M.set(O,x,V).normalize(),p.push(M.x,M.y,M.z),f.push(F,1-A),I.push(d++)}S.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let A=S[I][_],R=S[I+1][_],E=S[I+1][_+1],F=S[I][_+1];(e>0||I!==0)&&(h.push(A,R,F),T+=3),(t>0||I!==r-1)&&(h.push(R,E,F),T+=3)}c.addGroup(g,T,0),g+=T}function v(M){let w=d,T=new Ee,x=new L,_=0,I=M===!0?e:t,A=M===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*A,0),p.push(0,A,0),f.push(.5,.5),d++;let R=d;for(let E=0;E<=s;E++){let C=E/s*l+a,O=Math.cos(C),V=Math.sin(C);x.x=I*V,x.y=m*A,x.z=I*O,u.push(x.x,x.y,x.z),p.push(0,A,0),T.x=O*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),d++}for(let E=0;E<s;E++){let F=w+E,C=R+E;M===!0?h.push(C,C+1,F):h.push(C+1,C,F),_+=3}c.addGroup(g,_,M===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_i=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,M=new L,w=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],M),f(t[T+2],w),l(v,M,w,y)}function l(y,v,M,w){let T=w+1,x=[];for(let _=0;_<=T;_++){x[_]=[];let I=y.clone().lerp(M,_/T),A=v.clone().lerp(M,_/T),R=T-_;for(let E=0;E<=R;E++)E===0&&_===T?x[_][E]=I:x[_][E]=I.clone().lerp(A,E/R)}for(let _=0;_<T;_++)for(let I=0;I<2*(T-_)-1;I++){let A=Math.floor(I/2);I%2===0?(p(x[_][A+1]),p(x[_+1][A]),p(x[_][A])):(p(x[_][A+1]),p(x[_+1][A+1]),p(x[_+1][A]))}}function c(y){let v=new L;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(M,1-w)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],w=o[y+4],T=Math.max(v,M,w),x=Math.min(v,M,w);T>.9&&x<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function d(){let y=new L,v=new L,M=new L,w=new L,T=new Ee,x=new Ee,_=new Ee;for(let I=0,A=0;I<r.length;I+=9,A+=6){y.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),T.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),w.copy(y).add(v).add(M).divideScalar(3);let R=m(w);S(T,A+0,y,R),S(x,A+2,v,R),S(_,A+4,M,R)}}function S(y,v,M,w){w<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Rr=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new lt;for(let f=0;f<=e;f++){let d=f/e;s[f]=this.getTangentAt(d,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oa=class extends Ls{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oh=new L,zh=new L,Kl=new kc,jl=new kc,Ql=new kc,Bn=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zh.subVectors(s[0],s[1]).add(s[0]),c=zh);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);S<1e-4&&(S=1),d<1e-4&&(d=S),m<1e-4&&(m=S),Kl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,S,m),jl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,S,m),Ql.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,S,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),jl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Ql.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Cf(i,e){let t=1-i;return t*t*e}function Pf(i,e){return 2*(1-i)*i*e}function If(i,e){return i*i*e}function hr(i,e,t,n){return Cf(i,e)+Pf(i,t)+If(i,n)}function Df(i,e){let t=1-i;return t*t*t*e}function Lf(i,e){let t=1-i;return 3*t*t*i*e}function Nf(i,e){return 3*(1-i)*i*i*e}function Uf(i,e){return i*i*i*e}function ur(i,e,t,n,s){return Df(i,e)+Lf(i,t)+Nf(i,n)+Uf(i,s)}var Cr=class extends In{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends In{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y),ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pr=class extends In{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends In{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends In{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends In{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y),hr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hh(a,l.x,c.x,h.x,u.x),Hh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:Bn,CubicBezierCurve:Cr,CubicBezierCurve3:aa,EllipseCurve:Ls,LineCurve:Pr,LineCurve3:la,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:Dr,SplineCurve:Lr}),ha=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Nr=class extends ha{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pr(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ir(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Cr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ls(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ns=class extends Nr{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Nr().fromJSON(s))}return this}};function Ff(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let p=t;p<s;p+=t){let f=i[p],d=i[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ur(r,o,t,a,l,c,0),o}function Nu(i,e,t,n,s){let r;if(s===jf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=kh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=kh(o/n|0,i[o],i[o+1],r);return r&&Us(r,r.next)&&(Br(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ur(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Yf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Of(i,n,s,r):Bf(i)){e.push(l.i,i.i,c.i),Br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zf(Ji(i),e),Ur(i,e,t,n,s,r,2)):o===2&&Hf(i,e,t,n,s,r):Ur(Ji(i),e,t,n,s,r,1);break}}}function Bf(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&or(s,a,r,l,o,c,d.x,d.y)&&Dt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Of(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),S=Math.max(a,l,c),m=Math.max(h,u,p),g=oc(f,d,e,t,n),y=oc(S,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=f&&v.x<=S&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&or(a,h,l,u,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=S&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,u,c,p,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=S&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&or(a,h,l,u,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=S&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,u,c,p,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Us(n,s)&&Fu(n,t,t.next,s)&&Fr(n,s)&&Fr(s,n)&&(e.push(n.i,t.i,s.i),Br(t),Br(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Hf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$f(o,a)){let l=Bu(o,a);o=Ji(o,o.next),l=Ji(l,l.next),Ur(o,e,t,n,s,r,0),Ur(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Nu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zf(c))}s.sort(Gf);for(let r=0;r<s.length;r++)t=Vf(s[r],t);return t}function Gf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vf(i,e){let t=Wf(i,e);if(!t)return e;let n=Bu(t,i);return Ji(n,n.next),Ji(t,t.next)}function Wf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Uu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Fr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Xf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Xf(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Yf(i,e,t,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qf(s)}function qf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function or(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uu(i,e,t,n,s,r,o,a)}function $f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jf(i,e)&&(Fr(i,e)&&Fr(e,i)&&Kf(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Us(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let s=Bo(Dt(i,e,t)),r=Bo(Dt(i,e,n)),o=Bo(Dt(t,n,i)),a=Bo(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Fo(i,t,e)||r===0&&Fo(i,n,e)||o===0&&Fo(t,i,n)||a===0&&Fo(t,e,n))}function Fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function Jf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Kf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bu(i,e){let t=ac(i.i,i.x,i.y),n=ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(i,e,t,n){let s=ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lc=class{static triangulate(e,t,n=2){return Ff(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gh(e),Vh(n,e);let o=e.length;t.forEach(Gh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vh(n,t[l]);let a=lc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends mt{constructor(e=new Ns([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qf,v,M=!1,w,T,x,_;if(g){v=g.getSpacedPoints(h),M=!0,p=!1;let $=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,$),T=new L,x=new L,_=new L}p||(m=0,f=0,d=0,S=0);let I=a.extractPoints(c),A=I.shape,R=I.holes;if(!Zi.isClockWise(A)){A=A.reverse();for(let $=0,X=R.length;$<X;$++){let se=R[$];Zi.isClockWise(se)&&(R[$]=se.reverse())}}function F($){let se=10000000000000001e-36,pe=$[0];for(let me=1;me<=$.length;me++){let Ae=me%$.length,Be=$[Ae],$e=Be.x-pe.x,et=Be.y-pe.y,ot=$e*$e+et*et,W=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(pe.x),Math.abs(pe.y)),xt=se*W*W;if(ot<=xt){$.splice(Ae,1),me--;continue}pe=Be}}F(A),R.forEach(F);let C=R.length,O=A;for(let $=0;$<C;$++){let X=R[$];A=A.concat(X)}function V($,X,se){return X||Ke("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(X,se)}let U=A.length;function Z($,X,se){let pe,me,Ae,Be=$.x-X.x,$e=$.y-X.y,et=se.x-$.x,ot=se.y-$.y,W=Be*Be+$e*$e,xt=Be*ot-$e*et;if(Math.abs(xt)>Number.EPSILON){let tt=Math.sqrt(W),ct=Math.sqrt(et*et+ot*ot),De=X.x-$e/tt,_e=X.y+Be/tt,ve=se.x-ot/ct,Ie=se.y+et/ct,D=((ve-De)*ot-(Ie-_e)*et)/(Be*ot-$e*et);pe=De+Be*D-$.x,me=_e+$e*D-$.y;let b=pe*pe+me*me;if(b<=2)return new Ee(pe,me);Ae=Math.sqrt(b/2)}else{let tt=!1;Be>Number.EPSILON?et>Number.EPSILON&&(tt=!0):Be<-Number.EPSILON?et<-Number.EPSILON&&(tt=!0):Math.sign($e)===Math.sign(ot)&&(tt=!0),tt?(pe=-$e,me=Be,Ae=Math.sqrt(W)):(pe=Be,me=$e,Ae=Math.sqrt(W/2))}return new Ee(pe/Ae,me/Ae)}let G=[];for(let $=0,X=O.length,se=X-1,pe=$+1;$<X;$++,se++,pe++)se===X&&(se=0),pe===X&&(pe=0),G[$]=Z(O[$],O[se],O[pe]);let K=[],ne,fe=G.concat();for(let $=0,X=C;$<X;$++){let se=R[$];ne=[];for(let pe=0,me=se.length,Ae=me-1,Be=pe+1;pe<me;pe++,Ae++,Be++)Ae===me&&(Ae=0),Be===me&&(Be=0),ne[pe]=Z(se[pe],se[Ae],se[Be]);K.push(ne),fe=fe.concat(ne)}let H;if(m===0)H=Zi.triangulateShape(O,R);else{let $=[],X=[];for(let se=0;se<m;se++){let pe=se/m,me=f*Math.cos(pe*Math.PI/2),Ae=d*Math.sin(pe*Math.PI/2)+S;for(let Be=0,$e=O.length;Be<$e;Be++){let et=V(O[Be],G[Be],Ae);oe(et.x,et.y,-me),pe===0&&$.push(et)}for(let Be=0,$e=C;Be<$e;Be++){let et=R[Be];ne=K[Be];let ot=[];for(let W=0,xt=et.length;W<xt;W++){let tt=V(et[W],ne[W],Ae);oe(tt.x,tt.y,-me),pe===0&&ot.push(tt)}pe===0&&X.push(ot)}}H=Zi.triangulateShape($,X)}let N=H.length,k=d+S;for(let $=0;$<U;$++){let X=p?V(A[$],fe[$],k):A[$];M?(x.copy(w.normals[0]).multiplyScalar(X.x),T.copy(w.binormals[0]).multiplyScalar(X.y),_.copy(v[0]).add(x).add(T),oe(_.x,_.y,_.z)):oe(X.x,X.y,0)}for(let $=1;$<=h;$++)for(let X=0;X<U;X++){let se=p?V(A[X],fe[X],k):A[X];M?(x.copy(w.normals[$]).multiplyScalar(se.x),T.copy(w.binormals[$]).multiplyScalar(se.y),_.copy(v[$]).add(x).add(T),oe(_.x,_.y,_.z)):oe(se.x,se.y,u/h*$)}for(let $=m-1;$>=0;$--){let X=$/m,se=f*Math.cos(X*Math.PI/2),pe=d*Math.sin(X*Math.PI/2)+S;for(let me=0,Ae=O.length;me<Ae;me++){let Be=V(O[me],G[me],pe);oe(Be.x,Be.y,u+se)}for(let me=0,Ae=R.length;me<Ae;me++){let Be=R[me];ne=K[me];for(let $e=0,et=Be.length;$e<et;$e++){let ot=V(Be[$e],ne[$e],pe);M?oe(ot.x,ot.y+v[h-1].y,v[h-1].x+se):oe(ot.x,ot.y,u+se)}}}le(),xe();function le(){let $=s.length/3;if(p){let X=0,se=U*X;for(let pe=0;pe<N;pe++){let me=H[pe];j(me[2]+se,me[1]+se,me[0]+se)}X=h+m*2,se=U*X;for(let pe=0;pe<N;pe++){let me=H[pe];j(me[0]+se,me[1]+se,me[2]+se)}}else{for(let X=0;X<N;X++){let se=H[X];j(se[2],se[1],se[0])}for(let X=0;X<N;X++){let se=H[X];j(se[0]+U*h,se[1]+U*h,se[2]+U*h)}}n.addGroup($,s.length/3-$,0)}function xe(){let $=s.length/3,X=0;ee(O,X),X+=O.length;for(let se=0,pe=R.length;se<pe;se++){let me=R[se];ee(me,X),X+=me.length}n.addGroup($,s.length/3-$,1)}function ee($,X){let se=$.length;for(;--se>=0;){let pe=se,me=se-1;me<0&&(me=$.length-1);for(let Ae=0,Be=h+m*2;Ae<Be;Ae++){let $e=U*Ae,et=U*(Ae+1),ot=X+pe+$e,W=X+me+$e,xt=X+me+et,tt=X+pe+et;J(ot,W,xt,tt)}}}function oe($,X,se){l.push($),l.push(X),l.push(se)}function j($,X,se){B($),B(X),B(se);let pe=s.length/3,me=y.generateTopUV(n,s,pe-3,pe-2,pe-1);Q(me[0]),Q(me[1]),Q(me[2])}function J($,X,se,pe){B($),B(X),B(pe),B(X),B(se),B(pe);let me=s.length/3,Ae=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Q(Ae[0]),Q(Ae[1]),Q(Ae[3]),Q(Ae[1]),Q(Ae[2]),Q(Ae[3])}function B($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Q($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,e.options)}},Qf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],f=e[s*3+1],d=e[s*3+2],S=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(p,1-d),new Ee(S,1-g)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(f,1-d),new Ee(m,1-g)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dn=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,f=[],d=[],S=[],m=[];for(let g=0;g<h;g++){let y=g*p-o;for(let v=0;v<c;v++){let M=v*u-r;d.push(M,-y,0),S.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),w=y+1+c*(g+1),T=y+1+c*g;f.push(v,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zt=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,p=new L,f=[],d=[],S=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let I=_/t,A=s+I*r;u.x=-T*Math.cos(A),u.y=w,u.z=T*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),S.push(p.x,p.y,p.z),m.push(I+x,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=h[g][y+1],M=h[g][y],w=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(v,M,T),(g!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(S,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ki=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new L,f=new L,d=new L;for(let S=0;S<=n;S++){let m=o+S/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let g=(s+1)*S+m-1,y=(s+1)*(S-1)+m-1,v=(s+1)*(S-1)+m,M=(s+1)*S+m;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ii=class i extends mt{constructor(e=new Dr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Ee,h=new L,u=[],p=[],f=[],d=[];S(),this.setIndex(d),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(f,2));function S(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),g()}function m(v){h=e.getPointAt(v/t,h);let M=o.normals[v],w=o.binormals[v];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,_=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+_*w.x,l.y=I*M.y+_*w.y,l.z=I*M.z+_*w.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let w=(s+1)*(v-1)+(M-1),T=(s+1)*v+(M-1),x=(s+1)*v+M,_=(s+1)*(v-1)+M;d.push(w,T,_),d.push(T,x,_)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=ns(i[t]);for(let s in n)e[s]=n[s]}return e}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var pl={clone:ns,merge:on},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(s-t),S=d*d,m=S*d,g=-p*m+2*p*S-p*d,y=(1+p)*m+(-1.5-2*p)*S+(-.5+p)*d+1,v=(-1-f)*m+(1.5+f)*S+.5*d,M=f*m-f*S;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+v*o[l+w]+M*o[u+w];return r}},ma=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},ga=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xa=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),S=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*d;return r}let p=a*2,f=e-1;for(let d=0;d!==a;++d){let S=o[c+d],m=o[l+d],g=f*p+d*2,y=u[g],v=u[g+1],M=e*p+d*2,w=h[M],T=h[M+1],x=rp(n,t,y,w,s);r[d]=Ou(x,S,v,T,m)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ou(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let S=t[u+d];if(S!==t[p+d]||S!==t[f+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ko;var Ni=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=dr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ya=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="number";var va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=dr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new Sa,Ea=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new lt,qh=new L,Zh=new L,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=new L,Ho=new qt,Qn=new L,kr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zo,Ho,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new L,$h=new Ee,Jh=new Ee,nn=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Jh),t.subVectors(Jh,$h)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cc=class extends Hr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends Hr{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ys=-90,vs=1,Bs=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ys,vs,e,t);s.layers=this.layers,this.add(s);let r=new nn(ys,vs,e,t);r.layers=this.layers,this.add(r);let o=new nn(ys,vs,e,t);o.layers=this.layers,this.add(o);let a=new nn(ys,vs,e,t);a.layers=this.layers,this.add(a);let l=new nn(ys,vs,e,t);l.layers=this.layers,this.add(l);let c=new nn(ys,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ba=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",op=new RegExp("["+Vc+"]","g"),Wc="[^"+Vc+"]",ap="[^"+Vc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],uc=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=uc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Xr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Os=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Yr=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xc(i,e,t,n){let s=pp(n);switch(t){case Pc:return i*e;case Da:return i*e/s.components*s.byteLength;case La:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Na:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case Ua:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case za:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Oa:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case ka:case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case to:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pp(i){switch(i){case mn:case Tc:return{byteLength:1,components:1};case ks:case Ac:case qn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case Yn:case Ca:case zn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,d)=>f.start-d.start);let p=0;for(let f=1;f<u.length;f++){let d=u[p],S=u[f];S.start<=d.start+d.count+1?d.count=Math.max(d.count,S.start+S.count-d.start):(++p,u[p]=S)}u.length=p+1;for(let f=0,d=u.length;f<d;f++){let S=u[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`uniform sampler2D dfgLUT;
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
}`,_m=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:vp,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:Ep,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Pp,beginnormal_vertex:Ip,bsdfs:Dp,iridescence_fragment:Lp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Op,color_fragment:zp,color_pars_fragment:Hp,color_pars_vertex:kp,color_vertex:Gp,common:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Yp,emissivemap_fragment:qp,emissivemap_pars_fragment:Zp,colorspace_fragment:$p,colorspace_pars_fragment:Jp,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:em,envmap_physical_pars_fragment:um,envmap_vertex:tm,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:fm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:_m,lights_fragment_maps:ym,lights_fragment_end:vm,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Dm,morphcolor_vertex:Lm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Bm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:km,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:Ym,opaque_fragment:qm,packing:Zm,premultiplied_alpha_fragment:$m,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:l0,specularmap_fragment:c0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:d0,transmission_fragment:f0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:x0,worldpos_vertex:_0,background_vert:y0,background_frag:v0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:E0,cube_frag:b0,depth_vert:w0,depth_frag:T0,distance_vert:A0,distance_frag:R0,equirect_vert:C0,equirect_frag:P0,linedashed_vert:I0,linedashed_frag:D0,meshbasic_vert:L0,meshbasic_frag:N0,meshlambert_vert:U0,meshlambert_frag:F0,meshmatcap_vert:B0,meshmatcap_frag:O0,meshnormal_vert:z0,meshnormal_frag:H0,meshphong_vert:k0,meshphong_frag:G0,meshphysical_vert:V0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:q0,points_frag:Z0,shadow_vert:$0,shadow_frag:J0,sprite_vert:K0,sprite_frag:j0},Oe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},oi={basic:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:on([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:on([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:on([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:on([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:on([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:on([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:on([Oe.common,Oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:on([Oe.lights,Oe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};oi.physical={uniforms:on([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ml={r:0,b:0,g:0},Q0=new lt,ld=new Qe;ld.set(-1,0,0,0,1,0,0,0,1);function eg(i,e,t,n,s,r){let o=new we(0),a=s===!0?0:1,l,c,h=null,u=0,p=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=e.get(v,M)}return v}function d(y){let v=!1,M=f(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new ye(new He(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ns(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==vt,(h!==M||u!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ye(new Dn(2,2),new sn({name:"BackgroundMaterial",uniforms:ns(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(ml,Gc(i)),t.buffers.color.setClear(ml.r,ml.g,ml.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:d,addToRenderList:S,dispose:g}}function tg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(R,E,F,C,O){let V=!1,U=u(R,C,F,E);r!==U&&(r=U,c(r.object)),V=f(R,C,F,O),V&&d(R,C,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(R,E,F,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,E,F,C){let O=C.wireframe===!0,V=n[E.id];V===void 0&&(V={},n[E.id]=V);let U=R.isInstancedMesh===!0?R.id:0,Z=V[U];Z===void 0&&(Z={},V[U]=Z);let G=Z[F.id];G===void 0&&(G={},Z[F.id]=G);let K=G[O];return K===void 0&&(K=p(l()),G[O]=K),K}function p(R){let E=[],F=[],C=[];for(let O=0;O<t;O++)E[O]=0,F[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:C,object:R,attributes:{},index:null}}function f(R,E,F,C){let O=r.attributes,V=E.attributes,U=0,Z=F.getAttributes();for(let G in Z)if(Z[G].location>=0){let ne=O[G],fe=V[G];if(fe===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function d(R,E,F,C){let O={},V=E.attributes,U=0,Z=F.getAttributes();for(let G in Z)if(Z[G].location>=0){let ne=V[G];ne===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),O[G]=fe,U++}r.attributes=O,r.attributesNum=U,r.index=C}function S(){let R=r.newAttributes;for(let E=0,F=R.length;E<F;E++)R[E]=0}function m(R){g(R,0)}function g(R,E){let F=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;F[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),O[R]!==E&&(i.vertexAttribDivisor(R,E),O[R]=E)}function y(){let R=r.newAttributes,E=r.enabledAttributes;for(let F=0,C=E.length;F<C;F++)E[F]!==R[F]&&(i.disableVertexAttribArray(F),E[F]=0)}function v(R,E,F,C,O,V,U){U===!0?i.vertexAttribIPointer(R,E,F,O,V):i.vertexAttribPointer(R,E,F,C,O,V)}function M(R,E,F,C){S();let O=C.attributes,V=F.getAttributes(),U=E.defaultAttributeValues;for(let Z in V){let G=V[Z];if(G.location>=0){let K=O[Z];if(K===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let ne=K.normalized,fe=K.itemSize,H=e.get(K);if(H===void 0)continue;let N=H.buffer,k=H.type,le=H.bytesPerElement,xe=k===i.INT||k===i.UNSIGNED_INT||K.gpuType===Ca;if(K.isInterleavedBufferAttribute){let ee=K.data,oe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,j=K.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)g(G.location+J,ee.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,N);for(let J=0;J<G.locationSize;J++)v(G.location+J,fe/G.locationSize,k,ne,oe*le,(j+fe/G.locationSize*J)*le,xe)}else{if(K.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)g(G.location+ee,K.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ee=0;ee<G.locationSize;ee++)m(G.location+ee);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ee=0;ee<G.locationSize;ee++)v(G.location+ee,fe/G.locationSize,k,ne,fe*le,fe/G.locationSize*ee*le,xe)}}else if(U!==void 0){let ne=U[Z];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(G.location,ne);break;case 3:i.vertexAttrib3fv(G.location,ne);break;case 4:i.vertexAttrib4fv(G.location,ne);break;default:i.vertexAttrib1fv(G.location,ne)}}}}y()}function w(){I();for(let R in n){let E=n[R];for(let F in E){let C=E[F];for(let O in C){let V=C[O];for(let U in V)h(V[U].object),delete V[U];delete C[O]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let E=n[R.id];for(let F in E){let C=E[F];for(let O in C){let V=C[O];for(let U in V)h(V[U].object),delete V[U];delete C[O]}}delete n[R.id]}function x(R){for(let E in n){let F=n[E];for(let C in F){let O=F[C];if(O[R.id]===void 0)continue;let V=O[R.id];for(let U in V)h(V[U].object),delete V[U];delete O[R.id]}}}function _(R){for(let E in n){let F=n[E],C=R.isInstancedMesh===!0?R.id:0,O=F[C];if(O!==void 0){for(let V in O){let U=O[V];for(let Z in U)h(U[Z].object),delete U[Z];delete O[V]}delete F[C],Object.keys(F).length===0&&delete n[E]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function ng(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==zn&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:T}}function sg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Tn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=h(d,p,v,f);for(let w=0;w!==v;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,d){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,d!==!0||m===null){let g=f+S*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=f;v!==S;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var ro=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:ji});r.uniforms.tEquirect.value=t;let o=new ye(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=un),new Bs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hu=256,rg=3,og=20,cd=256,hd=16,ag=3,lg=new L,cg=new we,Vs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new ye(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(cg));let m=new Bs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Oc(e))}_fromTexture(e,t){e.mapping===es||e.mapping===Hs?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-rg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===es||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ag)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(cd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ku(i,e,t){return new ro(i,{minFilter:yi,generateMipmaps:e,type:qn,colorSpace:fr,depthBuffer:t})}function oo(i,e,t){return new sn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Ot,blending:ji,depthTest:!1,depthWrite:!1})}function hg(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function ug(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function dg(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function Gu(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Ta||f===Aa)if(e.has(p)){let d=e.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let S=new ro(d.height);return S.fromEquirectangularTexture(i,p),e.set(p,S),p.addEventListener("dispose",c),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Ta||f===Aa,S=f===es||f===Hs;if(d||S){let m=t.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Vs(i)),m=d?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return d&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Vs(i)),m=d?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===Ta?p.mapping=es:f===Aa&&(p.mapping=Hs),p}function l(p){let f=0,d=6;for(let S=0;S<d;S++)p[S]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ar("WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let S=r.get(d);S&&(e.remove(S),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(d){let S=d.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function u(d){let S=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=S!==null?S.array.length:m.array.length/3-1,v=m.count>=65535?Mr:vr,M=new v(Math.ceil(y/3)*6,1),w=M.array;if(S!==null){let x=S.array;g=S.version;for(let _=0,I=0;_<y;_+=3){let A=x[_+0],R=x[_+1],E=x[_+2];w[I++]=A,w[I++]=R,w[I++]=R,w[I++]=E,w[I++]=E,w[I++]=A}}else{g=m.version;for(let x=0,_=0;x<y;x+=3){let I=x+0,A=x+1,R=x+2;w[_++]=I,w[_++]=A,w[_++]=A,w[_++]=R,w[_++]=R,w[_++]=I}}M.version=g;let T=r.get(d);T&&e.remove(T),r.set(d,M)}function p(d){let S=r.get(d);if(S){let m=d.index;m!==null&&S.version<m.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let S=s[d].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function gg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*o,f),t.update(p,n,f))}function h(u,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let S=0;for(let m=0;m<f;m++)S+=p[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),d===!0&&(v=2),S===!0&&(v=3);let M=a.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*u),x=new xr(T,M,w,u);x.type=zn,x.needsUpdate=!0;let _=v*4;for(let A=0;A<u;A++){let R=m[A],E=g[A],F=y[A],C=M*w*4*A;for(let O=0;O<R.count;O++){let V=O*_;f===!0&&(s.fromBufferAttribute(R,O),T[C+V+0]=s.x,T[C+V+1]=s.y,T[C+V+2]=s.z,T[C+V+3]=0),d===!0&&(s.fromBufferAttribute(E,O),T[C+V+4]=s.x,T[C+V+5]=s.y,T[C+V+6]=s.z,T[C+V+7]=0),S===!0&&(s.fromBufferAttribute(F,O),T[C+V+8]=s.x,T[C+V+9]=s.y,T[C+V+10]=s.z,T[C+V+11]=F.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new Ee(M,w)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function yg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=e.get(c,u);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var vg={[yc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Mg(i,e,t,n,s,r){let o=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ye(h,u),f=new Vr(-1,1,1,-1,0,1),d=null,S=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let x=0;x<v.length;x++){let _=v[x];_.setSize&&_.setSize(w,T)}},this.setEffects=function(w){v=w,M=v.length>0&&v[0].isRenderPass===!0;let T=o.width,x=o.height;v.length>0&&a===null&&(a=new An(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new An(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&v.some(I=>I.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new xi(T,x),r===!0&&(c.format=vi,c.type=ts)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let I=0;I<v.length;I++){let A=v[I];A.setSize&&A.setSize(T,x),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===si&&v.length===0)return!1;if(y=T,T!==null){let x=T.width,_=T.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=g,m=!0;let x=o,_=a;for(let I=0;I<v.length;I++){let A=v[I];A.enabled!==!1&&(A.render(w,_,x,T),A.needsSwap!==!1&&(x=_,_=_===a?l:a))}if(d!==w.outputColorSpace||S!==w.toneMapping){d=w.outputColorSpace,S=w.toneMapping,u.defines={},ft.getTransfer(d)===vt&&(u.defines.SRGB_TRANSFER="");let I=vg[S];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ud=new dn,dd=new xi(1,1),fd=new Tr(1),pd=new xr,md=new ea,gd=new wr,Wu=[],Xu=[],Yu=new Float32Array(16),qu=new Float32Array(9),Zu=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Ht(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),Ht(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),Ht(t,n)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function yl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(dd):r=ud,t.setTexture2D(e||r,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||md,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(fd):r=gd,t.setTextureCube(e||r,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pd,s)}function kg(i){switch(i){case 5126:return Sg;case 35664:return Eg;case 35665:return bg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Dg;case 5125:return Lg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(i,e){i.uniform1fv(this.addr,e)}function Vg(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Xg(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Yg(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zg(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function Jg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function jg(i,e){i.uniform4iv(this.addr,e)}function Qg(i,e){i.uniform1uiv(this.addr,e)}function ex(i,e){i.uniform2uiv(this.addr,e)}function tx(i,e){i.uniform3uiv(this.addr,e)}function nx(i,e){i.uniform4uiv(this.addr,e)}function ix(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yl(dd):o=ud;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sx(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||md,r[o])}function rx(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yl(fd):o=gd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pd,r[o])}function ax(i){switch(i){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return Yg;case 35675:return qg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function lx(i,e,t){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),o=Yc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$u(t,c===void 0?new Zc(a,i,e):new $c(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Jc(a),$u(t,u)),t=u}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);lx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ku=new Qe;function dx(i){ft._getMatrix(Ku,ft.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(e),a)}else return r}function fx(i,e){let t=dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[yc]:"Linear",[vc]:"Reinhard",[Mc]:"Cineon",[$r]:"ACESFilmic",[Ec]:"AgX",[bc]:"Neutral",[Sc]:"Custom"};function mx(i,e){let t=px[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new L;function gx(){ft.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function _x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function so(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(vx,Mx)}function Mx(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kc(t)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(Sx,Ex)}function Ex(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var bx={[qr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function wx(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Hs]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[_c]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Px(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ax(t),u=Cx(t),p=xx(t),f=_x(r),d=s.createProgram(),S,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),m.length>0&&(m+=`
`)):(S=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?rt.tonemapping_pars_fragment:"",t.toneMapping!==si?mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Kc(o),o=Qu(o,t),o=ed(o,t),a=Kc(a),a=Qu(a,t),a=ed(a,t),o=td(o),a=td(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+S+o,v=g+m+a,M=Ju(s,s.VERTEX_SHADER,y),w=Ju(s,s.FRAGMENT_SHADER,v);s.attachShader(d,M),s.attachShader(d,w),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",E=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(w)||"",C=R.trim(),O=E.trim(),V=F.trim(),U=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,w);else{let G=ju(s,M,"vertex"),K=ju(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+G+`
`+K)}else C!==""?Ze("WebGLProgram: Program Info Log:",C):(O===""||V==="")&&(Z=!1);Z&&(A.diagnostics={runnable:U,programLog:C,vertexShader:{log:O,prefix:S},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new Gs(s,d),_=yx(s,d)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,cx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=w,this}var Ix=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}};function Dx(i){return i===Hi||i===to||i===no}function Lx(i,e,t,n,s,r){let o=new _r,a=new jc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,_,I,A,R,E){let F=A.fog,C=R.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||O,V),Z=p[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let K=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ne=K!==void 0?K.length:0,fe=0;C.morphAttributes.position!==void 0&&(fe=1),C.morphAttributes.normal!==void 0&&(fe=2),C.morphAttributes.color!==void 0&&(fe=3);let H,N,k,le;if(Z){let Ne=oi[Z];H=Ne.vertexShader,N=Ne.fragmentShader}else{H=x.vertexShader,N=x.fragmentShader;let Ne=a.getVertexShaderStage(x),ht=a.getFragmentShaderStage(x);a.update(x,Ne,ht),k=Ne.id,le=ht.id}let xe=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),oe=R.isInstancedMesh===!0,j=R.isBatchedMesh===!0,J=!!x.map,B=!!x.matcap,Q=!!U,$=Q&&U.isPMREMTexture===!0,X=!!x.aoMap,se=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Ae=!!x.displacementMap,Be=!!x.emissiveMap,$e=!!x.metalnessMap,et=!!x.roughnessMap,ot=x.anisotropy>0,W=x.clearcoat>0,xt=x.diffuseRoughness>0,tt=x.dispersion>0,ct=x.retroreflectivity>0,De=x.iridescence>0,_e=x.sheen>0,ve=x.transmission>0,Ie=ot&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,b=W&&!!x.clearcoatNormalMap,q=W&&!!x.clearcoatRoughnessMap,ge=xt&&!!x.diffuseRoughnessMap,ce=De&&!!x.iridescenceMap,Me=De&&!!x.iridescenceThicknessMap,Pe=_e&&!!x.sheenColorMap,te=_e&&!!x.sheenRoughnessMap,de=!!x.specularMap,be=!!x.specularColorMap,z=!!x.specularIntensityMap,he=ve&&!!x.transmissionMap,ae=ve&&!!x.thicknessMap,Ce=!!x.gradientMap,Te=!!x.alphaMap,Re=x.alphaTest>0,Ve=!!x.alphaHash,je=!!x.extensions,Se=si;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ge=$?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Je={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:N,defines:x.defines,customVertexShaderID:k,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:j,batchingColor:j&&R._colorsTexture!==null,instancing:oe,instancingColor:oe&&R.instanceColor!==null,instancingMorph:oe&&R.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:J,matcap:B,envMap:Q,envMapMode:Q&&U.mapping,envMapPMREM:$,envMapMaxLod:$?Ge.length-1:null,envMapSize:$?Ge[0].width:null,aoMap:X,lightMap:se,bumpMap:pe,normalMap:me,displacementMap:Ae,emissiveMap:Be,normalMapObjectSpace:me&&x.normalMapType===Mu,normalMapTangentSpace:me&&x.normalMapType===dl,packedNormalMap:me&&x.normalMapType===dl&&Dx(x.normalMap.format),metalnessMap:$e,roughnessMap:et,anisotropy:ot,anisotropyMap:Ie,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:xt,diffuseRoughnessMap:ge,dispersion:tt,retroreflection:ct,iridescence:De,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:_e,sheenColorMap:Pe,sheenRoughnessMap:te,specularMap:de,specularColorMap:be,specularIntensityMap:z,transmission:ve,transmissionMap:he,thicknessMap:ae,gradientMap:Ce,opaque:x.transparent===!1&&x.blending===zi&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:Ve,combine:x.combine,mapUv:J&&f(x.map.channel),aoMapUv:X&&f(x.aoMap.channel),lightMapUv:se&&f(x.lightMap.channel),bumpMapUv:pe&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:Ae&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:$e&&f(x.metalnessMap.channel),roughnessMapUv:et&&f(x.roughnessMap.channel),anisotropyMapUv:Ie&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:de&&f(x.specularMap.channel),specularColorMapUv:be&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:he&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:Te&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(me||ot),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(J||Te),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:E.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:J&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===On,flipSided:x.side===Ot,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function S(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)_.push(I),_.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let _=p[x.type],I;if(_){let A=oi[_];I=pl.clone(A.uniforms)}else I=x.uniforms;return I}function v(x,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new Px(i,_,x,s),c.push(I),h.set(_,I)),I}function M(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function Nx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,S,m,g){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:m,group:g},i[e]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=d,y.materialVariant=o(p),y.groupOrder=S,y.renderOrder=p.renderOrder,y.z=m,y.group=g),e++,y}function l(p,f,d,S,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(p,f,d,S,m,g);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):t.push(v)}function c(p,f,d,S,m,g){let y=a(p,f,d,S,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,f){t.length>1&&t.sort(p||Ux),n.length>1&&n.sort(f||id),s.length>1&&s.sort(f||id)}function u(){for(let p=e,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sd,i.set(n,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new we};break;case"SpotLight":t={position:new L,direction:new L,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function Hx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kx(i){let e=new Bx,t=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new lt,o=new lt;function a(c){let h=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,d=0,S=0,m=0,g=0,y=0,v=0,M=0,w=0,T=0,x=0,_=0,I=0,A=0;c.sort(Hx);for(let E=0,F=c.length;E<F;E++){let C=c[E],O=C.color,V=C.intensity,U=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Hi?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*V,u+=O.g*V,p+=O.b*V;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],V);A++}else if(C.isSunLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,ne=t.get(C);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[d]=ne,n.sunShadowMap[d]=Z;let fe=K.getViewportCount();for(let H=0;H<fe;H++)n.sunShadowMatrix[S+H]=K.getMatrix(H),n.sunShadowCascade[S+H]=K._cascadeData[H];S+=fe,d++}n.sun[f]=G,f++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,ne=t.get(C);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(V),G.distance=U,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[y]=G;let K=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,K.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[y]=K.matrix,C.castShadow){let ne=t.get(C);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.spotShadow[y]=ne,n.spotShadowMap[y]=Z,x++}y++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(O).multiplyScalar(V),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=G,v++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let K=C.shadow,ne=t.get(C);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(V),G.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[M]=G,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==M||R.numSunShadows!==d||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==_||R.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=M,R.numSunShadows=d,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=_,R.numLightProbes=A,n.version=zx++)}function l(c,h){let u=0,p=0,f=0,d=0,S=0,m=0,g=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function rd(i){let e=new kx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rd(i),e.set(s,[a])):r>=o.length?(a=new rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Yx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],od=new lt,io=new L,qc=new L;function qx(i,e,t){let n=new Ii,s=new Ee,r=new Ee,o=new Rt,a=new da,l=new fa,c={},h=t.maxTextureSize,u={[Oi]:Ot,[Ot]:Oi,[On]:On},p=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new mt;d.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ye(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(T,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===wa&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ji),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=T.length;C<O;C++){let V=T[C],U=V.shadow;if(U===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();s.multiply(Z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zs){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new An(s.x,s.y,{format:Hi,type:qn,minFilter:un,magFilter:un,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new xi(s.x,s.y,zn),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=gi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Yt,U.map.depthTexture.magFilter=Yt}else V.isPointLight?(U.map=new ro(s.x),U.map.depthTexture=new Tr(s.x,Yn)):(U.map=new An(s.x,s.y),U.map.depthTexture=new xi(s.x,s.y,Yn)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=gi,this.type===qr?(U.map.depthTexture.compareFunction=G?Lc:Dc,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Yt,U.map.depthTexture.magFilter=Yt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,_);let ne=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let fe=0;fe<K;fe++){let H=U.getCamera(fe);if(V.isPointLight){let N=U.camera,k=U.matrix,le=V.distance||N.far;le!==N.far&&(N.far=le,N.updateProjectionMatrix()),io.setFromMatrixPosition(V.matrixWorld),N.position.copy(io),qc.copy(N.position),qc.add(Xx[fe]),N.up.copy(Yx[fe]),N.lookAt(qc),N.updateMatrixWorld(),k.makeTranslation(-io.x,-io.y,-io.z),od.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),U._frustum.setFromProjectionMatrix(od,N.coordinateSystem,N.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(U.map),i.clear());let N=U.getViewport(fe);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),E.viewport(o)}n=U.getFrustum(fe),M(x,_,H,V,ne,this.type)}U.isPointLightShadow!==!0&&this.type===zs&&y(U,_),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,R)};function y(T,x){let _=e.update(S);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new An(s.x,s.y,{format:Hi,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,_,p,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,_,f,S,null)}function v(T,x,_,I){let A=null,R=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=A.uuid,F=x.uuid,C=c[E];C===void 0&&(C={},c[E]=C);let O=C[F];O===void 0&&(O=A.clone(),C[F]=O,x.addEventListener("dispose",w)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,I===zs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let E=i.properties.get(A);E.light=_}return A}function M(T,x,_,I,A,R){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===zs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let C=e.update(T),O=T.material;if(Array.isArray(O)){let V=C.groups;for(let U=0,Z=V.length;U<Z;U++){let G=V[U],K=O[G.materialIndex];if(K&&K.visible){let ne=v(T,K,I,R);T.onBeforeShadow(i,T,x,_,C,ne,G),i.renderBufferDirect(_,null,C,ne,T,G),T.onAfterShadow(i,T,x,_,C,ne,G)}}}else if(O.visible){let V=v(T,O,I,R);T.onBeforeShadow(i,T,x,_,C,V,null),i.renderBufferDirect(_,null,C,V,T,null),T.onAfterShadow(i,T,x,_,C,V,null)}}let F=T.children;for(let C=0,O=F.length;C<O;C++)M(F[C],x,_,I,A,R)}function w(T){T.target.removeEventListener("dispose",w);for(let _ in c){let I=c[_],A=T.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Zx(i,e){function t(){let z=!1,he=new Rt,ae=null,Ce=new Rt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!z&&(i.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Re,Ve,je,Se){Se===!0&&(Te*=je,Re*=je,Ve*=je),he.set(Te,Re,Ve,je),Ce.equals(he)===!1&&(i.clearColor(Te,Re,Ve,je),Ce.copy(he))},reset:function(){z=!1,ae=null,Ce.set(-1,0,0,0)}}}function n(){let z=!1,he=!1,ae=null,Ce=null,Te=null;return{setReversed:function(Re){if(he!==Re){let Ve=e.get("EXT_clip_control");Re?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),he=Re;let je=Te;Te=null,this.setClear(je)}},getReversed:function(){return he},setTest:function(Re){Re?ee(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!z&&(i.depthMask(Re),ae=Re)},setFunc:function(Re){if(he&&(Re=Iu[Re]),Ce!==Re){switch(Re){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Te!==Re&&(Te=Re,he&&(Re=1-Re),i.clearDepth(Re))},reset:function(){z=!1,ae=null,Ce=null,Te=null,he=!1}}}function s(){let z=!1,he=null,ae=null,Ce=null,Te=null,Re=null,Ve=null,je=null,Se=null;return{setTest:function(Ge){z||(Ge?ee(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ge){he!==Ge&&!z&&(i.stencilMask(Ge),he=Ge)},setFunc:function(Ge,Je,Ne){(ae!==Ge||Ce!==Je||Te!==Ne)&&(i.stencilFunc(Ge,Je,Ne),ae=Ge,Ce=Je,Te=Ne)},setOp:function(Ge,Je,Ne){(Re!==Ge||Ve!==Je||je!==Ne)&&(i.stencilOp(Ge,Je,Ne),Re=Ge,Ve=Je,je=Ne)},setLocked:function(Ge){z=Ge},setClear:function(Ge){Se!==Ge&&(i.clearStencil(Ge),Se=Ge)},reset:function(){z=!1,he=null,ae=null,Ce=null,Te=null,Re=null,Ve=null,je=null,Se=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],S=null,m=!1,g=null,y=null,v=null,M=null,w=null,T=null,x=null,_=new we(0,0,0),I=0,A=!1,R=null,E=null,F=null,C=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Z>=2);let K=null,ne={},fe=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),N=new Rt().fromArray(fe),k=new Rt().fromArray(H);function le(z,he,ae,Ce){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(z,Re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ae;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(he+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let xe={};xe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Ss),pe(!1),me(fc),ee(i.CULL_FACE),X(ji);function ee(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function oe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function j(z,he){return p[z]!==he?(i.bindFramebuffer(z,he),p[z]=he,z===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=he),z===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=he),!0):!1}function J(z,he){let ae=d,Ce=!1;if(z){ae=f.get(he),ae===void 0&&(ae=[],f.set(he,ae));let Te=z.textures;if(ae.length!==Te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ve=Te.length;Re<Ve;Re++)ae[Re]=i.COLOR_ATTACHMENT0+Re;ae.length=Te.length,Ce=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ae)}function B(z){return S!==z?(i.useProgram(z),S=z,!0):!1}let Q={[Qi]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Q[nu]=i.MIN,Q[iu]=i.MAX;let $={[su]:i.ZERO,[ru]:i.ONE,[ou]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function X(z,he,ae,Ce,Te,Re,Ve,je,Se,Ge){if(z===ji){m===!0&&(oe(i.BLEND),m=!1);return}if(m===!1&&(ee(i.BLEND),m=!0),z!==Qh){if(z!==g||Ge!==A){if((y!==Qi||w!==Qi)&&(i.blendEquation(i.FUNC_ADD),y=Qi,w=Qi),Ge)switch(z){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",z);break}else switch(z){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",z);break}v=null,M=null,T=null,x=null,_.set(0,0,0),I=0,g=z,A=Ge}return}Te=Te||he,Re=Re||ae,Ve=Ve||Ce,(he!==y||Te!==w)&&(i.blendEquationSeparate(Q[he],Q[Te]),y=he,w=Te),(ae!==v||Ce!==M||Re!==T||Ve!==x)&&(i.blendFuncSeparate($[ae],$[Ce],$[Re],$[Ve]),v=ae,M=Ce,T=Re,x=Ve),(je.equals(_)===!1||Se!==I)&&(i.blendColor(je.r,je.g,je.b,Se),_.copy(je),I=Se),g=z,A=!1}function se(z,he){z.side===On?oe(i.CULL_FACE):ee(i.CULL_FACE);let ae=z.side===Ot;he&&(ae=!ae),pe(ae),z.blending===zi&&z.transparent===!1?X(ji):X(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ce=z.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function me(z){z!==Kh?(ee(i.CULL_FACE),z!==E&&(z===fc?i.cullFace(i.BACK):z===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),E=z}function Ae(z){z!==F&&(U&&i.lineWidth(z),F=z)}function Be(z,he,ae){z?(ee(i.POLYGON_OFFSET_FILL),(C!==he||O!==ae)&&(C=he,O=ae,o.getReversed()&&(he=-he,ae=-ae),i.polygonOffset(he,ae))):oe(i.POLYGON_OFFSET_FILL)}function $e(z){z?ee(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function et(z){z===void 0&&(z=i.TEXTURE0+V-1),K!==z&&(i.activeTexture(z),K=z)}function ot(z,he,ae){ae===void 0&&(K===null?ae=i.TEXTURE0+V-1:ae=K);let Ce=ne[ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},ne[ae]=Ce),(Ce.type!==z||Ce.texture!==he)&&(K!==ae&&(i.activeTexture(ae),K=ae),i.bindTexture(z,he||xe[z]),Ce.type=z,Ce.texture=he)}function W(){let z=ne[K];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ct(){try{i.texSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function De(){try{i.texSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Ie(){try{i.texStorage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function D(){try{i.texStorage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function b(){try{i.texImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function q(){try{i.texImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ge(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function ce(z,he){u[z]!==he&&(i.pixelStorei(z,he),u[z]=he)}function Me(z){N.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),N.copy(z))}function Pe(z){k.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),k.copy(z))}function te(z,he){let ae=c.get(he);ae===void 0&&(ae=new WeakMap,c.set(he,ae));let Ce=ae.get(z);Ce===void 0&&(Ce=i.getUniformBlockIndex(he,z.name),i.uniformBlockBinding(he,Ce,Ce),ae.set(z,Ce))}function de(z,he,ae){let Te=c.get(he).get(z);l[Te]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ne={},p={},l={},f=new WeakMap,d=[],S=null,m=!1,g=null,y=null,v=null,M=null,w=null,T=null,x=null,_=new we(0,0,0),I=0,A=!1,R=null,E=null,F=null,C=null,O=null,N.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:oe,bindFramebuffer:j,drawBuffers:J,useProgram:B,setBlending:X,setMaterial:se,setFlipSided:pe,setCullFace:me,setLineWidth:Ae,setPolygonOffset:Be,setScissorTest:$e,activeTexture:et,bindTexture:ot,unbindTexture:W,compressedTexImage2D:xt,compressedTexImage3D:tt,texImage2D:b,texImage3D:q,pixelStorei:ce,getParameter:ge,updateUBOMapping:te,uniformBlockBinding:de,texStorage2D:Ie,texStorage3D:D,texSubImage2D:ct,texSubImage3D:De,compressedTexSubImage2D:_e,compressedTexSubImage3D:ve,scissor:Me,viewport:Pe,reset:be}}function $x(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,S=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return m?new OffscreenCanvas(D,b):mr("canvas")}function y(D,b,q){let ge=1,ce=Ie(D);if((ce.width>q||ce.height>q)&&(ge=q/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Me=Math.floor(ge*ce.width),Pe=Math.floor(ge*ce.height);p===void 0&&(p=g(Me,Pe));let te=b?g(Me,Pe):p;return te.width=Me,te.height=Pe,te.getContext("2d").drawImage(D,0,0,Me,Pe),Ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Pe+")."),te}else return"data"in D&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function v(D){return D.generateMipmaps}function M(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,b,q,ge,ce,Me=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pe;ge&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=b;if(b===i.RED&&(q===i.FLOAT&&(te=i.R32F),q===i.HALF_FLOAT&&(te=i.R16F),q===i.UNSIGNED_BYTE&&(te=i.R8),q===i.UNSIGNED_SHORT&&Pe&&(te=Pe.R16_EXT),q===i.SHORT&&Pe&&(te=Pe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.R8UI),q===i.UNSIGNED_SHORT&&(te=i.R16UI),q===i.UNSIGNED_INT&&(te=i.R32UI),q===i.BYTE&&(te=i.R8I),q===i.SHORT&&(te=i.R16I),q===i.INT&&(te=i.R32I)),b===i.RG&&(q===i.FLOAT&&(te=i.RG32F),q===i.HALF_FLOAT&&(te=i.RG16F),q===i.UNSIGNED_BYTE&&(te=i.RG8),q===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RG16_EXT),q===i.SHORT&&Pe&&(te=Pe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RG8UI),q===i.UNSIGNED_SHORT&&(te=i.RG16UI),q===i.UNSIGNED_INT&&(te=i.RG32UI),q===i.BYTE&&(te=i.RG8I),q===i.SHORT&&(te=i.RG16I),q===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RGB8UI),q===i.UNSIGNED_SHORT&&(te=i.RGB16UI),q===i.UNSIGNED_INT&&(te=i.RGB32UI),q===i.BYTE&&(te=i.RGB8I),q===i.SHORT&&(te=i.RGB16I),q===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),q===i.UNSIGNED_INT&&(te=i.RGBA32UI),q===i.BYTE&&(te=i.RGBA8I),q===i.SHORT&&(te=i.RGBA16I),q===i.INT&&(te=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RGB16_EXT),q===i.SHORT&&Pe&&(te=Pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),b===i.RGBA){let de=Me?pr:ft.getTransfer(ce);q===i.FLOAT&&(te=i.RGBA32F),q===i.HALF_FLOAT&&(te=i.RGBA16F),q===i.UNSIGNED_BYTE&&(te=de===vt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Pe&&(te=Pe.RGBA16_EXT),q===i.SHORT&&Pe&&(te=Pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(D,b){let q;return D?b===null||b===Yn||b===ts?q=i.DEPTH24_STENCIL8:b===zn?q=i.DEPTH32F_STENCIL8:b===ks&&(q=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===ts?q=i.DEPTH_COMPONENT24:b===zn?q=i.DEPTH_COMPONENT32F:b===ks&&(q=i.DEPTH_COMPONENT16),q}function _(D,b){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Yt&&D.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function I(D){let b=new WeakRef(D);n.get(D).__ref=b,d.add(b),S.register(D,b,b)}function A(D){let b=n.get(D).__ref;b!==void 0&&(d.delete(b),S.unregister(b))}function R(D){F(D.target)}function E(D){C(D.target)}function F(D){D.removeEventListener("dispose",R),A(D),V(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function C(D){D.removeEventListener("dispose",E),A(D),Z(D)}function O(){for(let D of d){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):F(b))}d.clear(),u.clear()}function V(D){let b=n.get(D);if(b.__webglInit===void 0)return;let q=D.source,ge=f.get(q);if(ge){let ce=ge[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(D),Object.keys(ge).length===0&&f.delete(q)}n.remove(D)}function U(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let q=D.source,ge=f.get(q);delete ge[b.__cacheKey],o.memory.textures--}function Z(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&F(q),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let Me=0;Me<b.__webglFramebuffer[ce].length;Me++)i.deleteFramebuffer(b.__webglFramebuffer[ce][Me]);else i.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ce]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ge=D.textures;for(let ce=0,Me=ge.length;ce<Me;ce++){let Pe=n.get(ge[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(ge[ce])}n.remove(D)}let G=0;function K(){G=0}function ne(){return G}function fe(D){G=D}function H(){let D=G;return D>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function N(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function k(D,b){let q=n.get(D);if(D.isVideoTexture&&_e(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let ge=D.image;if(ge===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{se(q,D,b);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function le(D,b){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){se(q,D,b);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function xe(D,b){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){se(q,D,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function ee(D,b){let q=n.get(D);if(D.version>0&&q.__version!==D.version){pe(q,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let oe={[pn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},j={[Yt]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},J={[Eu]:i.NEVER,[Nc]:i.ALWAYS,[bu]:i.LESS,[Dc]:i.LEQUAL,[wu]:i.EQUAL,[Lc]:i.GEQUAL,[Tu]:i.GREATER,[Au]:i.NOTEQUAL};function B(D,b){if(b.type===zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===Ra||b.magFilter===Jr||b.magFilter===yi||b.minFilter===un||b.minFilter===Ra||b.minFilter===Jr||b.minFilter===yi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,oe[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,oe[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,oe[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,j[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Yt||b.minFilter!==Jr&&b.minFilter!==yi||b.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(D,b){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",R),I(b));let ge=b.source,ce=f.get(ge);ce===void 0&&(ce={},f.set(ge,ce));let Me=N(b);if(Me!==D.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ce[Me].usedTimes++;let Pe=ce[D.__cacheKey];Pe!==void 0&&(ce[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(b)),D.__cacheKey=Me,D.__webglTexture=ce[Me].texture}return q}function $(D,b,q){return Math.floor(Math.floor(D/q)/b)}function X(D,b,q,ge){let Me=D.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,ge,b.data);else{Me.sort((z,he)=>z.start-he.start);let Pe=0;for(let z=1;z<Me.length;z++){let he=Me[Pe],ae=Me[z],Ce=he.start+he.count,Te=$(ae.start,b.width,4),Re=$(he.start,b.width,4);ae.start<=Ce+1&&Te===Re&&$(ae.start+ae.count-1,b.width,4)===Te?he.count=Math.max(he.count,ae.start+ae.count-he.start):(++Pe,Me[Pe]=ae)}Me.length=Pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let z=0,he=Me.length;z<he;z++){let ae=Me[z],Ce=Math.floor(ae.start/4),Te=Math.ceil(ae.count/4),Re=Ce%b.width,Ve=Math.floor(Ce/b.width),je=Te,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ve,je,Se,q,ge,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function se(D,b,q){let ge=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=i.TEXTURE_3D);let ce=Q(D,b),Me=b.source;t.bindTexture(ge,D.__webglTexture,i.TEXTURE0+q);let Pe=n.get(Me);if(Me.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Se=ft.getPrimaries(ft.workingColorSpace),Ge=b.colorSpace===$n?null:ft.getPrimaries(b.colorSpace),Je=b.colorSpace===$n||Se===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let de=y(b.image,!1,s.maxTextureSize);de=ve(b,de);let be=r.convert(b.format,b.colorSpace),z=r.convert(b.type),he=T(b.internalFormat,be,z,b.normalized,b.colorSpace,b.isVideoTexture);B(ge,b);let ae,Ce=b.mipmaps,Te=b.isVideoTexture!==!0,Re=Pe.__version===void 0||ce===!0,Ve=Me.dataReady,je=_(b,de);if(b.isDepthTexture)he=x(b.format===vi,b.type),Re&&(Te?t.texStorage2D(i.TEXTURE_2D,1,he,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,he,de.width,de.height,0,be,z,null));else if(b.isDataTexture)if(Ce.length>0){Te&&Re&&t.texStorage2D(i.TEXTURE_2D,je,he,Ce[0].width,Ce[0].height);for(let Se=0,Ge=Ce.length;Se<Ge;Se++)ae=Ce[Se],Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ae.width,ae.height,be,z,ae.data):t.texImage2D(i.TEXTURE_2D,Se,he,ae.width,ae.height,0,be,z,ae.data);b.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(i.TEXTURE_2D,je,he,de.width,de.height),Ve&&X(b,de,be,z)):t.texImage2D(i.TEXTURE_2D,0,he,de.width,de.height,0,be,z,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,he,Ce[0].width,Ce[0].height,de.depth);for(let Se=0,Ge=Ce.length;Se<Ge;Se++)if(ae=Ce[Se],b.format!==Zn)if(be!==null)if(Te){if(Ve)if(b.layerUpdates.size>0){let Je=Xc(ae.width,ae.height,b.format,b.type);for(let Ne of b.layerUpdates){let ht=ae.data.subarray(Ne*Je/ae.data.BYTES_PER_ELEMENT,(Ne+1)*Je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ne,ae.width,ae.height,1,be,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,de.depth,be,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,ae.width,ae.height,de.depth,0,ae.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,de.depth,be,z,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,ae.width,ae.height,de.depth,0,be,z,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(i.TEXTURE_2D,je,he,Ce[0].width,Ce[0].height);for(let Se=0,Ge=Ce.length;Se<Ge;Se++)ae=Ce[Se],b.format!==Zn?be!==null?Te?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,ae.width,ae.height,be,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,ae.width,ae.height,0,ae.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ae.width,ae.height,be,z,ae.data):t.texImage2D(i.TEXTURE_2D,Se,he,ae.width,ae.height,0,be,z,ae.data)}else if(b.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,he,de.width,de.height,de.depth),Ve)if(b.layerUpdates.size>0){let Se=Xc(de.width,de.height,b.format,b.type);for(let Ge of b.layerUpdates){let Je=de.data.subarray(Ge*Se/de.data.BYTES_PER_ELEMENT,(Ge+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,de.width,de.height,1,be,z,Je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,z,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,de.width,de.height,de.depth,0,be,z,de.data);else if(b.isData3DTexture)Te?(Re&&t.texStorage3D(i.TEXTURE_3D,je,he,de.width,de.height,de.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,z,de.data)):t.texImage3D(i.TEXTURE_3D,0,he,de.width,de.height,de.depth,0,be,z,de.data);else if(b.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(i.TEXTURE_2D,je,he,de.width,de.height);else{let Se=de.width,Ge=de.height;for(let Je=0;Je<je;Je++)t.texImage2D(i.TEXTURE_2D,Je,he,Se,Ge,0,be,z,null),Se>>=1,Ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),de.parentNode!==Se){Se.appendChild(de),u.add(b),Se.onpaint=Ge=>{let Je=Ge.changedElements;for(let Ne of u)Je.includes(Ne.image)&&(Ne.needsUpdate=!0)},Se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let Je=i.RGBA,Ne=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Ne,ht,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Te&&Re){let Se=Ie(Ce[0]);t.texStorage2D(i.TEXTURE_2D,je,he,Se.width,Se.height)}for(let Se=0,Ge=Ce.length;Se<Ge;Se++)ae=Ce[Se],Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,be,z,ae):t.texImage2D(i.TEXTURE_2D,Se,he,be,z,ae);b.generateMipmaps=!1}else if(Te){if(Re){let Se=Ie(de);t.texStorage2D(i.TEXTURE_2D,je,he,Se.width,Se.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,z,de)}else t.texImage2D(i.TEXTURE_2D,0,he,be,z,de);v(b)&&b.mipmapsAutoUpdate===!0&&M(ge),Pe.__version=Me.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function pe(D,b,q){if(b.image.length!==6)return;let ge=Q(D,b),ce=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let Me=n.get(ce);if(ce.version!==Me.__version||ge===!0){t.activeTexture(i.TEXTURE0+q);let Pe=ft.getPrimaries(ft.workingColorSpace),te=b.colorSpace===$n?null:ft.getPrimaries(b.colorSpace),de=b.colorSpace===$n||Pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,he=[];for(let Ne=0;Ne<6;Ne++)!be&&!z?he[Ne]=y(b.image[Ne],!0,s.maxCubemapSize):he[Ne]=z?b.image[Ne].image:b.image[Ne],he[Ne]=ve(b,he[Ne]);let ae=he[0],Ce=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),Re=T(b.internalFormat,Ce,Te,b.normalized,b.colorSpace),Ve=b.isVideoTexture!==!0,je=Me.__version===void 0||ge===!0,Se=ce.dataReady,Ge=_(b,ae);B(i.TEXTURE_CUBE_MAP,b);let Je;if(b.isDepthTexture){if(Re=x(b.format===vi,b.type),je)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ae.width,ae.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,ae.width,ae.height,0,Ce,Te,null)}else if(be){Ve&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Re,ae.width,ae.height);for(let Ne=0;Ne<6;Ne++){Je=he[Ne].mipmaps;for(let ht=0;ht<Je.length;ht++){let bt=Je[ht];b.format!==Zn?Ce!==null?Ve?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,bt.width,bt.height,Ce,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Re,bt.width,bt.height,0,bt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,bt.width,bt.height,Ce,Te,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Re,bt.width,bt.height,0,Ce,Te,bt.data)}}}else{if(Je=b.mipmaps,Ve&&je){Je.length>0&&Ge++;let Ne=Ie(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Re,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(z){Ve?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,he[Ne].width,he[Ne].height,Ce,Te,he[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,he[Ne].width,he[Ne].height,0,Ce,Te,he[Ne].data);for(let ht=0;ht<Je.length;ht++){let At=Je[ht].image[Ne].image;Ve?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,At.width,At.height,Ce,Te,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Re,At.width,At.height,0,Ce,Te,At.data)}}else{Ve?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ce,Te,he[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Re,Ce,Te,he[Ne]);for(let ht=0;ht<Je.length;ht++){let bt=Je[ht];Ve?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,Ce,Te,bt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Re,Ce,Te,bt.image[Ne])}}}v(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function me(D,b,q,ge,ce,Me){let Pe=r.convert(q.format,q.colorSpace),te=r.convert(q.type),de=T(q.internalFormat,Pe,te,q.normalized,q.colorSpace),be=n.get(b),z=n.get(q);if(z.__renderTarget=b,!be.__hasExternalTextures){let he=Math.max(1,b.width>>Me),ae=Math.max(1,b.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,de,he,ae,b.depth,0,Pe,te,null):t.texImage2D(ce,Me,de,he,ae,0,Pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),De(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ce,z.__webglTexture,0,ct(b)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ce,z.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(D,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let ge=b.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,Me=x(b.stencilBuffer,ce),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(b),Me,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(b),Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,D)}else{let ge=b.textures;for(let ce=0;ce<ge.length;ce++){let Me=ge[ce],Pe=r.convert(Me.format,Me.colorSpace),te=r.convert(Me.type),de=T(Me.internalFormat,Pe,te,Me.normalized,Me.colorSpace);De(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(b),de,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(b),de,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,de,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(D,b,q){let ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(b.depthTexture);ce.__renderTarget=b;let Me=ge?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||Me.width!==b.width||Me.height!==b.height)&&(Me.width=b.width,Me.height=b.height,b.depthTexture.needsUpdate=!0),ge?ee(b.depthTexture,0):k(b.depthTexture,0);let Pe=ce.__webglTexture,te=ct(b),de=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,be=b.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)De(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,de,Pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,de,Pe,0);else if(b.depthTexture.format===vi)De(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,de,Pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,de,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(D){let b=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let ge=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=ge}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let ge=0;ge<6;ge++)Be(b.__webglFramebuffer[ge],D,ge);else D.texture.mipmaps.length>0?Be(b.__webglFramebuffer[0],D,0):Be(b.__webglFramebuffer,D,0);else if(q){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=i.createRenderbuffer(),Ae(b.__webglDepthbuffer[ge],D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ae(b.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(D,b,q){let ge=n.get(D);b!==void 0&&me(ge.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&$e(D)}function ot(D){let b=D.texture,q=n.get(D),ge=n.get(b);D.addEventListener("dispose",E),I(D);let ce=D.textures,Me=D.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=b.version,o.memory.textures++),Me){q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps.length>0){q.__webglFramebuffer[te]=[];for(let de=0;de<b.mipmaps.length;de++)q.__webglFramebuffer[te][de]=i.createFramebuffer()}else q.__webglFramebuffer[te]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)q.__webglFramebuffer[te]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let te=0,de=ce.length;te<de;te++){let be=n.get(ce[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&De(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let te=0;te<ce.length;te++){let de=ce[te];q.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[te]);let be=r.convert(de.format,de.colorSpace),z=r.convert(de.type),he=T(de.internalFormat,be,z,de.normalized,de.colorSpace,D.isXRRenderTarget===!0),ae=ct(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,he,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,q.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),B(i.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)me(q.__webglFramebuffer[te][de],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,de);else me(q.__webglFramebuffer[te],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);v(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let te=0,de=ce.length;te<de;te++){let be=ce[te],z=n.get(be),he=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,z.__webglTexture),B(he,be),me(q.__webglFramebuffer,D,be,i.COLOR_ATTACHMENT0+te,he,0),v(be)&&M(he)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ge.__webglTexture),B(te,b),b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)me(q.__webglFramebuffer[de],D,b,i.COLOR_ATTACHMENT0,te,de);else me(q.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,te,0);v(b)?M(te):b.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&$e(D)}function W(D){let b=D.textures;for(let q=0,ge=b.length;q<ge;q++){let ce=b[q];if(v(ce)&&ce.mipmapsAutoUpdate===!0){let Me=w(D),Pe=n.get(ce).__webglTexture;t.bindTexture(Me,Pe),M(Me),t.unbindTexture()}}}let xt=[];function tt(D){if(D.samples>0){if(De(D)===!1){let b=D.textures,q=D.width,ge=D.height,ce=i.COLOR_BUFFER_BIT,Me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(D),te=b.length>1;if(te)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let be=0;be<b.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);let z=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,q,ge,0,0,q,ge,ce,i.NEAREST),l===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&xt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);let z=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ct(D){return Math.min(s.maxSamples,D.samples)}function De(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _e(D){let b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function ve(D,b){let q=D.colorSpace,ge=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==fr&&q!==$n&&(ft.getTransfer(q)===vt?(ge!==Zn||ce!==mn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",q)),b}function Ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=K,this.getTextureUnits=ne,this.setTextureUnits=fe,this.setTexture2D=k,this.setTexture2DArray=le,this.setTexture3D=xe,this.setTextureCube=ee,this.rebindTextures=et,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=De,this.dispose=O}function Jx(i,e){function t(n,s=$n){let r,o=ft.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Zn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===La)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===eo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Ba||n===Oa||n===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===ka||n===Ga||n===Va||n===Wa||n===to||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===ka)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===qa||n===Za||n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===no||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,S=typeof XRWebGLBinding<"u",m=new eh,g={},y=t.getContextAttributes(),v=null,M=null,w=[],T=[],x=new Ee,_=null,I=null,A=new nn;A.viewport=new Rt;let R=new nn;R.viewport=new Rt;let E=[A,R],F=new ba,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let k=w[N];return k===void 0&&(k=new As,w[N]=k),k.getTargetRaySpace()},this.getControllerGrip=function(N){let k=w[N];return k===void 0&&(k=new As,w[N]=k),k.getGripSpace()},this.getHand=function(N){let k=w[N];return k===void 0&&(k=new As,w[N]=k),k.getHandSpace()};function V(N){let k=T.indexOf(N.inputSource);if(k===-1)return;let le=w[k];le!==void 0&&(le.update(N.inputSource,N.frame,c||o),le.dispatchEvent({type:N.type,data:N.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let N=0;N<w.length;N++){let k=T[N];k!==null&&(T[N]=null,w[N].disconnect(k))}C=null,O=null,m.reset();for(let N in g)delete g[N];if(e.setRenderTarget(v),f=null,p=null,u=null,s=null,M=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),I!==null){let N=I.camera;N.fov=I.fov,N.zoom=I.zoom,N.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,xe=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?vi:gi,xe=y.stencil?ts:Yn);let oe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(oe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new An(p.textureWidth,p.textureHeight,{format:Zn,type:mn,depthTexture:new xi(p.textureWidth,p.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new An(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(N){for(let k=0;k<N.removed.length;k++){let le=N.removed[k],xe=T.indexOf(le);xe>=0&&(T[xe]=null,w[xe].disconnect(le))}for(let k=0;k<N.added.length;k++){let le=N.added[k],xe=T.indexOf(le);if(xe===-1){for(let oe=0;oe<w.length;oe++)if(oe>=T.length){T.push(le),xe=oe;break}else if(T[oe]===null){T[oe]=le,xe=oe;break}if(xe===-1)break}let ee=w[xe];ee&&ee.connect(le)}}function G(N,k){k===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(k.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let k=N.near,le=N.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(le=m.depthFar)),F.near=R.near=A.near=k,F.far=R.far=A.far=le,(C!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,O=F.far),F.layers.mask=N.layers.mask|6,A.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let xe=N.parent,ee=F.cameras;G(F,xe);for(let oe=0;oe<ee.length;oe++)G(ee[oe],xe);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&N.isPerspectiveCamera&&(I={camera:N,fov:N.fov,zoom:N.zoom}),K(N,F,xe)};function K(N,k,le){le===null?N.matrix.copy(k.matrixWorld):(N.matrix.copy(le.matrixWorld),N.matrix.invert(),N.matrix.multiply(k.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ws*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(N){l=N,p!==null&&(p.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(N){return g[N]};let ne=null;function fe(N,k){if(h=k.getViewerPose(c||o),d=k,h!==null){let le=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let xe=!1;le.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let J=0;J<le.length;J++){let B=le[J],Q=null;if(f!==null)Q=f.getViewport(B);else{let X=u.getViewSubImage(p,B);Q=X.viewport,J===0&&(e.setRenderTargetTextures(M,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(M))}let $=E[J];$===void 0&&($=new nn,$.layers.enable(J),$.viewport=new Rt,E[J]=$),$.matrix.fromArray(B.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(B.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),J===0&&(F.matrix.copy($.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push($)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let J=u.getDepthInformation(le[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(ee&&ee.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let J=0;J<le.length;J++){let B=le[J].camera;if(B){let Q=g[B];Q||(Q=new Ar,g[B]=Q);let $=u.getCameraImage(B);Q.sourceTexture=$}}}}for(let le=0;le<w.length;le++){let xe=T[le],ee=w[le];xe!==null&&ee!==void 0&&ee.update(xe,k,c||o)}ne&&ne(N,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),d=null}let H=new ad;H.setAnimationLoop(fe),this.setAnimationLoop=function(N){ne=N},this.dispose=function(){}}},Qx=new lt,xd=new Qe;xd.set(-1,0,0,0,1,0,0,0,1);function e_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ot&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ot&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ot&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,e,t,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(d(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let v=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,x=M.length;T<x;T++){let _=M[T];if(Array.isArray(_))for(let I=0,A=_.length;I<A;I++)h(_[I],T,I,w);else h(_,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,w){if(p(y,v,M,w)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let _=0;for(let I=0;I<x.length;I++){let A=x[I],R=S(A,!0);u(A,y.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function p(y,v,M,w){let T=y.value,x=v+"_"+M;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let _=w[x],I=!1;for(let A=0;A<T.length;A++)f(T[A],_,A)===!0&&(I=!0);return I}return f(T,w,x)}function f(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let w=v[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let v=y.uniforms,M=0,w=16;for(let x=0,_=v.length;x<_;x++){let I=Array.isArray(v[x])?v[x]:[v[x]];for(let A=0,R=I.length;A<R;A++){let E=I[A],F=Array.isArray(E.value)?E.value:[E.value],C=Array.isArray(v[x])||Array.isArray(E.value),O=M;for(let U=0,Z=F.length;U<Z;U++){let G=F[U],K=S(G,C),ne=M%w,fe=ne%K.boundary,H=ne+fe;M+=fe,H!==0&&w-H<K.storage&&(M+=w-H),U===0&&(O=M),M+=K.storage}let V=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new V((M-O)/Float32Array.BYTES_PER_ELEMENT),E.__offset=O}}let T=M%w;return T>0&&(M+=w-T),y.__size=M,y.__cache={},this}function S(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function i_(){return ri===null&&(ri=new Er(n_,16,16,Hi,qn),ri.name="DFG_LUT",ri.minFilter=un,ri.magFilter=un,ri.wrapS=ei,ri.wrapT=ei,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var xl=class{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let S=f,m=new Set([Ua,Na,La]),g=new Set([mn,Yn,ks,ts,Pa,Ia]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,T=null,x=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,E=null,F=null,C=null,O=null;this._outputColorSpace=at;let V=0,U=0,Z=null,G=-1,K=null,ne=new Rt,fe=new Rt,H=null,N=new we(0),k=0,le=t.width,xe=t.height,ee=1,oe=null,j=null,J=new Rt(0,0,le,xe),B=new Rt(0,0,le,xe),Q=!1,$=new Ii,X=new ta,se=!1,pe=!1,me=new lt,Ae=new L,Be=new Rt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ot(){return Z===null?ee:1}let W=n;function xt(P,Y){return t.getContext(P,Y)}let tt,ct,De,_e,ve,Ie,D,b,q,ge,ce,Me,Pe,te,de,be,z,he,ae,Ce,Te,Re,Ve;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),W===null){let Y="webgl2";if(W=xt(Y,P),W===null)throw xt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(P){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ke("WebGLRenderer: "+P.message),P}function je(){tt=new pg(W),tt.init(),Te=new Jx(W,tt),ct=new ig(W,tt,e,Te),De=new Zx(W,tt),ct.reversedDepthBuffer&&p&&De.buffers.depth.setReversed(!0),F=W.createFramebuffer(),C=W.createFramebuffer(),O=W.createFramebuffer(),_e=new xg(W),ve=new Nx,Ie=new $x(W,tt,De,ve,ct,Te,_e),D=new fg(A),b=new yp(W),Re=new tg(W,b),q=new mg(W,b,_e,Re),ge=new yg(W,q,b,Re,_e),he=new _g(W,ct,Ie),de=new sg(ve),ce=new Lx(A,D,tt,ct,Re,de),Me=new e_(A,ve),Pe=new Fx,te=new Gx(tt),z=new eg(A,D,De,ge,d,l),be=new qx(A,ge,ct),Ve=new t_(W,_e,ct,De),ae=new ng(W,tt,_e),Ce=new gg(W,tt,_e),_e.programs=ce.programs,A.capabilities=ct,A.extensions=tt,A.properties=ve,A.renderLists=Pe,A.shadowMap=be,A.state=De,A.info=_e}S!==mn&&(I=new Mg(S,t.width,t.height,a,s,r));let Se=new th(A,W);this.xr=Se,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(P){P!==void 0&&(ee=P,this.setSize(le,xe,!1))},this.getSize=function(P){return P.set(le,xe)},this.setSize=function(P,Y,ue=!0){if(Se.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}le=P,xe=Y,t.width=Math.floor(P*ee),t.height=Math.floor(Y*ee),ue===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(le*ee,xe*ee).floor()},this.setDrawingBufferSize=function(P,Y,ue){le=P,xe=Y,ee=ue,t.width=Math.floor(P*ue),t.height=Math.floor(Y*ue),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(S===mn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ne)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,Y,ue,ie){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,Y,ue,ie),De.viewport(ne.copy(J).multiplyScalar(ot()).round())},this.getScissor=function(P){return P.copy(B)},this.setScissor=function(P,Y,ue,ie){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,Y,ue,ie),De.scissor(fe.copy(B).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(P){De.setScissorTest(Q=P)},this.setOpaqueSort=function(P){oe=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,ue=!0){let ie=0;if(P){let re=!1;if(Z!==null){let Fe=Z.texture.format;re=m.has(Fe)}if(re){let Fe=Z.texture.type,We=g.has(Fe),Ue=z.getClearColor(),ze=z.getClearAlpha(),qe=Ue.r,nt=Ue.g,ut=Ue.b;We?(y[0]=qe,y[1]=nt,y[2]=ut,y[3]=ze,W.clearBufferuiv(W.COLOR,0,y)):(v[0]=qe,v[1]=nt,v[2]=ut,v[3]=ze,W.clearBufferiv(W.COLOR,0,v))}else ie|=W.COLOR_BUFFER_BIT}Y&&(ie|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),E=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),z.dispose(),Pe.dispose(),te.dispose(),Ie.dispose(),ve.dispose(),D.dispose(),ge.dispose(),q.dispose(),Re.dispose(),Ve.dispose(),ce.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Mn),Se.removeEventListener("sessionend",Ut),Jt.stop()};function Ge(P){P.preventDefault(),gr("WebGLRenderer: Context Lost."),R=!0}function Je(){gr("WebGLRenderer: Context Restored."),R=!1;let P=_e.autoReset,Y=be.enabled,ue=be.autoUpdate,ie=be.needsUpdate,re=be.type;je(),_e.autoReset=P,be.enabled=Y,be.autoUpdate=ue,be.needsUpdate=ie,be.type=re}function Ne(P){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ht(P){let Y=P.target;Y.removeEventListener("dispose",ht),bt(Y)}function bt(P){At(P),ve.remove(P)}function At(P){let Y=ve.get(P).programs;Y!==void 0&&(Y.forEach(function(ue){ce.releaseProgram(ue)}),P.isShaderMaterial&&ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ue,ie,re,Fe){Y===null&&(Y=$e);let We=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ue=lo(P,Y,ue,ie,re);De.setMaterial(ie,We);let ze=ue.index,qe=1;if(ie.wireframe===!0){if(ze=q.getWireframeAttribute(ue),ze===void 0)return;qe=2}let nt=ue.drawRange,ut=ue.attributes.position,Xe=nt.start*qe,dt=(nt.start+nt.count)*qe;Fe!==null&&(Xe=Math.max(Xe,Fe.start*qe),dt=Math.min(dt,(Fe.start+Fe.count)*qe)),ze!==null?(Xe=Math.max(Xe,0),dt=Math.min(dt,ze.count)):ut!=null&&(Xe=Math.max(Xe,0),dt=Math.min(dt,ut.count));let Ft=dt-Xe;if(Ft<0||Ft===1/0)return;Re.setup(re,ie,Ue,ue,ze);let wt,Et=ae;if(ze!==null&&(wt=b.get(ze),Et=Ce,Et.setIndex(wt)),re.isMesh)ie.wireframe===!0?(De.setLineWidth(ie.wireframeLinewidth*ot()),Et.setMode(W.LINES)):Et.setMode(W.TRIANGLES);else if(re.isLine){let jt=ie.linewidth;jt===void 0&&(jt=1),De.setLineWidth(jt*ot()),re.isLineSegments?Et.setMode(W.LINES):re.isLineLoop?Et.setMode(W.LINE_LOOP):Et.setMode(W.LINE_STRIP)}else re.isPoints?Et.setMode(W.POINTS):re.isSprite&&Et.setMode(W.TRIANGLES);if(re.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let jt=re._multiDrawStarts,Ye=re._multiDrawCounts,cn=re._multiDrawCount,_t=ze?b.get(ze).bytesPerElement:1,Gi=ve.get(ie).currentProgram.getUniforms();for(let Qt=0;Qt<cn;Qt++)Gi.setValue(W,"_gl_DrawID",Qt),Et.render(jt[Qt]/_t,Ye[Qt])}else if(re.isInstancedMesh)Et.renderInstances(Xe,Ft,re.count);else if(ue.isInstancedBufferGeometry){let jt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ye=Math.min(ue.instanceCount,jt);Et.renderInstances(Xe,Ft,Ye)}else Et.render(Xe,Ft)};function fn(P,Y,ue,ie){E!==null&&P.isNodeMaterial&&E.setObject(ie,P),se===!0&&de.setState(P,ue,!1),P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=Ot,P.needsUpdate=!0,jn(P,Y,ie),P.side=Oi,P.needsUpdate=!0,jn(P,Y,ie),P.side=On):jn(P,Y,ie)}this.compile=function(P,Y,ue=null){ue===null&&(ue=P),E!==null&&E.renderStart(P,Y,ue),T=te.get(ue),T.init(Y),_.push(T),ue.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(T.pushLight(re),re.castShadow&&T.pushShadow(re))}),P!==ue&&P.traverseVisible(function(re){re.isLight&&re.layers.test(Y.layers)&&(T.pushLight(re),re.castShadow&&T.pushShadow(re))}),T.setupLights(),E!==null&&E.updateLights(T.state.lightsArray),pe=this.localClippingEnabled,se=de.init(this.clippingPlanes,pe),se===!0&&de.setGlobalState(this.clippingPlanes,Y),E!==null&&be.render(T.state.shadowsArray,ue,Y);let ie=new Set;return P.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let Ue=Fe[We];fn(Ue,ue,Y,re),ie.add(Ue)}else fn(Fe,ue,Y,re),ie.add(Fe)}),T=_.pop(),E!==null&&E.renderEnd(),ie},this.compileAsync=function(P,Y,ue=null){let ie=this.compile(P,Y,ue);return new Promise(re=>{function Fe(){if(ie.forEach(function(We){let ze=ve.get(We).currentProgram;(ze===void 0||ze.isReady())&&ie.delete(We)}),ie.size===0){re(P);return}setTimeout(Fe,10)}tt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let St=null;function Nt(P){St&&St(P)}function Mn(){Jt.stop()}function Ut(){Jt.start()}let Jt=new ad;Jt.setAnimationLoop(Nt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(P){St=P,Se.setAnimationLoop(P),P===null?Jt.stop():Jt.start()},Se.addEventListener("sessionstart",Mn),Se.addEventListener("sessionend",Ut),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;E!==null&&E.renderStart(P,Y);let ue=Se.enabled===!0&&Se.isPresenting===!0,ie=I!==null&&(Z===null||ue)&&I.begin(A,Z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Y),Y=Se.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,Y,Z),T=te.get(P,_.length),T.init(Y),T.state.textureUnits=Ie.getTextureUnits(),_.push(T),me.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?X.setFromArrayCamera(Y):$.setFromProjectionMatrix(me,Un,Y.reversedDepth),pe=this.localClippingEnabled,se=de.init(this.clippingPlanes,pe),w=Pe.get(P,x.length),w.init(),x.push(w),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let We=A.xr.getDepthSensingMesh();We!==null&&ai(We,Y,-1/0,A.sortObjects)}ai(P,Y,0,A.sortObjects),w.finish(),E!==null&&E.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(oe,j),et=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,et&&z.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),se===!0&&de.beginShadows();let re=T.state.shadowsArray;if(be.render(re,P,Y),se===!0&&de.endShadows(),(ie&&I.hasRenderPass())===!1){let We=w.opaque,Ue=w.transmissive;if(T.setupLights(),Y.isArrayCamera){let ze=Y.cameras;if(Ue.length>0)for(let qe=0,nt=ze.length;qe<nt;qe++){let ut=ze[qe];Kn(We,Ue,P,ut)}et&&z.render(P);for(let qe=0,nt=ze.length;qe<nt;qe++){let ut=ze[qe];Kt(w,P,ut,ut.viewport)}}else Ue.length>0&&Kn(We,Ue,P,Y),et&&z.render(P),Kt(w,P,Y)}Z!==null&&U===0&&(Ie.updateMultisampleRenderTarget(Z),Ie.updateRenderTargetMipmap(Z)),ie&&I.end(A),P.isScene===!0&&P.onAfterRender(A,P,Y),Re.resetDefaultState(),G=-1,K=null,_.pop(),_.length>0?(T=_[_.length-1],Ie.setTextureUnits(T.state.textureUnits),se===!0&&de.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,E!==null&&E.renderEnd()};function ai(P,Y,ue,ie){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ue=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){let We=Y.isArrayCamera?X:$;if(!P.frustumCulled||P.intersectsFrustum(We)){ie&&Be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(me);let Ue=ge.update(P),ze=P.material;ze.visible&&w.push(P,Ue,ze,ue,Be.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){let We=Y.isArrayCamera?X:$;if(!P.frustumCulled||P.intersectsFrustum(We)){let Ue=ge.update(P),ze=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Be.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Be.copy(Ue.boundingSphere.center)),Be.applyMatrix4(P.matrixWorld).applyMatrix4(me)),Array.isArray(ze)){let qe=Ue.groups;for(let nt=0,ut=qe.length;nt<ut;nt++){let Xe=qe[nt],dt=ze[Xe.materialIndex];dt&&dt.visible&&w.push(P,Ue,dt,ue,Be.z,Xe,Y)}}else ze.visible&&w.push(P,Ue,ze,ue,Be.z,null,Y)}}}let Fe=P.children;for(let We=0,Ue=Fe.length;We<Ue;We++)ai(Fe[We],Y,ue,ie)}function Kt(P,Y,ue,ie){let{opaque:re,transmissive:Fe,transparent:We}=P;T.setupLightsView(ue),se===!0&&de.setGlobalState(A.clippingPlanes,ue),ie&&De.viewport(ne.copy(ie)),re.length>0&&ln(re,Y,ue),Fe.length>0&&ln(Fe,Y,ue),We.length>0&&ln(We,Y,ue),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Kn(P,Y,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ie.id]===void 0){let Xe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ie.id]=new An(1,1,{generateMipmaps:!0,type:Xe?qn:mn,minFilter:yi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Fe=T.state.transmissionRenderTarget[ie.id],We=ie.viewport||ne;Fe.setSize(We.z*A.transmissionResolutionScale,We.w*A.transmissionResolutionScale);let Ue=A.getRenderTarget(),ze=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(Fe),A.getClearColor(N),k=A.getClearAlpha(),k<1&&A.setClearColor(16777215,.5),A.clear(),et&&z.render(ue);let nt=A.toneMapping;A.toneMapping=si;let ut=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),T.setupLightsView(ie),se===!0&&de.setGlobalState(A.clippingPlanes,ie),ln(P,ue,ie),Ie.updateMultisampleRenderTarget(Fe),Ie.updateRenderTargetMipmap(Fe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let dt=0,Ft=Y.length;dt<Ft;dt++){let wt=Y[dt],{object:Et,geometry:jt,material:Ye,group:cn}=wt;if(Ye.side===On&&Et.layers.test(ie.layers)){let _t=Ye.side;Ye.side=Ot,Ye.needsUpdate=!0,Sn(Et,ue,ie,jt,Ye,cn),Ye.side=_t,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ie.updateMultisampleRenderTarget(Fe),Ie.updateRenderTargetMipmap(Fe))}A.setRenderTarget(Ue,ze,qe),A.setClearColor(N,k),ut!==void 0&&(ie.viewport=ut),A.toneMapping=nt}function ln(P,Y,ue){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let re=0,Fe=P.length;re<Fe;re++){let We=P[re],{object:Ue,geometry:ze,group:qe}=We,nt=We.material;nt.allowOverride===!0&&ie!==null&&(nt=ie),Ue.layers.test(ue.layers)&&Sn(Ue,Y,ue,ze,nt,qe)}}function Sn(P,Y,ue,ie,re,Fe){E!==null&&re.isNodeMaterial&&E.setObject(P,re),P.onBeforeRender(A,Y,ue,ie,re,Fe),P.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),re.onBeforeRender(A,Y,ue,ie,P,Fe),re.transparent===!0&&re.side===On&&re.forceSinglePass===!1?(re.side=Ot,re.needsUpdate=!0,A.renderBufferDirect(ue,Y,ie,re,P,Fe),re.side=Oi,re.needsUpdate=!0,A.renderBufferDirect(ue,Y,ie,re,P,Fe),re.side=On):A.renderBufferDirect(ue,Y,ie,re,P,Fe),P.onAfterRender(A,Y,ue,ie,re,Fe)}function En(P){let Y=0;for(let ue of P)ue.texture!==null&&Y++;return Y}function jn(P,Y,ue){Y.isScene!==!0&&(Y=$e);let ie=ve.get(P),re=T.state.lights,Fe=T.state.shadowsArray,We=re.state.version,Ue=ce.getParameters(P,re.state,Fe,Y,ue,T.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Ue),qe=ie.programs;ie.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,ie.fog=Y.fog;let nt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ie.envMap=D.get(P.envMap||ie.environment,nt),ie.envMapRotation=ie.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",ht),qe=new Map,ie.programs=qe,ie.programVariants=new Map);let ut=qe.get(ze);if(ut!==void 0){if(ie.currentProgram===ut&&ie.lightsStateVersion===We)return $s(P,Ue),ut}else Ue.uniforms=ce.getUniforms(P),E!==null&&P.isNodeMaterial&&E.build(P,ue,Ue),P.onBeforeCompile(Ue,A),ut=ce.acquireProgram(Ue,ze),qe.set(ze,ut),ie.uniforms=Ue.uniforms;let Xe=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=de.uniform),$s(P,Ue),ie.needsLights=Cl(P),ie.lightsStateVersion=We,ie.needsLights&&(Xe.ambientLightColor.value=re.state.ambient,Xe.lightProbe.value=re.state.probe,Xe.sunLights.value=re.state.sun,Xe.sunLightShadows.value=re.state.sunShadow,Xe.directionalLights.value=re.state.directional,Xe.directionalLightShadows.value=re.state.directionalShadow,Xe.spotLights.value=re.state.spot,Xe.spotLightShadows.value=re.state.spotShadow,Xe.rectAreaLights.value=re.state.rectArea,Xe.ltc_1.value=re.state.rectAreaLTC1,Xe.ltc_2.value=re.state.rectAreaLTC2,Xe.pointLights.value=re.state.point,Xe.pointLightShadows.value=re.state.pointShadow,Xe.hemisphereLights.value=re.state.hemi,Xe.sunShadowMatrix.value=re.state.sunShadowMatrix,Xe.sunShadowCascade.value=re.state.sunShadowCascade,Xe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Xe.spotLightMatrix.value=re.state.spotLightMatrix,Xe.spotLightMap.value=re.state.spotLightMap,Xe.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=En(T.state.lightProbeGridArray),ie.currentProgram=ut,ie.uniformsList=null,ut}function Tl(P,Y,ue,ie,re){let Fe=ve.get(P),We=Fe.currentProgram.id+","+ie+","+re,Ue=Fe.programVariants.get(We);return Ue===void 0?(Ue=jn(P,Y,ue),Fe.programVariants.set(We,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=ie,Fe.toneMapping=re),Ue}function Al(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Gs.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function $s(P,Y){let ue=ve.get(P);ue.outputColorSpace=Y.outputColorSpace,ue.batching=Y.batching,ue.batchingColor=Y.batchingColor,ue.instancing=Y.instancing,ue.instancingColor=Y.instancingColor,ue.instancingMorph=Y.instancingMorph,ue.skinning=Y.skinning,ue.morphTargets=Y.morphTargets,ue.morphNormals=Y.morphNormals,ue.morphColors=Y.morphColors,ue.morphTargetsCount=Y.morphTargetsCount,ue.numClippingPlanes=Y.numClippingPlanes,ue.numIntersection=Y.numClipIntersection,ue.vertexAlphas=Y.vertexAlphas,ue.vertexTangents=Y.vertexTangents,ue.toneMapping=Y.toneMapping}function lo(P,Y,ue,ie,re){Y.isScene!==!0&&(Y=$e),Ie.resetTextureUnits();let Fe=Y.fog,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?Y.environment:null,Ue=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ft.workingColorSpace,ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,qe=D.get(ie.envMap||We,ze),nt=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ut=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Xe=!!ue.morphAttributes.position,dt=!!ue.morphAttributes.normal,Ft=!!ue.morphAttributes.color,wt=si;ie.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(wt=A.toneMapping);let Et=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,jt=Et!==void 0?Et.length:0,Ye=ve.get(ie),cn=T.state.lights;if(se===!0&&(pe===!0||P!==K)){let It=P===K&&ie.id===G;de.setState(ie,P,It)}let _t=!1,Gi=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==cn.state.version||re.isBatchedMesh&&Ye.batching===!1||!re.isBatchedMesh&&Ye.batching===!0||re.isBatchedMesh&&Ye.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ye.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ye.instancing===!1||!re.isInstancedMesh&&Ye.instancing===!0||re.isSkinnedMesh&&Ye.skinning===!1||!re.isSkinnedMesh&&Ye.skinning===!0||re.isInstancedMesh&&Ye.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ye.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ye.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ye.instancingMorph===!1&&re.morphTexture!==null||Ye.envMap!==qe||ie.fog===!0&&Ye.fog!==Fe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==de.numPlanes||Ye.numIntersection!==de.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==ut||Ye.morphTargets!==Xe||Ye.morphNormals!==dt||Ye.morphColors!==Ft||Ye.morphTargetsCount!==jt||Ye.numLightProbeGrids!==En(T.state.lightProbeGridArray)?_t=!0:(Ye.outputColorSpace!==Ue||Ye.toneMapping!==wt)&&(Gi=!0):(_t=!0,Ye.__version=ie.version);let Qt=Ye.currentProgram;(_t===!0||Gi===!0)&&(Qt=Gi===!0?Tl(ie,Y,re,Ue,wt):jn(ie,Y,re),E&&ie.isNodeMaterial&&E.onUpdateProgram(ie,Qt,Ye));let co=!1,Ei=!1,Vi=!1,pt=Qt.getUniforms(),$t=Ye.uniforms;if(De.useProgram(Qt.program)&&(co=!0,Ei=!0,Vi=!0),ie.id!==G&&(G=ie.id,Ei=!0),co||K!==P){De.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),pt.setValue(W,"projectionMatrix",P.projectionMatrix),pt.setValue(W,"viewMatrix",P.matrixWorldInverse);let Wt=pt.map.cameraPosition;Wt!==void 0&&Wt.setValue(W,Ae.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&pt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&pt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),K!==P&&(K=P,Ei=!0,Vi=!0)}if(Ye.needsLights&&(cn.state.sunShadowMap.length>0&&pt.setValue(W,"sunShadowMap",cn.state.sunShadowMap,Ie),cn.state.directionalShadowMap.length>0&&pt.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,Ie),cn.state.spotShadowMap.length>0&&pt.setValue(W,"spotShadowMap",cn.state.spotShadowMap,Ie),cn.state.pointShadowMap.length>0&&pt.setValue(W,"pointShadowMap",cn.state.pointShadowMap,Ie)),re.isSkinnedMesh){pt.setOptional(W,re,"bindMatrix"),pt.setOptional(W,re,"bindMatrixInverse");let It=re.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),pt.setValue(W,"boneTexture",It.boneTexture,Ie))}re.isBatchedMesh&&(pt.setOptional(W,re,"batchingTexture"),pt.setValue(W,"batchingTexture",re._matricesTexture,Ie),pt.setOptional(W,re,"batchingIdTexture"),pt.setValue(W,"batchingIdTexture",re._indirectTexture,Ie),pt.setOptional(W,re,"batchingColorTexture"),re._colorsTexture!==null&&pt.setValue(W,"batchingColorTexture",re._colorsTexture,Ie));let Hn=ue.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&he.update(re,ue,Qt),(Ei||Ye.receiveShadow!==re.receiveShadow)&&(Ye.receiveShadow=re.receiveShadow,pt.setValue(W,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&Y.environment!==null&&($t.envMapIntensity.value=Y.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=i_()),Ei){if(pt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&Rl($t,Vi),Fe&&ie.fog===!0&&Me.refreshFogUniforms($t,Fe),Me.refreshMaterialUniforms($t,ie,ee,xe,T.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let It=M,Wt=0;for(let li of T.state.lightProbeGridArray)li.texture!==null&&(It.textures[Wt]=li.texture,It.min[Wt]=li.boundingBox.min,It.max[Wt]=li.boundingBox.max,It.resolution[Wt]=li.resolution,Wt++);for(let li in It)It[li].length=Wt;$t.probesSH.value=It.textures,$t.probesMin.value=It.min,$t.probesMax.value=It.max,$t.probesResolution.value=It.resolution}Gs.upload(W,Al(Ye),$t,Ie)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Gs.upload(W,Al(Ye),$t,Ie),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&pt.setValue(W,"center",re.center),pt.setValue(W,"modelViewMatrix",re.modelViewMatrix),pt.setValue(W,"normalMatrix",re.normalMatrix),pt.setValue(W,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let It=ie.uniformsGroups;for(let Wt=0,li=It.length;Wt<li;Wt++){let ch=It[Wt];Ve.update(ch,Qt),Ve.bind(ch,Qt)}}return Qt}function Rl(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Cl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(P,Y,ue){let ie=ve.get(P);ie.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ve.get(P.texture).__webglTexture=Y,ve.get(P.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let ue=ve.get(P);ue.__webglFramebuffer=Y,ue.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,ue=0){Z=P,V=Y,U=ue;let ie=null,re=!1,Fe=!1;if(P){let Ue=ve.get(P);if(Ue.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(W.FRAMEBUFFER,Ue.__webglFramebuffer),ne.copy(P.viewport),fe.copy(P.scissor),H=P.scissorTest,De.viewport(ne),De.scissor(fe),De.setScissorTest(H),G=-1;return}else if(Ue.__webglFramebuffer===void 0)Ie.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Ie.rebindTextures(P,ve.get(P.texture).__webglTexture,ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let nt=P.depthTexture;if(Ue.__boundDepthTexture!==nt){if(nt!==null&&ve.has(nt)&&(P.width!==nt.image.width||P.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(P)}}let ze=P.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Fe=!0);let qe=ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qe[Y])?ie=qe[Y][ue]:ie=qe[Y],re=!0):P.samples>0&&Ie.useMultisampledRTT(P)===!1?ie=ve.get(P).__webglMultisampledFramebuffer:Array.isArray(qe)?ie=qe[ue]:ie=qe,ne.copy(P.viewport),fe.copy(P.scissor),H=P.scissorTest}else ne.copy(J).multiplyScalar(ee).floor(),fe.copy(B).multiplyScalar(ee).floor(),H=Q;if(ue!==0&&(ie=F),De.bindFramebuffer(W.FRAMEBUFFER,ie)&&De.drawBuffers(P,ie),De.viewport(ne),De.scissor(fe),De.setScissorTest(H),re){let Ue=ve.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,ue)}else if(Fe){let Ue=Y;for(let ze=0;ze<P.textures.length;ze++){let qe=ve.get(P.textures[ze]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ze,qe.__webglTexture,ue,Ue)}}else if(P!==null&&ue!==0){let Ue=ve.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ue.__webglTexture,ue)}G=-1};function lh(P){let Y=ve.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=ct.textureFormatReadable(P.format),Y.__typeReadable=ct.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,ue,ie,re,Fe,We,Ue=0){if(!(P&&P.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze){De.bindFramebuffer(W.FRAMEBUFFER,ze);try{let qe=P.textures[Ue],nt=qe.format,ut=qe.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ue);let Xe=lh(qe);if(Xe.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-ie&&ue>=0&&ue<=P.height-re&&W.readPixels(Y,ue,ie,re,Te.convert(nt),Te.convert(ut),Fe)}finally{let qe=Z!==null?ve.get(Z).__webglFramebuffer:null;De.bindFramebuffer(W.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ue,ie,re,Fe,We,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze)if(Y>=0&&Y<=P.width-ie&&ue>=0&&ue<=P.height-re){De.bindFramebuffer(W.FRAMEBUFFER,ze);let qe=P.textures[Ue],nt=qe.format,ut=qe.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ue);let Xe=lh(qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,dt),W.bufferData(W.PIXEL_PACK_BUFFER,Fe.byteLength,W.STREAM_READ),W.readPixels(Y,ue,ie,re,Te.convert(nt),Te.convert(ut),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Ft=Z!==null?ve.get(Z).__webglFramebuffer:null;De.bindFramebuffer(W.FRAMEBUFFER,Ft);let wt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Pu(W,wt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,dt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Fe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(dt),W.deleteSync(wt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,ue=0){let ie=Math.pow(2,-ue),re=Math.floor(P.image.width*ie),Fe=Math.floor(P.image.height*ie),We=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;Ie.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,ue,0,0,We,Ue,re,Fe),De.unbindTexture()},this.copyTextureToTexture=function(P,Y,ue=null,ie=null,re=0,Fe=0){let We,Ue,ze,qe,nt,ut,Xe,dt,Ft,wt=P.isCompressedTexture?P.mipmaps[Fe]:P.image;if(ue!==null)We=ue.max.x-ue.min.x,Ue=ue.max.y-ue.min.y,ze=ue.isBox3?ue.max.z-ue.min.z:1,qe=ue.min.x,nt=ue.min.y,ut=ue.isBox3?ue.min.z:0;else{let pt=Math.pow(2,-re);We=Math.floor(wt.width*pt),Ue=Math.floor(wt.height*pt),P.isDataArrayTexture?ze=wt.depth:P.isData3DTexture?ze=Math.floor(wt.depth*pt):ze=1,qe=0,nt=0,ut=0}ie!==null?(Xe=ie.x,dt=ie.y,Ft=ie.z):(Xe=0,dt=0,Ft=0);let Et=Te.convert(Y.format),jt=Te.convert(Y.type),Ye;Y.isData3DTexture?(Ie.setTexture3D(Y,0),Ye=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),Ye=W.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),Ye=W.TEXTURE_2D),De.activeTexture(W.TEXTURE0),De.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),De.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),De.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let cn=De.getParameter(W.UNPACK_ROW_LENGTH),_t=De.getParameter(W.UNPACK_IMAGE_HEIGHT),Gi=De.getParameter(W.UNPACK_SKIP_PIXELS),Qt=De.getParameter(W.UNPACK_SKIP_ROWS),co=De.getParameter(W.UNPACK_SKIP_IMAGES);De.pixelStorei(W.UNPACK_ROW_LENGTH,wt.width),De.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wt.height),De.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),De.pixelStorei(W.UNPACK_SKIP_ROWS,nt),De.pixelStorei(W.UNPACK_SKIP_IMAGES,ut);let Ei=P.isDataArrayTexture||P.isData3DTexture,Vi=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let pt=ve.get(P),$t=ve.get(Y),Hn=ve.get(pt.__renderTarget),It=ve.get($t.__renderTarget);De.bindFramebuffer(W.READ_FRAMEBUFFER,Hn.__webglFramebuffer),De.bindFramebuffer(W.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Wt=0;Wt<ze;Wt++)Ei&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ve.get(P).__webglTexture,re,ut+Wt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ve.get(Y).__webglTexture,Fe,Ft+Wt)),W.blitFramebuffer(qe,nt,qe+We,nt+Ue,Xe,dt,Xe+We,dt+Ue,W.DEPTH_BUFFER_BIT,W.NEAREST);De.bindFramebuffer(W.READ_FRAMEBUFFER,null),De.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(re!==0||P.isRenderTargetTexture||ve.has(P)){let pt=ve.get(P),$t=ve.get(Y);De.bindFramebuffer(W.READ_FRAMEBUFFER,C),De.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let Hn=0;Hn<ze;Hn++)Ei?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.__webglTexture,re,ut+Hn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pt.__webglTexture,re),Vi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.__webglTexture,Fe,Ft+Hn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,$t.__webglTexture,Fe),re!==0?W.blitFramebuffer(qe,nt,qe+We,nt+Ue,Xe,dt,Xe+We,dt+Ue,W.COLOR_BUFFER_BIT,W.NEAREST):Vi?W.copyTexSubImage3D(Ye,Fe,Xe,dt,Ft+Hn,qe,nt,We,Ue):W.copyTexSubImage2D(Ye,Fe,Xe,dt,qe,nt,We,Ue);De.bindFramebuffer(W.READ_FRAMEBUFFER,null),De.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Vi?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Ye,Fe,Xe,dt,Ft,We,Ue,ze,Et,jt,wt.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,Fe,Xe,dt,Ft,We,Ue,ze,Et,wt.data):W.texSubImage3D(Ye,Fe,Xe,dt,Ft,We,Ue,ze,Et,jt,wt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Fe,Xe,dt,We,Ue,Et,jt,wt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Fe,Xe,dt,wt.width,wt.height,Et,wt.data):W.texSubImage2D(W.TEXTURE_2D,Fe,Xe,dt,We,Ue,Et,jt,wt);De.pixelStorei(W.UNPACK_ROW_LENGTH,cn),De.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_t),De.pixelStorei(W.UNPACK_SKIP_PIXELS,Gi),De.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),De.pixelStorei(W.UNPACK_SKIP_IMAGES,co),Fe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&W.generateMipmap(Ye),De.unbindTexture()},this.initRenderTarget=function(P){ve.get(P).__webglFramebuffer===void 0&&Ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ie.setTextureCube(P,0):P.isData3DTexture?Ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ie.setTexture2DArray(P,0):Ie.setTexture2D(P,0),De.unbindTexture()},this.resetState=function(){V=0,U=0,Z=null,De.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var _d={type:"change"},ih={type:"start"},vd={type:"end"},vl=new Pi,yd=new Tn,s_=Math.cos(70*rn.DEG2RAD),kt=new L,gn=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nh=1e-6,Ml=class extends Yr{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new qt,this._lastTargetPosition=new L,this._quat=new qt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new L,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new L,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o_.bind(this),this._onPointerDown=r_.bind(this),this._onPointerUp=a_.bind(this),this._onContextMenu=p_.bind(this),this._onMouseWheel=h_.bind(this),this._onKeyDown=u_.bind(this),this._onTouchStart=d_.bind(this),this._onTouchMove=f_.bind(this),this._onMouseDown=l_.bind(this),this._onMouseMove=c_.bind(this),this._interceptControlDown=m_.bind(this),this._interceptControlUp=g_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=kt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vl.origin.copy(this.object.position),vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vl.direction))<s_?this.object.lookAt(this.target):(yd.setFromNormalAndCoplanarPoint(this.object.up,this.target),vl.intersectPlane(yd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nh||this._lastTargetPosition.distanceToSquared(this.target)>nh?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;kt.copy(s).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function r_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function o_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function a_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vd),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function l_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(ih)}function c_(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function h_(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vd))}function u_(i){this.enabled!==!1&&this._handleKeyDown(i)}function d_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(ih)}function f_(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function p_(i){this.enabled!==!1&&i.preventDefault()}function m_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xs=class i extends ye{constructor(){let e=i.SkyShader,t=new sn({name:e.name,uniforms:pl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ot,depthWrite:!1});super(new He(1,1,1),t),this.isSky=!0}};Xs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Ys(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new mt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Md(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let S=0;S<o[h].length;++S)f.push(o[h][S][p]);let d=Md(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Md(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=h.count;p<f;p++)for(let d=0;d<t;d++){let S=h.getComponent(p,d);a.setComponent(p+u,d,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Sl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function _n(i,{colorSpace:e=$n,repeatX:t=1,repeatY:n=1,anisotropy:s=8}={}){let r=new Ct(i);return r.wrapS=pn,r.wrapT=pn,r.repeat.set(t,n),r.colorSpace=e,r.anisotropy=s,r.needsUpdate=!0,r}function Sd(i){let e=new we(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]}function Ed({lanesPerDirection:i=3,weathering:e=.35}={}){let s=Sl(41091),r=xn(1024,1024),o=xn(1024,1024),a=xn(1024,1024),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#2b2e33",l.fillRect(0,0,1024,1024),c.fillStyle="rgb(208,208,208)",c.fillRect(0,0,1024,1024),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,1024,1024);let u=l.getImageData(0,0,1024,1024),p=c.getImageData(0,0,1024,1024),f=h.getImageData(0,0,1024,1024),d=u.data,S=p.data,m=f.data;for(let A=0;A<1024*1024;A++){let R=(s()-.5)*26,E=s()>.965?24:s()<.035?-18:0,F=A*4,C=42+R+E;d[F]=Math.max(18,Math.min(95,C+1)),d[F+1]=Math.max(18,Math.min(96,C+2)),d[F+2]=Math.max(20,Math.min(102,C+5)),d[F+3]=255;let O=Math.max(135,Math.min(248,212-E*.8+R*.6));S[F]=S[F+1]=S[F+2]=O,S[F+3]=255;let V=Math.max(70,Math.min(200,128+R*1.4+E*1.5));m[F]=m[F+1]=m[F+2]=V,m[F+3]=255}l.putImageData(u,0,0),c.putImageData(p,0,0),h.putImageData(f,0,0);let g=.075,y=.032,v=.5-g-y;function M(A,R){for(let E of[-.26,.26]){let F=(A+E*R)*1024,C=R*.24*1024,O=l.createLinearGradient(F-C,0,F+C,0);O.addColorStop(0,"rgba(14,15,18,0)"),O.addColorStop(.5,`rgba(12,13,16,${.26+e*.18})`),O.addColorStop(1,"rgba(14,15,18,0)"),l.fillStyle=O,l.fillRect(F-C,0,C*2,1024);let V=c.createLinearGradient(F-C,0,F+C,0);V.addColorStop(0,"rgba(140,140,140,0)"),V.addColorStop(.5,`rgba(120,120,120,${.32+e*.14})`),V.addColorStop(1,"rgba(140,140,140,0)"),c.fillStyle=V,c.fillRect(F-C,0,C*2,1024)}}let w=v/i;for(let A=0;A<2;A++){let R=A===0?g:.5+y;for(let E=0;E<i;E++)M(R+(E+.5)*w,w)}let T=Math.round(6+e*18);l.strokeStyle="rgba(15,16,18,0.62)",c.strokeStyle="rgba(110,110,110,0.55)";for(let A=0;A<T;A++){let R=(g+s()*(1-g*2))*1024,E=s()*1024;l.lineWidth=1.5+s()*1.8,l.beginPath(),l.moveTo(R,E);for(let F=0;F<14;F++)R+=(s()-.5)*32,E+=(s()-.35)*44,l.lineTo(R,E);l.stroke()}let x=Math.max(.58,.94-e*.28);l.fillStyle=`rgba(232,235,238,${x})`,l.fillRect(g*1024-4,0,7,1024),l.fillRect((1-g)*1024-3,0,7,1024),l.fillStyle=`rgba(234,179,48,${x})`,l.fillRect((.5-y-.008)*1024,0,7,1024),l.fillRect((.5+y+.001)*1024,0,7,1024),l.fillStyle=`rgba(228,232,236,${x})`;let _=4,I=1024/_;for(let A=0;A<2;A++){let R=A===0?g:.5+y;for(let E=1;E<i;E++){let F=(R+E*w)*1024-3;for(let C=0;C<_;C++)l.fillRect(F,C*I+22,6,I*.42)}}return l.fillStyle="#3e4249",l.fillRect(0,1010,1024,14),l.fillStyle="#181a1e",l.fillRect(0,1016,1024,3),c.fillStyle="rgb(95,95,95)",c.fillRect(0,1010,1024,14),h.fillStyle="rgb(185,185,185)",h.fillRect(0,1010,1024,14),h.fillStyle="rgb(45,45,45)",h.fillRect(0,1016,1024,3),{map:_n(r,{colorSpace:at}),roughnessMap:_n(o),bumpMap:_n(a)}}function bd({paintColor:i="#b83b24",weathering:e=.35}={}){let s=Sl(88317),[r,o,a]=Sd(i),l=xn(512,512),c=xn(512,512),h=xn(512,512),u=l.getContext("2d"),p=c.getContext("2d"),f=h.getContext("2d");u.fillStyle=`rgb(${r},${o},${a})`,u.fillRect(0,0,512,512),p.fillStyle="rgb(112,112,112)",p.fillRect(0,0,512,512),f.fillStyle="rgb(128,128,128)",f.fillRect(0,0,512,512);for(let v=0;v<420;v++){let M=s()*512,w=s()*512,T=24+s()*90,x=24+s()*120,_=(s()-.5)*20;u.fillStyle=`rgba(${Math.max(0,Math.min(255,r+_))},${Math.max(0,Math.min(255,o+_))},${Math.max(0,Math.min(255,a+_))},0.16)`,u.fillRect(M,w,T,x);let I=Math.round(92+s()*68);p.fillStyle=`rgba(${I},${I},${I},0.22)`,p.fillRect(M,w,T,x)}let d=4,S=4,m=512/d,g=512/S;for(let v=0;v<S;v++){let M=v*g;u.fillStyle="rgba(0,0,0,0.28)",u.fillRect(0,M,512,3),u.fillStyle="rgba(255,255,255,0.08)",u.fillRect(0,M+3,512,2),f.fillStyle="rgb(55,55,55)",f.fillRect(0,M,512,3);for(let w=10;w<512;w+=18)u.fillStyle="rgba(0,0,0,0.22)",u.beginPath(),u.arc(w,M+10,2.3,0,Math.PI*2),u.fill(),f.fillStyle="rgb(220,220,220)",f.beginPath(),f.arc(w,M+10,2.4,0,Math.PI*2),f.fill()}for(let v=0;v<d;v++){let M=v*m;u.fillStyle="rgba(0,0,0,0.24)",u.fillRect(M,0,3,512),f.fillStyle="rgb(60,60,60)",f.fillRect(M,0,3,512)}let y=Math.round(18+e*75);for(let v=0;v<y;v++){let M=s()*512,w=Math.floor(s()*S)*g+4,T=26+s()*(90+e*140),x=2+s()*7,_=u.createLinearGradient(0,w,0,w+T);_.addColorStop(0,`rgba(92,42,22,${.25+e*.4})`),_.addColorStop(.55,`rgba(74,36,20,${.12+e*.22})`),_.addColorStop(1,"rgba(74,36,20,0)"),u.fillStyle=_,u.fillRect(M,w,x,T);let I=p.createLinearGradient(0,w,0,w+T);I.addColorStop(0,`rgba(235,235,235,${.4+e*.45})`),I.addColorStop(1,"rgba(235,235,235,0)"),p.fillStyle=I,p.fillRect(M,w,x,T)}return{map:_n(l,{colorSpace:at,repeatX:2,repeatY:4}),roughnessMap:_n(c,{repeatX:2,repeatY:4}),bumpMap:_n(h,{repeatX:2,repeatY:4})}}function sh({tideStain:i=!1,weathering:e=.35}={}){let s=Sl(i?55201:33019),r=xn(512,512),o=xn(512,512),a=xn(512,512),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#919496",l.fillRect(0,0,512,512),c.fillStyle="rgb(214,214,214)",c.fillRect(0,0,512,512),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,512,512);for(let u=0;u<650;u++){let p=s()*512,f=s()*512,d=10+s()*55,S=Math.round(122+(s()-.5)*44);l.fillStyle=`rgba(${S},${S},${S-2},0.16)`,l.fillRect(p,f,d,d*.7);let m=Math.round(110+s()*36);h.fillStyle=`rgba(${m},${m},${m},0.2)`,h.fillRect(p,f,d,d*.7)}for(let u=0;u<512;u+=64){l.fillStyle="rgba(40,42,45,0.22)",l.fillRect(0,u,512,2),h.fillStyle="rgb(82,82,82)",h.fillRect(0,u,512,2);for(let p=32;p<512;p+=64)l.fillStyle="rgba(32,34,36,0.34)",l.beginPath(),l.arc(p,u+32,3,0,Math.PI*2),l.fill(),h.fillStyle="rgb(60,60,60)",h.beginPath(),h.arc(p,u+32,3,0,Math.PI*2),h.fill()}for(let u=0;u<36+e*40;u++){let p=s()*512,f=s()*512*.5,d=60+s()*220,S=l.createLinearGradient(0,f,0,f+d);S.addColorStop(0,`rgba(48,50,48,${.18+e*.18})`),S.addColorStop(1,"rgba(48,50,48,0)"),l.fillStyle=S,l.fillRect(p,f,4+s()*14,d)}if(i){let u=l.createLinearGradient(0,281.6,0,512);u.addColorStop(0,"rgba(28,36,28,0)"),u.addColorStop(.45,"rgba(38,52,35,0.52)"),u.addColorStop(.75,"rgba(20,30,24,0.78)"),u.addColorStop(1,"rgba(14,19,18,0.88)"),l.fillStyle=u,l.fillRect(0,512*.55,512,512*.45);let p=c.createLinearGradient(0,512*.62,0,512);p.addColorStop(0,"rgba(214,214,214,0)"),p.addColorStop(.6,"rgba(75,75,75,0.75)"),p.addColorStop(1,"rgba(42,42,42,0.92)"),c.fillStyle=p,c.fillRect(0,512*.62,512,512*.38)}return{map:_n(r,{colorSpace:at,repeatX:i?2:3,repeatY:i?1:2}),roughnessMap:_n(o,{repeatX:i?2:3,repeatY:i?1:2}),bumpMap:_n(a,{repeatX:i?2:3,repeatY:i?1:2})}}function wd({paintColor:i="#b83b24"}={}){let[n,s,r]=Sd(i),o=xn(256,256),a=xn(256,256),l=o.getContext("2d"),c=a.getContext("2d"),h=Math.round(n*.72+54),u=Math.round(s*.72+54),p=Math.round(r*.72+56);l.fillStyle=`rgb(${h},${u},${p})`,l.fillRect(0,0,256,256),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,256,256);for(let f=-256;f<512;f+=10)l.strokeStyle="rgba(0,0,0,0.22)",l.lineWidth=2.5,l.beginPath(),l.moveTo(f,0),l.lineTo(f+256*.5,256),l.stroke(),l.strokeStyle="rgba(255,255,255,0.16)",l.lineWidth=1.6,l.beginPath(),l.moveTo(f+3,0),l.lineTo(f+3+256*.5,256),l.stroke(),c.strokeStyle="rgb(215,215,215)",c.lineWidth=4,c.beginPath(),c.moveTo(f+4,0),c.lineTo(f+4+256*.5,256),c.stroke();return{map:_n(o,{colorSpace:at,repeatX:60,repeatY:2}),bumpMap:_n(a,{repeatX:60,repeatY:2})}}function rh({route:i="101",title:e="BAY CROSSING",subtitle:t="EXPRESS LANES  \xB7  STAY IN LANE"}={}){let r=xn(512,192),o=r.getContext("2d");o.fillStyle="#0e5a3a",o.fillRect(0,0,512,192),o.strokeStyle="#e8ece9",o.lineWidth=7,o.strokeRect(10,10,492,172),o.fillStyle="#f2f4f2",o.fillRect(28,30,74,62),o.fillStyle="#111614",o.font="700 13px sans-serif",o.textAlign="center",o.fillText("ROUTE",65,48),o.font="800 32px sans-serif",o.fillText(i,65,82),o.fillStyle="#f4f6f4",o.textAlign="left",o.font="700 36px sans-serif",o.fillText(e,120,70),o.font="600 17px sans-serif",o.fillStyle="#cfe5d9",o.fillText(t,120,102),o.fillStyle="#f4f6f4";for(let a of[125,256,387])o.fillRect(a-5,126,10,26),o.beginPath(),o.moveTo(a-16,148),o.lineTo(a+16,148),o.lineTo(a,170),o.closePath(),o.fill();return _n(r,{colorSpace:at,repeatX:1,repeatY:1})}function Td(){let t=Sl(77301),n=xn(256,512),s=n.getContext("2d");s.fillStyle="#2b2e33",s.fillRect(0,0,256,512);let r=s.getImageData(0,0,256,512);for(let o=0;o<256*512;o++){let a=(t()-.5)*22,l=o*4;r.data[l]=Math.max(20,Math.min(82,43+a)),r.data[l+1]=Math.max(20,Math.min(84,45+a)),r.data[l+2]=Math.max(24,Math.min(90,49+a)),r.data[l+3]=255}return s.putImageData(r,0,0),s.fillStyle="rgba(245, 185, 50, 0.9)",s.fillRect(14,0,8,512),s.fillStyle="rgba(232, 236, 240, 0.9)",s.fillRect(234,0,8,512),s.strokeStyle="rgba(238, 242, 246, 0.52)",s.lineWidth=10,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(256*.3,512*.62),s.lineTo(256*.5,512*.42),s.lineTo(256*.7,512*.62),s.stroke(),_n(n,{colorSpace:at,repeatX:1,repeatY:4})}function oh({direction:i="up",title:e="UPPER DECK",subtitle:t="TRANSFER RAMP  \u2197"}={}){let r=xn(512,160),o=r.getContext("2d");return o.fillStyle=i==="up"?"#0d5c3e":"#124270",o.fillRect(0,0,512,160),o.strokeStyle="#f1f5f9",o.lineWidth=7,o.strokeRect(10,10,492,140),o.fillStyle=i==="up"?"#34d399":"#38bdf8",o.beginPath(),i==="up"?(o.moveTo(64,38),o.lineTo(100,114),o.lineTo(28,114)):(o.moveTo(64,118),o.lineTo(100,42),o.lineTo(28,42)),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.textAlign="left",o.font="800 38px sans-serif",o.fillText(e,124,76),o.fillStyle="#dbeafe",o.font="600 21px sans-serif",o.fillText(t,124,118),_n(r,{colorSpace:at,repeatX:1,repeatY:1})}var ah={mainSpan:448,sideSpan:176,approachLength:144,bayLength:16,deckWidth:38,walkwayWidth:2.5,deckClearance:52,deckCamber:6.5,towerHeight:174,trussDepth:9.8,doubleDeck:!0,cableRadius:.56,paintColor:"#b83c24",weathering:.35,lanesPerDirection:3};function x_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new Mt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Gt(i){let e=i.filter(Boolean).map(x_);if(!e.length)return new mt;let t=Ys(e,!1);for(let n of e)n.dispose();return t}function Le(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new He(i,e,t);if(o||a||l){let h=new lt().makeRotationFromEuler(new Rn(o,a,l));c.applyMatrix4(h)}return(n||s||r)&&c.translate(n,s,r),c}function yn(i,e,t,n){let s=new L().subVectors(e,i),r=s.length();if(r<1e-4)return null;let o=new He(t,n,r),a=new L().addVectors(i,e).multiplyScalar(.5),l=new qt().setFromUnitVectors(new L(0,0,1),s.clone().normalize()),c=new lt().compose(a,l,new L(1,1,1));return o.applyMatrix4(c),o}function Ad(i=1.15,e=.72,t=.24){let n=new Ns,s=e/2,r=t/2;return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,.14),n.lineTo(r+.08,.36),n.lineTo(r,i),n.lineTo(-r,i),n.lineTo(-r-.08,.36),n.lineTo(-s,.14),n.closePath(),n}function __(i,e,t,n){let s=.075*i,r=.032*i,a=(i*.5-s-r)/e,l=r+(n+.5)*a;return t*l}function Id(i,e){let t=.075*i,n=.032*i,r=(i*.5-t-n)/e,o=Math.max(.95,n+.12),a=n+r+.35;return{innerEdge:o,outerEdge:a,width:a-o,center:(o+a)*.5}}function y_(i,e,t,n={}){let{openCenterSlots:s=!1,openMedianTop:r=!1,openMedianBottom:o=!1,openTopPlusX:a=!1,openBottomPlusX:l=!1,openTopMinusX:c=!1,openBottomMinusX:h=!1}=n,u=i.bayLength,p=i.deckWidth,f=p/2,d=i.walkwayWidth,S=f+.42,m=.78,g=Id(p,i.lanesPerDirection),y=[];if(s&&i.doubleDeck){let U=f-.3-g.outerEdge,Z=g.outerEdge+U*.5;y.push(Le(U,m,u,-Z,-m/2,0)),y.push(Le(U,m,u,Z,-m/2,0)),y.push(Le(g.innerEdge*2,m,u,0,-m/2,0))}else{let U=new He(p-.6,m,u);U.translate(0,-m/2,0),y.push(U)}if(a&&y.push(Le(4.8,m,u,f+1.85,-m/2,0)),c&&y.push(Le(4.8,m,u,-(f+1.85),-m/2,0)),i.doubleDeck){let U=new He(p-.6,m,u);U.translate(0,t-m/2,0),y.push(U),l&&y.push(Le(4.8,m,u,f+1.85,t-m/2,0)),h&&y.push(Le(4.8,m,u,-(f+1.85),t-m/2,0))}let v=Gt(y),M=[],w=Ad(1.18,.78,.24),T=Ad(1.05,.65,.26);if(!r){let U=new Di(w,{depth:u,bevelEnabled:!1});U.translate(0,0,-u/2),M.push(U)}if(s&&i.doubleDeck)for(let U of[-1,1])M.push(Le(.42,.88,u,U*(g.outerEdge+.21),.44,0)),M.push(Le(.32,.78,u,U*(g.innerEdge-.16),.39,0));for(let U of[-1,1])if(!(U===1&&a||U===-1&&c)){let G=new Di(T,{depth:u,bevelEnabled:!1});G.translate(U*(f-.38),0,-u/2),M.push(G),M.push(Le(d,.34,u,U*(f+d/2),.12,0))}if(i.doubleDeck){if(!o){let U=new Di(w,{depth:u,bevelEnabled:!1});U.translate(0,t,-u/2),M.push(U)}for(let U of[-1,1])if(!(U===1&&l||U===-1&&h)){let G=new Di(T,{depth:u,bevelEnabled:!1});G.translate(U*(f-.38),t,-u/2),M.push(G),M.push(Le(.7,.28,u,U*(f+.05),t+.14,0))}}let x=Gt(M),_=[],I=-.62,A=-e;for(let U of[-1,1]){let Z=U*S,G=U===1&&l||U===-1&&h,K=U===1&&a||U===-1&&c;_.push(Le(.98,.88,u,Z,I,0)),_.push(Le(.98,.88,u,Z,A,0));let ne=G?[-u/2+.38,u/2-.38]:[-u/2+.28,0,u/2-.28];for(let fe of ne){let H=G?.96:.7;_.push(Le(H,e-.6,.82,Z,(I+A)/2,fe)),_.push(Le(1.18,1.45,1.6,Z,I-.35,fe)),_.push(Le(1.18,1.45,1.6,Z,A+.35,fe))}if(G){_.push(Le(1.12,1.35,u,Z,I-.6,0));for(let fe of[-1,1]){let H=new L(Z,I-2.6,fe*(u/2-.5)),N=new L(Z,I-.9,fe*(u/2-2.6));_.push(yn(H,N,.85,.72))}}else{let fe=new L(Z,A+.35,-u/2+.3),H=new L(Z,I-.35,0),N=new L(Z,A+.35,u/2-.3);_.push(yn(fe,H,.58,.54)),_.push(yn(H,N,.58,.54));let k=i.doubleDeck?.3:.36,le=new L(Z,I-.35,-u/2+.3),xe=new L(Z,A+.35,0),ee=new L(Z,I-.35,u/2-.3);_.push(yn(le,xe,k,k)),_.push(yn(xe,ee,k,k))}for(let fe of[-6,-2,2,6]){let H=new L(Z,I-1.5,fe),N=new L(U*(f+d-.15),-.05,fe);_.push(yn(H,N,.26,.28))}if(!K){let fe=U*(f+d-.14);_.push(Le(.16,.12,u,fe,1.42,0)),_.push(Le(.12,.1,u,fe,.42,0));for(let H=-u/2+.8;H<=u/2-.4;H+=1.6){let N=Math.abs(H%4)<.9;_.push(Le(N?.18:.08,1.25,N?.18:.08,fe,.84,H))}}i.doubleDeck&&!G&&(_.push(Le(.14,.26,u,U*(f+.16),t+1.1,0)),_.push(Le(.14,.14,u,U*(f+.16),t+1.85,0)))}if(s&&i.doubleDeck){let U=S-g.outerEdge,Z=g.outerEdge+U*.5;for(let G of[-6,-2,2,6])_.push(Le(U,.95,.44,-Z,I-.5,G)),_.push(Le(U,.95,.44,Z,I-.5,G));for(let G of[-1,1])_.push(Le(.55,1.05,u,G*(g.outerEdge+.24),I-.48,0)),_.push(Le(.45,1.05,u,G*(g.innerEdge-.18),I-.48,0)),_.push(Le(.14,.14,u,G*(g.outerEdge+.22),1.18,0));_.push(Le(g.innerEdge*1.9,1.05,u,0,I-.5,0))}else for(let U of[-6,-2,2,6])_.push(Le(S*2,.95,.44,0,I-.5,U));let R=i.doubleDeck?t-m-.35:A;for(let U of i.doubleDeck?[-6,-2,2,6]:[-u/2+.3,0,u/2-.3])_.push(Le(S*2,.72,.52,0,R,U));let E=i.doubleDeck?R-.35:A;_.push(yn(new L(-S,E,-u/2+.4),new L(S,E,u/2-.4),.38,.32)),_.push(yn(new L(S,E,-u/2+.4),new L(-S,E,u/2-.4),.38,.32));for(let U of[-f*.72,-f*.42,0,f*.42,f*.72])s&&i.doubleDeck&&Math.abs(U)>g.innerEdge&&Math.abs(U)<g.outerEdge||_.push(Le(.32,.68,u,U,I-.42,0)),i.doubleDeck&&_.push(Le(.32,.62,u,U,R,0));let F=Gt(_),C=[];if(s||C.push(Le(p-.5,.06,.42,0,.02,u/2-.21)),i.doubleDeck){C.push(Le(p-.5,.06,.42,0,t+.02,u/2-.21));for(let U of[-f*.78,f*.78])C.push(Le(.55,.32,u,U,I-1.12,0))}else C.push(Le(2.1,.14,u,0,A+.38,0));for(let U of[-1,1])C.push(Le(.75,.75,1.1,U*(f+1.05),I+.35,0));let O=Gt(C),V=null;if(i.doubleDeck){let U=[],Z=s?f*.68:f*.52;for(let G of[-Z,Z])for(let K of[-4,4])U.push(Le(2.4,.18,.42,G,I-1.06,K));V=Gt(U)}return{asphaltGeo:v,concreteGeo:x,steelGeo:F,darkGeo:O,lowerLightGeo:V}}function Rd(i,e,t,n){let s=new it;s.position.set(0,0,i);let r=e.deckWidth/2+1.15,o=14,a=e.towerHeight,l=e.deckClearance,c=[];c.push(Le(r*2+16,22,18,0,-4,0)),c.push(Le(r*2+12,12,14,0,8,0));for(let I of[-1,1]){let A=new Pt(7.2,8.6,24,6);A.translate(I*(r+7.2),-2,0),c.push(A),c.push(Le(10.8,4.5,12.2,I*r,o+1.8,0))}let h=new ye(Gt(c),n.tideConcrete);h.castShadow=!0,h.receiveShadow=!0,s.add(h);let u=[];u.push(Le(r*2+17.6,2.8,19.2,0,1.9,0));for(let I of[-1,1]){let A=new Pt(8.2,8.2,2.8,6);A.translate(I*(r+7.2),1.9,0),u.push(A)}let p=new ye(Gt(u),n.fenderDark);p.receiveShadow=!0,s.add(p);let f=[],d=o+3.6,S=a-d,m=[{t0:0,t1:.28,wx:7.4,wz:9.8},{t0:.28,t1:.56,wx:6.4,wz:8.2},{t0:.56,t1:.82,wx:5.5,wz:6.7},{t0:.82,t1:1,wx:4.7,wz:5.4}];for(let I of[-1,1]){let A=I*r;f.push(Le(9.2,1.4,11.2,A,d+.7,0));for(let R of m){let E=d+R.t0*S,F=d+R.t1*S,C=F-E,O=(E+F)/2;f.push(Le(R.wx,C,R.wz,A,O,0)),f.push(Le(R.wx+1.05,C-.6,R.wz*.58,A,O,0)),f.push(Le(R.wx*.6,C-.6,R.wz+1.15,A,O,0)),f.push(Le(R.wx+1.5,.95,R.wz+1.5,A,F-.35,0))}}let g=l+26,y=a-8,v=4;for(let I=0;I<v;I++){let A=I/(v-1),R=g+A*(y-g),E=6.2-A*1.1,F=4.6-A*.9,C=r*2-4.4;f.push(Le(C,E,F,0,R,0)),f.push(Le(C,1.1,F+.9,0,R+E*.45,0)),f.push(Le(C,1.1,F+.9,0,R-E*.45,0));for(let O=-C*.38;O<=C*.38;O+=C*.19)f.push(Le(.75,E-.5,F+.65,O,R,0));for(let O of[-1,1]){let V=new L(O*(r-2.6),R-E*.5-5.2,0),U=new L(O*(r-8.2),R-E*.3,0);f.push(yn(V,U,F*.72,2.1))}}let M=l-t-2.2;if(f.push(Le(r*2-4.5,4.2,5.2,0,M,0)),M-d>10){let I=(d+M)*.5;f.push(Le(r*2-4.8,2.8,4,0,I,0));for(let[A,R]of[[d+2,I],[I,M-1.5]])f.push(yn(new L(-r+3.2,A,0),new L(r-3.2,R,0),1.4,1.6)),f.push(yn(new L(r-3.2,A,0),new L(-r+3.2,R,0),1.4,1.6))}let w=new ye(Gt(f),n.steel);w.castShadow=!0,w.receiveShadow=!0,s.add(w);let T=[],x=[];for(let I of[-1,1]){let A=I*r;T.push(Le(3.6,2.8,6.2,A,a+.6,0));let R=new Pt(1.7,1.9,6.4,12,1,!1,0,Math.PI);R.rotateZ(Math.PI/2),R.rotateY(Math.PI/2),R.translate(A,a+1.8,0),T.push(R),T.push(Le(.22,7.5,.22,A,a+5.6,0));let E=new ye(new Zt(.68,12,10),n.beaconRed);E.position.set(A,a+9.4,0),s.add(E),x.push(E)}let _=new ye(Gt(T),n.darkSteel);return _.castShadow=!0,s.add(_),{group:s,z:i,beacons:x}}function Cd(i,e,t,n,s,r){let o=new it;o.position.set(0,0,i);let a=s.deckWidth/2+1.15,l=[],c=t+14,h=t-n-1.6;l.push(Le(s.deckWidth+16,h+14,34,0,(h-14)/2,e*14));for(let d of[-1,1])l.push(Le(9.5,c+14,32,d*(a+3.4),(c-14)/2,e*14)),l.push(Le(11.2,c*.72,18,d*(a+3.6),(c*.72-14)/2,e*18));l.push(Le(s.deckWidth+16,4.6,8.5,0,t+11.5,e*4));let u=new ye(Gt(l),r.concrete);u.castShadow=!0,u.receiveShadow=!0,o.add(u);let p=[];for(let d of[-1,1])p.push(Le(3.2,4.2,2.2,d*a,t+2.5,-e*2.5));let f=new ye(Gt(p),r.darkSteel);return o.add(f),o}function Pd(i,e,t,n,s,r){let o=new it,a=e>i?1:-1,l=Math.abs(e-i),c=36,h=[];for(let u=32;u<=l-12;u+=c){let p=i+a*u,f=t(p)-n-1.2,d=f+16;for(let S of[-1,1]){let m=new Pt(2.1,2.8,d,10);m.translate(S*(s.deckWidth*.34),f-d/2,p),h.push(m)}h.push(Le(s.deckWidth+1.5,3.2,4.4,0,f-1.4,p)),h.push(Le(s.deckWidth*.68+2,2.4,3.2,0,f*.45,p))}if(h.length){let u=new ye(Gt(h),r.concrete);u.castShadow=!0,u.receiveShadow=!0,o.add(u)}return o}function v_(i,e,t,n){let s=new it,r=t.deckWidth/2,o=rh({route:"101",title:t.doubleDeck?"SPLIT DECK":"BAY CROSSING",subtitle:t.doubleDeck?"CENTER & SIDE RAMPS  \xB7  CROSSOVER AHEAD":"MAIN SPAN  \xB7  6 EXPRESS LANES"}),a=rh({route:"01",title:"BAY CROSSING",subtitle:"CENTER TUNNEL RAMPS  \xB7  WATCH ONCOMING"}),l=new ke({map:o,roughness:.42,metalness:.12}),c=new ke({map:a,roughness:.42,metalness:.12});return i.forEach((h,u)=>{let p=new it,f=e(h);p.position.set(0,f,h);let d=[],S=9.4;for(let g of[-1,1])d.push(Le(.55,S,.55,g*(r+.1),S/2,0)),d.push(Le(.55,S,.55,g*(r+.1),S/2,1.3));d.push(Le(t.deckWidth+.8,.38,.38,0,S-.2,0)),d.push(Le(t.deckWidth+.8,.38,.38,0,S-.2,1.3)),d.push(Le(t.deckWidth+.8,.38,.38,0,S-1.6,0)),d.push(Le(t.deckWidth+.8,.38,.38,0,S-1.6,1.3));let m=new ye(Gt(d),n.galvanized);m.castShadow=!0,p.add(m);for(let g of[-1,1]){let y=new ye(new He(11.8,4.1,.2),u%2===0?l:c);y.position.set(g*(r*.54),S-1.1,.65),g<0&&(y.rotation.y=Math.PI),p.add(y)}s.add(p)}),s}function Dd(i={}){let e={...ah,...i},t=Math.max(12,Math.round(e.mainSpan/e.bayLength)|0),n=t%2===0?t:t+1,s=Math.max(6,Math.round(e.sideSpan/e.bayLength)|0),r=Math.max(4,Math.round(e.approachLength/e.bayLength)|0);e.mainSpan=n*e.bayLength,e.sideSpan=s*e.bayLength,e.approachLength=r*e.bayLength;let o=e.doubleDeck?Math.max(e.trussDepth,9.8):e.trussDepth,a=-(o-.88),l=e.mainSpan/2,c=l+e.sideSpan,h=c+e.approachLength,u=e.deckWidth/2+1.15,p=Id(e.deckWidth,e.lanesPerDirection);function f(_e,ve="top"){let Ie=Math.min(1,Math.abs(_e)/h),D=e.deckCamber*(1-Ie*Ie*1.45),b=e.deckClearance+D;return ve==="bottom"&&e.doubleDeck?b+a:b}function d(_e){return(f(_e+.25)-f(_e-.25))/(2*.25)}let S=e.towerHeight+1.2,m=f(0)+3.4,g=f(c)+2.6;function y(_e){let ve=Math.abs(_e);if(ve<=l){let q=ve/l;return m+(S-m)*(q*q)}let Ie=Math.min(1,(ve-l)/e.sideSpan),D=S*(1-Ie)+g*Ie,b=11.5*Math.sin(Ie*Math.PI);return D-b}let v=Ed({lanesPerDirection:e.lanesPerDirection,weathering:e.weathering}),M=bd({paintColor:e.paintColor,weathering:e.weathering}),w=sh({tideStain:!1,weathering:e.weathering}),T=sh({tideStain:!0,weathering:e.weathering}),x=wd({paintColor:e.paintColor}),_={asphalt:new ke({map:v.map,roughnessMap:v.roughnessMap,bumpMap:v.bumpMap,bumpScale:.12,roughness:.92,metalness:.05}),steel:new ke({map:M.map,roughnessMap:M.roughnessMap,bumpMap:M.bumpMap,bumpScale:.09,roughness:.56,metalness:.42}),concrete:new ke({map:w.map,roughnessMap:w.roughnessMap,bumpMap:w.bumpMap,bumpScale:.14,roughness:.9,metalness:.04}),tideConcrete:new ke({map:T.map,roughnessMap:T.roughnessMap,bumpMap:T.bumpMap,bumpScale:.16,roughness:.86,metalness:.06}),cable:new ke({map:x.map,bumpMap:x.bumpMap,bumpScale:.12,roughness:.44,metalness:.62}),suspenderSteel:new ke({color:"#b7bec7",roughness:.34,metalness:.82}),darkSteel:new ke({color:"#2b2f36",roughness:.52,metalness:.72}),galvanized:new ke({color:"#8e969e",roughness:.45,metalness:.7}),fenderDark:new ke({color:"#1e2022",roughness:.88,metalness:.08}),lampGlow:new ke({color:"#fff5dc",emissive:new we("#ffb85c"),emissiveIntensity:1.6,roughness:.2}),tunnelLight:new ke({color:"#fff4d8",emissive:new we("#ffcf86"),emissiveIntensity:2.8,roughness:.25}),beaconRed:new ke({color:"#ff3b30",emissive:new we("#ff2a1f"),emissiveIntensity:4,roughness:.2}),navGreen:new ke({color:"#34d399",emissive:new we("#10b981"),emissiveIntensity:3.5,roughness:.2}),rampAsphalt:new ke({map:Td(),roughness:.88,metalness:.06}),rampUpGlow:new ke({color:"#6ee7b7",emissive:new we("#10b981"),emissiveIntensity:3.6,roughness:.2}),rampDownGlow:new ke({color:"#7dd3fc",emissive:new we("#0ea5e9"),emissiveIntensity:3.6,roughness:.2}),crossoverGlow:new ke({color:"#fde68a",emissive:new we("#f59e0b"),emissiveIntensity:3.2,roughness:.2}),rampSignUp:new ke({map:oh({direction:"up",title:"UPPER DECK",subtitle:"CLIMB RAMP  \u25B2"}),roughness:.4,metalness:.1}),rampSignDown:new ke({map:oh({direction:"down",title:"LOWER DECK",subtitle:"UNDERGROUND RAMP  \u25BC"}),roughness:.4,metalness:.1})},I=new it;I.name="Level1_ProceduralSuspensionBridge";let A=n+s*2+r*2,R=-h+e.bayLength/2,E=_e=>R+_e*e.bayLength,F=Array.from({length:A},()=>({openCenterSlots:!1,openMedianTop:!1,openMedianBottom:!1,openTopPlusX:!1,openBottomPlusX:!1,openTopMinusX:!1,openBottomMinusX:!1})),C=[],O=[],V=[];if(e.doubleDeck){let _e=r+1,ve=r+s+2,Ie=r+s+Math.floor(n/2),D=r+s+n+1,b=ve+1,q=b+4,ge=Math.max(q+5,Ie+2),ce=Math.min(r+s+n-3,ge+4);q<ge-2&&C.push({id:"center-st1",startBay:b,endBay:q,plusX:{fromDeck:"top",toDeck:"bottom",label:"Center Underground Ramp \u25BC"},minusX:{fromDeck:"bottom",toDeck:"top",label:"Oncoming Climb Ramp \u25B2"}}),ce-ge>=4&&C.push({id:"center-st2",startBay:ge,endBay:ce,plusX:{fromDeck:"bottom",toDeck:"top",label:"Center Climb Ramp \u25B2"},minusX:{fromDeck:"top",toDeck:"bottom",label:"Oncoming Underground Ramp \u25BC"}});for(let te of C){for(let z=te.startBay;z<=te.endBay;z++)F[z].openCenterSlots=!0;let de=[te.startBay-2,te.startBay-1],be=[te.endBay+1,te.endBay+2];for(let z of[de,be]){let he=z.filter(ae=>ae>=2&&ae<A-2&&!F[ae].openCenterSlots);if(he.length){for(let ae of he)F[ae].openMedianTop=!0,F[ae].openMedianBottom=!0;V.push({zStart:E(he[0])-e.bayLength/2,zEnd:E(he[he.length-1])+e.bayLength/2})}}}Ie-1>=0&&!F[Ie].openCenterSlots&&!F[Ie-1].openCenterSlots&&(F[Ie-1].openMedianTop=!0,F[Ie-1].openMedianBottom=!0,F[Ie].openMedianTop=!0,F[Ie].openMedianBottom=!0,V.push({zStart:E(Ie-1)-e.bayLength/2,zEnd:E(Ie)+e.bayLength/2}));let Me=4,Pe=[{id:"side-south-r",sideSign:1,entryBay:_e,exitBay:_e+Me+1,fromDeck:"top",toDeck:"bottom",label:"South Outer Lower Ramp \u25BC"},{id:"side-south-l",sideSign:-1,entryBay:_e,exitBay:_e+Me+1,fromDeck:"bottom",toDeck:"top",label:"South Oncoming Upper Ramp \u25B2"},{id:"side-north-r",sideSign:1,entryBay:D,exitBay:D+Me+1,fromDeck:"bottom",toDeck:"top",label:"North Outer Upper Ramp \u25B2"},{id:"side-north-l",sideSign:-1,entryBay:D,exitBay:D+Me+1,fromDeck:"top",toDeck:"bottom",label:"North Oncoming Lower Ramp \u25BC"}];for(let te of Pe)if(te.entryBay>=1&&te.exitBay<A-1){let de=E(te.entryBay),be=E(te.exitBay);de<-l&&be>-l||de<l&&be>l||(O.push(te),te.sideSign===1?(F[te.entryBay][te.fromDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0,F[te.exitBay][te.toDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0):(F[te.entryBay][te.fromDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0,F[te.exitBay][te.toDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0))}}let U=new Map;function Z(_e){let ve=[_e.openCenterSlots?1:0,_e.openMedianTop?1:0,_e.openMedianBottom?1:0,_e.openTopPlusX?1:0,_e.openBottomPlusX?1:0,_e.openTopMinusX?1:0,_e.openBottomMinusX?1:0].join("");return U.has(ve)||U.set(ve,y_(e,o,a,_e)),U.get(ve)}let G=new it;G.name="ModularDeckBays";let K=[];for(let _e=0;_e<A;_e++){let ve=E(_e),Ie=f(ve),D=d(ve),b=Math.abs(ve)<=l?"main":Math.abs(ve)<=c?"side":"approach",q=F[_e],ge=Z(q),ce=new it;ce.position.set(0,Ie,ve),ce.rotation.x=-Math.atan(D);let Me=new ye(ge.asphaltGeo,_.asphalt);Me.receiveShadow=!0,ce.add(Me);let Pe=new ye(ge.concreteGeo,_.concrete);Pe.castShadow=!0,Pe.receiveShadow=!0,ce.add(Pe);let te=new ye(ge.steelGeo,_.steel);te.castShadow=!0,te.receiveShadow=!0,ce.add(te);let de=new ye(ge.darkGeo,_.darkSteel);if(ce.add(de),ge.lowerLightGeo){let be=new ye(ge.lowerLightGeo,_.tunnelLight);ce.add(be)}if(q.openMedianTop)for(let be of[-5.5,0,5.5]){let z=new ye(new He(.42,.08,1.8),_.crossoverGlow);if(z.position.set(0,.04,be),ce.add(z),e.doubleDeck&&q.openMedianBottom){let he=new ye(new He(.42,.08,1.8),_.crossoverGlow);he.position.set(0,a+.04,be),ce.add(he)}}G.add(ce),K.push({index:_e,zone:b,flags:q,z:ve,baseY:Ie,basePitch:-Math.atan(D),group:ce})}I.add(G);let ne=[];if(e.doubleDeck){let _e=new it;_e.name="AllInterDeckTransferRamps";let ve=e.deckWidth/2;for(let b of C){let q=E(b.startBay)-e.bayLength/2,ge=E(b.endBay)+e.bayLength/2,ce=q+6,Me=ge-6,Pe=Me-ce;for(let te of[1,-1]){let de=te===1?b.plusX:b.minusX,be=de.toDeck==="top",z=te*p.center,he=p.width-.36,ae=At=>{let fn=Math.max(0,Math.min(1,(At-ce)/Pe)),St=fn*fn*(3-2*fn);return f(At,de.fromDeck)*(1-St)+f(At,de.toDeck)*St},Ce=At=>(ae(At+.25)-ae(At-.25))/(2*.25),Te=new it,Re=[],Ve=[],je=18,Se=(ge-q)/je;for(let At=0;At<je;At++){let fn=q+At*Se,St=fn+Se,Nt=(fn+St)*.5,Mn=ae(fn),Ut=ae(St),Jt=(Mn+Ut)*.5,ai=Ut-Mn,Kt=Math.hypot(Se,ai)+.08,Kn=-Math.atan2(ai,Se),ln=new ye(new He(he,.52,Kt),_.rampAsphalt);if(ln.position.set(z,Jt-.26,Nt),ln.rotation.x=Kn,ln.receiveShadow=!0,Te.add(ln),Re.push(Le(he+.25,.72,Kt,z,Jt-.85,Nt,Kn,0,0)),At%3===1){let Sn=f(Nt,"bottom"),En=Math.max(.4,Jt-.85-Sn);En>.5&&(Re.push(Le(.28,En,.45,z-he*.46,Sn+En/2,Nt)),Re.push(Le(.28,En,.45,z+he*.46,Sn+En/2,Nt)))}At%2===0&&(Ve.push(Le(.14,.14,1.2,z-he*.45,Jt+.16,Nt,Kn,0,0)),Ve.push(Le(.14,.14,1.2,z+he*.45,Jt+.16,Nt,Kn,0,0)))}let Ge=q-2,Je=f(Ge,de.fromDeck),Ne=de.fromDeck==="top"?6.2:5.5;Re.push(Le(.32,Ne,.32,z-he*.48,Je+Ne/2,Ge)),Re.push(Le(.32,Ne,.32,z+he*.48,Je+Ne/2,Ge)),Re.push(Le(he+.4,.34,.34,z,Je+Ne,Ge));let ht=new ye(new He(he*.92,1.45,.18),be?_.rampSignUp:_.rampSignDown);ht.position.set(z,Je+Ne-.65,Ge-.18),ht.rotation.y=Math.PI,Te.add(ht);let bt=new ye(Gt(Re),_.steel);bt.castShadow=!0,bt.receiveShadow=!0,Te.add(bt),Te.add(new ye(Gt(Ve),be?_.rampUpGlow:_.rampDownGlow)),_e.add(Te),ne.push({id:`${b.id}-${te>0?"r":"l"}`,kind:"center",label:de.label,fromDeck:de.fromDeck,toDeck:de.toDeck,sideSign:te,zEntryStart:q-6,zSlopeStart:ce,zSlopeEnd:Me,zExitEnd:ge+6,centerX:z,width:he,minX:Math.min(te*p.innerEdge,te*p.outerEdge)+.35,maxX:Math.max(te*p.innerEdge,te*p.outerEdge)-.35,getY:ae,getSlope:Ce})}}let Ie=5.2,D=Ie/2;for(let b of O){let q=b.sideSign,ge=q*(ve+4.55),ce=E(b.entryBay)-e.bayLength/2,Me=E(b.entryBay)+e.bayLength/2,Pe=E(b.exitBay)-e.bayLength/2,te=E(b.exitBay)+e.bayLength/2,de=Pe-Me,be=b.toDeck==="top",z=St=>{let Nt=Math.max(0,Math.min(1,(St-Me)/de)),Mn=Nt*Nt*(3-2*Nt);return f(St,b.fromDeck)*(1-Mn)+f(St,b.toDeck)*Mn},he=St=>(z(St+.25)-z(St-.25))/(2*.25),ae=new it,Ce=[],Te=[],Re=[],Ve=22,je=(te-ce)/Ve;for(let St=0;St<Ve;St++){let Nt=ce+St*je,Mn=Nt+je,Ut=(Nt+Mn)*.5,Jt=z(Nt),ai=z(Mn),Kt=(Jt+ai)*.5,Kn=ai-Jt,ln=Math.hypot(je,Kn)+.08,Sn=-Math.atan2(Kn,je),En=new ye(new He(Ie-.5,.55,ln),_.rampAsphalt);En.position.set(ge,Kt-.28,Ut),En.rotation.x=Sn,En.receiveShadow=!0,ae.add(En),Ce.push(Le(Ie+.35,.85,ln,ge,Kt-.92,Ut,Sn,0,0));let jn=ge+q*(D-.15),Tl=ge-q*(D-.15);if(Te.push(Le(.45,1.05,ln,jn,Kt+.5,Ut,Sn,0,0)),Ce.push(Le(.14,.14,ln,jn,Kt+1.38,Ut,Sn,0,0)),Ut<Me+1.2||Ut>Pe-1.2||Te.push(Le(.42,.95,ln,Tl,Kt+.45,Ut,Sn,0,0)),St%2===0&&Re.push(Le(.16,.26,.72,jn-q*.28,Kt+.88,Ut,Sn,0,0)),St%2===1){let $s=q*(ve+.45),lo=f(Ut,"top")-o,Rl=f(Ut,"top")-.65;Ce.push(yn(new L($s,Kt-1.05,Ut),new L(jn-q*.15,Kt-1.05,Ut),.46,.52));let Cl=Kt-1.05>lo+2.4?lo+.2:Rl-.2;Ce.push(yn(new L($s,Cl,Ut),new L(ge+q*(D*.55),Kt-1.15,Ut),.42,.44))}}let Se=ce+3,Ge=f(Se,b.fromDeck),Je=be?5.6:6.4;Ce.push(Le(.4,Je,.4,q*(ve+1.5),Ge+Je/2,Se)),Ce.push(Le(.4,Je,.4,ge+q*D,Ge+Je/2,Se)),Ce.push(Le(Ie+1.8,.42,.42,ge-q*.2,Ge+Je,Se));let Ne=new ye(new He(5.2,1.55,.18),be?_.rampSignUp:_.rampSignDown);Ne.position.set(ge-q*.25,Ge+Je-.65,Se-.22),Ne.rotation.y=Math.PI,ae.add(Ne);for(let St=0;St<4;St++){let Nt=ce+2+St*3.5,Mn=f(Nt,b.fromDeck);Re.push(Le(.28,.12,1.2,q*(ve+1.25+St*.65),Mn+.08,Nt))}let ht=new ye(Gt(Ce),_.steel);ht.castShadow=!0,ht.receiveShadow=!0,ae.add(ht);let bt=new ye(Gt(Te),_.concrete);bt.castShadow=!0,bt.receiveShadow=!0,ae.add(bt),ae.add(new ye(Gt(Re),be?_.rampUpGlow:_.rampDownGlow)),_e.add(ae);let At=ge-q*(D-.65),fn=ge+q*(D-.85);ne.push({id:b.id,kind:"side",label:b.label,fromDeck:b.fromDeck,toDeck:b.toDeck,sideSign:q,entryBay:b.entryBay,exitBay:b.exitBay,zEntryStart:ce,zSlopeStart:Me,zSlopeEnd:Pe,zExitEnd:te,centerX:ge,width:Ie,minX:Math.min(At,fn),maxX:Math.max(At,fn),getY:z,getSlope:he})}I.add(_e)}let fe={..._,steel:_.steel.clone(),concrete:_.concrete.clone(),tideConcrete:_.tideConcrete.clone(),darkSteel:_.darkSteel.clone(),fenderDark:_.fenderDark.clone(),beaconRed:_.beaconRed},H=[Rd(-l,e,o,fe),Rd(l,e,o,fe)];H.forEach(_e=>I.add(_e.group));let N=[];for(let _e of[-1,1]){let ve=[];for(let ge=0;ge<=140;ge++){let ce=-c+ge/140*(c*2);ve.push(new L(_e*u,y(ce),ce))}let D=new Bn(ve),b=new ii(D,160,e.cableRadius,14,!1),q=new ye(b,_.cable);q.castShadow=!0,I.add(q),N.push({side:_e,curve:D,mesh:q})}let k=K.filter(_e=>_e.zone!=="approach"&&Math.abs(Math.abs(_e.z)-l)>=8),le=new Pt(.085,.085,1,8),xe=new Pt(e.cableRadius+.16,e.cableRadius+.16,1.05,12);xe.rotateX(Math.PI/2);let ee=[];for(let _e of k)for(let ve of[-1,1]){let Ie=_e.flags;ve===1&&(Ie.openTopPlusX||Ie.openBottomPlusX)||ve===-1&&(Ie.openTopMinusX||Ie.openBottomMinusX)||ee.push({bay:_e,s:ve})}let oe=new Cn(le,_.suspenderSteel,ee.length*2),j=new Cn(xe,_.darkSteel,ee.length);oe.castShadow=!0;let J=new Lt,B=[],Q=0,$=0;for(let{bay:_e,s:ve}of ee){let Ie=_e.z,D=y(Ie),b=_e.baseY-.35,q=Math.max(1,D-b),ge=y(Ie+.5)-y(Ie-.5),ce=ve*u;J.position.set(ce,D,Ie),J.rotation.set(-Math.atan(ge),0,0),J.scale.set(1,1,1),J.updateMatrix(),j.setMatrixAt($++,J.matrix);for(let Me of[-.18,.18])J.position.set(ce,b+q/2,Ie+Me),J.rotation.set(0,0,0),J.scale.set(1,q,1),J.updateMatrix(),oe.setMatrixAt(Q,J.matrix),B.push({bayIndex:_e.index,instanceId:Q,side:ve,x:ce,z:Ie+Me,topY:D,bottomY:b}),Q++}oe.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,I.add(oe),I.add(j);let X=[Cd(-c,-1,f(-c),o,e,fe),Cd(c,1,f(c),o,e,fe)];X.forEach(_e=>I.add(_e));let se=[Pd(-c,-h,f,o,e,fe),Pd(c,h,f,o,e,fe)];se.forEach(_e=>I.add(_e));let pe=K.filter((_e,ve)=>ve%2===0&&!_e.flags.openMedianTop),me=[];me.push(Le(.24,9.5,.24,0,4.75,0));for(let _e of[-1,1])me.push(yn(new L(0,8.6,0),new L(_e*2.8,9.6,0),.14,.14)),me.push(Le(.95,.22,.42,_e*3.1,9.6,0));let Ae=new Cn(Gt(me),_.galvanized,pe.length),Be=new Cn(new He(.75,.14,.34),_.lampGlow,pe.length*2),$e=0;pe.forEach((_e,ve)=>{J.position.set(0,_e.baseY+1,_e.z),J.rotation.set(0,0,0),J.scale.set(1,1,1),J.updateMatrix(),Ae.setMatrixAt(ve,J.matrix);for(let Ie of[-1,1])J.position.set(Ie*3.1,_e.baseY+10.46,_e.z),J.updateMatrix(),Be.setMatrixAt($e++,J.matrix)}),Ae.instanceMatrix.needsUpdate=!0,Be.instanceMatrix.needsUpdate=!0,I.add(Ae),I.add(Be);let et=v_([-c-32,-l*.82,l*.82,c+32],f,e,_);I.add(et);let ot=f(0)-o-1;for(let _e of[-1,1]){let ve=new ye(new Zt(.62,10,8),_.navGreen);ve.position.set(_e*(e.deckWidth/2+.8),ot,0),I.add(ve)}let W=0;I.traverse(_e=>{if(_e.isMesh&&_e.geometry){let ve=_e.geometry,Ie=ve.index?ve.index.count/3:(ve.attributes.position?.count||0)/3;W+=Ie*(_e.isInstancedMesh?_e.count:1)}});function xt(){I.traverse(_e=>{_e.geometry&&_e.geometry.dispose()}),Object.values(_).forEach(_e=>{_e.map&&_e.map.dispose(),_e.roughnessMap&&_e.roughnessMap.dispose(),_e.bumpMap&&_e.bumpMap.dispose(),_e.dispose()}),[fe.steel,fe.concrete,fe.tideConcrete,fe.darkSteel,fe.fenderDark].forEach(_e=>_e.dispose())}function tt(_e){_e&&(Object.values(_).forEach(ve=>_e.attachToMaterial(ve)),et.traverse(ve=>{ve.isMesh&&ve.material&&ve.material!==_.galvanized&&_e.attachToMaterial(ve.material)}))}let ct=f(l,"top")-o-.35,De=f(0,"top")-o-.35;return{root:I,params:e,effectiveTrussD:o,lowerDeckOffsetY:a,centerSlot:p,deckBays:K,deckRamps:ne,medianOpenZones:V,towers:H,mainCables:N,suspenders:B,ropeInst:oe,anchorages:X,viaducts:se,mats:_,getDeckY:f,getDeckSlope:d,getMainCableY:y,getLaneX:(_e,ve)=>__(e.deckWidth,e.lanesPerDirection,_e,ve),attachWindSway:tt,suspHalfLen:c,deckUndersideTowerY:ct,deckUndersideMidY:De,totalLength:h*2,totalHalfLen:h,stats:{totalLengthMeters:Math.round(h*2),mainSpanMeters:e.mainSpan,towerHeightMeters:e.towerHeight,bayCount:K.length,centerRampCount:ne.filter(_e=>_e.kind==="center").length,sideRampCount:ne.filter(_e=>_e.kind==="side").length,rampCount:ne.length,crossoverCount:V.length,suspenderCount:B.length,decks:e.doubleDeck?2:1,triangles:Math.round(W)},dispose:xt}}function M_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function S_(){let i=document.createElement("canvas");i.width=256,i.height=64;let e=i.getContext("2d");e.fillStyle="#f2f4f7",e.fillRect(0,0,256,64),e.fillStyle="#f97316";for(let n=-64;n<320;n+=48)e.beginPath(),e.moveTo(n,0),e.lineTo(n+24,0),e.lineTo(n+8,64),e.lineTo(n-16,64),e.closePath(),e.fill();let t=new Ct(i);return t.wrapS=pn,t.wrapT=pn,t.colorSpace=at,t}function Ld(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#121316",t.fillRect(0,0,256,128),t.strokeStyle="#f59e0b",t.lineWidth=4,t.strokeRect(4,4,248,120),t.fillStyle="#fbbf24";let n=i>=0?1:-1,s=[66,128,190];for(let o of s)for(let a=-34;a<=34;a+=11){let l=o-Math.abs(a)*.65*n;t.beginPath(),t.arc(l,64+a,4.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(l+12*n,64+a,4.2,0,Math.PI*2),t.fill()}let r=new Ct(e);return r.colorSpace=at,r}function Nd(i){let e=new it,t=new ye(new He(.42,.06,.42),i.rubber);t.position.y=.03,e.add(t);let n=new ye(new _i(.16,.78,10),i.orange);n.position.y=.44,e.add(n);let s=new ye(new Pt(.088,.115,.14,10),i.reflective);return s.position.y=.52,e.add(s),e}function E_(i){let e=new it,t=new ye(new He(2.2,.55,6.2),i.darkMetal);t.position.set(0,.62,0),e.add(t);let n=new ye(new He(2.15,1.55,2.2),i.workYellow);n.position.set(0,1.62,1.75),n.castShadow=!0,e.add(n);let s=new ye(new He(2.02,.68,1.85),i.glass);s.position.set(0,1.88,1.85),e.add(s);let r=new ye(new He(2.26,.72,3.6),i.workYellow);r.position.set(0,1.24,-1.15),r.castShadow=!0,e.add(r);let o=new Pt(.16,.16,3.1,8);o.rotateX(Math.PI/2);for(let c of[-.55,0,.55]){let h=new ye(o,i.steelPlate);h.position.set(c,1.68,-1.15),e.add(h)}let a=new Pt(.46,.46,.32,12);a.rotateZ(Math.PI/2);for(let c of[-1.06,1.06])for(let h of[-1.9,1.85]){let u=new ye(a,i.rubber);u.position.set(c,.46,h),e.add(u)}let l=new ye(new He(1.15,.22,.28),i.amberGlow);return l.position.set(0,2.52,1.65),e.add(l),e}function b_(i,e,t){let n=new it,s=i*.48,r=new Pt(s,s,e,14,1,!0,-Math.PI/2,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let o=new ye(r,t.domeCanopy);o.position.set(0,1.45,0),o.castShadow=!0,n.add(o);let a=new Ki(s+.04,.075,8,16,Math.PI);for(let c=-e/2;c<=e/2+.01;c+=e/4){let h=new ye(a,t.orange);h.position.set(0,1.45,c),n.add(h)}for(let c of[-s,s])for(let h of[-e/2,0,e/2]){let u=new ye(new He(.14,1.5,.14),t.darkMetal);u.position.set(c,.75,h),n.add(u)}let l=new ye(new He(i*.78,.08,e*.84),t.steelPlate);return l.position.set(0,.04,0),n.add(l),n}function Ud(i,{count:e=4,seed:t=2026}={}){let n=M_(t),s=new it;s.name="ProceduralRoadworkZones";let r=S_(),o=Ld(1),a=Ld(-1),l={orange:new ke({color:"#f97316",roughness:.42,metalness:.05}),reflective:new ke({color:"#f8fafc",emissive:"#e2e8f0",emissiveIntensity:.45,roughness:.25}),rubber:new ke({color:"#1a1c20",roughness:.9}),barrier:new ke({map:r,roughness:.58,metalness:.04}),workYellow:new ke({color:"#eab308",roughness:.42,metalness:.25}),darkMetal:new ke({color:"#2b2f38",roughness:.5,metalness:.72}),steelPlate:new ke({color:"#525864",roughness:.55,metalness:.78}),glass:new ke({color:"#1b2430",roughness:.14,metalness:.75}),amberGlow:new ke({color:"#fde68a",emissive:new we("#f59e0b"),emissiveIntensity:4.5,roughness:.2}),floodGlow:new ke({color:"#ffffff",emissive:new we("#fff5d6"),emissiveIntensity:4.2,roughness:.2}),arrowRight:new ke({map:o,emissiveMap:o,emissive:new we("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),arrowLeft:new ke({map:a,emissiveMap:a,emissive:new we("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),domeCanopy:new ke({color:"#e5e7eb",roughness:.65,metalness:.05,side:On})},c=[],h=i.params,u=i.totalHalfLen-95,p=(h.deckWidth*.5-.107*h.deckWidth)/h.lanesPerDirection,f=h.doubleDeck?["top","bottom"]:["top"],d=0;for(;c.length<e&&d<e*20;){d++;let y=f[c.length%f.length],v=n()<.5?1:-1,M=v,w=n()<.65?h.lanesPerDirection-1:0,T=w===0?1:w-1,x=(n()*2-1)*u,_=36+Math.floor(n()*3)*10;if(c.some(X=>X.deck===y&&X.sideSign===v&&Math.abs(X.zCenter-x)<135)||i.deckRamps?.length&&i.deckRamps.some(se=>{if(se.sideSign!==v)return!1;if(se.kind==="center"&&w===0)return x>se.zEntryStart-45&&x<se.zExitEnd+45;if(se.kind==="side"&&w===h.lanesPerDirection-1){let pe=se.fromDeck===y&&Math.abs(x-se.zEntryStart)<58,me=se.toDeck===y&&Math.abs(x-se.zExitEnd)<58;return pe||me}return!1}))continue;let A=i.getLaneX(v,w),R=i.getLaneX(v,T),E=R>A?1:-1,F=x-M*(_/2+28),C=x-M*(_/2),O=x+M*(_/2),V=new it,U=i.getDeckY(x,y),Z=i.getDeckSlope(x);V.position.set(0,0,0);let G=(X,se,pe,me=0)=>{let Ae=i.getDeckY(pe,y),Be=i.getDeckSlope(pe);X.position.set(se,Ae,pe),X.rotation.order="YXZ",X.rotation.y=me,X.rotation.x=-Math.atan(Be)*(Math.cos(me)>=0?1:-1),V.add(X)},K=9,ne=A-E*(p*.45),fe=A+E*(p*.48);for(let X=0;X<K;X++){let se=X/(K-1),pe=ne*(1-se)+fe*se,me=F+M*(se*28);G(Nd(l),pe,me,0)}let H=Math.floor(_/5.5);for(let X=0;X<=H;X++){let se=C+M*(X*(_/H));if(X%2===0){let pe=new ye(new He(.45,.92,3.6),l.barrier);pe.castShadow=!0;let me=new it;pe.position.y=.46,me.add(pe),G(me,fe,se,0)}else G(Nd(l),fe,se,0)}let N=new it,k=new ye(new He(2.1,.42,2.4),l.darkMetal);k.position.y=.6,N.add(k);let le=new ye(new He(.18,2.2,.18),l.darkMetal);le.position.y=1.65,N.add(le);let xe=M*E>0?l.arrowLeft:l.arrowRight,ee=new ye(new He(2.8,1.45,.18),xe);ee.position.y=2.85,N.add(ee),G(N,A,C+M*2.5,M>0?Math.PI:0);let oe=b_(Math.min(p*.9,3.6),11.5,l);G(oe,A,x-M*3,0);let j=E_(l);G(j,A,O-M*7.5,M>0?0:Math.PI);let J=new it,B=new ye(new He(1.1,.75,1.4),l.workYellow);B.position.y=.4,J.add(B);let Q=new ye(new He(.12,4.4,.12),l.darkMetal);Q.position.y=2.6,J.add(Q);let $=new ye(new He(1.2,.32,.25),l.floodGlow);$.position.y=4.85,J.add($),G(J,A-E*.6,x+M*6.5,0),s.add(V),c.push({deck:y,sideSign:v,dir:M,laneIdx:w,mergeLaneIdx:T,laneX:A,mergeX:R,zCenter:x,zUpstream:F,zWorkStart:C,zWorkEnd:O,yMid:U,slopeMid:Z})}function S(y){let v=.5+.5*Math.sin(y*7.5);l.amberGlow.emissiveIntensity=1.6+v*5.2,l.arrowLeft.emissiveIntensity=1.1+(Math.floor(y*2.6)%2?2.4:.35),l.arrowRight.emissiveIntensity=1.1+(Math.floor(y*2.6)%2?2.4:.35)}function m(){s.traverse(y=>{y.geometry&&y.geometry.dispose()}),r.dispose(),o.dispose(),a.dispose(),Object.values(l).forEach(y=>y.dispose())}function g(y){y&&Object.values(l).forEach(v=>y.attachToMaterial(v))}return{root:s,zones:c,update:S,attachWindSway:g,dispose:m}}var w_=["#d8dde6","#1e2430","#b91c1c","#1d4ed8","#374151","#f3f4f6","#0f766e","#d97706","#4338ca","#3f6212"];function T_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function El(i,e,t,n,s){let r=new Pt(t,t,n,12);r.rotateZ(Math.PI/2);let o=new Pt(t*.56,t*.56,n+.03,10);o.rotateZ(Math.PI/2);for(let[a,l]of e){let c=new ye(r,s.tire);c.position.set(a,t,l),i.add(c);let h=new ye(o,s.alloy);h.position.set(a,t,l),i.add(h)}}function Fd(i,e,t){let n=new it;if(i==="sedan"||i==="player"){let u=i==="player",p=u?4.75:4.55,f=u?2.02:1.88,d=new ye(new He(f,u?.58:.66,p),e);d.position.set(0,u?.62:.68,0),d.castShadow=!0,n.add(d);let S=new ye(new He(f*.84,u?.48:.56,p*.5),e);S.position.set(0,u?1.12:1.24,-.2),S.castShadow=!0,n.add(S);let m=new ye(new He(f*.86,u?.36:.42,p*.44),t.glass);m.position.set(0,u?1.13:1.25,-.18),n.add(m);let g=new ye(new He(f*.82,.16,.08),t.headlight);g.position.set(0,.72,p/2+.02),n.add(g);let y=new ye(new He(f*.86,.16,.08),u?t.playerTail:t.taillight);if(y.position.set(0,.76,-p/2-.02),n.add(y),u){let v=new ye(new He(f*.96,.09,.42),t.carbon);v.position.set(0,1.18,-p/2+.28),n.add(v);for(let w of[-.62,.62]){let T=new ye(new He(.08,.3,.24),t.carbon);T.position.set(w,1,-p/2+.28),n.add(T)}let M=new ye(new He(f+.06,.12,.48),t.carbon);M.position.set(0,.28,p/2-.1),n.add(M)}return El(n,[[-f*.48,1.38],[f*.48,1.38],[-f*.48,-1.38],[f*.48,-1.38]],.36,.26,t),{mesh:n,length:p}}if(i==="suv"){let f=new ye(new He(2.04,.78,4.95),e);f.position.set(0,.82,0),f.castShadow=!0,n.add(f);let d=new ye(new He(2.04*.9,.68,4.95*.64),e);d.position.set(0,1.5,-.32),d.castShadow=!0,n.add(d);let S=new ye(new He(2.04*.92,.48,4.95*.58),t.glass);S.position.set(0,1.52,-.3),n.add(S);for(let y of[-.72,.72]){let v=new ye(new He(.08,.09,2.2),t.alloy);v.position.set(y,1.88,-.35),n.add(v)}let m=new ye(new He(2.04*.82,.19,.08),t.headlight);m.position.set(0,.88,4.95/2+.02),n.add(m);let g=new ye(new He(2.04*.84,.2,.08),t.taillight);return g.position.set(0,.92,-4.95/2-.02),n.add(g),El(n,[[-2.04*.48,1.52],[2.04*.48,1.52],[-2.04*.48,-1.52],[2.04*.48,-1.52]],.42,.28,t),{mesh:n,length:4.95}}if(i==="truck"){let f=new ye(new He(2.26,2.1,2.2),e);f.position.set(0,1.58,8.2/2-1.2),f.castShadow=!0,n.add(f);let d=new ye(new He(2.1,.85,1.9),t.glass);d.position.set(0,1.92,8.2/2-1.04),n.add(d);let S=new ye(new He(2.46,2.75,5.7),t.cargoWhite);S.position.set(0,2.15,-1.15),S.castShadow=!0,n.add(S);let m=new ye(new He(1.9,.45,8.2-.5),t.carbon);m.position.set(0,.62,0),n.add(m);let g=new ye(new He(1.9,.22,.08),t.headlight);g.position.set(0,.92,8.2/2-.08),n.add(g);let y=new ye(new He(2.2,.24,.08),t.taillight);return y.position.set(0,.88,-8.2/2+.1),n.add(y),El(n,[[-1.12,2.7],[1.12,2.7],[-1.14,-2.1],[1.14,-2.1],[-1.14,-3.15],[1.14,-3.15]],.48,.32,t),{mesh:n,length:8.2}}let s=11.4,r=2.55,o=new ye(new He(r,2.55,s),e);o.position.set(0,1.82,0),o.castShadow=!0,n.add(o);let a=new ye(new He(r+.04,1.05,s-.55),t.glass);a.position.set(0,2.18,.08),n.add(a);let l=new ye(new He(1.6,.34,3.6),t.cargoWhite);l.position.set(0,3.22,-.4),n.add(l);let c=new ye(new He(2.15,.24,.08),t.headlight);c.position.set(0,.95,s/2+.02),n.add(c);let h=new ye(new He(2.2,.28,.08),t.taillight);return h.position.set(0,1.05,-s/2-.02),n.add(h),El(n,[[-1.2,3.55],[1.2,3.55],[-1.2,-3.2],[1.2,-3.2]],.5,.34,t),{mesh:n,length:s}}function Bd(i,e=[],{vehicleCount:t=68,seed:n=9182}={}){let s=T_(n),r=new it;r.name="ProceduralBridgeTraffic";let o={glass:new ke({color:"#151d28",roughness:.1,metalness:.85}),tire:new ke({color:"#15171a",roughness:.92}),alloy:new ke({color:"#cbd5e1",roughness:.28,metalness:.88}),carbon:new ke({color:"#1c1f24",roughness:.45,metalness:.55}),cargoWhite:new ke({color:"#e5e7eb",roughness:.62,metalness:.14}),headlight:new ke({color:"#ffffff",emissive:new we("#f0f7ff"),emissiveIntensity:3.2}),taillight:new ke({color:"#dc2626",emissive:new we("#ef4444"),emissiveIntensity:2.6}),playerTail:new ke({color:"#ff2a2a",emissive:new we("#ff1f3d"),emissiveIntensity:4.6}),playerPaint:new ke({color:"#e11d48",roughness:.22,metalness:.65}),busPaint:new ke({color:"#1e40af",roughness:.38,metalness:.35})},a=w_.map(y=>new ke({color:y,roughness:.28,metalness:.58})),l=i.params,c=i.totalHalfLen-10,h=l.doubleDeck?["top","bottom"]:["top"],u=[];for(let y=0;y<t;y++){let v=h[y%h.length],M=s()<.5?1:-1,w=M,T=Math.floor(s()*l.lanesPerDirection),x=s(),_="sedan";T===l.lanesPerDirection-1&&x>.52?_=x>.8?"bus":"truck":x>.66&&(_="suv");let I=_==="bus"?o.busPaint:a[Math.floor(s()*a.length)],{mesh:A,length:R}=Fd(_,I,o),E=(s()*2-1)*c,F=i.getLaneX(M,T),C=_==="bus"||_==="truck"?16+s()*5:T===0?27+s()*8:21+s()*6;A.position.set(F,i.getDeckY(E,v),E),r.add(A);let O={bus:{windSail:1.58,grip:1.75,bodyRollGain:.048,recoverRate:1.65},truck:{windSail:1.42,grip:1.95,bodyRollGain:.042,recoverRate:1.85},suv:{windSail:.96,grip:2.45,bodyRollGain:.032,recoverRate:2.55},sedan:{windSail:.68,grip:3,bodyRollGain:.022,recoverRate:3.2}},V=O[_]||O.sedan;u.push({mesh:A,type:_,length:R,deck:v,sideSign:M,dir:w,baseLane:T,currentLane:T,x:F,z:E,speed:C,targetSpeed:C,yaw:0,windSlipVx:0,bodyRoll:0,windPhase:s()*Math.PI*2,...V})}let f=Fd("player",o.playerPaint,o).mesh;f.visible=!1,r.add(f);let d={active:!1,deck:"top",sideSign:1,x:i.getLaneX(1,1),z:-i.totalHalfLen+70,y:i.getDeckY(-i.totalHalfLen+70,"top"),worldPos:new L(i.getLaneX(1,1),i.getDeckY(-i.totalHalfLen+70,"top"),-i.totalHalfLen+70),worldRoll:0,vx:0,windDriftVx:0,bodyRoll:0,speed:38,minSpeed:10,maxSpeed:68,steerInput:0,throttleInput:0,activeRamp:null,nearbyRamp:null,inCrossover:!1,oncoming:!1,mesh:f};function S(y){y==="bottom"&&!i.params.doubleDeck&&(y="top"),d.deck=y,d.activeRamp=null;let v=i.params.deckWidth*.5-1.95;Math.abs(d.x)>v&&(d.x=i.getLaneX(d.x>=0?1:-1,i.params.lanesPerDirection-1))}function m(y,v=null,M=[]){let w=i.totalHalfLen-8,T=i.params.deckWidth*.5,x=i.deckRamps||[],_=i.medianOpenZones||[],I=i.centerSlot||{innerEdge:1.3,outerEdge:6.4};function A(R,E,F,C,O,V,U,Z){if(v){let G=v.transformPoint(E,F,C),K=G.sway;return R.position.set(G.x,G.y,G.z),R.rotation.order="YXZ",R.rotation.y=(O>0?0:Math.PI)+V+Math.atan(K.dDxDz)*O,R.rotation.x=-Math.atan(U+K.dDyDz)*O,R.rotation.z=(K.roll+Z)*O,G}return R.position.set(E,F,C),R.rotation.order="YXZ",R.rotation.y=(O>0?0:Math.PI)+V,R.rotation.x=-Math.atan(U)*O,R.rotation.z=Z*O,{x:E,y:F,z:C,sway:null}}for(let R=0;R<u.length;R++){let E=u[R],F=E.baseLane,C=E.targetSpeed;if(!E.activeRamp&&E.dir===1)for(let ee of x){if(ee.sideSign!==E.sideSign||ee.fromDeck!==E.deck)continue;let oe=ee.kind==="center"&&E.baseLane===0&&R%2===0,j=ee.kind==="side"&&E.baseLane===i.params.lanesPerDirection-1&&R%3===0;if((oe||j)&&E.z>=ee.zEntryStart-2&&E.z<=ee.zSlopeStart-2){E.activeRamp=ee;break}}if(E.activeRamp){let ee=E.activeRamp,oe=ee.kind==="center"?0:E.baseLane,J=(E.z<ee.zSlopeEnd?ee.centerX:i.getLaneX(E.sideSign,oe))-E.x,B=Math.max(-5.5,Math.min(5.5,J*2.8));E.x+=B*y;let Q=Math.min(E.targetSpeed,24);E.speed+=(Q-E.speed)*Math.min(1,y*4),E.z+=E.speed*y;let $=ee.getY(E.z),X=ee.getSlope(E.z),se=Math.atan2(B,Math.max(8,E.speed));A(E.mesh,E.x,$,E.z,1,se,X,-B*.01),E.z>=ee.zExitEnd&&(E.deck=ee.toDeck,E.activeRamp=null);continue}if(E.deck==="top"&&E.baseLane===0)for(let ee of x){if(ee.kind!=="center"||ee.sideSign!==E.sideSign)continue;let oe=(ee.zEntryStart-E.z)*E.dir,j=(E.z-ee.zExitEnd)*E.dir;if(E.z>=ee.zEntryStart-60&&E.z<=ee.zExitEnd+60||oe<65&&j<25){F=1;break}}for(let ee of e){if(ee.deck!==E.deck||ee.sideSign!==E.sideSign||ee.laneIdx!==F)continue;let oe=(ee.zUpstream-E.z)*E.dir,j=(E.z-ee.zWorkEnd)*E.dir;oe<95&&j<18&&(F=ee.mergeLaneIdx,oe<65&&j<5&&(C=Math.min(C,19)))}let O=!1;for(let ee=0;ee<M.length;ee++){let oe=M[ee];if(oe.deck!==E.deck)continue;let j=(oe.z-E.z)*E.dir;if(j>-6&&j<85){let J=i.getLaneX(E.sideSign,F);if(J>=oe.minX-1.3&&J<=oe.maxX+1.3){let B=F===0?2:0,Q=i.getLaneX(E.sideSign,B);!M.some(X=>X.deck===E.deck&&Math.abs(X.z-oe.z)<28&&Q>=X.minX-1.2&&Q<=X.maxX+1.2)?(F=B,C=Math.min(C,14)):j<48&&(O=!0,C=j<14?0:Math.min(C,(j-10)*.45))}}}let V=i.getLaneX(E.sideSign,F);for(let ee=0;ee<u.length;ee++){if(R===ee)continue;let oe=u[ee];if(oe.activeRamp||oe.deck!==E.deck||oe.sideSign!==E.sideSign||Math.abs(oe.x-V)>2.35&&Math.abs(oe.x-E.x)>2.35)continue;let j=(oe.z-E.z)*E.dir-(oe.length+E.length)*.5;if(j>0&&j<34){let J=Math.max(.15,(j-5)/29);C=Math.min(C,oe.speed*.96+(1-J)*-4),j<7&&(C=Math.min(C,Math.max(4,oe.speed*.7)))}}let U=0,Z=0;if(v){let ee=v.sampleAt(E.z),oe=E.deck==="bottom"?.45:1,j=-9.81*Math.sin(ee.roll),J=-ee.latAccel*.95,B=1+.28*Math.sin(E.z*.045+E.windPhase),Q=ee.windCrossAccel*oe*E.windSail*B,$=j+J+Q,X=Math.max(0,Math.abs($)-E.grip*.36);U=Math.sign($)*X*.92,Z=rn.clamp(-$*E.bodyRollGain,-.22,.22),ee.intensity>.65&&(C*=1-(ee.intensity-.65)*.48)}let G=C<E.speed?16:6.5;E.speed+=Math.sign(C-E.speed)*Math.min(Math.abs(C-E.speed),G*y),E.speed=Math.max(O?0:3,E.speed),E.windSlipVx+=U*y,E.windSlipVx*=Math.exp(-E.recoverRate*y),E.windSlipVx=rn.clamp(E.windSlipVx,-5.8,5.8);let K=V-E.x,fe=rn.clamp(K*(E.recoverRate*.85),-4.6,4.6)+E.windSlipVx;E.x+=fe*y;let H=E.sideSign===1?1.55:-(T-1.75),N=E.sideSign===1?T-1.75:-1.55;E.x<H?(E.x=H,E.windSlipVx=Math.max(0,E.windSlipVx*-.25)):E.x>N&&(E.x=N,E.windSlipVx=Math.min(0,E.windSlipVx*-.25)),E.bodyRoll+=(Z-E.bodyRoll)*Math.min(1,y*7.5);let k=Math.atan2(fe*1.15,Math.max(8,E.speed))*(E.dir>0?1:-1);E.yaw+=(k-E.yaw)*Math.min(1,y*8),E.z+=E.dir*E.speed*y,E.z>w?(E.z=-w,E.x=i.getLaneX(E.sideSign,E.baseLane),E.windSlipVx=0):E.z<-w&&(E.z=w,E.x=i.getLaneX(E.sideSign,E.baseLane),E.windSlipVx=0);let le=i.getDeckY(E.z,E.deck),xe=i.getDeckSlope(E.z);A(E.mesh,E.x,le,E.z,E.dir,E.yaw,xe,E.bodyRoll)}if(d.active){f.visible=!0;let R=d.throttleInput>0?22:d.throttleInput<0?34:5,E=d.throttleInput>0?d.maxSpeed:d.throttleInput<0?d.minSpeed:38;d.speed+=Math.sign(E-d.speed)*Math.min(Math.abs(E-d.speed),R*y),d.z+=d.speed*y,d.z>w-12&&(d.z=-w+20,d.activeRamp=null,d.x=Math.max(-(T-2),Math.min(T-2,d.x)));let F=d.x>=0?1:-1;d.sideSign=F,d.oncoming=d.x<-.5,d.inCrossover=_.some(k=>d.z>=k.zStart-1&&d.z<=k.zEnd+1);let C=d.inCrossover?-(T-1.95):F===1?1.55:-(T-1.95),O=d.inCrossover||F===1?T-1.95:-1.55,V=null;if(!d.activeRamp){for(let k of x)if(k.fromDeck===d.deck){if(k.kind==="center"){if(d.z>=k.zEntryStart&&d.z<=k.zSlopeStart+4&&d.x>=k.minX-.5&&d.x<=k.maxX+.5){d.activeRamp=k;break}}else if(k.kind==="side"&&k.sideSign===F&&d.z>=k.zEntryStart-2&&d.z<=k.zSlopeStart+2){V=k,k.sideSign===1?O=Math.max(O,k.maxX):C=Math.min(C,k.minX),Math.abs(d.x)>T+.65&&d.z>=k.zSlopeStart-1.5&&(d.activeRamp=k);break}}}if(!d.activeRamp&&d.deck==="top")for(let k of x)k.kind!=="center"||k.fromDeck==="top"||k.sideSign!==F||d.z>=k.zEntryStart+3&&d.z<=k.zExitEnd-4&&(k.sideSign===1?C=Math.max(C,I.outerEdge+1.1):O=Math.min(O,-(I.outerEdge+1.1)));let U=i.getDeckY(d.z,d.deck),Z=i.getDeckSlope(d.z);if(d.activeRamp){let k=d.activeRamp;if(d.z<k.zSlopeEnd)C=k.minX,O=k.maxX,U=k.getY(d.z),Z=k.getSlope(d.z);else if(d.z<=k.zExitEnd+2){if(d.deck=k.toDeck,k.kind==="side"){if(k.sideSign===1?(C=1.55,O=k.maxX):(C=k.minX,O=-1.55),d.z>k.zExitEnd-8&&Math.abs(d.x)>T-1.95&&d.steerInput===0){let le=k.sideSign*(T-2.4);d.x+=(le-d.x)*Math.min(1,y*6)}}else C=k.sideSign===1?1.55:-(T-1.95),O=k.sideSign===1?T-1.95:-1.55;U=i.getDeckY(d.z,d.deck),Z=i.getDeckSlope(d.z)}else d.deck=k.toDeck,d.activeRamp=null,d.x=Math.max(-(T-2),Math.min(T-2,d.x)),U=i.getDeckY(d.z,d.deck),Z=i.getDeckSlope(d.z)}let G=0,K=-d.vx*.012;if(v){let k=v.sampleAt(d.z),le=d.deck==="bottom"?.45:1,xe=-9.81*Math.sin(k.roll)-k.latAccel*.85+k.windCrossAccel*le*.62,ee=Math.max(0,Math.abs(xe)-1.15);G=Math.sign(xe)*ee*.85,K+=rn.clamp(-xe*.016,-.11,.11)}d.windDriftVx+=G*y,d.windDriftVx*=Math.exp(-3.4*y),d.windDriftVx=rn.clamp(d.windDriftVx,-6.5,6.5);let ne=-d.steerInput*14.2;d.vx+=(ne-d.vx)*Math.min(1,y*11);let fe=d.vx+d.windDriftVx;if(d.x=Math.max(C,Math.min(O,d.x+fe*y)),(d.x<=C+.02||d.x>=O-.02)&&(d.vx*=.25,d.windDriftVx*=.2),!d.activeRamp&&d.deck==="top"&&M.length)for(let k=0;k<M.length;k++){let le=M[k];if(d.z>=le.zStart-2.4&&d.z<=le.zEnd+2.4&&d.x>=le.minX-1&&d.x<=le.maxX+1){let xe=d.x>=le.x?1:-1;d.x=xe>0?le.maxX+1.15:le.minX-1.15,d.vx=xe*6.5,d.speed=Math.max(d.minSpeed,d.speed*.55)}}if(!d.activeRamp&&V&&Math.abs(d.x)>T+.2&&(U=V.getY(d.z),Z=V.getSlope(d.z)),d.nearbyRamp=null,!d.activeRamp){let k=175;for(let le of x){if(le.fromDeck!==d.deck||le.sideSign!==F)continue;let xe=le.zEntryStart-d.z;xe>-14&&xe<k&&(k=xe,d.nearbyRamp={ramp:le,dist:Math.max(0,Math.round(xe))})}}d.y=U,d.bodyRoll+=(K-d.bodyRoll)*Math.min(1,y*9);let H=Math.atan2(fe,Math.max(12,d.speed))*.85,N=A(f,d.x,U,d.z,1,H,Z,d.bodyRoll);d.worldPos.set(N.x,N.y,N.z),d.worldRoll=N.sway?N.sway.roll:0}else f.visible=!1,d.nearbyRamp=null,d.inCrossover=!1}function g(){r.traverse(y=>{y.geometry&&y.geometry.dispose()}),Object.values(o).forEach(y=>y.dispose()),a.forEach(y=>y.dispose())}return{root:r,vehicles:u,player:d,setPlayerDeck:S,update:m,dispose:g}}var an={calm:{label:"Calm Glass",intensity:.1,deepColor:"#062536",shallowColor:"#0e4d64",foamTint:"#e8f3f8",windSpeed:.55},choppy:{label:"Coastal Chop",intensity:.42,deepColor:"#072230",shallowColor:"#0d4a5c",foamTint:"#eef5f8",windSpeed:.95},violent:{label:"Violent Storm",intensity:.82,deepColor:"#071821",shallowColor:"#143c44",foamTint:"#dce6ec",windSpeed:1.42},hurricane:{label:"Hurricane Surge",intensity:1,deepColor:"#041017",shallowColor:"#123238",foamTint:"#d4dfe6",windSpeed:1.75}},A_=`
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
`,R_=`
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
`;function C_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(235, 244, 250, 0.92)"),t.addColorStop(.42,"rgba(218, 232, 242, 0.45)"),t.addColorStop(1,"rgba(200, 220, 235, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Ct(i);return n.colorSpace=at,n}function Od({towerHalfSpan:i=224,shoreHalfLen:e=544}={}){let t=new it;t.name="ProceduralGerstnerOcean";let n=220,s=new Dn(2,2,n,n);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let R=0;R<r.count;R++){let E=r.getX(R),F=r.getZ(R),C=Math.sign(E)*(Math.abs(E)*650+Math.pow(Math.abs(E),2.75)*2600),O=Math.sign(F)*(Math.abs(F)*780+Math.pow(Math.abs(F),2.75)*2500);r.setXYZ(R,C,0,O)}s.computeBoundingSphere();let o={uTime:{value:0},uIntensity:{value:an.choppy.intensity},uWindSpeed:{value:an.choppy.windSpeed},uWaterLevel:{value:33.5},uDeckUndersideTower:{value:42},uDeckUndersideMid:{value:48.2},uDeckHalfWidth:{value:22},uSunDir:{value:new L(.5,.3,.8).normalize()},uSunColor:{value:new we(16765601)},uSkyTopColor:{value:new we(3829672)},uSkyHorizonColor:{value:new we(13085326)},uDeepColor:{value:new we(an.choppy.deepColor)},uShallowColor:{value:new we(an.choppy.shallowColor)},uFoamTint:{value:new we(an.choppy.foamTint)},uFogColor:{value:new we(12164484)},uFogDensity:{value:42e-5},uTowerHalfSpan:{value:i},uShoreHalfLen:{value:e},uLightningFlash:{value:0}},a=new sn({vertexShader:A_,fragmentShader:R_,uniforms:o}),l=new ye(s,a);l.frustumCulled=!1,t.add(l);let c=280,h=new Float32Array(c*3),u=[];for(let R=0;R<c;R++){let E=R%2===0?-1:1,F=R/c*Math.PI*16+R%7*.4,C=16+R%13*1.45,O=9+R%9*.95;u.push({pierSign:E,angle:F,radX:C,radZ:O,phase:R*.37%1,speed:.38+R%11*.045,rise:5.5+R%7*2.1})}let p=new mt;p.setAttribute("position",new Mt(h,3));let f=C_(),d=new Pn({map:f,color:new we("#dce8f0"),size:13.5,transparent:!0,opacity:0,depthWrite:!1,blending:zi}),S=new Fn(p,d);S.frustumCulled=!1,t.add(S);let m={intensity:an.choppy.intensity,windSpeed:an.choppy.windSpeed,surgeNorm:.88,deepColor:new we(an.choppy.deepColor),shallowColor:new we(an.choppy.shallowColor),foamTint:new we(an.choppy.foamTint)};function g(){return Math.max(8,o.uDeckUndersideTower.value-5)*m.surgeNorm}function y(R){m.surgeNorm=Math.max(0,Math.min(1,Number(R)))}function v(R){let E=an[R]||an.choppy;m.intensity=E.intensity,m.windSpeed=E.windSpeed,m.deepColor.set(E.deepColor),m.shallowColor.set(E.shallowColor),m.foamTint.set(E.foamTint)}function M(R){let E=Math.max(0,Math.min(1,Number(R)));m.intensity=E,m.windSpeed=.5+E*1.25,m.deepColor.set("#062536").lerp(new we("#041017"),E),m.shallowColor.set("#0e4d64").lerp(new we("#123238"),E)}function w(R,E,F=42,C=48.2,O=38){o.uTowerHalfSpan.value=R,o.uShoreHalfLen.value=E,o.uDeckUndersideTower.value=F,o.uDeckUndersideMid.value=C,o.uDeckHalfWidth.value=O*.5+3}function T({sunDir:R,sunColor:E,skyTop:F,skyHorizon:C,fogColor:O,fogDensity:V}){R&&o.uSunDir.value.copy(R).normalize(),E!==void 0&&o.uSunColor.value.set(E),F!==void 0&&o.uSkyTopColor.value.set(F),C!==void 0&&o.uSkyHorizonColor.value.set(C),O!==void 0&&o.uFogColor.value.set(O),V!==void 0&&(o.uFogDensity.value=V)}function x(R,E,F=0){let C=1-Math.exp(-R*2.4);o.uIntensity.value+=(m.intensity-o.uIntensity.value)*C,o.uWindSpeed.value+=(m.windSpeed-o.uWindSpeed.value)*C,o.uWaterLevel.value+=(g()-o.uWaterLevel.value)*(1-Math.exp(-R*1.8)),o.uDeepColor.value.lerp(m.deepColor,C),o.uShallowColor.value.lerp(m.shallowColor,C),o.uFoamTint.value.lerp(m.foamTint,C),o.uLightningFlash.value=F,o.uTime.value+=R;let O=o.uIntensity.value,V=o.uWaterLevel.value,U=o.uDeckUndersideTower.value-.6,Z=Math.max(0,(O-.16)/.84);if(d.opacity=Z*.58,d.size=10+Z*15,Z>.01){let G=o.uTowerHalfSpan.value,K=p.attributes.position.array;for(let ne=0;ne<c;ne++){let fe=u[ne],H=(fe.phase+E*fe.speed*(.85+O*.95))%1,N=Math.sin(H*Math.PI);if(ne>=c*.7&&m.surgeNorm>.45){let k=(ne*37%100/100-.5)*G*1.85,le=(ne%2===0?-1:1)*(12+ne%9*1.5)+H*(10+O*16),xe=Math.min(U+2.5,V+N*(4+O*8.5));K[ne*3]=le,K[ne*3+1]=xe,K[ne*3+2]=k}else{let k=Math.cos(fe.angle)*fe.radX+H*(8+O*16),le=fe.pierSign*G+Math.sin(fe.angle)*fe.radZ+H*(3+O*6),xe=Math.min(U+4,V-.5+N*fe.rise*(.45+O*1.15));K[ne*3]=k,K[ne*3+1]=xe,K[ne*3+2]=le}}p.attributes.position.needsUpdate=!0}}function _(){s.dispose(),a.dispose(),p.dispose(),d.dispose(),f.dispose()}let I=[[.92,.38,.27,165,.95],[.55,.84,.22,102,1.05],[.98,-.22,.19,70,1.12],[-.32,.94,.16,48,1.18],[.78,-.62,.14,31,1.25],[.26,.96,.11,19,1.35],[-.74,-.67,.09,13.5,1.48],[.64,.76,.08,9.2,1.62]].map(([R,E,F,C,O])=>{let V=Math.hypot(R,E),U=Math.PI*2/C,Z=Math.sqrt(9.81/U);return{dx:R/V,dz:E/V,steep:F,k:U,c:Z,tMul:O}});function A(R,E){let F=Math.hypot(R,E),C=1-Math.max(0,Math.min(1,(F-1350)/1550)),O=Math.max(0,Math.min(1,o.uIntensity.value)),V=(.08+(1.32-.08)*Math.pow(O,1.2))*C,U=o.uTime.value*o.uWindSpeed.value,Z=o.uWaterLevel.value;for(let G=0;G<I.length;G++){let K=I[G],fe=K.steep*V/K.k,H=K.k*(K.dx*R+K.dz*E-K.c*(U*K.tMul));Z+=fe*Math.sin(H)}return Z}return{group:t,uniforms:o,setPreset:v,setIntensity:M,setSurgeLevel:y,setBridgeBounds:w,syncEnvironment:T,sampleWaveHeight:A,update:x,dispose:_}}var vn={clear:{label:"High Cirrus",coverage:.24,density:.52,storminess:0,speed:.5},cumulus:{label:"Fair Cumulus",coverage:.5,density:.82,storminess:.12,speed:.85},overcast:{label:"Storm Front",coverage:.84,density:1,storminess:.85,speed:1.45},tempest:{label:"Dark Tempest",coverage:.94,density:1.15,storminess:1,speed:1.85}},P_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,I_=`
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
`;function D_(){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),s=[[128,72,62,.42],[82,74,48,.38],[176,76,46,.38],[110,56,42,.36],[150,58,38,.34],[52,82,30,.26],[206,84,28,.26]];for(let[o,a,l,c]of s){let h=n.createRadialGradient(o,a-l*.2,l*.1,o,a,l);h.addColorStop(0,`rgba(255,255,255,${c})`),h.addColorStop(.55,`rgba(232,238,245,${c*.55})`),h.addColorStop(1,"rgba(215,224,235,0)"),n.fillStyle=h,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}let r=new Ct(t);return r.colorSpace=at,r}function zd(){let i=new it;i.name="ProceduralVolumetricClouds";let e=new Zt(4800,48,28,0,Math.PI*2,0,Math.PI*.52),t={uTime:{value:0},uCoverage:{value:vn.cumulus.coverage},uDensity:{value:vn.cumulus.density},uStorminess:{value:vn.cumulus.storminess},uSpeed:{value:vn.cumulus.speed},uSunDir:{value:new L(.5,.3,.8).normalize()},uSunColor:{value:new we(16765601)},uCloudLitColor:{value:new we(16773596)},uCloudShadowColor:{value:new we(5003886)},uFogColor:{value:new we(12164484)},uLightningFlash:{value:0},uLightningCenter:{value:new Ee(.8,-.6)}},n=new sn({vertexShader:P_,fragmentShader:I_,uniforms:t,side:Ot,transparent:!0,depthWrite:!1}),s=new ye(e,n);s.renderOrder=1,s.frustumCulled=!1,i.add(s);let r=D_(),o=new Ci({map:r,color:new we("#e6ded6"),transparent:!0,opacity:.28,depthWrite:!1,fog:!0}),a=[],l=34;for(let g=0;g<l;g++){let y=new $i(o),v=g/l*Math.PI*2+g%5*.35,M=260+g%7*185,w=Math.cos(v)*M,T=Math.sin(v)*M*1.15,x=135+g%9*28,_=240+g%6*85,I=95+g%5*32;y.position.set(w,x,T),y.scale.set(_,I,1),i.add(y),a.push({sprite:y,baseX:w,y:x,z:T,driftSpeed:3.5+g%6*1.4})}let c={coverage:vn.cumulus.coverage,density:vn.cumulus.density,storminess:vn.cumulus.storminess,speed:vn.cumulus.speed},h=0,u=3.5;function p(g){let y=vn[g]||vn.cumulus;c.coverage=y.coverage,c.density=y.density,c.storminess=y.storminess,c.speed=y.speed}function f(g){let y=Math.max(0,Math.min(1,Number(g)));c.coverage=y,c.density=.45+y*.72,c.storminess=Math.max(0,(y-.55)/.45),c.speed=.45+y*1.3}function d({sunDir:g,sunColor:y,cloudLit:v,cloudShadow:M,fogColor:w}){g&&t.uSunDir.value.copy(g).normalize(),y!==void 0&&t.uSunColor.value.set(y),v!==void 0&&(t.uCloudLitColor.value.set(v),o.color.set(v)),M!==void 0&&t.uCloudShadowColor.value.set(M),w!==void 0&&t.uFogColor.value.set(w)}function S(g,y){let v=1-Math.exp(-g*2.2);t.uCoverage.value+=(c.coverage-t.uCoverage.value)*v,t.uDensity.value+=(c.density-t.uDensity.value)*v,t.uStorminess.value+=(c.storminess-t.uStorminess.value)*v,t.uSpeed.value+=(c.speed-t.uSpeed.value)*v,t.uTime.value+=g,y&&s.position.set(y.x,0,y.z),t.uStorminess.value>.62&&(u-=g,u<=0&&(h=.7+Math.random()*.45,t.uLightningCenter.value.set((Math.random()-.5)*3.2,(Math.random()-.5)*3.2),u=3.2+Math.random()*5.8)),h=Math.max(0,h-g*4.5),t.uLightningFlash.value=h;let M=t.uCoverage.value,w=t.uStorminess.value;o.opacity=Math.max(0,(M-.22)*.44);let T=t.uSpeed.value;for(let x of a)x.sprite.position.x+=x.driftSpeed*T*g,x.sprite.position.x>1650&&(x.sprite.position.x=-1650),x.sprite.position.y=x.y-w*34;return h}function m(){e.dispose(),n.dispose(),r.dispose(),o.dispose()}return{group:i,uniforms:t,setPreset:p,setCoverage:f,syncEnvironment:d,update:S,dispose:m}}var ki={calm:{label:"Light Breeze",intensity:.12,speedKmh:16,latAmp:.16,rollAmpDeg:.45,heaveAmp:.08,steadyBow:.12},breeze:{label:"Coastal Wind",intensity:.42,speedKmh:58,latAmp:.85,rollAmpDeg:2.4,heaveAmp:.34,steadyBow:.45},gale:{label:"Storm Gale",intensity:.76,speedKmh:112,latAmp:2.15,rollAmpDeg:6.2,heaveAmp:.88,steadyBow:1.05},hurricane:{label:"Hurricane Wind",intensity:1,speedKmh:168,latAmp:3.45,rollAmpDeg:9.8,heaveAmp:1.42,steadyBow:1.65}};function Hd({halfMain:i=224,suspHalfLen:e=400,totalHalfLen:t=544,deckClearance:n=52,deckCamber:s=6.5}={}){let r={uHalfMain:{value:i},uSuspHalfLen:{value:e},uTotalHalfLen:{value:t},uDeckClearance:{value:n},uDeckCamber:{value:s},uSteadyBow:{value:.4},uLat1:{value:0},uLat2:{value:0},uRoll1:{value:0},uRoll2:{value:0},uHeave1:{value:0},uHeave2:{value:0}},o=ki.breeze.intensity,a=ki.breeze.intensity,l=1,c=0,h=0,u=0,p=58,f=1,d=0;function S({halfMain:_,suspHalfLen:I,totalHalfLen:A,deckClearance:R,deckCamber:E}){r.uHalfMain.value=_,r.uSuspHalfLen.value=I,r.uTotalHalfLen.value=A,r.uDeckClearance.value=R,r.uDeckCamber.value=E}function m(_){o=(ki[_]||ki.breeze).intensity}function g(_){o=Math.max(0,Math.min(1,Number(_)||0))}function y(_){let I=r.uHalfMain.value,A=r.uSuspHalfLen.value,R=Math.abs(_);if(R>=A)return{m1:0,m2:0,side:0,dm1dz:0,dm2dz:0};if(R<I){let U=(_+I)/(2*I),Z=Math.sin(Math.PI*U),G=Math.sin(2*Math.PI*U),K=Math.PI/(2*I)*Math.cos(Math.PI*U),ne=2*Math.PI/(2*I)*Math.cos(2*Math.PI*U);return{m1:Z,m2:G,side:0,dm1dz:K,dm2dz:ne}}let E=Math.max(1,A-I),F=(R-I)/E,C=_>=0?1:-1,O=-.36*Math.sin(Math.PI*F),V=-.36*(Math.PI/E)*Math.cos(Math.PI*F)*C;return{m1:0,m2:0,side:O,dm1dz:V,dm2dz:0}}function v(_){let I=r.uTotalHalfLen.value,A=Math.min(1,Math.abs(_)/I),R=r.uDeckCamber.value*(1-A*A*1.45);return r.uDeckClearance.value+R-2.2}function M(_){let I=Math.min(.05,_);c+=I,a+=(o-a)*Math.min(1,I*2.4);let A=Math.pow(a,1.35),R=.82+.24*Math.sin(c*.44+.7)+.14*Math.sin(c*1.13+2.1),E=1+.12*Math.sin(c*2.15+.4)*a;f=Math.max(.45,Math.min(1.38,R*E)),p=Math.round((10+a*158)*(.86+.16*f));let F=1.02,C=1.68,O=1.46,V=2.24,U=1.82,Z=2.65,G=3.5*A*f,K=rn.degToRad(9.8)*A*f,ne=1.42*A*f,fe=1.65*A*(.78+.22*f)*l,H=Math.sin(c*F),N=Math.sin(c*C+1.15),k=Math.sin(c*O+.6),le=Math.sin(c*V+2.05),xe=Math.sin(c*U+1.4),ee=Math.sin(c*Z+.3),oe=G*.84*H,j=G*.34*N,J=K*.78*k,B=K*.42*le,Q=ne*.74*xe,$=ne*.36*ee;r.uSteadyBow.value=fe,r.uLat1.value=oe,r.uLat2.value=j,r.uRoll1.value=J,r.uRoll2.value=B,r.uHeave1.value=Q,r.uHeave2.value=$,h=-F*F*oe,u=-C*C*j,d=(2.85*A*f+1.1*A*Math.sin(c*2.4+.9))*l}function w(_){let{m1:I,m2:A,side:R,dm1dz:E,dm2dz:F}=y(_),C=r,O=C.uSteadyBow.value*(I+R*.55)+C.uLat1.value*(I+R)+C.uLat2.value*A,V=C.uHeave1.value*(I+R*.45)+C.uHeave2.value*A,U=C.uRoll1.value*(I+R*.45)+C.uRoll2.value*A,Z=h*(I+R)+u*A,G=C.uHeave1.value*(E*(Math.abs(_)<C.uHalfMain.value?1:.45))+C.uHeave2.value*F,K=(C.uSteadyBow.value+C.uLat1.value)*E+C.uLat2.value*F,ne=Math.abs(_)<C.uSuspHalfLen.value?1:.48;return{dx:O,dy:V,roll:U,latAccel:Z,dDyDz:G,dDxDz:K,pivotY:v(_),windCrossAccel:d*ne,intensity:a,gust:f}}function T(_,I,A,R=null){let E=w(A),F=I-E.pivotY,C=Math.cos(E.roll),O=Math.sin(E.roll),V=_*C-F*O,U=_*O+F*C,Z=V+E.dx,G=E.pivotY+U+E.dy;return R?(R.set(Z,G,A),R):{x:Z,y:G,z:A,sway:E}}function x(_){if(!_||_.userData?.windSwayAttached)return;_.userData=_.userData||{},_.userData.windSwayAttached=!0;let I=_.onBeforeCompile;_.onBeforeCompile=(A,R)=>{I&&I(A,R),A.uniforms.uHalfMain=r.uHalfMain,A.uniforms.uSuspHalfLen=r.uSuspHalfLen,A.uniforms.uTotalHalfLen=r.uTotalHalfLen,A.uniforms.uDeckClearance=r.uDeckClearance,A.uniforms.uDeckCamber=r.uDeckCamber,A.uniforms.uSteadyBow=r.uSteadyBow,A.uniforms.uLat1=r.uLat1,A.uniforms.uLat2=r.uLat2,A.uniforms.uRoll1=r.uRoll1,A.uniforms.uRoll2=r.uRoll2,A.uniforms.uHeave1=r.uHeave1,A.uniforms.uHeave2=r.uHeave2,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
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
        `),A.vertexShader=A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
        `),A.vertexShader=A.vertexShader.replace("#include <project_vertex>",`
        vec4 swayLocalPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          swayLocalPos = instanceMatrix * swayLocalPos;
        #endif
        vec4 swayWorldPos = modelMatrix * swayLocalPos;
        float swayRollAngle = 0.0;
        swayWorldPos.xyz = evalBridgeWindSway(swayWorldPos.xyz, swayRollAngle);
        vec4 mvPosition = viewMatrix * swayWorldPos;
        gl_Position = projectionMatrix * mvPosition;
        `),A.vertexShader=A.vertexShader.replace("#include <worldpos_vertex>",`
        #if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
          vec4 worldPosition = swayWorldPos;
        #endif
        `)},_.customProgramCacheKey=()=>"frontier-bridge-wind-sway-v1",_.needsUpdate=!0}return{uniforms:r,setBridgeBounds:S,setPreset:m,setIntensity:g,update:M,sampleAt:w,transformPoint:T,attachToMaterial:x,getState:()=>({intensity:a,windKmh:p,gust:f,midSpanRollDeg:Number(rn.radToDeg(r.uRoll1.value).toFixed(1)),midSpanLatM:Number((r.uSteadyBow.value+r.uLat1.value).toFixed(2))})}}function bl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function L_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new Mt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function wl(i){let e=i.filter(Boolean).map(L_);if(!e.length)return new mt;let t=Ys(e,!1);for(let n of e)n.dispose();return t}function N_(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;let s=n.getContext("2d");t.fillStyle="#b59d7a",t.fillRect(0,0,512,512),s.fillStyle="#c8c8c8",s.fillRect(0,0,512,512);let r=bl(8421);for(let c=0;c<140;c++){let h=r()*512,u=r()*512,p=16+r()*68,f=r()>.45,d=t.createRadialGradient(h,u,2,h,u,p);d.addColorStop(0,f?"rgba(222, 208, 182, 0.24)":"rgba(128, 102, 72, 0.22)"),d.addColorStop(1,"rgba(181, 157, 122, 0)"),t.fillStyle=d,t.beginPath(),t.arc(h,u,p,0,Math.PI*2),t.fill()}for(let c=0;c<2400;c++){let h=r()*512,u=r()*512,p=1+r()*3.5;t.fillStyle=r()>.5?"rgba(235, 224, 198, 0.22)":"rgba(92, 73, 52, 0.26)",t.fillRect(h,u,p,p*.7),s.fillStyle=r()>.5?"rgba(245, 245, 245, 0.25)":"rgba(100, 100, 100, 0.28)",s.fillRect(h,u,p,p*.7)}let o=[];for(let c=0;c<42;c++)o.push({x:r()*512,y:r()*512});t.strokeStyle="rgba(68, 52, 36, 0.62)",t.lineWidth=1.6,s.strokeStyle="rgba(25, 25, 25, 0.85)",s.lineWidth=2.4;for(let c=0;c<o.length;c++){let h=o[c];for(let u=c+1;u<o.length;u++){let p=o[u],f=p.x-h.x,d=p.y-h.y;if(Math.hypot(f,d)<118){let m=(h.x+p.x)*.5+(r()-.5)*14,g=(h.y+p.y)*.5+(r()-.5)*14;t.beginPath(),t.moveTo(h.x,h.y),t.quadraticCurveTo(m,g,p.x,p.y),t.stroke(),s.beginPath(),s.moveTo(h.x,h.y),s.quadraticCurveTo(m,g,p.x,p.y),s.stroke()}}}let a=new Ct(e);a.wrapS=a.wrapT=pn,a.repeat.set(42,42),a.colorSpace=at;let l=new Ct(n);return l.wrapS=l.wrapT=pn,l.repeat.set(42,42),{map:a,bumpMap:l}}function U_(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#e3dac8",e.fillRect(0,0,256,256);let t=bl(9911);for(let s=0;s<650;s++){let r=t()*256,o=t()*256;e.fillStyle=t()>.5?"rgba(255,250,240,0.28)":"rgba(125,108,84,0.22)",e.fillRect(r,o,1+t()*14,1+t()*2.5)}e.strokeStyle="rgba(86, 72, 54, 0.35)",e.lineWidth=1;for(let s=0;s<24;s++){let r=t()*256,o=t()*256;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(t()-.5)*44,o+(t()-.5)*18),e.stroke()}let n=new Ct(i);return n.wrapS=n.wrapT=pn,n.colorSpace=at,n}function F_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(218, 194, 158, 0.72)"),t.addColorStop(.5,"rgba(196, 168, 130, 0.32)"),t.addColorStop(1,"rgba(180, 150, 110, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Ct(i);return n.colorSpace=at,n}function Si(i,e){let t=-3.8*Math.exp(-(i*i)/57600),n=Math.sin(i*.011+e*.008)*1.9+Math.cos(i*.023-e*.019)*1.05+Math.sin(i*.048+e*.052)*.42,s=Math.pow(Math.min(1,Math.abs(i)/920),1.8)*28;return Math.max(-6.5,t+n+s-.8)}function B_({length:i=68,scale:e=1,curveBend:t=.28,seed:n=1}){let s=bl(n),r=[],o=Math.round(24+s()*8),a=[];for(let v=0;v<=o;v++){let M=v/o,w=(M-.5)*i,T=Math.sin(M*Math.PI*1.65+n)*i*.12*t,x=Math.sin(M*Math.PI)*2.1*e+.55*e;a.push(new L(T,x,w))}let l=new Bn(a);for(let v=0;v<o;v++){let M=v/o,w=l.getPoint(M),T=l.getTangent(M).normalize(),x=new qt().setFromUnitVectors(new L(0,0,1),T),_=Math.sin(Math.pow(M,.72)*Math.PI*.88+.14),I=(.42+_*1.15)*e,A=i/o*.68,R=new Pt(I*.88,I,A,9);R.rotateX(Math.PI/2);let E=new lt().compose(w,x,new L(1,1,1));R.applyMatrix4(E),r.push(R);let F=(.7+_*2.35)*e,C=new He(I*.34,F,A*.52);C.translate(0,I*.55+F*.45,0),C.applyMatrix4(E),r.push(C);let O=new He(I*2.4,I*.28,A*.4);O.applyMatrix4(E),r.push(O)}let c=Math.round(11+s()*5);for(let v=0;v<c;v++){let M=v/Math.max(1,c-1),w=.36+M*.48,T=l.getPoint(w),x=l.getTangent(w).normalize(),_=new L().crossVectors(new L(0,1,0),x).normalize(),I=new L(0,1,0),A=Math.sin(M*Math.PI*.88+.16),R=(3.4+A*7.6)*e,E=(3.6+A*6.8)*e,F=(.24+A*.3)*e;for(let C of[-1,1]){let O=s()<.16,V=O?.55+s()*.25:1,U=[],Z=6;for(let ne=0;ne<=Z;ne++){let fe=ne/Z*V,H=fe*Math.PI*.92,N=Math.sin(H)*R+(fe>.65?(fe-.65)*1.4*e:0),k=(1-Math.cos(H))*E*.58-(fe>.7?(fe-.7)*2.2*e:0),le=-Math.sin(fe*Math.PI*.8)*1.9*e,xe=T.clone().addScaledVector(_,C*N).addScaledVector(I,k-.4*e).addScaledVector(x,le);U.push(xe)}let G=new Bn(U),K=new ii(G,10,F*(O?.9:1),6,!1);r.push(K)}}let h=l.getPoint(1),u=l.getTangent(1).normalize(),p=new qt().setFromUnitVectors(new L(0,0,1),u),f=new lt().compose(h,p,new L(e,e,e)),d=new Zt(3.4,12,9);d.scale(1.15,.82,1.38),d.translate(0,1.9,2.8),d.applyMatrix4(f),r.push(d);for(let v of[-1,1]){let M=new Ki(1.18,.34,6,12,Math.PI*1.35);M.rotateY(v*Math.PI*.48),M.translate(v*3.1,2.35,4.6),M.applyMatrix4(f),r.push(M);let w=new He(.65,.72,4.2);w.translate(v*3.2,1.25,4.2),w.applyMatrix4(f),r.push(w)}let S=new _i(2.8,12.8,8);S.scale(1.1,1,.46),S.rotateX(Math.PI/2),S.translate(0,1.85,11.4),S.applyMatrix4(f),r.push(S);for(let v of[-1,1]){let M=[new L(v*3.1,.45,1.8),new L(v*3.5,.15,7.2),new L(v*2.1,.25,13),new L(v*.45,.45,17.2)],w=new Bn(M),T=new ii(w,10,.58,7,!1);T.applyMatrix4(f),r.push(T);for(let x=0;x<7;x++){let _=6.2+x*1.48,I=v*(2.6-x*.28),A=new _i(.24,1.35,5);A.rotateX(Math.PI),A.translate(I,1.05,_),A.applyMatrix4(f),r.push(A);let R=new _i(.2,1.1,5);R.translate(I*1.04,.65,_+.5),R.applyMatrix4(f),r.push(R)}}let m=l.getPoint(.84),g=l.getTangent(.84).normalize(),y=new L().crossVectors(new L(0,1,0),g).normalize();for(let v of[-1,1]){let M=m.clone().addScaledVector(y,v*4.4*e),w=new He(3.2*e,.45*e,4.6*e);w.rotateZ(v*.22),w.translate(M.x,M.y+.3*e,M.z),r.push(w);for(let T=0;T<4;T++){let x=(4.8+(3-T)*1.4)*e,_=new Pt(.18*e,.28*e,x,6);_.rotateZ(v*(Math.PI/2-.12)),_.rotateY((T-1.5)*.22),_.translate(M.x+v*(2.2+x*.45),M.y+.12*e,M.z+(T-1.5)*1.15*e),r.push(_)}}return wl(r)}function O_(i=42,e=11.5){let t=[],n=new He(.9,1.3,i);n.translate(0,.5,0),t.push(n);let s=14;for(let o=0;o<s;o++){let a=o/(s-1),l=(a-.5)*i,c=Math.sin(a*Math.PI*.9+.15),h=e*.5*c,u=3.5+c*3.4;for(let p of[-1,1]){let f=[new L(0,.6,l),new L(p*h*.68,1.3,l),new L(p*h,u*.58,l),new L(p*h*.92,u,l)],d=new Bn(f);t.push(new ii(d,7,.34,5,!1))}}let r=new Pt(.32,.52,22,8);return r.rotateZ(.45),r.rotateX(.18),r.translate(2.5,7.2,-3),t.push(r),wl(t)}function z_(){let i=[],e=new Pt(.22,.26,3.6,7);e.rotateZ(Math.PI/2),i.push(e);for(let t of[-1,1]){let n=new Zt(.42,7,6);n.translate(t*1.85,.16,.18),i.push(n);let s=new Zt(.38,7,6);s.translate(t*1.85,-.14,-.16),i.push(s)}return wl(i)}function H_(){let i=new Bn([new L(-2.6,.1,0),new L(-.9,1.15,.3),new L(1.1,1.05,.15),new L(2.8,.05,-.25)]);return new ii(i,9,.21,6,!1)}function k_(){let i=[],e=new Zt(1.15,9,7);e.scale(1,.88,1.25),e.translate(0,.85,0),i.push(e);let t=new He(1.1,.72,1.75);return t.translate(0,.52,1.35),i.push(t),wl(i)}function kd({halfMain:i=224}={}){let e=new it;e.name="ProceduralDrySeabedAndSkeletons",e.visible=!1;let{map:t,bumpMap:n}=N_(),s=U_(),r=F_(),o=160,a=new Dn(4600,4600,o,o);a.rotateX(-Math.PI/2);let l=a.attributes.position;for(let H=0;H<l.count;H++){let N=l.getX(H),k=l.getZ(H);l.setY(H,Si(N,k))}a.computeVertexNormals();let c=new ke({map:t,bumpMap:n,bumpScale:.45,color:new we("#ccb592"),roughness:.96,metalness:.02}),h=new ye(a,c);h.receiveShadow=!0,e.add(h);let u=new ke({map:s,color:new we("#ebe2cf"),roughness:.82,metalness:.03}),p=new ke({color:new we("#5d4332"),roughness:.92,metalness:.16}),f=new ke({color:new we("#8a775e"),roughness:.95,metalness:.04}),d=[{x:48,z:-28,yaw:.62,length:84,scale:1.18,bend:.35,seed:101},{x:-66,z:68,yaw:-2.35,length:76,scale:1.05,bend:-.32,seed:202},{x:88,z:-i+52,yaw:1.48,length:64,scale:.95,bend:.25,seed:303},{x:-84,z:i-46,yaw:-.95,length:68,scale:1,bend:-.28,seed:404},{x:34,z:i+92,yaw:2.15,length:58,scale:.88,bend:.3,seed:505}];for(let H of d){let N=B_({length:H.length,scale:H.scale,curveBend:H.bend,seed:H.seed}),k=new ye(N,u),le=Si(H.x,H.z)-.6;k.position.set(H.x,le,H.z),k.rotation.y=H.yaw,k.rotation.z=(H.seed%2===0?1:-1)*.08,k.castShadow=!0,k.receiveShadow=!0,e.add(k)}let S=[{x:-118,z:-92,yaw:.55,roll:.28,len:46,beam:12},{x:132,z:118,yaw:-1.15,roll:-.24,len:38,beam:10.5}];for(let H of S){let N=O_(H.len,H.beam),k=new ye(N,p);k.position.set(H.x,Si(H.x,H.z)-.5,H.z),k.rotation.set(.06,H.yaw,H.roll),k.castShadow=!0,k.receiveShadow=!0,e.add(k)}let m=bl(40499),g=new Lt,y=120,v=110,M=46,w=95,T=z_(),x=H_(),_=k_(),I=new Rr(1,1),A=new Cn(T,u,y),R=new Cn(x,u,v),E=new Cn(_,u,M),F=new Cn(I,f,w);function C(){let H=(m()-.5)*860,N=24+Math.pow(m(),.7)*290,k=(m()>.5?1:-1)*N*(m()<.25?.35:1);return Math.abs(k)<34&&(Math.abs(H-i)<18||Math.abs(H+i)<18)?{x:k+(k>=0?38:-38),z:H}:{x:k,z:H}}for(let H=0;H<y;H++){let{x:N,z:k}=C(),le=.75+m()*2.1;g.position.set(N,Si(N,k)+.2*le,k),g.rotation.set((m()-.5)*.4,m()*Math.PI*2,(m()-.5)*.35),g.scale.setScalar(le),g.updateMatrix(),A.setMatrixAt(H,g.matrix)}for(let H=0;H<v;H++){let{x:N,z:k}=C(),le=.8+m()*2.4;g.position.set(N,Si(N,k)+.1*le,k),g.rotation.set((m()-.5)*.8,m()*Math.PI*2,(m()-.5)*.6),g.scale.setScalar(le),g.updateMatrix(),R.setMatrixAt(H,g.matrix)}for(let H=0;H<M;H++){let{x:N,z:k}=C(),le=.75+m()*1.9;g.position.set(N,Si(N,k)+.15*le,k),g.rotation.set((m()-.5)*.5,m()*Math.PI*2,(m()-.5)*.45),g.scale.setScalar(le),g.updateMatrix(),E.setMatrixAt(H,g.matrix)}for(let H=0;H<w;H++){let{x:N,z:k}=C(),le=2.2+m()*8.5,xe=1.1+m()*4.2,ee=2.2+m()*7.8;g.position.set(N,Si(N,k)+xe*.25,k),g.rotation.set(m()*.6,m()*Math.PI*2,m()*.6),g.scale.set(le,xe,ee),g.updateMatrix(),F.setMatrixAt(H,g.matrix)}[A,R,E,F].forEach(H=>{H.instanceMatrix.needsUpdate=!0,H.castShadow=!0,H.receiveShadow=!0,e.add(H)});let O=240,V=new Float32Array(O*3),U=[];for(let H=0;H<O;H++){let N=(m()-.5)*650,k=(m()-.5)*900,le=1.5+m()*24;U.push({x:N,z:k,h:le,speed:12+m()*22,phase:m()*Math.PI*2}),V[H*3]=N,V[H*3+1]=Si(N,k)+le,V[H*3+2]=k}let Z=new mt;Z.setAttribute("position",new Mt(V,3));let G=new Pn({map:r,color:new we("#d9be94"),size:16,transparent:!0,opacity:.22,depthWrite:!1}),K=new Fn(Z,G);K.frustumCulled=!1,e.add(K);function ne(H,N,k=.4){if(!e.visible)return;let le=.25+k*1.9;G.opacity=Math.min(.55,.14+k*.38),G.size=13+k*16;let xe=Z.attributes.position.array;for(let ee=0;ee<O;ee++){let oe=U[ee];oe.x+=oe.speed*le*H,oe.x>340&&(oe.x=-340);let j=Si(oe.x,oe.z)+oe.h+Math.sin(N*1.1+oe.phase)*2.2;xe[ee*3]=oe.x,xe[ee*3+1]=j,xe[ee*3+2]=oe.z}Z.attributes.position.needsUpdate=!0}function fe(){e.traverse(H=>{H.geometry&&H.geometry.dispose()}),t.dispose(),n.dispose(),s.dispose(),r.dispose(),c.dispose(),u.dispose(),p.dispose(),f.dispose(),G.dispose()}return{group:e,update:ne,dispose:fe}}function G_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function V_(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new Mt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function qs(i){let e=i.filter(Boolean).map(V_);if(!e.length)return new mt;let t=Ys(e,!1);for(let n of e)n.dispose();return t}function Vt(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new He(i,e,t);return(o||a||l)&&c.applyMatrix4(new lt().makeRotationFromEuler(new Rn(o,a,l))),(n||s||r)&&c.translate(n,s,r),c}function W_(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,128);for(let s=0;s<256;s+=8)t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(s,6,3,116),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(s+3,6,2,116);t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,0,256,7),t.fillRect(0,121,256,7),t.fillStyle="rgba(255,255,255,0.68)",t.fillRect(18,22,54,10),t.fillRect(18,36,30,5);let n=new Ct(e);return n.colorSpace=at,n}function Gd(i){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);i?(n.addColorStop(0,"rgba(255,250,210,1)"),n.addColorStop(.35,"rgba(255,158,44,0.92)"),n.addColorStop(1,"rgba(255,60,10,0)")):(n.addColorStop(0,"rgba(42,44,50,0.86)"),n.addColorStop(.55,"rgba(58,62,70,0.42)"),n.addColorStop(1,"rgba(70,74,82,0)")),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Ct(e);return s.colorSpace=at,s}function X_({length:i=158,beam:e=25,hullColor:t="#1f2b38",seed:n=1,containerMats:s,sharedMats:r}){let o=G_(n),a=new it,l=[],c=[],h=[],u=[],p=[],f=i*.5,d=14.5,S=i*.64;l.push(Vt(e,6.2,S,0,-2,-4)),c.push(Vt(e,9.2,S,0,5.6,-4));let m=S*.5-4,g=f-m,y=5;for(let N=0;N<y;N++){let k=N/y,le=(N+1)/y,xe=(k+le)*.5,ee=g/y+.8,oe=m+xe*g,j=e*Math.max(.14,1-Math.pow(xe,1.35)),J=e*Math.max(.22,1-Math.pow(xe,1.8));l.push(Vt(j,6,ee,0,-2,oe)),c.push(Vt(J,9.4+xe*2.2,ee,0,5.6+xe*1.1,oe))}let v=new Zt(3.2,10,8);v.scale(.85,.9,2.2),v.translate(0,-2.6,f+1.4),l.push(v);let M=-S*.5-4,w=Math.abs(-f-M);for(let N=0;N<3;N++){let k=(N+.5)/3,le=M-k*w,xe=e*(1-k*.24);l.push(Vt(xe*.92,5.8,w/3+.8,0,-1.8,le)),c.push(Vt(xe,9.2,w/3+.8,0,5.6,le))}h.push(Vt(e-.8,.6,S+w,0,10.3,-10)),h.push(Vt(e*.72,1.2,g*.72,0,11.4,m+g*.36));for(let N of[-1,1])c.push(Vt(.65,1.4,S,N*(e*.5-.35),10.9,-4));let T=-f*.42;u.push(Vt(e*.76,15.5,18,0,18,T)),u.push(Vt(e+5.4,3.2,5.2,0,26.8,T+4.8)),p.push(Vt(e+5.5,1.45,5.4,0,27.1,T+4.9)),u.push(Vt(1,9.5,1,0,32.8,T+3.5)),u.push(Vt(7.5,.5,.6,0,35,T+3.5)),c.push(Vt(4.8,10.5,6.8,0,28,T-5.4)),p.push(Vt(3.6,2.2,5.2,0,33.8,T-5.4));let x=s.map(()=>[]),_=[];for(let N=T+18;N<m-6;N+=13.6)_.push(N);for(let N=T-17;N>-f+10;N-=13.6)_.push(N);let I=2.55,A=2.65,R=12.2,E=Math.max(4,Math.floor((e-3.6)/(I+.25)));for(let N of _)for(let k=0;k<E;k++){let le=(k-(E-1)*.5)*(I+.25),xe=N>m-22?3:4,ee=2+Math.floor(o()*(xe-1));for(let oe=0;oe<ee;oe++){let j=10.7+(oe+.5)*(A+.06),J=Math.floor(o()*x.length);x[J].push(Vt(I,A,R,le,j,N))}}u.push(Vt(1.4,16,1.4,0,18.2,m-10)),u.push(Vt(.9,.9,18,0,26.2,m-1,-.35,0,0));let F=new ke({color:t,roughness:.68,metalness:.35}),C=new ye(qs(l),r.hullRed),O=new ye(qs(c),F),V=new ye(qs(h),r.deckSteel),U=new ye(qs(u),r.superWhite),Z=new ye(qs(p),r.darkSteel);[C,O,V,U,Z].forEach(N=>{N.castShadow=!0,N.receiveShadow=!0,a.add(N)}),x.forEach((N,k)=>{if(!N.length)return;let le=new ye(qs(N),s[k]);le.castShadow=!0,le.receiveShadow=!0,a.add(le)});let G=new ye(new Zt(.65,8,6),r.portRed);G.position.set(-(e*.5+2.5),27.2,T+5.2),a.add(G);let K=new ye(new Zt(.65,8,6),r.stbdGreen);K.position.set(e*.5+2.5,27.2,T+5.2),a.add(K);let ne=new ye(new Zt(.7,8,6),r.mastWhite);ne.position.set(0,37.6,T+3.5),a.add(ne);let fe=new Dn(e*1.45,i*1.35);fe.rotateX(-Math.PI/2),fe.translate(0,.35,-i*.24);let H=new ye(fe,r.wakeFoam);return a.add(H),{ship:a,length:i,beam:e,hullMat:F}}function Y_(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(240,248,255,0.68)"),t.addColorStop(.28,"rgba(232,244,252,0.42)"),t.addColorStop(1,"rgba(220,238,248,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(64,6),e.lineTo(122,248),e.lineTo(92,254),e.lineTo(64,72),e.lineTo(36,254),e.lineTo(6,248),e.closePath(),e.fill();let n=new Ct(i);return n.colorSpace=at,n}function Vd({halfMain:i=224,deckWidth:e=38}={}){let t=new it;t.name="ProceduralCargoShips";let n=Y_(),s=Gd(!1),r=Gd(!0),o={hullRed:new ke({color:"#7f231c",roughness:.78,metalness:.22}),deckSteel:new ke({color:"#434c54",roughness:.85,metalness:.35}),superWhite:new ke({color:"#e6e9ed",roughness:.58,metalness:.14}),darkSteel:new ke({color:"#192028",roughness:.35,metalness:.72}),portRed:new ke({color:"#ff3b30",emissive:"#ff261b",emissiveIntensity:3.4}),stbdGreen:new ke({color:"#34d399",emissive:"#10b981",emissiveIntensity:3.4}),mastWhite:new ke({color:"#fff7e0",emissive:"#ffdf9e",emissiveIntensity:3.2}),wakeFoam:new Ps({map:n,transparent:!0,opacity:.52,depthWrite:!1})},l=["#c43427","#1e5d9e","#0d8594","#d9731e","#2b7a4b","#b88a28"].map(H=>W_(H)),c=l.map(H=>new ke({map:H,roughness:.68,metalness:.34})),h=[{id:"vessel-alpha",zLane:-52,xStart:-460,dir:1,speed:12.5,length:164,beam:25.5,hull:"#1c2a3a",seed:11},{id:"vessel-beta",zLane:78,xStart:420,dir:-1,speed:11,length:152,beam:24,hull:"#28333d",seed:22},{id:"vessel-gamma",zLane:-138,xStart:180,dir:1,speed:10.2,length:146,beam:23,hull:"#1d322c",seed:33}],u=[],p=[];for(let H of h){let N=X_({length:H.length,beam:H.beam,hullColor:H.hull,seed:H.seed,containerMats:c,sharedMats:o});p.push(N.hullMat),t.add(N.ship),u.push({...H,mesh:N.ship,x:H.xStart,z:H.zLane,y:0,yaw:H.dir>0?Math.PI/2:-Math.PI/2,pitch:0,roll:0,state:"cruising",targetImpactZ:H.zLane,impactTime:0,wedgeX:0,wedgeRoll:0})}let f=[],d=new He(2.65,2.75,12.2);for(let H=0;H<5;H++){let N=new ye(d,c[H%c.length]);N.castShadow=!0,N.receiveShadow=!0,N.visible=!1,t.add(N),f.push({mesh:N,active:!1,settled:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,vyaw:0,roll:0,vroll:0,targetX:0,targetZ:0})}let S=90,m=new Float32Array(S*3),g=Array.from({length:S},(H,N)=>({phase:N/S%1,speed:.18+N%7*.035,rad:3+N%9*1.4,ang:N*1.7})),y=new mt;y.setAttribute("position",new Mt(m,3));let v=new Pn({map:s,size:26,transparent:!0,opacity:0,depthWrite:!1}),M=new Fn(y,v);M.frustumCulled=!1,t.add(M);let w=110,T=new Float32Array(w*3),x=Array.from({length:w},()=>({vx:0,vy:0,vz:0,life:0})),_=new mt;_.setAttribute("position",new Mt(T,3));let I=new Pn({map:r,size:5.2,transparent:!0,opacity:0,depthWrite:!1,blending:Zr}),A=new Fn(_,I);A.frustumCulled=!1,t.add(A);let R=null,E=null,F=!0,C=22;function O(H){R=H}function V(H){F=!!H}function U(H=null){if(!R)return null;G();let N=u[0],k=(R.params.mainSpan||i*2)*.5,le=H!==null?Math.max(-(k-45),Math.min(k-45,H)):(Math.random()-.5)*(k*1.35),xe=Math.random()<.5?-1:1;return N.dir=-xe,N.targetImpactZ=le,N.z=le,N.x=xe*(N.length*.5+155),N.yaw=N.dir>0?Math.PI/2:-Math.PI/2,N.state="charging",N.speed=26,{shipId:N.id,targetZ:Math.round(le),approachSide:xe}}function Z(H,N){if(!R)return;let k=R.params.deckWidth*.5,le=R.getDeckY(H,"top"),xe=-N,ee=[{zOff:-12,laneFrac:.72,yaw:.42},{zOff:-3,laneFrac:.34,yaw:-.68},{zOff:6,laneFrac:.65,yaw:1.18},{zOff:15,laneFrac:.25,yaw:-.35},{zOff:2,laneFrac:-.22,yaw:.85}];f.forEach((oe,j)=>{let J=ee[j];oe.active=!0,oe.settled=!1,oe.x=N*(k+2.5),oe.y=le+6.5+j*1.4,oe.z=H+J.zOff*.5,oe.targetX=N*k*J.laneFrac,oe.targetZ=H+J.zOff,oe.vx=(oe.targetX-oe.x)*1.15,oe.vy=5.5+j%3*2.2,oe.vz=(oe.targetZ-oe.z)*1.1,oe.yaw=J.yaw,oe.vyaw=(j%2===0?1:-1)*1.6,oe.roll=.35*xe,oe.vroll=xe*2.4,oe.mesh.visible=!0});for(let oe=0;oe<w;oe++){let j=Math.random()*Math.PI*2,J=8+Math.random()*26;T[oe*3]=N*k,T[oe*3+1]=le-1.5+Math.random()*4,T[oe*3+2]=H+(Math.random()-.5)*14,x[oe]={vx:xe*(6+Math.random()*18)+Math.cos(j)*J*.4,vy:5+Math.random()*16,vz:Math.sin(j)*J*.7,life:.75+Math.random()*1.15}}_.attributes.position.needsUpdate=!0,I.opacity=1}function G(){E=null,v.opacity=0,I.opacity=0,f.forEach(H=>{H.active=!1,H.settled=!1,H.mesh.visible=!1}),u.forEach((H,N)=>{let k=h[N];H.state="cruising",H.dir=k.dir,H.speed=k.speed,H.x=k.xStart,H.z=k.zLane,H.yaw=k.dir>0?Math.PI/2:-Math.PI/2,H.wedgeRoll=0})}function K(){if(!E)return[];let H=[];for(let N of f){if(!N.active)continue;let k=2.4+Math.abs(Math.sin(N.yaw))*4.4,le=2.4+Math.abs(Math.cos(N.yaw))*4.4;H.push({deck:"top",x:N.x,z:N.z,minX:N.x-k,maxX:N.x+k,zStart:N.z-le,zEnd:N.z+le})}return H}function ne(H,N,k,le){if(!t.visible||!k)return{cameraShake:0,impactAlert:null};let xe=(R?.params.deckWidth||e)*.5,ee=(R?.params.mainSpan||i*2)*.5;F&&!E&&k.uniforms.uIntensity.value>.78&&k.uniforms.uWaterLevel.value>22&&(C-=H,C<=0&&(U(),C=48));for(let B of u){if(B.state==="cruising")B.x+=B.dir*B.speed*H,B.x>820&&(B.x=-820),B.x<-820&&(B.x=820),Math.abs(B.z)>ee-32&&(B.z=Math.sign(B.z)*(ee-45));else if(B.state==="charging"){B.x+=B.dir*B.speed*H;let tt=B.x+B.dir*(B.length*.5),ct=-B.dir,De=ct*(xe+1.5);if(B.dir>0?tt>=De:tt<=De){B.state="wedged",B.wedgeX=De-B.dir*(B.length*.44),B.x=B.wedgeX,B.wedgeRoll=ct*.14;let ve=R?R.getDeckY(B.z,"top"):54;E={ship:B,z:B.z,sideSign:ct,xEdge:ct*xe,deckY:ve,shake:1,smokeAlpha:.82},Z(B.z,ct)}}else B.state==="wedged"&&(B.x=B.wedgeX+Math.sin(N*2.1)*.45);let Q=Math.sin(B.yaw),$=Math.cos(B.yaw),X=B.length*.38,se=B.beam*.45,pe=k.sampleWaveHeight(B.x+Q*X,B.z+$*X),me=k.sampleWaveHeight(B.x-Q*X,B.z-$*X),Ae=k.sampleWaveHeight(B.x-$*se,B.z+Q*se),Be=k.sampleWaveHeight(B.x+$*se,B.z-Q*se),$e=(pe+me+Ae+Be)*.25,et=B.state==="cruising"&&Math.abs(B.x)<xe+B.length*.55?Math.min($e-1.2,(R?.deckUndersideTowerY||44)-24):$e-1.4,ot=Math.atan2(me-pe,X*2)*.85,W=Math.atan2(Be-Ae,se*2)*.92+B.wedgeRoll,xt=1-Math.exp(-H*4.5);B.y+=(et-B.y)*xt,B.pitch+=(ot-B.pitch)*xt,B.roll+=(W-B.roll)*xt,B.mesh.position.set(B.x,B.y,B.z),B.mesh.rotation.order="YXZ",B.mesh.rotation.y=B.yaw,B.mesh.rotation.x=B.pitch,B.mesh.rotation.z=B.roll}let oe=0;if(E){E.shake=Math.max(0,E.shake-H*.65),oe=E.shake;for(let X of f){if(!X.active)continue;let pe=(R?R.getDeckY(X.z,"top"):E.deckY)+1.38;if(X.settled||(X.vy-=22*H,X.x+=X.vx*H,X.y+=X.vy*H,X.z+=X.vz*H,X.yaw+=X.vyaw*H,X.roll+=X.vroll*H,X.x=Math.max(-(xe-2.6),Math.min(xe-2.6,X.x)),X.y<=pe&&(X.y=pe,Math.abs(X.vy)>2.2?(X.vy=-X.vy*.28,X.vx*=.55,X.vz*=.55,X.vyaw*=.45,X.vroll*=.35):(X.vy=0,X.vx*=Math.exp(-H*7.5),X.vz*=Math.exp(-H*7.5),X.roll*=Math.exp(-H*9),Math.hypot(X.vx,X.vz)<.25&&(X.settled=!0)))),le){let me=le.transformPoint(X.x,X.y,X.z);X.mesh.position.set(me.x,me.y,me.z),X.mesh.rotation.order="YXZ",X.mesh.rotation.y=X.yaw,X.mesh.rotation.z=me.sway.roll+X.roll}else X.mesh.position.set(X.x,X.y,X.z),X.mesh.rotation.set(0,X.yaw,X.roll)}let B=le?le.transformPoint(E.xEdge,E.deckY,E.z):{x:E.xEdge,y:E.deckY,z:E.z},Q=le?10+le.getState().intensity*36:16;v.opacity=E.smokeAlpha*.58;let $=y.attributes.position.array;for(let X=0;X<S;X++){let se=g[X],pe=(se.phase+N*se.speed)%1;$[X*3]=B.x+Math.cos(se.ang+N*.4)*se.rad*(.4+pe)+pe*Q,$[X*3+1]=B.y-2+pe*46,$[X*3+2]=B.z+Math.sin(se.ang+N*.3)*se.rad*(.4+pe)}if(y.attributes.position.needsUpdate=!0,I.opacity>.01){let X=0,se=_.attributes.position.array;for(let pe=0;pe<w;pe++){let me=x[pe];me.life>0&&(me.life-=H,me.vy-=18*H,se[pe*3]+=me.vx*H,se[pe*3+1]+=me.vy*H,se[pe*3+2]+=me.vz*H,X++)}_.attributes.position.needsUpdate=!0,I.opacity=X>0?Math.min(1,X/(w*.45)):0}}let j=u.find(B=>B.state==="charging"),J=E?{type:"wedged",z:Math.round(E.z),sideSign:E.sideSign}:j?{type:"incoming",z:Math.round(j.z),distM:Math.round(Math.abs(j.x)-j.length*.5)}:null;return{cameraShake:oe,impactAlert:J}}function fe(){t.traverse(H=>{H.geometry&&H.geometry.dispose()}),Object.values(o).forEach(H=>H.dispose()),p.forEach(H=>H.dispose()),c.forEach(H=>H.dispose()),l.forEach(H=>H.dispose()),n.dispose(),s.dispose(),r.dispose(),v.dispose(),I.dispose()}return{root:t,ships:u,setBridge:O,setAutoRogue:V,triggerShipSmash:U,clearWreck:G,getActiveRoadBlockers:K,getActiveImpact:()=>E,update:ne,dispose:fe}}var Zs={clear:{label:"Clear",rain:0,snow:0,mist:.06,fogColor:null},rain:{label:"Rain",rain:.58,snow:0,mist:.36,fogColor:7306376},storm:{label:"Downpour",rain:1,snow:0,mist:.68,fogColor:5134692},snow:{label:"Snow",rain:0,snow:.62,mist:.44,fogColor:12766422},blizzard:{label:"Blizzard",rain:0,snow:1,mist:.84,fogColor:13687522}};function q_(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Z_(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,28);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(236,244,252,0.75)"),t.addColorStop(1,"rgba(220,235,248,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Ct(i);return n.colorSpace=at,n}function $_(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=[[128,68,66,.34],[76,72,52,.3],[180,70,50,.3],[108,56,44,.25],[152,58,42,.25]];for(let[s,r,o,a]of t){let l=e.createRadialGradient(s,r,o*.1,s,r,o);l.addColorStop(0,`rgba(232,238,244,${a})`),l.addColorStop(.55,`rgba(216,225,234,${a*.52})`),l.addColorStop(1,"rgba(205,216,226,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let n=new Ct(i);return n.colorSpace=at,n}function Wd(){let i=new it;i.name="ProceduralWeatherFX";let e=q_(7731),t=3200,n=190,s=115,r=Array.from({length:t},()=>({x:(e()-.5)*n,y:(e()-.5)*s,z:(e()-.5)*n,speed:48+e()*26,len:1.8+e()*1.6})),o=new Float32Array(t*6),a=new mt;a.setAttribute("position",new Mt(o,3));let l=new Ds({color:new we("#c8dce8"),transparent:!0,opacity:0,depthWrite:!1}),c=new br(a,l);c.frustumCulled=!1,c.visible=!1,i.add(c);let h=3e3,u=200,p=115,f=Array.from({length:h},()=>({x:(e()-.5)*u,y:(e()-.5)*p,z:(e()-.5)*u,fallSpeed:3.4+e()*3.8,phase:e()*Math.PI*2,swirlFreq:.9+e()*1.4})),d=new Float32Array(h*3),S=new mt;S.setAttribute("position",new Mt(d,3));let m=Z_(),g=new Pn({map:m,color:new we("#f2f7fc"),size:1.15,transparent:!0,opacity:0,depthWrite:!1}),y=new Fn(S,g);y.frustumCulled=!1,y.visible=!1,i.add(y);let v=$_(),M=new Ci({map:v,color:new we("#cbd5df"),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),w=56,T=[];for(let V=0;V<w;V++){let U=new $i(M),G=(V/(w-1)*2-1)*510+(e()-.5)*28,K=(e()-.5)*68,ne=-4+e()*24,fe=46+e()*58;U.scale.set(fe*1.85,fe*.72,1),U.visible=!1,i.add(U),T.push({sprite:U,x:K,z:G,hOff:ne,driftSpeed:4.5+e()*7.5,phase:e()*Math.PI*2})}let x="clear",_={rain:0,snow:0,mist:.06},I={rain:0,snow:0,mist:.06},A=new we(12164484),R=!1;function E(V){x=V;let U=Zs[V]||Zs.clear;I.rain=U.rain,I.snow=U.snow,I.mist=U.mist,U.fogColor!==null?(A.setHex(U.fogColor),R=!0):R=!1}function F(V){I.mist=Math.max(0,Math.min(1,Number(V)||0))}function C(V,U,Z,G,K=.4,ne=12164484,fe=38e-5){let H=1-Math.exp(-V*2.2);if(_.rain+=(I.rain-_.rain)*H,_.snow+=(I.snow-_.snow)*H,_.mist+=(I.mist-_.mist)*H,_.rain>.015){c.visible=!0,l.opacity=Math.min(.62,_.rain*.58);let ee=6+K*34,oe=n*.5,j=s*.5,J=a.attributes.position.array;for(let B=0;B<t;B++){let Q=r[B];Q.y-=Q.speed*(.7+_.rain*.55)*V,Q.x+=ee*V;let $=Q.x-Z.x,X=Q.y-Z.y,se=Q.z-Z.z;$>oe?Q.x-=n:$<-oe&&(Q.x+=n),X<-j?Q.y+=s:X>j&&(Q.y-=s),se>oe?Q.z-=n:se<-oe&&(Q.z+=n);let pe=Q.len*(.7+_.rain*.55),me=-(ee/Q.speed)*pe,Ae=B*6;J[Ae]=Q.x,J[Ae+1]=Q.y,J[Ae+2]=Q.z,J[Ae+3]=Q.x+me,J[Ae+4]=Q.y+pe,J[Ae+5]=Q.z}a.attributes.position.needsUpdate=!0}else c.visible=!1;if(_.snow>.015){y.visible=!0,g.opacity=Math.min(.88,_.snow*.85),g.size=.85+_.snow*.7;let ee=3+K*26,oe=u*.5,j=p*.5,J=S.attributes.position.array;for(let B=0;B<h;B++){let Q=f[B];Q.y-=Q.fallSpeed*(.7+_.snow*.65)*V,Q.x+=(ee+Math.sin(U*Q.swirlFreq+Q.phase)*3.8)*V,Q.z+=Math.cos(U*Q.swirlFreq*.8+Q.phase)*2.6*V,Q.x-Z.x>oe?Q.x-=u:Q.x-Z.x<-oe&&(Q.x+=u),Q.y-Z.y<-j?Q.y+=p:Q.y-Z.y>j&&(Q.y-=p),Q.z-Z.z>oe?Q.z-=u:Q.z-Z.z<-oe&&(Q.z+=u),J[B*3]=Q.x,J[B*3+1]=Q.y,J[B*3+2]=Q.z}S.attributes.position.needsUpdate=!0}else y.visible=!1;let N=Math.max(0,(_.mist-.14)/.86);if(N>.01){M.opacity=N*.42;let ee=new we(ne);R&&ee.lerp(A,Math.min(.75,N*.85)),M.color.copy(ee);let oe=.35+K*2.2;for(let j=0;j<T.length;j++){let J=T[j];J.sprite.visible=!0,J.x+=J.driftSpeed*oe*V,J.x>65&&(J.x=-65);let B=G?G.getDeckY(J.z,"top"):54;J.sprite.position.set(J.x,B+J.hOff+Math.sin(U*.45+J.phase)*2.2,J.z)}}else for(let ee=0;ee<T.length;ee++)T[ee].sprite.visible=!1;G?.mats?.asphalt&&(G.mats.asphalt.roughness=Math.max(.32,.92-_.rain*.56+_.snow*.06),G.mats.asphalt.metalness=.05+_.rain*.22);let k=Math.pow(_.mist,1.75)*.0044,le=fe+k,xe=new we(ne);return R&&xe.lerp(A,Math.min(.82,Math.max(_.rain,_.snow,N)*.85)),{effectiveFogDensity:le,effectiveFogColor:xe,rain:_.rain,snow:_.snow,mist:_.mist,preset:x}}function O(){a.dispose(),l.dispose(),S.dispose(),g.dispose(),m.dispose(),M.dispose(),v.dispose()}return{root:i,setPreset:E,setMistLevel:F,getPreset:()=>x,update:C,dispose:O}}var ao={golden:{label:"Golden Hour Bay",elevation:9.5,azimuth:132,turbidity:6.5,rayleigh:2.6,mieCoefficient:.008,mieDirectionalG:.86,sunColor:16765601,sunIntensity:3.1,hemiSky:10405352,hemiGround:2831936,hemiIntensity:.9,skyTop:2973332,skyHorizon:13870978,cloudLit:16770244,cloudShadow:4936552,fogColor:12164484,fogDensity:36e-5,exposure:.96,lampGlow:2.2,tunnelGlow:3},midday:{label:"Midday Clear",elevation:44,azimuth:145,turbidity:2.2,rayleigh:1.35,mieCoefficient:.003,mieDirectionalG:.78,sunColor:16775403,sunIntensity:3.3,hemiSky:12771320,hemiGround:3885138,hemiIntensity:1.1,skyTop:2911928,skyHorizon:12244718,cloudLit:16777215,cloudShadow:6782102,fogColor:12571878,fogDensity:22e-5,exposure:1,lampGlow:.25,tunnelGlow:2.4},storm:{label:"Pacific Storm",elevation:18,azimuth:165,turbidity:14,rayleigh:.9,mieCoefficient:.025,mieDirectionalG:.65,sunColor:12110040,sunIntensity:1.45,hemiSky:8097182,hemiGround:2041904,hemiIntensity:1.05,skyTop:2437696,skyHorizon:7307148,cloudLit:10135734,cloudShadow:2304820,fogColor:7306890,fogDensity:78e-5,exposure:.88,lampGlow:3.2,tunnelGlow:3.8},twilight:{label:"Twilight Dusk",elevation:1.4,azimuth:118,turbidity:9,rayleigh:3.4,mieCoefficient:.012,mieDirectionalG:.9,sunColor:16747602,sunIntensity:1.5,hemiSky:3887994,hemiGround:1251620,hemiIntensity:.68,skyTop:1253435,skyHorizon:7554378,cloudLit:16751473,cloudShadow:2238008,fogColor:2897739,fogDensity:55e-5,exposure:.88,lampGlow:5.5,tunnelGlow:4.8}};function Xd(i,e,t,n,s){let c=new Dn(950,520,56,40);c.rotateX(-Math.PI/2);let h=c.attributes.position,u=new Float32Array(h.count*3),p=new we("#52514e"),f=new we("#6e665c"),d=new we("#3a4d34"),S=new we("#3b3a36"),m=new we;for(let v=0;v<h.count;v++){let M=h.getX(v),w=h.getZ(v),x=(i+w)*e-(t-160),_=Math.max(0,Math.min(1,x/150)),I=_*_*(3-2*_),A=Math.sin(M*.009+e*1.1)*34+Math.cos(w*.013-M*.005)*26+Math.sin(M*.028+w*.022)*11+Math.cos(M*.065-w*.05)*4.5,R=-18+I*(78+A+Math.min(95,Math.abs(M)*.22)),E=Math.abs(M);if(E<56&&x>-24){let F=Math.max(0,Math.min(1,(E-24)/32)),C=F*F*(3-2*F);R=(n-s-2.4)*(1-C)+R*C}if(h.setY(v,R),R<5)m.copy(S);else if(R<34)m.copy(p).lerp(f,Math.abs(Math.sin(R*.24)));else{let F=Math.max(0,Math.min(1,(R-30)/38));m.copy(f).lerp(d,F*.82)}u[v*3]=m.r,u[v*3+1]=m.g,u[v*3+2]=m.b}c.setAttribute("color",new Mt(u,3)),c.computeVertexNormals();let g=new ke({vertexColors:!0,roughness:.94,metalness:.02}),y=new ye(c,g);return y.position.set(0,0,i),y.receiveShadow=!0,y}function J_(){let i=document.getElementById("viewport"),e=new xl({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(i.clientWidth,i.clientHeight),e.toneMapping=$r,e.toneMappingExposure=.96,e.shadowMap.enabled=!0,e.shadowMap.type=wa,i.appendChild(e.domElement);let t=new Rs;t.fog=new yr(12164484,42e-5);let n=new nn(50,i.clientWidth/i.clientHeight,.6,6500);n.position.set(275,132,345);let s=new Ml(n,e.domElement);s.enableDamping=!0,s.dampingFactor=.06,s.maxPolarAngle=Math.PI*.495,s.minDistance=6,s.maxDistance=1600,s.target.set(0,68,0);let r=new Wr(16765601,3.1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=20,r.shadow.camera.far=1600;let o=460;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.bias=-45e-5,t.add(r);let a=new zr(10405352,2831936,.9);t.add(a);let l=new Gr(16766617,0,75,1.5);t.add(l);let c=new Xs;c.scale.setScalar(1e4),t.add(c);let h=new Vs(e),u=null,p=Od({towerHalfSpan:224,shoreHalfLen:544});t.add(p.group);let f=kd({halfMain:224});t.add(f.group);let d=zd();t.add(d.group);let S=Vd({halfMain:224,deckWidth:38});t.add(S.root);let m=Wd();t.add(m.root);let g=Hd(),y={...ah},v={trafficCount:72,constructionCount:4,constructionSeed:2026,activeDeck:"top",driveMode:!1,worldMode:"ocean",surgeLevel:.88,oceanPreset:"choppy",oceanIntensity:an.choppy.intensity,cloudPreset:"cumulus",cloudCoverage:vn.cumulus.coverage,windPreset:"breeze",windIntensity:ki.breeze.intensity,weatherFxPreset:"clear",mistLevel:Zs.clear.mist},M="golden",w=null,T=null,x=null,_=[],I=null,A=new Set;function R(j){v.windPreset=j;let J=ki[j]||ki.breeze;v.windIntensity=J.intensity,g.setPreset(j);let B=document.getElementById("param-wind"),Q=document.getElementById("param-wind-val");B&&(B.value=String(J.intensity)),Q&&(Q.textContent=`${J.speedKmh} km/h`),N()}function E(j){v.weatherFxPreset=j;let J=Zs[j]||Zs.clear;v.mistLevel=J.mist,m.setPreset(j);let B=document.getElementById("param-mist"),Q=document.getElementById("param-mist-val");B&&(B.value=String(J.mist)),Q&&(Q.textContent=`${Math.round(J.mist*100)}%`),j==="blizzard"?(O("tempest"),R("gale")):j==="storm"?(O("overcast"),R("gale")):j==="snow"&&O("overcast"),N()}function F(j){v.worldMode=j==="dry"?"dry":"ocean";let J=v.worldMode==="dry";p.group.visible=!J,S.root.visible=!J,f.group.visible=J,J&&S.clearWreck();let B=document.getElementById("surge-field");B&&(B.style.opacity=J?"0.42":"1"),N()}function C(j,{syncWind:J=!0}={}){v.oceanPreset=j;let B=an[j]||an.choppy;v.oceanIntensity=B.intensity,p.setPreset(j);let Q=document.getElementById("param-waves"),$=document.getElementById("param-waves-val");Q&&(Q.value=String(B.intensity)),$&&($.textContent=`${Math.round(B.intensity*100)}%`),J&&R({calm:"calm",choppy:"breeze",violent:"gale",hurricane:"hurricane"}[j]||"breeze"),N()}function O(j){v.cloudPreset=j;let J=vn[j]||vn.cumulus;v.cloudCoverage=J.coverage,d.setPreset(j);let B=document.getElementById("param-clouds"),Q=document.getElementById("param-clouds-val");B&&(B.value=String(J.coverage)),Q&&(Q.textContent=`${Math.round(J.coverage*100)}%`),N()}function V(j,{autoAtmosphere:J=!1}={}){M=j;let B=ao[j]||ao.golden,Q=c.material.uniforms;Q.turbidity.value=B.turbidity,Q.rayleigh.value=B.rayleigh,Q.mieCoefficient.value=B.mieCoefficient,Q.mieDirectionalG.value=B.mieDirectionalG;let $=rn.degToRad(90-B.elevation),X=rn.degToRad(B.azimuth),se=new L().setFromSphericalCoords(1,$,X);Q.sunPosition.value.copy(se),r.position.copy(se).multiplyScalar(680),r.color.setHex(B.sunColor),r.intensity=B.sunIntensity,a.color.setHex(B.hemiSky),a.groundColor.setHex(B.hemiGround),a.intensity=B.hemiIntensity,t.fog.color.setHex(B.fogColor),t.fog.density=B.fogDensity,e.toneMappingExposure=B.exposure,p.syncEnvironment({sunDir:se,sunColor:B.sunColor,skyTop:B.skyTop,skyHorizon:B.skyHorizon,fogColor:B.fogColor,fogDensity:B.fogDensity}),d.syncEnvironment({sunDir:se,sunColor:B.sunColor,cloudLit:B.cloudLit,cloudShadow:B.cloudShadow,fogColor:B.fogColor}),J&&(j==="storm"?(C("violent",{syncWind:!1}),O("overcast"),R("gale"),E("storm")):j==="midday"?(C("calm",{syncWind:!1}),O("clear"),R("calm"),E("clear")):j==="golden"?(C("choppy",{syncWind:!1}),O("cumulus"),R("breeze"),E("clear")):j==="twilight"&&(C("choppy",{syncWind:!1}),O("cumulus"),R("breeze"),E("rain"))),w?.mats?.lampGlow&&(w.mats.lampGlow.emissiveIntensity=B.lampGlow),w?.mats?.tunnelLight&&(w.mats.tunnelLight.emissiveIntensity=B.tunnelGlow),u&&u.dispose();let pe=new Rs,me=new Xs;me.scale.setScalar(1e3),Object.keys(Q).forEach(Ae=>{me.material.uniforms[Ae].value=Q[Ae].value.clone?Q[Ae].value.clone():Q[Ae].value}),me.material.uniforms.showSunDisc&&(me.material.uniforms.showSunDisc.value=!1),pe.add(me),u=h.fromScene(pe,.04),t.environment=u.texture,me.geometry.dispose(),me.material.dispose(),N()}function U(){w&&(T&&(t.remove(T.root),T.dispose()),x&&(t.remove(x.root),x.dispose()),T=Ud(w,{count:v.constructionCount,seed:v.constructionSeed}),T.attachWindSway(g),t.add(T.root),x=Bd(w,T.zones,{vehicleCount:v.trafficCount,seed:v.constructionSeed+77}),x.player.active=v.driveMode,x.setPlayerDeck(v.activeDeck),t.add(x.root),H())}function Z(){w&&(t.remove(w.root),w.dispose()),_.forEach(se=>{t.remove(se),se.geometry.dispose(),se.material.dispose()}),_=[],w=Dd(y),w.attachWindSway(g),t.add(w.root);let j=w.totalLength/2,J=w.params.mainSpan/2;g.setBridgeBounds({halfMain:J,suspHalfLen:w.suspHalfLen,totalHalfLen:j,deckClearance:w.params.deckClearance,deckCamber:w.params.deckCamber}),p.setBridgeBounds(J,j,w.deckUndersideTowerY,w.deckUndersideMidY,w.params.deckWidth),p.setSurgeLevel(v.surgeLevel),S.setBridge(w);let B=w.getDeckY(j,"top"),Q=Xd(j+115,1,j,B,w.effectiveTrussD),$=Xd(-(j+115),-1,j,B,w.effectiveTrussD);_=[Q,$],_.forEach(se=>t.add(se)),!y.doubleDeck&&v.activeDeck==="bottom"&&(v.activeDeck="top");let X=ao[M];w.mats.lampGlow&&(w.mats.lampGlow.emissiveIntensity=X.lampGlow),w.mats.tunnelLight&&(w.mats.tunnelLight.emissiveIntensity=X.tunnelGlow),U(),N()}function G(){let j=(w?.params.mainSpan||448)/2,J=w?.getDeckY(0,"top")||58,B=w?.getDeckY(0,"bottom")||49,Q=w?.params.towerHeight||174,$=-j-75,X=w?.deckRamps?.find($e=>$e.kind==="center"),se=X?X.zEntryStart-16:-170,pe=w?.getDeckY(se,"top")||J,me=w?.deckRamps?.find($e=>$e.kind==="side"&&$e.sideSign===1),Ae=me?(me.zEntryStart+me.zSlopeEnd)*.5:-330,Be=me?me.getY(Ae):J-4;return{hero:{pos:[265,132,330],target:[0,68,0]},topDeck:{pos:[8,(w?.getDeckY($,"top")||54)+2.7,$],target:[6,J+3,j*.45]},bottomDeck:{pos:[8,(w?.getDeckY($,"bottom")||45)+2.6,$],target:[6,B+2.8,j*.45]},centerSplit:{pos:[.5,pe+13.5,se-32],target:[0,pe-2.5,se+52]},ramp:{pos:[(w?.params.deckWidth||38)*.5+34,Be+14,Ae-54],target:[(w?.params.deckWidth||38)*.5+3,Be+2,Ae+12]},truss:{pos:[44,J-19,j*.35],target:[0,J-5,-j*.15]},waterline:v.worldMode==="dry"?{pos:[115,22,42],target:[32,4,-22]}:{pos:[92,Math.max(24,(w?.deckUndersideTowerY||42)-4),j*.38],target:[0,(w?.deckUndersideMidY||48)-5,-18]},saddle:{pos:[44,Q+10,-j+38],target:[16,Q-22,20]}}}function K(j){v.driveMode=j,x&&(x.player.active=j,j&&(x.setPlayerDeck(v.activeDeck),I=null)),s.enabled=!j,document.getElementById("drive-banner")?.classList.toggle("visible",j),N()}function ne(j){y.doubleDeck||(j="top"),v.activeDeck=j,x&&x.setPlayerDeck(j),v.driveMode||fe(j==="bottom"?"bottomDeck":"topDeck"),N()}function fe(j){j==="bottomDeck"&&!y.doubleDeck&&(j="topDeck"),v.driveMode&&K(!1);let J=G()[j];J&&(j==="topDeck"&&(v.activeDeck="top"),j==="bottomDeck"&&(v.activeDeck="bottom"),I={pos:new L(...J.pos),target:new L(...J.target)},document.querySelectorAll("[data-cam]").forEach(B=>B.classList.toggle("active",B.dataset.cam===j)),N())}function H(){let j=w?.stats;if(!j)return;let J=document.getElementById("bridge-stats");J&&(J.innerHTML=`
        <span><b>${j.decks===2?"Double Deck":"Single Deck"}</b> (${j.decks*6} Lanes)</span>
        <span><b>${j.centerRampCount||0}</b> Center + <b>${j.sideRampCount||0}</b> Side Ramps</span>
        <span><b>${j.crossoverCount||0}</b> Split Crossovers</span>
        <span><b>${x?.vehicles.length||0}</b> Vehicles</span>
        <span><b>${T?.zones.length||0}</b> Roadwork</span>
      `)}function N(){document.querySelectorAll("[data-env]").forEach(pe=>pe.classList.toggle("active",pe.dataset.env===M)),document.querySelectorAll("[data-paint]").forEach(pe=>pe.classList.toggle("active",pe.dataset.paint===y.paintColor)),document.querySelectorAll("[data-ocean]").forEach(pe=>pe.classList.toggle("active",pe.dataset.ocean===v.oceanPreset)),document.querySelectorAll("[data-cloud]").forEach(pe=>pe.classList.toggle("active",pe.dataset.cloud===v.cloudPreset)),document.querySelectorAll("[data-wind]").forEach(pe=>pe.classList.toggle("active",pe.dataset.wind===v.windPreset)),document.querySelectorAll("[data-world]").forEach(pe=>pe.classList.toggle("active",pe.dataset.world===v.worldMode)),document.querySelectorAll("[data-wx]").forEach(pe=>pe.classList.toggle("active",pe.dataset.wx===v.weatherFxPreset));let j=document.querySelector('[data-cam="waterline"]');j&&(j.textContent=v.worldMode==="dry"?"Dry Seabed Bones":"Under-Deck Waves");let J=document.getElementById("btn-double-deck");J&&(J.textContent=y.doubleDeck?"Double Deck: ON":"Double Deck: OFF",J.classList.toggle("active",y.doubleDeck));let B=document.querySelector('[data-cam="bottomDeck"]');B&&(B.disabled=!y.doubleDeck);let Q=document.querySelector('[data-cam="centerSplit"]');Q&&(Q.disabled=!y.doubleDeck);let $=document.querySelector('[data-cam="ramp"]');$&&($.disabled=!y.doubleDeck);let X=document.getElementById("btn-switch-deck");X&&(X.disabled=!y.doubleDeck,X.textContent=v.activeDeck==="top"?"Deck: TOP (Switch \u2193)":"Deck: BOTTOM (Switch \u2191)",X.classList.toggle("active",v.activeDeck==="bottom"));let se=document.getElementById("btn-drive-mode");se&&(se.textContent=v.driveMode?"Exit Drive Mode":"Drive & Weave",se.classList.toggle("active",v.driveMode))}function k(){document.querySelectorAll("[data-env]").forEach(B=>{B.addEventListener("click",()=>V(B.dataset.env,{autoAtmosphere:!0}))}),document.querySelectorAll("[data-world]").forEach(B=>{B.addEventListener("click",()=>F(B.dataset.world))}),document.querySelectorAll("[data-wind]").forEach(B=>{B.addEventListener("click",()=>R(B.dataset.wind))}),document.getElementById("param-wind")?.addEventListener("input",B=>{let Q=Number(B.target.value);v.windPreset="custom",v.windIntensity=Q,g.setIntensity(Q);let $=document.getElementById("param-wind-val");$&&($.textContent=`${Math.round(10+Q*158)} km/h`),N()}),document.getElementById("param-surge")?.addEventListener("input",B=>{let Q=Number(B.target.value);v.surgeLevel=Q,p.setSurgeLevel(Q);let $=document.getElementById("param-surge-val");$&&($.textContent=Q>=.85?`${Math.round(Q*100)}% (Under-Deck!)`:`${Math.round(Q*100)}%`)}),document.querySelectorAll("[data-wx]").forEach(B=>{B.addEventListener("click",()=>E(B.dataset.wx))}),document.getElementById("param-mist")?.addEventListener("input",B=>{let Q=Number(B.target.value);v.mistLevel=Q,m.setMistLevel(Q);let $=document.getElementById("param-mist-val");$&&($.textContent=`${Math.round(Q*100)}%`)}),document.getElementById("btn-ship-smash")?.addEventListener("click",()=>{if(v.worldMode!=="ocean"&&F("ocean"),v.surgeLevel<.78){v.surgeLevel=.88,p.setSurgeLevel(.88);let Q=document.getElementById("param-surge"),$=document.getElementById("param-surge-val");Q&&(Q.value="0.88"),$&&($.textContent="88% (Under-Deck!)")}let B=S.triggerShipSmash();B&&!v.driveMode&&(I={pos:new L(B.approachSide*135,92,B.targetZ+118),target:new L(B.approachSide*25,52,B.targetZ)})}),document.getElementById("btn-clear-ship")?.addEventListener("click",()=>{S.clearWreck()}),document.querySelectorAll("[data-ocean]").forEach(B=>{B.addEventListener("click",()=>C(B.dataset.ocean,{syncWind:!0}))}),document.querySelectorAll("[data-cloud]").forEach(B=>{B.addEventListener("click",()=>O(B.dataset.cloud))}),document.getElementById("param-waves")?.addEventListener("input",B=>{let Q=Number(B.target.value);v.oceanPreset="custom",v.oceanIntensity=Q,p.setIntensity(Q);let $=document.getElementById("param-waves-val");$&&($.textContent=`${Math.round(Q*100)}%`),N()}),document.getElementById("param-clouds")?.addEventListener("input",B=>{let Q=Number(B.target.value);v.cloudPreset="custom",v.cloudCoverage=Q,d.setCoverage(Q);let $=document.getElementById("param-clouds-val");$&&($.textContent=`${Math.round(Q*100)}%`),N()}),document.querySelectorAll("[data-cam]").forEach(B=>{B.addEventListener("click",()=>fe(B.dataset.cam))}),document.querySelectorAll("[data-paint]").forEach(B=>{B.addEventListener("click",()=>{y.paintColor=B.dataset.paint,N(),Z()})}),document.getElementById("btn-double-deck")?.addEventListener("click",()=>{y.doubleDeck=!y.doubleDeck,Z()}),document.getElementById("btn-switch-deck")?.addEventListener("click",()=>{ne(v.activeDeck==="top"?"bottom":"top")}),document.getElementById("btn-drive-mode")?.addEventListener("click",()=>{K(!v.driveMode)}),document.getElementById("btn-randomize-roadwork")?.addEventListener("click",()=>{v.constructionSeed=Math.floor(Math.random()*999999),U()});let j=(B,Q,$)=>{let X=document.getElementById(B),se=document.getElementById(B+"-val");X&&(X.addEventListener("input",()=>{y[Q]=Number(X.value),se&&(se.textContent=$(y[Q]))}),X.addEventListener("change",()=>Z()))};j("param-span","mainSpan",B=>`${B}m`),j("param-tower","towerHeight",B=>`${B}m`),j("param-width","deckWidth",B=>`${B}m`),j("param-weather","weathering",B=>`${Math.round(B*100)}%`);let J=(B,Q,$)=>{let X=document.getElementById(B),se=document.getElementById(B+"-val");X&&(X.addEventListener("input",()=>{v[Q]=Number(X.value),se&&(se.textContent=$(v[Q]))}),X.addEventListener("change",()=>U()))};J("param-traffic","trafficCount",B=>`${B} cars`),J("param-roadwork","constructionCount",B=>`${B} zones`),document.getElementById("btn-toggle-panel")?.addEventListener("click",()=>{document.getElementById("param-panel")?.classList.toggle("collapsed")}),window.addEventListener("keydown",B=>{let Q=B.key.toLowerCase();A.add(Q),Q==="q"&&y.doubleDeck?ne(v.activeDeck==="top"?"bottom":"top"):Q==="f"&&K(!v.driveMode)}),window.addEventListener("keyup",B=>A.delete(B.key.toLowerCase()))}s.addEventListener("start",()=>{I=null}),window.addEventListener("resize",()=>{let j=i.clientWidth,J=i.clientHeight;n.aspect=j/J,n.updateProjectionMatrix(),e.setSize(j,J)}),Z(),V("golden"),k();let le=new Xr,xe=new L,ee=new L;function oe(){requestAnimationFrame(oe);let j=Math.min(.05,le.getDelta()),J=le.elapsedTime;g.update(j);let B=g.getState(),Q=d.update(j,n.position),$={cameraShake:0,impactAlert:null};v.worldMode==="ocean"?(p.update(j,J,Q),$=S.update(j,J,p,g)):f.update(j,J,B.intensity);let X=ao[M]||ao.golden,se=m.update(j,J,n.position,w,B.intensity,X.fogColor,X.fogDensity);t.fog.density=se.effectiveFogDensity,t.fog.color.copy(se.effectiveFogColor),p.uniforms.uFogDensity.value=se.effectiveFogDensity,p.uniforms.uFogColor.value.copy(se.effectiveFogColor),r.intensity=X.sunIntensity+Q*2.2;let pe=document.getElementById("wind-telemetry");if(pe&&($.impactAlert?.type==="wedged"?pe.innerHTML=`<span style="color:#fda4af;font-weight:700;">\u26A0 SHIP IMPACT @ ${$.impactAlert.z}m \xB7 CONTAINERS BLOCKING TOP DECK!</span>`:$.impactAlert?.type==="incoming"?pe.innerHTML=`<span style="color:#fcd34d;font-weight:700;">\u26A0 ROGUE CARGO SHIP INCOMING (${Math.max(0,$.impactAlert.distM)}m)</span>`:pe.innerHTML=`Wind <b>${B.windKmh} km/h</b> \xB7 Sway <b>${B.midSpanLatM>=0?"+":""}${B.midSpanLatM}m</b> \xB7 Bank <b>${B.midSpanRollDeg>=0?"+":""}${B.midSpanRollDeg}\xB0</b>`),w?.mats?.beaconRed&&(w.mats.beaconRed.emissiveIntensity=2.4+2.8*(.5+.5*Math.sin(J*2.8))),T&&T.update(J),x){if(v.driveMode){let Ae=A.has("a")||A.has("arrowleft")?-1:0,Be=A.has("d")||A.has("arrowright")?1:0,$e=A.has("w")||A.has("arrowup")?1:0,et=A.has("s")||A.has("arrowdown")?-1:0;x.player.steerInput=Ae+Be,x.player.throttleInput=$e+et}let me=v.worldMode==="ocean"?S.getActiveRoadBlockers():[];if(x.update(j,g,me),v.driveMode&&w){let Ae=x.player,Be=Ae.worldPos,$e=g.transformPoint(Ae.x,(Number.isFinite(Ae.y)?Ae.y:w.getDeckY(Ae.z,Ae.deck))+1.55,Ae.z+24);xe.set(Be.x-Ae.vx*.08,Be.y+3.45,Be.z-10.4),ee.set($e.x,$e.y,$e.z);let et=1-Math.exp(-j*9.5);n.position.lerp(xe,et),n.lookAt(ee),v.activeDeck!==Ae.deck&&(v.activeDeck=Ae.deck,N());let ot=document.getElementById("drive-speed");if(ot){let xt=Ae.activeRamp?Ae.activeRamp.toDeck==="top"?"\u25B2 CLIMBING TO TOP DECK":"\u25BC UNDERGROUND TO BOTTOM DECK":`${Ae.deck==="bottom"?"BOTTOM DECK":"TOP DECK"}${Ae.oncoming?" \xB7 ONCOMING!":""}`;ot.textContent=`${Math.round(Ae.speed*3.6)} km/h \xB7 ${xt}`}let W=document.getElementById("ramp-prompt");if(W)if(Ae.activeRamp)W.style.display="inline-flex",W.textContent=Ae.activeRamp.toDeck==="top"?`\u25B2 ${Ae.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 UPPER DECK`:`\u25BC ${Ae.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 LOWER DECK`;else if(Ae.inCrossover)W.style.display="inline-flex",W.textContent="\u21C4 SPLIT MEDIAN OPEN \u2014 Cross into Oncoming Lane!";else if(Ae.nearbyRamp){W.style.display="inline-flex";let xt=Ae.nearbyRamp.ramp,tt=xt.toDeck==="top"?"UPPER \u25B2":"LOWER \u25BC",ct=xt.kind==="center"?"INNER LANE (Center Slot)":"OUTER EDGE (Side Ramp)";W.textContent=`RAMP IN ${Ae.nearbyRamp.dist}m \xB7 ${ct} \u2192 ${tt}`}else W.style.display="none"}}if(w&&y.doubleDeck){let me=w.getDeckY(n.position.z,"top"),Ae=w.getDeckY(n.position.z,"bottom"),Be=Math.abs(n.position.x)<y.deckWidth*.65&&n.position.y<me-1.2&&n.position.y>Ae-2;l.intensity=Be?42:0,l.position.set(n.position.x,Ae+5.6,n.position.z+10)}else l.intensity=0;if(!v.driveMode){if(I){let me=1-Math.exp(-j*4.5);n.position.lerp(I.pos,me),s.target.lerp(I.target,me),n.position.distanceTo(I.pos)<.5&&s.target.distanceTo(I.target)<.5&&(I=null)}s.update()}if($.cameraShake>.01){let me=$.cameraShake*1.85;n.position.x+=(Math.random()-.5)*me,n.position.y+=(Math.random()-.5)*me}e.render(t,n)}oe()}J_();export{J_ as bootBridgeViewer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
