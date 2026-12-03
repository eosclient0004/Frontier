var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qh=0,mc=1,eu=2;var Zr=1,Ca=2,Gs=3,Oi=0,Ht=1,Hn=2,ji=0,zi=1,Qi=2,gc=3,xc=4,tu=5;var es=100,nu=101,iu=102,su=103,ru=104,ou=200,au=201,lu=202,cu=203,yc=204,_c=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,yu=214,qo=0,Zo=1,$o=2,ws=3,Jo=4,Ko=5,jo=6,Qo=7,vc=0,_u=1,vu=2,si=0,Mc=1,Sc=2,Ec=3,$r=4,bc=5,wc=6,Tc=7;var Ac=300,ts=301,Vs=302,Pa=303,Ia=304,an=1e3,ei=1001,ea=1002,Zt=1003,Mu=1004;var Jr=1005;var gn=1006,Da=1007;var yi=1008;var yn=1009,Rc=1010,Cc=1011,Ws=1012,La=1013,$n=1014,kn=1015,Jn=1016,Na=1017,Ua=1018,ns=1020,Pc=35902,Ic=35899,Dc=1021,Lc=1022,Kn=1023,mi=1026,_i=1027,Fa=1028,Ba=1029,Hi=1030,Oa=1031;var za=1033,Kr=33776,jr=33777,Qr=33778,eo=33779,Ha=35840,ka=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,Ya=37496,qa=37488,Za=37489,to=37490,$a=37491,Ja=37808,Ka=37809,ja=37810,Qa=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,no=36285,ml=36286;var fr=2300,ta=2301,Xo=2302,ic=2303,sc=2400,rc=2401,oc=2402;var Su=3200;var gl=0,Eu=1,jn="",lt="srgb",pr="srgb-linear",mr="linear",Mt="srgb";var Yo=7680;var bu=519,wu=512,Tu=513,Au=514,Nc=515,Ru=516,Cu=517,Uc=518,Fc=519,Bc=35044;var Oc="300 es",On=2e3,Ts=2001;function Jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=gr("canvas");return i.style.display="block",i}var dh={},As=null;function xr(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Iu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Iu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Iu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){let e=i.join(" ");e in dh||(dh[e]=!0,et(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu={[qo]:qo,[$o]:jo,[Jo]:Jo,[ws]:Ko,[Zo]:Zo,[jo]:$o,[Qo]:Qo,[Ko]:ws},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,cr=Math.PI/180,Rs=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function zc(i,e){return(i%e+e)%e}function jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qd(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function ef(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function tf(i,e=1){return e-Math.abs(zc(i,e*2)-e)}function nf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function of(i,e){return i+Math.random()*(e-i)}function af(i){return i*(.5-Math.random())}function lf(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cf(i){return i*cr}function hf(i){return i*Rs}function uf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),u=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*u,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*u,a*c);break;case"ZYZ":i.set(l*u,l*f,a*h,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kc(i,e){if(e.constructor===Float32Array)return i;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gc(i,e){if(e.constructor===Float32Array)return i;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zt={DEG2RAD:cr,RAD2DEG:Rs,generateUUID:vi,clamp:ht,euclideanModulo:zc,mapLinear:jd,inverseLerp:Qd,lerp:hr,damp:ef,pingpong:tf,smoothstep:nf,smootherstep:sf,randInt:rf,randFloat:of,randFloatSpread:af,seededRandom:lf,degToRad:cf,radToDeg:hf,isPowerOfTwo:uf,ceilPowerOfTwo:df,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:ff,normalize:Gc,denormalize:kc},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],u=r[o+2],E=r[o+3];if(d!==E||l!==p||c!==f||h!==u){let g=l*p+c*f+h*u+d*E;g<0&&(p=-p,f=-f,u=-u,E=-E,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,a=Math.sin(a*v)/b,l=l*m+p*a,c=c*m+f*a,h=h*m+u*a,d=d*m+E*a}else{l=l*m+p*a,c=c*m+f*a,h=h*m+u*a,d=d*m+E*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],f=r[o+2],u=r[o+3];return e[t]=a*u+h*d+l*f-c*p,e[t+1]=l*u+h*p+c*d-a*f,e[t+2]=c*u+h*f+a*p-l*d,e[t+3]=h*u-a*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),f=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"YXZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"ZXY":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"ZYX":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"YZX":this._x=p*h*d+c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d-p*f*u;break;case"XZY":this._x=p*h*d-c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d+p*f*u;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new U,ph=new Ot,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],u=n[8],E=s[0],g=s[3],m=s[6],v=s[1],b=s[4],S=s[7],C=s[2],M=s[5],y=s[8];return r[0]=o*E+a*v+l*C,r[3]=o*g+a*b+l*M,r[6]=o*m+a*S+l*y,r[1]=c*E+h*v+d*C,r[4]=c*g+h*b+d*M,r[7]=c*m+h*S+d*y,r[2]=p*E+f*v+u*C,r[5]=p*g+f*b+u*M,r[8]=p*m+f*S+u*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,p=a*l-h*r,f=c*r-o*l,u=t*d+n*p+s*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/u;return e[0]=d*E,e[1]=(s*c-h*n)*E,e[2]=(a*n-s*o)*E,e[3]=p*E,e[4]=(h*t-s*l)*E,e[5]=(s*r-a*t)*E,e[6]=f*E,e[7]=(n*l-c*t)*E,e[8]=(o*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new rt,mh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pf(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var mt=pf();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=gr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mf=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var gf=0,Ul=new U,xn=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=gn,o=yi,a=Kn,l=yn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=vi(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ac;xn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],u=l[9],E=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-E)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+E)<.1&&Math.abs(u+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(f+1)/2,C=(m+1)/2,M=(h+p)/4,y=(d+E)/4,x=(u+g)/4;return b>S&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=y/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=y/r,s=x/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-u)*(g-u)+(d-E)*(d-E)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-u)/v,this.y=(d-E)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,p,f,u,E,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,p,f,u,E,g)}set(e,t,n,s,r,o,a,l,c,h,d,p,f,u,E,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=u,m[11]=E,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*d,u=a*h,E=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+u*c,t[5]=p-E*c,t[9]=-a*l,t[2]=E-p*c,t[6]=u+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*d,u=c*h,E=c*d;t[0]=p+E*a,t[4]=u*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-u,t[6]=E+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*d,u=c*h,E=c*d;t[0]=p-E*a,t[4]=-o*d,t[8]=u+f*a,t[1]=f+u*a,t[5]=o*h,t[9]=E-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*d,u=a*h,E=a*d;t[0]=l*h,t[4]=u*c-f,t[8]=p*c+E,t[1]=l*d,t[5]=E*c+p,t[9]=f*c-u,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,u=a*l,E=a*c;t[0]=l*h,t[4]=E-p*d,t[8]=u*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+u,t[10]=p-E*d}else if(e.order==="XZY"){let p=o*l,f=o*c,u=a*l,E=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+E,t[5]=o*h,t[9]=f*d-u,t[2]=u*d-f,t[6]=a*h,t[10]=E*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xf,e,yf)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),bi.crossVectors(n,An),bi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),bi.crossVectors(n,An)),bi.normalize(),mo.crossVectors(An,bi),s[0]=bi.x,s[4]=mo.x,s[8]=An.x,s[1]=bi.y,s[5]=mo.y,s[9]=An.y,s[2]=bi.z,s[6]=mo.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],u=n[2],E=n[6],g=n[10],m=n[14],v=n[3],b=n[7],S=n[11],C=n[15],M=s[0],y=s[4],x=s[8],L=s[12],A=s[1],I=s[5],N=s[9],w=s[13],_=s[2],B=s[6],G=s[10],O=s[14],K=s[3],W=s[7],Q=s[11],ee=s[15];return r[0]=o*M+a*A+l*_+c*K,r[4]=o*y+a*I+l*B+c*W,r[8]=o*x+a*N+l*G+c*Q,r[12]=o*L+a*w+l*O+c*ee,r[1]=h*M+d*A+p*_+f*K,r[5]=h*y+d*I+p*B+f*W,r[9]=h*x+d*N+p*G+f*Q,r[13]=h*L+d*w+p*O+f*ee,r[2]=u*M+E*A+g*_+m*K,r[6]=u*y+E*I+g*B+m*W,r[10]=u*x+E*N+g*G+m*Q,r[14]=u*L+E*w+g*O+m*ee,r[3]=v*M+b*A+S*_+C*K,r[7]=v*y+b*I+S*B+C*W,r[11]=v*x+b*N+S*G+C*Q,r[15]=v*L+b*w+S*O+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],f=e[14],u=e[3],E=e[7],g=e[11],m=e[15],v=l*f-c*p,b=a*f-c*d,S=a*p-l*d,C=o*f-c*h,M=o*p-l*h,y=o*d-a*h;return t*(E*v-g*b+m*S)-n*(u*v-g*C+m*M)+s*(u*b-E*C+m*y)-r*(u*S-E*M+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],f=e[11],u=e[12],E=e[13],g=e[14],m=e[15],v=t*a-n*o,b=t*l-s*o,S=t*c-r*o,C=n*l-s*a,M=n*c-r*a,y=s*c-r*l,x=h*E-d*u,L=h*g-p*u,A=h*m-f*u,I=d*g-p*E,N=d*m-f*E,w=p*m-f*g,_=v*w-b*N+S*I+C*A-M*L+y*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/_;return e[0]=(a*w-l*N+c*I)*B,e[1]=(s*N-n*w-r*I)*B,e[2]=(E*y-g*M+m*C)*B,e[3]=(p*M-d*y-f*C)*B,e[4]=(l*A-o*w-c*L)*B,e[5]=(t*w-s*A+r*L)*B,e[6]=(g*S-u*y-m*b)*B,e[7]=(h*y-p*S+f*b)*B,e[8]=(o*N-a*A+c*x)*B,e[9]=(n*A-t*N-r*x)*B,e[10]=(u*M-E*S+m*v)*B,e[11]=(d*S-h*M-f*v)*B,e[12]=(a*L-o*I-l*x)*B,e[13]=(t*I-n*L+s*x)*B,e[14]=(E*b-u*C-g*v)*B,e[15]=(h*C-d*b+p*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,p=r*c,f=r*h,u=r*d,E=o*h,g=o*d,m=a*d,v=l*c,b=l*h,S=l*d,C=n.x,M=n.y,y=n.z;return s[0]=(1-(E+m))*C,s[1]=(f+S)*C,s[2]=(u-b)*C,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(p+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(u+b)*y,s[9]=(g-v)*y,s[10]=(1-(p+E))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),u,E;if(l)u=r/(o-r),E=o*r/(o-r);else if(a===On)u=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===Ts)u=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),u,E;if(l)u=1/(o-r),E=o/(o-r);else if(a===On)u=-2/(o-r),E=-(o+r)/(o-r);else if(a===Ts)u=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new U,Wn=new st,xf=new U(0,0,0),yf=new U(1,1,1),bi=new U,mo=new U,An=new U,xh=new st,yh=new Ot,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,_h=new U,ls=new Ot,li=new st,go=new U,Ks=new U,vf=new U,Mf=new Ot,vh=new U(1,0,0),Mh=new U(0,1,0),Sh=new U(0,0,1),Eh={type:"added"},Sf={type:"removed"},cs={type:"childadded",child:null},Fl={type:"childremoved",child:null},It=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new In,n=new Ot,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new rt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ks,go,this.up):li.lookAt(go,Ks,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(li),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var at=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let E of e.hand.values()){let g=t.getJointPose(E,n),m=this._getHandJoint(c,E);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,u=.005;c.inputState.pinching&&p>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=zc(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bl(o,r,e+1/3),this.g=Bl(o,r,e),this.b=Bl(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return mt.workingToColorSpace(rn.copy(this),e),Math.round(ht(rn.r*255,0,255))*65536+Math.round(ht(rn.g*255,0,255))*256+Math.round(ht(rn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=lt){mt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(xo);let n=hr(wi.h,xo.h,t),s=hr(wi.s,xo.s,t),r=hr(wi.l,xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Le;Le.NAMES=Nu;var vr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new U,ci=new U,Ol=new U,hi=new U,hs=new U,us=new U,bh=new U,zl=new U,Hl=new U,kl=new U,Gl=new Dt,Vl=new Dt,Wl=new Dt,fi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),ci.subVectors(n,t),Ol.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(ci),l=Xn.dot(Ol),c=ci.dot(ci),h=ci.dot(Ol),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-a*h)*p,u=(o*h-a*l)*p;return r.set(1-f-u,u,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),ci.subVectors(e,t),Xn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Xn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),zl.subVectors(e,n);let l=hs.dot(zl),c=us.dot(zl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let h=hs.dot(Hl),d=us.dot(Hl);if(h>=0&&d<=h)return t.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(hs,o);kl.subVectors(e,r);let f=hs.dot(kl),u=us.dot(kl);if(u>=0&&f<=u)return t.copy(r);let E=f*c-l*u;if(E<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(us,a);let g=h*u-f*d;if(g<=0&&d-h>=0&&f-u>=0)return bh.subVectors(r,s),a=(d-h)/(d-h+(f-u)),t.copy(s).addScaledVector(bh,a);let m=1/(g+E+p);return o=E*m,a=p*m,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),_o.subVectors(this.max,js),ds.subVectors(e.a,js),fs.subVectors(e.b,js),ps.subVectors(e.c,js),Ti.subVectors(fs,ds),Ai.subVectors(ps,fs),Wi.subVectors(ds,ps);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!Xl(t,ds,fs,ps,_o)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,ds,fs,ps,_o))?!1:(vo.crossVectors(Ti,Ai),t=[vo.x,vo.y,vo.z],Xl(t,ds,fs,ps,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,yo=new ti,ds=new U,fs=new U,ps=new U,Ti=new U,Ai=new U,Wi=new U,js=new U,_o=new U,vo=new U,Xi=new U;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bt=new U,Mo=new De,bf=0,gt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?xl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.array)}};var Mr=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wf=new ti,Qs=new U,Yl=new U,ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Yl)),this.expandByPoint(Qs.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tf=0,Bn=new st,ql=new It,ms=new U,Rn=new ti,er=new ti,qt=new U,dt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jd(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Rn.min,er.min),Rn.expandByPoint(qt),qt.addVectors(Rn.max,er.max),Rn.expandByPoint(qt)):(Rn.expandByPoint(er.min),Rn.expandByPoint(er.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),qt.add(ms)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new U,l[L]=new U;let h=new U,d=new U,p=new U,f=new De,u=new De,E=new De,g=new U,m=new U;function v(L,A,I){c[L]=c[A]=c[I]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,A),p.fromBufferAttribute(n,I),f.fromBufferAttribute(r,L),u.fromBufferAttribute(r,A),E.fromBufferAttribute(r,I),d.sub(h),p.sub(h),u.sub(f),E.sub(f);let N=1/(u.x*E.y-E.x*u.y);isFinite(N)&&(g.copy(d).multiplyScalar(E.y).addScaledVector(p,-u.y).multiplyScalar(N),m.copy(p).multiplyScalar(u.x).addScaledVector(d,-E.x).multiplyScalar(N),a[L].add(g),a[A].add(g),a[I].add(g),l[L].add(m),l[A].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,A=b.length;L<A;++L){let I=b[L],N=I.start,w=I.count;for(let _=N,B=N+w;_<B;_+=3)v(e.getX(_+0),e.getX(_+1),e.getX(_+2))}let S=new U,C=new U,M=new U,y=new U;function x(L){M.fromBufferAttribute(s,L),y.copy(M);let A=a[L];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),C.crossVectors(y,A);let N=C.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,A=n.count;L<A;++L)c[L]&&x(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let p=0,f=e.count;p<f;p+=3){let u=e.getX(p+0),E=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),f=0,u=0;for(let E=0,g=l.length;E<g;E++){a.isInterleavedBufferAttribute?f=l[E]*a.data.stride+a.offset:f=l[E]*h;for(let m=0;m<h;m++)p[u++]=c[f++]}return new gt(p,h,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new U,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.data.array)}},Zl=new U,Af=new U,Rf=new rt,Cn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(Af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rf.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cf=0,Zn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=zi,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=_c,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends Zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,tr=new U,xs=new U,ys=new U,_s=new De,nr=new De,Uu=new st,So=new U,ir=new U,Eo=new U,Th=new De,$l=new De,Ah=new De,$i=class extends It{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ds(n,3,0,!1)),gs.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bo(So.set(-.5,-.5,0),ys,o,xs,s,r),bo(ir.set(.5,-.5,0),ys,o,xs,s,r),bo(Eo.set(.5,.5,0),ys,o,xs,s,r),Th.set(0,0),$l.set(1,0),Ah.set(1,1);let a=e.ray.intersectTriangle(So,ir,Eo,!1,tr);if(a===null&&(bo(ir.set(-.5,.5,0),ys,o,xs,s,r),$l.set(0,1),a=e.ray.intersectTriangle(So,Eo,ir,!1,tr),a===null))return;let l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:fi.getInterpolation(tr,So,ir,Eo,Th,$l,Ah,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function bo(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*_s.x-s*_s.y,nr.y=s*_s.x+r*_s.y):nr.copy(_s),i.copy(e),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(Uu)}var di=new U,Jl=new U,wo=new U,To=new U,Pi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jl.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=To.dot(this.direction),l=-To.dot(wo),c=To.lengthSq(),h=Math.abs(1-o*o),d,p,f,u;if(h>0)if(d=o*l-a,p=o*a-l,u=r*h,d>=0)if(p>=-u)if(p<=u){let E=1/h;d*=E,p*=E,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-u?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=u?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jl).addScaledVector(wo,p),f}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,p=e.y-o.y,f=e.z-o.z,u=t.x-o.x,E=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,b=n.z-o.z,S=Math.abs(l),C=Math.abs(c),M=Math.abs(h),y,x,L,A,I,N,w,_,B,G,O,K;if(S>=C&&S>=M?(L=l,N=d,B=u,K=m,l>=0?(y=c,x=h,A=p,I=f,w=E,_=g,G=v,O=b):(y=h,x=c,A=f,I=p,w=g,_=E,G=b,O=v)):C>=M?(L=c,N=p,B=E,K=v,c>=0?(y=h,x=l,A=f,I=d,w=g,_=u,G=b,O=m):(y=l,x=h,A=d,I=f,w=u,_=g,G=m,O=b)):(L=h,N=f,B=g,K=b,h>=0?(y=l,x=c,A=d,I=p,w=u,_=E,G=m,O=v):(y=c,x=l,A=p,I=d,w=E,_=u,G=v,O=m)),L===0)return null;let W=y/L,Q=x/L,ee=1/L,Me=A-W*N,se=I-Q*N,J=w-W*B,ue=_-Q*B,Te=G-W*K,Re=O-Q*K,X=Te*ue-Re*J,xe=Me*Re-se*Te,ke=J*se-ue*Me;if(s){if(X<0||xe<0||ke<0)return null}else if((X<0||xe<0||ke<0)&&(X>0||xe>0||ke>0))return null;let Ie=X+xe+ke;if(Ie===0)return null;let Fe=ee*(X*N+xe*B+ke*K);return(Ie>0?Fe<0:Fe>0)?null:this.at(Fe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ls=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rh=new st,Yi=new Pi,Ao=new ni,Ch=new U,Ro=new U,Co=new U,Po=new U,Kl=new U,Io=new U,Ph=new U,Do=new U,Ae=class extends It{constructor(e=new dt,t=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Kl.fromBufferAttribute(d,e),o?Io.addScaledVector(Kl,h):Io.addScaledVector(Kl.sub(t),h))}t.add(Io)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Ao.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ao,Ch)===null||Yi.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,E=p.length;u<E;u++){let g=p[u],m=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,C=b;S<C;S+=3){let M=a.getX(S),y=a.getX(S+1),x=a.getX(S+2);s=Lo(this,m,e,n,c,h,d,M,y,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,f.start),E=Math.min(a.count,f.start+f.count);for(let g=u,m=E;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),S=a.getX(g+2);s=Lo(this,o,e,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,E=p.length;u<E;u++){let g=p[u],m=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,C=b;S<C;S+=3){let M=S,y=S+1,x=S+2;s=Lo(this,m,e,n,c,h,d,M,y,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let g=u,m=E;g<m;g+=3){let v=g,b=g+1,S=g+2;s=Lo(this,o,e,n,c,h,d,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pf(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Oi,a),l===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ro),i.getVertexPosition(l,Co),i.getVertexPosition(c,Po);let h=Pf(i,e,t,n,Ro,Co,Po,Ph);if(h){let d=new U;fi.getBarycoord(Ph,Ro,Co,Po,d),s&&(h.uv=fi.getInterpolatedAttribute(s,a,l,c,d,new De)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,l,c,d,new De)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new U,materialIndex:0};fi.getNormal(Ro,Co,Po,p.normal),h.face=p,h.barycoord=d}return h}var br=class extends xn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Zt,h=Zt,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new st,Ih=new st,No=[],Dh=new ti,If=new st,sr=new Ae,rr=new ni,ln=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,If)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Dh.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),rr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Ih.multiplyMatrices(n,vs),sr.matrixWorld=Ih,sr.raycast(e,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,Fa,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new ni,Df=new De(.5,.5),Uo=new U,Ii=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],u=r[8],E=r[9],g=r[10],m=r[11],v=r[12],b=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,m-u,C-v).normalize(),s[1].setComponents(c+o,f+h,m+u,C+v).normalize(),s[2].setComponents(c+a,f+d,m+E,C+b).normalize(),s[3].setComponents(c-a,f-d,m-E,C-b).normalize(),n)s[4].setComponents(l,p,g,S).normalize(),s[5].setComponents(c-l,f-p,m-g,C-S).normalize();else if(s[4].setComponents(c-l,f-p,m-g,C-S).normalize(),t===On)s[5].setComponents(c+l,f+p,m+g,C+S).normalize();else if(t===Ts)s[5].setComponents(l,p,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Df.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new st,ra=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Us=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oa=new U,aa=new U,Nh=new st,or=new Pi,Fo=new ni,jl=new U,Uh=new U,la=class extends It{constructor(e=new dt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oa.fromBufferAttribute(t,s-1),aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new yt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Nh.copy(s).invert(),or.copy(e.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let E=f,g=u-1;E<g;E+=c){let m=h.getX(E),v=h.getX(E+1),b=Bo(this,e,or,l,m,v,E);b&&t.push(b)}if(this.isLineLoop){let E=h.getX(u-1),g=h.getX(f),m=Bo(this,e,or,l,E,g,u-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let E=f,g=u-1;E<g;E+=c){let m=Bo(this,e,or,l,E,E+1,E);m&&t.push(m)}if(this.isLineLoop){let E=Bo(this,e,or,l,u-1,f,u-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(oa.fromBufferAttribute(a,s),aa.fromBufferAttribute(a,r),t.distanceSqToSegment(oa,aa,jl,Uh)>n)return;jl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jl);if(!(c<e.near||c>e.far))return{distance:c,point:Uh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new U,Bh=new U,wr=class extends la{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fh.fromBufferAttribute(t,s),Bh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(Bh);e.setAttribute("lineDistance",new yt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kt=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new st,ac=new Pi,Oo=new ni,zo=new U,cn=class extends It{constructor(e=new dt,t=new Kt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Oh.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let u=p,E=f;u<E;u++){let g=c.getX(u);zo.fromBufferAttribute(d,g),zh(zo,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let u=p,E=f;u<E;u++)zo.fromBufferAttribute(d,u),zh(zo,u,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zh(i,e,t,n,s,r,o){let a=ac.distanceSqToPoint(i);if(a<t){let l=new U;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Tr=class extends xn{constructor(e=[],t=ts,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wt=class extends xn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends xn{constructor(e,t,n=$n,s,r,o,a=Zt,l=Zt,c,h=mi,d=1){if(h!==mi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends gi{constructor(e,t=$n,n=ts,s,r,o=Zt,a=Zt,l,c=mi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},We=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,f=0;u("z","y","x",-1,-1,n,t,e,o,r,0),u("z","y","x",1,-1,n,t,-e,o,r,1),u("x","z","y",1,1,e,n,t,s,o,2),u("x","z","y",1,-1,e,n,-t,s,o,3),u("x","y","z",1,-1,e,t,n,s,r,4),u("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function u(E,g,m,v,b,S,C,M,y,x,L){let A=S/y,I=C/x,N=S/2,w=C/2,_=M/2,B=y+1,G=x+1,O=0,K=0,W=new U;for(let Q=0;Q<G;Q++){let ee=Q*I-w;for(let Me=0;Me<B;Me++){let se=Me*A-N;W[E]=se*v,W[g]=ee*b,W[m]=_,c.push(W.x,W.y,W.z),W[E]=0,W[g]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),d.push(Me/y),d.push(1-Q/x),O+=1}}for(let Q=0;Q<x;Q++)for(let ee=0;ee<y;ee++){let Me=p+ee+B*Q,se=p+ee+B*(Q+1),J=p+(ee+1)+B*(Q+1),ue=p+(ee+1)+B*Q;l.push(Me,se,ue),l.push(se,J,ue),K+=6}a.addGroup(f,K,L),f+=K,p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Et=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],f=[],u=0,E=[],g=n/2,m=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(f,2));function v(){let S=new U,C=new U,M=0,y=(t-e)/n;for(let x=0;x<=r;x++){let L=[],A=x/r,I=A*(t-e)+e;for(let N=0;N<=s;N++){let w=N/s,_=w*l+a,B=Math.sin(_),G=Math.cos(_);C.x=I*B,C.y=-A*n+g,C.z=I*G,d.push(C.x,C.y,C.z),S.set(B,y,G).normalize(),p.push(S.x,S.y,S.z),f.push(w,1-A),L.push(u++)}E.push(L)}for(let x=0;x<s;x++)for(let L=0;L<r;L++){let A=E[L][x],I=E[L+1][x],N=E[L+1][x+1],w=E[L][x+1];(e>0||L!==0)&&(h.push(A,I,w),M+=3),(t>0||L!==r-1)&&(h.push(I,N,w),M+=3)}c.addGroup(m,M,0),m+=M}function b(S){let C=u,M=new De,y=new U,x=0,L=S===!0?e:t,A=S===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*A,0),p.push(0,A,0),f.push(.5,.5),u++;let I=u;for(let N=0;N<=s;N++){let _=N/s*l+a,B=Math.cos(_),G=Math.sin(_);y.x=L*G,y.y=g*A,y.z=L*B,d.push(y.x,y.y,y.z),p.push(0,A,0),M.x=B*.5+.5,M.y=G*.5*A+.5,f.push(M.x,M.y),u++}for(let N=0;N<s;N++){let w=C+N,_=I+N;S===!0?h.push(_,_+1,w):h.push(_+1,_,w),x+=3}c.addGroup(m,x,S===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xi=class i extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ca=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new U,S=new U,C=new U;for(let M=0;M<t.length;M+=3)f(t[M+0],b),f(t[M+1],S),f(t[M+2],C),l(b,S,C,v)}function l(v,b,S,C){let M=C+1,y=[];for(let x=0;x<=M;x++){y[x]=[];let L=v.clone().lerp(S,x/M),A=b.clone().lerp(S,x/M),I=M-x;for(let N=0;N<=I;N++)N===0&&x===M?y[x][N]=L:y[x][N]=L.clone().lerp(A,N/I)}for(let x=0;x<M;x++)for(let L=0;L<2*(M-x)-1;L++){let A=Math.floor(L/2);L%2===0?(p(y[x][A+1]),p(y[x+1][A]),p(y[x][A])):(p(y[x][A+1]),p(y[x+1][A+1]),p(y[x+1][A]))}}function c(v){let b=new U;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let v=new U;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=g(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(S,1-C)}u(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],S=o[v+2],C=o[v+4],M=Math.max(b,S,C),y=Math.min(b,S,C);M>.9&&y<.1&&(b<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function f(v,b){let S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function u(){let v=new U,b=new U,S=new U,C=new U,M=new De,y=new De,x=new De;for(let L=0,A=0;L<r.length;L+=9,A+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),M.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),x.set(o[A+4],o[A+5]),C.copy(v).add(b).add(S).divideScalar(3);let I=g(C);E(M,A+0,v,I),E(y,A+2,b,I),E(x,A+4,S,I)}}function E(v,b,S,C){C<0&&v.x===1&&(o[b]=v.x-1),S.x===0&&S.z===0&&(o[b]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Cr=class i extends ca{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new st;for(let f=0;f<=e;f++){let u=f/e;s[f]=this.getTangentAt(u,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,u))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let u=1;u<=e;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],f*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Fs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Hh=new U,kh=new U,Ql=new Vc,ec=new Vc,tc=new Vc,zn=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kh.subVectors(s[0],s[1]).add(s[0]),c=kh);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),f),E=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);E<1e-4&&(E=1),u<1e-4&&(u=E),g<1e-4&&(g=E),Ql.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,u,E,g),ec.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,u,E,g),tc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,u,E,g)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),ec.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),tc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Ql.calc(l),ec.calc(l),tc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lf(i,e){let t=1-i;return t*t*e}function Nf(i,e){return 2*(1-i)*i*e}function Uf(i,e){return i*i*e}function ur(i,e,t,n){return Lf(i,e)+Nf(i,t)+Uf(i,n)}function Ff(i,e){let t=1-i;return t*t*t*e}function Bf(i,e){let t=1-i;return 3*t*t*i*e}function Of(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function dr(i,e,t,n,s){return Ff(i,e)+Bf(i,t)+Of(i,n)+zf(i,s)}var Pr=class extends Dn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Dn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,s.x,r.x,o.x,a.x),dr(e,s.y,r.y,o.y,a.y),dr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends Dn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Dn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends Dn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends Dn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,s.x,r.x,o.x),ur(e,s.y,r.y,o.y),ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,l.x,c.x,h.x,d.x),Gh(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:zn,CubicBezierCurve:Pr,CubicBezierCurve3:ua,EllipseCurve:Fs,LineCurve:Ir,LineCurve3:da,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Lr,SplineCurve:Nr}),pa=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ur=class extends pa{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ir(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Dr(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Pr(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Fs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class extends Ur{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ur().fromJSON(s))}return this}};function Hf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Xf(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let p=t;p<s;p+=t){let f=i[p],u=i[p+1];f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>d&&(d=u)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Fr(r,o,t,a,l,c,0),o}function Fu(i,e,t,n,s){let r;if(s===np(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vh(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(Or(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gf(i,n,s,r):kf(i)){e.push(l.i,i.i,c.i),Or(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vf(Ji(i),e),Fr(i,e,t,n,s,r,2)):o===2&&Wf(i,e,t,n,s,r):Fr(Ji(i),e,t,n,s,r,1);break}}}function kf(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=p&&u.y>=d&&u.y<=f&&ar(s,a,r,l,o,c,u.x,u.y)&&Nt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Gf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,f=Math.min(a,l,c),u=Math.min(h,d,p),E=Math.max(a,l,c),g=Math.max(h,d,p),m=lc(f,u,e,t,n),v=lc(E,g,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=m&&S&&S.z<=v;){if(b.x>=f&&b.x<=E&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&ar(a,h,l,d,c,p,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=E&&S.y>=u&&S.y<=g&&S!==s&&S!==o&&ar(a,h,l,d,c,p,S.x,S.y)&&Nt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=E&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&ar(a,h,l,d,c,p,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=E&&S.y>=u&&S.y<=g&&S!==s&&S!==o&&ar(a,h,l,d,c,p,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Vf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&Ou(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),Or(t),Or(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Wf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qf(o,a)){let l=zu(o,a);o=Ji(o,o.next),l=Ji(l,l.next),Fr(o,e,t,n,s,r,0),Fr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jf(c))}s.sort(Yf);for(let r=0;r<s.length;r++)t=qf(s[r],t);return t}function Yf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qf(i,e){let t=Zf(i,e);if(!t)return e;let n=zu(t,i);return Ji(n,n.next),Ji(t,t.next)}function Zf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Bu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&$f(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function $f(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Jf(i,e,t,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kf(s)}function Kf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ar(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bu(i,e,t,n,s,r,o,a)}function Qf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ep(i,e)&&(Br(i,e)&&Br(e,i)&&tp(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Os(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function Ou(i,e,t,n){let s=ko(Nt(i,e,t)),r=ko(Nt(i,e,n)),o=ko(Nt(t,n,i)),a=ko(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ho(i,t,e)||r===0&&Ho(i,n,e)||o===0&&Ho(t,i,n)||a===0&&Ho(t,e,n))}function Ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ko(i){return i>0?1:i<0?-1:0}function ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ou(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function tp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=cc(i.i,i.x,i.y),n=cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vh(i,e,t,n){let s=cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hc=class{static triangulate(e,t,n=2){return Hf(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wh(e),Xh(n,e);let o=e.length;t.forEach(Wh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xh(n,t[l]);let a=hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends dt{constructor(e=new Bs([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:f-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ip,b,S=!1,C,M,y,x;if(m){b=m.getSpacedPoints(h),S=!0,p=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,Y),M=new U,y=new U,x=new U}p||(g=0,f=0,u=0,E=0);let L=a.extractPoints(c),A=L.shape,I=L.holes;if(!Zi.isClockWise(A)){A=A.reverse();for(let Y=0,R=I.length;Y<R;Y++){let H=I[Y];Zi.isClockWise(H)&&(I[Y]=H.reverse())}}function w(Y){let H=10000000000000001e-36,ie=Y[0];for(let pe=1;pe<=Y.length;pe++){let Z=pe%Y.length,te=Y[Z],_e=te.x-ie.x,me=te.y-ie.y,Be=_e*_e+me*me,F=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(ie.x),Math.abs(ie.y)),re=H*F*F;if(Be<=re){Y.splice(Z,1),pe--;continue}ie=te}}w(A),I.forEach(w);let _=I.length,B=A;for(let Y=0;Y<_;Y++){let R=I[Y];A=A.concat(R)}function G(Y,R,H){return R||nt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(R,H)}let O=A.length;function K(Y,R,H){let ie,pe,Z,te=Y.x-R.x,_e=Y.y-R.y,me=H.x-Y.x,Be=H.y-Y.y,F=te*te+_e*_e,re=te*Be-_e*me;if(Math.abs(re)>Number.EPSILON){let be=Math.sqrt(F),Oe=Math.sqrt(me*me+Be*Be),ne=R.x-_e/be,V=R.y+te/be,ge=H.x-Be/Oe,j=H.y+me/Oe,P=((ge-ne)*Be-(j-V)*me)/(te*Be-_e*me);ie=ne+te*P-Y.x,pe=V+_e*P-Y.y;let T=ie*ie+pe*pe;if(T<=2)return new De(ie,pe);Z=Math.sqrt(T/2)}else{let be=!1;te>Number.EPSILON?me>Number.EPSILON&&(be=!0):te<-Number.EPSILON?me<-Number.EPSILON&&(be=!0):Math.sign(_e)===Math.sign(Be)&&(be=!0),be?(ie=-_e,pe=te,Z=Math.sqrt(F)):(ie=te,pe=_e,Z=Math.sqrt(F/2))}return new De(ie/Z,pe/Z)}let W=[];for(let Y=0,R=B.length,H=R-1,ie=Y+1;Y<R;Y++,H++,ie++)H===R&&(H=0),ie===R&&(ie=0),W[Y]=K(B[Y],B[H],B[ie]);let Q=[],ee,Me=W.concat();for(let Y=0,R=_;Y<R;Y++){let H=I[Y];ee=[];for(let ie=0,pe=H.length,Z=pe-1,te=ie+1;ie<pe;ie++,Z++,te++)Z===pe&&(Z=0),te===pe&&(te=0),ee[ie]=K(H[ie],H[Z],H[te]);Q.push(ee),Me=Me.concat(ee)}let se;if(g===0)se=Zi.triangulateShape(B,I);else{let Y=[],R=[];for(let H=0;H<g;H++){let ie=H/g,pe=f*Math.cos(ie*Math.PI/2),Z=u*Math.sin(ie*Math.PI/2)+E;for(let te=0,_e=B.length;te<_e;te++){let me=G(B[te],W[te],Z);xe(me.x,me.y,-pe),ie===0&&Y.push(me)}for(let te=0,_e=_;te<_e;te++){let me=I[te];ee=Q[te];let Be=[];for(let F=0,re=me.length;F<re;F++){let be=G(me[F],ee[F],Z);xe(be.x,be.y,-pe),ie===0&&Be.push(be)}ie===0&&R.push(Be)}}se=Zi.triangulateShape(Y,R)}let J=se.length,ue=u+E;for(let Y=0;Y<O;Y++){let R=p?G(A[Y],Me[Y],ue):A[Y];S?(y.copy(C.normals[0]).multiplyScalar(R.x),M.copy(C.binormals[0]).multiplyScalar(R.y),x.copy(b[0]).add(y).add(M),xe(x.x,x.y,x.z)):xe(R.x,R.y,0)}for(let Y=1;Y<=h;Y++)for(let R=0;R<O;R++){let H=p?G(A[R],Me[R],ue):A[R];S?(y.copy(C.normals[Y]).multiplyScalar(H.x),M.copy(C.binormals[Y]).multiplyScalar(H.y),x.copy(b[Y]).add(y).add(M),xe(x.x,x.y,x.z)):xe(H.x,H.y,d/h*Y)}for(let Y=g-1;Y>=0;Y--){let R=Y/g,H=f*Math.cos(R*Math.PI/2),ie=u*Math.sin(R*Math.PI/2)+E;for(let pe=0,Z=B.length;pe<Z;pe++){let te=G(B[pe],W[pe],ie);xe(te.x,te.y,d+H)}for(let pe=0,Z=I.length;pe<Z;pe++){let te=I[pe];ee=Q[pe];for(let _e=0,me=te.length;_e<me;_e++){let Be=G(te[_e],ee[_e],ie);S?xe(Be.x,Be.y+b[h-1].y,b[h-1].x+H):xe(Be.x,Be.y,d+H)}}}Te(),Re();function Te(){let Y=s.length/3;if(p){let R=0,H=O*R;for(let ie=0;ie<J;ie++){let pe=se[ie];ke(pe[2]+H,pe[1]+H,pe[0]+H)}R=h+g*2,H=O*R;for(let ie=0;ie<J;ie++){let pe=se[ie];ke(pe[0]+H,pe[1]+H,pe[2]+H)}}else{for(let R=0;R<J;R++){let H=se[R];ke(H[2],H[1],H[0])}for(let R=0;R<J;R++){let H=se[R];ke(H[0]+O*h,H[1]+O*h,H[2]+O*h)}}n.addGroup(Y,s.length/3-Y,0)}function Re(){let Y=s.length/3,R=0;X(B,R),R+=B.length;for(let H=0,ie=I.length;H<ie;H++){let pe=I[H];X(pe,R),R+=pe.length}n.addGroup(Y,s.length/3-Y,1)}function X(Y,R){let H=Y.length;for(;--H>=0;){let ie=H,pe=H-1;pe<0&&(pe=Y.length-1);for(let Z=0,te=h+g*2;Z<te;Z++){let _e=O*Z,me=O*(Z+1),Be=R+ie+_e,F=R+pe+_e,re=R+pe+me,be=R+ie+me;Ie(Be,F,re,be)}}}function xe(Y,R,H){l.push(Y),l.push(R),l.push(H)}function ke(Y,R,H){Fe(Y),Fe(R),Fe(H);let ie=s.length/3,pe=v.generateTopUV(n,s,ie-3,ie-2,ie-1);z(pe[0]),z(pe[1]),z(pe[2])}function Ie(Y,R,H,ie){Fe(Y),Fe(R),Fe(ie),Fe(R),Fe(H),Fe(ie);let pe=s.length/3,Z=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);z(Z[0]),z(Z[1]),z(Z[3]),z(Z[1]),z(Z[2]),z(Z[3])}function Fe(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function z(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fa[s.type]().fromJSON(s)),new i(n,e.options)}},ip={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],p=e[s*3],f=e[s*3+1],u=e[s*3+2],E=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-d),new De(p,1-u),new De(E,1-m)]:[new De(a,1-l),new De(h,1-d),new De(f,1-u),new De(g,1-m)]}};function sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ln=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,p=t/l,f=[],u=[],E=[],g=[];for(let m=0;m<h;m++){let v=m*p-o;for(let b=0;b<c;b++){let S=b*d-r;u.push(S,-v,0),E.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,S=v+c*(m+1),C=v+1+c*(m+1),M=v+1+c*m;f.push(b,S,M),f.push(S,C,M)}this.setIndex(f),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(E,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $t=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,p=new U,f=[],u=[],E=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,S=o+b*a,C=e*Math.cos(S),M=Math.sqrt(e*e-C*C),y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let x=0;x<=t;x++){let L=x/t,A=s+L*r;d.x=-M*Math.cos(A),d.y=C,d.z=M*Math.sin(A),u.push(d.x,d.y,d.z),p.copy(d).normalize(),E.push(p.x,p.y,p.z),g.push(L+y,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=h[m][v+1],S=h[m][v],C=h[m+1][v],M=h[m+1][v+1];(m!==0||o>0)&&f.push(b,S,M),(m!==n-1||l<Math.PI)&&f.push(S,C,M)}this.setIndex(f),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(E,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ki=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new U,f=new U,u=new U;for(let E=0;E<=n;E++){let g=o+E/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),u.subVectors(f,p).normalize(),h.push(u.x,u.y,u.z),d.push(m/s),d.push(E/n)}}for(let E=1;E<=n;E++)for(let g=1;g<=s;g++){let m=(s+1)*E+g-1,v=(s+1)*(E-1)+g-1,b=(s+1)*(E-1)+g,S=(s+1)*E+g;l.push(m,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ii=class i extends dt{constructor(e=new Lr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new De,h=new U,d=[],p=[],f=[],u=[];E(),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(f,2));function E(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),m()}function g(b){h=e.getPointAt(b/t,h);let S=o.normals[b],C=o.binormals[b];for(let M=0;M<=s;M++){let y=M/s*Math.PI*2,x=Math.sin(y),L=-Math.cos(y);l.x=L*S.x+x*C.x,l.y=L*S.y+x*C.y,l.z=L*S.z+x*C.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let C=(s+1)*(b-1)+(S-1),M=(s+1)*b+(S-1),y=(s+1)*b+S,x=(s+1)*(b-1)+S;u.push(C,M,x),u.push(M,y,x)}}function v(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)c.x=b/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yh(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function Yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var yl={clone:is,merge:un},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ma=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ga=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=e,a=2*t-n;break;case oc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=e,l=2*n-t;break;case oc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,u=(n-t)/(s-t),E=u*u,g=E*u,m=-p*g+2*p*E-p*u,v=(1+p)*g+(-1.5-2*p)*E+(-.5+p)*u+1,b=(-1-f)*g+(1.5+f)*E+.5*u,S=f*g-f*E;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+v*o[c+C]+b*o[l+C]+S*o[d+C];return r}},_a=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},va=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ma=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-t)/(s-t),E=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*E+o[l+g]*u;return r}let p=a*2,f=e-1;for(let u=0;u!==a;++u){let E=o[c+u],g=o[l+u],m=f*p+u*2,v=d[m],b=d[m+1],S=e*p+u*2,C=h[S],M=h[S+1],y=cp(n,t,v,C,s);r[u]=Hu(y,E,b,M,g)}return r}};function Hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Hu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=lp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let u=0;u!==n;++u){let E=t[d+u];if(E!==t[p+u]||E!==t[f+u]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=ta;var Ni=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=fr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="color";var Ea=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="number";var ba=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ot.slerpFlat(r,0,o,c-a,o,c,l);return r}},zr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=fr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="vector";var Ta=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],u=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new Ta,Aa=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hr=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nc=new st,$h=new U,Jh=new U,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vo=new U,Wo=new Ot,Qn=new U,Gr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Wo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vo,Wo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new U,Kh=new De,jh=new De,on=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uc=class extends kr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends kr{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,Es=1,Hs=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ss,Es,e,t);s.layers=this.layers,this.add(s);let r=new on(Ss,Es,e,t);r.layers=this.layers,this.add(r);let o=new on(Ss,Es,e,t);o.layers=this.layers,this.add(o);let a=new on(Ss,Es,e,t);a.layers=this.layers,this.add(a);let l=new on(Ss,Es,e,t);l.layers=this.layers,this.add(l);let c=new on(Ss,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ra=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",hp=new RegExp("["+Xc+"]","g"),Yc="[^"+Xc+"]",up="[^"+Xc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Yc),fp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),gp=new RegExp("^"+dp+fp+pp+mp+"$"),xp=["material","materials","bones","map"],fc=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=fc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t_=new Float32Array(1);var Yr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,et("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ks=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var qr=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function qc(i,e,t,n){let s=yp(n);switch(t){case Dc:return i*e;case Fa:return i*e/s.components*s.byteLength;case Ba:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case za:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:case qa:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case to:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(i){switch(i){case yn:case Rc:return{byteLength:1,components:1};case Ws:case Cc:case Jn:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case $n:case La:case kn:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ep(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,u)=>f.start-u.start);let p=0;for(let f=1;f<d.length;f++){let u=d[p],E=d[f];E.start<=u.start+u.count+1?u.count=Math.max(u.count,E.start+E.count-u.start):(++p,d[p]=E)}d.length=p+1;for(let f=0,u=d.length;f<u;f++){let E=d[f];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,J0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Ip,batching_pars_vertex:Dp,batching_vertex:Lp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Bp,bumpmap_pars_fragment:Op,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:Yp,common:qp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:Jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:_m,lights_physical_fragment:vm,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:Em,lights_fragment_end:bm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Dm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:Bm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Hm,normal_fragment_begin:km,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:x0,transmission_pars_fragment:y0,uv_pars_fragment:_0,uv_pars_vertex:v0,uv_vertex:M0,worldpos_vertex:S0,background_vert:E0,background_frag:b0,backgroundCube_vert:w0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:P0,distance_vert:I0,distance_frag:D0,equirect_vert:L0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:B0,meshbasic_frag:O0,meshlambert_vert:z0,meshlambert_frag:H0,meshmatcap_vert:k0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:Y0,meshphysical_vert:q0,meshphysical_frag:Z0,meshtoon_vert:$0,meshtoon_frag:J0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},Xe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},oi={basic:{uniforms:un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:un([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:un([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:un([Xe.points,Xe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:un([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:un([Xe.common,Xe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:un([Xe.sprite,Xe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:un([Xe.common,Xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:un([Xe.lights,Xe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};oi.physical={uniforms:un([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var _l={r:0,b:0,g:0},ig=new st,hd=new rt;hd.set(-1,0,0,0,1,0,0,0,1);function sg(i,e,t,n,s,r){let o=new Le(0),a=s===!0?0:1,l,c,h=null,d=0,p=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let S=v.backgroundBlurriness>0;b=e.get(b,S)}return b}function u(v){let b=!1,S=f(v);S===null?g(o,a):S&&S.isColor&&(g(S,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(v,b){let S=f(b);S&&S.isCubeTexture?(c===void 0&&(c=new Ae(new We(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:is(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=mt.getTransfer(S.colorSpace)!==Mt,(h!==S||d!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ae(new Ln(2,2),new hn({name:"BackgroundMaterial",uniforms:is(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(_l,Wc(i)),t.buffers.color.setClear(_l.r,_l.g,_l.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:u,addToRenderList:E,dispose:m}}function rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(I,N,w,_,B){let G=!1,O=d(I,_,w,N);r!==O&&(r=O,c(r.object)),G=f(I,_,w,B),G&&u(I,_,w,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(I,N,w,_),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,N,w,_){let B=_.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let O=I.isInstancedMesh===!0?I.id:0,K=G[O];K===void 0&&(K={},G[O]=K);let W=K[w.id];W===void 0&&(W={},K[w.id]=W);let Q=W[B];return Q===void 0&&(Q=p(l()),W[B]=Q),Q}function p(I){let N=[],w=[],_=[];for(let B=0;B<t;B++)N[B]=0,w[B]=0,_[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:w,attributeDivisors:_,object:I,attributes:{},index:null}}function f(I,N,w,_){let B=r.attributes,G=N.attributes,O=0,K=w.getAttributes();for(let W in K)if(K[W].location>=0){let ee=B[W],Me=G[W];if(Me===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),ee===void 0||ee.attribute!==Me||Me&&ee.data!==Me.data)return!0;O++}return r.attributesNum!==O||r.index!==_}function u(I,N,w,_){let B={},G=N.attributes,O=0,K=w.getAttributes();for(let W in K)if(K[W].location>=0){let ee=G[W];ee===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let Me={};Me.attribute=ee,ee&&ee.data&&(Me.data=ee.data),B[W]=Me,O++}r.attributes=B,r.attributesNum=O,r.index=_}function E(){let I=r.newAttributes;for(let N=0,w=I.length;N<w;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let w=r.newAttributes,_=r.enabledAttributes,B=r.attributeDivisors;w[I]=1,_[I]===0&&(i.enableVertexAttribArray(I),_[I]=1),B[I]!==N&&(i.vertexAttribDivisor(I,N),B[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let w=0,_=N.length;w<_;w++)N[w]!==I[w]&&(i.disableVertexAttribArray(w),N[w]=0)}function b(I,N,w,_,B,G,O){O===!0?i.vertexAttribIPointer(I,N,w,B,G):i.vertexAttribPointer(I,N,w,_,B,G)}function S(I,N,w,_){E();let B=_.attributes,G=w.getAttributes(),O=N.defaultAttributeValues;for(let K in G){let W=G[K];if(W.location>=0){let Q=B[K];if(Q===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ee=Q.normalized,Me=Q.itemSize,se=e.get(Q);if(se===void 0)continue;let J=se.buffer,ue=se.type,Te=se.bytesPerElement,Re=ue===i.INT||ue===i.UNSIGNED_INT||Q.gpuType===La;if(Q.isInterleavedBufferAttribute){let X=Q.data,xe=X.isInterleavedBuffer===!0?X.stride:X.itemSize,ke=Q.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie,X.meshPerAttribute);I.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ie=0;Ie<W.locationSize;Ie++)b(W.location+Ie,Me/W.locationSize,ue,ee,xe*Te,(ke+Me/W.locationSize*Ie)*Te,Re)}else{if(Q.isInstancedBufferAttribute){for(let X=0;X<W.locationSize;X++)m(W.location+X,Q.meshPerAttribute);I.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let X=0;X<W.locationSize;X++)g(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,J);for(let X=0;X<W.locationSize;X++)b(W.location+X,Me/W.locationSize,ue,ee,Me*Te,Me/W.locationSize*X*Te,Re)}}else if(O!==void 0){let ee=O[K];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(W.location,ee);break;case 3:i.vertexAttrib3fv(W.location,ee);break;case 4:i.vertexAttrib4fv(W.location,ee);break;default:i.vertexAttrib1fv(W.location,ee)}}}}v()}function C(){L();for(let I in n){let N=n[I];for(let w in N){let _=N[w];for(let B in _){let G=_[B];for(let O in G)h(G[O].object),delete G[O];delete _[B]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let w in N){let _=N[w];for(let B in _){let G=_[B];for(let O in G)h(G[O].object),delete G[O];delete _[B]}}delete n[I.id]}function y(I){for(let N in n){let w=n[N];for(let _ in w){let B=w[_];if(B[I.id]===void 0)continue;let G=B[I.id];for(let O in G)h(G[O].object),delete G[O];delete B[I.id]}}}function x(I){for(let N in n){let w=n[N],_=I.isInstancedMesh===!0?I.id:0,B=w[_];if(B!==void 0){for(let G in B){let O=B[G];for(let K in O)h(O[K].object),delete O[K];delete B[G]}delete w[_],Object.keys(w).length===0&&delete n[N]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:y,initAttributes:E,enableAttribute:g,disableUnusedAttributes:v}}function og(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Kn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let x=y===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==yn&&y!==kn&&!x&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:u,maxTextureSize:E,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:C,samples:M}}function lg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Cn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,f){let u=d.clippingPlanes,E=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,b=v*4,S=m.clippingState||null;l.value=S,S=h(u,p,b,f);for(let C=0;C!==b;++C)S[C]=t[C];m.clippingState=S,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,f,u){let E=d!==null?d.length:0,g=null;if(E!==0){if(g=l.value,u!==!0||g===null){let m=f+E*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=f;b!==E;++b,S+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,g}}var ro=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:ji});r.uniforms.tEquirect.value=t;let o=new Ae(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=gn),new Hs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gu=256,cg=3,hg=20,ud=256,dd=16,ug=3,dg=new U,fg=new Le,Ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Ae(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(fg));let g=new Hs(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=u,e.background=E,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,Hc(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Vs?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vu(e,!1,!1),n=Math.log2(e)-cg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ug)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vu(i,e,t){return new ro(i,{minFilter:yi,generateMipmaps:e,type:Jn,colorSpace:pr,depthBuffer:t})}function oo(i,e,t){return new hn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Ht,blending:ji,depthTest:!1,depthWrite:!1})}function pg(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function mg(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function gg(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function Wu(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xu(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Pa||f===Ia)if(e.has(p)){let u=e.get(p).texture;return a(u,p.mapping)}else{let u=p.image;if(u&&u.height>0){let E=new ro(u.height);return E.fromEquirectangularTexture(i,p),e.set(p,E),p.addEventListener("dispose",c),a(E.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,u=f===Pa||f===Ia,E=f===ts||f===Vs;if(u||E){let g=t.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new Ys(i)),g=u?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{let v=p.image;return u&&v&&v.height>0||E&&v&&l(v)?(n===null&&(n=new Ys(i)),g=u?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,f){return f===Pa?p.mapping=ts:f===Ia&&(p.mapping=Vs),p}function l(p){let f=0,u=6;for(let E=0;E<u;E++)p[E]!==void 0&&f++;return f===u}function c(p){let f=p.target;f.removeEventListener("dispose",c);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function yg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let E=r.get(u);E&&(e.remove(E),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u,E){return s[E.id]!==void 0||(E.addEventListener("dispose",a),s[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function h(u){let E=u.attributes;for(let g in E)e.update(E[g],i.ARRAY_BUFFER)}function d(u){let E=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let v=E!==null?E.array.length:g.array.length/3-1,b=g.count>=65535?Sr:Mr,S=new b(Math.ceil(v/3)*6,1),C=S.array;if(E!==null){let y=E.array;m=E.version;for(let x=0,L=0;x<v;x+=3){let A=y[x+0],I=y[x+1],N=y[x+2];C[L++]=A,C[L++]=I,C[L++]=I,C[L++]=N,C[L++]=N,C[L++]=A}}else{m=g.version;for(let y=0,x=0;y<v;y+=3){let L=y+0,A=y+1,I=y+2;C[x++]=L,C[x++]=A,C[x++]=A,C[x++]=I,C[x++]=I,C[x++]=L}}S.version=m;let M=r.get(u);M&&e.remove(M),r.set(u,S)}function p(u){let E=r.get(u);if(E){let g=u.index;g!==null&&E.version<g.version&&d(u)}else d(u);return r.get(u)}function f(){for(let u in s){let E=s[u].deref();E!==void 0&&l(E)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function vg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,d*o,f),t.update(p,n,f))}function h(d,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,f);let E=0;for(let g=0;g<f;g++)E+=p[g];t.update(E,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),u===!0&&(b=2),E===!0&&(b=3);let S=a.attributes.position.count*b,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*C*4*d),y=new yr(M,S,C,d);y.type=kn,y.needsUpdate=!0;let x=b*4;for(let A=0;A<d;A++){let I=g[A],N=m[A],w=v[A],_=S*C*4*A;for(let B=0;B<I.count;B++){let G=B*x;f===!0&&(s.fromBufferAttribute(I,B),M[_+G+0]=s.x,M[_+G+1]=s.y,M[_+G+2]=s.z,M[_+G+3]=0),u===!0&&(s.fromBufferAttribute(N,B),M[_+G+4]=s.x,M[_+G+5]=s.y,M[_+G+6]=s.z,M[_+G+7]=0),E===!0&&(s.fromBufferAttribute(w,B),M[_+G+8]=s.x,M[_+G+9]=s.y,M[_+G+10]=s.z,M[_+G+11]=w.itemSize===4?s.w:1)}}p={count:d,texture:y,size:new De(S,C)},n.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let E=0;E<c.length;E++)f+=c[E];let u=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Eg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=e.get(c,d);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var bg={[Mc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function wg(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ae(h,d),f=new Wr(-1,1,1,-1,0,1),u=null,E=null,g=!1,m,v=null,b=[],S=!1;this.setSize=function(C,M){o.setSize(C,M),a!==null&&a.setSize(C,M),l!==null&&l.setSize(C,M);for(let y=0;y<b.length;y++){let x=b[y];x.setSize&&x.setSize(C,M)}},this.setEffects=function(C){b=C,S=b.length>0&&b[0].isRenderPass===!0;let M=o.width,y=o.height;b.length>0&&a===null&&(a=new Pn(M,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(M,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&b.some(L=>L.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new gi(M,y),r===!0&&(c.format=_i,c.type=ns)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let L=0;L<b.length;L++){let A=b[L];A.setSize&&A.setSize(M,y),x&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(C,M){if(g||C.toneMapping===si&&b.length===0)return!1;if(v=M,M!==null){let y=M.width,x=M.height;(o.width!==y||o.height!==x)&&this.setSize(y,x)}return S===!1&&C.setRenderTarget(o),m=C.toneMapping,C.toneMapping=si,!0},this.hasRenderPass=function(){return S},this.end=function(C,M){C.toneMapping=m,g=!0;let y=o,x=a;for(let L=0;L<b.length;L++){let A=b[L];A.enabled!==!1&&(A.render(C,x,y,M),A.needsSwap!==!1&&(y=x,x=x===a?l:a))}if(u!==C.outputColorSpace||E!==C.toneMapping){u=C.outputColorSpace,E=C.toneMapping,d.defines={},mt.getTransfer(u)===Mt&&(d.defines.SRGB_TRANSFER="");let L=bg[E];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(v),C.render(p,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var fd=new xn,pd=new gi(1,1),md=new Ar(1),gd=new yr,xd=new sa,yd=new Tr,Yu=[],qu=[],Zu=new Float32Array(16),$u=new Float32Array(9),Ju=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Gt(t,n)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Gt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Gt(t,n)}}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function El(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(pd):r=fd,t.setTexture2D(e||r,s)}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(md):r=yd,t.setTextureCube(e||r,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Bg;case 36294:return Og;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Zg(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function $g(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Jg(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kg(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jg(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function ex(i,e){i.uniform2iv(this.addr,e)}function tx(i,e){i.uniform3iv(this.addr,e)}function nx(i,e){i.uniform4iv(this.addr,e)}function ix(i,e){i.uniform1uiv(this.addr,e)}function sx(i,e){i.uniform2uiv(this.addr,e)}function rx(i,e){i.uniform3uiv(this.addr,e)}function ox(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){let n=this.cache,s=e.length,r=Sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=El(pd):o=fd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=Sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function cx(i,e,t){let n=this.cache,s=e.length,r=Sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=El(md):o=yd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=Sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gd,r[o])}function ux(i){switch(i){case 5126:return Yg;case 35664:return qg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function dx(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ku(t,c===void 0?new Jc(a,i,e):new Kc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new jc(a),Ku(t,d)),t=d}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);dx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fx=37297,px=0;function mx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qu=new rt;function gx(i){mt._getMatrix(Qu,mt.workingColorSpace,i);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mx(i.getShaderSource(e),a)}else return r}function xx(i,e){let t=gx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Mc]:"Linear",[Sc]:"Reinhard",[Ec]:"Cineon",[$r]:"ACESFilmic",[wc]:"AgX",[Tc]:"Neutral",[bc]:"Custom"};function _x(i,e){let t=yx[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new U;function vx(){mt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function so(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(bx,wx)}function wx(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(Tx,Ax)}function Ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Rx={[Zr]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Cx(i){return Rx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[Vs]:"ENVMAP_MODE_REFRACTION"};function Ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[vc]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[i.combine]||"ENVMAP_BLENDING_NONE"}function Nx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ix(t),d=Lx(t),p=Mx(t),f=Sx(r),u=s.createProgram(),E,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),E.length>0&&(E+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`)):(E=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),g=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ut.tonemapping_pars_fragment:"",t.toneMapping!==si?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,xx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Qc(o),o=td(o,t),o=nd(o,t),a=Qc(a),a=td(a,t),a=nd(a,t),o=id(o),a=id(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,E=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,g=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+E+o,b=m+g+a,S=ju(s,s.VERTEX_SHADER,v),C=ju(s,s.FRAGMENT_SHADER,b);s.attachShader(u,S),s.attachShader(u,C),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function M(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(u)||"",N=s.getShaderInfoLog(S)||"",w=s.getShaderInfoLog(C)||"",_=I.trim(),B=N.trim(),G=w.trim(),O=!0,K=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,S,C);else{let W=ed(s,S,"vertex"),Q=ed(s,C,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+_+`
`+W+`
`+Q)}else _!==""?et("WebGLProgram: Program Info Log:",_):(B===""||G==="")&&(K=!1);K&&(A.diagnostics={runnable:O,programLog:_,vertexShader:{log:B,prefix:E},fragmentShader:{log:G,prefix:g}})}s.deleteShader(S),s.deleteShader(C),y=new Xs(s,u),x=Ex(s,u)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(u,fx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=S,this.fragmentShader=C,this}var Ux=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Fx(i){return i===Hi||i===to||i===no}function Bx(i,e,t,n,s,r){let o=new _r,a=new eh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function u(y,x,L,A,I,N){let w=A.fog,_=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||B,G),K=p[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&et("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let Q=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,ee=Q!==void 0?Q.length:0,Me=0;_.morphAttributes.position!==void 0&&(Me=1),_.morphAttributes.normal!==void 0&&(Me=2),_.morphAttributes.color!==void 0&&(Me=3);let se,J,ue,Te;if(K){let ze=oi[K];se=ze.vertexShader,J=ze.fragmentShader}else{se=y.vertexShader,J=y.fragmentShader;let ze=a.getVertexShaderStage(y),ct=a.getFragmentShaderStage(y);a.update(y,ze,ct),ue=ze.id,Te=ct.id}let Re=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),xe=I.isInstancedMesh===!0,ke=I.isBatchedMesh===!0,Ie=!!y.map,Fe=!!y.matcap,z=!!O,Y=z&&O.isPMREMTexture===!0,R=!!y.aoMap,H=!!y.lightMap,ie=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,Z=!!y.displacementMap,te=!!y.emissiveMap,_e=!!y.metalnessMap,me=!!y.roughnessMap,Be=y.anisotropy>0,F=y.clearcoat>0,re=y.diffuseRoughness>0,be=y.dispersion>0,Oe=y.retroreflectivity>0,ne=y.iridescence>0,V=y.sheen>0,ge=y.transmission>0,j=Be&&!!y.anisotropyMap,P=F&&!!y.clearcoatMap,T=F&&!!y.clearcoatNormalMap,q=F&&!!y.clearcoatRoughnessMap,ve=re&&!!y.diffuseRoughnessMap,ce=ne&&!!y.iridescenceMap,we=ne&&!!y.iridescenceThicknessMap,Se=V&&!!y.sheenColorMap,ae=V&&!!y.sheenRoughnessMap,fe=!!y.specularMap,Ee=!!y.specularColorMap,k=!!y.specularIntensityMap,de=ge&&!!y.transmissionMap,oe=ge&&!!y.thicknessMap,Ce=!!y.gradientMap,Pe=!!y.alphaMap,Ue=y.alphaTest>0,Ze=!!y.alphaHash,it=!!y.extensions,Ne=si;y.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let $e=Y?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,tt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:J,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:ke,batchingColor:ke&&I._colorsTexture!==null,instancing:xe,instancingColor:xe&&I.instanceColor!==null,instancingMorph:xe&&I.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ie,matcap:Fe,envMap:z,envMapMode:z&&O.mapping,envMapPMREM:Y,envMapMaxLod:Y?$e.length-1:null,envMapSize:Y?$e[0].width:null,aoMap:R,lightMap:H,bumpMap:ie,normalMap:pe,displacementMap:Z,emissiveMap:te,normalMapObjectSpace:pe&&y.normalMapType===Eu,normalMapTangentSpace:pe&&y.normalMapType===gl,packedNormalMap:pe&&y.normalMapType===gl&&Fx(y.normalMap.format),metalnessMap:_e,roughnessMap:me,anisotropy:Be,anisotropyMap:j,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:re,diffuseRoughnessMap:ve,dispersion:be,retroreflection:Oe,iridescence:ne,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:V,sheenColorMap:Se,sheenRoughnessMap:ae,specularMap:fe,specularColorMap:Ee,specularIntensityMap:k,transmission:ge,transmissionMap:de,thicknessMap:oe,gradientMap:Ce,opaque:y.transparent===!1&&y.blending===zi&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:Ze,combine:y.combine,mapUv:Ie&&f(y.map.channel),aoMapUv:R&&f(y.aoMap.channel),lightMapUv:H&&f(y.lightMap.channel),bumpMapUv:ie&&f(y.bumpMap.channel),normalMapUv:pe&&f(y.normalMap.channel),displacementMapUv:Z&&f(y.displacementMap.channel),emissiveMapUv:te&&f(y.emissiveMap.channel),metalnessMapUv:_e&&f(y.metalnessMap.channel),roughnessMapUv:me&&f(y.roughnessMap.channel),anisotropyMapUv:j&&f(y.anisotropyMap.channel),clearcoatMapUv:P&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(y.sheenRoughnessMap.channel),specularMapUv:fe&&f(y.specularMap.channel),specularColorMapUv:Ee&&f(y.specularColorMap.channel),specularIntensityMapUv:k&&f(y.specularIntensityMap.channel),transmissionMapUv:de&&f(y.transmissionMap.channel),thicknessMapUv:oe&&f(y.thicknessMap.channel),alphaMapUv:Pe&&f(y.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(pe||Be),vertexNormals:!!_.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!_.attributes.uv&&(Ie||Pe),fog:!!w,useFog:y.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||_.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:N.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ie&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hn,flipSided:y.side===Ht,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function E(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)x.push(L),x.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(x,y),m(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function g(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapPMREM),y.push(x.envMapMaxLod),y.push(x.envMapSize),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.diffuseRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.numSunLights),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numSunLightShadows),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.numLightProbeGrids),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function m(y,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let x=p[y.type],L;if(x){let A=oi[x];L=yl.clone(A.uniforms)}else L=y.uniforms;return L}function b(y,x){let L=h.get(x);return L!==void 0?++L.usedTimes:(L=new Nx(i,x,y,s),c.push(L),h.set(x,L)),L}function S(y){if(--y.usedTimes===0){let x=c.indexOf(y);c[x]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){a.remove(y)}function M(){a.dispose()}return{getParameters:u,getProgramCacheKey:E,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:M}}function Ox(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,u,E,g,m){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:f,material:u,materialVariant:o(p),groupOrder:E,renderOrder:p.renderOrder,z:g,group:m},i[e]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=u,v.materialVariant=o(p),v.groupOrder=E,v.renderOrder=p.renderOrder,v.z=g,v.group=m),e++,v}function l(p,f,u,E,g,m,v){v.reversedDepth===!0&&(g=-g);let b=a(p,f,u,E,g,m);u.transmission>0?n.push(b):u.transparent===!0?s.push(b):t.push(b)}function c(p,f,u,E,g,m){let v=a(p,f,u,E,g,m);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,f){t.length>1&&t.sort(p||zx),n.length>1&&n.sort(f||rd),s.length>1&&s.sort(f||rd)}function d(){for(let p=e,f=i.length;p<f;p++){let u=i[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Hx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vx=0;function Wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xx(i){let e=new kx,t=Gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new st,o=new st;function a(c){let h=0,d=0,p=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,u=0,E=0,g=0,m=0,v=0,b=0,S=0,C=0,M=0,y=0,x=0,L=0,A=0;c.sort(Wx);for(let N=0,w=c.length;N<w;N++){let _=c[N],B=_.color,G=_.intensity,O=_.distance,K=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===Hi?K=_.shadow.map.texture:K=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)h+=B.r*G,d+=B.g*G,p+=B.b*G;else if(_.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(_.sh.coefficients[W],G);A++}else if(_.isSunLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let Q=_.shadow,ee=t.get(_);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[u]=ee,n.sunShadowMap[u]=K;let Me=Q.getViewportCount();for(let se=0;se<Me;se++)n.sunShadowMatrix[E+se]=Q.getMatrix(se),n.sunShadowCascade[E+se]=Q._cascadeData[se];E+=Me,u++}n.sun[f]=W,f++}else if(_.isDirectionalLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let Q=_.shadow,ee=t.get(_);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=_.shadow.matrix,C++}n.directional[g]=W,g++}else if(_.isSpotLight){let W=e.get(_);W.position.setFromMatrixPosition(_.matrixWorld),W.color.copy(B).multiplyScalar(G),W.distance=O,W.coneCos=Math.cos(_.angle),W.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),W.decay=_.decay,n.spot[v]=W;let Q=_.shadow;if(_.map&&(n.spotLightMap[x]=_.map,x++,Q.updateMatrices(_),_.castShadow&&L++),n.spotLightMatrix[v]=Q.matrix,_.castShadow){let ee=t.get(_);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=K,y++}v++}else if(_.isRectAreaLight){let W=e.get(_);W.color.copy(B).multiplyScalar(G),W.halfWidth.set(_.width*.5,0,0),W.halfHeight.set(0,_.height*.5,0),n.rectArea[b]=W,b++}else if(_.isPointLight){let W=e.get(_);if(W.color.copy(_.color).multiplyScalar(_.intensity),W.distance=_.distance,W.decay=_.decay,_.castShadow){let Q=_.shadow,ee=t.get(_);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=_.shadow.matrix,M++}n.point[m]=W,m++}else if(_.isHemisphereLight){let W=e.get(_);W.skyColor.copy(_.color).multiplyScalar(G),W.groundColor.copy(_.groundColor).multiplyScalar(G),n.hemi[S]=W,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==S||I.numSunShadows!==u||I.numDirectionalShadows!==C||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==x||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+x-L,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=S,I.numSunShadows=u,I.numDirectionalShadows=C,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=x,I.numLightProbes=A,n.version=Vx++)}function l(c,h){let d=0,p=0,f=0,u=0,E=0,g=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let C=n.directional[p];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(S.isSpotLight){let C=n.spot[u];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(S.isRectAreaLight){let C=n.rectArea[E];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),E++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function ad(i){let e=new Xx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ad(i),e.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`,$x=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ld=new st,io=new U,$c=new U;function Kx(i,e,t){let n=new Ii,s=new De,r=new De,o=new Dt,a=new ga,l=new xa,c={},h=t.maxTextureSize,d={[Oi]:Ht,[Ht]:Oi,[Hn]:Hn},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:qx,fragmentShader:Zx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let u=new dt;u.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ae(u,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let m=this.type;this.render=function(M,y,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ca&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let w=m!==this.type;w&&y.traverse(function(_){_.material&&(Array.isArray(_.material)?_.material.forEach(B=>B.needsUpdate=!0):_.material.needsUpdate=!0)});for(let _=0,B=M.length;_<B;_++){let G=M[_],O=G.shadow;if(O===void 0){et("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||w===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Gs){if(G.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pn(s.x,s.y,{format:Hi,type:Jn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new gi(s.x,s.y,kn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt}else G.isPointLight?(O.map=new ro(s.x),O.map.depthTexture=new Ar(s.x,$n)):(O.map=new Pn(s.x,s.y),O.map.depthTexture=new gi(s.x,s.y,$n)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=mi,this.type===Zr?(O.map.depthTexture.compareFunction=W?Uc:Nc,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,x);let ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:x.layers;for(let Me=0;Me<Q;Me++){let se=O.getCamera(Me);if(G.isPointLight){let J=O.camera,ue=O.matrix,Te=G.distance||J.far;Te!==J.far&&(J.far=Te,J.updateProjectionMatrix()),io.setFromMatrixPosition(G.matrixWorld),J.position.copy(io),$c.copy(J.position),$c.add($x[Me]),J.up.copy(Jx[Me]),J.lookAt($c),J.updateMatrixWorld(),ue.makeTranslation(-io.x,-io.y,-io.z),ld.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ld,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(O.map),i.clear());let J=O.getViewport(Me);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o)}n=O.getFrustum(Me),S(y,x,se,G,ee,this.type)}O.isPointLightShadow!==!0&&this.type===Gs&&v(O,x),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,A,I)};function v(M,y){let x=e.update(E);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:Hi,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,x,p,E,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,x,f,E,null)}function b(M,y,x,L){let A=null,I=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=x.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=A.uuid,w=y.uuid,_=c[N];_===void 0&&(_={},c[N]=_);let B=_[w];B===void 0&&(B=A.clone(),_[w]=B,y.addEventListener("dispose",C)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,L===Gs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=x}return A}function S(M,y,x,L,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Gs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let _=e.update(M),B=M.material;if(Array.isArray(B)){let G=_.groups;for(let O=0,K=G.length;O<K;O++){let W=G[O],Q=B[W.materialIndex];if(Q&&Q.visible){let ee=b(M,Q,L,I);M.onBeforeShadow(i,M,y,x,_,ee,W),i.renderBufferDirect(x,null,_,ee,M,W),M.onAfterShadow(i,M,y,x,_,ee,W)}}}else if(B.visible){let G=b(M,B,L,I);M.onBeforeShadow(i,M,y,x,_,G,null),i.renderBufferDirect(x,null,_,G,M,null),M.onAfterShadow(i,M,y,x,_,G,null)}}let w=M.children;for(let _=0,B=w.length;_<B;_++)S(w[_],y,x,L,A,I)}function C(M){M.target.removeEventListener("dispose",C);for(let x in c){let L=c[x],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function jx(i,e){function t(){let k=!1,de=new Dt,oe=null,Ce=new Dt(0,0,0,0);return{setMask:function(Pe){oe!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),oe=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,Ue,Ze,it,Ne){Ne===!0&&(Pe*=it,Ue*=it,Ze*=it),de.set(Pe,Ue,Ze,it),Ce.equals(de)===!1&&(i.clearColor(Pe,Ue,Ze,it),Ce.copy(de))},reset:function(){k=!1,oe=null,Ce.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,oe=null,Ce=null,Pe=null;return{setReversed:function(Ue){if(de!==Ue){let Ze=e.get("EXT_clip_control");Ue?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),de=Ue;let it=Pe;Pe=null,this.setClear(it)}},getReversed:function(){return de},setTest:function(Ue){Ue?X(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ue){oe!==Ue&&!k&&(i.depthMask(Ue),oe=Ue)},setFunc:function(Ue){if(de&&(Ue=Lu[Ue]),Ce!==Ue){switch(Ue){case qo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Ue}},setLocked:function(Ue){k=Ue},setClear:function(Ue){Pe!==Ue&&(Pe=Ue,de&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){k=!1,oe=null,Ce=null,Pe=null,de=!1}}}function s(){let k=!1,de=null,oe=null,Ce=null,Pe=null,Ue=null,Ze=null,it=null,Ne=null;return{setTest:function($e){k||($e?X(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!k&&(i.stencilMask($e),de=$e)},setFunc:function($e,tt,ze){(oe!==$e||Ce!==tt||Pe!==ze)&&(i.stencilFunc($e,tt,ze),oe=$e,Ce=tt,Pe=ze)},setOp:function($e,tt,ze){(Ue!==$e||Ze!==tt||it!==ze)&&(i.stencilOp($e,tt,ze),Ue=$e,Ze=tt,it=ze)},setLocked:function($e){k=$e},setClear:function($e){Ne!==$e&&(i.clearStencil($e),Ne=$e)},reset:function(){k=!1,de=null,oe=null,Ce=null,Pe=null,Ue=null,Ze=null,it=null,Ne=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},p={},f=new WeakMap,u=[],E=null,g=!1,m=null,v=null,b=null,S=null,C=null,M=null,y=null,x=new Le(0,0,0),L=0,A=!1,I=null,N=null,w=null,_=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=K>=2);let Q=null,ee={},Me=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),J=new Dt().fromArray(Me),ue=new Dt().fromArray(se);function Te(k,de,oe,Ce){let Pe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(k,Ue),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<oe;Ze++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(de+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ue}let Re={};Re[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(ws),ie(!1),pe(mc),X(i.CULL_FACE),R(ji);function X(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ke(k,de){return p[k]!==de?(i.bindFramebuffer(k,de),p[k]=de,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ie(k,de){let oe=u,Ce=!1;if(k){oe=f.get(de),oe===void 0&&(oe=[],f.set(de,oe));let Pe=k.textures;if(oe.length!==Pe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Ze=Pe.length;Ue<Ze;Ue++)oe[Ue]=i.COLOR_ATTACHMENT0+Ue;oe.length=Pe.length,Ce=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(oe)}function Fe(k){return E!==k?(i.useProgram(k),E=k,!0):!1}let z={[es]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};z[su]=i.MIN,z[ru]=i.MAX;let Y={[ou]:i.ZERO,[au]:i.ONE,[lu]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,de,oe,Ce,Pe,Ue,Ze,it,Ne,$e){if(k===ji){g===!0&&(xe(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),k!==tu){if(k!==m||$e!==A){if((v!==es||C!==es)&&(i.blendEquation(i.FUNC_ADD),v=es,C=es),$e)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",k);break}b=null,S=null,M=null,y=null,x.set(0,0,0),L=0,m=k,A=$e}return}Pe=Pe||de,Ue=Ue||oe,Ze=Ze||Ce,(de!==v||Pe!==C)&&(i.blendEquationSeparate(z[de],z[Pe]),v=de,C=Pe),(oe!==b||Ce!==S||Ue!==M||Ze!==y)&&(i.blendFuncSeparate(Y[oe],Y[Ce],Y[Ue],Y[Ze]),b=oe,S=Ce,M=Ue,y=Ze),(it.equals(x)===!1||Ne!==L)&&(i.blendColor(it.r,it.g,it.b,Ne),x.copy(it),L=Ne),m=k,A=!1}function H(k,de){k.side===Hn?xe(i.CULL_FACE):X(i.CULL_FACE);let oe=k.side===Ht;de&&(oe=!oe),ie(oe),k.blending===zi&&k.transparent===!1?R(ji):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ce=k.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function pe(k){k!==Qh?(X(i.CULL_FACE),k!==N&&(k===mc?i.cullFace(i.BACK):k===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),N=k}function Z(k){k!==w&&(O&&i.lineWidth(k),w=k)}function te(k,de,oe){k?(X(i.POLYGON_OFFSET_FILL),(_!==de||B!==oe)&&(_=de,B=oe,o.getReversed()&&(de=-de,oe=-oe),i.polygonOffset(de,oe))):xe(i.POLYGON_OFFSET_FILL)}function _e(k){k?X(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function me(k){k===void 0&&(k=i.TEXTURE0+G-1),Q!==k&&(i.activeTexture(k),Q=k)}function Be(k,de,oe){oe===void 0&&(Q===null?oe=i.TEXTURE0+G-1:oe=Q);let Ce=ee[oe];Ce===void 0&&(Ce={type:void 0,texture:void 0},ee[oe]=Ce),(Ce.type!==k||Ce.texture!==de)&&(Q!==oe&&(i.activeTexture(oe),Q=oe),i.bindTexture(k,de||Re[k]),Ce.type=k,Ce.texture=de)}function F(){let k=ee[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function ne(){try{i.texSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function j(){try{i.texStorage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function P(){try{i.texStorage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function T(){try{i.texImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function q(){try{i.texImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function ve(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ce(k,de){d[k]!==de&&(i.pixelStorei(k,de),d[k]=de)}function we(k){J.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function Se(k){ue.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function ae(k,de){let oe=c.get(de);oe===void 0&&(oe=new WeakMap,c.set(de,oe));let Ce=oe.get(k);Ce===void 0&&(Ce=i.getUniformBlockIndex(de,k.name),i.uniformBlockBinding(de,Ce,Ce),oe.set(k,Ce))}function fe(k,de,oe){let Pe=c.get(de).get(k);l[Pe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,oe),l[Pe]=oe)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ee={},p={},l={},f=new WeakMap,u=[],E=null,g=!1,m=null,v=null,b=null,S=null,C=null,M=null,y=null,x=new Le(0,0,0),L=0,A=!1,I=null,N=null,w=null,_=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:xe,bindFramebuffer:ke,drawBuffers:Ie,useProgram:Fe,setBlending:R,setMaterial:H,setFlipSided:ie,setCullFace:pe,setLineWidth:Z,setPolygonOffset:te,setScissorTest:_e,activeTexture:me,bindTexture:Be,unbindTexture:F,compressedTexImage2D:re,compressedTexImage3D:be,texImage2D:T,texImage3D:q,pixelStorei:ce,getParameter:ve,updateUBOMapping:ae,uniformBlockBinding:fe,texStorage2D:j,texStorage3D:P,texSubImage2D:Oe,texSubImage3D:ne,compressedTexSubImage2D:V,compressedTexSubImage3D:ge,scissor:we,viewport:Se,reset:Ee}}function Qx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,d=new Set,p,f=new WeakMap,u=new Set,E=new FinalizationRegistry(P=>u.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):gr("canvas")}function v(P,T,q){let ve=1,ce=j(P);if((ce.width>q||ce.height>q)&&(ve=q/Math.max(ce.width,ce.height)),ve<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor(ve*ce.width),Se=Math.floor(ve*ce.height);p===void 0&&(p=m(we,Se));let ae=T?m(we,Se):p;return ae.width=we,ae.height=Se,ae.getContext("2d").drawImage(P,0,0,we,Se),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Se+")."),ae}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function b(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,q,ve,ce,we=!1){if(P!==null){if(i[P]!==void 0)return i[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;ve&&(Se=e.get("EXT_texture_norm16"),Se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=T;if(T===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8),q===i.UNSIGNED_SHORT&&Se&&(ae=Se.R16_EXT),q===i.SHORT&&Se&&(ae=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),T===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8),q===i.UNSIGNED_SHORT&&Se&&(ae=Se.RG16_EXT),q===i.SHORT&&Se&&(ae=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&Se&&(ae=Se.RGB16_EXT),q===i.SHORT&&Se&&(ae=Se.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),T===i.RGBA){let fe=we?mr:mt.getTransfer(ce);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=fe===Mt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Se&&(ae=Se.RGBA16_EXT),q===i.SHORT&&Se&&(ae=Se.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(P,T){let q;return P?T===null||T===$n||T===ns?q=i.DEPTH24_STENCIL8:T===kn?q=i.DEPTH32F_STENCIL8:T===Ws&&(q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===ns?q=i.DEPTH_COMPONENT24:T===kn?q=i.DEPTH_COMPONENT32F:T===Ws&&(q=i.DEPTH_COMPONENT16),q}function x(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);n.get(P).__ref=T,u.add(T),E.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(u.delete(T),E.unregister(T))}function I(P){w(P.target)}function N(P){_(P.target)}function w(P){P.removeEventListener("dispose",I),A(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function _(P){P.removeEventListener("dispose",N),A(P),K(P)}function B(){for(let P of u){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?_(T):w(T))}u.clear(),d.clear()}function G(P){let T=n.get(P);if(T.__webglInit===void 0)return;let q=P.source,ve=f.get(q);if(ve){let ce=ve[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&O(P),Object.keys(ve).length===0&&f.delete(q)}n.remove(P)}function O(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let q=P.source,ve=f.get(q);delete ve[T.__cacheKey],o.memory.textures--}function K(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&w(q),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let we=0;we<T.__webglFramebuffer[ce].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[ce][we]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ve=P.textures;for(let ce=0,we=ve.length;ce<we;ce++){let Se=n.get(ve[ce]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(ve[ce])}n.remove(P)}let W=0;function Q(){W=0}function ee(){return W}function Me(P){W=P}function se(){let P=W;return P>=s.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function J(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ue(P,T){let q=n.get(P);if(P.isVideoTexture&&V(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ve=P.image;if(ve===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function Te(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){H(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function Re(P,T){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){H(q,P,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function X(P,T){let q=n.get(P);if(P.version>0&&q.__version!==P.version){ie(q,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let xe={[an]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},ke={[Zt]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Ie={[wu]:i.NEVER,[Fc]:i.ALWAYS,[Tu]:i.LESS,[Nc]:i.LEQUAL,[Au]:i.EQUAL,[Uc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function Fe(P,T){if(T.type===kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Da||T.magFilter===Jr||T.magFilter===yi||T.minFilter===gn||T.minFilter===Da||T.minFilter===Jr||T.minFilter===yi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,xe[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,xe[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,xe[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ke[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ke[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zt||T.minFilter!==Jr&&T.minFilter!==yi||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function z(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),L(T));let ve=T.source,ce=f.get(ve);ce===void 0&&(ce={},f.set(ve,ce));let we=J(T);if(we!==P.__cacheKey){ce[we]===void 0&&(ce[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ce[we].usedTimes++;let Se=ce[P.__cacheKey];Se!==void 0&&(ce[P.__cacheKey].usedTimes--,Se.usedTimes===0&&O(T)),P.__cacheKey=we,P.__webglTexture=ce[we].texture}return q}function Y(P,T,q){return Math.floor(Math.floor(P/q)/T)}function R(P,T,q,ve){let we=P.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,ve,T.data);else{we.sort((k,de)=>k.start-de.start);let Se=0;for(let k=1;k<we.length;k++){let de=we[Se],oe=we[k],Ce=de.start+de.count,Pe=Y(oe.start,T.width,4),Ue=Y(de.start,T.width,4);oe.start<=Ce+1&&Pe===Ue&&Y(oe.start+oe.count-1,T.width,4)===Pe?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++Se,we[Se]=oe)}we.length=Se+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let k=0,de=we.length;k<de;k++){let oe=we[k],Ce=Math.floor(oe.start/4),Pe=Math.ceil(oe.count/4),Ue=Ce%T.width,Ze=Math.floor(Ce/T.width),it=Pe,Ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Ze,it,Ne,q,ve,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function H(P,T,q){let ve=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ve=i.TEXTURE_3D);let ce=z(P,T),we=T.source;t.bindTexture(ve,P.__webglTexture,i.TEXTURE0+q);let Se=n.get(we);if(we.version!==Se.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ne=mt.getPrimaries(mt.workingColorSpace),$e=T.colorSpace===jn?null:mt.getPrimaries(T.colorSpace),tt=T.colorSpace===jn||Ne===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=v(T.image,!1,s.maxTextureSize);fe=ge(T,fe);let Ee=r.convert(T.format,T.colorSpace),k=r.convert(T.type),de=M(T.internalFormat,Ee,k,T.normalized,T.colorSpace,T.isVideoTexture);Fe(ve,T);let oe,Ce=T.mipmaps,Pe=T.isVideoTexture!==!0,Ue=Se.__version===void 0||ce===!0,Ze=we.dataReady,it=x(T,fe);if(T.isDepthTexture)de=y(T.format===_i,T.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,de,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ee,k,null));else if(T.isDataTexture)if(Ce.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,it,de,Ce[0].width,Ce[0].height);for(let Ne=0,$e=Ce.length;Ne<$e;Ne++)oe=Ce[Ne],Pe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,oe.width,oe.height,Ee,k,oe.data):t.texImage2D(i.TEXTURE_2D,Ne,de,oe.width,oe.height,0,Ee,k,oe.data);T.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,it,de,fe.width,fe.height),Ze&&R(T,fe,Ee,k)):t.texImage2D(i.TEXTURE_2D,0,de,fe.width,fe.height,0,Ee,k,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,de,Ce[0].width,Ce[0].height,fe.depth);for(let Ne=0,$e=Ce.length;Ne<$e;Ne++)if(oe=Ce[Ne],T.format!==Kn)if(Ee!==null)if(Pe){if(Ze)if(T.layerUpdates.size>0){let tt=qc(oe.width,oe.height,T.format,T.type);for(let ze of T.layerUpdates){let ct=oe.data.subarray(ze*tt/oe.data.BYTES_PER_ELEMENT,(ze+1)*tt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,ze,oe.width,oe.height,1,Ee,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,oe.width,oe.height,fe.depth,Ee,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ne,de,oe.width,oe.height,fe.depth,0,oe.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,oe.width,oe.height,fe.depth,Ee,k,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ne,de,oe.width,oe.height,fe.depth,0,Ee,k,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,it,de,Ce[0].width,Ce[0].height);for(let Ne=0,$e=Ce.length;Ne<$e;Ne++)oe=Ce[Ne],T.format!==Kn?Ee!==null?Pe?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ne,0,0,oe.width,oe.height,Ee,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ne,de,oe.width,oe.height,0,oe.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,oe.width,oe.height,Ee,k,oe.data):t.texImage2D(i.TEXTURE_2D,Ne,de,oe.width,oe.height,0,Ee,k,oe.data)}else if(T.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,de,fe.width,fe.height,fe.depth),Ze)if(T.layerUpdates.size>0){let Ne=qc(fe.width,fe.height,T.format,T.type);for(let $e of T.layerUpdates){let tt=fe.data.subarray($e*Ne/fe.data.BYTES_PER_ELEMENT,($e+1)*Ne/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,fe.width,fe.height,1,Ee,k,tt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,k,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,fe.width,fe.height,fe.depth,0,Ee,k,fe.data);else if(T.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,it,de,fe.width,fe.height,fe.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,k,fe.data)):t.texImage3D(i.TEXTURE_3D,0,de,fe.width,fe.height,fe.depth,0,Ee,k,fe.data);else if(T.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,it,de,fe.width,fe.height);else{let Ne=fe.width,$e=fe.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,de,Ne,$e,0,Ee,k,null),Ne>>=1,$e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Ne=i.canvas;if(Ne.hasAttribute("layoutsubtree")||Ne.setAttribute("layoutsubtree","true"),fe.parentNode!==Ne){Ne.appendChild(fe),d.add(T),Ne.onpaint=$e=>{let tt=$e.changedElements;for(let ze of d)tt.includes(ze.image)&&(ze.needsUpdate=!0)},Ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let tt=i.RGBA,ze=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,ze,ct,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Pe&&Ue){let Ne=j(Ce[0]);t.texStorage2D(i.TEXTURE_2D,it,de,Ne.width,Ne.height)}for(let Ne=0,$e=Ce.length;Ne<$e;Ne++)oe=Ce[Ne],Pe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Ee,k,oe):t.texImage2D(i.TEXTURE_2D,Ne,de,Ee,k,oe);T.generateMipmaps=!1}else if(Pe){if(Ue){let Ne=j(fe);t.texStorage2D(i.TEXTURE_2D,it,de,Ne.width,Ne.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,k,fe)}else t.texImage2D(i.TEXTURE_2D,0,de,Ee,k,fe);b(T)&&T.mipmapsAutoUpdate===!0&&S(ve),Se.__version=we.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,q){if(T.image.length!==6)return;let ve=z(P,T),ce=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let we=n.get(ce);if(ce.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+q);let Se=mt.getPrimaries(mt.workingColorSpace),ae=T.colorSpace===jn?null:mt.getPrimaries(T.colorSpace),fe=T.colorSpace===jn||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,de=[];for(let ze=0;ze<6;ze++)!Ee&&!k?de[ze]=v(T.image[ze],!0,s.maxCubemapSize):de[ze]=k?T.image[ze].image:T.image[ze],de[ze]=ge(T,de[ze]);let oe=de[0],Ce=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),Ue=M(T.internalFormat,Ce,Pe,T.normalized,T.colorSpace),Ze=T.isVideoTexture!==!0,it=we.__version===void 0||ve===!0,Ne=ce.dataReady,$e=x(T,oe);Fe(i.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(Ue=y(T.format===_i,T.type),it)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,oe.width,oe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,oe.width,oe.height,0,Ce,Pe,null)}else if(Ee){Ze&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ue,oe.width,oe.height);for(let ze=0;ze<6;ze++){tt=de[ze].mipmaps;for(let ct=0;ct<tt.length;ct++){let Tt=tt[ct];T.format!==Kn?Ce!==null?Ze?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct,0,0,Tt.width,Tt.height,Ce,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct,Ue,Tt.width,Tt.height,0,Tt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct,0,0,Tt.width,Tt.height,Ce,Pe,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct,Ue,Tt.width,Tt.height,0,Ce,Pe,Tt.data)}}}else{if(tt=T.mipmaps,Ze&&it){tt.length>0&&$e++;let ze=j(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ue,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(k){Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,de[ze].width,de[ze].height,Ce,Pe,de[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,de[ze].width,de[ze].height,0,Ce,Pe,de[ze].data);for(let ct=0;ct<tt.length;ct++){let jt=tt[ct].image[ze].image;Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct+1,0,0,jt.width,jt.height,Ce,Pe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct+1,Ue,jt.width,jt.height,0,Ce,Pe,jt.data)}}else{Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ce,Pe,de[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,Ce,Pe,de[ze]);for(let ct=0;ct<tt.length;ct++){let Tt=tt[ct];Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct+1,0,0,Ce,Pe,Tt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ct+1,Ue,Ce,Pe,Tt.image[ze])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),we.__version=ce.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pe(P,T,q,ve,ce,we){let Se=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),fe=M(q.internalFormat,Se,ae,q.normalized,q.colorSpace),Ee=n.get(T),k=n.get(q);if(k.__renderTarget=T,!Ee.__hasExternalTextures){let de=Math.max(1,T.width>>we),oe=Math.max(1,T.height>>we);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,fe,de,oe,T.depth,0,Se,ae,null):t.texImage2D(ce,we,fe,de,oe,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ce,k.__webglTexture,0,Oe(T)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ce,k.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(P,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ve=T.depthTexture,ce=ve&&ve.isDepthTexture?ve.type:null,we=y(T.stencilBuffer,ce),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),we,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,P)}else{let ve=T.textures;for(let ce=0;ce<ve.length;ce++){let we=ve[ce],Se=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),fe=M(we.internalFormat,Se,ae,we.normalized,we.colorSpace);ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),fe,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(P,T,q){let ve=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(T.depthTexture);ce.__renderTarget=T;let we=ve?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),ve?X(T.depthTexture,0):ue(T.depthTexture,0);let Se=ce.__webglTexture,ae=Oe(T),fe=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ee=T.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===mi)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,fe,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,fe,Se,0);else if(T.depthTexture.format===_i)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,fe,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,fe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let T=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ve=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ve){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ve.removeEventListener("dispose",ce)};ve.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=ve}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ve=0;ve<6;ve++)te(T.__webglFramebuffer[ve],P,ve);else P.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],P,0):te(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ve]),T.__webglDepthbuffer[ve]===void 0)T.__webglDepthbuffer[ve]=i.createRenderbuffer(),Z(T.__webglDepthbuffer[ve],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Z(T.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,T,q){let ve=n.get(P);T!==void 0&&pe(ve.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_e(P)}function Be(P){let T=P.texture,q=n.get(P),ve=n.get(T);P.addEventListener("dispose",N),L(P);let ce=P.textures,we=P.isWebGLCubeRenderTarget===!0,Se=ce.length>1;if(Se||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=T.version,o.memory.textures++),we){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let fe=0;fe<T.mipmaps.length;fe++)q.__webglFramebuffer[ae][fe]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,fe=ce.length;ae<fe;ae++){let Ee=n.get(ce[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ne(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<ce.length;ae++){let fe=ce[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Ee=r.convert(fe.format,fe.colorSpace),k=r.convert(fe.type),de=M(fe.internalFormat,Ee,k,fe.normalized,fe.colorSpace,P.isXRRenderTarget===!0),oe=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,de,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)pe(q.__webglFramebuffer[ae][fe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else pe(q.__webglFramebuffer[ae],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);b(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ae=0,fe=ce.length;ae<fe;ae++){let Ee=ce[ae],k=n.get(Ee),de=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,k.__webglTexture),Fe(de,Ee),pe(q.__webglFramebuffer,P,Ee,i.COLOR_ATTACHMENT0+ae,de,0),b(Ee)&&S(de)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ve.__webglTexture),Fe(ae,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)pe(q.__webglFramebuffer[fe],P,T,i.COLOR_ATTACHMENT0,ae,fe);else pe(q.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ae,0);b(T)?S(ae):T.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&_e(P)}function F(P){let T=P.textures;for(let q=0,ve=T.length;q<ve;q++){let ce=T[q];if(b(ce)&&ce.mipmapsAutoUpdate===!0){let we=C(P),Se=n.get(ce).__webglTexture;t.bindTexture(we,Se),S(we),t.unbindTexture()}}}let re=[];function be(P){if(P.samples>0){if(ne(P)===!1){let T=P.textures,q=P.width,ve=P.height,ce=i.COLOR_BUFFER_BIT,we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(P),ae=T.length>1;if(ae)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let k=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,q,ve,0,0,q,ve,ce,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&re.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let k=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(P){return Math.min(s.maxSamples,P.samples)}function ne(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function V(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ge(P,T){let q=P.colorSpace,ve=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==pr&&q!==jn&&(mt.getTransfer(q)===Mt?(ve!==Kn||ce!==yn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",q)),T}function j(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=Me,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=Re,this.setTextureCube=X,this.rebindTextures=me,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ne,this.dispose=B}function ey(i,e){function t(n,s=jn){let r,o=mt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Kn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===za)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===eo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===ka||n===Ga||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===Ya||n===qa||n===Za||n===to||n===$a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===no||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,u=null,E=typeof XRWebGLBinding<"u",g=new nh,m={},v=t.getContextAttributes(),b=null,S=null,C=[],M=[],y=new De,x=null,L=null,A=new on;A.viewport=new Dt;let I=new on;I.viewport=new Dt;let N=[A,I],w=new Ra,_=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=C[J];return ue===void 0&&(ue=new Ps,C[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=C[J];return ue===void 0&&(ue=new Ps,C[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=C[J];return ue===void 0&&(ue=new Ps,C[J]=ue),ue.getHandSpace()};function G(J){let ue=M.indexOf(J.inputSource);if(ue===-1)return;let Te=C[ue];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||o),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let J=0;J<C.length;J++){let ue=M[J];ue!==null&&(M[J]=null,C[J].disconnect(ue))}_=null,B=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(b),f=null,p=null,d=null,s=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(y.width,y.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(y),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Re=null,X=null;v.depth&&(X=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?_i:mi,Re=v.stencil?ns:$n);let xe={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(xe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Pn(p.textureWidth,p.textureHeight,{format:Kn,type:yn,depthTexture:new gi(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(J){for(let ue=0;ue<J.removed.length;ue++){let Te=J.removed[ue],Re=M.indexOf(Te);Re>=0&&(M[Re]=null,C[Re].disconnect(Te))}for(let ue=0;ue<J.added.length;ue++){let Te=J.added[ue],Re=M.indexOf(Te);if(Re===-1){for(let xe=0;xe<C.length;xe++)if(xe>=M.length){M.push(Te),Re=xe;break}else if(M[xe]===null){M[xe]=Te,Re=xe;break}if(Re===-1)break}let X=C[Re];X&&X.connect(Te)}}function W(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ue=J.near,Te=J.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),w.near=I.near=A.near=ue,w.far=I.far=A.far=Te,(_!==w.near||B!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),_=w.near,B=w.far),w.layers.mask=J.layers.mask|6,A.layers.mask=w.layers.mask&-5,I.layers.mask=w.layers.mask&-3;let Re=J.parent,X=w.cameras;W(w,Re);for(let xe=0;xe<X.length;xe++)W(X[xe],Re);w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,w,Re)};function Q(J,ue,Te){Te===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Rs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(J){return m[J]};let ee=null;function Me(J,ue){if(h=ue.getViewerPose(c||o),u=ue,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Re=!1;Te.length!==w.cameras.length&&(w.cameras.length=0,Re=!0);for(let Ie=0;Ie<Te.length;Ie++){let Fe=Te[Ie],z=null;if(f!==null)z=f.getViewport(Fe);else{let R=d.getViewSubImage(p,Fe);z=R.viewport,Ie===0&&(e.setRenderTargetTextures(S,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(S))}let Y=N[Ie];Y===void 0&&(Y=new on,Y.layers.enable(Ie),Y.viewport=new Dt,N[Ie]=Y),Y.matrix.fromArray(Fe.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Fe.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(z.x,z.y,z.width,z.height),Ie===0&&(w.matrix.copy(Y.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Re===!0&&w.cameras.push(Y)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){d=n.getBinding();let Ie=d.getDepthInformation(Te[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,s.renderState)}if(X&&X.includes("camera-access")&&E){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<Te.length;Ie++){let Fe=Te[Ie].camera;if(Fe){let z=m[Fe];z||(z=new Rr,m[Fe]=z);let Y=d.getCameraImage(Fe);z.sourceTexture=Y}}}}for(let Te=0;Te<C.length;Te++){let Re=M[Te],X=C[Te];Re!==null&&X!==void 0&&X.update(Re,ue,c||o)}ee&&ee(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),u=null}let se=new cd;se.setAnimationLoop(Me),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},iy=new st,_d=new rt;_d.set(-1,0,0,0,1,0,0,0,1);function sy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),E(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ht&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ht&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,S=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_d),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ht&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function E(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={};function o(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,b){let S=s[v.id];S===void 0&&(u(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let C=b.program;n.updateUBOMapping(v,C);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=i.createBuffer(),S=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,y=S.length;M<y;M++){let x=S[M];if(Array.isArray(x))for(let L=0,A=x.length;L<A;L++)h(x[L],M,L,C);else h(x,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,C){if(p(v,b,S,C)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let x=0;for(let L=0;L<y.length;L++){let A=y[L],I=E(A,!0);d(A,v.__data,x),x+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function p(v,b,S,C){let M=v.value,y=b+"_"+S;if(Array.isArray(M)){C[y]===void 0&&(C[y]=[]);let x=C[y],L=!1;for(let A=0;A<M.length;A++)f(M[A],x,A)===!0&&(L=!0);return L}return f(M,C,y)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let C=b[S];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function u(v){let b=v.uniforms,S=0,C=16;for(let y=0,x=b.length;y<x;y++){let L=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,I=L.length;A<I;A++){let N=L[A],w=Array.isArray(N.value)?N.value:[N.value],_=Array.isArray(b[y])||Array.isArray(N.value),B=S;for(let O=0,K=w.length;O<K;O++){let W=w[O],Q=E(W,_),ee=S%C,Me=ee%Q.boundary,se=ee+Me;S+=Me,se!==0&&C-se<Q.storage&&(S+=C-se),O===0&&(B=S),S+=Q.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((S-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let M=S%C;return M>0&&(S+=C-M),v.__size=S,v.__cache={},this}function E(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function ay(){return ri===null&&(ri=new br(oy,16,16,Hi,Jn),ri.name="DFG_LUT",ri.minFilter=gn,ri.magFilter=gn,ri.wrapS=ei,ri.wrapT=ei,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Ml=class{constructor(e={}){let{canvas:t=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let E=f,g=new Set([za,Oa,Ba]),m=new Set([yn,$n,Ws,ns,Na,Ua]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,M=null,y=[],x=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,w=null,_=null,B=null;this._outputColorSpace=lt;let G=0,O=0,K=null,W=-1,Q=null,ee=new Dt,Me=new Dt,se=null,J=new Le(0),ue=0,Te=t.width,Re=t.height,X=1,xe=null,ke=null,Ie=new Dt(0,0,Te,Re),Fe=new Dt(0,0,Te,Re),z=!1,Y=new Ii,R=new ra,H=!1,ie=!1,pe=new st,Z=new U,te=new Dt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Be(){return K===null?X:1}let F=n;function re(D,$){return t.getContext(D,$)}let be,Oe,ne,V,ge,j,P,T,q,ve,ce,we,Se,ae,fe,Ee,k,de,oe,Ce,Pe,Ue,Ze;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),F===null){let $="webgl2";if(F=re($,D),F===null)throw re($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(D){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),nt("WebGLRenderer: "+D.message),D}function it(){be=new yg(F),be.init(),Pe=new ey(F,be),Oe=new ag(F,be,e,Pe),ne=new jx(F,be),Oe.reversedDepthBuffer&&p&&ne.buffers.depth.setReversed(!0),w=F.createFramebuffer(),_=F.createFramebuffer(),B=F.createFramebuffer(),V=new Mg(F),ge=new Ox,j=new Qx(F,be,ne,ge,Oe,Pe,V),P=new xg(A),T=new Ep(F),Ue=new rg(F,T),q=new _g(F,T,V,Ue),ve=new Eg(F,q,T,Ue,V),de=new Sg(F,Oe,j),fe=new lg(ge),ce=new Bx(A,P,be,Oe,Ue,fe),we=new sy(A,ge),Se=new Hx,ae=new Yx(be),k=new sg(A,P,ne,ve,u,l),Ee=new Kx(A,ve,Oe),Ze=new ry(F,V,Oe,ne),oe=new og(F,be,V),Ce=new vg(F,be,V),V.programs=ce.programs,A.capabilities=Oe,A.extensions=be,A.properties=ge,A.renderLists=Se,A.shadowMap=Ee,A.state=ne,A.info=V}E!==yn&&(L=new wg(E,t.width,t.height,a,s,r));let Ne=new ih(A,F);this.xr=Ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(Te,Re,!1))},this.getSize=function(D){return D.set(Te,Re)},this.setSize=function(D,$,ye=!0){if(Ne.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=D,Re=$,t.width=Math.floor(D*X),t.height=Math.floor($*X),ye===!0&&(t.style.width=D+"px",t.style.height=$+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(Te*X,Re*X).floor()},this.setDrawingBufferSize=function(D,$,ye){Te=D,Re=$,X=ye,t.width=Math.floor(D*ye),t.height=Math.floor($*ye),this.setViewport(0,0,D,$)},this.setEffects=function(D){if(E===yn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let $=0;$<D.length;$++)if(D[$].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(ee)},this.getViewport=function(D){return D.copy(Ie)},this.setViewport=function(D,$,ye,le){D.isVector4?Ie.set(D.x,D.y,D.z,D.w):Ie.set(D,$,ye,le),ne.viewport(ee.copy(Ie).multiplyScalar(Be()).round())},this.getScissor=function(D){return D.copy(Fe)},this.setScissor=function(D,$,ye,le){D.isVector4?Fe.set(D.x,D.y,D.z,D.w):Fe.set(D,$,ye,le),ne.scissor(Me.copy(Fe).multiplyScalar(Be()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(D){ne.setScissorTest(z=D)},this.setOpaqueSort=function(D){xe=D},this.setTransparentSort=function(D){ke=D},this.getClearColor=function(D){return D.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ye=!0){let le=0;if(D){let he=!1;if(K!==null){let Ve=K.texture.format;he=g.has(Ve)}if(he){let Ve=K.texture.type,Je=m.has(Ve),Ge=k.getClearColor(),Ye=k.getClearAlpha(),Qe=Ge.r,ot=Ge.g,ft=Ge.b;Je?(v[0]=Qe,v[1]=ot,v[2]=ft,v[3]=Ye,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Qe,b[1]=ot,b[2]=ft,b[3]=Ye,F.clearBufferiv(F.COLOR,0,b))}else le|=F.COLOR_BUFFER_BIT}$&&(le|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(le|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&F.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),N=D},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),k.dispose(),Se.dispose(),ae.dispose(),j.dispose(),ge.dispose(),P.dispose(),ve.dispose(),q.dispose(),Ue.dispose(),Ze.dispose(),ce.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Ut),Ne.removeEventListener("sessionend",bn),Ct.stop()};function $e(D){D.preventDefault(),xr("WebGLRenderer: Context Lost."),I=!0}function tt(){xr("WebGLRenderer: Context Restored."),I=!1;let D=V.autoReset,$=Ee.enabled,ye=Ee.autoUpdate,le=Ee.needsUpdate,he=Ee.type;it(),V.autoReset=D,Ee.enabled=$,Ee.autoUpdate=ye,Ee.needsUpdate=le,Ee.type=he}function ze(D){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ct(D){let $=D.target;$.removeEventListener("dispose",ct),Tt($)}function Tt(D){jt(D),ge.remove(D)}function jt(D){let $=ge.get(D).programs;$!==void 0&&($.forEach(function(ye){ce.releaseProgram(ye)}),D.isShaderMaterial&&ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ye,le,he,Ve){$===null&&($=_e);let Je=he.isMesh&&he.matrixWorld.determinantAffine()<0,Ge=ho(D,$,ye,le,he);ne.setMaterial(le,Je);let Ye=ye.index,Qe=1;if(le.wireframe===!0){if(Ye=q.getWireframeAttribute(ye),Ye===void 0)return;Qe=2}let ot=ye.drawRange,ft=ye.attributes.position,Ke=ot.start*Qe,pt=(ot.start+ot.count)*Qe;Ve!==null&&(Ke=Math.max(Ke,Ve.start*Qe),pt=Math.min(pt,(Ve.start+Ve.count)*Qe)),Ye!==null?(Ke=Math.max(Ke,0),pt=Math.min(pt,Ye.count)):ft!=null&&(Ke=Math.max(Ke,0),pt=Math.min(pt,ft.count));let Ft=pt-Ke;if(Ft<0||Ft===1/0)return;Ue.setup(he,le,Ge,ye,Ye);let At,bt=oe;if(Ye!==null&&(At=T.get(Ye),bt=Ce,bt.setIndex(At)),he.isMesh)le.wireframe===!0?(ne.setLineWidth(le.wireframeLinewidth*Be()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(he.isLine){let tn=le.linewidth;tn===void 0&&(tn=1),ne.setLineWidth(tn*Be()),he.isLineSegments?bt.setMode(F.LINES):he.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else he.isPoints?bt.setMode(F.POINTS):he.isSprite&&bt.setMode(F.TRIANGLES);if(he.isBatchedMesh)if(be.get("WEBGL_multi_draw"))bt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let tn=he._multiDrawStarts,je=he._multiDrawCounts,pn=he._multiDrawCount,_t=Ye?T.get(Ye).bytesPerElement:1,Gi=ge.get(le).currentProgram.getUniforms();for(let nn=0;nn<pn;nn++)Gi.setValue(F,"_gl_DrawID",nn),bt.render(tn[nn]/_t,je[nn])}else if(he.isInstancedMesh)bt.renderInstances(Ke,Ft,he.count);else if(ye.isInstancedBufferGeometry){let tn=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,je=Math.min(ye.instanceCount,tn);bt.renderInstances(Ke,Ft,je)}else bt.render(Ke,Ft)};function Xt(D,$,ye,le){N!==null&&D.isNodeMaterial&&N.setObject(le,D),H===!0&&fe.setState(D,ye,!1),D.transparent===!0&&D.side===Hn&&D.forceSinglePass===!1?(D.side=Ht,D.needsUpdate=!0,en(D,$,le),D.side=Oi,D.needsUpdate=!0,en(D,$,le),D.side=Hn):en(D,$,le)}this.compile=function(D,$,ye=null){ye===null&&(ye=D),N!==null&&N.renderStart(D,$,ye),M=ae.get(ye),M.init($),x.push(M),ye.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),D!==ye&&D.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ie=this.localClippingEnabled,H=fe.init(this.clippingPlanes,ie),H===!0&&fe.setGlobalState(this.clippingPlanes,$),N!==null&&Ee.render(M.state.shadowsArray,ye,$);let le=new Set;return D.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Ve=he.material;if(Ve)if(Array.isArray(Ve))for(let Je=0;Je<Ve.length;Je++){let Ge=Ve[Je];Xt(Ge,ye,$,he),le.add(Ge)}else Xt(Ve,ye,$,he),le.add(Ve)}),M=x.pop(),N!==null&&N.renderEnd(),le},this.compileAsync=function(D,$,ye=null){let le=this.compile(D,$,ye);return new Promise(he=>{function Ve(){if(le.forEach(function(Je){let Ye=ge.get(Je).currentProgram;(Ye===void 0||Ye.isReady())&&le.delete(Je)}),le.size===0){he(D);return}setTimeout(Ve,10)}be.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let fn=null;function Rt(D){fn&&fn(D)}function Ut(){Ct.stop()}function bn(){Ct.start()}let Ct=new cd;Ct.setAnimationLoop(Rt),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(D){fn=D,Ne.setAnimationLoop(D),D===null?Ct.stop():Ct.start()},Ne.addEventListener("sessionstart",Ut),Ne.addEventListener("sessionend",bn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(D,$);let ye=Ne.enabled===!0&&Ne.isPresenting===!0,le=L!==null&&(K===null||ye)&&L.begin(A,K);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera($),$=Ne.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,$,K),M=ae.get(D,x.length),M.init($),M.state.textureUnits=j.getTextureUnits(),x.push(M),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?R.setFromArrayCamera($):Y.setFromProjectionMatrix(pe,On,$.reversedDepth),ie=this.localClippingEnabled,H=fe.init(this.clippingPlanes,ie),C=Se.get(D,y.length),C.init(),y.push(C),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let Je=A.xr.getDepthSensingMesh();Je!==null&&Un(Je,$,-1/0,A.sortObjects)}Un(D,$,0,A.sortObjects),C.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&C.sort(xe,ke),me=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,me&&k.addToRenderList(C,D),this.info.autoReset===!0&&this.info.reset(),H===!0&&fe.beginShadows();let he=M.state.shadowsArray;if(Ee.render(he,D,$),H===!0&&fe.endShadows(),(le&&L.hasRenderPass())===!1){let Je=C.opaque,Ge=C.transmissive;if(M.setupLights(),$.isArrayCamera){let Ye=$.cameras;if(Ge.length>0)for(let Qe=0,ot=Ye.length;Qe<ot;Qe++){let ft=Ye[Qe];Qt(Je,Ge,D,ft)}me&&k.render(D);for(let Qe=0,ot=Ye.length;Qe<ot;Qe++){let ft=Ye[Qe];Si(C,D,ft,ft.viewport)}}else Ge.length>0&&Qt(Je,Ge,D,$),me&&k.render(D),Si(C,D,$)}K!==null&&O===0&&(j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K)),le&&L.end(A),D.isScene===!0&&D.onAfterRender(A,D,$),Ue.resetDefaultState(),W=-1,Q=null,x.pop(),x.length>0?(M=x[x.length-1],j.setTextureUnits(M.state.textureUnits),H===!0&&fe.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,N!==null&&N.renderEnd()};function Un(D,$,ye,le){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ye=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){let Je=$.isArrayCamera?R:Y;if(!D.frustumCulled||D.intersectsFrustum(Je)){le&&te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(pe);let Ge=ve.update(D),Ye=D.material;Ye.visible&&C.push(D,Ge,Ye,ye,te.z,null,$)}}else if(D.isMesh||D.isLine||D.isPoints){let Je=$.isArrayCamera?R:Y;if(!D.frustumCulled||D.intersectsFrustum(Je)){let Ge=ve.update(D),Ye=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),te.copy(D.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),te.copy(Ge.boundingSphere.center)),te.applyMatrix4(D.matrixWorld).applyMatrix4(pe)),Array.isArray(Ye)){let Qe=Ge.groups;for(let ot=0,ft=Qe.length;ot<ft;ot++){let Ke=Qe[ot],pt=Ye[Ke.materialIndex];pt&&pt.visible&&C.push(D,Ge,pt,ye,te.z,Ke,$)}}else Ye.visible&&C.push(D,Ge,Ye,ye,te.z,null,$)}}}let Ve=D.children;for(let Je=0,Ge=Ve.length;Je<Ge;Je++)Un(Ve[Je],$,ye,le)}function Si(D,$,ye,le){let{opaque:he,transmissive:Ve,transparent:Je}=D;M.setupLightsView(ye),H===!0&&fe.setGlobalState(A.clippingPlanes,ye),le&&ne.viewport(ee.copy(le)),he.length>0&&Fn(he,$,ye),Ve.length>0&&Fn(Ve,$,ye),Je.length>0&&Fn(Je,$,ye),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Qt(D,$,ye,le){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[le.id]===void 0){let Ke=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[le.id]=new Pn(1,1,{generateMipmaps:!0,type:Ke?Jn:yn,minFilter:yi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ve=M.state.transmissionRenderTarget[le.id],Je=le.viewport||ee;Ve.setSize(Je.z*A.transmissionResolutionScale,Je.w*A.transmissionResolutionScale);let Ge=A.getRenderTarget(),Ye=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(Ve),A.getClearColor(J),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),me&&k.render(ye);let ot=A.toneMapping;A.toneMapping=si;let ft=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),M.setupLightsView(le),H===!0&&fe.setGlobalState(A.clippingPlanes,le),Fn(D,ye,le),j.updateMultisampleRenderTarget(Ve),j.updateRenderTargetMipmap(Ve),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let pt=0,Ft=$.length;pt<Ft;pt++){let At=$[pt],{object:bt,geometry:tn,material:je,group:pn}=At;if(je.side===Hn&&bt.layers.test(le.layers)){let _t=je.side;je.side=Ht,je.needsUpdate=!0,wn(bt,ye,le,tn,je,pn),je.side=_t,je.needsUpdate=!0,Ke=!0}}Ke===!0&&(j.updateMultisampleRenderTarget(Ve),j.updateRenderTargetMipmap(Ve))}A.setRenderTarget(Ge,Ye,Qe),A.setClearColor(J,ue),ft!==void 0&&(le.viewport=ft),A.toneMapping=ot}function Fn(D,$,ye){let le=$.isScene===!0?$.overrideMaterial:null;for(let he=0,Ve=D.length;he<Ve;he++){let Je=D[he],{object:Ge,geometry:Ye,group:Qe}=Je,ot=Je.material;ot.allowOverride===!0&&le!==null&&(ot=le),Ge.layers.test(ye.layers)&&wn(Ge,$,ye,Ye,ot,Qe)}}function wn(D,$,ye,le,he,Ve){N!==null&&he.isNodeMaterial&&N.setObject(D,he),D.onBeforeRender(A,$,ye,le,he,Ve),D.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),he.onBeforeRender(A,$,ye,le,D,Ve),he.transparent===!0&&he.side===Hn&&he.forceSinglePass===!1?(he.side=Ht,he.needsUpdate=!0,A.renderBufferDirect(ye,$,le,he,D,Ve),he.side=Oi,he.needsUpdate=!0,A.renderBufferDirect(ye,$,le,he,D,Ve),he.side=Hn):A.renderBufferDirect(ye,$,le,he,D,Ve),D.onAfterRender(A,$,ye,le,he,Ve)}function Tn(D){let $=0;for(let ye of D)ye.texture!==null&&$++;return $}function en(D,$,ye){$.isScene!==!0&&($=_e);let le=ge.get(D),he=M.state.lights,Ve=M.state.shadowsArray,Je=he.state.version,Ge=ce.getParameters(D,he.state,Ve,$,ye,M.state.lightProbeGridArray),Ye=ce.getProgramCacheKey(Ge),Qe=le.programs;le.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?$.environment:null,le.fog=$.fog;let ot=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;le.envMap=P.get(D.envMap||le.environment,ot),le.envMapRotation=le.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Qe===void 0&&(D.addEventListener("dispose",ct),Qe=new Map,le.programs=Qe,le.programVariants=new Map);let ft=Qe.get(Ye);if(ft!==void 0){if(le.currentProgram===ft&&le.lightsStateVersion===Je)return Pl(D,Ge),ft}else Ge.uniforms=ce.getUniforms(D),N!==null&&D.isNodeMaterial&&N.build(D,ye,Ge),D.onBeforeCompile(Ge,A),ft=ce.acquireProgram(Ge,Ye),Qe.set(Ye,ft),le.uniforms=Ge.uniforms;let Ke=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ke.clippingPlanes=fe.uniform),Pl(D,Ge),le.needsLights=Il(D),le.lightsStateVersion=Je,le.needsLights&&(Ke.ambientLightColor.value=he.state.ambient,Ke.lightProbe.value=he.state.probe,Ke.sunLights.value=he.state.sun,Ke.sunLightShadows.value=he.state.sunShadow,Ke.directionalLights.value=he.state.directional,Ke.directionalLightShadows.value=he.state.directionalShadow,Ke.spotLights.value=he.state.spot,Ke.spotLightShadows.value=he.state.spotShadow,Ke.rectAreaLights.value=he.state.rectArea,Ke.ltc_1.value=he.state.rectAreaLTC1,Ke.ltc_2.value=he.state.rectAreaLTC2,Ke.pointLights.value=he.state.point,Ke.pointLightShadows.value=he.state.pointShadow,Ke.hemisphereLights.value=he.state.hemi,Ke.sunShadowMatrix.value=he.state.sunShadowMatrix,Ke.sunShadowCascade.value=he.state.sunShadowCascade,Ke.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ke.spotLightMatrix.value=he.state.spotLightMatrix,Ke.spotLightMap.value=he.state.spotLightMap,Ke.pointShadowMatrix.value=he.state.pointShadowMatrix),le.numLightProbeGrids=Tn(M.state.lightProbeGridArray),le.currentProgram=ft,le.uniformsList=null,ft}function rs(D,$,ye,le,he){let Ve=ge.get(D),Je=Ve.currentProgram.id+","+le+","+he,Ge=Ve.programVariants.get(Je);return Ge===void 0?(Ge=en(D,$,ye),Ve.programVariants.set(Je,Ge)):(Ve.currentProgram=Ge,Ve.uniformsList=null,Ve.outputColorSpace=le,Ve.toneMapping=he),Ge}function co(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=Xs.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Pl(D,$){let ye=ge.get(D);ye.outputColorSpace=$.outputColorSpace,ye.batching=$.batching,ye.batchingColor=$.batchingColor,ye.instancing=$.instancing,ye.instancingColor=$.instancingColor,ye.instancingMorph=$.instancingMorph,ye.skinning=$.skinning,ye.morphTargets=$.morphTargets,ye.morphNormals=$.morphNormals,ye.morphColors=$.morphColors,ye.morphTargetsCount=$.morphTargetsCount,ye.numClippingPlanes=$.numClippingPlanes,ye.numIntersection=$.numClipIntersection,ye.vertexAlphas=$.vertexAlphas,ye.vertexTangents=$.vertexTangents,ye.toneMapping=$.toneMapping}function ho(D,$,ye,le,he){$.isScene!==!0&&($=_e),j.resetTextureUnits();let Ve=$.fog,Je=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?$.environment:null,Ge=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mt.workingColorSpace,Ye=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Qe=P.get(le.envMap||Je,Ye),ot=le.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,ft=!!ye.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ke=!!ye.morphAttributes.position,pt=!!ye.morphAttributes.normal,Ft=!!ye.morphAttributes.color,At=si;le.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(At=A.toneMapping);let bt=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,tn=bt!==void 0?bt.length:0,je=ge.get(le),pn=M.state.lights;if(H===!0&&(ie===!0||D!==Q)){let Lt=D===Q&&le.id===W;fe.setState(le,D,Lt)}let _t=!1,Gi=!1;le.version===je.__version?je.needsLights&&je.lightsStateVersion!==pn.state.version||he.isBatchedMesh&&je.batching===!1||!he.isBatchedMesh&&je.batching===!0||he.isBatchedMesh&&je.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&je.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&je.instancing===!1||!he.isInstancedMesh&&je.instancing===!0||he.isSkinnedMesh&&je.skinning===!1||!he.isSkinnedMesh&&je.skinning===!0||he.isInstancedMesh&&je.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&je.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&je.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&je.instancingMorph===!1&&he.morphTexture!==null||je.envMap!==Qe||le.fog===!0&&je.fog!==Ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==ft||je.morphTargets!==Ke||je.morphNormals!==pt||je.morphColors!==Ft||je.morphTargetsCount!==tn||je.numLightProbeGrids!==Tn(M.state.lightProbeGridArray)?_t=!0:(je.outputColorSpace!==Ge||je.toneMapping!==At)&&(Gi=!0):(_t=!0,je.__version=le.version);let nn=je.currentProgram;(_t===!0||Gi===!0)&&(nn=Gi===!0?rs(le,$,he,Ge,At):en(le,$,he),N&&le.isNodeMaterial&&N.onUpdateProgram(le,nn,je));let po=!1,Ei=!1,Vi=!1,xt=nn.getUniforms(),Jt=je.uniforms;if(ne.useProgram(nn.program)&&(po=!0,Ei=!0,Vi=!0),le.id!==W&&(W=le.id,Ei=!0),po||Q!==D){ne.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",D.projectionMatrix),xt.setValue(F,"viewMatrix",D.matrixWorldInverse);let Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(F,Z.setFromMatrixPosition(D.matrixWorld)),Oe.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&xt.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),Q!==D&&(Q=D,Ei=!0,Vi=!0)}if(je.needsLights&&(pn.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",pn.state.sunShadowMap,j),pn.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",pn.state.directionalShadowMap,j),pn.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",pn.state.spotShadowMap,j),pn.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",pn.state.pointShadowMap,j)),he.isSkinnedMesh){xt.setOptional(F,he,"bindMatrix"),xt.setOptional(F,he,"bindMatrixInverse");let Lt=he.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),xt.setValue(F,"boneTexture",Lt.boneTexture,j))}he.isBatchedMesh&&(xt.setOptional(F,he,"batchingTexture"),xt.setValue(F,"batchingTexture",he._matricesTexture,j),xt.setOptional(F,he,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",he._indirectTexture,j),xt.setOptional(F,he,"batchingColorTexture"),he._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",he._colorsTexture,j));let Vn=ye.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&de.update(he,ye,nn),(Ei||je.receiveShadow!==he.receiveShadow)&&(je.receiveShadow=he.receiveShadow,xt.setValue(F,"receiveShadow",he.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&$.environment!==null&&(Jt.envMapIntensity.value=$.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=ay()),Ei){if(xt.setValue(F,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&uo(Jt,Vi),Ve&&le.fog===!0&&we.refreshFogUniforms(Jt,Ve),we.refreshMaterialUniforms(Jt,le,X,Re,M.state.transmissionRenderTarget[D.id]),je.needsLights&&je.numLightProbeGrids>0){let Lt=S,Yt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(Lt.textures[Yt]=ai.texture,Lt.min[Yt]=ai.boundingBox.min,Lt.max[Yt]=ai.boundingBox.max,Lt.resolution[Yt]=ai.resolution,Yt++);for(let ai in Lt)Lt[ai].length=Yt;Jt.probesSH.value=Lt.textures,Jt.probesMin.value=Lt.min,Jt.probesMax.value=Lt.max,Jt.probesResolution.value=Lt.resolution}Xs.upload(F,co(je),Jt,j)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Xs.upload(F,co(je),Jt,j),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&xt.setValue(F,"center",he.center),xt.setValue(F,"modelViewMatrix",he.modelViewMatrix),xt.setValue(F,"normalMatrix",he.normalMatrix),xt.setValue(F,"modelMatrix",he.matrixWorld),le.uniformsGroups!==void 0){let Lt=le.uniformsGroups;for(let Yt=0,ai=Lt.length;Yt<ai;Yt++){let uh=Lt[Yt];Ze.update(uh,nn),Ze.bind(uh,nn)}}return nn}function uo(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.sunLights.needsUpdate=$,D.sunLightShadows.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Il(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(D,$,ye){let le=ge.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),ge.get(D.texture).__webglTexture=$,ge.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ye,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let ye=ge.get(D);ye.__webglFramebuffer=$,ye.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,ye=0){K=D,G=$,O=ye;let le=null,he=!1,Ve=!1;if(D){let Ge=ge.get(D);if(Ge.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(F.FRAMEBUFFER,Ge.__webglFramebuffer),ee.copy(D.viewport),Me.copy(D.scissor),se=D.scissorTest,ne.viewport(ee),ne.scissor(Me),ne.setScissorTest(se),W=-1;return}else if(Ge.__webglFramebuffer===void 0)j.setupRenderTarget(D);else if(Ge.__hasExternalTextures)j.rebindTextures(D,ge.get(D.texture).__webglTexture,ge.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ot=D.depthTexture;if(Ge.__boundDepthTexture!==ot){if(ot!==null&&ge.has(ot)&&(D.width!==ot.image.width||D.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(D)}}let Ye=D.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ve=!0);let Qe=ge.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?le=Qe[$][ye]:le=Qe[$],he=!0):D.samples>0&&j.useMultisampledRTT(D)===!1?le=ge.get(D).__webglMultisampledFramebuffer:Array.isArray(Qe)?le=Qe[ye]:le=Qe,ee.copy(D.viewport),Me.copy(D.scissor),se=D.scissorTest}else ee.copy(Ie).multiplyScalar(X).floor(),Me.copy(Fe).multiplyScalar(X).floor(),se=z;if(ye!==0&&(le=w),ne.bindFramebuffer(F.FRAMEBUFFER,le)&&ne.drawBuffers(D,le),ne.viewport(ee),ne.scissor(Me),ne.setScissorTest(se),he){let Ge=ge.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,ye)}else if(Ve){let Ge=$;for(let Ye=0;Ye<D.textures.length;Ye++){let Qe=ge.get(D.textures[Ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ye,Qe.__webglTexture,ye,Ge)}}else if(D!==null&&ye!==0){let Ge=ge.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,ye)}W=-1};function fo(D){let $=ge.get(D);return($.__readFormat!==D.format||$.__readType!==D.type)&&($.__readFormat=D.format,$.__readType=D.type,$.__formatReadable=Oe.textureFormatReadable(D.format),$.__typeReadable=Oe.textureTypeReadable(D.type)),$}this.readRenderTargetPixels=function(D,$,ye,le,he,Ve,Je,Ge=0){if(!(D&&D.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){ne.bindFramebuffer(F.FRAMEBUFFER,Ye);try{let Qe=D.textures[Ge],ot=Qe.format,ft=Qe.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge);let Ke=fo(Qe);if(Ke.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-le&&ye>=0&&ye<=D.height-he&&F.readPixels($,ye,le,he,Pe.convert(ot),Pe.convert(ft),Ve)}finally{let Qe=K!==null?ge.get(K).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(D,$,ye,le,he,Ve,Je,Ge=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ge.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if($>=0&&$<=D.width-le&&ye>=0&&ye<=D.height-he){ne.bindFramebuffer(F.FRAMEBUFFER,Ye);let Qe=D.textures[Ge],ot=Qe.format,ft=Qe.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge);let Ke=fo(Qe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.bufferData(F.PIXEL_PACK_BUFFER,Ve.byteLength,F.STREAM_READ),F.readPixels($,ye,le,he,Pe.convert(ot),Pe.convert(ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ft=K!==null?ge.get(K).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Ft);let At=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Du(F,At,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pt),F.deleteSync(At),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ye=0){let le=Math.pow(2,-ye),he=Math.floor(D.image.width*le),Ve=Math.floor(D.image.height*le),Je=$!==null?$.x:0,Ge=$!==null?$.y:0;j.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,ye,0,0,Je,Ge,he,Ve),ne.unbindTexture()},this.copyTextureToTexture=function(D,$,ye=null,le=null,he=0,Ve=0){let Je,Ge,Ye,Qe,ot,ft,Ke,pt,Ft,At=D.isCompressedTexture?D.mipmaps[Ve]:D.image;if(ye!==null)Je=ye.max.x-ye.min.x,Ge=ye.max.y-ye.min.y,Ye=ye.isBox3?ye.max.z-ye.min.z:1,Qe=ye.min.x,ot=ye.min.y,ft=ye.isBox3?ye.min.z:0;else{let xt=Math.pow(2,-he);Je=Math.floor(At.width*xt),Ge=Math.floor(At.height*xt),D.isDataArrayTexture?Ye=At.depth:D.isData3DTexture?Ye=Math.floor(At.depth*xt):Ye=1,Qe=0,ot=0,ft=0}le!==null?(Ke=le.x,pt=le.y,Ft=le.z):(Ke=0,pt=0,Ft=0);let bt=Pe.convert($.format),tn=Pe.convert($.type),je;$.isData3DTexture?(j.setTexture3D($,0),je=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(j.setTexture2DArray($,0),je=F.TEXTURE_2D_ARRAY):(j.setTexture2D($,0),je=F.TEXTURE_2D),ne.activeTexture(F.TEXTURE0),ne.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),ne.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),ne.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let pn=ne.getParameter(F.UNPACK_ROW_LENGTH),_t=ne.getParameter(F.UNPACK_IMAGE_HEIGHT),Gi=ne.getParameter(F.UNPACK_SKIP_PIXELS),nn=ne.getParameter(F.UNPACK_SKIP_ROWS),po=ne.getParameter(F.UNPACK_SKIP_IMAGES);ne.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,Qe),ne.pixelStorei(F.UNPACK_SKIP_ROWS,ot),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,ft);let Ei=D.isDataArrayTexture||D.isData3DTexture,Vi=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let xt=ge.get(D),Jt=ge.get($),Vn=ge.get(xt.__renderTarget),Lt=ge.get(Jt.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Yt=0;Yt<Ye;Yt++)Ei&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.get(D).__webglTexture,he,ft+Yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.get($).__webglTexture,Ve,Ft+Yt)),F.blitFramebuffer(Qe,ot,Qe+Je,ot+Ge,Ke,pt,Ke+Je,pt+Ge,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(he!==0||D.isRenderTargetTexture||ge.has(D)){let xt=ge.get(D),Jt=ge.get($);ne.bindFramebuffer(F.READ_FRAMEBUFFER,_),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Vn=0;Vn<Ye;Vn++)Ei?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,he,ft+Vn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,he),Vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,Ve,Ft+Vn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,Ve),he!==0?F.blitFramebuffer(Qe,ot,Qe+Je,ot+Ge,Ke,pt,Ke+Je,pt+Ge,F.COLOR_BUFFER_BIT,F.NEAREST):Vi?F.copyTexSubImage3D(je,Ve,Ke,pt,Ft+Vn,Qe,ot,Je,Ge):F.copyTexSubImage2D(je,Ve,Ke,pt,Qe,ot,Je,Ge);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vi?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(je,Ve,Ke,pt,Ft,Je,Ge,Ye,bt,tn,At.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(je,Ve,Ke,pt,Ft,Je,Ge,Ye,bt,At.data):F.texSubImage3D(je,Ve,Ke,pt,Ft,Je,Ge,Ye,bt,tn,At):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ve,Ke,pt,Je,Ge,bt,tn,At.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ve,Ke,pt,At.width,At.height,bt,At.data):F.texSubImage2D(F.TEXTURE_2D,Ve,Ke,pt,Je,Ge,bt,tn,At);ne.pixelStorei(F.UNPACK_ROW_LENGTH,pn),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,Gi),ne.pixelStorei(F.UNPACK_SKIP_ROWS,nn),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,po),Ve===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&F.generateMipmap(je),ne.unbindTexture()},this.initRenderTarget=function(D){ge.get(D).__webglFramebuffer===void 0&&j.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?j.setTextureCube(D,0):D.isData3DTexture?j.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?j.setTexture2DArray(D,0):j.setTexture2D(D,0),ne.unbindTexture()},this.resetState=function(){G=0,O=0,K=null,ne.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var vd={type:"change"},rh={type:"start"},Sd={type:"end"},bl=new Pi,Md=new Cn,ly=Math.cos(70*zt.DEG2RAD),Vt=new U,_n=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sh=1e-6,wl=class extends qr{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ot,this._lastTargetPosition=new U,this._quat=new Ot().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ks,this._sphericalDelta=new ks,this._scale=1,this._panOffset=new U,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new U,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hy.bind(this),this._onPointerDown=cy.bind(this),this._onPointerUp=uy.bind(this),this._onContextMenu=yy.bind(this),this._onMouseWheel=py.bind(this),this._onKeyDown=my.bind(this),this._onTouchStart=gy.bind(this),this._onTouchMove=xy.bind(this),this._onMouseDown=dy.bind(this),this._onMouseMove=fy.bind(this),this._interceptControlDown=_y.bind(this),this._interceptControlUp=vy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vd),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<ly?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sh||this._lastTargetPosition.distanceToSquared(this.target)>sh?(this.dispatchEvent(vd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function uy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sd),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=vt.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(rh)}function fy(i){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function py(i){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(i.preventDefault(),this.dispatchEvent(rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sd))}function my(i){this.enabled!==!1&&this._handleKeyDown(i)}function gy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(i),this.state=vt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(i),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=vt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(rh)}function xy(i){switch(this._trackPointer(i),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=vt.NONE}}function yy(i){this.enabled!==!1&&i.preventDefault()}function _y(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zs=class i extends Ae{constructor(){let e=i.SkyShader,t=new hn({name:e.name,uniforms:yl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ht,depthWrite:!1});super(new We(1,1,1),t),this.isSky=!0}};Zs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function $s(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let u=0;u<f.count;++u)d.push(f.getX(u)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ed(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let E=0;E<o[h].length;++E)f.push(o[h][E][p]);let u=Ed(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new gt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let p=0,f=h.count;p<f;p++)for(let u=0;u<t;u++){let E=h.getComponent(p,u);a.setComponent(p+d,u,E)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Tl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Mn(i,{colorSpace:e=jn,repeatX:t=1,repeatY:n=1,anisotropy:s=8}={}){let r=new wt(i);return r.wrapS=an,r.wrapT=an,r.repeat.set(t,n),r.colorSpace=e,r.anisotropy=s,r.needsUpdate=!0,r}function bd(i){let e=new Le(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]}function wd({lanesPerDirection:i=3,weathering:e=.35}={}){let s=Tl(41091),r=vn(1024,1024),o=vn(1024,1024),a=vn(1024,1024),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#2b2e33",l.fillRect(0,0,1024,1024),c.fillStyle="rgb(208,208,208)",c.fillRect(0,0,1024,1024),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,1024,1024);let d=l.getImageData(0,0,1024,1024),p=c.getImageData(0,0,1024,1024),f=h.getImageData(0,0,1024,1024),u=d.data,E=p.data,g=f.data;for(let A=0;A<1024*1024;A++){let I=(s()-.5)*26,N=s()>.965?24:s()<.035?-18:0,w=A*4,_=42+I+N;u[w]=Math.max(18,Math.min(95,_+1)),u[w+1]=Math.max(18,Math.min(96,_+2)),u[w+2]=Math.max(20,Math.min(102,_+5)),u[w+3]=255;let B=Math.max(135,Math.min(248,212-N*.8+I*.6));E[w]=E[w+1]=E[w+2]=B,E[w+3]=255;let G=Math.max(70,Math.min(200,128+I*1.4+N*1.5));g[w]=g[w+1]=g[w+2]=G,g[w+3]=255}l.putImageData(d,0,0),c.putImageData(p,0,0),h.putImageData(f,0,0);let m=.075,v=.032,b=.5-m-v;function S(A,I){for(let N of[-.26,.26]){let w=(A+N*I)*1024,_=I*.24*1024,B=l.createLinearGradient(w-_,0,w+_,0);B.addColorStop(0,"rgba(14,15,18,0)"),B.addColorStop(.5,`rgba(12,13,16,${.26+e*.18})`),B.addColorStop(1,"rgba(14,15,18,0)"),l.fillStyle=B,l.fillRect(w-_,0,_*2,1024);let G=c.createLinearGradient(w-_,0,w+_,0);G.addColorStop(0,"rgba(140,140,140,0)"),G.addColorStop(.5,`rgba(120,120,120,${.32+e*.14})`),G.addColorStop(1,"rgba(140,140,140,0)"),c.fillStyle=G,c.fillRect(w-_,0,_*2,1024)}}let C=b/i;for(let A=0;A<2;A++){let I=A===0?m:.5+v;for(let N=0;N<i;N++)S(I+(N+.5)*C,C)}let M=Math.round(6+e*18);l.strokeStyle="rgba(15,16,18,0.62)",c.strokeStyle="rgba(110,110,110,0.55)";for(let A=0;A<M;A++){let I=(m+s()*(1-m*2))*1024,N=s()*1024;l.lineWidth=1.5+s()*1.8,l.beginPath(),l.moveTo(I,N);for(let w=0;w<14;w++)I+=(s()-.5)*32,N+=(s()-.35)*44,l.lineTo(I,N);l.stroke()}let y=Math.max(.58,.94-e*.28);l.fillStyle=`rgba(232,235,238,${y})`,l.fillRect(m*1024-4,0,7,1024),l.fillRect((1-m)*1024-3,0,7,1024),l.fillStyle=`rgba(234,179,48,${y})`,l.fillRect((.5-v-.008)*1024,0,7,1024),l.fillRect((.5+v+.001)*1024,0,7,1024),l.fillStyle=`rgba(228,232,236,${y})`;let x=4,L=1024/x;for(let A=0;A<2;A++){let I=A===0?m:.5+v;for(let N=1;N<i;N++){let w=(I+N*C)*1024-3;for(let _=0;_<x;_++)l.fillRect(w,_*L+22,6,L*.42)}}return l.fillStyle="#3e4249",l.fillRect(0,1010,1024,14),l.fillStyle="#181a1e",l.fillRect(0,1016,1024,3),c.fillStyle="rgb(95,95,95)",c.fillRect(0,1010,1024,14),h.fillStyle="rgb(185,185,185)",h.fillRect(0,1010,1024,14),h.fillStyle="rgb(45,45,45)",h.fillRect(0,1016,1024,3),{map:Mn(r,{colorSpace:lt}),roughnessMap:Mn(o),bumpMap:Mn(a)}}function Td({paintColor:i="#b83b24",weathering:e=.35}={}){let s=Tl(88317),[r,o,a]=bd(i),l=vn(512,512),c=vn(512,512),h=vn(512,512),d=l.getContext("2d"),p=c.getContext("2d"),f=h.getContext("2d");d.fillStyle=`rgb(${r},${o},${a})`,d.fillRect(0,0,512,512),p.fillStyle="rgb(112,112,112)",p.fillRect(0,0,512,512),f.fillStyle="rgb(128,128,128)",f.fillRect(0,0,512,512);for(let b=0;b<420;b++){let S=s()*512,C=s()*512,M=24+s()*90,y=24+s()*120,x=(s()-.5)*20;d.fillStyle=`rgba(${Math.max(0,Math.min(255,r+x))},${Math.max(0,Math.min(255,o+x))},${Math.max(0,Math.min(255,a+x))},0.16)`,d.fillRect(S,C,M,y);let L=Math.round(92+s()*68);p.fillStyle=`rgba(${L},${L},${L},0.22)`,p.fillRect(S,C,M,y)}let u=4,E=4,g=512/u,m=512/E;for(let b=0;b<E;b++){let S=b*m;d.fillStyle="rgba(0,0,0,0.28)",d.fillRect(0,S,512,3),d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(0,S+3,512,2),f.fillStyle="rgb(55,55,55)",f.fillRect(0,S,512,3);for(let C=10;C<512;C+=18)d.fillStyle="rgba(0,0,0,0.22)",d.beginPath(),d.arc(C,S+10,2.3,0,Math.PI*2),d.fill(),f.fillStyle="rgb(220,220,220)",f.beginPath(),f.arc(C,S+10,2.4,0,Math.PI*2),f.fill()}for(let b=0;b<u;b++){let S=b*g;d.fillStyle="rgba(0,0,0,0.24)",d.fillRect(S,0,3,512),f.fillStyle="rgb(60,60,60)",f.fillRect(S,0,3,512)}let v=Math.round(18+e*75);for(let b=0;b<v;b++){let S=s()*512,C=Math.floor(s()*E)*m+4,M=26+s()*(90+e*140),y=2+s()*7,x=d.createLinearGradient(0,C,0,C+M);x.addColorStop(0,`rgba(92,42,22,${.25+e*.4})`),x.addColorStop(.55,`rgba(74,36,20,${.12+e*.22})`),x.addColorStop(1,"rgba(74,36,20,0)"),d.fillStyle=x,d.fillRect(S,C,y,M);let L=p.createLinearGradient(0,C,0,C+M);L.addColorStop(0,`rgba(235,235,235,${.4+e*.45})`),L.addColorStop(1,"rgba(235,235,235,0)"),p.fillStyle=L,p.fillRect(S,C,y,M)}return{map:Mn(l,{colorSpace:lt,repeatX:2,repeatY:4}),roughnessMap:Mn(c,{repeatX:2,repeatY:4}),bumpMap:Mn(h,{repeatX:2,repeatY:4})}}function oh({tideStain:i=!1,weathering:e=.35}={}){let s=Tl(i?55201:33019),r=vn(512,512),o=vn(512,512),a=vn(512,512),l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d");l.fillStyle="#919496",l.fillRect(0,0,512,512),c.fillStyle="rgb(214,214,214)",c.fillRect(0,0,512,512),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,512,512);for(let d=0;d<650;d++){let p=s()*512,f=s()*512,u=10+s()*55,E=Math.round(122+(s()-.5)*44);l.fillStyle=`rgba(${E},${E},${E-2},0.16)`,l.fillRect(p,f,u,u*.7);let g=Math.round(110+s()*36);h.fillStyle=`rgba(${g},${g},${g},0.2)`,h.fillRect(p,f,u,u*.7)}for(let d=0;d<512;d+=64){l.fillStyle="rgba(40,42,45,0.22)",l.fillRect(0,d,512,2),h.fillStyle="rgb(82,82,82)",h.fillRect(0,d,512,2);for(let p=32;p<512;p+=64)l.fillStyle="rgba(32,34,36,0.34)",l.beginPath(),l.arc(p,d+32,3,0,Math.PI*2),l.fill(),h.fillStyle="rgb(60,60,60)",h.beginPath(),h.arc(p,d+32,3,0,Math.PI*2),h.fill()}for(let d=0;d<36+e*40;d++){let p=s()*512,f=s()*512*.5,u=60+s()*220,E=l.createLinearGradient(0,f,0,f+u);E.addColorStop(0,`rgba(48,50,48,${.18+e*.18})`),E.addColorStop(1,"rgba(48,50,48,0)"),l.fillStyle=E,l.fillRect(p,f,4+s()*14,u)}if(i){let d=l.createLinearGradient(0,281.6,0,512);d.addColorStop(0,"rgba(28,36,28,0)"),d.addColorStop(.45,"rgba(38,52,35,0.52)"),d.addColorStop(.75,"rgba(20,30,24,0.78)"),d.addColorStop(1,"rgba(14,19,18,0.88)"),l.fillStyle=d,l.fillRect(0,512*.55,512,512*.45);let p=c.createLinearGradient(0,512*.62,0,512);p.addColorStop(0,"rgba(214,214,214,0)"),p.addColorStop(.6,"rgba(75,75,75,0.75)"),p.addColorStop(1,"rgba(42,42,42,0.92)"),c.fillStyle=p,c.fillRect(0,512*.62,512,512*.38)}return{map:Mn(r,{colorSpace:lt,repeatX:i?2:3,repeatY:i?1:2}),roughnessMap:Mn(o,{repeatX:i?2:3,repeatY:i?1:2}),bumpMap:Mn(a,{repeatX:i?2:3,repeatY:i?1:2})}}function Ad({paintColor:i="#b83b24"}={}){let[n,s,r]=bd(i),o=vn(256,256),a=vn(256,256),l=o.getContext("2d"),c=a.getContext("2d"),h=Math.round(n*.72+54),d=Math.round(s*.72+54),p=Math.round(r*.72+56);l.fillStyle=`rgb(${h},${d},${p})`,l.fillRect(0,0,256,256),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,256,256);for(let f=-256;f<512;f+=10)l.strokeStyle="rgba(0,0,0,0.22)",l.lineWidth=2.5,l.beginPath(),l.moveTo(f,0),l.lineTo(f+256*.5,256),l.stroke(),l.strokeStyle="rgba(255,255,255,0.16)",l.lineWidth=1.6,l.beginPath(),l.moveTo(f+3,0),l.lineTo(f+3+256*.5,256),l.stroke(),c.strokeStyle="rgb(215,215,215)",c.lineWidth=4,c.beginPath(),c.moveTo(f+4,0),c.lineTo(f+4+256*.5,256),c.stroke();return{map:Mn(o,{colorSpace:lt,repeatX:60,repeatY:2}),bumpMap:Mn(a,{repeatX:60,repeatY:2})}}function ah({route:i="101",title:e="BAY CROSSING",subtitle:t="EXPRESS LANES  \xB7  STAY IN LANE"}={}){let r=vn(512,192),o=r.getContext("2d");o.fillStyle="#0e5a3a",o.fillRect(0,0,512,192),o.strokeStyle="#e8ece9",o.lineWidth=7,o.strokeRect(10,10,492,172),o.fillStyle="#f2f4f2",o.fillRect(28,30,74,62),o.fillStyle="#111614",o.font="700 13px sans-serif",o.textAlign="center",o.fillText("ROUTE",65,48),o.font="800 32px sans-serif",o.fillText(i,65,82),o.fillStyle="#f4f6f4",o.textAlign="left",o.font="700 36px sans-serif",o.fillText(e,120,70),o.font="600 17px sans-serif",o.fillStyle="#cfe5d9",o.fillText(t,120,102),o.fillStyle="#f4f6f4";for(let a of[125,256,387])o.fillRect(a-5,126,10,26),o.beginPath(),o.moveTo(a-16,148),o.lineTo(a+16,148),o.lineTo(a,170),o.closePath(),o.fill();return Mn(r,{colorSpace:lt,repeatX:1,repeatY:1})}function Rd(){let t=Tl(77301),n=vn(256,512),s=n.getContext("2d");s.fillStyle="#2b2e33",s.fillRect(0,0,256,512);let r=s.getImageData(0,0,256,512);for(let o=0;o<256*512;o++){let a=(t()-.5)*22,l=o*4;r.data[l]=Math.max(20,Math.min(82,43+a)),r.data[l+1]=Math.max(20,Math.min(84,45+a)),r.data[l+2]=Math.max(24,Math.min(90,49+a)),r.data[l+3]=255}return s.putImageData(r,0,0),s.fillStyle="rgba(245, 185, 50, 0.9)",s.fillRect(14,0,8,512),s.fillStyle="rgba(232, 236, 240, 0.9)",s.fillRect(234,0,8,512),s.strokeStyle="rgba(238, 242, 246, 0.52)",s.lineWidth=10,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(256*.3,512*.62),s.lineTo(256*.5,512*.42),s.lineTo(256*.7,512*.62),s.stroke(),Mn(n,{colorSpace:lt,repeatX:1,repeatY:4})}function lh({direction:i="up",title:e="UPPER DECK",subtitle:t="TRANSFER RAMP  \u2197"}={}){let r=vn(512,160),o=r.getContext("2d");return o.fillStyle=i==="up"?"#0d5c3e":"#124270",o.fillRect(0,0,512,160),o.strokeStyle="#f1f5f9",o.lineWidth=7,o.strokeRect(10,10,492,140),o.fillStyle=i==="up"?"#34d399":"#38bdf8",o.beginPath(),i==="up"?(o.moveTo(64,38),o.lineTo(100,114),o.lineTo(28,114)):(o.moveTo(64,118),o.lineTo(100,42),o.lineTo(28,42)),o.closePath(),o.fill(),o.fillStyle="#f8fafc",o.textAlign="left",o.font="800 38px sans-serif",o.fillText(e,124,76),o.fillStyle="#dbeafe",o.font="600 21px sans-serif",o.fillText(t,124,118),Mn(r,{colorSpace:lt,repeatX:1,repeatY:1})}var ch={mainSpan:448,sideSpan:176,approachLength:144,bayLength:16,deckWidth:38,walkwayWidth:2.5,deckClearance:52,deckCamber:6.5,towerHeight:174,trussDepth:9.8,doubleDeck:!0,cableRadius:.56,paintColor:"#b83c24",weathering:.35,lanesPerDirection:3};function My(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Wt(i){let e=i.filter(Boolean).map(My);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function He(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new We(i,e,t);if(o||a||l){let h=new st().makeRotationFromEuler(new In(o,a,l));c.applyMatrix4(h)}return(n||s||r)&&c.translate(n,s,r),c}function Sn(i,e,t,n){let s=new U().subVectors(e,i),r=s.length();if(r<1e-4)return null;let o=new We(t,n,r),a=new U().addVectors(i,e).multiplyScalar(.5),l=new Ot().setFromUnitVectors(new U(0,0,1),s.clone().normalize()),c=new st().compose(a,l,new U(1,1,1));return o.applyMatrix4(c),o}function Cd(i=1.15,e=.72,t=.24){let n=new Bs,s=e/2,r=t/2;return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,.14),n.lineTo(r+.08,.36),n.lineTo(r,i),n.lineTo(-r,i),n.lineTo(-r-.08,.36),n.lineTo(-s,.14),n.closePath(),n}function Sy(i,e,t,n){let s=.075*i,r=.032*i,a=(i*.5-s-r)/e,l=r+(n+.5)*a;return t*l}function Ld(i,e){let t=.075*i,n=.032*i,r=(i*.5-t-n)/e,o=Math.max(.95,n+.12),a=n+r+.35;return{innerEdge:o,outerEdge:a,width:a-o,center:(o+a)*.5}}function Ey(i,e,t,n={}){let{openCenterSlots:s=!1,openMedianTop:r=!1,openMedianBottom:o=!1,openTopPlusX:a=!1,openBottomPlusX:l=!1,openTopMinusX:c=!1,openBottomMinusX:h=!1}=n,d=i.bayLength,p=i.deckWidth,f=p/2,u=i.walkwayWidth,E=f+.42,g=.78,m=Ld(p,i.lanesPerDirection),v=[];if(s&&i.doubleDeck){let O=f-.3-m.outerEdge,K=m.outerEdge+O*.5;v.push(He(O,g,d,-K,-g/2,0)),v.push(He(O,g,d,K,-g/2,0)),v.push(He(m.innerEdge*2,g,d,0,-g/2,0))}else{let O=new We(p-.6,g,d);O.translate(0,-g/2,0),v.push(O)}if(a&&v.push(He(4.8,g,d,f+1.85,-g/2,0)),c&&v.push(He(4.8,g,d,-(f+1.85),-g/2,0)),i.doubleDeck){let O=new We(p-.6,g,d);O.translate(0,t-g/2,0),v.push(O),l&&v.push(He(4.8,g,d,f+1.85,t-g/2,0)),h&&v.push(He(4.8,g,d,-(f+1.85),t-g/2,0))}let b=Wt(v),S=[],C=Cd(1.18,.78,.24),M=Cd(1.05,.65,.26);if(!r){let O=new Di(C,{depth:d,bevelEnabled:!1});O.translate(0,0,-d/2),S.push(O)}if(s&&i.doubleDeck)for(let O of[-1,1])S.push(He(.42,.88,d,O*(m.outerEdge+.21),.44,0)),S.push(He(.32,.78,d,O*(m.innerEdge-.16),.39,0));for(let O of[-1,1])if(!(O===1&&a||O===-1&&c)){let W=new Di(M,{depth:d,bevelEnabled:!1});W.translate(O*(f-.38),0,-d/2),S.push(W),S.push(He(u,.34,d,O*(f+u/2),.12,0))}if(i.doubleDeck){if(!o){let O=new Di(C,{depth:d,bevelEnabled:!1});O.translate(0,t,-d/2),S.push(O)}for(let O of[-1,1])if(!(O===1&&l||O===-1&&h)){let W=new Di(M,{depth:d,bevelEnabled:!1});W.translate(O*(f-.38),t,-d/2),S.push(W),S.push(He(.7,.28,d,O*(f+.05),t+.14,0))}}let y=Wt(S),x=[],L=-.62,A=-e;for(let O of[-1,1]){let K=O*E,W=O===1&&l||O===-1&&h,Q=O===1&&a||O===-1&&c;x.push(He(.98,.88,d,K,L,0)),x.push(He(.98,.88,d,K,A,0));let ee=W?[-d/2+.38,d/2-.38]:[-d/2+.28,0,d/2-.28];for(let Me of ee){let se=W?.96:.7;x.push(He(se,e-.6,.82,K,(L+A)/2,Me)),x.push(He(1.18,1.45,1.6,K,L-.35,Me)),x.push(He(1.18,1.45,1.6,K,A+.35,Me))}if(W){x.push(He(1.12,1.35,d,K,L-.6,0));for(let Me of[-1,1]){let se=new U(K,L-2.6,Me*(d/2-.5)),J=new U(K,L-.9,Me*(d/2-2.6));x.push(Sn(se,J,.85,.72))}}else{let Me=new U(K,A+.35,-d/2+.3),se=new U(K,L-.35,0),J=new U(K,A+.35,d/2-.3);x.push(Sn(Me,se,.58,.54)),x.push(Sn(se,J,.58,.54));let ue=i.doubleDeck?.3:.36,Te=new U(K,L-.35,-d/2+.3),Re=new U(K,A+.35,0),X=new U(K,L-.35,d/2-.3);x.push(Sn(Te,Re,ue,ue)),x.push(Sn(Re,X,ue,ue))}for(let Me of[-6,-2,2,6]){let se=new U(K,L-1.5,Me),J=new U(O*(f+u-.15),-.05,Me);x.push(Sn(se,J,.26,.28))}if(!Q){let Me=O*(f+u-.14);x.push(He(.16,.12,d,Me,1.42,0)),x.push(He(.12,.1,d,Me,.42,0));for(let se=-d/2+.8;se<=d/2-.4;se+=1.6){let J=Math.abs(se%4)<.9;x.push(He(J?.18:.08,1.25,J?.18:.08,Me,.84,se))}}i.doubleDeck&&!W&&(x.push(He(.14,.26,d,O*(f+.16),t+1.1,0)),x.push(He(.14,.14,d,O*(f+.16),t+1.85,0)))}if(s&&i.doubleDeck){let O=E-m.outerEdge,K=m.outerEdge+O*.5;for(let W of[-6,-2,2,6])x.push(He(O,.95,.44,-K,L-.5,W)),x.push(He(O,.95,.44,K,L-.5,W));for(let W of[-1,1])x.push(He(.55,1.05,d,W*(m.outerEdge+.24),L-.48,0)),x.push(He(.45,1.05,d,W*(m.innerEdge-.18),L-.48,0)),x.push(He(.14,.14,d,W*(m.outerEdge+.22),1.18,0));x.push(He(m.innerEdge*1.9,1.05,d,0,L-.5,0))}else for(let O of[-6,-2,2,6])x.push(He(E*2,.95,.44,0,L-.5,O));let I=i.doubleDeck?t-g-.35:A;for(let O of i.doubleDeck?[-6,-2,2,6]:[-d/2+.3,0,d/2-.3])x.push(He(E*2,.72,.52,0,I,O));let N=i.doubleDeck?I-.35:A;x.push(Sn(new U(-E,N,-d/2+.4),new U(E,N,d/2-.4),.38,.32)),x.push(Sn(new U(E,N,-d/2+.4),new U(-E,N,d/2-.4),.38,.32));for(let O of[-f*.72,-f*.42,0,f*.42,f*.72])s&&i.doubleDeck&&Math.abs(O)>m.innerEdge&&Math.abs(O)<m.outerEdge||x.push(He(.32,.68,d,O,L-.42,0)),i.doubleDeck&&x.push(He(.32,.62,d,O,I,0));let w=Wt(x),_=[];if(s||_.push(He(p-.5,.06,.42,0,.02,d/2-.21)),i.doubleDeck){_.push(He(p-.5,.06,.42,0,t+.02,d/2-.21));for(let O of[-f*.78,f*.78])_.push(He(.55,.32,d,O,L-1.12,0))}else _.push(He(2.1,.14,d,0,A+.38,0));for(let O of[-1,1])_.push(He(.75,.75,1.1,O*(f+1.05),L+.35,0));let B=Wt(_),G=null;if(i.doubleDeck){let O=[],K=s?f*.68:f*.52;for(let W of[-K,K])for(let Q of[-4,4])O.push(He(2.4,.18,.42,W,L-1.06,Q));G=Wt(O)}return{asphaltGeo:b,concreteGeo:y,steelGeo:w,darkGeo:B,lowerLightGeo:G}}function Pd(i,e,t,n){let s=new at;s.position.set(0,0,i);let r=e.deckWidth/2+1.15,o=14,a=e.towerHeight,l=e.deckClearance,c=[];c.push(He(r*2+16,22,18,0,-4,0)),c.push(He(r*2+12,12,14,0,8,0));for(let L of[-1,1]){let A=new Et(7.2,8.6,24,6);A.translate(L*(r+7.2),-2,0),c.push(A),c.push(He(10.8,4.5,12.2,L*r,o+1.8,0))}let h=new Ae(Wt(c),n.tideConcrete);h.castShadow=!0,h.receiveShadow=!0,s.add(h);let d=[];d.push(He(r*2+17.6,2.8,19.2,0,1.9,0));for(let L of[-1,1]){let A=new Et(8.2,8.2,2.8,6);A.translate(L*(r+7.2),1.9,0),d.push(A)}let p=new Ae(Wt(d),n.fenderDark);p.receiveShadow=!0,s.add(p);let f=[],u=o+3.6,E=a-u,g=[{t0:0,t1:.28,wx:7.4,wz:9.8},{t0:.28,t1:.56,wx:6.4,wz:8.2},{t0:.56,t1:.82,wx:5.5,wz:6.7},{t0:.82,t1:1,wx:4.7,wz:5.4}];for(let L of[-1,1]){let A=L*r;f.push(He(9.2,1.4,11.2,A,u+.7,0));for(let I of g){let N=u+I.t0*E,w=u+I.t1*E,_=w-N,B=(N+w)/2;f.push(He(I.wx,_,I.wz,A,B,0)),f.push(He(I.wx+1.05,_-.6,I.wz*.58,A,B,0)),f.push(He(I.wx*.6,_-.6,I.wz+1.15,A,B,0)),f.push(He(I.wx+1.5,.95,I.wz+1.5,A,w-.35,0))}}let m=l+26,v=a-8,b=4;for(let L=0;L<b;L++){let A=L/(b-1),I=m+A*(v-m),N=6.2-A*1.1,w=4.6-A*.9,_=r*2-4.4;f.push(He(_,N,w,0,I,0)),f.push(He(_,1.1,w+.9,0,I+N*.45,0)),f.push(He(_,1.1,w+.9,0,I-N*.45,0));for(let B=-_*.38;B<=_*.38;B+=_*.19)f.push(He(.75,N-.5,w+.65,B,I,0));for(let B of[-1,1]){let G=new U(B*(r-2.6),I-N*.5-5.2,0),O=new U(B*(r-8.2),I-N*.3,0);f.push(Sn(G,O,w*.72,2.1))}}let S=l-t-2.2;if(f.push(He(r*2-4.5,4.2,5.2,0,S,0)),S-u>10){let L=(u+S)*.5;f.push(He(r*2-4.8,2.8,4,0,L,0));for(let[A,I]of[[u+2,L],[L,S-1.5]])f.push(Sn(new U(-r+3.2,A,0),new U(r-3.2,I,0),1.4,1.6)),f.push(Sn(new U(r-3.2,A,0),new U(-r+3.2,I,0),1.4,1.6))}let C=new Ae(Wt(f),n.steel);C.castShadow=!0,C.receiveShadow=!0,s.add(C);let M=[],y=[];for(let L of[-1,1]){let A=L*r;M.push(He(3.6,2.8,6.2,A,a+.6,0));let I=new Et(1.7,1.9,6.4,12,1,!1,0,Math.PI);I.rotateZ(Math.PI/2),I.rotateY(Math.PI/2),I.translate(A,a+1.8,0),M.push(I),M.push(He(.22,7.5,.22,A,a+5.6,0));let N=new Ae(new $t(.68,12,10),n.beaconRed);N.position.set(A,a+9.4,0),s.add(N),y.push(N)}let x=new Ae(Wt(M),n.darkSteel);return x.castShadow=!0,s.add(x),{group:s,z:i,beacons:y}}function Id(i,e,t,n,s,r){let o=new at;o.position.set(0,0,i);let a=s.deckWidth/2+1.15,l=[],c=t+14,h=t-n-1.6;l.push(He(s.deckWidth+16,h+14,34,0,(h-14)/2,e*14));for(let u of[-1,1])l.push(He(9.5,c+14,32,u*(a+3.4),(c-14)/2,e*14)),l.push(He(11.2,c*.72,18,u*(a+3.6),(c*.72-14)/2,e*18));l.push(He(s.deckWidth+16,4.6,8.5,0,t+11.5,e*4));let d=new Ae(Wt(l),r.concrete);d.castShadow=!0,d.receiveShadow=!0,o.add(d);let p=[];for(let u of[-1,1])p.push(He(3.2,4.2,2.2,u*a,t+2.5,-e*2.5));let f=new Ae(Wt(p),r.darkSteel);return o.add(f),o}function Dd(i,e,t,n,s,r){let o=new at,a=e>i?1:-1,l=Math.abs(e-i),c=36,h=[];for(let d=32;d<=l-12;d+=c){let p=i+a*d,f=t(p)-n-1.2,u=f+16;for(let E of[-1,1]){let g=new Et(2.1,2.8,u,10);g.translate(E*(s.deckWidth*.34),f-u/2,p),h.push(g)}h.push(He(s.deckWidth+1.5,3.2,4.4,0,f-1.4,p)),h.push(He(s.deckWidth*.68+2,2.4,3.2,0,f*.45,p))}if(h.length){let d=new Ae(Wt(h),r.concrete);d.castShadow=!0,d.receiveShadow=!0,o.add(d)}return o}function by(i,e,t,n){let s=new at,r=t.deckWidth/2,o=ah({route:"101",title:t.doubleDeck?"SPLIT DECK":"BAY CROSSING",subtitle:t.doubleDeck?"CENTER & SIDE RAMPS  \xB7  CROSSOVER AHEAD":"MAIN SPAN  \xB7  6 EXPRESS LANES"}),a=ah({route:"01",title:"BAY CROSSING",subtitle:"CENTER TUNNEL RAMPS  \xB7  WATCH ONCOMING"}),l=new qe({map:o,roughness:.42,metalness:.12}),c=new qe({map:a,roughness:.42,metalness:.12});return i.forEach((h,d)=>{let p=new at,f=e(h);p.position.set(0,f,h);let u=[],E=9.4;for(let m of[-1,1])u.push(He(.55,E,.55,m*(r+.1),E/2,0)),u.push(He(.55,E,.55,m*(r+.1),E/2,1.3));u.push(He(t.deckWidth+.8,.38,.38,0,E-.2,0)),u.push(He(t.deckWidth+.8,.38,.38,0,E-.2,1.3)),u.push(He(t.deckWidth+.8,.38,.38,0,E-1.6,0)),u.push(He(t.deckWidth+.8,.38,.38,0,E-1.6,1.3));let g=new Ae(Wt(u),n.galvanized);g.castShadow=!0,p.add(g);for(let m of[-1,1]){let v=new Ae(new We(11.8,4.1,.2),d%2===0?l:c);v.position.set(m*(r*.54),E-1.1,.65),m<0&&(v.rotation.y=Math.PI),p.add(v)}s.add(p)}),s}function Nd(i={}){let e={...ch,...i},t=Math.max(12,Math.round(e.mainSpan/e.bayLength)|0),n=t%2===0?t:t+1,s=Math.max(6,Math.round(e.sideSpan/e.bayLength)|0),r=Math.max(4,Math.round(e.approachLength/e.bayLength)|0);e.mainSpan=n*e.bayLength,e.sideSpan=s*e.bayLength,e.approachLength=r*e.bayLength;let o=e.doubleDeck?Math.max(e.trussDepth,9.8):e.trussDepth,a=-(o-.88),l=e.mainSpan/2,c=l+e.sideSpan,h=c+e.approachLength,d=e.deckWidth/2+1.15,p=Ld(e.deckWidth,e.lanesPerDirection);function f(j,P="top"){let T=Math.min(1,Math.abs(j)/h),q=e.deckCamber*(1-T*T*1.45),ve=e.deckClearance+q;return P==="bottom"&&e.doubleDeck?ve+a:ve}function u(j){return(f(j+.25)-f(j-.25))/(2*.25)}let E=e.towerHeight+1.2,g=f(0)+3.4,m=f(c)+2.6;function v(j){let P=Math.abs(j);if(P<=l){let ce=P/l;return g+(E-g)*(ce*ce)}let T=Math.min(1,(P-l)/e.sideSpan),q=E*(1-T)+m*T,ve=11.5*Math.sin(T*Math.PI);return q-ve}let b=wd({lanesPerDirection:e.lanesPerDirection,weathering:e.weathering}),S=Td({paintColor:e.paintColor,weathering:e.weathering}),C=oh({tideStain:!1,weathering:e.weathering}),M=oh({tideStain:!0,weathering:e.weathering}),y=Ad({paintColor:e.paintColor}),x={asphalt:new qe({map:b.map,roughnessMap:b.roughnessMap,bumpMap:b.bumpMap,bumpScale:.12,roughness:.92,metalness:.05}),steel:new qe({map:S.map,roughnessMap:S.roughnessMap,bumpMap:S.bumpMap,bumpScale:.09,roughness:.56,metalness:.42}),concrete:new qe({map:C.map,roughnessMap:C.roughnessMap,bumpMap:C.bumpMap,bumpScale:.14,roughness:.9,metalness:.04}),tideConcrete:new qe({map:M.map,roughnessMap:M.roughnessMap,bumpMap:M.bumpMap,bumpScale:.16,roughness:.86,metalness:.06}),cable:new qe({map:y.map,bumpMap:y.bumpMap,bumpScale:.12,roughness:.44,metalness:.62}),suspenderSteel:new qe({color:"#b7bec7",roughness:.34,metalness:.82}),darkSteel:new qe({color:"#2b2f36",roughness:.52,metalness:.72}),galvanized:new qe({color:"#8e969e",roughness:.45,metalness:.7}),fenderDark:new qe({color:"#1e2022",roughness:.88,metalness:.08}),lampGlow:new qe({color:"#fff5dc",emissive:new Le("#ffb85c"),emissiveIntensity:1.6,roughness:.2}),tunnelLight:new qe({color:"#fff4d8",emissive:new Le("#ffcf86"),emissiveIntensity:2.8,roughness:.25}),beaconRed:new qe({color:"#ff3b30",emissive:new Le("#ff2a1f"),emissiveIntensity:4,roughness:.2}),navGreen:new qe({color:"#34d399",emissive:new Le("#10b981"),emissiveIntensity:3.5,roughness:.2}),rampAsphalt:new qe({map:Rd(),roughness:.88,metalness:.06}),rampUpGlow:new qe({color:"#6ee7b7",emissive:new Le("#10b981"),emissiveIntensity:3.6,roughness:.2}),rampDownGlow:new qe({color:"#7dd3fc",emissive:new Le("#0ea5e9"),emissiveIntensity:3.6,roughness:.2}),crossoverGlow:new qe({color:"#fde68a",emissive:new Le("#f59e0b"),emissiveIntensity:3.2,roughness:.2}),rampSignUp:new qe({map:lh({direction:"up",title:"UPPER DECK",subtitle:"CLIMB RAMP  \u25B2"}),roughness:.4,metalness:.1}),rampSignDown:new qe({map:lh({direction:"down",title:"LOWER DECK",subtitle:"UNDERGROUND RAMP  \u25BC"}),roughness:.4,metalness:.1})},L=new at;L.name="Level1_ProceduralSuspensionBridge";let A=n+s*2+r*2,I=-h+e.bayLength/2,N=j=>I+j*e.bayLength,w=Array.from({length:A},()=>({openCenterSlots:!1,openMedianTop:!1,openMedianBottom:!1,openTopPlusX:!1,openBottomPlusX:!1,openTopMinusX:!1,openBottomMinusX:!1})),_=[],B=[],G=[];if(e.doubleDeck){let j=r+1,P=r+s+2,T=r+s+Math.floor(n/2),q=r+s+n+1,ve=P+1,ce=ve+4,we=Math.max(ce+5,T+2),Se=Math.min(r+s+n-3,we+4);ce<we-2&&_.push({id:"center-st1",startBay:ve,endBay:ce,plusX:{fromDeck:"top",toDeck:"bottom",label:"Center Underground Ramp \u25BC"},minusX:{fromDeck:"bottom",toDeck:"top",label:"Oncoming Climb Ramp \u25B2"}}),Se-we>=4&&_.push({id:"center-st2",startBay:we,endBay:Se,plusX:{fromDeck:"bottom",toDeck:"top",label:"Center Climb Ramp \u25B2"},minusX:{fromDeck:"top",toDeck:"bottom",label:"Oncoming Underground Ramp \u25BC"}});for(let Ee of _){for(let oe=Ee.startBay;oe<=Ee.endBay;oe++)w[oe].openCenterSlots=!0;let k=[Ee.startBay-2,Ee.startBay-1],de=[Ee.endBay+1,Ee.endBay+2];for(let oe of[k,de]){let Ce=oe.filter(Pe=>Pe>=2&&Pe<A-2&&!w[Pe].openCenterSlots);if(Ce.length){for(let Pe of Ce)w[Pe].openMedianTop=!0,w[Pe].openMedianBottom=!0;G.push({zStart:N(Ce[0])-e.bayLength/2,zEnd:N(Ce[Ce.length-1])+e.bayLength/2})}}}T-1>=0&&!w[T].openCenterSlots&&!w[T-1].openCenterSlots&&(w[T-1].openMedianTop=!0,w[T-1].openMedianBottom=!0,w[T].openMedianTop=!0,w[T].openMedianBottom=!0,G.push({zStart:N(T-1)-e.bayLength/2,zEnd:N(T)+e.bayLength/2}));let ae=4,fe=[{id:"side-south-r",sideSign:1,entryBay:j,exitBay:j+ae+1,fromDeck:"top",toDeck:"bottom",label:"South Outer Lower Ramp \u25BC"},{id:"side-south-l",sideSign:-1,entryBay:j,exitBay:j+ae+1,fromDeck:"bottom",toDeck:"top",label:"South Oncoming Upper Ramp \u25B2"},{id:"side-north-r",sideSign:1,entryBay:q,exitBay:q+ae+1,fromDeck:"bottom",toDeck:"top",label:"North Outer Upper Ramp \u25B2"},{id:"side-north-l",sideSign:-1,entryBay:q,exitBay:q+ae+1,fromDeck:"top",toDeck:"bottom",label:"North Oncoming Lower Ramp \u25BC"}];for(let Ee of fe)if(Ee.entryBay>=1&&Ee.exitBay<A-1){let k=N(Ee.entryBay),de=N(Ee.exitBay);k<-l&&de>-l||k<l&&de>l||(B.push(Ee),Ee.sideSign===1?(w[Ee.entryBay][Ee.fromDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0,w[Ee.exitBay][Ee.toDeck==="top"?"openTopPlusX":"openBottomPlusX"]=!0):(w[Ee.entryBay][Ee.fromDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0,w[Ee.exitBay][Ee.toDeck==="top"?"openTopMinusX":"openBottomMinusX"]=!0))}}let O=new Map;function K(j){let P=[j.openCenterSlots?1:0,j.openMedianTop?1:0,j.openMedianBottom?1:0,j.openTopPlusX?1:0,j.openBottomPlusX?1:0,j.openTopMinusX?1:0,j.openBottomMinusX?1:0].join("");return O.has(P)||O.set(P,Ey(e,o,a,j)),O.get(P)}let W=new at;W.name="ModularDeckBays";let Q=[];for(let j=0;j<A;j++){let P=N(j),T=f(P),q=u(P),ve=Math.abs(P)<=l?"main":Math.abs(P)<=c?"side":"approach",ce=w[j],we=K(ce),Se=new at;Se.position.set(0,T,P),Se.rotation.x=-Math.atan(q);let ae=new Ae(we.asphaltGeo,x.asphalt);ae.receiveShadow=!0,Se.add(ae);let fe=new Ae(we.concreteGeo,x.concrete);fe.castShadow=!0,fe.receiveShadow=!0,Se.add(fe);let Ee=new Ae(we.steelGeo,x.steel);Ee.castShadow=!0,Ee.receiveShadow=!0,Se.add(Ee);let k=new Ae(we.darkGeo,x.darkSteel);if(Se.add(k),we.lowerLightGeo){let de=new Ae(we.lowerLightGeo,x.tunnelLight);Se.add(de)}if(ce.openMedianTop)for(let de of[-5.5,0,5.5]){let oe=new Ae(new We(.42,.08,1.8),x.crossoverGlow);if(oe.position.set(0,.04,de),Se.add(oe),e.doubleDeck&&ce.openMedianBottom){let Ce=new Ae(new We(.42,.08,1.8),x.crossoverGlow);Ce.position.set(0,a+.04,de),Se.add(Ce)}}W.add(Se),Q.push({index:j,zone:ve,flags:ce,z:P,baseY:T,basePitch:-Math.atan(q),group:Se})}L.add(W);let ee=[],Me=null;if(e.doubleDeck){Me=new at,Me.name="AllInterDeckTransferRamps";let j=e.deckWidth/2;for(let q of _){let ve=N(q.startBay)-e.bayLength/2,ce=N(q.endBay)+e.bayLength/2,we=ve+6,Se=ce-6,ae=Se-we;for(let fe of[1,-1]){let Ee=fe===1?q.plusX:q.minusX,k=Ee.toDeck==="top",de=fe*p.center,oe=p.width-.36,Ce=Xt=>{let fn=Math.max(0,Math.min(1,(Xt-we)/ae)),Rt=fn*fn*(3-2*fn);return f(Xt,Ee.fromDeck)*(1-Rt)+f(Xt,Ee.toDeck)*Rt},Pe=Xt=>(Ce(Xt+.25)-Ce(Xt-.25))/(2*.25),Ue=new at,Ze=[],it=[],Ne=18,$e=(ce-ve)/Ne;for(let Xt=0;Xt<Ne;Xt++){let fn=ve+Xt*$e,Rt=fn+$e,Ut=(fn+Rt)*.5,bn=Ce(fn),Ct=Ce(Rt),Un=(bn+Ct)*.5,Si=Ct-bn,Qt=Math.hypot($e,Si)+.08,Fn=-Math.atan2(Si,$e),wn=new Ae(new We(oe,.52,Qt),x.rampAsphalt);if(wn.position.set(de,Un-.26,Ut),wn.rotation.x=Fn,wn.receiveShadow=!0,Ue.add(wn),Ze.push(He(oe+.25,.72,Qt,de,Un-.85,Ut,Fn,0,0)),Xt%3===1){let Tn=f(Ut,"bottom"),en=Math.max(.4,Un-.85-Tn);en>.5&&(Ze.push(He(.28,en,.45,de-oe*.46,Tn+en/2,Ut)),Ze.push(He(.28,en,.45,de+oe*.46,Tn+en/2,Ut)))}Xt%2===0&&(it.push(He(.14,.14,1.2,de-oe*.45,Un+.16,Ut,Fn,0,0)),it.push(He(.14,.14,1.2,de+oe*.45,Un+.16,Ut,Fn,0,0)))}let tt=ve-2,ze=f(tt,Ee.fromDeck),ct=Ee.fromDeck==="top"?6.2:5.5;Ze.push(He(.32,ct,.32,de-oe*.48,ze+ct/2,tt)),Ze.push(He(.32,ct,.32,de+oe*.48,ze+ct/2,tt)),Ze.push(He(oe+.4,.34,.34,de,ze+ct,tt));let Tt=new Ae(new We(oe*.92,1.45,.18),k?x.rampSignUp:x.rampSignDown);Tt.position.set(de,ze+ct-.65,tt-.18),Tt.rotation.y=Math.PI,Ue.add(Tt);let jt=new Ae(Wt(Ze),x.steel);jt.castShadow=!0,jt.receiveShadow=!0,Ue.add(jt),Ue.add(new Ae(Wt(it),k?x.rampUpGlow:x.rampDownGlow)),Me.add(Ue),ee.push({id:`${q.id}-${fe>0?"r":"l"}`,kind:"center",label:Ee.label,fromDeck:Ee.fromDeck,toDeck:Ee.toDeck,sideSign:fe,zEntryStart:ve-6,zSlopeStart:we,zSlopeEnd:Se,zExitEnd:ce+6,centerX:de,width:oe,minX:Math.min(fe*p.innerEdge,fe*p.outerEdge)+.35,maxX:Math.max(fe*p.innerEdge,fe*p.outerEdge)-.35,getY:Ce,getSlope:Pe})}}let P=5.2,T=P/2;for(let q of B){let ve=q.sideSign,ce=ve*(j+4.55),we=N(q.entryBay)-e.bayLength/2,Se=N(q.entryBay)+e.bayLength/2,ae=N(q.exitBay)-e.bayLength/2,fe=N(q.exitBay)+e.bayLength/2,Ee=ae-Se,k=q.toDeck==="top",de=Rt=>{let Ut=Math.max(0,Math.min(1,(Rt-Se)/Ee)),bn=Ut*Ut*(3-2*Ut);return f(Rt,q.fromDeck)*(1-bn)+f(Rt,q.toDeck)*bn},oe=Rt=>(de(Rt+.25)-de(Rt-.25))/(2*.25),Ce=new at,Pe=[],Ue=[],Ze=[],it=22,Ne=(fe-we)/it;for(let Rt=0;Rt<it;Rt++){let Ut=we+Rt*Ne,bn=Ut+Ne,Ct=(Ut+bn)*.5,Un=de(Ut),Si=de(bn),Qt=(Un+Si)*.5,Fn=Si-Un,wn=Math.hypot(Ne,Fn)+.08,Tn=-Math.atan2(Fn,Ne),en=new Ae(new We(P-.5,.55,wn),x.rampAsphalt);en.position.set(ce,Qt-.28,Ct),en.rotation.x=Tn,en.receiveShadow=!0,Ce.add(en),Pe.push(He(P+.35,.85,wn,ce,Qt-.92,Ct,Tn,0,0));let rs=ce+ve*(T-.15),co=ce-ve*(T-.15);if(Ue.push(He(.45,1.05,wn,rs,Qt+.5,Ct,Tn,0,0)),Pe.push(He(.14,.14,wn,rs,Qt+1.38,Ct,Tn,0,0)),Ct<Se+1.2||Ct>ae-1.2||Ue.push(He(.42,.95,wn,co,Qt+.45,Ct,Tn,0,0)),Rt%2===0&&Ze.push(He(.16,.26,.72,rs-ve*.28,Qt+.88,Ct,Tn,0,0)),Rt%2===1){let ho=ve*(j+.45),uo=f(Ct,"top")-o,Il=f(Ct,"top")-.65;Pe.push(Sn(new U(ho,Qt-1.05,Ct),new U(rs-ve*.15,Qt-1.05,Ct),.46,.52));let fo=Qt-1.05>uo+2.4?uo+.2:Il-.2;Pe.push(Sn(new U(ho,fo,Ct),new U(ce+ve*(T*.55),Qt-1.15,Ct),.42,.44))}}let $e=we+3,tt=f($e,q.fromDeck),ze=k?5.6:6.4;Pe.push(He(.4,ze,.4,ve*(j+1.5),tt+ze/2,$e)),Pe.push(He(.4,ze,.4,ce+ve*T,tt+ze/2,$e)),Pe.push(He(P+1.8,.42,.42,ce-ve*.2,tt+ze,$e));let ct=new Ae(new We(5.2,1.55,.18),k?x.rampSignUp:x.rampSignDown);ct.position.set(ce-ve*.25,tt+ze-.65,$e-.22),ct.rotation.y=Math.PI,Ce.add(ct);for(let Rt=0;Rt<4;Rt++){let Ut=we+2+Rt*3.5,bn=f(Ut,q.fromDeck);Ze.push(He(.28,.12,1.2,ve*(j+1.25+Rt*.65),bn+.08,Ut))}let Tt=new Ae(Wt(Pe),x.steel);Tt.castShadow=!0,Tt.receiveShadow=!0,Ce.add(Tt);let jt=new Ae(Wt(Ue),x.concrete);jt.castShadow=!0,jt.receiveShadow=!0,Ce.add(jt),Ce.add(new Ae(Wt(Ze),k?x.rampUpGlow:x.rampDownGlow)),Me.add(Ce);let Xt=ce-ve*(T-.65),fn=ce+ve*(T-.85);ee.push({id:q.id,kind:"side",label:q.label,fromDeck:q.fromDeck,toDeck:q.toDeck,sideSign:ve,entryBay:q.entryBay,exitBay:q.exitBay,zEntryStart:we,zSlopeStart:Se,zSlopeEnd:ae,zExitEnd:fe,centerX:ce,width:P,minX:Math.min(Xt,fn),maxX:Math.max(Xt,fn),getY:de,getSlope:oe})}L.add(Me)}let se={...x,steel:x.steel.clone(),concrete:x.concrete.clone(),tideConcrete:x.tideConcrete.clone(),darkSteel:x.darkSteel.clone(),fenderDark:x.fenderDark.clone(),beaconRed:x.beaconRed},J=[Pd(-l,e,o,se),Pd(l,e,o,se)];J.forEach(j=>L.add(j.group));let ue=[];for(let j of[-1,1]){let P=[];for(let we=0;we<=140;we++){let Se=-c+we/140*(c*2);P.push(new U(j*d,v(Se),Se))}let q=new zn(P),ve=new ii(q,160,e.cableRadius,14,!1),ce=new Ae(ve,x.cable);ce.castShadow=!0,L.add(ce),ue.push({side:j,curve:q,mesh:ce})}let Te=Q.filter(j=>j.zone!=="approach"&&Math.abs(Math.abs(j.z)-l)>=8),Re=new Et(.085,.085,1,8),X=new Et(e.cableRadius+.16,e.cableRadius+.16,1.05,12);X.rotateX(Math.PI/2);let xe=[];for(let j of Te)for(let P of[-1,1]){let T=j.flags;P===1&&(T.openTopPlusX||T.openBottomPlusX)||P===-1&&(T.openTopMinusX||T.openBottomMinusX)||xe.push({bay:j,s:P})}let ke=new ln(Re,x.suspenderSteel,xe.length*2),Ie=new ln(X,x.darkSteel,xe.length);ke.castShadow=!0;let Fe=new It,z=[],Y=[],R=0,H=0;for(let{bay:j,s:P}of xe){let T=j.z,q=v(T),ve=j.baseY-.35,ce=Math.max(1,q-ve),we=v(T+.5)-v(T-.5),Se=P*d;Fe.position.set(Se,q,T),Fe.rotation.set(-Math.atan(we),0,0),Fe.scale.set(1,1,1),Fe.updateMatrix(),Ie.setMatrixAt(H,Fe.matrix),Y.push({bayIndex:j.index,instanceId:H,side:P,z:T}),H++;for(let ae of[-.18,.18])Fe.position.set(Se,ve+ce/2,T+ae),Fe.rotation.set(0,0,0),Fe.scale.set(1,ce,1),Fe.updateMatrix(),ke.setMatrixAt(R,Fe.matrix),z.push({bayIndex:j.index,instanceId:R,side:P,x:Se,z:T+ae,topY:q,bottomY:ve}),R++}ke.instanceMatrix.needsUpdate=!0,Ie.instanceMatrix.needsUpdate=!0,L.add(ke),L.add(Ie);let ie=[Id(-c,-1,f(-c),o,e,se),Id(c,1,f(c),o,e,se)];ie.forEach(j=>L.add(j));let pe=[Dd(-c,-h,f,o,e,se),Dd(c,h,f,o,e,se)];pe.forEach(j=>L.add(j));let Z=Q.filter((j,P)=>P%2===0&&!j.flags.openMedianTop),te=[];te.push(He(.24,9.5,.24,0,4.75,0));for(let j of[-1,1])te.push(Sn(new U(0,8.6,0),new U(j*2.8,9.6,0),.14,.14)),te.push(He(.95,.22,.42,j*3.1,9.6,0));let _e=new ln(Wt(te),x.galvanized,Z.length),me=new ln(new We(.75,.14,.34),x.lampGlow,Z.length*2),Be=0;Z.forEach((j,P)=>{Fe.position.set(0,j.baseY+1,j.z),Fe.rotation.set(0,0,0),Fe.scale.set(1,1,1),Fe.updateMatrix(),_e.setMatrixAt(P,Fe.matrix);for(let T of[-1,1])Fe.position.set(T*3.1,j.baseY+10.46,j.z),Fe.updateMatrix(),me.setMatrixAt(Be++,Fe.matrix)}),_e.instanceMatrix.needsUpdate=!0,me.instanceMatrix.needsUpdate=!0,L.add(_e),L.add(me);let F=by([-c-32,-l*.82,l*.82,c+32],f,e,x);L.add(F);let re=f(0)-o-1;for(let j of[-1,1]){let P=new Ae(new $t(.62,10,8),x.navGreen);P.position.set(j*(e.deckWidth/2+.8),re,0),L.add(P)}let be=0;L.traverse(j=>{if(j.isMesh&&j.geometry){let P=j.geometry,T=P.index?P.index.count/3:(P.attributes.position?.count||0)/3;be+=T*(j.isInstancedMesh?j.count:1)}});function Oe(){L.traverse(j=>{j.geometry&&j.geometry.dispose()}),Object.values(x).forEach(j=>{j.map&&j.map.dispose(),j.roughnessMap&&j.roughnessMap.dispose(),j.bumpMap&&j.bumpMap.dispose(),j.dispose()}),[se.steel,se.concrete,se.tideConcrete,se.darkSteel,se.fenderDark].forEach(j=>j.dispose())}function ne(j){j&&(Object.values(x).forEach(P=>j.attachToMaterial(P)),F.traverse(P=>{P.isMesh&&P.material&&P.material!==x.galvanized&&j.attachToMaterial(P.material)}))}let V=f(l,"top")-o-.35,ge=f(0,"top")-o-.35;return{root:L,params:e,effectiveTrussD:o,lowerDeckOffsetY:a,centerSlot:p,deckBays:Q,deckRamps:ee,medianOpenZones:G,towers:J,mainCables:ue,suspenders:z,ropeInst:ke,bandInst:Ie,bandMeta:Y,poleInst:_e,bulbInst:me,lampBays:Z,gantries:F,rampRoot:Me,anchorages:ie,viaducts:pe,mats:x,getDeckY:f,getDeckSlope:u,getMainCableY:v,getLaneX:(j,P)=>Sy(e.deckWidth,e.lanesPerDirection,j,P),attachWindSway:ne,suspHalfLen:c,deckUndersideTowerY:V,deckUndersideMidY:ge,totalLength:h*2,totalHalfLen:h,stats:{totalLengthMeters:Math.round(h*2),mainSpanMeters:e.mainSpan,towerHeightMeters:e.towerHeight,bayCount:Q.length,centerRampCount:ee.filter(j=>j.kind==="center").length,sideRampCount:ee.filter(j=>j.kind==="side").length,rampCount:ee.length,crossoverCount:G.length,suspenderCount:z.length,decks:e.doubleDeck?2:1,triangles:Math.round(be)},dispose:Oe}}function wy(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ty(){let i=document.createElement("canvas");i.width=256,i.height=64;let e=i.getContext("2d");e.fillStyle="#f2f4f7",e.fillRect(0,0,256,64),e.fillStyle="#f97316";for(let n=-64;n<320;n+=48)e.beginPath(),e.moveTo(n,0),e.lineTo(n+24,0),e.lineTo(n+8,64),e.lineTo(n-16,64),e.closePath(),e.fill();let t=new wt(i);return t.wrapS=an,t.wrapT=an,t.colorSpace=lt,t}function Ud(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#121316",t.fillRect(0,0,256,128),t.strokeStyle="#f59e0b",t.lineWidth=4,t.strokeRect(4,4,248,120),t.fillStyle="#fbbf24";let n=i>=0?1:-1,s=[66,128,190];for(let o of s)for(let a=-34;a<=34;a+=11){let l=o-Math.abs(a)*.65*n;t.beginPath(),t.arc(l,64+a,4.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(l+12*n,64+a,4.2,0,Math.PI*2),t.fill()}let r=new wt(e);return r.colorSpace=lt,r}function Fd(i){let e=new at,t=new Ae(new We(.42,.06,.42),i.rubber);t.position.y=.03,e.add(t);let n=new Ae(new xi(.16,.78,10),i.orange);n.position.y=.44,e.add(n);let s=new Ae(new Et(.088,.115,.14,10),i.reflective);return s.position.y=.52,e.add(s),e}function Ay(i){let e=new at,t=new Ae(new We(2.2,.55,6.2),i.darkMetal);t.position.set(0,.62,0),e.add(t);let n=new Ae(new We(2.15,1.55,2.2),i.workYellow);n.position.set(0,1.62,1.75),n.castShadow=!0,e.add(n);let s=new Ae(new We(2.02,.68,1.85),i.glass);s.position.set(0,1.88,1.85),e.add(s);let r=new Ae(new We(2.26,.72,3.6),i.workYellow);r.position.set(0,1.24,-1.15),r.castShadow=!0,e.add(r);let o=new Et(.16,.16,3.1,8);o.rotateX(Math.PI/2);for(let c of[-.55,0,.55]){let h=new Ae(o,i.steelPlate);h.position.set(c,1.68,-1.15),e.add(h)}let a=new Et(.46,.46,.32,12);a.rotateZ(Math.PI/2);for(let c of[-1.06,1.06])for(let h of[-1.9,1.85]){let d=new Ae(a,i.rubber);d.position.set(c,.46,h),e.add(d)}let l=new Ae(new We(1.15,.22,.28),i.amberGlow);return l.position.set(0,2.52,1.65),e.add(l),e}function Ry(i,e,t){let n=new at,s=i*.48,r=new Et(s,s,e,14,1,!0,-Math.PI/2,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let o=new Ae(r,t.domeCanopy);o.position.set(0,1.45,0),o.castShadow=!0,n.add(o);let a=new Ki(s+.04,.075,8,16,Math.PI);for(let c=-e/2;c<=e/2+.01;c+=e/4){let h=new Ae(a,t.orange);h.position.set(0,1.45,c),n.add(h)}for(let c of[-s,s])for(let h of[-e/2,0,e/2]){let d=new Ae(new We(.14,1.5,.14),t.darkMetal);d.position.set(c,.75,h),n.add(d)}let l=new Ae(new We(i*.78,.08,e*.84),t.steelPlate);return l.position.set(0,.04,0),n.add(l),n}function Bd(i,{count:e=4,seed:t=2026}={}){let n=wy(t),s=new at;s.name="ProceduralRoadworkZones";let r=Ty(),o=Ud(1),a=Ud(-1),l={orange:new qe({color:"#f97316",roughness:.42,metalness:.05}),reflective:new qe({color:"#f8fafc",emissive:"#e2e8f0",emissiveIntensity:.45,roughness:.25}),rubber:new qe({color:"#1a1c20",roughness:.9}),barrier:new qe({map:r,roughness:.58,metalness:.04}),workYellow:new qe({color:"#eab308",roughness:.42,metalness:.25}),darkMetal:new qe({color:"#2b2f38",roughness:.5,metalness:.72}),steelPlate:new qe({color:"#525864",roughness:.55,metalness:.78}),glass:new qe({color:"#1b2430",roughness:.14,metalness:.75}),amberGlow:new qe({color:"#fde68a",emissive:new Le("#f59e0b"),emissiveIntensity:4.5,roughness:.2}),floodGlow:new qe({color:"#ffffff",emissive:new Le("#fff5d6"),emissiveIntensity:4.2,roughness:.2}),arrowRight:new qe({map:o,emissiveMap:o,emissive:new Le("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),arrowLeft:new qe({map:a,emissiveMap:a,emissive:new Le("#f59e0b"),emissiveIntensity:2.2,roughness:.3}),domeCanopy:new qe({color:"#e5e7eb",roughness:.65,metalness:.05,side:Hn})},c=[],h=i.params,d=i.totalHalfLen-95,p=(h.deckWidth*.5-.107*h.deckWidth)/h.lanesPerDirection,f=h.doubleDeck?["top","bottom"]:["top"],u=0;for(;c.length<e&&u<e*20;){u++;let v=f[c.length%f.length],b=n()<.5?1:-1,S=b,C=n()<.65?h.lanesPerDirection-1:0,M=C===0?1:C-1,y=(n()*2-1)*d,x=36+Math.floor(n()*3)*10;if(c.some(R=>R.deck===v&&R.sideSign===b&&Math.abs(R.zCenter-y)<135)||i.deckRamps?.length&&i.deckRamps.some(H=>{if(H.sideSign!==b)return!1;if(H.kind==="center"&&C===0)return y>H.zEntryStart-45&&y<H.zExitEnd+45;if(H.kind==="side"&&C===h.lanesPerDirection-1){let ie=H.fromDeck===v&&Math.abs(y-H.zEntryStart)<58,pe=H.toDeck===v&&Math.abs(y-H.zExitEnd)<58;return ie||pe}return!1}))continue;let A=i.getLaneX(b,C),I=i.getLaneX(b,M),N=I>A?1:-1,w=y-S*(x/2+28),_=y-S*(x/2),B=y+S*(x/2),G=new at,O=i.getDeckY(y,v),K=i.getDeckSlope(y);G.position.set(0,0,0);let W=(R,H,ie,pe=0)=>{let Z=i.getDeckY(ie,v),te=i.getDeckSlope(ie);R.position.set(H,Z,ie),R.rotation.order="YXZ",R.rotation.y=pe,R.rotation.x=-Math.atan(te)*(Math.cos(pe)>=0?1:-1),G.add(R)},Q=9,ee=A-N*(p*.45),Me=A+N*(p*.48);for(let R=0;R<Q;R++){let H=R/(Q-1),ie=ee*(1-H)+Me*H,pe=w+S*(H*28);W(Fd(l),ie,pe,0)}let se=Math.floor(x/5.5);for(let R=0;R<=se;R++){let H=_+S*(R*(x/se));if(R%2===0){let ie=new Ae(new We(.45,.92,3.6),l.barrier);ie.castShadow=!0;let pe=new at;ie.position.y=.46,pe.add(ie),W(pe,Me,H,0)}else W(Fd(l),Me,H,0)}let J=new at,ue=new Ae(new We(2.1,.42,2.4),l.darkMetal);ue.position.y=.6,J.add(ue);let Te=new Ae(new We(.18,2.2,.18),l.darkMetal);Te.position.y=1.65,J.add(Te);let Re=S*N>0?l.arrowLeft:l.arrowRight,X=new Ae(new We(2.8,1.45,.18),Re);X.position.y=2.85,J.add(X),W(J,A,_+S*2.5,S>0?Math.PI:0);let xe=Ry(Math.min(p*.9,3.6),11.5,l);W(xe,A,y-S*3,0);let ke=Ay(l);W(ke,A,B-S*7.5,S>0?0:Math.PI);let Ie=new at,Fe=new Ae(new We(1.1,.75,1.4),l.workYellow);Fe.position.y=.4,Ie.add(Fe);let z=new Ae(new We(.12,4.4,.12),l.darkMetal);z.position.y=2.6,Ie.add(z);let Y=new Ae(new We(1.2,.32,.25),l.floodGlow);Y.position.y=4.85,Ie.add(Y),W(Ie,A-N*.6,y+S*6.5,0),s.add(G),c.push({deck:v,sideSign:b,dir:S,laneIdx:C,mergeLaneIdx:M,laneX:A,mergeX:I,zCenter:y,zUpstream:w,zWorkStart:_,zWorkEnd:B,yMid:O,slopeMid:K})}function E(v){let b=.5+.5*Math.sin(v*7.5);l.amberGlow.emissiveIntensity=1.6+b*5.2,l.arrowLeft.emissiveIntensity=1.1+(Math.floor(v*2.6)%2?2.4:.35),l.arrowRight.emissiveIntensity=1.1+(Math.floor(v*2.6)%2?2.4:.35)}function g(){s.traverse(v=>{v.geometry&&v.geometry.dispose()}),r.dispose(),o.dispose(),a.dispose(),Object.values(l).forEach(v=>v.dispose())}function m(v){v&&Object.values(l).forEach(b=>v.attachToMaterial(b))}return{root:s,zones:c,update:E,attachWindSway:m,dispose:g}}var Cy=["#d8dde6","#1e2430","#b91c1c","#1d4ed8","#374151","#f3f4f6","#0f766e","#d97706","#4338ca","#3f6212"];function Py(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Al(i,e,t,n,s){let r=new Et(t,t,n,12);r.rotateZ(Math.PI/2);let o=new Et(t*.56,t*.56,n+.03,10);o.rotateZ(Math.PI/2);for(let[a,l]of e){let c=new Ae(r,s.tire);c.position.set(a,t,l),i.add(c);let h=new Ae(o,s.alloy);h.position.set(a,t,l),i.add(h)}}function Od(i,e,t){let n=new at;if(i==="sedan"||i==="player"){let d=i==="player",p=d?4.75:4.55,f=d?2.02:1.88,u=new Ae(new We(f,d?.58:.66,p),e);u.position.set(0,d?.62:.68,0),u.castShadow=!0,n.add(u);let E=new Ae(new We(f*.84,d?.48:.56,p*.5),e);E.position.set(0,d?1.12:1.24,-.2),E.castShadow=!0,n.add(E);let g=new Ae(new We(f*.86,d?.36:.42,p*.44),t.glass);g.position.set(0,d?1.13:1.25,-.18),n.add(g);let m=new Ae(new We(f*.82,.16,.08),t.headlight);m.position.set(0,.72,p/2+.02),n.add(m);let v=new Ae(new We(f*.86,.16,.08),d?t.playerTail:t.taillight);if(v.position.set(0,.76,-p/2-.02),n.add(v),d){let b=new Ae(new We(f*.96,.09,.42),t.carbon);b.position.set(0,1.18,-p/2+.28),n.add(b);for(let C of[-.62,.62]){let M=new Ae(new We(.08,.3,.24),t.carbon);M.position.set(C,1,-p/2+.28),n.add(M)}let S=new Ae(new We(f+.06,.12,.48),t.carbon);S.position.set(0,.28,p/2-.1),n.add(S)}return Al(n,[[-f*.48,1.38],[f*.48,1.38],[-f*.48,-1.38],[f*.48,-1.38]],.36,.26,t),{mesh:n,length:p}}if(i==="suv"){let f=new Ae(new We(2.04,.78,4.95),e);f.position.set(0,.82,0),f.castShadow=!0,n.add(f);let u=new Ae(new We(2.04*.9,.68,4.95*.64),e);u.position.set(0,1.5,-.32),u.castShadow=!0,n.add(u);let E=new Ae(new We(2.04*.92,.48,4.95*.58),t.glass);E.position.set(0,1.52,-.3),n.add(E);for(let v of[-.72,.72]){let b=new Ae(new We(.08,.09,2.2),t.alloy);b.position.set(v,1.88,-.35),n.add(b)}let g=new Ae(new We(2.04*.82,.19,.08),t.headlight);g.position.set(0,.88,4.95/2+.02),n.add(g);let m=new Ae(new We(2.04*.84,.2,.08),t.taillight);return m.position.set(0,.92,-4.95/2-.02),n.add(m),Al(n,[[-2.04*.48,1.52],[2.04*.48,1.52],[-2.04*.48,-1.52],[2.04*.48,-1.52]],.42,.28,t),{mesh:n,length:4.95}}if(i==="truck"){let f=new Ae(new We(2.26,2.1,2.2),e);f.position.set(0,1.58,8.2/2-1.2),f.castShadow=!0,n.add(f);let u=new Ae(new We(2.1,.85,1.9),t.glass);u.position.set(0,1.92,8.2/2-1.04),n.add(u);let E=new Ae(new We(2.46,2.75,5.7),t.cargoWhite);E.position.set(0,2.15,-1.15),E.castShadow=!0,n.add(E);let g=new Ae(new We(1.9,.45,8.2-.5),t.carbon);g.position.set(0,.62,0),n.add(g);let m=new Ae(new We(1.9,.22,.08),t.headlight);m.position.set(0,.92,8.2/2-.08),n.add(m);let v=new Ae(new We(2.2,.24,.08),t.taillight);return v.position.set(0,.88,-8.2/2+.1),n.add(v),Al(n,[[-1.12,2.7],[1.12,2.7],[-1.14,-2.1],[1.14,-2.1],[-1.14,-3.15],[1.14,-3.15]],.48,.32,t),{mesh:n,length:8.2}}let s=11.4,r=2.55,o=new Ae(new We(r,2.55,s),e);o.position.set(0,1.82,0),o.castShadow=!0,n.add(o);let a=new Ae(new We(r+.04,1.05,s-.55),t.glass);a.position.set(0,2.18,.08),n.add(a);let l=new Ae(new We(1.6,.34,3.6),t.cargoWhite);l.position.set(0,3.22,-.4),n.add(l);let c=new Ae(new We(2.15,.24,.08),t.headlight);c.position.set(0,.95,s/2+.02),n.add(c);let h=new Ae(new We(2.2,.28,.08),t.taillight);return h.position.set(0,1.05,-s/2-.02),n.add(h),Al(n,[[-1.2,3.55],[1.2,3.55],[-1.2,-3.2],[1.2,-3.2]],.5,.34,t),{mesh:n,length:s}}function zd(i,e=[],{vehicleCount:t=68,seed:n=9182}={}){let s=Py(n),r=new at;r.name="ProceduralBridgeTraffic";let o={glass:new qe({color:"#151d28",roughness:.1,metalness:.85}),tire:new qe({color:"#15171a",roughness:.92}),alloy:new qe({color:"#cbd5e1",roughness:.28,metalness:.88}),carbon:new qe({color:"#1c1f24",roughness:.45,metalness:.55}),cargoWhite:new qe({color:"#e5e7eb",roughness:.62,metalness:.14}),headlight:new qe({color:"#ffffff",emissive:new Le("#f0f7ff"),emissiveIntensity:3.2}),taillight:new qe({color:"#dc2626",emissive:new Le("#ef4444"),emissiveIntensity:2.6}),playerTail:new qe({color:"#ff2a2a",emissive:new Le("#ff1f3d"),emissiveIntensity:4.6}),playerPaint:new qe({color:"#e11d48",roughness:.22,metalness:.65}),busPaint:new qe({color:"#1e40af",roughness:.38,metalness:.35})},a=Cy.map(v=>new qe({color:v,roughness:.28,metalness:.58})),l=i.params,c=i.totalHalfLen-10,h=l.doubleDeck?["top","bottom"]:["top"],d=[];for(let v=0;v<t;v++){let b=h[v%h.length],S=s()<.5?1:-1,C=S,M=Math.floor(s()*l.lanesPerDirection),y=s(),x="sedan";M===l.lanesPerDirection-1&&y>.52?x=y>.8?"bus":"truck":y>.66&&(x="suv");let L=x==="bus"?o.busPaint:a[Math.floor(s()*a.length)],{mesh:A,length:I}=Od(x,L,o),N=(s()*2-1)*c,w=i.getLaneX(S,M),_=x==="bus"||x==="truck"?16+s()*5:M===0?27+s()*8:21+s()*6;A.position.set(w,i.getDeckY(N,b),N),r.add(A);let B={bus:{windSail:1.58,grip:1.75,bodyRollGain:.048,recoverRate:1.65},truck:{windSail:1.42,grip:1.95,bodyRollGain:.042,recoverRate:1.85},suv:{windSail:.96,grip:2.45,bodyRollGain:.032,recoverRate:2.55},sedan:{windSail:.68,grip:3,bodyRollGain:.022,recoverRate:3.2}},G=B[x]||B.sedan;d.push({mesh:A,type:x,length:I,deck:b,sideSign:S,dir:C,baseLane:M,currentLane:M,x:w,z:N,speed:_,targetSpeed:_,yaw:0,windSlipVx:0,bodyRoll:0,windPhase:s()*Math.PI*2,falling:!1,fallY:0,fallVy:0,fallPitch:0,fallRoll:0,...G})}let f=Od("player",o.playerPaint,o).mesh;f.visible=!1,r.add(f);let u={active:!1,deck:"top",sideSign:1,x:i.getLaneX(1,1),z:-i.totalHalfLen+70,y:i.getDeckY(-i.totalHalfLen+70,"top"),worldPos:new U(i.getLaneX(1,1),i.getDeckY(-i.totalHalfLen+70,"top"),-i.totalHalfLen+70),worldRoll:0,vx:0,windDriftVx:0,bodyRoll:0,falling:!1,fallVy:0,fallTimer:0,speed:38,minSpeed:10,maxSpeed:68,steerInput:0,throttleInput:0,activeRamp:null,nearbyRamp:null,inCrossover:!1,oncoming:!1,mesh:f};function E(v){v==="bottom"&&!i.params.doubleDeck&&(v="top"),u.deck=v,u.activeRamp=null;let b=i.params.deckWidth*.5-1.95;Math.abs(u.x)>b&&(u.x=i.getLaneX(u.x>=0?1:-1,i.params.lanesPerDirection-1))}function g(v,b=null,S=[],C=null){let M=i.totalHalfLen-8,y=i.params.deckWidth*.5,x=i.deckRamps||[],L=i.medianOpenZones||[],A=i.centerSlot||{innerEdge:1.3,outerEdge:6.4};function I(N,w,_,B,G,O,K,W){if(b){let Q=b.transformPoint(w,_,B),ee=Q.sway;return N.position.set(Q.x,Q.y,Q.z),N.rotation.order="YXZ",N.rotation.y=(G>0?0:Math.PI)+O+Math.atan(ee.dDxDz)*G,N.rotation.x=-Math.atan(K+ee.dDyDz)*G,N.rotation.z=(ee.roll+W)*G,Q}return N.position.set(w,_,B),N.rotation.order="YXZ",N.rotation.y=(G>0?0:Math.PI)+O,N.rotation.x=-Math.atan(K)*G,N.rotation.z=W*G,{x:w,y:_,z:B,sway:null}}for(let N=0;N<d.length;N++){let w=d[N];if(w.falling){w.fallVy-=22*v,w.fallY+=w.fallVy*v,w.z+=w.dir*w.speed*.72*v,w.x+=w.windSlipVx*v,w.fallPitch+=1.8*v,w.fallRoll+=(N%2===0?1.4:-1.4)*v,w.mesh.position.set(w.x,w.fallY,w.z),w.mesh.rotation.set(w.fallPitch,w.dir>0?0:Math.PI,w.fallRoll),w.fallY<-14&&(w.falling=!1,w.z=w.dir>0?-M+12:M-12,w.x=i.getLaneX(w.sideSign,w.baseLane),w.windSlipVx=0,w.speed=w.targetSpeed*.8);continue}let _=w.baseLane,B=w.targetSpeed;if(!w.activeRamp&&w.dir===1)for(let z of x){if(z.sideSign!==w.sideSign||z.fromDeck!==w.deck)continue;let Y=z.kind==="center"&&w.baseLane===0&&N%2===0,R=z.kind==="side"&&w.baseLane===i.params.lanesPerDirection-1&&N%3===0;if((Y||R)&&w.z>=z.zEntryStart-2&&w.z<=z.zSlopeStart-2){w.activeRamp=z;break}}if(w.activeRamp){let z=w.activeRamp,Y=z.kind==="center"?0:w.baseLane,H=(w.z<z.zSlopeEnd?z.centerX:i.getLaneX(w.sideSign,Y))-w.x,ie=Math.max(-5.5,Math.min(5.5,H*2.8));w.x+=ie*v;let pe=Math.min(w.targetSpeed,24);w.speed+=(pe-w.speed)*Math.min(1,v*4),w.z+=w.speed*v;let Z=z.getY(w.z),te=z.getSlope(w.z),_e=Math.atan2(ie,Math.max(8,w.speed));I(w.mesh,w.x,Z,w.z,1,_e,te,-ie*.01),w.z>=z.zExitEnd&&(w.deck=z.toDeck,w.activeRamp=null);continue}if(w.deck==="top"&&w.baseLane===0)for(let z of x){if(z.kind!=="center"||z.sideSign!==w.sideSign)continue;let Y=(z.zEntryStart-w.z)*w.dir,R=(w.z-z.zExitEnd)*w.dir;if(w.z>=z.zEntryStart-60&&w.z<=z.zExitEnd+60||Y<65&&R<25){_=1;break}}for(let z of e){if(z.deck!==w.deck||z.sideSign!==w.sideSign||z.laneIdx!==_)continue;let Y=(z.zUpstream-w.z)*w.dir,R=(w.z-z.zWorkEnd)*w.dir;Y<95&&R<18&&(_=z.mergeLaneIdx,Y<65&&R<5&&(B=Math.min(B,19)))}let G=!1,O=C?C.sampleRoadAt(w.z,w.x,w.deck):null;if(O&&O.hazardZ!==null){let z=(O.hazardZ-w.z)*w.dir;O.collapsed?(G=!0,B=0):z>20&&z<220&&(G=!0,B=z<95?0:Math.min(B,(z-85)*.22))}let K=!1;for(let z=0;z<S.length;z++){let Y=S[z];if(Y.deck!==w.deck)continue;let R=(Y.z-w.z)*w.dir;if(R>-6&&R<85){let H=i.getLaneX(w.sideSign,_);if(H>=Y.minX-1.3&&H<=Y.maxX+1.3){let ie=_===0?2:0,pe=i.getLaneX(w.sideSign,ie);!S.some(te=>te.deck===w.deck&&Math.abs(te.z-Y.z)<28&&pe>=te.minX-1.2&&pe<=te.maxX+1.2)?(_=ie,B=Math.min(B,14)):R<48&&(K=!0,B=R<14?0:Math.min(B,(R-10)*.45))}}}let W=i.getLaneX(w.sideSign,_);for(let z=0;z<d.length;z++){if(N===z)continue;let Y=d[z];if(Y.activeRamp||Y.deck!==w.deck||Y.sideSign!==w.sideSign||Math.abs(Y.x-W)>2.35&&Math.abs(Y.x-w.x)>2.35)continue;let R=(Y.z-w.z)*w.dir-(Y.length+w.length)*.5;if(R>0&&R<34){let H=Math.max(.15,(R-5)/29);B=Math.min(B,Y.speed*.96+(1-H)*-4),R<7&&(B=Math.min(B,Math.max(4,Y.speed*.7)))}}let Q=0,ee=0;if(b){let z=b.sampleAt(w.z),Y=w.deck==="bottom"?.45:1,R=-9.81*Math.sin(z.roll),H=-z.latAccel*.95,ie=1+.28*Math.sin(w.z*.045+w.windPhase),pe=z.windCrossAccel*Y*w.windSail*ie,Z=R+H+pe,te=Math.max(0,Math.abs(Z)-w.grip*.36);Q=Math.sign(Z)*te*.92,ee=zt.clamp(-Z*w.bodyRollGain,-.22,.22),z.intensity>.65&&(B*=1-(z.intensity-.65)*.48)}let Me=B<w.speed?G?24:16:6.5;w.speed+=Math.sign(B-w.speed)*Math.min(Math.abs(B-w.speed),Me*v),w.speed=Math.max(K||G?0:3,w.speed),w.windSlipVx+=Q*v,w.windSlipVx*=Math.exp(-w.recoverRate*v),w.windSlipVx=zt.clamp(w.windSlipVx,-5.8,5.8);let se=W-w.x,ue=zt.clamp(se*(w.recoverRate*.85),-4.6,4.6)+w.windSlipVx;w.x+=ue*v;let Te=w.sideSign===1?1.55:-(y-1.75),Re=w.sideSign===1?y-1.75:-1.55;w.x<Te?(w.x=Te,w.windSlipVx=Math.max(0,w.windSlipVx*-.25)):w.x>Re&&(w.x=Re,w.windSlipVx=Math.min(0,w.windSlipVx*-.25)),w.bodyRoll+=(ee-w.bodyRoll)*Math.min(1,v*7.5);let X=Math.atan2(ue*1.15,Math.max(8,w.speed))*(w.dir>0?1:-1);w.yaw+=(X-w.yaw)*Math.min(1,v*8),w.z+=w.dir*w.speed*v,w.z>M?(w.z=-M,w.x=i.getLaneX(w.sideSign,w.baseLane),w.windSlipVx=0):w.z<-M&&(w.z=M,w.x=i.getLaneX(w.sideSign,w.baseLane),w.windSlipVx=0);let xe=C?C.sampleRoadAt(w.z,w.x,w.deck):null;if(xe?.inGap){w.falling=!0,w.fallY=w.mesh.position.y,w.fallVy=-3,w.fallPitch=.25*w.dir,w.fallRoll=w.bodyRoll+(xe.roll||0);continue}if(xe&&Math.abs(xe.roll)>.08){let z=-14.5*Math.sin(xe.roll);if(w.windSlipVx+=z*v,w.x+=z*.45*v,Math.abs(xe.roll)>.36&&(Math.abs(w.x)>y-3.2||Math.abs(w.x)<2.2)){w.falling=!0,w.fallY=xe.y,w.fallVy=-2,w.windSlipVx=Math.sign(z)*7.5,w.fallPitch=.3,w.fallRoll=xe.roll;continue}}let ke=xe?xe.y:i.getDeckY(w.z,w.deck),Ie=xe?xe.pitchSlope:i.getDeckSlope(w.z),Fe=xe?xe.roll:0;I(w.mesh,w.x,ke,w.z,w.dir,w.yaw,Ie,w.bodyRoll+Fe)}if(u.active){if(f.visible=!0,u.falling){u.fallTimer+=v,u.fallVy-=21*v,u.y+=u.fallVy*v,u.z+=u.speed*.82*v,u.worldPos.set(u.x,u.y,u.z),f.position.set(u.x,u.y,u.z),f.rotation.x+=.9*v,f.rotation.z+=.65*v,(u.fallTimer>2.3||u.y<-12)&&(u.falling=!1,u.fallTimer=0,u.z=-M+32,u.x=i.getLaneX(1,1),u.y=i.getDeckY(u.z,u.deck),u.speed=36,u.vx=0,u.windDriftVx=0);return}let N=u.throttleInput>0?22:u.throttleInput<0?34:5,w=u.throttleInput>0?u.maxSpeed:u.throttleInput<0?u.minSpeed:38;u.speed+=Math.sign(w-u.speed)*Math.min(Math.abs(w-u.speed),N*v),u.z+=u.speed*v,u.z>M-12&&(u.z=-M+20,u.activeRamp=null,u.x=Math.max(-(y-2),Math.min(y-2,u.x)));let _=u.x>=0?1:-1;u.sideSign=_,u.oncoming=u.x<-.5,u.inCrossover=L.some(X=>u.z>=X.zStart-1&&u.z<=X.zEnd+1);let B=u.inCrossover?-(y-1.95):_===1?1.55:-(y-1.95),G=u.inCrossover||_===1?y-1.95:-1.55,O=null;if(!u.activeRamp){for(let X of x)if(X.fromDeck===u.deck){if(X.kind==="center"){if(u.z>=X.zEntryStart&&u.z<=X.zSlopeStart+4&&u.x>=X.minX-.5&&u.x<=X.maxX+.5){u.activeRamp=X;break}}else if(X.kind==="side"&&X.sideSign===_&&u.z>=X.zEntryStart-2&&u.z<=X.zSlopeStart+2){O=X,X.sideSign===1?G=Math.max(G,X.maxX):B=Math.min(B,X.minX),Math.abs(u.x)>y+.65&&u.z>=X.zSlopeStart-1.5&&(u.activeRamp=X);break}}}if(!u.activeRamp&&u.deck==="top")for(let X of x)X.kind!=="center"||X.fromDeck==="top"||X.sideSign!==_||u.z>=X.zEntryStart+3&&u.z<=X.zExitEnd-4&&(X.sideSign===1?B=Math.max(B,A.outerEdge+1.1):G=Math.min(G,-(A.outerEdge+1.1)));let K=i.getDeckY(u.z,u.deck),W=i.getDeckSlope(u.z);if(u.activeRamp){let X=u.activeRamp;if(u.z<X.zSlopeEnd)B=X.minX,G=X.maxX,K=X.getY(u.z),W=X.getSlope(u.z);else if(u.z<=X.zExitEnd+2){if(u.deck=X.toDeck,X.kind==="side"){if(X.sideSign===1?(B=1.55,G=X.maxX):(B=X.minX,G=-1.55),u.z>X.zExitEnd-8&&Math.abs(u.x)>y-1.95&&u.steerInput===0){let xe=X.sideSign*(y-2.4);u.x+=(xe-u.x)*Math.min(1,v*6)}}else B=X.sideSign===1?1.55:-(y-1.95),G=X.sideSign===1?y-1.95:-1.55;K=i.getDeckY(u.z,u.deck),W=i.getDeckSlope(u.z)}else u.deck=X.toDeck,u.activeRamp=null,u.x=Math.max(-(y-2),Math.min(y-2,u.x)),K=i.getDeckY(u.z,u.deck),W=i.getDeckSlope(u.z)}let Q=0,ee=-u.vx*.012;if(b){let X=b.sampleAt(u.z),xe=u.deck==="bottom"?.45:1,ke=-9.81*Math.sin(X.roll)-X.latAccel*.85+X.windCrossAccel*xe*.62,Ie=Math.max(0,Math.abs(ke)-1.15);Q=Math.sign(ke)*Ie*.85,ee+=zt.clamp(-ke*.016,-.11,.11)}u.windDriftVx+=Q*v,u.windDriftVx*=Math.exp(-3.4*v),u.windDriftVx=zt.clamp(u.windDriftVx,-6.5,6.5);let Me=-u.steerInput*14.2;u.vx+=(Me-u.vx)*Math.min(1,v*11);let se=u.vx+u.windDriftVx;if(u.x=Math.max(B,Math.min(G,u.x+se*v)),(u.x<=B+.02||u.x>=G-.02)&&(u.vx*=.25,u.windDriftVx*=.2),!u.activeRamp&&u.deck==="top"&&S.length)for(let X=0;X<S.length;X++){let xe=S[X];if(u.z>=xe.zStart-2.4&&u.z<=xe.zEnd+2.4&&u.x>=xe.minX-1&&u.x<=xe.maxX+1){let ke=u.x>=xe.x?1:-1;u.x=ke>0?xe.maxX+1.15:xe.minX-1.15,u.vx=ke*6.5,u.speed=Math.max(u.minSpeed,u.speed*.55)}}if(!u.activeRamp&&O&&Math.abs(u.x)>y+.2&&(K=O.getY(u.z),W=O.getSlope(u.z)),u.nearbyRamp=null,!u.activeRamp){let X=175;for(let xe of x){if(xe.fromDeck!==u.deck||xe.sideSign!==_)continue;let ke=xe.zEntryStart-u.z;ke>-14&&ke<X&&(X=ke,u.nearbyRamp={ramp:xe,dist:Math.max(0,Math.round(ke))})}}let J=!u.activeRamp&&C?C.sampleRoadAt(u.z,u.x,u.deck):null;if(J?.inGap){u.falling=!0,u.fallVy=2,u.fallTimer=0;return}J&&(K=J.y,W=J.pitchSlope,Math.abs(J.roll)>.08&&(u.windDriftVx+=-9.81*Math.sin(J.roll)*.72*v)),u.y=K,u.bodyRoll+=(ee-u.bodyRoll)*Math.min(1,v*9);let ue=Math.atan2(se,Math.max(12,u.speed))*.85,Te=J?J.roll:0,Re=I(f,u.x,K,u.z,1,ue,W,u.bodyRoll+Te);u.worldPos.set(Re.x,Re.y,Re.z),u.worldRoll=(Re.sway?Re.sway.roll:0)+Te}else f.visible=!1,u.nearbyRamp=null,u.inCrossover=!1}function m(){r.traverse(v=>{v.geometry&&v.geometry.dispose()}),Object.values(o).forEach(v=>v.dispose()),a.forEach(v=>v.dispose())}return{root:r,vehicles:d,player:u,setPlayerDeck:E,update:g,dispose:m}}var dn={calm:{label:"Calm Glass",intensity:.1,deepColor:"#062536",shallowColor:"#0e4d64",foamTint:"#e8f3f8",windSpeed:.55},choppy:{label:"Coastal Chop",intensity:.42,deepColor:"#072230",shallowColor:"#0d4a5c",foamTint:"#eef5f8",windSpeed:.95},violent:{label:"Violent Storm",intensity:.82,deepColor:"#071821",shallowColor:"#143c44",foamTint:"#dce6ec",windSpeed:1.42},hurricane:{label:"Hurricane Surge",intensity:1,deepColor:"#041017",shallowColor:"#123238",foamTint:"#d4dfe6",windSpeed:1.75}},Iy=`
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
`,Dy=`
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
`;function Ly(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(235, 244, 250, 0.92)"),t.addColorStop(.42,"rgba(218, 232, 242, 0.45)"),t.addColorStop(1,"rgba(200, 220, 235, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function Hd({towerHalfSpan:i=224,shoreHalfLen:e=544}={}){let t=new at;t.name="ProceduralGerstnerOcean";let n=220,s=new Ln(2,2,n,n);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let I=0;I<r.count;I++){let N=r.getX(I),w=r.getZ(I),_=Math.sign(N)*(Math.abs(N)*650+Math.pow(Math.abs(N),2.75)*2600),B=Math.sign(w)*(Math.abs(w)*780+Math.pow(Math.abs(w),2.75)*2500);r.setXYZ(I,_,0,B)}s.computeBoundingSphere();let o={uTime:{value:0},uIntensity:{value:dn.choppy.intensity},uWindSpeed:{value:dn.choppy.windSpeed},uWaterLevel:{value:33.5},uDeckUndersideTower:{value:42},uDeckUndersideMid:{value:48.2},uDeckHalfWidth:{value:22},uSunDir:{value:new U(.5,.3,.8).normalize()},uSunColor:{value:new Le(16765601)},uSkyTopColor:{value:new Le(3829672)},uSkyHorizonColor:{value:new Le(13085326)},uDeepColor:{value:new Le(dn.choppy.deepColor)},uShallowColor:{value:new Le(dn.choppy.shallowColor)},uFoamTint:{value:new Le(dn.choppy.foamTint)},uFogColor:{value:new Le(12164484)},uFogDensity:{value:42e-5},uTowerHalfSpan:{value:i},uShoreHalfLen:{value:e},uLightningFlash:{value:0}},a=new hn({vertexShader:Iy,fragmentShader:Dy,uniforms:o}),l=new Ae(s,a);l.frustumCulled=!1,t.add(l);let c=280,h=new Float32Array(c*3),d=[];for(let I=0;I<c;I++){let N=I%2===0?-1:1,w=I/c*Math.PI*16+I%7*.4,_=16+I%13*1.45,B=9+I%9*.95;d.push({pierSign:N,angle:w,radX:_,radZ:B,phase:I*.37%1,speed:.38+I%11*.045,rise:5.5+I%7*2.1})}let p=new dt;p.setAttribute("position",new gt(h,3));let f=Ly(),u=new Kt({map:f,color:new Le("#dce8f0"),size:13.5,transparent:!0,opacity:0,depthWrite:!1,blending:zi}),E=new cn(p,u);E.frustumCulled=!1,t.add(E);let g={intensity:dn.choppy.intensity,windSpeed:dn.choppy.windSpeed,surgeNorm:.88,deepColor:new Le(dn.choppy.deepColor),shallowColor:new Le(dn.choppy.shallowColor),foamTint:new Le(dn.choppy.foamTint)};function m(){return Math.max(8,o.uDeckUndersideTower.value-5)*g.surgeNorm}function v(I){g.surgeNorm=Math.max(0,Math.min(1,Number(I)))}function b(I){let N=dn[I]||dn.choppy;g.intensity=N.intensity,g.windSpeed=N.windSpeed,g.deepColor.set(N.deepColor),g.shallowColor.set(N.shallowColor),g.foamTint.set(N.foamTint)}function S(I){let N=Math.max(0,Math.min(1,Number(I)));g.intensity=N,g.windSpeed=.5+N*1.25,g.deepColor.set("#062536").lerp(new Le("#041017"),N),g.shallowColor.set("#0e4d64").lerp(new Le("#123238"),N)}function C(I,N,w=42,_=48.2,B=38){o.uTowerHalfSpan.value=I,o.uShoreHalfLen.value=N,o.uDeckUndersideTower.value=w,o.uDeckUndersideMid.value=_,o.uDeckHalfWidth.value=B*.5+3}function M({sunDir:I,sunColor:N,skyTop:w,skyHorizon:_,fogColor:B,fogDensity:G}){I&&o.uSunDir.value.copy(I).normalize(),N!==void 0&&o.uSunColor.value.set(N),w!==void 0&&o.uSkyTopColor.value.set(w),_!==void 0&&o.uSkyHorizonColor.value.set(_),B!==void 0&&o.uFogColor.value.set(B),G!==void 0&&(o.uFogDensity.value=G)}function y(I,N,w=0){let _=1-Math.exp(-I*2.4);o.uIntensity.value+=(g.intensity-o.uIntensity.value)*_,o.uWindSpeed.value+=(g.windSpeed-o.uWindSpeed.value)*_,o.uWaterLevel.value+=(m()-o.uWaterLevel.value)*(1-Math.exp(-I*1.8)),o.uDeepColor.value.lerp(g.deepColor,_),o.uShallowColor.value.lerp(g.shallowColor,_),o.uFoamTint.value.lerp(g.foamTint,_),o.uLightningFlash.value=w,o.uTime.value+=I;let B=o.uIntensity.value,G=o.uWaterLevel.value,O=o.uDeckUndersideTower.value-.6,K=Math.max(0,(B-.16)/.84);if(u.opacity=K*.58,u.size=10+K*15,K>.01){let W=o.uTowerHalfSpan.value,Q=p.attributes.position.array;for(let ee=0;ee<c;ee++){let Me=d[ee],se=(Me.phase+N*Me.speed*(.85+B*.95))%1,J=Math.sin(se*Math.PI);if(ee>=c*.7&&g.surgeNorm>.45){let ue=(ee*37%100/100-.5)*W*1.85,Te=(ee%2===0?-1:1)*(12+ee%9*1.5)+se*(10+B*16),Re=Math.min(O+2.5,G+J*(4+B*8.5));Q[ee*3]=Te,Q[ee*3+1]=Re,Q[ee*3+2]=ue}else{let ue=Math.cos(Me.angle)*Me.radX+se*(8+B*16),Te=Me.pierSign*W+Math.sin(Me.angle)*Me.radZ+se*(3+B*6),Re=Math.min(O+4,G-.5+J*Me.rise*(.45+B*1.15));Q[ee*3]=ue,Q[ee*3+1]=Re,Q[ee*3+2]=Te}}p.attributes.position.needsUpdate=!0}}function x(){s.dispose(),a.dispose(),p.dispose(),u.dispose(),f.dispose()}let L=[[.92,.38,.27,165,.95],[.55,.84,.22,102,1.05],[.98,-.22,.19,70,1.12],[-.32,.94,.16,48,1.18],[.78,-.62,.14,31,1.25],[.26,.96,.11,19,1.35],[-.74,-.67,.09,13.5,1.48],[.64,.76,.08,9.2,1.62]].map(([I,N,w,_,B])=>{let G=Math.hypot(I,N),O=Math.PI*2/_,K=Math.sqrt(9.81/O);return{dx:I/G,dz:N/G,steep:w,k:O,c:K,tMul:B}});function A(I,N){let w=Math.hypot(I,N),_=1-Math.max(0,Math.min(1,(w-1350)/1550)),B=Math.max(0,Math.min(1,o.uIntensity.value)),G=(.08+(1.32-.08)*Math.pow(B,1.2))*_,O=o.uTime.value*o.uWindSpeed.value,K=o.uWaterLevel.value;for(let W=0;W<L.length;W++){let Q=L[W],Me=Q.steep*G/Q.k,se=Q.k*(Q.dx*I+Q.dz*N-Q.c*(O*Q.tMul));K+=Me*Math.sin(se)}return K}return{group:t,uniforms:o,setPreset:b,setIntensity:S,setSurgeLevel:v,setBridgeBounds:C,syncEnvironment:M,sampleWaveHeight:A,update:y,dispose:x}}var En={clear:{label:"High Cirrus",coverage:.24,density:.52,storminess:0,speed:.5},cumulus:{label:"Fair Cumulus",coverage:.5,density:.82,storminess:.12,speed:.85},overcast:{label:"Storm Front",coverage:.84,density:1,storminess:.85,speed:1.45},tempest:{label:"Dark Tempest",coverage:.94,density:1.15,storminess:1,speed:1.85}},Ny=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Uy=`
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
`;function Fy(){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),s=[[128,72,62,.42],[82,74,48,.38],[176,76,46,.38],[110,56,42,.36],[150,58,38,.34],[52,82,30,.26],[206,84,28,.26]];for(let[o,a,l,c]of s){let h=n.createRadialGradient(o,a-l*.2,l*.1,o,a,l);h.addColorStop(0,`rgba(255,255,255,${c})`),h.addColorStop(.55,`rgba(232,238,245,${c*.55})`),h.addColorStop(1,"rgba(215,224,235,0)"),n.fillStyle=h,n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}let r=new wt(t);return r.colorSpace=lt,r}function kd(){let i=new at;i.name="ProceduralVolumetricClouds";let e=new $t(4800,48,28,0,Math.PI*2,0,Math.PI*.52),t={uTime:{value:0},uCoverage:{value:En.cumulus.coverage},uDensity:{value:En.cumulus.density},uStorminess:{value:En.cumulus.storminess},uSpeed:{value:En.cumulus.speed},uSunDir:{value:new U(.5,.3,.8).normalize()},uSunColor:{value:new Le(16765601)},uCloudLitColor:{value:new Le(16773596)},uCloudShadowColor:{value:new Le(5003886)},uFogColor:{value:new Le(12164484)},uLightningFlash:{value:0},uLightningCenter:{value:new De(.8,-.6)}},n=new hn({vertexShader:Ny,fragmentShader:Uy,uniforms:t,side:Ht,transparent:!0,depthWrite:!1}),s=new Ae(e,n);s.renderOrder=1,s.frustumCulled=!1,i.add(s);let r=Fy(),o=new Ci({map:r,color:new Le("#e6ded6"),transparent:!0,opacity:.28,depthWrite:!1,fog:!0}),a=[],l=34;for(let m=0;m<l;m++){let v=new $i(o),b=m/l*Math.PI*2+m%5*.35,S=260+m%7*185,C=Math.cos(b)*S,M=Math.sin(b)*S*1.15,y=135+m%9*28,x=240+m%6*85,L=95+m%5*32;v.position.set(C,y,M),v.scale.set(x,L,1),i.add(v),a.push({sprite:v,baseX:C,y,z:M,driftSpeed:3.5+m%6*1.4})}let c={coverage:En.cumulus.coverage,density:En.cumulus.density,storminess:En.cumulus.storminess,speed:En.cumulus.speed},h=0,d=3.5;function p(m){let v=En[m]||En.cumulus;c.coverage=v.coverage,c.density=v.density,c.storminess=v.storminess,c.speed=v.speed}function f(m){let v=Math.max(0,Math.min(1,Number(m)));c.coverage=v,c.density=.45+v*.72,c.storminess=Math.max(0,(v-.55)/.45),c.speed=.45+v*1.3}function u({sunDir:m,sunColor:v,cloudLit:b,cloudShadow:S,fogColor:C}){m&&t.uSunDir.value.copy(m).normalize(),v!==void 0&&t.uSunColor.value.set(v),b!==void 0&&(t.uCloudLitColor.value.set(b),o.color.set(b)),S!==void 0&&t.uCloudShadowColor.value.set(S),C!==void 0&&t.uFogColor.value.set(C)}function E(m,v){let b=1-Math.exp(-m*2.2);t.uCoverage.value+=(c.coverage-t.uCoverage.value)*b,t.uDensity.value+=(c.density-t.uDensity.value)*b,t.uStorminess.value+=(c.storminess-t.uStorminess.value)*b,t.uSpeed.value+=(c.speed-t.uSpeed.value)*b,t.uTime.value+=m,v&&s.position.set(v.x,0,v.z),t.uStorminess.value>.62&&(d-=m,d<=0&&(h=.7+Math.random()*.45,t.uLightningCenter.value.set((Math.random()-.5)*3.2,(Math.random()-.5)*3.2),d=3.2+Math.random()*5.8)),h=Math.max(0,h-m*4.5),t.uLightningFlash.value=h;let S=t.uCoverage.value,C=t.uStorminess.value;o.opacity=Math.max(0,(S-.22)*.44);let M=t.uSpeed.value;for(let y of a)y.sprite.position.x+=y.driftSpeed*M*m,y.sprite.position.x>1650&&(y.sprite.position.x=-1650),y.sprite.position.y=y.y-C*34;return h}function g(){e.dispose(),n.dispose(),r.dispose(),o.dispose()}return{group:i,uniforms:t,setPreset:p,setCoverage:f,syncEnvironment:u,update:E,dispose:g}}var ki={calm:{label:"Light Breeze",intensity:.12,speedKmh:16,latAmp:.16,rollAmpDeg:.45,heaveAmp:.08,steadyBow:.12},breeze:{label:"Coastal Wind",intensity:.42,speedKmh:58,latAmp:.85,rollAmpDeg:2.4,heaveAmp:.34,steadyBow:.45},gale:{label:"Storm Gale",intensity:.76,speedKmh:112,latAmp:2.15,rollAmpDeg:6.2,heaveAmp:.88,steadyBow:1.05},hurricane:{label:"Hurricane Wind",intensity:1,speedKmh:168,latAmp:3.45,rollAmpDeg:9.8,heaveAmp:1.42,steadyBow:1.65}};function Gd({halfMain:i=224,suspHalfLen:e=400,totalHalfLen:t=544,deckClearance:n=52,deckCamber:s=6.5}={}){let r={uHalfMain:{value:i},uSuspHalfLen:{value:e},uTotalHalfLen:{value:t},uDeckClearance:{value:n},uDeckCamber:{value:s},uSteadyBow:{value:.4},uLat1:{value:0},uLat2:{value:0},uRoll1:{value:0},uRoll2:{value:0},uHeave1:{value:0},uHeave2:{value:0}},o=ki.breeze.intensity,a=ki.breeze.intensity,l=1,c=0,h=0,d=0,p=58,f=1,u=0;function E({halfMain:x,suspHalfLen:L,totalHalfLen:A,deckClearance:I,deckCamber:N}){r.uHalfMain.value=x,r.uSuspHalfLen.value=L,r.uTotalHalfLen.value=A,r.uDeckClearance.value=I,r.uDeckCamber.value=N}function g(x){o=(ki[x]||ki.breeze).intensity}function m(x){o=Math.max(0,Math.min(1,Number(x)||0))}function v(x){let L=r.uHalfMain.value,A=r.uSuspHalfLen.value,I=Math.abs(x);if(I>=A)return{m1:0,m2:0,side:0,dm1dz:0,dm2dz:0};if(I<L){let O=(x+L)/(2*L),K=Math.sin(Math.PI*O),W=Math.sin(2*Math.PI*O),Q=Math.PI/(2*L)*Math.cos(Math.PI*O),ee=2*Math.PI/(2*L)*Math.cos(2*Math.PI*O);return{m1:K,m2:W,side:0,dm1dz:Q,dm2dz:ee}}let N=Math.max(1,A-L),w=(I-L)/N,_=x>=0?1:-1,B=-.36*Math.sin(Math.PI*w),G=-.36*(Math.PI/N)*Math.cos(Math.PI*w)*_;return{m1:0,m2:0,side:B,dm1dz:G,dm2dz:0}}function b(x){let L=r.uTotalHalfLen.value,A=Math.min(1,Math.abs(x)/L),I=r.uDeckCamber.value*(1-A*A*1.45);return r.uDeckClearance.value+I-2.2}function S(x){let L=Math.min(.05,x);c+=L,a+=(o-a)*Math.min(1,L*2.4);let A=Math.pow(a,1.35),I=.82+.24*Math.sin(c*.44+.7)+.14*Math.sin(c*1.13+2.1),N=1+.12*Math.sin(c*2.15+.4)*a;f=Math.max(.45,Math.min(1.38,I*N)),p=Math.round((10+a*158)*(.86+.16*f));let w=1.02,_=1.68,B=1.46,G=2.24,O=1.82,K=2.65,W=3.5*A*f,Q=zt.degToRad(9.8)*A*f,ee=1.42*A*f,Me=1.65*A*(.78+.22*f)*l,se=Math.sin(c*w),J=Math.sin(c*_+1.15),ue=Math.sin(c*B+.6),Te=Math.sin(c*G+2.05),Re=Math.sin(c*O+1.4),X=Math.sin(c*K+.3),xe=W*.84*se,ke=W*.34*J,Ie=Q*.78*ue,Fe=Q*.42*Te,z=ee*.74*Re,Y=ee*.36*X;r.uSteadyBow.value=Me,r.uLat1.value=xe,r.uLat2.value=ke,r.uRoll1.value=Ie,r.uRoll2.value=Fe,r.uHeave1.value=z,r.uHeave2.value=Y,h=-w*w*xe,d=-_*_*ke,u=(2.85*A*f+1.1*A*Math.sin(c*2.4+.9))*l}function C(x){let{m1:L,m2:A,side:I,dm1dz:N,dm2dz:w}=v(x),_=r,B=_.uSteadyBow.value*(L+I*.55)+_.uLat1.value*(L+I)+_.uLat2.value*A,G=_.uHeave1.value*(L+I*.45)+_.uHeave2.value*A,O=_.uRoll1.value*(L+I*.45)+_.uRoll2.value*A,K=h*(L+I)+d*A,W=_.uHeave1.value*(N*(Math.abs(x)<_.uHalfMain.value?1:.45))+_.uHeave2.value*w,Q=(_.uSteadyBow.value+_.uLat1.value)*N+_.uLat2.value*w,ee=Math.abs(x)<_.uSuspHalfLen.value?1:.48;return{dx:B,dy:G,roll:O,latAccel:K,dDyDz:W,dDxDz:Q,pivotY:b(x),windCrossAccel:u*ee,intensity:a,gust:f}}function M(x,L,A,I=null){let N=C(A),w=L-N.pivotY,_=Math.cos(N.roll),B=Math.sin(N.roll),G=x*_-w*B,O=x*B+w*_,K=G+N.dx,W=N.pivotY+O+N.dy;return I?(I.set(K,W,A),I):{x:K,y:W,z:A,sway:N}}function y(x){if(!x||x.userData?.windSwayAttached)return;x.userData=x.userData||{},x.userData.windSwayAttached=!0;let L=x.onBeforeCompile;x.onBeforeCompile=(A,I)=>{L&&L(A,I),A.uniforms.uHalfMain=r.uHalfMain,A.uniforms.uSuspHalfLen=r.uSuspHalfLen,A.uniforms.uTotalHalfLen=r.uTotalHalfLen,A.uniforms.uDeckClearance=r.uDeckClearance,A.uniforms.uDeckCamber=r.uDeckCamber,A.uniforms.uSteadyBow=r.uSteadyBow,A.uniforms.uLat1=r.uLat1,A.uniforms.uLat2=r.uLat2,A.uniforms.uRoll1=r.uRoll1,A.uniforms.uRoll2=r.uRoll2,A.uniforms.uHeave1=r.uHeave1,A.uniforms.uHeave2=r.uHeave2,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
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
        `)},x.customProgramCacheKey=()=>"frontier-bridge-wind-sway-v1",x.needsUpdate=!0}return{uniforms:r,setBridgeBounds:E,setPreset:g,setIntensity:m,update:S,sampleAt:C,transformPoint:M,attachToMaterial:y,getState:()=>({intensity:a,windKmh:p,gust:f,midSpanRollDeg:Number(zt.radToDeg(r.uRoll1.value).toFixed(1)),midSpanLatM:Number((r.uSteadyBow.value+r.uLat1.value).toFixed(2))})}}function Rl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function By(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Cl(i){let e=i.filter(Boolean).map(By);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function Oy(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;let s=n.getContext("2d");t.fillStyle="#b59d7a",t.fillRect(0,0,512,512),s.fillStyle="#c8c8c8",s.fillRect(0,0,512,512);let r=Rl(8421);for(let c=0;c<140;c++){let h=r()*512,d=r()*512,p=16+r()*68,f=r()>.45,u=t.createRadialGradient(h,d,2,h,d,p);u.addColorStop(0,f?"rgba(222, 208, 182, 0.24)":"rgba(128, 102, 72, 0.22)"),u.addColorStop(1,"rgba(181, 157, 122, 0)"),t.fillStyle=u,t.beginPath(),t.arc(h,d,p,0,Math.PI*2),t.fill()}for(let c=0;c<2400;c++){let h=r()*512,d=r()*512,p=1+r()*3.5;t.fillStyle=r()>.5?"rgba(235, 224, 198, 0.22)":"rgba(92, 73, 52, 0.26)",t.fillRect(h,d,p,p*.7),s.fillStyle=r()>.5?"rgba(245, 245, 245, 0.25)":"rgba(100, 100, 100, 0.28)",s.fillRect(h,d,p,p*.7)}let o=[];for(let c=0;c<42;c++)o.push({x:r()*512,y:r()*512});t.strokeStyle="rgba(68, 52, 36, 0.62)",t.lineWidth=1.6,s.strokeStyle="rgba(25, 25, 25, 0.85)",s.lineWidth=2.4;for(let c=0;c<o.length;c++){let h=o[c];for(let d=c+1;d<o.length;d++){let p=o[d],f=p.x-h.x,u=p.y-h.y;if(Math.hypot(f,u)<118){let g=(h.x+p.x)*.5+(r()-.5)*14,m=(h.y+p.y)*.5+(r()-.5)*14;t.beginPath(),t.moveTo(h.x,h.y),t.quadraticCurveTo(g,m,p.x,p.y),t.stroke(),s.beginPath(),s.moveTo(h.x,h.y),s.quadraticCurveTo(g,m,p.x,p.y),s.stroke()}}}let a=new wt(e);a.wrapS=a.wrapT=an,a.repeat.set(42,42),a.colorSpace=lt;let l=new wt(n);return l.wrapS=l.wrapT=an,l.repeat.set(42,42),{map:a,bumpMap:l}}function zy(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#e3dac8",e.fillRect(0,0,256,256);let t=Rl(9911);for(let s=0;s<650;s++){let r=t()*256,o=t()*256;e.fillStyle=t()>.5?"rgba(255,250,240,0.28)":"rgba(125,108,84,0.22)",e.fillRect(r,o,1+t()*14,1+t()*2.5)}e.strokeStyle="rgba(86, 72, 54, 0.35)",e.lineWidth=1;for(let s=0;s<24;s++){let r=t()*256,o=t()*256;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(t()-.5)*44,o+(t()-.5)*18),e.stroke()}let n=new wt(i);return n.wrapS=n.wrapT=an,n.colorSpace=lt,n}function Hy(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(218, 194, 158, 0.72)"),t.addColorStop(.5,"rgba(196, 168, 130, 0.32)"),t.addColorStop(1,"rgba(180, 150, 110, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function Mi(i,e){let t=-3.8*Math.exp(-(i*i)/57600),n=Math.sin(i*.011+e*.008)*1.9+Math.cos(i*.023-e*.019)*1.05+Math.sin(i*.048+e*.052)*.42,s=Math.pow(Math.min(1,Math.abs(i)/920),1.8)*28;return Math.max(-6.5,t+n+s-.8)}function ky({length:i=68,scale:e=1,curveBend:t=.28,seed:n=1}){let s=Rl(n),r=[],o=Math.round(24+s()*8),a=[];for(let b=0;b<=o;b++){let S=b/o,C=(S-.5)*i,M=Math.sin(S*Math.PI*1.65+n)*i*.12*t,y=Math.sin(S*Math.PI)*2.1*e+.55*e;a.push(new U(M,y,C))}let l=new zn(a);for(let b=0;b<o;b++){let S=b/o,C=l.getPoint(S),M=l.getTangent(S).normalize(),y=new Ot().setFromUnitVectors(new U(0,0,1),M),x=Math.sin(Math.pow(S,.72)*Math.PI*.88+.14),L=(.42+x*1.15)*e,A=i/o*.68,I=new Et(L*.88,L,A,9);I.rotateX(Math.PI/2);let N=new st().compose(C,y,new U(1,1,1));I.applyMatrix4(N),r.push(I);let w=(.7+x*2.35)*e,_=new We(L*.34,w,A*.52);_.translate(0,L*.55+w*.45,0),_.applyMatrix4(N),r.push(_);let B=new We(L*2.4,L*.28,A*.4);B.applyMatrix4(N),r.push(B)}let c=Math.round(11+s()*5);for(let b=0;b<c;b++){let S=b/Math.max(1,c-1),C=.36+S*.48,M=l.getPoint(C),y=l.getTangent(C).normalize(),x=new U().crossVectors(new U(0,1,0),y).normalize(),L=new U(0,1,0),A=Math.sin(S*Math.PI*.88+.16),I=(3.4+A*7.6)*e,N=(3.6+A*6.8)*e,w=(.24+A*.3)*e;for(let _ of[-1,1]){let B=s()<.16,G=B?.55+s()*.25:1,O=[],K=6;for(let ee=0;ee<=K;ee++){let Me=ee/K*G,se=Me*Math.PI*.92,J=Math.sin(se)*I+(Me>.65?(Me-.65)*1.4*e:0),ue=(1-Math.cos(se))*N*.58-(Me>.7?(Me-.7)*2.2*e:0),Te=-Math.sin(Me*Math.PI*.8)*1.9*e,Re=M.clone().addScaledVector(x,_*J).addScaledVector(L,ue-.4*e).addScaledVector(y,Te);O.push(Re)}let W=new zn(O),Q=new ii(W,10,w*(B?.9:1),6,!1);r.push(Q)}}let h=l.getPoint(1),d=l.getTangent(1).normalize(),p=new Ot().setFromUnitVectors(new U(0,0,1),d),f=new st().compose(h,p,new U(e,e,e)),u=new $t(3.4,12,9);u.scale(1.15,.82,1.38),u.translate(0,1.9,2.8),u.applyMatrix4(f),r.push(u);for(let b of[-1,1]){let S=new Ki(1.18,.34,6,12,Math.PI*1.35);S.rotateY(b*Math.PI*.48),S.translate(b*3.1,2.35,4.6),S.applyMatrix4(f),r.push(S);let C=new We(.65,.72,4.2);C.translate(b*3.2,1.25,4.2),C.applyMatrix4(f),r.push(C)}let E=new xi(2.8,12.8,8);E.scale(1.1,1,.46),E.rotateX(Math.PI/2),E.translate(0,1.85,11.4),E.applyMatrix4(f),r.push(E);for(let b of[-1,1]){let S=[new U(b*3.1,.45,1.8),new U(b*3.5,.15,7.2),new U(b*2.1,.25,13),new U(b*.45,.45,17.2)],C=new zn(S),M=new ii(C,10,.58,7,!1);M.applyMatrix4(f),r.push(M);for(let y=0;y<7;y++){let x=6.2+y*1.48,L=b*(2.6-y*.28),A=new xi(.24,1.35,5);A.rotateX(Math.PI),A.translate(L,1.05,x),A.applyMatrix4(f),r.push(A);let I=new xi(.2,1.1,5);I.translate(L*1.04,.65,x+.5),I.applyMatrix4(f),r.push(I)}}let g=l.getPoint(.84),m=l.getTangent(.84).normalize(),v=new U().crossVectors(new U(0,1,0),m).normalize();for(let b of[-1,1]){let S=g.clone().addScaledVector(v,b*4.4*e),C=new We(3.2*e,.45*e,4.6*e);C.rotateZ(b*.22),C.translate(S.x,S.y+.3*e,S.z),r.push(C);for(let M=0;M<4;M++){let y=(4.8+(3-M)*1.4)*e,x=new Et(.18*e,.28*e,y,6);x.rotateZ(b*(Math.PI/2-.12)),x.rotateY((M-1.5)*.22),x.translate(S.x+b*(2.2+y*.45),S.y+.12*e,S.z+(M-1.5)*1.15*e),r.push(x)}}return Cl(r)}function Gy(i=42,e=11.5){let t=[],n=new We(.9,1.3,i);n.translate(0,.5,0),t.push(n);let s=14;for(let o=0;o<s;o++){let a=o/(s-1),l=(a-.5)*i,c=Math.sin(a*Math.PI*.9+.15),h=e*.5*c,d=3.5+c*3.4;for(let p of[-1,1]){let f=[new U(0,.6,l),new U(p*h*.68,1.3,l),new U(p*h,d*.58,l),new U(p*h*.92,d,l)],u=new zn(f);t.push(new ii(u,7,.34,5,!1))}}let r=new Et(.32,.52,22,8);return r.rotateZ(.45),r.rotateX(.18),r.translate(2.5,7.2,-3),t.push(r),Cl(t)}function Vy(){let i=[],e=new Et(.22,.26,3.6,7);e.rotateZ(Math.PI/2),i.push(e);for(let t of[-1,1]){let n=new $t(.42,7,6);n.translate(t*1.85,.16,.18),i.push(n);let s=new $t(.38,7,6);s.translate(t*1.85,-.14,-.16),i.push(s)}return Cl(i)}function Wy(){let i=new zn([new U(-2.6,.1,0),new U(-.9,1.15,.3),new U(1.1,1.05,.15),new U(2.8,.05,-.25)]);return new ii(i,9,.21,6,!1)}function Xy(){let i=[],e=new $t(1.15,9,7);e.scale(1,.88,1.25),e.translate(0,.85,0),i.push(e);let t=new We(1.1,.72,1.75);return t.translate(0,.52,1.35),i.push(t),Cl(i)}function Vd({halfMain:i=224}={}){let e=new at;e.name="ProceduralDrySeabedAndSkeletons",e.visible=!1;let{map:t,bumpMap:n}=Oy(),s=zy(),r=Hy(),o=160,a=new Ln(4600,4600,o,o);a.rotateX(-Math.PI/2);let l=a.attributes.position;for(let se=0;se<l.count;se++){let J=l.getX(se),ue=l.getZ(se);l.setY(se,Mi(J,ue))}a.computeVertexNormals();let c=new qe({map:t,bumpMap:n,bumpScale:.45,color:new Le("#ccb592"),roughness:.96,metalness:.02}),h=new Ae(a,c);h.receiveShadow=!0,e.add(h);let d=new qe({map:s,color:new Le("#ebe2cf"),roughness:.82,metalness:.03}),p=new qe({color:new Le("#5d4332"),roughness:.92,metalness:.16}),f=new qe({color:new Le("#8a775e"),roughness:.95,metalness:.04}),u=[{x:48,z:-28,yaw:.62,length:84,scale:1.18,bend:.35,seed:101},{x:-66,z:68,yaw:-2.35,length:76,scale:1.05,bend:-.32,seed:202},{x:88,z:-i+52,yaw:1.48,length:64,scale:.95,bend:.25,seed:303},{x:-84,z:i-46,yaw:-.95,length:68,scale:1,bend:-.28,seed:404},{x:34,z:i+92,yaw:2.15,length:58,scale:.88,bend:.3,seed:505}];for(let se of u){let J=ky({length:se.length,scale:se.scale,curveBend:se.bend,seed:se.seed}),ue=new Ae(J,d),Te=Mi(se.x,se.z)-.6;ue.position.set(se.x,Te,se.z),ue.rotation.y=se.yaw,ue.rotation.z=(se.seed%2===0?1:-1)*.08,ue.castShadow=!0,ue.receiveShadow=!0,e.add(ue)}let E=[{x:-118,z:-92,yaw:.55,roll:.28,len:46,beam:12},{x:132,z:118,yaw:-1.15,roll:-.24,len:38,beam:10.5}];for(let se of E){let J=Gy(se.len,se.beam),ue=new Ae(J,p);ue.position.set(se.x,Mi(se.x,se.z)-.5,se.z),ue.rotation.set(.06,se.yaw,se.roll),ue.castShadow=!0,ue.receiveShadow=!0,e.add(ue)}let g=Rl(40499),m=new It,v=120,b=110,S=46,C=95,M=Vy(),y=Wy(),x=Xy(),L=new Cr(1,1),A=new ln(M,d,v),I=new ln(y,d,b),N=new ln(x,d,S),w=new ln(L,f,C);function _(){let se=(g()-.5)*860,J=24+Math.pow(g(),.7)*290,ue=(g()>.5?1:-1)*J*(g()<.25?.35:1);return Math.abs(ue)<34&&(Math.abs(se-i)<18||Math.abs(se+i)<18)?{x:ue+(ue>=0?38:-38),z:se}:{x:ue,z:se}}for(let se=0;se<v;se++){let{x:J,z:ue}=_(),Te=.75+g()*2.1;m.position.set(J,Mi(J,ue)+.2*Te,ue),m.rotation.set((g()-.5)*.4,g()*Math.PI*2,(g()-.5)*.35),m.scale.setScalar(Te),m.updateMatrix(),A.setMatrixAt(se,m.matrix)}for(let se=0;se<b;se++){let{x:J,z:ue}=_(),Te=.8+g()*2.4;m.position.set(J,Mi(J,ue)+.1*Te,ue),m.rotation.set((g()-.5)*.8,g()*Math.PI*2,(g()-.5)*.6),m.scale.setScalar(Te),m.updateMatrix(),I.setMatrixAt(se,m.matrix)}for(let se=0;se<S;se++){let{x:J,z:ue}=_(),Te=.75+g()*1.9;m.position.set(J,Mi(J,ue)+.15*Te,ue),m.rotation.set((g()-.5)*.5,g()*Math.PI*2,(g()-.5)*.45),m.scale.setScalar(Te),m.updateMatrix(),N.setMatrixAt(se,m.matrix)}for(let se=0;se<C;se++){let{x:J,z:ue}=_(),Te=2.2+g()*8.5,Re=1.1+g()*4.2,X=2.2+g()*7.8;m.position.set(J,Mi(J,ue)+Re*.25,ue),m.rotation.set(g()*.6,g()*Math.PI*2,g()*.6),m.scale.set(Te,Re,X),m.updateMatrix(),w.setMatrixAt(se,m.matrix)}[A,I,N,w].forEach(se=>{se.instanceMatrix.needsUpdate=!0,se.castShadow=!0,se.receiveShadow=!0,e.add(se)});let B=240,G=new Float32Array(B*3),O=[];for(let se=0;se<B;se++){let J=(g()-.5)*650,ue=(g()-.5)*900,Te=1.5+g()*24;O.push({x:J,z:ue,h:Te,speed:12+g()*22,phase:g()*Math.PI*2}),G[se*3]=J,G[se*3+1]=Mi(J,ue)+Te,G[se*3+2]=ue}let K=new dt;K.setAttribute("position",new gt(G,3));let W=new Kt({map:r,color:new Le("#d9be94"),size:16,transparent:!0,opacity:.22,depthWrite:!1}),Q=new cn(K,W);Q.frustumCulled=!1,e.add(Q);function ee(se,J,ue=.4){if(!e.visible)return;let Te=.25+ue*1.9;W.opacity=Math.min(.55,.14+ue*.38),W.size=13+ue*16;let Re=K.attributes.position.array;for(let X=0;X<B;X++){let xe=O[X];xe.x+=xe.speed*Te*se,xe.x>340&&(xe.x=-340);let ke=Mi(xe.x,xe.z)+xe.h+Math.sin(J*1.1+xe.phase)*2.2;Re[X*3]=xe.x,Re[X*3+1]=ke,Re[X*3+2]=xe.z}K.attributes.position.needsUpdate=!0}function Me(){e.traverse(se=>{se.geometry&&se.geometry.dispose()}),t.dispose(),n.dispose(),s.dispose(),r.dispose(),c.dispose(),d.dispose(),p.dispose(),f.dispose(),W.dispose()}return{group:e,update:ee,dispose:Me}}function Wd(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Yy(i){let e=i.index?i.toNonIndexed():i.clone();if(e.getAttribute("normal")||e.computeVertexNormals(),!e.getAttribute("uv")){let t=e.getAttribute("position").count;e.setAttribute("uv",new gt(new Float32Array(t*2),2))}for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function ss(i){let e=i.filter(Boolean).map(Yy);if(!e.length)return new dt;let t=$s(e,!1);for(let n of e)n.dispose();return t}function St(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=new We(i,e,t);return(o||a||l)&&c.applyMatrix4(new st().makeRotationFromEuler(new In(o,a,l))),(n||s||r)&&c.translate(n,s,r),c}function qy(i,e="PACIFIC FREIGHT"){let t=document.createElement("canvas");t.width=512,t.height=128;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,512,128),n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=1;for(let o=16;o<128;o+=16)n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke();for(let o=0;o<512;o+=32)n.beginPath(),n.moveTo(o,0),n.lineTo(o,128),n.stroke();n.fillStyle="rgba(236, 240, 244, 0.78)",n.fillRect(0,96,512,5),n.fillStyle="#7a2119",n.fillRect(0,101,512,27);let s=Wd(i.length*1337);for(let o=0;o<48;o++){let a=s()*512,l=18+s()*64;n.fillStyle=s()>.45?"rgba(138, 66, 30, 0.34)":"rgba(210, 218, 224, 0.16)",n.fillRect(a,4+s()*24,1.5+s()*3.2,l)}n.fillStyle="rgba(242, 246, 250, 0.86)",n.font="700 22px system-ui, sans-serif",n.textAlign="center",n.fillText(e,256,54),n.strokeStyle="rgba(240,245,250,0.75)",n.lineWidth=2,n.beginPath(),n.arc(256,84,7,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(244,84),n.lineTo(268,84),n.stroke();let r=new wt(t);return r.wrapS=an,r.colorSpace=lt,r}function Zy(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle=i,t.fillRect(0,0,256,128);for(let s=0;s<256;s+=8)t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(s,6,3,116),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(s+3,6,2,116);t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,0,256,7),t.fillRect(0,121,256,7),t.fillStyle="rgba(255,255,255,0.72)",t.fillRect(18,22,62,11),t.fillRect(18,37,36,5);let n=new wt(e);return n.colorSpace=lt,n}function hh(i){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);i==="spark"?(n.addColorStop(0,"rgba(255,252,215,1)"),n.addColorStop(.35,"rgba(255,158,44,0.92)"),n.addColorStop(1,"rgba(255,60,10,0)")):i==="splash"?(n.addColorStop(0,"rgba(242,249,255,0.95)"),n.addColorStop(.45,"rgba(220,238,248,0.55)"),n.addColorStop(1,"rgba(200,224,238,0)")):(n.addColorStop(0,"rgba(36,38,44,0.88)"),n.addColorStop(.55,"rgba(56,60,68,0.44)"),n.addColorStop(1,"rgba(70,74,82,0)")),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new wt(e);return s.colorSpace=lt,s}function $y(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(240,248,255,0.72)"),t.addColorStop(.28,"rgba(232,244,252,0.44)"),t.addColorStop(1,"rgba(220,238,248,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(64,4),e.lineTo(124,248),e.lineTo(90,254),e.lineTo(64,66),e.lineTo(38,254),e.lineTo(4,248),e.closePath(),e.fill();let n=new wt(i);return n.colorSpace=lt,n}function Jy({length:i=166,beam:e=26,hullColor:t="#1a2938",lineName:n="FRONTIER MARITIME",seed:s=1,containerMats:r,sharedMats:o}){let a=Wd(s),l=new at,c=[],h=[],d=[],p=[],f=[],u=[],E=i*.5,g=i*.62;c.push(St(e,6.4,g,0,-2,-4)),h.push(St(e,9.6,g,0,5.8,-4));let m=g*.5-4,v=E-m,b=7;for(let X=0;X<b;X++){let xe=(X+.5)/b,ke=v/b+.6,Ie=m+xe*v,Fe=e*Math.max(.11,1-Math.pow(xe,1.3)),z=e*Math.max(.18,1-Math.pow(xe,1.9)),Y=Math.pow(xe,1.5)*3.6;c.push(St(Fe,6.2,ke,0,-2,Ie)),h.push(St(z,9.6+Y,ke,0,5.8+Y*.5,Ie))}let S=new $t(3.4,12,8);S.scale(.82,.88,2.35),S.translate(0,-2.5,E+1.8),c.push(S);for(let X of[-1,1])f.push(St(1.1,2.4,1.8,X*(e*.34),9.6,m+v*.55,0,X*.28,0)),f.push(St(.5,1.8,1.2,X*(e*.35),8.2,m+v*.55));h.push(St(e*.72,3.2,.85,0,14,m+3.5,.22,0,0));let C=-g*.5-4,M=Math.abs(-E-C);for(let X=0;X<4;X++){let xe=(X+.5)/4,ke=C-xe*M,Ie=e*(1-xe*.26);c.push(St(Ie*.88,5.6,M/4+.7,0,-1.8,ke)),h.push(St(Ie,9.6,M/4+.7,0,5.8,ke))}d.push(St(e-.8,.7,g+M,0,10.6,-10)),d.push(St(e*.68,1.2,v*.76,0,12.2,m+v*.38));for(let X of[-1,1])h.push(St(.7,1.65,g,X*(e*.5-.35),11.4,-4)),p.push(St(.2,1.1,g,X*(e*.5-.2),12.6,-4));let y=-E*.42;p.push(St(e*.78,7.2,19.5,0,14.2,y)),p.push(St(e*.72,6.8,16.5,0,21.2,y-.6)),p.push(St(e*.68,4.4,13.5,0,26.8,y-1));for(let X of[14.8,18.2,21.8,25])f.push(St(e*.79,.72,.4,0,X,y+(X<19?9.75:7.65)));p.push(St(e+6.4,3.3,5.2,0,30.4,y+4.4)),f.push(St(e+6.55,1.55,5.4,0,30.75,y+4.5));for(let X of[-1,1]){let xe=new Et(1.15,1.15,7.2,8);xe.rotateX(Math.PI/2),xe.scale(1,.85,1),xe.translate(X*(e*.44),17.8,y+1),u.push(xe),p.push(St(1.8,.35,.35,X*(e*.4),19.2,y-1.4)),p.push(St(1.8,.35,.35,X*(e*.4),19.2,y+3.4))}h.push(St(5.2,11.4,7.4,0,31.8,y-5.2)),f.push(St(3.8,2.4,5.8,0,38.2,y-5.2)),p.push(St(1.05,10.5,1.05,0,36.8,y+3.4)),p.push(St(8.2,.45,.55,0,39.2,y+3.4));let x=r.map(()=>[]),L=[];for(let X=y+18.5;X<m-4;X+=13.6)L.push(X);for(let X=y-17.5;X>-E+10;X-=13.6)L.push(X);let A=2.55,I=2.65,N=12.2,w=Math.max(5,Math.floor((e-3.2)/(A+.22)));for(let X of L){d.push(St(e-2.4,4.8,.65,0,13.2,X-6.8));for(let xe=0;xe<w;xe++){let ke=(xe-(w-1)*.5)*(A+.22),Ie=X>m-22?4:5,Fe=2+Math.floor(a()*(Ie-1));for(let z=0;z<Fe;z++){let Y=11+(z+.5)*(I+.06),R=Math.floor(a()*x.length);x[R].push(St(A,I,N,ke,Y,X))}}}for(let X of[m-16,y+32])p.push(St(1.6,17.5,1.6,0,19.2,X)),p.push(St(.95,.95,20,0,27.6,X+9,-.32,0,0));let _=qy(t,n),B=new qe({map:_,roughness:.66,metalness:.36}),G=new Ae(ss(c),o.hullRed),O=new Ae(ss(h),B),K=new Ae(ss(d),o.deckSteel),W=new Ae(ss(p),o.superWhite),Q=new Ae(ss(f),o.darkSteel),ee=new Ae(ss(u),o.lifeboatOrange);[G,O,K,W,Q,ee].forEach(X=>{X.castShadow=!0,X.receiveShadow=!0,l.add(X)}),x.forEach((X,xe)=>{if(!X.length)return;let ke=new Ae(ss(X),r[xe]);ke.castShadow=!0,ke.receiveShadow=!0,l.add(ke)});let Me=new Ae(new We(5.6,.45,.5),o.superWhite);Me.position.set(0,42.3,y+3.4),l.add(Me);let se=new Ae(new $t(.68,8,6),o.portRed);se.position.set(-(e*.5+3),31,y+4.8),l.add(se);let J=new Ae(new $t(.68,8,6),o.stbdGreen);J.position.set(e*.5+3,31,y+4.8),l.add(J);let ue=new Ae(new $t(.75,8,6),o.mastWhite);ue.position.set(0,43.2,y+3.4),l.add(ue);let Te=new Ln(e*1.6,i*1.45);Te.rotateX(-Math.PI/2),Te.translate(0,.4,-i*.22);let Re=new Ae(Te,o.wakeFoam);return l.add(Re),{ship:l,radarScanner:Me,length:i,beam:e,hullMat:B,hullTex:_}}function Xd({halfMain:i=224,deckWidth:e=38}={}){let t=new at;t.name="ProceduralCargoShips";let n=$y(),s=hh("smoke"),r=hh("spark"),o=hh("splash"),a={hullRed:new qe({color:"#7f231c",roughness:.78,metalness:.22}),deckSteel:new qe({color:"#434c54",roughness:.85,metalness:.35}),superWhite:new qe({color:"#e8ebef",roughness:.56,metalness:.14}),darkSteel:new qe({color:"#151c24",roughness:.32,metalness:.76}),lifeboatOrange:new qe({color:"#e85d1a",roughness:.42,metalness:.12}),crateWood:new qe({color:"#9c7448",roughness:.88,metalness:.05}),portRed:new qe({color:"#ff3b30",emissive:"#ff261b",emissiveIntensity:3.4}),stbdGreen:new qe({color:"#34d399",emissive:"#10b981",emissiveIntensity:3.4}),mastWhite:new qe({color:"#fff7e0",emissive:"#ffdf9e",emissiveIntensity:3.2}),wakeFoam:new Ls({map:n,transparent:!0,opacity:.55,depthWrite:!1})},c=["#c43427","#1e5d9e","#0d8594","#d9731e","#2b7a4b","#b88a28"].map(R=>Zy(R)),h=c.map(R=>new qe({map:R,roughness:.66,metalness:.36})),d=[{id:"vessel-alpha",line:"PACIFIC TITAN",zLane:-52,xStart:-460,dir:1,speed:12.5,length:170,beam:26.5,hull:"#19293b",seed:11},{id:"vessel-beta",line:"NORTHSTAR LINE",zLane:78,xStart:420,dir:-1,speed:11,length:158,beam:24.5,hull:"#26333d",seed:22},{id:"vessel-gamma",line:"ATLAS CARGO",zLane:-138,xStart:180,dir:1,speed:10.2,length:150,beam:23.5,hull:"#1b332c",seed:33}],p=[],f=[],u=[];for(let R of d){let H=Jy({length:R.length,beam:R.beam,hullColor:R.hull,lineName:R.line,seed:R.seed,containerMats:h,sharedMats:a});f.push(H.hullMat),u.push(H.hullTex),t.add(H.ship),p.push({...R,mesh:H.ship,radarScanner:H.radarScanner,x:R.xStart,z:R.zLane,y:0,yaw:R.dir>0?Math.PI/2:-Math.PI/2,targetYaw:R.dir>0?Math.PI/2:-Math.PI/2,pitch:0,roll:0,state:"cruising",targetImpactZ:R.zLane,wedgeX:0,wedgeZ:0,wedgeRoll:0,slewDir:1,slewProgress:0,vx:0,vz:0})}let E=[],g=new We(2.6,2.7,12),m=new We(3.2,2.5,4.2);for(let R=0;R<14;R++){let H=R>=10,ie=new Ae(H?m:g,H?a.crateWood:h[R%h.length]);ie.castShadow=!0,ie.receiveShadow=!0,ie.visible=!1,t.add(ie),E.push({mesh:ie,isCrate:H,halfW:H?1.6:1.3,halfH:H?1.25:1.35,halfL:H?2.1:6,radius:H?2.1:4.2,active:!1,inWater:!1,onBridge:!1,settled:!1,delay:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,pitch:0,yaw:0,roll:0,vpitch:0,vyaw:0,vroll:0,splashed:!1})}let v=95,b=new Float32Array(v*3),S=Array.from({length:v},(R,H)=>({phase:H/v%1,speed:.18+H%7*.035,rad:3.5+H%9*1.4,ang:H*1.7})),C=new dt;C.setAttribute("position",new gt(b,3));let M=new Kt({map:s,size:28,transparent:!0,opacity:0,depthWrite:!1}),y=new cn(C,M);y.frustumCulled=!1,t.add(y);let x=130,L=new Float32Array(x*3),A=Array.from({length:x},()=>({vx:0,vy:0,vz:0,life:0})),I=new dt;I.setAttribute("position",new gt(L,3));let N=new Kt({map:r,size:5.5,transparent:!0,opacity:0,depthWrite:!1,blending:Qi}),w=new cn(I,N);w.frustumCulled=!1,t.add(w);let _=90,B=new Float32Array(_*3),G=Array.from({length:_},()=>({vx:0,vy:0,vz:0,life:0})),O=new dt;O.setAttribute("position",new gt(B,3));let K=new Kt({map:o,size:16,transparent:!0,opacity:0,depthWrite:!1}),W=new cn(O,K);W.frustumCulled=!1,t.add(W);let Q=null,ee=null,Me=!0,se=24,J=null;function ue(R){Q=R}function Te(R){J=R}function Re(R){Me=!!R}function X(R,H,ie){let pe=0;for(let Z=0;Z<_&&pe<26;Z++){if(G[Z].life>.05)continue;let te=Math.random()*Math.PI*2,_e=4+Math.random()*11;B[Z*3]=R+(Math.random()-.5)*4,B[Z*3+1]=H+1,B[Z*3+2]=ie+(Math.random()-.5)*4,G[Z]={vx:Math.cos(te)*_e,vy:10+Math.random()*14,vz:Math.sin(te)*_e,life:.9+Math.random()*.7},pe++}O.attributes.position.needsUpdate=!0,K.opacity=.85}function xe(R=null){if(!Q)return null;Ie();let H=p[0],ie=(Q.params.mainSpan||i*2)*.5,pe=R!==null?Math.max(-(ie-48),Math.min(ie-48,R)):(Math.random()-.5)*(ie*1.32),Z=Math.random()<.5?-1:1;return H.dir=-Z,H.targetImpactZ=pe,H.z=pe,H.x=Z*(H.length*.5+148),H.yaw=H.dir>0?Math.PI/2:-Math.PI/2,H.targetYaw=H.yaw,H.slewDir=Math.random()<.5?1:-1,H.slewProgress=0,H.state="charging",H.speed=27.5,{shipId:H.id,targetZ:Math.round(pe),approachSide:Z}}function ke(R,H,ie){if(!Q)return;let pe=Q.params.deckWidth*.5,Z=Q.getDeckY(H,"top"),te=-ie;E.forEach((_e,me)=>{_e.active=!0,_e.inWater=!1,_e.settled=!1,_e.splashed=!1,_e.onBridge=!0,_e.delay=me*.095;let Be=6.5+me%4*2.85,F=(me-6.5)*3.8+R.slewDir*me*.9;_e.x=ie*(pe+3.5+me%3*1.8),_e.y=Z+Be,_e.z=H+F*.65;let be=me===9||me===13?22+me%3*4:7.5+me%5*3.4;_e.vx=te*be,_e.vy=2.5+me%4*2.4,_e.vz=R.slewDir*(3.2+me%4*2.1)+(me%2===0?1:-1)*2.4,_e.pitch=(me%3-1)*.25,_e.yaw=me*.67%Math.PI,_e.roll=te*(.28+me%3*.16),_e.vpitch=(me%2===0?1:-1)*(1.2+me%3*.7),_e.vyaw=R.slewDir*(1.5+me%4*.55),_e.vroll=te*(2.2+me%3*.95),_e.mesh.visible=!1});for(let _e=0;_e<x;_e++){let me=Math.random()*Math.PI*2,Be=9+Math.random()*28;L[_e*3]=ie*pe,L[_e*3+1]=Z-1.5+Math.random()*5,L[_e*3+2]=H+(Math.random()-.5)*16,A[_e]={vx:te*(6+Math.random()*19)+Math.cos(me)*Be*.4,vy:6+Math.random()*17,vz:Math.sin(me)*Be*.75+R.slewDir*8,life:.8+Math.random()*1.25}}I.attributes.position.needsUpdate=!0,N.opacity=1}function Ie(){ee=null,M.opacity=0,N.opacity=0,K.opacity=0,E.forEach(R=>{R.active=!1,R.settled=!1,R.inWater=!1,R.mesh.visible=!1}),p.forEach((R,H)=>{let ie=d[H];R.state="cruising",R.dir=ie.dir,R.speed=ie.speed,R.x=ie.xStart,R.z=ie.zLane,R.yaw=ie.dir>0?Math.PI/2:-Math.PI/2,R.targetYaw=R.yaw,R.wedgeRoll=0,R.slewProgress=0})}function Fe(){if(!ee)return[];let R=(Q?.params.deckWidth||e)*.5,H=[];for(let ie of E){if(!ie.active||ie.delay>0||ie.inWater||!ie.onBridge||Math.abs(ie.x)>R+1)continue;let pe=ie.halfW+Math.abs(Math.sin(ie.yaw))*(ie.halfL-ie.halfW),Z=ie.halfW+Math.abs(Math.cos(ie.yaw))*(ie.halfL-ie.halfW);H.push({deck:"top",x:ie.x,z:ie.z,minX:ie.x-pe,maxX:ie.x+pe,zStart:ie.z-Z,zEnd:ie.z+Z})}return H}function z(R,H,ie,pe,Z=null){if(!t.visible||!ie)return{cameraShake:0,impactAlert:null};let te=(Q?.params.deckWidth||e)*.5,_e=(Q?.params.mainSpan||i*2)*.5;Me&&!ee&&ie.uniforms.uIntensity.value>.78&&ie.uniforms.uWaterLevel.value>22&&(se-=R,se<=0&&(xe(),se=50));for(let re of p){if(re.radarScanner&&(re.radarScanner.rotation.y+=R*2.4),re.state==="cruising")re.x+=re.dir*re.speed*R,re.x>820&&(re.x=-820),re.x<-820&&(re.x=820),Math.abs(re.z)>_e-32&&(re.z=Math.sign(re.z)*(_e-45));else if(re.state==="charging"){re.x+=re.dir*re.speed*R;let ae=re.x+re.dir*(re.length*.5),fe=-re.dir,Ee=fe*(te+1.2);if(re.dir>0?ae>=Ee:ae<=Ee){re.state="wedged";let de=(.76+Math.random()*.24)*re.slewDir*fe;re.targetYaw=re.yaw+de,re.wedgeX=Ee-re.dir*(re.length*.43),re.wedgeZ=re.z,re.slewProgress=0,re.wedgeRoll=fe*.23;let oe=Q?Q.getDeckY(re.z,"top"):54;ee={ship:re,z:re.z,sideSign:fe,xEdge:fe*te,deckY:oe,shake:1,smokeAlpha:.86,triggeredFailure:!1,elapsedSinceHit:0},ke(re,re.z,fe),J&&J({z:re.z,sideSign:fe,shipId:re.id})}}else if(re.state==="wedged"){re.slewProgress=Math.min(1,re.slewProgress+R*.42);let ae=1-Math.pow(1-re.slewProgress,3),fe=re.dir>0?Math.PI/2:-Math.PI/2;re.yaw=fe+(re.targetYaw-fe)*ae;let Ee=-re.dir,k=Math.sin(re.yaw),de=Math.cos(re.yaw),oe=Ee*(te-4.5);re.x=oe-k*(re.length*.44)+Math.sin(H*1.9)*.4,re.z=re.wedgeZ+re.slewDir*ae*18-de*(re.length*.14)*ae;let Ce=Ee*(.24-.08*ae)+Math.sin(H*1.35)*.035;re.wedgeRoll+=(Ce-re.wedgeRoll)*Math.min(1,R*3.5)}let be=Math.sin(re.yaw),Oe=Math.cos(re.yaw),ne=re.length*.38,V=re.beam*.45,ge=ie.sampleWaveHeight(re.x+be*ne,re.z+Oe*ne),j=ie.sampleWaveHeight(re.x-be*ne,re.z-Oe*ne),P=ie.sampleWaveHeight(re.x-Oe*V,re.z+be*V),T=ie.sampleWaveHeight(re.x+Oe*V,re.z-be*V),q=(ge+j+P+T)*.25,ve=re.state==="cruising"&&Math.abs(re.x)<te+re.length*.55?Math.min(q-1.2,(Q?.deckUndersideTowerY||44)-24):q-1.4,ce=Math.atan2(j-ge,ne*2)*.85,we=Math.atan2(T-P,V*2)*.92+re.wedgeRoll,Se=1-Math.exp(-R*4.5);re.y+=(ve-re.y)*Se,re.pitch+=(ce-re.pitch)*Se,re.roll+=(we-re.roll)*Se,re.mesh.position.set(re.x,re.y,re.z),re.mesh.rotation.order="YXZ",re.mesh.rotation.y=re.yaw,re.mesh.rotation.x=re.pitch,re.mesh.rotation.z=re.roll}let me=0;if(ee){ee.elapsedSinceHit+=R,ee.shake=Math.max(0,ee.shake-R*.58),me=ee.shake;for(let ne=0;ne<E.length;ne++){let V=E[ne];if(!V.active)continue;if(V.delay>0){V.delay-=R,V.delay<=0&&(V.mesh.visible=!0);continue}let ge=Q?Q.getDeckY(V.z,"top"):ee.deckY,j=Z?Z.sampleRoadAt(V.z,V.x,"top"):null,P=j?.inGap||!1,T=j?j.y:ge,q=j?j.roll:0,ve=Math.abs(V.x)<=te+.6&&!P;if(V.onBridge=ve&&!V.inWater&&V.y>=T-2,V.inWater){let Se=ie.sampleWaveHeight(V.x,V.z);V.vy+=((Se-.35-V.y)*9.5-V.vy*2.8)*R,V.vx*=Math.exp(-R*1.4),V.vz*=Math.exp(-R*1.4),V.x+=V.vx*R,V.y+=V.vy*R,V.z+=V.vz*R,V.pitch+=(Math.sin(H*1.7+ne)*.14-V.pitch)*Math.min(1,R*3),V.roll+=(Math.cos(H*1.4+ne)*.18-V.roll)*Math.min(1,R*3),V.mesh.position.set(V.x,V.y,V.z),V.mesh.rotation.set(V.pitch,V.yaw,V.roll);continue}V.vy-=21.5*R,V.onBridge&&Math.abs(q)>.08&&(V.vx+=-Math.sin(q)*14.5*R,V.settled=!1),V.settled||(V.x+=V.vx*R,V.y+=V.vy*R,V.z+=V.vz*R,V.pitch+=V.vpitch*R,V.yaw+=V.vyaw*R,V.roll+=V.vroll*R);let ce=T+V.halfH;if(V.onBridge&&V.y<=ce){V.y=ce,Math.abs(V.vy)>2.4?(V.vy=-V.vy*.24,V.vx*=.62,V.vz*=.62,V.vpitch*=.35,V.vyaw*=.48,V.vroll*=.35,ee.shake=Math.max(ee.shake,.22)):(V.vy=0,V.vx*=Math.exp(-R*5.8),V.vz*=Math.exp(-R*5.8),V.vpitch*=Math.exp(-R*9),V.vyaw*=Math.exp(-R*7),V.vroll*=Math.exp(-R*9),V.pitch*=Math.exp(-R*9),V.roll*=Math.exp(-R*9),Math.hypot(V.vx,V.vz)<.18&&Math.abs(q)<.08&&(V.settled=!0));let Se=te-1.6;Math.abs(V.x)>Se&&Math.abs(V.vx)<13&&(V.x=Math.sign(V.x)*Se,V.vx*=-.25)}let we=ie.sampleWaveHeight(V.x,V.z);if(!V.onBridge&&V.y<=we+.5&&(V.inWater=!0,V.y=we,V.vy*=.2,V.splashed||(V.splashed=!0,X(V.x,we,V.z))),V.onBridge)for(let Se=ne+1;Se<E.length;Se++){let ae=E[Se];if(!ae.active||ae.delay>0||!ae.onBridge||ae.inWater||Math.abs(V.y-ae.y)>2.4)continue;let fe=ae.x-V.x,Ee=ae.z-V.z,k=Math.hypot(fe,Ee),de=(V.radius+ae.radius)*.56;if(k>.001&&k<de){let oe=(de-k)*.5,Ce=fe/k,Pe=Ee/k;V.x-=Ce*oe,V.z-=Pe*oe,ae.x+=Ce*oe,ae.z+=Pe*oe,V.vx-=Ce*1.4,V.vz-=Pe*1.4,ae.vx+=Ce*1.4,ae.vz+=Pe*1.4}}if(V.onBridge&&pe){let Se=pe.transformPoint(V.x,V.y,V.z);V.mesh.position.set(Se.x,Se.y,Se.z),V.mesh.rotation.order="YXZ",V.mesh.rotation.y=V.yaw,V.mesh.rotation.x=V.pitch+(j?-Math.atan(j.pitchSlope):0),V.mesh.rotation.z=Se.sway.roll+q+V.roll}else V.mesh.position.set(V.x,V.y,V.z),V.mesh.rotation.set(V.pitch,V.yaw,V.roll)}let re=pe?pe.transformPoint(ee.xEdge,ee.deckY,ee.z):{x:ee.xEdge,y:ee.deckY,z:ee.z},be=pe?10+pe.getState().intensity*36:16;M.opacity=ee.smokeAlpha*.6;let Oe=C.attributes.position.array;for(let ne=0;ne<v;ne++){let V=S[ne],ge=(V.phase+H*V.speed)%1;Oe[ne*3]=re.x+Math.cos(V.ang+H*.4)*V.rad*(.4+ge)+ge*be,Oe[ne*3+1]=re.y-2+ge*48,Oe[ne*3+2]=re.z+Math.sin(V.ang+H*.3)*V.rad*(.4+ge)}if(C.attributes.position.needsUpdate=!0,N.opacity>.01){let ne=0,V=I.attributes.position.array;for(let ge=0;ge<x;ge++){let j=A[ge];j.life>0&&(j.life-=R,j.vy-=18*R,V[ge*3]+=j.vx*R,V[ge*3+1]+=j.vy*R,V[ge*3+2]+=j.vz*R,ne++)}I.attributes.position.needsUpdate=!0,N.opacity=ne>0?Math.min(1,ne/(x*.45)):0}if(K.opacity>.01){let ne=0,V=O.attributes.position.array;for(let ge=0;ge<_;ge++){let j=G[ge];j.life>0&&(j.life-=R,j.vy-=22*R,V[ge*3]+=j.vx*R,V[ge*3+1]+=j.vy*R,V[ge*3+2]+=j.vz*R,ne++)}O.attributes.position.needsUpdate=!0,K.opacity=ne>0?Math.min(.85,ne/18):0}}let Be=p.find(re=>re.state==="charging"),F=ee?{type:"wedged",z:Math.round(ee.z),sideSign:ee.sideSign}:Be?{type:"incoming",z:Math.round(Be.z),distM:Math.round(Math.abs(Be.x)-Be.length*.5)}:null;return{cameraShake:me,impactAlert:F}}function Y(){t.traverse(R=>{R.geometry&&R.geometry.dispose()}),Object.values(a).forEach(R=>R.dispose()),f.forEach(R=>R.dispose()),u.forEach(R=>R.dispose()),h.forEach(R=>R.dispose()),c.forEach(R=>R.dispose()),n.dispose(),s.dispose(),r.dispose(),o.dispose(),M.dispose(),N.dispose(),K.dispose()}return{root:t,ships:p,cargoItems:E,setBridge:ue,setOnSmashImpact:Te,setAutoRogue:Re,triggerShipSmash:xe,clearWreck:Ie,getActiveRoadBlockers:Fe,getActiveImpact:()=>ee,update:z,dispose:Y}}var Js={clear:{label:"Clear",rain:0,snow:0,mist:.06,fogColor:null},rain:{label:"Rain",rain:.58,snow:0,mist:.36,fogColor:7306376},storm:{label:"Downpour",rain:1,snow:0,mist:.68,fogColor:5134692},snow:{label:"Snow",rain:0,snow:.62,mist:.44,fogColor:12766422},blizzard:{label:"Blizzard",rain:0,snow:1,mist:.84,fogColor:13687522}};function Ky(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function jy(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,28);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(236,244,252,0.75)"),t.addColorStop(1,"rgba(220,235,248,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wt(i);return n.colorSpace=lt,n}function Qy(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=[[128,68,66,.34],[76,72,52,.3],[180,70,50,.3],[108,56,44,.25],[152,58,42,.25]];for(let[s,r,o,a]of t){let l=e.createRadialGradient(s,r,o*.1,s,r,o);l.addColorStop(0,`rgba(232,238,244,${a})`),l.addColorStop(.55,`rgba(216,225,234,${a*.52})`),l.addColorStop(1,"rgba(205,216,226,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}let n=new wt(i);return n.colorSpace=lt,n}function Yd(){let i=new at;i.name="ProceduralWeatherFX";let e=Ky(7731),t=3200,n=190,s=115,r=Array.from({length:t},()=>({x:(e()-.5)*n,y:(e()-.5)*s,z:(e()-.5)*n,speed:48+e()*26,len:1.8+e()*1.6})),o=new Float32Array(t*6),a=new dt;a.setAttribute("position",new gt(o,3));let l=new Us({color:new Le("#c8dce8"),transparent:!0,opacity:0,depthWrite:!1}),c=new wr(a,l);c.frustumCulled=!1,c.visible=!1,i.add(c);let h=3e3,d=200,p=115,f=Array.from({length:h},()=>({x:(e()-.5)*d,y:(e()-.5)*p,z:(e()-.5)*d,fallSpeed:3.4+e()*3.8,phase:e()*Math.PI*2,swirlFreq:.9+e()*1.4})),u=new Float32Array(h*3),E=new dt;E.setAttribute("position",new gt(u,3));let g=jy(),m=new Kt({map:g,color:new Le("#f2f7fc"),size:1.15,transparent:!0,opacity:0,depthWrite:!1}),v=new cn(E,m);v.frustumCulled=!1,v.visible=!1,i.add(v);let b=Qy(),S=new Ci({map:b,color:new Le("#cbd5df"),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),C=56,M=[];for(let G=0;G<C;G++){let O=new $i(S),W=(G/(C-1)*2-1)*510+(e()-.5)*28,Q=(e()-.5)*68,ee=-4+e()*24,Me=46+e()*58;O.scale.set(Me*1.85,Me*.72,1),O.visible=!1,i.add(O),M.push({sprite:O,x:Q,z:W,hOff:ee,driftSpeed:4.5+e()*7.5,phase:e()*Math.PI*2})}let y="clear",x={rain:0,snow:0,mist:.06},L={rain:0,snow:0,mist:.06},A=new Le(12164484),I=!1;function N(G){y=G;let O=Js[G]||Js.clear;L.rain=O.rain,L.snow=O.snow,L.mist=O.mist,O.fogColor!==null?(A.setHex(O.fogColor),I=!0):I=!1}function w(G){L.mist=Math.max(0,Math.min(1,Number(G)||0))}function _(G,O,K,W,Q=.4,ee=12164484,Me=38e-5){let se=1-Math.exp(-G*2.2);if(x.rain+=(L.rain-x.rain)*se,x.snow+=(L.snow-x.snow)*se,x.mist+=(L.mist-x.mist)*se,x.rain>.015){c.visible=!0,l.opacity=Math.min(.62,x.rain*.58);let X=6+Q*34,xe=n*.5,ke=s*.5,Ie=a.attributes.position.array;for(let Fe=0;Fe<t;Fe++){let z=r[Fe];z.y-=z.speed*(.7+x.rain*.55)*G,z.x+=X*G;let Y=z.x-K.x,R=z.y-K.y,H=z.z-K.z;Y>xe?z.x-=n:Y<-xe&&(z.x+=n),R<-ke?z.y+=s:R>ke&&(z.y-=s),H>xe?z.z-=n:H<-xe&&(z.z+=n);let ie=z.len*(.7+x.rain*.55),pe=-(X/z.speed)*ie,Z=Fe*6;Ie[Z]=z.x,Ie[Z+1]=z.y,Ie[Z+2]=z.z,Ie[Z+3]=z.x+pe,Ie[Z+4]=z.y+ie,Ie[Z+5]=z.z}a.attributes.position.needsUpdate=!0}else c.visible=!1;if(x.snow>.015){v.visible=!0,m.opacity=Math.min(.88,x.snow*.85),m.size=.85+x.snow*.7;let X=3+Q*26,xe=d*.5,ke=p*.5,Ie=E.attributes.position.array;for(let Fe=0;Fe<h;Fe++){let z=f[Fe];z.y-=z.fallSpeed*(.7+x.snow*.65)*G,z.x+=(X+Math.sin(O*z.swirlFreq+z.phase)*3.8)*G,z.z+=Math.cos(O*z.swirlFreq*.8+z.phase)*2.6*G,z.x-K.x>xe?z.x-=d:z.x-K.x<-xe&&(z.x+=d),z.y-K.y<-ke?z.y+=p:z.y-K.y>ke&&(z.y-=p),z.z-K.z>xe?z.z-=d:z.z-K.z<-xe&&(z.z+=d),Ie[Fe*3]=z.x,Ie[Fe*3+1]=z.y,Ie[Fe*3+2]=z.z}E.attributes.position.needsUpdate=!0}else v.visible=!1;let J=Math.max(0,(x.mist-.14)/.86);if(J>.01){S.opacity=J*.42;let X=new Le(ee);I&&X.lerp(A,Math.min(.75,J*.85)),S.color.copy(X);let xe=.35+Q*2.2;for(let ke=0;ke<M.length;ke++){let Ie=M[ke];Ie.sprite.visible=!0,Ie.x+=Ie.driftSpeed*xe*G,Ie.x>65&&(Ie.x=-65);let Fe=W?W.getDeckY(Ie.z,"top"):54;Ie.sprite.position.set(Ie.x,Fe+Ie.hOff+Math.sin(O*.45+Ie.phase)*2.2,Ie.z)}}else for(let X=0;X<M.length;X++)M[X].sprite.visible=!1;W?.mats?.asphalt&&(W.mats.asphalt.roughness=Math.max(.32,.92-x.rain*.56+x.snow*.06),W.mats.asphalt.metalness=.05+x.rain*.22);let ue=Math.pow(x.mist,1.75)*.0044,Te=Me+ue,Re=new Le(ee);return I&&Re.lerp(A,Math.min(.82,Math.max(x.rain,x.snow,J)*.85)),{effectiveFogDensity:Te,effectiveFogColor:Re,rain:x.rain,snow:x.snow,mist:x.mist,preset:y}}function B(){a.dispose(),l.dispose(),E.dispose(),m.dispose(),g.dispose(),S.dispose(),b.dispose()}return{root:i,setPreset:N,setMistLevel:w,getPreset:()=>y,update:_,dispose:B}}function qd(i){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);i==="spark"?(n.addColorStop(0,"rgba(255,252,220,1)"),n.addColorStop(.35,"rgba(255,168,52,0.92)"),n.addColorStop(1,"rgba(255,60,12,0)")):(n.addColorStop(0,"rgba(244,250,255,0.95)"),n.addColorStop(.45,"rgba(218,236,248,0.58)"),n.addColorStop(1,"rgba(195,220,238,0)")),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new wt(e);return s.colorSpace=lt,s}var ao=class{constructor({startPos:e,endPos:t,segCount:n,radius:s,pinStart:r=!1,sideSign:o=1,isMain:a=!1}){this.segCount=n,this.radius=s,this.pinStart=r,this.sideSign=o,this.isMain=a,this.alive=!0,this.age=0,this.nodes=[],this.prev=[];let l=Math.max(1,e.distanceTo(t));this.segLen=l/n;for(let c=0;c<=n;c++){let h=c/n,d=new U().lerpVectors(e,t,h);this.nodes.push(d.clone());let p=d.clone();if(a){let f=Math.pow(h,1.4);p.x-=o*(.35+f*1.4),p.y-=f*.65,p.z+=Math.sign(t.z-e.z)*f*1.2}else p.x-=o*(.35+Math.sin(h*Math.PI)*.95),p.y+=(1-h)*.45,p.z-=(Math.random()-.5)*.6;this.prev.push(p)}}update(e,t,n,s,r){if(!this.alive)return;this.age+=e;let o=Math.min(.028,e),a=this.isMain?-34:-30,l=this.sideSign*(3+n*14),c=.986,h=this.pinStart?1:0;for(let p=h;p<=this.segCount;p++){let f=this.nodes[p],u=this.prev[p],E=(f.x-u.x)*c,g=(f.y-u.y)*c,m=(f.z-u.z)*c;f.y<=s+.5&&(E*=.86,g*=.72,m*=.86),u.copy(f);let v=Math.sin(t*5.4+p*.75)*(1.2+n*4.5);f.x+=E+(l+v)*o*o,f.y+=g+a*o*o,f.z+=m+Math.cos(t*4.2+p)*2.2*o*o;let b=this.isMain?s-3:s-12;f.y<b&&(!this.splashed&&p>=this.segCount-1&&r&&(this.splashed=!0,r(f.x,s,f.z,this.isMain?1:.45)),f.y=b)}let d=new U;for(let p=0;p<5;p++)for(let f=0;f<this.segCount;f++){let u=this.nodes[f],E=this.nodes[f+1];d.subVectors(E,u);let g=d.length();if(g<1e-4)continue;let m=(g-this.segLen)/g;f===0&&this.pinStart?E.addScaledVector(d,-m):(u.addScaledVector(d,m*.5),E.addScaledVector(d,-m*.5))}!this.pinStart&&this.nodes[0].y<=s-10.5&&this.age>3.5&&(this.alive=!1)}};function Zd(){let i=new at;i.name="BridgeFailureSystem";let e=new Et(1,1,1,8),t=new qe({color:"#bfc6ce",roughness:.36,metalness:.78}),n=new qe({color:"#b83c24",roughness:.46,metalness:.58}),s=280,r=96,o=new ln(e,t,s),a=new ln(e,n,r);o.frustumCulled=!1,a.frustumCulled=!1,o.count=0,a.count=0,i.add(o,a);let l=qd("spark"),c=qd("splash"),h=180,d=new Float32Array(h*3),p=Array.from({length:h},()=>({vx:0,vy:0,vz:0,life:0})),f=new dt;f.setAttribute("position",new gt(d,3));let u=new Kt({map:l,size:5.5,transparent:!0,opacity:0,depthWrite:!1,blending:Qi}),E=new cn(f,u);E.frustumCulled=!1,i.add(E);let g=240,m=new Float32Array(g*3),v=Array.from({length:g},()=>({vx:0,vy:0,vz:0,life:0})),b=new dt;b.setAttribute("position",new gt(m,3));let S=new Kt({map:c,color:new Le("#e2f0fa"),size:24,transparent:!0,opacity:0,depthWrite:!1}),C=new cn(b,S);C.frustumCulled=!1,i.add(C);let M=null,y=[],x=[],L=[],A=[],I=[],N=new Set,w=new Set,_={mode:"intact",elapsed:0,autoRandomFail:!1,autoTimer:18,shipTriggersFailure:!0,snapOriginBay:-1,snapSide:1,snapZ:0,unzipRadius:0,unzipTimer:0,mainCableSnapped:!1,snappedBaySet:new Set,splitBayIdx:-1,splitZ:0,southAngle:0,northAngle:0,southVel:0,northVel:0,southTargetAngle:.56,northTargetAngle:.62,southRoll:0,northRoll:0,southSplashed:!1,northSplashed:!1,cameraShake:0,statusText:""},B=[],G=new It,O=new st().makeScale(0,0,0),K=new U(0,1,0),W=new U,Q=new U,ee=new Ot,Me=new U,se=new st;function J(Z){if(z(),M=Z,y=[],x=[],L=[],A=[],B=[],!!Z){if(Z.mats?.cable?.color&&n.color.set(Z.params.paintColor||"#b83c24"),Z.ropeInst)for(let te=0;te<Z.ropeInst.count;te++){let _e=new st;Z.ropeInst.getMatrixAt(te,_e),y.push(_e)}if(Z.bandInst)for(let te=0;te<Z.bandInst.count;te++){let _e=new st;Z.bandInst.getMatrixAt(te,_e),x.push(_e)}if(Z.poleInst)for(let te=0;te<Z.poleInst.count;te++){let _e=new st;Z.poleInst.getMatrixAt(te,_e),L.push(_e)}if(Z.bulbInst)for(let te=0;te<Z.bulbInst.count;te++){let _e=new st;Z.bulbInst.getMatrixAt(te,_e),A.push(_e)}for(let te=0;te<Z.deckBays.length;te++)B.push({dy:0,dz:0,dx:0,roll:0,pitch:0,velY:0,velRoll:0,velPitch:0,dropped:!1,splashed:!1})}}function ue(Z,te,_e,me=24){let Be=0;for(let F=0;F<h&&Be<me;F++){if(p[F].life>.05)continue;let re=Math.random()*Math.PI*2,be=6+Math.random()*19;d[F*3]=Z+(Math.random()-.5)*3,d[F*3+1]=te+(Math.random()-.5)*3,d[F*3+2]=_e+(Math.random()-.5)*3,p[F]={vx:Math.cos(re)*be,vy:4+Math.random()*15,vz:Math.sin(re)*be,life:.55+Math.random()*.9},Be++}f.attributes.position.needsUpdate=!0,u.opacity=1}function Te(Z,te,_e,me=1,Be=!1){S.color.set(Be?"#d5ba92":"#e2f0fa");let F=Math.round(28*me),re=0;for(let be=0;be<g&&re<F;be++){if(v[be].life>.05)continue;let Oe=Math.random()*Math.PI*2,ne=(5+Math.random()*18)*me;m[be*3]=Z+(Math.random()-.5)*18,m[be*3+1]=te+1.5,m[be*3+2]=_e+(Math.random()-.5)*14,v[be]={vx:Math.cos(Oe)*ne,vy:(12+Math.random()*20)*me,vz:Math.sin(Oe)*ne,life:1+Math.random()*1.1},re++}b.attributes.position.needsUpdate=!0,S.opacity=.88}function Re(Z,te=0){if(!M?.bandInst||!M?.bandMeta)return;let _e=!1;for(let me of M.bandMeta)me.bayIndex===Z&&(te!==0&&me.side!==te||w.has(me.instanceId)||(w.add(me.instanceId),M.bandInst.setMatrixAt(me.instanceId,O),_e=!0));_e&&(M.bandInst.instanceMatrix.needsUpdate=!0)}function X(Z,te=0,_e=!0){if(!M?.ropeInst||!M?.suspenders)return!1;let me=!1,Be=!1;for(let F of M.suspenders)if(F.bayIndex===Z&&!(te!==0&&F.side!==te)&&!N.has(F.instanceId)&&(N.add(F.instanceId),M.ropeInst.setMatrixAt(F.instanceId,O),me=!0,_e&&!Be&&I.length<34)){Be=!0;let re=new ao({startPos:new U(F.x,F.topY,F.z),endPos:new U(F.x,F.bottomY,F.z),segCount:6,radius:.16,pinStart:!1,sideSign:F.side,isMain:!1});I.push(re),ue(F.x,F.topY-.5,F.z,18)}return me&&(M.ropeInst.instanceMatrix.needsUpdate=!0),me}function xe(Z){if(!M?.mainCables||_.mainCableSnapped)return;_.mainCableSnapped=!0;let te=Z<0?0:1,_e=M.mainCables[te];_e&&(_e.visible=!1);for(let ne of M.deckBays)ne.zone==="main"&&(X(ne.index,Z,!1),Re(ne.index,Z));let me=M.params.mainSpan/2,Be=M.params.towerHeight+1.2,F=Z*(M.params.deckWidth/2+1.15),re=M.getMainCableY(_.snapZ),be=new ao({startPos:new U(F,Be,-me),endPos:new U(F,re,_.snapZ),segCount:18,radius:M.params.cableRadius||.58,pinStart:!0,sideSign:Z,isMain:!0}),Oe=new ao({startPos:new U(F,Be,me),endPos:new U(F,re,_.snapZ),segCount:18,radius:M.params.cableRadius||.58,pinStart:!0,sideSign:Z,isMain:!0});I.push(be,Oe),ue(F,re,_.snapZ,50),_.cameraShake=1}function ke(Z=null){if(!M)return-1;let te=M.deckBays.filter(me=>me.zone==="main");if(te.length<8)return-1;let _e=te.slice(4,te.length-4);if(Z!==null&&Number.isFinite(Z)){let me=_e[0],Be=1/0;for(let F of _e){let re=Math.abs(F.z-Z);re<Be&&(Be=re,me=F)}return me.index}return _e[Math.floor(Math.random()*_e.length)].index}function Ie({z:Z=null,side:te=null}={}){if(!M)return null;_.mode!=="intact"&&z();let _e=ke(Z);if(_e<0)return null;_.mode="cable_snap",_.elapsed=0,_.snapOriginBay=_e,_.snapSide=te===-1||te===1?te:Math.random()<.5?-1:1,_.snapZ=M.deckBays[_e].z,_.unzipRadius=0,_.unzipTimer=.85,_.mainCableSnapped=!1,_.snappedBaySet.clear(),_.cameraShake=.5,_.statusText=`CABLE FATIGUE @ ${Math.round(_.snapZ)}m (${_.snapSide>0?"+X":"-X"} SIDE) \u2014 SUSPENDERS FAILING!`;let me=_.snapSide*(M.params.deckWidth/2+1.15);return ue(me,M.getMainCableY(_.snapZ),_.snapZ,36),{mode:"cable_snap",bayIndex:_e,z:Math.round(_.snapZ),side:_.snapSide}}function Fe({z:Z=null}={}){if(!M)return null;_.mode!=="intact"&&z();let te=ke(Z);if(te<0)return null;_.mode="split",_.elapsed=0,_.splitBayIdx=te,_.splitZ=M.deckBays[te].z,_.southAngle=0,_.northAngle=0,_.southVel=0,_.northVel=0,_.southTargetAngle=.52+Math.random()*.14,_.northTargetAngle=.56+Math.random()*.14,_.southRoll=0,_.northRoll=0,_.southSplashed=!1,_.northSplashed=!1,_.cameraShake=1,_.statusText=`BRIDGE SPLITTING IN 2 @ ${Math.round(_.splitZ)}m \u2014 SPAN COLLAPSING!`;let _e=M.getDeckY(_.splitZ,"top");return ue(0,_e-3,_.splitZ,60),X(te,0,!0),M.gantries&&(M.gantries.visible=!1),M.rampRoot&&(M.rampRoot.visible=!1),{mode:"split",bayIndex:te,z:Math.round(_.splitZ)}}function z(){if(_.mode="intact",_.elapsed=0,_.snapOriginBay=-1,_.splitBayIdx=-1,_.mainCableSnapped=!1,_.snappedBaySet.clear(),_.cameraShake=0,_.statusText="",I.length=0,o.count=0,a.count=0,N.clear(),w.clear(),u.opacity=0,S.opacity=0,!!M){for(let Z=0;Z<M.deckBays.length;Z++){let te=M.deckBays[Z],_e=Number.isFinite(te.basePitch)?te.basePitch:0;te.group.position.set(0,te.baseY,te.z),te.group.rotation.set(_e,0,0),te.group.visible=!0,B[Z]&&(B[Z].dy=0,B[Z].dz=0,B[Z].dx=0,B[Z].roll=0,B[Z].pitch=0,B[Z].velY=0,B[Z].velRoll=0,B[Z].velPitch=0,B[Z].dropped=!1,B[Z].splashed=!1)}if(M.gantries&&(M.gantries.visible=!0),M.rampRoot&&(M.rampRoot.visible=!0),M.ropeInst&&y.length){for(let Z=0;Z<y.length;Z++)M.ropeInst.setMatrixAt(Z,y[Z]);M.ropeInst.instanceMatrix.needsUpdate=!0}if(M.bandInst&&x.length){for(let Z=0;Z<x.length;Z++)M.bandInst.setMatrixAt(Z,x[Z]);M.bandInst.instanceMatrix.needsUpdate=!0}if(M.mainCables&&M.mainCables.forEach(Z=>{Z&&(Z.visible=!0)}),M.poleInst&&L.length){for(let Z=0;Z<L.length;Z++)M.poleInst.setMatrixAt(Z,L[Z]);M.poleInst.instanceMatrix.needsUpdate=!0}if(M.bulbInst&&A.length){for(let Z=0;Z<A.length;Z++)M.bulbInst.setMatrixAt(Z,A[Z]);M.bulbInst.instanceMatrix.needsUpdate=!0}}}function Y(){if(!M?.poleInst||!M?.bulbInst||!M?.lampBays)return;let Z=0;M.lampBays.forEach((te,_e)=>{let me=B[te.index],Be=Number.isFinite(te.basePitch)?te.basePitch:0;if(me?.dropped&&me.dy<-30){M.poleInst.setMatrixAt(_e,O),M.bulbInst.setMatrixAt(Z++,O),M.bulbInst.setMatrixAt(Z++,O);return}let F=me?me.dx:0,re=te.baseY+(me?me.dy:0),be=te.z+(me?me.dz:0),Oe=Be+(me?me.pitch:0),ne=me?me.roll:0;G.position.set(F,re+1,be),G.rotation.order="YXZ",G.rotation.set(Oe,0,ne),G.scale.set(1,1,1),G.updateMatrix(),M.poleInst.setMatrixAt(_e,G.matrix);for(let V of[-1,1]){let ge=V*3.1,j=10.46,P=ge*Math.cos(ne)-j*Math.sin(ne),T=ge*Math.sin(ne)+j*Math.cos(ne);G.position.set(F+P,re+T,be),G.rotation.set(Oe,0,ne),G.updateMatrix(),M.bulbInst.setMatrixAt(Z++,G.matrix)}}),M.poleInst.instanceMatrix.needsUpdate=!0,M.bulbInst.instanceMatrix.needsUpdate=!0}function R(){let Z=0,te=0;for(let _e=0;_e<I.length;_e++){let me=I[_e];if(me.alive)for(let Be=0;Be<me.segCount;Be++){let F=me.nodes[Be],re=me.nodes[Be+1];W.subVectors(re,F);let be=W.length();be<.01||(Q.addVectors(F,re).multiplyScalar(.5),ee.setFromUnitVectors(K,W.divideScalar(be)),Me.set(me.radius,be*1.03,me.radius),se.compose(Q,ee,Me),me.isMain?te<r&&a.setMatrixAt(te++,se):Z<s&&o.setMatrixAt(Z++,se))}}o.count=Z,a.count=te,o.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}function H(Z,te=0,_e="top"){if(!M)return{y:54,pitchSlope:0,roll:0,inGap:!1,collapsed:!1,hazardZ:null};let me=M.getDeckY(Z,_e),Be=M.getDeckSlope(Z);if(_.mode==="intact")return{y:me,pitchSlope:Be,roll:0,inGap:!1,collapsed:!1,hazardZ:null};let F=M.params.mainSpan/2,re=_.mode==="split"?_.splitZ:_.snapZ;if(Math.abs(Z)>F)return{y:me,pitchSlope:Be,roll:0,inGap:!1,collapsed:!1,hazardZ:re};if(_.mode==="cable_snap"){let be=M.deckBays,Oe=0,ne=1/0;for(let j=0;j<be.length;j++){let P=Math.abs(be[j].z-Z);P<ne&&(ne=P,Oe=j)}let V=B[Oe];if(!V)return{y:me,pitchSlope:Be,roll:0,inGap:!1,collapsed:!1,hazardZ:re};if(V.dropped)return{y:me+V.dy,pitchSlope:0,roll:V.roll,inGap:!0,collapsed:!0,hazardZ:re};let ge=te*Math.sin(V.roll);return{y:me+V.dy+ge,pitchSlope:Be-Math.tan(V.pitch),roll:V.roll,inGap:!1,collapsed:Math.abs(V.roll)>.16||V.dy<-3.5,hazardZ:re}}if(_.mode==="split"){let be=-F+(_.splitZ+F)*Math.cos(_.southAngle),Oe=F-(F-_.splitZ)*Math.cos(_.northAngle);if(_.elapsed>.35&&Z>be-2.5&&Z<Oe+2.5)return{y:me-14,pitchSlope:0,roll:0,inGap:!0,collapsed:!0,hazardZ:re};if(Z<=_.splitZ){let ne=Math.max(0,Z+F),V=-ne*Math.sin(_.southAngle),ge=_.southRoll*(ne/Math.max(1,_.splitZ+F));return{y:me+V+te*Math.sin(ge),pitchSlope:Be-Math.tan(_.southAngle),roll:ge,inGap:!1,collapsed:_.southAngle>.12,hazardZ:re}}else{let ne=Math.max(0,F-Z),V=-ne*Math.sin(_.northAngle),ge=_.northRoll*(ne/Math.max(1,F-_.splitZ));return{y:me+V+te*Math.sin(ge),pitchSlope:Be+Math.tan(_.northAngle),roll:ge,inGap:!1,collapsed:_.northAngle>.12,hazardZ:re}}}return{y:me,pitchSlope:Be,roll:0,inGap:!1,collapsed:!1,hazardZ:re}}function ie(Z,te,_e=.4,me=34,Be=!1){let F=Math.min(.05,Z);_.cameraShake=Math.max(0,_.cameraShake-F*.72),_.autoRandomFail&&_.mode==="intact"&&M&&(_.autoTimer-=F,_.autoTimer<=0&&(_.autoTimer=28+Math.random()*24,Math.random()<.52?Ie():Fe()));for(let be=0;be<I.length;be++)I[be].update(F,te,_e,me,(Oe,ne,V,ge)=>{Te(Oe,ne,V,ge,Be)});if(R(),u.opacity>.01){let be=0,Oe=f.attributes.position.array;for(let ne=0;ne<h;ne++){let V=p[ne];V.life>0&&(V.life-=F,V.vy-=22*F,Oe[ne*3]+=V.vx*F,Oe[ne*3+1]+=V.vy*F,Oe[ne*3+2]+=V.vz*F,be++)}f.attributes.position.needsUpdate=!0,u.opacity=be>0?Math.min(1,be/32):0}if(S.opacity>.01){let be=0,Oe=b.attributes.position.array;for(let ne=0;ne<g;ne++){let V=v[ne];V.life>0&&(V.life-=F,V.vy-=20*F,Oe[ne*3]+=V.vx*F,Oe[ne*3+1]+=V.vy*F,Oe[ne*3+2]+=V.vz*F,be++)}b.attributes.position.needsUpdate=!0,S.opacity=be>0?Math.min(.88,be/28):0}if(!M||_.mode==="intact")return{mode:"intact",cameraShake:_.cameraShake,statusText:""};_.elapsed+=F;let re=M.params.mainSpan/2;if(_.mode==="cable_snap"){if(_.unzipTimer-=F,_.unzipTimer<=0&&_.unzipRadius<=8){let ne=_.unzipRadius,V=ne===0?[_.snapOriginBay]:[_.snapOriginBay-ne,_.snapOriginBay+ne];for(let ge of V){let j=M.deckBays[ge];j&&j.zone==="main"&&(X(ge,_.snapSide,!0),Re(ge,_.snapSide),_.snappedBaySet.add(ge))}_.unzipRadius++,_.unzipTimer=Math.max(.18,.36-_.unzipRadius*.025),_.cameraShake=Math.max(_.cameraShake,.45),_.statusText=`CABLES SNAPPING! (${_.snappedBaySet.size} SUSPENDERS FAILED \u2014 DECK BUCKLING)`,_.unzipRadius===4&&!_.mainCableSnapped&&(xe(_.snapSide),M.gantries&&(M.gantries.visible=!1),M.rampRoot&&(M.rampRoot.visible=!1),_.statusText=`MAIN CABLE SNAPPED! \u2014 BRIDGE DECK COLLAPSING INTO ${Be?"CANYON":"OCEAN"}!`)}let be=Math.min(1,_.snappedBaySet.size/9),Oe=Be?2.5:me-9;for(let ne=0;ne<M.deckBays.length;ne++){let V=M.deckBays[ne],ge=B[ne];if(V.zone!=="main")continue;let j=Number.isFinite(V.basePitch)?V.basePitch:0,P=Math.abs(ne-_.snapOriginBay);if(_.mainCableSnapped&&P<=3&&!ge.dropped&&_.elapsed>2.2+P*.22&&(ge.dropped=!0,ge.velY=-3-(3-P)*1.4,ge.velRoll=-_.snapSide*(.42+P%2*.18),ge.velPitch=ne<_.snapOriginBay?.25:-.25,X(ne,-_.snapSide,!0),Re(ne,-_.snapSide),ue(0,V.baseY+ge.dy,V.z,22)),ge.dropped)V.baseY+ge.dy>Oe?(ge.velY-=24*F,ge.dy+=ge.velY*F,ge.dx+=_.snapSide*2.4*F,ge.roll+=ge.velRoll*F,ge.pitch+=ge.velPitch*F,!ge.splashed&&V.baseY+ge.dy<=me+4.5&&(ge.splashed=!0,Te(ge.dx,me,V.z,1.35,Be),_.cameraShake=Math.max(_.cameraShake,.72))):(ge.dy=Oe-V.baseY,ge.velY=0,ge.velRoll*=.85,ge.velPitch*=.85);else{let T=Math.sin(Math.PI*Math.max(0,Math.min(1,(V.z+re)/(2*re)))),q=Math.exp(-(P*P)/Math.max(4.5,_.unzipRadius*_.unzipRadius*.85))*T,ve=-16.5*be*(_.mainCableSnapped?1.45:.85)*q,ce=-_.snapSide*zt.degToRad(34)*be*(_.mainCableSnapped?1.25:.9)*q;ge.velY+=((ve-ge.dy)*12-ge.velY*3.6)*F,ge.dy+=ge.velY*F,ge.velRoll+=((ce-ge.roll)*11-ge.velRoll*3.4)*F,ge.roll+=ge.velRoll*F;let we=B[Math.max(0,ne-1)]?.dropped?ge.dy-6:B[Math.max(0,ne-1)]?.dy||0,Se=B[Math.min(M.deckBays.length-1,ne+1)]?.dropped?ge.dy-6:B[Math.min(M.deckBays.length-1,ne+1)]?.dy||0;ge.pitch=-Math.atan2(Se-we,M.params.bayLength*2)}V.group.position.set(ge.dx,V.baseY+ge.dy,V.z+ge.dz),V.group.rotation.order="YXZ",V.group.rotation.set(j+ge.pitch,0,ge.roll)}Y()}if(_.mode==="split"){let be=_.southTargetAngle-_.southAngle;if(_.southVel+=(be*4.2-_.southVel*1.9)*F,_.southAngle=Math.max(0,_.southAngle+_.southVel*F),_.elapsed>.2){let Oe=_.northTargetAngle-_.northAngle;_.northVel+=(Oe*4.5-_.northVel*1.9)*F,_.northAngle=Math.max(0,_.northAngle+_.northVel*F)}_.southRoll=zt.degToRad(8.5)*(_.southAngle/_.southTargetAngle),_.northRoll=-zt.degToRad(10)*(_.northAngle/_.northTargetAngle);for(let Oe=0;Oe<M.deckBays.length;Oe++){let ne=M.deckBays[Oe],V=B[Oe];if(ne.zone!=="main")continue;let ge=Number.isFinite(ne.basePitch)?ne.basePitch:0;if(Oe<=_.splitBayIdx){let j=ne.z- -re,P=-re+j*Math.cos(_.southAngle),T=-j*Math.sin(_.southAngle),q=j/Math.max(1,_.splitZ+re);V.dy=T,V.dz=P-ne.z,V.pitch=_.southAngle,V.roll=_.southRoll*q,-T>3&&(X(Oe,0,Oe%2===0),Re(Oe,0)),Oe===_.splitBayIdx&&!_.southSplashed&&ne.baseY+T<=me+6&&(_.southSplashed=!0,Te(0,me,P,1.8,Be),_.cameraShake=Math.max(_.cameraShake,.85)),ne.group.position.set(0,ne.baseY+V.dy,P),ne.group.rotation.order="YXZ",ne.group.rotation.set(ge+V.pitch,0,V.roll)}else{let j=re-ne.z,P=re-j*Math.cos(_.northAngle),T=-j*Math.sin(_.northAngle),q=j/Math.max(1,re-_.splitZ);V.dy=T,V.dz=P-ne.z,V.pitch=-_.northAngle,V.roll=_.northRoll*q,-T>3&&(X(Oe,0,Oe%2===0),Re(Oe,0)),Oe===_.splitBayIdx+1&&!_.northSplashed&&ne.baseY+T<=me+6&&(_.northSplashed=!0,Te(0,me,P,1.8,Be),_.cameraShake=Math.max(_.cameraShake,.85)),ne.group.position.set(0,ne.baseY+V.dy,P),ne.group.rotation.order="YXZ",ne.group.rotation.set(ge+V.pitch,0,V.roll)}}_.southAngle>.22&&(_.statusText=`BRIDGE SPLIT IN 2 @ ${Math.round(_.splitZ)}m \u2014 HALVES COLLAPSED!`),Y()}return{mode:_.mode,cameraShake:_.cameraShake,statusText:_.statusText}}function pe(){z(),e.dispose(),t.dispose(),n.dispose(),f.dispose(),u.dispose(),l.dispose(),b.dispose(),S.dispose(),c.dispose()}return{root:i,setBridge:J,triggerCableSnap:Ie,triggerBridgeSplit:Fe,repairBridge:z,sampleRoadAt:H,setAutoRandomFail:Z=>{_.autoRandomFail=!!Z,Z&&(_.autoTimer=10+Math.random()*14)},setShipTriggersFailure:Z=>{_.shipTriggersFailure=!!Z},getShipTriggersFailure:()=>_.shipTriggersFailure,getState:()=>({mode:_.mode,autoRandomFail:_.autoRandomFail,shipTriggersFailure:_.shipTriggersFailure,statusText:_.statusText,snappedSuspenders:N.size,mainCableSnapped:_.mainCableSnapped,droppedBayCount:B.filter(Z=>Z.dropped).length,splitZ:_.splitZ}),update:ie,dispose:pe}}var lo={golden:{label:"Golden Hour Bay",elevation:9.5,azimuth:132,turbidity:6.5,rayleigh:2.6,mieCoefficient:.008,mieDirectionalG:.86,sunColor:16765601,sunIntensity:3.1,hemiSky:10405352,hemiGround:2831936,hemiIntensity:.9,skyTop:2973332,skyHorizon:13870978,cloudLit:16770244,cloudShadow:4936552,fogColor:12164484,fogDensity:36e-5,exposure:.96,lampGlow:2.2,tunnelGlow:3},midday:{label:"Midday Clear",elevation:44,azimuth:145,turbidity:2.2,rayleigh:1.35,mieCoefficient:.003,mieDirectionalG:.78,sunColor:16775403,sunIntensity:3.3,hemiSky:12771320,hemiGround:3885138,hemiIntensity:1.1,skyTop:2911928,skyHorizon:12244718,cloudLit:16777215,cloudShadow:6782102,fogColor:12571878,fogDensity:22e-5,exposure:1,lampGlow:.25,tunnelGlow:2.4},storm:{label:"Pacific Storm",elevation:18,azimuth:165,turbidity:14,rayleigh:.9,mieCoefficient:.025,mieDirectionalG:.65,sunColor:12110040,sunIntensity:1.45,hemiSky:8097182,hemiGround:2041904,hemiIntensity:1.05,skyTop:2437696,skyHorizon:7307148,cloudLit:10135734,cloudShadow:2304820,fogColor:7306890,fogDensity:78e-5,exposure:.88,lampGlow:3.2,tunnelGlow:3.8},twilight:{label:"Twilight Dusk",elevation:1.4,azimuth:118,turbidity:9,rayleigh:3.4,mieCoefficient:.012,mieDirectionalG:.9,sunColor:16747602,sunIntensity:1.5,hemiSky:3887994,hemiGround:1251620,hemiIntensity:.68,skyTop:1253435,skyHorizon:7554378,cloudLit:16751473,cloudShadow:2238008,fogColor:2897739,fogDensity:55e-5,exposure:.88,lampGlow:5.5,tunnelGlow:4.8}};function $d(i,e,t,n,s){let c=new Ln(950,520,56,40);c.rotateX(-Math.PI/2);let h=c.attributes.position,d=new Float32Array(h.count*3),p=new Le("#52514e"),f=new Le("#6e665c"),u=new Le("#3a4d34"),E=new Le("#3b3a36"),g=new Le;for(let b=0;b<h.count;b++){let S=h.getX(b),C=h.getZ(b),y=(i+C)*e-(t-160),x=Math.max(0,Math.min(1,y/150)),L=x*x*(3-2*x),A=Math.sin(S*.009+e*1.1)*34+Math.cos(C*.013-S*.005)*26+Math.sin(S*.028+C*.022)*11+Math.cos(S*.065-C*.05)*4.5,I=-18+L*(78+A+Math.min(95,Math.abs(S)*.22)),N=Math.abs(S);if(N<56&&y>-24){let w=Math.max(0,Math.min(1,(N-24)/32)),_=w*w*(3-2*w);I=(n-s-2.4)*(1-_)+I*_}if(h.setY(b,I),I<5)g.copy(E);else if(I<34)g.copy(p).lerp(f,Math.abs(Math.sin(I*.24)));else{let w=Math.max(0,Math.min(1,(I-30)/38));g.copy(f).lerp(u,w*.82)}d[b*3]=g.r,d[b*3+1]=g.g,d[b*3+2]=g.b}c.setAttribute("color",new gt(d,3)),c.computeVertexNormals();let m=new qe({vertexColors:!0,roughness:.94,metalness:.02}),v=new Ae(c,m);return v.position.set(0,0,i),v.receiveShadow=!0,v}function e_(){let i=document.getElementById("viewport"),e=new Ml({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(i.clientWidth,i.clientHeight),e.toneMapping=$r,e.toneMappingExposure=.96,e.shadowMap.enabled=!0,e.shadowMap.type=Ca,i.appendChild(e.domElement);let t=new Is;t.fog=new vr(12164484,42e-5);let n=new on(50,i.clientWidth/i.clientHeight,.6,6500);n.position.set(275,132,345);let s=new wl(n,e.domElement);s.enableDamping=!0,s.dampingFactor=.06,s.maxPolarAngle=Math.PI*.495,s.minDistance=6,s.maxDistance=1600,s.target.set(0,68,0);let r=new Xr(16765601,3.1);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=20,r.shadow.camera.far=1600;let o=460;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.bias=-45e-5,t.add(r);let a=new Hr(10405352,2831936,.9);t.add(a);let l=new Vr(16766617,0,75,1.5);t.add(l);let c=new Zs;c.scale.setScalar(1e4),t.add(c);let h=new Ys(e),d=null,p=Hd({towerHalfSpan:224,shoreHalfLen:544});t.add(p.group);let f=Vd({halfMain:224});t.add(f.group);let u=kd();t.add(u.group);let E=Xd({halfMain:224,deckWidth:38});t.add(E.root);let g=Yd();t.add(g.root);let m=Zd();t.add(m.root);let v=Gd(),b=-1,S=null;E.setOnSmashImpact(({z,sideSign:Y})=>{m.getShipTriggersFailure()&&m.getState().mode==="intact"&&(b=1,S={z,sideSign:Y})});let C={...ch},M={trafficCount:72,constructionCount:4,constructionSeed:2026,activeDeck:"top",driveMode:!1,worldMode:"ocean",surgeLevel:.88,oceanPreset:"choppy",oceanIntensity:dn.choppy.intensity,cloudPreset:"cumulus",cloudCoverage:En.cumulus.coverage,windPreset:"breeze",windIntensity:ki.breeze.intensity,weatherFxPreset:"clear",mistLevel:Js.clear.mist},y="golden",x=null,L=null,A=null,I=[],N=null,w=new Set;function _(z){M.windPreset=z;let Y=ki[z]||ki.breeze;M.windIntensity=Y.intensity,v.setPreset(z);let R=document.getElementById("param-wind"),H=document.getElementById("param-wind-val");R&&(R.value=String(Y.intensity)),H&&(H.textContent=`${Y.speedKmh} km/h`),Re()}function B(z){M.weatherFxPreset=z;let Y=Js[z]||Js.clear;M.mistLevel=Y.mist,g.setPreset(z);let R=document.getElementById("param-mist"),H=document.getElementById("param-mist-val");R&&(R.value=String(Y.mist)),H&&(H.textContent=`${Math.round(Y.mist*100)}%`),z==="blizzard"?(K("tempest"),_("gale")):z==="storm"?(K("overcast"),_("gale")):z==="snow"&&K("overcast"),Re()}function G(z){M.worldMode=z==="dry"?"dry":"ocean";let Y=M.worldMode==="dry";p.group.visible=!Y,E.root.visible=!Y,f.group.visible=Y,Y&&E.clearWreck();let R=document.getElementById("surge-field");R&&(R.style.opacity=Y?"0.42":"1"),Re()}function O(z,{syncWind:Y=!0}={}){M.oceanPreset=z;let R=dn[z]||dn.choppy;M.oceanIntensity=R.intensity,p.setPreset(z);let H=document.getElementById("param-waves"),ie=document.getElementById("param-waves-val");H&&(H.value=String(R.intensity)),ie&&(ie.textContent=`${Math.round(R.intensity*100)}%`),Y&&_({calm:"calm",choppy:"breeze",violent:"gale",hurricane:"hurricane"}[z]||"breeze"),Re()}function K(z){M.cloudPreset=z;let Y=En[z]||En.cumulus;M.cloudCoverage=Y.coverage,u.setPreset(z);let R=document.getElementById("param-clouds"),H=document.getElementById("param-clouds-val");R&&(R.value=String(Y.coverage)),H&&(H.textContent=`${Math.round(Y.coverage*100)}%`),Re()}function W(z,{autoAtmosphere:Y=!1}={}){y=z;let R=lo[z]||lo.golden,H=c.material.uniforms;H.turbidity.value=R.turbidity,H.rayleigh.value=R.rayleigh,H.mieCoefficient.value=R.mieCoefficient,H.mieDirectionalG.value=R.mieDirectionalG;let ie=zt.degToRad(90-R.elevation),pe=zt.degToRad(R.azimuth),Z=new U().setFromSphericalCoords(1,ie,pe);H.sunPosition.value.copy(Z),r.position.copy(Z).multiplyScalar(680),r.color.setHex(R.sunColor),r.intensity=R.sunIntensity,a.color.setHex(R.hemiSky),a.groundColor.setHex(R.hemiGround),a.intensity=R.hemiIntensity,t.fog.color.setHex(R.fogColor),t.fog.density=R.fogDensity,e.toneMappingExposure=R.exposure,p.syncEnvironment({sunDir:Z,sunColor:R.sunColor,skyTop:R.skyTop,skyHorizon:R.skyHorizon,fogColor:R.fogColor,fogDensity:R.fogDensity}),u.syncEnvironment({sunDir:Z,sunColor:R.sunColor,cloudLit:R.cloudLit,cloudShadow:R.cloudShadow,fogColor:R.fogColor}),Y&&(z==="storm"?(O("violent",{syncWind:!1}),K("overcast"),_("gale"),B("storm")):z==="midday"?(O("calm",{syncWind:!1}),K("clear"),_("calm"),B("clear")):z==="golden"?(O("choppy",{syncWind:!1}),K("cumulus"),_("breeze"),B("clear")):z==="twilight"&&(O("choppy",{syncWind:!1}),K("cumulus"),_("breeze"),B("rain"))),x?.mats?.lampGlow&&(x.mats.lampGlow.emissiveIntensity=R.lampGlow),x?.mats?.tunnelLight&&(x.mats.tunnelLight.emissiveIntensity=R.tunnelGlow),d&&d.dispose();let te=new Is,_e=new Zs;_e.scale.setScalar(1e3),Object.keys(H).forEach(me=>{_e.material.uniforms[me].value=H[me].value.clone?H[me].value.clone():H[me].value}),_e.material.uniforms.showSunDisc&&(_e.material.uniforms.showSunDisc.value=!1),te.add(_e),d=h.fromScene(te,.04),t.environment=d.texture,_e.geometry.dispose(),_e.material.dispose(),Re()}function Q(){x&&(L&&(t.remove(L.root),L.dispose()),A&&(t.remove(A.root),A.dispose()),L=Bd(x,{count:M.constructionCount,seed:M.constructionSeed}),L.attachWindSway(v),t.add(L.root),A=zd(x,L.zones,{vehicleCount:M.trafficCount,seed:M.constructionSeed+77}),A.player.active=M.driveMode,A.setPlayerDeck(M.activeDeck),t.add(A.root),Te())}function ee(){x&&(t.remove(x.root),x.dispose()),I.forEach(Z=>{t.remove(Z),Z.geometry.dispose(),Z.material.dispose()}),I=[],x=Nd(C),x.attachWindSway(v),t.add(x.root);let z=x.totalLength/2,Y=x.params.mainSpan/2;v.setBridgeBounds({halfMain:Y,suspHalfLen:x.suspHalfLen,totalHalfLen:z,deckClearance:x.params.deckClearance,deckCamber:x.params.deckCamber}),p.setBridgeBounds(Y,z,x.deckUndersideTowerY,x.deckUndersideMidY,x.params.deckWidth),p.setSurgeLevel(M.surgeLevel),E.setBridge(x),m.setBridge(x);let R=x.getDeckY(z,"top"),H=$d(z+115,1,z,R,x.effectiveTrussD),ie=$d(-(z+115),-1,z,R,x.effectiveTrussD);I=[H,ie],I.forEach(Z=>t.add(Z)),!C.doubleDeck&&M.activeDeck==="bottom"&&(M.activeDeck="top");let pe=lo[y];x.mats.lampGlow&&(x.mats.lampGlow.emissiveIntensity=pe.lampGlow),x.mats.tunnelLight&&(x.mats.tunnelLight.emissiveIntensity=pe.tunnelGlow),Q(),Re()}function Me(){let z=(x?.params.mainSpan||448)/2,Y=x?.getDeckY(0,"top")||58,R=x?.getDeckY(0,"bottom")||49,H=x?.params.towerHeight||174,ie=-z-75,pe=x?.deckRamps?.find(F=>F.kind==="center"),Z=pe?pe.zEntryStart-16:-170,te=x?.getDeckY(Z,"top")||Y,_e=x?.deckRamps?.find(F=>F.kind==="side"&&F.sideSign===1),me=_e?(_e.zEntryStart+_e.zSlopeEnd)*.5:-330,Be=_e?_e.getY(me):Y-4;return{hero:{pos:[265,132,330],target:[0,68,0]},topDeck:{pos:[8,(x?.getDeckY(ie,"top")||54)+2.7,ie],target:[6,Y+3,z*.45]},bottomDeck:{pos:[8,(x?.getDeckY(ie,"bottom")||45)+2.6,ie],target:[6,R+2.8,z*.45]},centerSplit:{pos:[.5,te+13.5,Z-32],target:[0,te-2.5,Z+52]},ramp:{pos:[(x?.params.deckWidth||38)*.5+34,Be+14,me-54],target:[(x?.params.deckWidth||38)*.5+3,Be+2,me+12]},truss:{pos:[44,Y-19,z*.35],target:[0,Y-5,-z*.15]},waterline:M.worldMode==="dry"?{pos:[115,22,42],target:[32,4,-22]}:{pos:[92,Math.max(24,(x?.deckUndersideTowerY||42)-4),z*.38],target:[0,(x?.deckUndersideMidY||48)-5,-18]},saddle:{pos:[44,H+10,-z+38],target:[16,H-22,20]}}}function se(z){M.driveMode=z,A&&(A.player.active=z,z&&(A.setPlayerDeck(M.activeDeck),N=null)),s.enabled=!z,document.getElementById("drive-banner")?.classList.toggle("visible",z),Re()}function J(z){C.doubleDeck||(z="top"),M.activeDeck=z,A&&A.setPlayerDeck(z),M.driveMode||ue(z==="bottom"?"bottomDeck":"topDeck"),Re()}function ue(z){z==="bottomDeck"&&!C.doubleDeck&&(z="topDeck"),M.driveMode&&se(!1);let Y=Me()[z];Y&&(z==="topDeck"&&(M.activeDeck="top"),z==="bottomDeck"&&(M.activeDeck="bottom"),N={pos:new U(...Y.pos),target:new U(...Y.target)},document.querySelectorAll("[data-cam]").forEach(R=>R.classList.toggle("active",R.dataset.cam===z)),Re())}function Te(){let z=x?.stats;if(!z)return;let Y=document.getElementById("bridge-stats");Y&&(Y.innerHTML=`
        <span><b>${z.decks===2?"Double Deck":"Single Deck"}</b> (${z.decks*6} Lanes)</span>
        <span><b>${z.centerRampCount||0}</b> Center + <b>${z.sideRampCount||0}</b> Side Ramps</span>
        <span><b>${z.crossoverCount||0}</b> Split Crossovers</span>
        <span><b>${A?.vehicles.length||0}</b> Vehicles</span>
        <span><b>${L?.zones.length||0}</b> Roadwork</span>
      `)}function Re(){document.querySelectorAll("[data-env]").forEach(te=>te.classList.toggle("active",te.dataset.env===y)),document.querySelectorAll("[data-paint]").forEach(te=>te.classList.toggle("active",te.dataset.paint===C.paintColor)),document.querySelectorAll("[data-ocean]").forEach(te=>te.classList.toggle("active",te.dataset.ocean===M.oceanPreset)),document.querySelectorAll("[data-cloud]").forEach(te=>te.classList.toggle("active",te.dataset.cloud===M.cloudPreset)),document.querySelectorAll("[data-wind]").forEach(te=>te.classList.toggle("active",te.dataset.wind===M.windPreset)),document.querySelectorAll("[data-world]").forEach(te=>te.classList.toggle("active",te.dataset.world===M.worldMode)),document.querySelectorAll("[data-wx]").forEach(te=>te.classList.toggle("active",te.dataset.wx===M.weatherFxPreset));let z=document.querySelector('[data-cam="waterline"]');z&&(z.textContent=M.worldMode==="dry"?"Dry Seabed Bones":"Under-Deck Waves");let Y=document.getElementById("btn-double-deck");Y&&(Y.textContent=C.doubleDeck?"Double Deck: ON":"Double Deck: OFF",Y.classList.toggle("active",C.doubleDeck));let R=document.querySelector('[data-cam="bottomDeck"]');R&&(R.disabled=!C.doubleDeck);let H=document.querySelector('[data-cam="centerSplit"]');H&&(H.disabled=!C.doubleDeck);let ie=document.querySelector('[data-cam="ramp"]');ie&&(ie.disabled=!C.doubleDeck);let pe=document.getElementById("btn-switch-deck");pe&&(pe.disabled=!C.doubleDeck,pe.textContent=M.activeDeck==="top"?"Deck: TOP (Switch \u2193)":"Deck: BOTTOM (Switch \u2191)",pe.classList.toggle("active",M.activeDeck==="bottom"));let Z=document.getElementById("btn-drive-mode");Z&&(Z.textContent=M.driveMode?"Exit Drive Mode":"Drive & Weave",Z.classList.toggle("active",M.driveMode))}function X(){document.querySelectorAll("[data-env]").forEach(R=>{R.addEventListener("click",()=>W(R.dataset.env,{autoAtmosphere:!0}))}),document.querySelectorAll("[data-world]").forEach(R=>{R.addEventListener("click",()=>G(R.dataset.world))}),document.querySelectorAll("[data-wind]").forEach(R=>{R.addEventListener("click",()=>_(R.dataset.wind))}),document.getElementById("param-wind")?.addEventListener("input",R=>{let H=Number(R.target.value);M.windPreset="custom",M.windIntensity=H,v.setIntensity(H);let ie=document.getElementById("param-wind-val");ie&&(ie.textContent=`${Math.round(10+H*158)} km/h`),Re()}),document.getElementById("param-surge")?.addEventListener("input",R=>{let H=Number(R.target.value);M.surgeLevel=H,p.setSurgeLevel(H);let ie=document.getElementById("param-surge-val");ie&&(ie.textContent=H>=.85?`${Math.round(H*100)}% (Under-Deck!)`:`${Math.round(H*100)}%`)}),document.querySelectorAll("[data-wx]").forEach(R=>{R.addEventListener("click",()=>B(R.dataset.wx))}),document.getElementById("param-mist")?.addEventListener("input",R=>{let H=Number(R.target.value);M.mistLevel=H,g.setMistLevel(H);let ie=document.getElementById("param-mist-val");ie&&(ie.textContent=`${Math.round(H*100)}%`)}),document.getElementById("btn-ship-smash")?.addEventListener("click",()=>{if(M.worldMode!=="ocean"&&G("ocean"),M.surgeLevel<.78){M.surgeLevel=.88,p.setSurgeLevel(.88);let H=document.getElementById("param-surge"),ie=document.getElementById("param-surge-val");H&&(H.value="0.88"),ie&&(ie.textContent="88% (Under-Deck!)")}let R=E.triggerShipSmash();R&&!M.driveMode&&(N={pos:new U(R.approachSide*135,92,R.targetZ+118),target:new U(R.approachSide*25,52,R.targetZ)})}),document.getElementById("btn-clear-ship")?.addEventListener("click",()=>{E.clearWreck(),b=-1}),document.getElementById("btn-snap-cables")?.addEventListener("click",()=>{let R=m.triggerCableSnap();R&&!M.driveMode&&(N={pos:new U(R.side*96,108,R.z+115),target:new U(0,56,R.z)})}),document.getElementById("btn-split-bridge")?.addEventListener("click",()=>{let R=m.triggerBridgeSplit();R&&!M.driveMode&&(N={pos:new U(165,118,R.z+135),target:new U(0,40,R.z)})}),document.getElementById("btn-repair-bridge")?.addEventListener("click",()=>{m.repairBridge(),b=-1}),document.getElementById("btn-auto-fail")?.addEventListener("click",R=>{let H=!m.getState().autoRandomFail;m.setAutoRandomFail(H),R.currentTarget.textContent=H?"Auto Random Fail: ON":"Auto Random Fail: OFF",R.currentTarget.classList.toggle("active",H)}),document.getElementById("btn-ship-causes-fail")?.addEventListener("click",R=>{let H=!m.getShipTriggersFailure();m.setShipTriggersFailure(H),R.currentTarget.textContent=H?"Ship Causes Snap: ON":"Ship Causes Snap: OFF",R.currentTarget.classList.toggle("active",H)}),document.querySelectorAll("[data-ocean]").forEach(R=>{R.addEventListener("click",()=>O(R.dataset.ocean,{syncWind:!0}))}),document.querySelectorAll("[data-cloud]").forEach(R=>{R.addEventListener("click",()=>K(R.dataset.cloud))}),document.getElementById("param-waves")?.addEventListener("input",R=>{let H=Number(R.target.value);M.oceanPreset="custom",M.oceanIntensity=H,p.setIntensity(H);let ie=document.getElementById("param-waves-val");ie&&(ie.textContent=`${Math.round(H*100)}%`),Re()}),document.getElementById("param-clouds")?.addEventListener("input",R=>{let H=Number(R.target.value);M.cloudPreset="custom",M.cloudCoverage=H,u.setCoverage(H);let ie=document.getElementById("param-clouds-val");ie&&(ie.textContent=`${Math.round(H*100)}%`),Re()}),document.querySelectorAll("[data-cam]").forEach(R=>{R.addEventListener("click",()=>ue(R.dataset.cam))}),document.querySelectorAll("[data-paint]").forEach(R=>{R.addEventListener("click",()=>{C.paintColor=R.dataset.paint,Re(),ee()})}),document.getElementById("btn-double-deck")?.addEventListener("click",()=>{C.doubleDeck=!C.doubleDeck,ee()}),document.getElementById("btn-switch-deck")?.addEventListener("click",()=>{J(M.activeDeck==="top"?"bottom":"top")}),document.getElementById("btn-drive-mode")?.addEventListener("click",()=>{se(!M.driveMode)}),document.getElementById("btn-randomize-roadwork")?.addEventListener("click",()=>{M.constructionSeed=Math.floor(Math.random()*999999),Q()});let z=(R,H,ie)=>{let pe=document.getElementById(R),Z=document.getElementById(R+"-val");pe&&(pe.addEventListener("input",()=>{C[H]=Number(pe.value),Z&&(Z.textContent=ie(C[H]))}),pe.addEventListener("change",()=>ee()))};z("param-span","mainSpan",R=>`${R}m`),z("param-tower","towerHeight",R=>`${R}m`),z("param-width","deckWidth",R=>`${R}m`),z("param-weather","weathering",R=>`${Math.round(R*100)}%`);let Y=(R,H,ie)=>{let pe=document.getElementById(R),Z=document.getElementById(R+"-val");pe&&(pe.addEventListener("input",()=>{M[H]=Number(pe.value),Z&&(Z.textContent=ie(M[H]))}),pe.addEventListener("change",()=>Q()))};Y("param-traffic","trafficCount",R=>`${R} cars`),Y("param-roadwork","constructionCount",R=>`${R} zones`),document.getElementById("btn-toggle-panel")?.addEventListener("click",()=>{document.getElementById("param-panel")?.classList.toggle("collapsed")}),window.addEventListener("keydown",R=>{let H=R.key.toLowerCase();w.add(H),H==="q"&&C.doubleDeck?J(M.activeDeck==="top"?"bottom":"top"):H==="f"&&se(!M.driveMode)}),window.addEventListener("keyup",R=>w.delete(R.key.toLowerCase()))}s.addEventListener("start",()=>{N=null}),window.addEventListener("resize",()=>{let z=i.clientWidth,Y=i.clientHeight;n.aspect=z/Y,n.updateProjectionMatrix(),e.setSize(z,Y)}),ee(),W("golden"),X();let xe=new Yr,ke=new U,Ie=new U;function Fe(){requestAnimationFrame(Fe);let z=Math.min(.05,xe.getDelta()),Y=xe.elapsedTime;v.update(z);let R=v.getState();if(b>0&&(b-=z,b<=0&&S)){let{z:re,sideSign:be}=S;S=null,Math.random()<.68?m.triggerCableSnap({z:re,side:be}):m.triggerBridgeSplit({z:re})}let H=M.worldMode==="dry",ie=H?.5:p.uniforms.uWaterLevel.value,pe=m.update(z,Y,R.intensity,ie,H),Z=u.update(z,n.position),te={cameraShake:0,impactAlert:null};M.worldMode==="ocean"?(p.update(z,Y,Z),te=E.update(z,Y,p,v,m)):f.update(z,Y,R.intensity);let _e=lo[y]||lo.golden,me=g.update(z,Y,n.position,x,R.intensity,_e.fogColor,_e.fogDensity);t.fog.density=me.effectiveFogDensity,t.fog.color.copy(me.effectiveFogColor),p.uniforms.uFogDensity.value=me.effectiveFogDensity,p.uniforms.uFogColor.value.copy(me.effectiveFogColor),r.intensity=_e.sunIntensity+Z*2.2;let Be=document.getElementById("wind-telemetry");if(Be&&(pe.mode!=="intact"&&pe.statusText?Be.innerHTML=`<span style="color:#fda4af;font-weight:700;">\u26A0 ${pe.statusText}</span>`:te.impactAlert?.type==="wedged"?Be.innerHTML=`<span style="color:#fda4af;font-weight:700;">\u26A0 SHIP IMPACT @ ${te.impactAlert.z}m \xB7 CARGO SPILLED ON TOP DECK!</span>`:te.impactAlert?.type==="incoming"?Be.innerHTML=`<span style="color:#fcd34d;font-weight:700;">\u26A0 ROGUE CARGO SHIP INCOMING (${Math.max(0,te.impactAlert.distM)}m)</span>`:Be.innerHTML=`Wind <b>${R.windKmh} km/h</b> \xB7 Sway <b>${R.midSpanLatM>=0?"+":""}${R.midSpanLatM}m</b> \xB7 Bank <b>${R.midSpanRollDeg>=0?"+":""}${R.midSpanRollDeg}\xB0</b>`),x?.mats?.beaconRed&&(x.mats.beaconRed.emissiveIntensity=2.4+2.8*(.5+.5*Math.sin(Y*2.8))),L&&L.update(Y),A){if(M.driveMode){let be=w.has("a")||w.has("arrowleft")?-1:0,Oe=w.has("d")||w.has("arrowright")?1:0,ne=w.has("w")||w.has("arrowup")?1:0,V=w.has("s")||w.has("arrowdown")?-1:0;A.player.steerInput=be+Oe,A.player.throttleInput=ne+V}let re=M.worldMode==="ocean"?E.getActiveRoadBlockers():[];if(A.update(z,v,re,m),M.driveMode&&x){let be=A.player,Oe=be.worldPos,ne=v.transformPoint(be.x,(Number.isFinite(be.y)?be.y:x.getDeckY(be.z,be.deck))+1.55,be.z+24);ke.set(Oe.x-be.vx*.08,Oe.y+3.45,Oe.z-10.4),Ie.set(ne.x,ne.y,ne.z);let V=1-Math.exp(-z*9.5);n.position.lerp(ke,V),n.lookAt(Ie),M.activeDeck!==be.deck&&(M.activeDeck=be.deck,Re());let ge=document.getElementById("drive-speed");if(ge){let P=be.activeRamp?be.activeRamp.toDeck==="top"?"\u25B2 CLIMBING TO TOP DECK":"\u25BC UNDERGROUND TO BOTTOM DECK":`${be.deck==="bottom"?"BOTTOM DECK":"TOP DECK"}${be.oncoming?" \xB7 ONCOMING!":""}`;ge.textContent=`${Math.round(be.speed*3.6)} km/h \xB7 ${P}`}let j=document.getElementById("ramp-prompt");if(j)if(be.activeRamp)j.style.display="inline-flex",j.textContent=be.activeRamp.toDeck==="top"?`\u25B2 ${be.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 UPPER DECK`:`\u25BC ${be.activeRamp.kind==="center"?"CENTER":"SIDE"} RAMP \u2192 LOWER DECK`;else if(be.inCrossover)j.style.display="inline-flex",j.textContent="\u21C4 SPLIT MEDIAN OPEN \u2014 Cross into Oncoming Lane!";else if(be.nearbyRamp){j.style.display="inline-flex";let P=be.nearbyRamp.ramp,T=P.toDeck==="top"?"UPPER \u25B2":"LOWER \u25BC",q=P.kind==="center"?"INNER LANE (Center Slot)":"OUTER EDGE (Side Ramp)";j.textContent=`RAMP IN ${be.nearbyRamp.dist}m \xB7 ${q} \u2192 ${T}`}else j.style.display="none"}}if(x&&C.doubleDeck){let re=x.getDeckY(n.position.z,"top"),be=x.getDeckY(n.position.z,"bottom"),Oe=Math.abs(n.position.x)<C.deckWidth*.65&&n.position.y<re-1.2&&n.position.y>be-2;l.intensity=Oe?42:0,l.position.set(n.position.x,be+5.6,n.position.z+10)}else l.intensity=0;if(!M.driveMode){if(N){let re=1-Math.exp(-z*4.5);n.position.lerp(N.pos,re),s.target.lerp(N.target,re),n.position.distanceTo(N.pos)<.5&&s.target.distanceTo(N.target)<.5&&(N=null)}s.update()}let F=Math.max(te.cameraShake||0,pe.cameraShake||0);if(F>.01){let re=F*1.95;n.position.x+=(Math.random()-.5)*re,n.position.y+=(Math.random()-.5)*re}e.render(t,n)}Fe()}e_();export{e_ as bootBridgeViewer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
