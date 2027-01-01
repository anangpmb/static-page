import{C as wa,D as pf,E as mf,F as gf,G as Qr,H as xf,I as yf,J as _f,O as vf,P as bf,Q as Mf,a as _a,b as va,c as Xl,d as sf,e as rf,f as of,g as af,h as cf,i as lf,j as ba,l as hf,m as ql,n as uf,o as Yl,p as ff,q as Kr,r as $s,s as Zl,t as Ma,u as jl,v as Sa,y as df}from"./chunk-GHVEIEHT.js";var ed=0,Bh=1,nd=2;var Ic=1,Zo=2,mi=3,Rn=0,tn=1,Le=2,Oi=0,ys=1,Rr=2,Oh=3,kh=4,id=5,Ki=100,sd=101,rd=102,od=103,ad=104,cd=200,ld=201,hd=202,ud=203,nc=204,ic=205,fd=206,dd=207,pd=208,md=209,gd=210,xd=211,yd=212,_d=213,vd=214,Pc=0,Dc=1,Lc=2,_s=3,Uc=4,Fc=5,Nc=6,Bc=7,Oc=0,bd=1,Md=2,ki=0,Sd=1,wd=2,Td=3,jo=4,Ad=5,Ed=6,zh=7;var Vh=300,As=301,Es=302,kc=303,zc=304,Jo=306,Qi=1e3,Ji=1001,sc=1002,bn=1003,Cd=1004;var Ko=1005;var Ke=1006,Vc=1007;var gi=1008;var ti=1009,Hh=1010,Gh=1011,Ir=1012,Hc=1013,zi=1014,In=1015,Pr=1016,Gc=1017,Wc=1018,Dr=1020,Wh=35902,$h=35899,Xh=1021,qh=1022,Mn=1023,ur=1026,Lr=1027,Ur=1028,Qo=1029,Yh=1030,$c=1031;var Xc=1033,ta=33776,ea=33777,na=33778,ia=33779,qc=35840,Yc=35841,Zc=35842,jc=35843,Jc=36196,Kc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,xl=36283,yl=36284,_l=36285,vl=36286;var go=2300,rc=2301,tc=2302,Th=2400,Ah=2401,Eh=2402;var Rd=3200,bl=3201;var Ml=0,Id=1,Vi="",de="srgb",vs="srgb-linear",xo="linear",ge="srgb";var xs=7680;var Ch=519,Pd=512,Dd=513,Ld=514,Zh=515,Ud=516,Fd=517,Nd=518,Bd=519,oc=35044,Hi=35048;var jh="300 es",zn=2e3,yo=2001;var Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let n=s[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let n=s.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,uo=Math.PI/180,fr=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Jh(i,t){return(i%t+t)%t}function $0(i,t,e,s,n){return s+(i-t)*(n-s)/(e-t)}function X0(i,t,e){return i!==t?(e-i)/(t-i):0}function fo(i,t,e){return(1-e)*i+e*t}function q0(i,t,e,s){return fo(i,t,1-Math.exp(-e*s))}function Y0(i,t=1){return t-Math.abs(Jh(i,t*2)-t)}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function j0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function J0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function K0(i,t){return i+Math.random()*(t-i)}function Q0(i){return i*(.5-Math.random())}function tm(i){i!==void 0&&(Sf=i);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(i){return i*uo}function nm(i){return i*fr}function im(i){return(i&i-1)===0&&i!==0}function sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i,t,e,s,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+s)/2),h=o((t+s)/2),u=r((t-s)/2),d=o((t-s)/2),f=r((s-t)/2),g=o((s-t)/2);switch(n){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ce={DEG2RAD:uo,RAD2DEG:fr,generateUUID:hi,clamp:re,euclideanModulo:Jh,mapLinear:$0,inverseLerp:X0,lerp:fo,damp:q0,pingpong:Y0,smoothstep:Z0,smootherstep:j0,randInt:J0,randFloat:K0,randFloatSpread:Q0,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:me,denormalize:Jn},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6],this.y=n[1]*e+n[4]*s+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(re(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(re(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*s-o*n+t.x,this.y=r*n+o*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,s=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=n}static slerpFlat(t,e,s,n,r,o,a){let l=s[n+0],c=s[n+1],h=s[n+2],u=s[n+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*v,T=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let x=Math.sqrt(S),_=Math.atan2(x,m*T);p=Math.sin(p*_)/x,a=Math.sin(a*_)/x}let y=a*T;if(l=l*p+d*y,c=c*p+f*y,h=h*p+g*y,u=u*p+v*y,p===1-a){let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,n,r,o){let a=s[n],l=s[n+1],c=s[n+2],h=s[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,n){return this._x=t,this._y=e,this._z=s,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(n/2),u=a(r/2),d=l(s/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,n=Math.sin(s);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=s+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(s>a&&s>u){let f=2*Math.sqrt(1+s-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-s-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-s-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let n=Math.min(1,e/s);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-s*c,this._z=r*h+o*c+s*l-n*a,this._w=o*h-s*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let s=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+s*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=s,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*s+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=s*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),n=Math.sqrt(1-s),r=Math.sqrt(s);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,s=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*s+r[6]*n,this.y=r[1]*e+r[4]*s+r[7]*n,this.z=r[2]*e+r[5]*s+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*s+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*s+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*s+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*s+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,s=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*s),h=2*(a*e-r*n),u=2*(r*s-o*e);return this.x=e+l*c+o*u-a*h,this.y=s+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*n,this.y=r[1]*e+r[5]*s+r[9]*n,this.z=r[2]*e+r[6]*s+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(re(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-s*l,this.z=s*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(re(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return e*e+s*s+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let n=Math.sin(e)*t;return this.x=n*Math.sin(s),this.y=Math.cos(e)*t,this.z=n*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new k,wf=new Vn,ie=class i{constructor(t,e,s,n,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,n,r,o,a,l,c)}set(t,e,s,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=s,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,n=e.elements,r=this.elements,o=s[0],a=s[3],l=s[6],c=s[1],h=s[4],u=s[7],d=s[2],f=s[5],g=s[8],v=n[0],p=n[3],m=n[6],T=n[1],S=n[4],y=n[7],x=n[2],_=n[5],w=n[8];return r[0]=o*v+a*T+l*x,r[3]=o*p+a*S+l*_,r[6]=o*m+a*y+l*w,r[1]=c*v+h*T+u*x,r[4]=c*p+h*S+u*_,r[7]=c*m+h*y+u*w,r[2]=d*v+f*T+g*x,r[5]=d*p+f*S+g*_,r[8]=d*m+f*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-s*r*h+s*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],s=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+s*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*c-h*s)*v,t[2]=(a*s-n*o)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(s*l-c*e)*v,t[8]=(o*e-s*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(s*l,s*c,-s*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let n=0;n<9;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new ie;function Kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=dr("canvas");return i.style.display="block",i}var Tf={};function pr(i){i in Tf||(Tf[i]=!0,console.warn(i))}function kd(i,t,e){return new Promise(function(s,n){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:s()}}setTimeout(r,e)})}var Af=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(n.r=Ui(n.r),n.g=Ui(n.g),n.b=Ui(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(n.r=hr(n.r),n.g=hr(n.g),n.b=hr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Vi?xo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:s,transfer:xo,toXYZ:Af,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:s,transfer:ge,toXYZ:Af,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var le=am();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Xs===void 0&&(Xs=dr("canvas")),Xs.width=t.width,Xs.height=t.height;let n=Xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),s=Xs}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let n=s.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return s.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Ui(e[s]/255)*255):e[s]=Ui(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ql(n[o].image)):r.push(Ql(n[o]))}else r=Ql(n);s.url=r}return e||(t.images[this.uuid]=s),s}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lm=0,th=new k,an=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,s=Ji,n=Ji,r=Ke,o=gi,a=Mn,l=ti,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=hi(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&s&&n.isVector2&&s.isVector2||n&&s&&n.isVector3&&s.isVector3||n&&s&&n.isMatrix3&&s.isMatrix3?n.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Vh;an.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,s=0,n=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,n){return this.x=t,this.y=e,this.z=s,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*s+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*s+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*s+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*s+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,x=(m+1)/2,_=(h+d)/4,w=(u+v)/4,E=(g+p)/4;return S>y&&S>x?S<.01?(s=0,n=.707106781,r=.707106781):(s=Math.sqrt(S),n=_/s,r=w/s):y>x?y<.01?(s=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),s=_/n,r=E/n):x<.01?(s=.707106781,n=.707106781,r=0):(r=Math.sqrt(x),s=w/r,n=E/r),this.set(s,n,r,e),this}let T=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-v)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(re(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Ni{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let n={width:t,height:e,depth:s.depth},r=new an(n);this.textures=[];let o=s.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=s,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends cc{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},bs=class extends an{constructor(t=null,e=1,s=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends an{constructor(t=null,e=1,s=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let r=s.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ta.copy(s.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),Aa.subVectors(this.max,to),qs.subVectors(t.a,to),Ys.subVectors(t.b,to),Zs.subVectors(t.c,to),$i.subVectors(Ys,qs),Xi.subVectors(Zs,Ys),us.subVectors(qs,Zs);let e=[0,-$i.z,$i.y,0,-Xi.z,Xi.y,0,-us.z,us.y,$i.z,0,-$i.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-$i.y,$i.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return!eh(e,qs,Ys,Zs,Aa)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,qs,Ys,Zs,Aa))?!1:(Ea.crossVectors($i,Xi),e=[Ea.x,Ea.y,Ea.z],eh(e,qs,Ys,Zs,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new k,new k,new k,new k,new k,new k,new k,new k],Yn=new k,Ta=new Je,qs=new k,Ys=new k,Zs=new k,$i=new k,Xi=new k,us=new k,to=new k,Aa=new k,Ea=new k,fs=new k;function eh(i,t,e,s,n){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=n.x*Math.abs(fs.x)+n.y*Math.abs(fs.y)+n.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=s.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hm=new Je,eo=new k,nh=new k,Ie=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):hm.setFromPoints(t).getCenter(s);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,s.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),n=(s-this.radius)*.5;this.center.addScaledVector(eo,n/s),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(nh)),this.expandByPoint(eo.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ri=new k,ih=new k,Ca=new k,qi=new k,sh=new k,Ra=new k,rh=new k,_o=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,s,n){ih.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=qi.dot(this.direction),l=-qi.dot(Ca),c=qi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ih).addScaledVector(Ca,d),f}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);let s=Ri.dot(this.direction),n=Ri.dot(Ri)-s*s,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=s-o,l=s+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),s>o||r>n||((r>s||isNaN(s))&&(s=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||a>n)||((a>s||s!==s)&&(s=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(s>=0?s:n,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,s,n,r){sh.subVectors(e,t),Ra.subVectors(s,t),rh.crossVectors(sh,Ra);let o=this.direction.dot(rh),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,t);let l=a*this.direction.dot(Ra.crossVectors(qi,Ra));if(l<0)return null;let c=a*this.direction.dot(sh.cross(qi));if(c<0||l+c>o)return null;let h=-a*qi.dot(rh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p)}set(t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=s,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,s=t.elements,n=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=s[0]*n,e[1]=s[1]*n,e[2]=s[2]*n,e[3]=0,e[4]=s[4]*r,e[5]=s[5]*r,e[6]=s[6]*r,e[7]=0,e[8]=s[8]*o,e[9]=s[9]*o,e[10]=s[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,n=t.y,r=t.z,o=Math.cos(s),a=Math.sin(s),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,s){let n=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Yi.crossVectors(s,En),Yi.lengthSq()===0&&(Math.abs(s.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Yi.crossVectors(s,En)),Yi.normalize(),Ia.crossVectors(En,Yi),n[0]=Yi.x,n[4]=Ia.x,n[8]=En.x,n[1]=Yi.y,n[5]=Ia.y,n[9]=En.y,n[2]=Yi.z,n[6]=Ia.z,n[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,n=e.elements,r=this.elements,o=s[0],a=s[4],l=s[8],c=s[12],h=s[1],u=s[5],d=s[9],f=s[13],g=s[2],v=s[6],p=s[10],m=s[14],T=s[3],S=s[7],y=s[11],x=s[15],_=n[0],w=n[4],E=n[8],b=n[12],M=n[1],C=n[5],R=n[9],A=n[13],I=n[2],P=n[6],L=n[10],N=n[14],O=n[3],G=n[7],J=n[11],ct=n[15];return r[0]=o*_+a*M+l*I+c*O,r[4]=o*w+a*C+l*P+c*G,r[8]=o*E+a*R+l*L+c*J,r[12]=o*b+a*A+l*N+c*ct,r[1]=h*_+u*M+d*I+f*O,r[5]=h*w+u*C+d*P+f*G,r[9]=h*E+u*R+d*L+f*J,r[13]=h*b+u*A+d*N+f*ct,r[2]=g*_+v*M+p*I+m*O,r[6]=g*w+v*C+p*P+m*G,r[10]=g*E+v*R+p*L+m*J,r[14]=g*b+v*A+p*N+m*ct,r[3]=T*_+S*M+y*I+x*O,r[7]=T*w+S*C+y*P+x*G,r[11]=T*E+S*R+y*L+x*J,r[15]=T*b+S*A+y*N+x*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*u-n*c*u-r*a*d+s*c*d+n*a*f-s*l*f)+v*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+s*o*f+r*a*h-s*c*h)+m*(-n*a*h-e*l*u+e*a*d+n*o*u-s*o*d+s*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],T=u*p*c-v*d*c+v*l*f-a*p*f-u*l*m+a*d*m,S=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,y=h*v*c-g*u*c+g*a*f-o*v*f-h*a*m+o*u*m,x=g*u*l-h*v*l-g*a*d+o*v*d+h*a*p-o*u*p,_=e*T+s*S+n*y+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=T*w,t[1]=(v*d*r-u*p*r-v*n*f+s*p*f+u*n*m-s*d*m)*w,t[2]=(a*p*r-v*l*r+v*n*c-s*p*c-a*n*m+s*l*m)*w,t[3]=(u*l*r-a*d*r-u*n*c+s*d*c+a*n*f-s*l*f)*w,t[4]=S*w,t[5]=(h*p*r-g*d*r+g*n*f-e*p*f-h*n*m+e*d*m)*w,t[6]=(g*l*r-o*p*r-g*n*c+e*p*c+o*n*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*w,t[8]=y*w,t[9]=(g*u*r-h*v*r-g*s*f+e*v*f+h*s*m-e*u*m)*w,t[10]=(o*v*r-g*a*r+g*s*c-e*v*c-o*s*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*s*c+e*u*c+o*s*f-e*a*f)*w,t[12]=x*w,t[13]=(h*v*n-g*u*n+g*s*d-e*v*d-h*s*p+e*u*p)*w,t[14]=(g*a*n-o*v*n-g*s*l+e*v*l+o*s*p-e*a*p)*w,t[15]=(o*u*n-h*a*n+h*s*l-e*u*l-o*s*d+e*a*d)*w,this}scale(t){let e=this.elements,s=t.x,n=t.y,r=t.z;return e[0]*=s,e[4]*=n,e[8]*=r,e[1]*=s,e[5]*=n,e[9]*=r,e[2]*=s,e[6]*=n,e[10]*=r,e[3]*=s,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,n))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),n=Math.sin(e),r=1-s,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+s,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+s,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,n,r,o){return this.set(1,s,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,s){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,p=o*u,m=a*u,T=l*c,S=l*h,y=l*u,x=s.x,_=s.y,w=s.z;return n[0]=(1-(v+m))*x,n[1]=(f+y)*x,n[2]=(g-S)*x,n[3]=0,n[4]=(f-y)*_,n[5]=(1-(d+m))*_,n[6]=(p+T)*_,n[7]=0,n[8]=(g+S)*w,n[9]=(p-T)*w,n[10]=(1-(d+v))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,s){let n=this.elements,r=js.set(n[0],n[1],n[2]).length(),o=js.set(n[4],n[5],n[6]).length(),a=js.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),s.x=r,s.y=o,s.z=a,this}makePerspective(t,e,s,n,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(s-n),d=(e+t)/(e-t),f=(s+n)/(s-n),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,n,r,o,a=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(s-n),d=-(e+t)/(e-t),f=-(s+n)/(s-n),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let n=0;n<16;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},js=new k,Zn=new ae,um=new k(0,0,0),fm=new k(1,1,1),Yi=new k,Ia=new k,En=new k,Cf=new ae,Rf=new Vn,Hn=class i{constructor(t=0,e=0,s=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,n=this._order){return this._x=t,this._y=e,this._z=s,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,If=new k,Js=new Vn,Ii=new ae,Pa=new k,no=new k,pm=new k,mm=new Vn,Pf=new k(1,0,0),Df=new k(0,1,0),Lf=new k(0,0,1),Uf={type:"added"},gm={type:"removed"},Ks={type:"childadded",child:null},oh={type:"childremoved",child:null},_e=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Hn,s=new Vn,n=new k(1,1,1);function r(){s.setFromEuler(e,!1)}function o(){e.setFromQuaternion(s,void 0,!1)}e._onChange(r),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ae},normalMatrix:{value:new ie}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Pa.copy(t):Pa.set(t,e,s);let n=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(no,Pa,this.up):Ii.lookAt(Pa,no,this.up),this.quaternion.setFromRotationMatrix(Ii),n&&(Ii.extractRotation(n.matrixWorld),Js.setFromRotationMatrix(Ii),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,n=this.children.length;s<n;s++){let o=this.children[s].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),f.length>0&&(s.animations=f),g.length>0&&(s.nodes=g)}return s.object=n,s;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let n=t.children[s];this.add(n.clone())}return this}};_e.DEFAULT_UP=new k(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new k,Pi=new k,ah=new k,Di=new k,Qs=new k,tr=new k,Ff=new k,ch=new k,lh=new k,hh=new k,uh=new Pe,fh=new Pe,dh=new Pe,Li=class i{constructor(t=new k,e=new k,s=new k){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,n){n.subVectors(s,e),jn.subVectors(t,e),n.cross(jn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,s,n,r){jn.subVectors(n,e),Pi.subVectors(s,e),ah.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Pi),l=jn.dot(ah),c=Pi.dot(Pi),h=Pi.dot(ah),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,s,n){return this.getBarycoord(t,e,s,n,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,s,n,r,o,a,l){return this.getBarycoord(t,e,s,n,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,s,n,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,s),dh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,s,n){return jn.subVectors(s,e),Pi.subVectors(t,e),jn.cross(Pi).dot(n)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,n){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,s,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),jn.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,n,r){return i.getInterpolation(t,this.a,this.b,this.c,e,s,n,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,n=this.b,r=this.c,o,a;Qs.subVectors(n,s),tr.subVectors(r,s),ch.subVectors(t,s);let l=Qs.dot(ch),c=tr.dot(ch);if(l<=0&&c<=0)return e.copy(s);lh.subVectors(t,n);let h=Qs.dot(lh),u=tr.dot(lh);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(s).addScaledVector(Qs,o);hh.subVectors(t,r);let f=Qs.dot(hh),g=tr.dot(hh);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(s).addScaledVector(tr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ff.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Ff,a);let m=1/(p+v+d);return o=v*m,a=d*m,e.copy(s).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,s,n=le.workingColorSpace){return this.r=t,this.g=e,this.b=s,le.colorSpaceToWorking(this,n),this}setHSL(t,e,s,n=le.workingColorSpace){if(t=Jh(t,1),e=re(e,0,1),s=re(s,0,1),e===0)this.r=this.g=this.b=s;else{let r=s<=.5?s*(1+e):s+e-s*e,o=2*s-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return le.colorSpaceToWorking(this,n),this}setStyle(t,e=de){function s(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return s(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let s=zd[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return le.workingToColorSpace(rn.copy(this),t),Math.round(re(rn.r*255,0,255))*65536+Math.round(re(rn.g*255,0,255))*256+Math.round(re(rn.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(rn.copy(this),e);let s=rn.r,n=rn.g,r=rn.b,o=Math.max(s,n,r),a=Math.min(s,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case s:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-s)/u+2;break;case r:l=(s-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=de){le.workingToColorSpace(rn.copy(this),t);let e=rn.r,s=rn.g,n=rn.b;return t!==de?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(n*255)})`}offsetHSL(t,e,s){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Da);let s=fo(Zi.h,Da.h,e),n=fo(Zi.s,Da.s,e),r=fo(Zi.l,Da.l,e);return this.setHSL(s,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*s+r[6]*n,this.g=r[1]*e+r[4]*s+r[7]*n,this.b=r[2]*e+r[5]*s+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Rt;Rt.NAMES=zd;var xm=0,Kn=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ys,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(s):n&&n.isVector3&&s&&s.isVector3?n.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(s.blending=this.blending),this.side!==Rn&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==nc&&(s.blendSrc=this.blendSrc),this.blendDst!==ic&&(s.blendDst=this.blendDst),this.blendEquation!==Ki&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(s.textures=r),o.length>0&&(s.images=o)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let n=e.length;s=new Array(n);for(let r=0;r!==n;++r)s[r]=e[r].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Se=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new k,La=new St,ym=0,Qt=class{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=oc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[s+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=Jn(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=me(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),s=me(s,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this}setXYZW(t,e,s,n,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),s=me(s,this.array),n=me(n,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var bo=class extends Qt{constructor(t,e,s){super(new Uint16Array(t),e,s)}};var Mo=class extends Qt{constructor(t,e,s){super(new Uint32Array(t),e,s)}};var jt=class extends Qt{constructor(t,e,s){super(new Float32Array(t),e,s)}},_m=0,kn=new ae,mh=new _e,er=new k,Cn=new Je,io=new Je,$e=new k,oe=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?Mo:bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let r=new ie().getNormalMatrix(t);s.applyNormalMatrix(r),s.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,s){return kn.makeTranslation(t,e,s),this.applyMatrix4(kn),this}scale(t,e,s){return kn.makeScale(t,e,s),this.applyMatrix4(kn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(s,3))}else{let s=Math.min(t.length,e.count);for(let n=0;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,n=e.length;s<n;s++){let r=e[s];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ie);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let s=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Cn.min,io.min),Cn.expandByPoint($e),$e.addVectors(Cn.max,io.max),Cn.expandByPoint($e)):(Cn.expandByPoint(io.min),Cn.expandByPoint(io.max))}Cn.getCenter(s);let n=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),n=Math.max(n,s.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),$e.add(er)),n=Math.max(n,s.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*s.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<s.count;E++)a[E]=new k,l[E]=new k;let c=new k,h=new k,u=new k,d=new St,f=new St,g=new St,v=new k,p=new k;function m(E,b,M){c.fromBufferAttribute(s,E),h.fromBufferAttribute(s,b),u.fromBufferAttribute(s,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[E].add(v),a[b].add(v),a[M].add(v),l[E].add(p),l[b].add(p),l[M].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let E=0,b=T.length;E<b;++E){let M=T[E],C=M.start,R=M.count;for(let A=C,I=C+R;A<I;A+=3)m(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let S=new k,y=new k,x=new k,_=new k;function w(E){x.fromBufferAttribute(n,E),_.copy(x);let b=a[E];S.copy(b),S.sub(x.multiplyScalar(x.dot(b))).normalize(),y.crossVectors(_,b);let C=y.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,C)}for(let E=0,b=T.length;E<b;++E){let M=T[E],C=M.start,R=M.count;for(let A=C,I=C+R;A<I;A+=3)w(t.getX(A+0)),w(t.getX(A+1)),w(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,f=s.count;d<f;d++)s.setXYZ(d,0,0,0);let n=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(s,g),l.fromBufferAttribute(s,v),c.fromBufferAttribute(s,p),a.add(h),l.add(h),c.add(h),s.setXYZ(g,a.x,a.y,a.z),s.setXYZ(v,l.x,l.y,l.z),s.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,s=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,s);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,s);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nf=new ae,ds=new _o,Ua=new Ie,Bf=new k,Fa=new k,Na=new k,Ba=new k,gh=new k,Oa=new k,Of=new k,ka=new k,Vt=class extends _e{constructor(t=new oe,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let s=this.geometry,n=s.attributes.position,r=s.morphAttributes.position,o=s.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(gh.fromBufferAttribute(u,t),o?Oa.addScaledVector(gh,h):Oa.addScaledVector(gh.sub(e),h))}e.add(Oa)}return e}raycast(t,e){let s=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ua.copy(s.boundingSphere),Ua.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ua.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ua,Bf)===null||ds.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Nf),!(s.boundingBox!==null&&ds.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,s){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],T=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=T,x=S;y<x;y+=3){let _=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);n=za(this,m,t,s,c,h,u,_,w,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let T=a.getX(p),S=a.getX(p+1),y=a.getX(p+2);n=za(this,o,t,s,c,h,u,T,S,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],T=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=T,x=S;y<x;y+=3){let _=y,w=y+1,E=y+2;n=za(this,m,t,s,c,h,u,_,w,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let T=p,S=p+1,y=p+2;n=za(this,o,t,s,c,h,u,T,S,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function vm(i,t,e,s,n,r,o,a){let l;if(t.side===tn?l=s.intersectTriangle(o,r,n,!0,a):l=s.intersectTriangle(n,r,o,t.side===Rn,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:i}}function za(i,t,e,s,n,r,o,a,l,c){i.getVertexPosition(a,Fa),i.getVertexPosition(l,Na),i.getVertexPosition(c,Ba);let h=vm(i,t,e,s,Fa,Na,Ba,Of);if(h){let u=new k;Li.getBarycoord(Of,Fa,Na,Ba,u),n&&(h.uv=Li.getInterpolatedAttribute(n,a,l,c,u,new St)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Li.getNormal(Fa,Na,Ba,d.normal),h.face=d,h.barycoord=u}return h}var Qe=class i extends oe{constructor(t=1,e=1,s=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,s,e,t,o,r,0),g("z","y","x",1,-1,s,e,-t,o,r,1),g("x","z","y",1,1,t,s,e,n,o,2),g("x","z","y",1,-1,t,s,-e,n,o,3),g("x","y","z",1,-1,t,e,s,n,r,4),g("x","y","z",-1,-1,t,e,-s,n,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(v,p,m,T,S,y,x,_,w,E,b){let M=y/w,C=x/E,R=y/2,A=x/2,I=_/2,P=w+1,L=E+1,N=0,O=0,G=new k;for(let J=0;J<L;J++){let ct=J*C-A;for(let ut=0;ut<P;ut++){let Pt=ut*M-R;G[v]=Pt*T,G[p]=ct*S,G[m]=I,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[m]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(ut/w),u.push(1-J/E),N+=1}}for(let J=0;J<E;J++)for(let ct=0;ct<w;ct++){let ut=d+ct+P*J,Pt=d+ct+P*(J+1),rt=d+(ct+1)+P*(J+1),xt=d+(ct+1)+P*J;l.push(ut,Pt,xt),l.push(Pt,rt,xt),O+=6}a.addGroup(f,O,b),f+=O,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let s in i[e]){let n=i[e][s];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=n.clone():Array.isArray(n)?t[e][s]=n.slice():t[e][s]=n}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let s=Cs(i[e]);for(let n in s)t[n]=s[n]}return t}function bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Vd={clone:Cs,merge:un},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let n in this.extensions)this.extensions[n]===!0&&(s[n]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}},So=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new k,kf=new St,zf=new St,Xe=class extends So{constructor(t=50,e=1,s=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,kf,zf),e.subVectors(zf,kf)}setViewOffset(t,e,s,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,s=2*e,n=this.aspect*s,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*s/c,n*=o.width/l,s*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,hc=class extends _e{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Xe(nr,ir,t,e);n.layers=this.layers,this.add(n);let r=new Xe(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Xe(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Xe(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Xe(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Xe(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)s.up.set(0,1,0),s.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)s.up.set(0,-1,0),s.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,n),t.render(e,r),t.setRenderTarget(s,1,n),t.render(e,o),t.setRenderTarget(s,2,n),t.render(e,a),t.setRenderTarget(s,3,n),t.render(e,l),t.setRenderTarget(s,4,n),t.render(e,c),s.texture.generateMipmaps=v,t.setRenderTarget(s,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,s.texture.needsPMREMUpdate=!0}},wo=class extends an{constructor(t=[],e=As,s,n,r,o,a,l,c,h){super(t,e,s,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},n=[s,s,s,s,s,s];this.texture=new wo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Qe(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Cs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:tn,blending:Oi});r.uniforms.tEquirect.value=e;let o=new Vt(n,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Ke),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,s=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,s,n);t.setRenderTarget(r)}},Kt=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,s),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,s),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new Kt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},To=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ao=class i{constructor(t,e=1,s=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=s}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Eo=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[s+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(e,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new k,xr=class i{constructor(t,e,s,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=Jn(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=me(s,this.array)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),s=me(s,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=n,this}setXYZW(t,e,s,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),s=me(s,this.array),n=me(n,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let n=s*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let n=s*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gn=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,so=new k,rr=new k,or=new k,ar=new St,ro=new St,Hd=new ae,Va=new k,oo=new k,Ha=new k,Vf=new St,xh=new St,Hf=new St,Wn=class extends _e{constructor(t=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Co(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new xr(s,3,0,!1)),sr.setAttribute("uv",new xr(s,2,3,!1))}this.geometry=sr,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let s=this.material.rotation,n,r;s!==0&&(r=Math.cos(s),n=Math.sin(s));let o=this.center;Ga(Va.set(-.5,-.5,0),or,o,rr,n,r),Ga(oo.set(.5,-.5,0),or,o,rr,n,r),Ga(Ha.set(.5,.5,0),or,o,rr,n,r),Vf.set(0,0),xh.set(1,0),Hf.set(1,1);let a=t.ray.intersectTriangle(Va,oo,Ha,!1,so);if(a===null&&(Ga(oo.set(-.5,.5,0),or,o,rr,n,r),xh.set(0,1),a=t.ray.intersectTriangle(Va,Ha,oo,!1,so),a===null))return;let l=t.ray.origin.distanceTo(so);l<t.near||l>t.far||e.push({distance:l,point:so.clone(),uv:Li.getInterpolation(so,Va,oo,Ha,Vf,xh,Hf,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ga(i,t,e,s,n,r){ar.subVectors(i,e).addScalar(.5).multiply(s),n!==void 0?(ro.x=r*ar.x-n*ar.y,ro.y=n*ar.x+r*ar.y):ro.copy(ar),i.copy(t),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(Hd)}var Fi=class extends an{constructor(t=null,e=1,s=1,n,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends Qt{constructor(t,e,s,n=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new ae,Gf=new ae,Wa=[],Wf=new Je,Tm=new ae,ao=new Vt,co=new Ie,ln=class extends Vt{constructor(t,e,s){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<s;n++)this.setMatrixAt(n,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,cr),Wf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ie),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,cr),co.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let s=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=s.length+1,o=t*r+1;for(let a=0;a<s.length;a++)s[a]=n[o+a]}raycast(t,e){let s=this.matrixWorld,n=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(s),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,cr),Gf.multiplyMatrices(s,cr),ao.matrixWorld=Gf,ao.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let s=e.morphTargetInfluences,n=s.length+1;this.morphTexture===null&&(this.morphTexture=new Fi(new Float32Array(n*this.count),n,this.count,Ur,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<s.length;c++)o+=s[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(s,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yh=new k,Am=new k,Em=new ie,ci=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,n){return this.normal.set(t,e,s),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let n=yh.subVectors(s,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let s=t.delta(yh),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||Em.getNormalMatrix(t),n=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(s).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Ie,Cm=new St(.5,.5),$a=new k,fi=class{constructor(t=new ci,e=new ci,s=new ci,n=new ci,r=new ci,o=new ci){this.planes=[t,e,s,n,r,o]}set(t,e,s,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=zn,s=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],T=r[12],S=r[13],y=r[14],x=r[15];if(n[0].setComponents(c-o,f-h,m-g,x-T).normalize(),n[1].setComponents(c+o,f+h,m+g,x+T).normalize(),n[2].setComponents(c+a,f+u,m+v,x+S).normalize(),n[3].setComponents(c-a,f-u,m-v,x-S).normalize(),s)n[4].setComponents(l,d,p,y).normalize(),n[5].setComponents(c-l,f-d,m-p,x-y).normalize();else if(n[4].setComponents(c-l,f-d,m-p,x-y).normalize(),e===zn)n[5].setComponents(c+l,f+d,m+p,x+y).normalize();else if(e===yo)n[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Cm.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,s=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(s)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let n=e[s];if($a.x=n.normal.x>0?t.max.x:t.min.x,$a.y=n.normal.y>0?t.max.y:t.min.y,$a.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oi=new ae,ai=new fi,fc=class i{constructor(){this.coordinateSystem=zn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let s=0;s<e.cameras.length;s++){let n=e.cameras[s];if(oi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ai.setFromProjectionMatrix(oi,n.coordinateSystem,n.reversedDepth),ai.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let s=0;s<e.cameras.length;s++){let n=e.cameras[s];if(oi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ai.setFromProjectionMatrix(oi,n.coordinateSystem,n.reversedDepth),ai.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let s=0;s<e.cameras.length;s++){let n=e.cameras[s];if(oi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ai.setFromProjectionMatrix(oi,n.coordinateSystem,n.reversedDepth),ai.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let s=0;s<e.cameras.length;s++){let n=e.cameras[s];if(oi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ai.setFromProjectionMatrix(oi,n.coordinateSystem,n.reversedDepth),ai.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let s=0;s<e.cameras.length;s++){let n=e.cameras[s];if(oi.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),ai.setFromProjectionMatrix(oi,n.coordinateSystem,n.reversedDepth),ai.containsPoint(t))return!0}return!1}clone(){return new i}};function _h(i,t){return i-t}function Rm(i,t){return i.z-t.z}function Im(i,t){return t.z-i.z}var Rh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,s,n){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=s,a.index=n}reset(){this.list.length=0,this.index=0}},vn=new ae,Pm=new Rt(1,1,1),$f=new fi,Dm=new fc,Xa=new Je,ms=new Ie,lo=new k,Xf=new k,Lm=new k,vh=new Rh,on=new Vt,qa=[];function Um(i,t,e=0){let s=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let n=i.count;for(let r=0;r<n;r++)for(let o=0;o<s;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*s);t.needsUpdate=!0}function gs(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let s=0;s<e;s++)t[s]=i[s]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Ro=class extends Vt{constructor(t,e,s=e*2,n){super(new oe,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=s,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),s=new Fi(e,t,t,Mn,In);this._matricesTexture=s}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),s=new Fi(e,t,t,Qo,zi);this._indirectTexture=s}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),s=new Fi(e,t,t,Mn,In);s.colorSpace=le.workingColorSpace,this._colorsTexture=s}_initializeGeometry(t){let e=this.geometry,s=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(s*l),u=new Qt(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=s>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Qt(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let s in e.attributes){if(!t.hasAttribute(s))throw new Error(`THREE.BatchedMesh: Added geometry missing "${s}". All geometries must have consistent attributes.`);let n=t.getAttribute(s),r=e.getAttribute(s);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let s=0,n=e.length;s<n;s++){if(e[s].active===!1)continue;let r=e[s].geometryIndex;this.getMatrixAt(s,vn),this.getBoundingBoxAt(r,Xa).applyMatrix4(vn),t.union(Xa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ie);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let s=0,n=e.length;s<n;s++){if(e[s].active===!1)continue;let r=e[s].geometryIndex;this.getMatrixAt(s,vn),this.getBoundingSphereAt(r,ms).applyMatrix4(vn),t.union(ms)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let s={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(_h),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=s):(n=this._instanceInfo.length,this._instanceInfo.push(s));let r=this._matricesTexture;vn.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Pm.toArray(o.image.data,n*4),o.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,s=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=s===-1?o.count:s),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(_h),l=this._availableGeometryIds.shift(),r[l]=n):(l=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(l,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let s=this.geometry,n=s.getIndex()!==null,r=s.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(n&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in s.attributes){let u=e.getAttribute(h),d=s.getAttribute(h);Um(u,d,l);let f=u.itemSize;for(let g=u.count,v=c;g<v;g++){let p=l+g;for(let m=0;m<f;m++)d.setComponent(p,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(n){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,l+o.getX(d));for(let d=o.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=n?a.indexStart:a.vertexStart,a.count=n?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let s=this._instanceInfo;for(let n=0,r=s.length;n<r;n++)s[n].active&&s[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,s=this._geometryInfo,n=s.map((o,a)=>a).sort((o,a)=>s[o].vertexStart-s[a].vertexStart),r=this.geometry;for(let o=0,a=s.length;o<a;o++){let l=n[o],c=s[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,g=f.array,v=t-u;for(let p=h;p<h+d;p++)g[p]=g[p]+v;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let g=d[f],{array:v,itemSize:p}=g;v.copyWithin(t*p,h*p,(h+u)*p),g.addUpdateRange(t*p,u*p)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let s=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Je,o=s.index,a=s.attributes.position;for(let l=n.start,c=n.start+n.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(lo.fromBufferAttribute(a,h))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let s=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new Ie;this.getBoundingBoxAt(t,Xa),Xa.getCenter(r.center);let o=s.index,a=s.attributes.position,l=0;for(let c=n.start,h=n.start+n.count;c<h;c++){let u=c;o&&(u=o.getX(u)),lo.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(lo))}r.radius=Math.sqrt(l),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let s=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),s.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let s=this._geometryInfo[t];return e.vertexStart=s.vertexStart,e.vertexCount=s.vertexCount,e.reservedVertexCount=s.reservedVertexCount,e.indexStart=s.indexStart,e.indexCount=s.indexCount,e.reservedIndexCount=s.reservedIndexCount,e.start=s.start,e.count=s.count,e}setInstanceCount(t){let e=this._availableInstanceIds,s=this._instanceInfo;for(e.sort(_h);e[e.length-1]===s.length-1;)s.pop(),e.pop();if(t<s.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);gs(this._multiDrawCounts,n),gs(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),gs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),gs(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),gs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let s=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...s.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...s.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new oe,this._initializeGeometry(r));let o=this.geometry;r.index&&gs(r.index.array,o.index.array);for(let a in r.attributes)gs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let s=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,o=this.geometry;on.material=this.material,on.geometry.index=o.index,on.geometry.attributes=o.attributes,on.geometry.boundingBox===null&&(on.geometry.boundingBox=new Je),on.geometry.boundingSphere===null&&(on.geometry.boundingSphere=new Ie);for(let a=0,l=s.length;a<l;a++){if(!s[a].visible||!s[a].active)continue;let c=s[a].geometryIndex,h=n[c];on.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,on.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,on.geometry.boundingBox),this.getBoundingSphereAt(c,on.geometry.boundingSphere),on.raycast(t,qa);for(let u=0,d=qa.length;u<d;u++){let f=qa[u];f.object=this,f.batchId=a,e.push(f)}qa.length=0}on.material=null,on.geometry.index=null,on.geometry.attributes={},on.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,s,n,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=n.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,g=f.image.data,v=s.isArrayCamera?Dm:$f;d&&!s.isArrayCamera&&(vn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(this.matrixWorld),$f.setFromProjectionMatrix(vn,s.coordinateSystem,s.reversedDepth));let p=0;if(this.sortObjects){vn.copy(this.matrixWorld).invert(),lo.setFromMatrixPosition(s.matrixWorld).applyMatrix4(vn),Xf.set(0,0,-1).transformDirection(s.matrixWorld).transformDirection(vn);for(let S=0,y=l.length;S<y;S++)if(l[S].visible&&l[S].active){let x=l[S].geometryIndex;this.getMatrixAt(S,vn),this.getBoundingSphereAt(x,ms).applyMatrix4(vn);let _=!1;if(d&&(_=!v.intersectsSphere(ms,s)),!_){let w=u[x],E=Lm.subVectors(ms.center,lo).dot(Xf);vh.push(w.start,w.count,E,S)}}let m=vh.list,T=this.customSort;T===null?m.sort(r.transparent?Im:Rm):T.call(this,m,s);for(let S=0,y=m.length;S<y;S++){let x=m[S];c[p]=x.start*a,h[p]=x.count,g[p]=x.index,p++}vh.reset()}else for(let m=0,T=l.length;m<T;m++)if(l[m].visible&&l[m].active){let S=l[m].geometryIndex,y=!1;if(d&&(this.getMatrixAt(m,vn),this.getBoundingSphereAt(S,ms).applyMatrix4(vn),y=!v.intersectsSphere(ms,s)),!y){let x=u[S];c[p]=x.start*a,h[p]=x.count,g[p]=m,p++}}f.needsUpdate=!0,this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(t,e,s,n,r,o){this.onBeforeRender(t,null,n,r,o)}};var dc=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qf=new ae,Ih=new _o,Ya=new Ie,Za=new k,Io=class extends _e{constructor(t=new oe,e=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let s=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ya.copy(s.boundingSphere),Ya.applyMatrix4(n),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;qf.copy(n).invert(),Ih.copy(t.ray).applyMatrix4(qf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=s.index,u=s.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let p=c.getX(g);Za.fromBufferAttribute(u,p),Yf(Za,p,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Za.fromBufferAttribute(u,g),Yf(Za,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yf(i,t,e,s,n,r,o){let a=Ih.distanceSqToPoint(i);if(a<e){let l=new k;Ih.closestPointToPoint(i,l),l.applyMatrix4(s);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hn=class extends an{constructor(t,e,s,n,r,o,a,l,c){super(t,e,s,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends an{constructor(t,e,s=zi,n,r,o,a=bn,l=bn,c,h=ur,u=1){if(h!==ur&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Do=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qe=class i extends oe{constructor(t=1,e=1,s=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],p=s/2,m=0;T(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function T(){let y=new k,x=new k,_=0,w=(e-t)/s;for(let E=0;E<=r;E++){let b=[],M=E/r,C=M*(e-t)+t;for(let R=0;R<=n;R++){let A=R/n,I=A*l+a,P=Math.sin(I),L=Math.cos(I);x.x=C*P,x.y=-M*s+p,x.z=C*L,u.push(x.x,x.y,x.z),y.set(P,w,L).normalize(),d.push(y.x,y.y,y.z),f.push(A,1-M),b.push(g++)}v.push(b)}for(let E=0;E<n;E++)for(let b=0;b<r;b++){let M=v[b][E],C=v[b+1][E],R=v[b+1][E+1],A=v[b][E+1];(t>0||b!==0)&&(h.push(M,C,A),_+=3),(e>0||b!==r-1)&&(h.push(C,R,A),_+=3)}c.addGroup(m,_,0),m+=_}function S(y){let x=g,_=new St,w=new k,E=0,b=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=n;R++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let R=0;R<=n;R++){let I=R/n*l+a,P=Math.cos(I),L=Math.sin(I);w.x=b*L,w.y=p*M,w.z=b*P,u.push(w.x,w.y,w.z),d.push(0,M,0),_.x=P*.5+.5,_.y=L*.5*M+.5,f.push(_.x,_.y),g++}for(let R=0;R<n;R++){let A=x+R,I=C+R;y===!0?h.push(I,I+1,A):h.push(I+1,I,A),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yr=class i extends oe{constructor(t=[],e=[],s=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:s,detail:n};let r=[],o=[];a(n),c(s),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let S=new k,y=new k,x=new k;for(let _=0;_<e.length;_+=3)f(e[_+0],S),f(e[_+1],y),f(e[_+2],x),l(S,y,x,T)}function l(T,S,y,x){let _=x+1,w=[];for(let E=0;E<=_;E++){w[E]=[];let b=T.clone().lerp(y,E/_),M=S.clone().lerp(y,E/_),C=_-E;for(let R=0;R<=C;R++)R===0&&E===_?w[E][R]=b:w[E][R]=b.clone().lerp(M,R/C)}for(let E=0;E<_;E++)for(let b=0;b<2*(_-E)-1;b++){let M=Math.floor(b/2);b%2===0?(d(w[E][M+1]),d(w[E+1][M]),d(w[E][M])):(d(w[E][M+1]),d(w[E+1][M+1]),d(w[E+1][M]))}}function c(T){let S=new k;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(T),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let T=new k;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let y=p(T)/2/Math.PI+.5,x=m(T)/Math.PI+.5;o.push(y,1-x)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let S=o[T+0],y=o[T+2],x=o[T+4],_=Math.max(S,y,x),w=Math.min(S,y,x);_>.9&&w<.1&&(S<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),x<.2&&(o[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function f(T,S){let y=T*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let T=new k,S=new k,y=new k,x=new k,_=new St,w=new St,E=new St;for(let b=0,M=0;b<r.length;b+=9,M+=6){T.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),_.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),x.copy(T).add(S).add(y).divideScalar(3);let C=p(x);v(_,M+0,T,C),v(w,M+2,S,C),v(E,M+4,y,C)}}function v(T,S,y,x){x<0&&T.x===1&&(o[S]=T.x-1),y.x===0&&y.z===0&&(o[S]=x/2/Math.PI+.5)}function p(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Lo=class i extends yr{constructor(t=1,e=0){let s=(1+Math.sqrt(5))/2,n=1/s,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-s,0,-n,s,0,n,-s,0,n,s,-n,-s,0,-n,s,0,n,-s,0,n,s,0,-s,0,-n,s,0,-n,-s,0,n,s,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],s,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)s=this.getPoint(o/t),r+=s.distanceTo(n),e.push(r),n=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let s=this.getLengths(),n=0,r=s.length,o;e?o=e:o=t*s[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=s[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,s[n]===o)return n/(r-1);let h=s[n],d=s[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new St:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){let s=new k,n=[],r=[],o=[],a=new k,l=new ae;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,s.set(1,0,0)),u<=c&&(c=u,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(n[0],s).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_r=class extends Pn{constructor(t=0,e=0,s=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let s=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pc=class extends _r{constructor(t,e,s,n,r,o){super(t,e,s,s,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,t=0,e=0,s=0;function n(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,s=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+s*a}}}var ja=new k,bh=new tu,Mh=new tu,Sh=new tu,mc=class extends Pn{constructor(t=[],e=!1,s="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=n}getPoint(t,e=new k){let s=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(ja.subVectors(n[0],n[1]).add(n[0]),c=ja);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(ja.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),Mh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),Sh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return s.set(bh.calc(l),Mh.calc(l),Sh.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zf(i,t,e,s,n){let r=(s-t)*.5,o=(n-e)*.5,a=i*i,l=i*a;return(2*e-2*s+r+o)*l+(-3*e+3*s-2*r-o)*a+r*i+e}function Fm(i,t){let e=1-i;return e*e*t}function Nm(i,t){return 2*(1-i)*i*t}function Bm(i,t){return i*i*t}function po(i,t,e,s){return Fm(i,t)+Nm(i,e)+Bm(i,s)}function Om(i,t){let e=1-i;return e*e*e*t}function km(i,t){let e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function Vm(i,t){return i*i*i*t}function mo(i,t,e,s,n){return Om(i,t)+km(i,e)+zm(i,s)+Vm(i,n)}var Uo=class extends Pn{constructor(t=new St,e=new St,s=new St,n=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=n}getPoint(t,e=new St){let s=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return s.set(mo(t,n.x,r.x,o.x,a.x),mo(t,n.y,r.y,o.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Pn{constructor(t=new k,e=new k,s=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=n}getPoint(t,e=new k){let s=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return s.set(mo(t,n.x,r.x,o.x,a.x),mo(t,n.y,r.y,o.y,a.y),mo(t,n.z,r.z,o.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Pn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends Pn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Pn{constructor(t=new St,e=new St,s=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new St){let s=e,n=this.v0,r=this.v1,o=this.v2;return s.set(po(t,n.x,r.x,o.x),po(t,n.y,r.y,o.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Pn{constructor(t=new k,e=new k,s=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new k){let s=e,n=this.v0,r=this.v1,o=this.v2;return s.set(po(t,n.x,r.x,o.x),po(t,n.y,r.y,o.y),po(t,n.z,r.z,o.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let s=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return s.set(Zf(a,l.x,c.x,h.x,u.x),Zf(a,l.y,c.y,h.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let n=t.points[e];this.points.push(new St().fromArray(n))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:Uo,CubicBezierCurve3:vr,EllipseCurve:_r,LineCurve:Fo,LineCurve3:gc,QuadraticBezierCurve:No,QuadraticBezierCurve3:Bo,SplineCurve:Oo}),yc=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[s](e,t))}return this}getPoint(t,e){let s=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=s){let o=n[r]-s,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let s=0,n=this.curves.length;s<n;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],s;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let n=t.curves[e];this.curves.push(new xc[n.type]().fromJSON(n))}return this}},ko=class extends yc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let s=new Fo(this.currentPoint.clone(),new St(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,n){let r=new No(this.currentPoint.clone(),new St(t,e),new St(s,n));return this.curves.push(r),this.currentPoint.set(s,n),this}bezierCurveTo(t,e,s,n,r,o){let a=new Uo(this.currentPoint.clone(),new St(t,e),new St(s,n),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),s=new Oo(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,n,r,o),this}absarc(t,e,s,n,r,o){return this.absellipse(t,e,s,s,n,r,o),this}ellipse(t,e,s,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,n,r,o,a,l),this}absellipse(t,e,s,n,r,o,a,l){let c=new _r(t,e,s,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends ko{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let s=0,n=this.holes.length;s<n;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let n=t.holes[e];this.holes.push(new ko().fromJSON(n))}return this}};function Hm(i,t,e=2){let s=t&&t.length,n=s?t[0]*e:i.length,r=Gd(i,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(s&&(r=qm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<n;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return zo(r,o,e,a,l,c,0),o}function Gd(i,t,e,s,n){let r;if(n===sg(i,t,e,s)>0)for(let o=t;o<e;o+=s)r=jf(o/s|0,i[o],i[o+1],r);else for(let o=e-s;o>=t;o-=s)r=jf(o/s|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(Ho(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,s;do if(s=!1,!e.steiner&&(br(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function zo(i,t,e,s,n,r,o){if(!i)return;!o&&r&&Km(i,s,n,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wm(i,s,n,r):Gm(i)){t.push(l.i,i.i,c.i),Ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$m(Ms(i),t),zo(i,t,e,s,n,r,2)):o===2&&Xm(i,t,e,s,n,r):zo(Ms(i),t,e,s,n,r,1);break}}}function Gm(i){let t=i.prev,e=i,s=i.next;if(Re(t,e,s)>=0)return!1;let n=t.x,r=e.x,o=s.x,a=t.y,l=e.y,c=s.y,h=Math.min(n,r,o),u=Math.min(a,l,c),d=Math.max(n,r,o),f=Math.max(a,l,c),g=s.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ho(n,a,r,l,o,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wm(i,t,e,s){let n=i.prev,r=i,o=i.next;if(Re(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),p=Math.max(h,u,d),m=Ph(f,g,t,e,s),T=Ph(v,p,t,e,s),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=T;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=p&&S!==n&&S!==o&&ho(a,h,l,u,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==n&&y!==o&&ho(a,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=p&&S!==n&&S!==o&&ho(a,h,l,u,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=T;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==n&&y!==o&&ho(a,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $m(i,t){let e=i;do{let s=e.prev,n=e.next.next;!br(s,n)&&$d(s,e,e.next,n)&&Vo(s,n)&&Vo(n,s)&&(t.push(s.i,e.i,n.i),Ho(e),Ho(e.next),e=i=n),e=e.next}while(e!==i);return Ms(e)}function Xm(i,t,e,s,n,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eg(o,a)){let l=Xd(o,a);o=Ms(o,o.next),l=Ms(l,l.next),zo(o,t,e,s,n,r,0),zo(l,t,e,s,n,r,0);return}a=a.next}o=o.next}while(o!==i)}function qm(i,t,e,s){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*s,l=r<o-1?t[r+1]*s:i.length,c=Gd(i,a,l,s,!1);c===c.next&&(c.steiner=!0),n.push(tg(c))}n.sort(Ym);for(let r=0;r<n.length;r++)e=Zm(n[r],e);return e}function Ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let s=(i.next.y-i.y)/(i.next.x-i.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=s-n}return e}function Zm(i,t){let e=jm(i,t);if(!e)return t;let s=Xd(e,i);return Ms(s,s.next),Ms(e,e.next)}function jm(i,t){let e=t,s=i.x,n=i.y,r=-1/0,o;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===s))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(s>=e.x&&e.x>=l&&s!==e.x&&Wd(n<c?s:r,n,l,c,n<c?r:s,n,e.x,e.y)){let u=Math.abs(n-e.y)/(s-e.x);Vo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Jm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Jm(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Km(i,t,e,s){let n=i;do n.z===0&&(n.z=Ph(n.x,n.y,t,e,s)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==i);n.prevZ.nextZ=null,n.prevZ=null,Qm(n)}function Qm(i){let t,e=1;do{let s=i,n;i=null;let r=null;for(t=0;s;){t++;let o=s,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||s.z<=o.z)?(n=s,s=s.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=o}r.nextZ=null,e*=2}while(t>1);return i}function Ph(i,t,e,s,n){return i=(i-e)*n|0,t=(t-s)*n|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wd(i,t,e,s,n,r,o,a){return(n-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(s-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(s-a)}function ho(i,t,e,s,n,r,o,a){return!(i===o&&t===a)&&Wd(i,t,e,s,n,r,o,a)}function eg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ng(i,t)&&(Vo(i,t)&&Vo(t,i)&&ig(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||br(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function $d(i,t,e,s){let n=Ka(Re(i,t,e)),r=Ka(Re(i,t,s)),o=Ka(Re(e,s,i)),a=Ka(Re(e,s,t));return!!(n!==r&&o!==a||n===0&&Ja(i,e,t)||r===0&&Ja(i,s,t)||o===0&&Ja(e,i,s)||a===0&&Ja(e,t,s))}function Ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ka(i){return i>0?1:i<0?-1:0}function ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vo(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function ig(i,t){let e=i,s=!1,n=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==i);return s}function Xd(i,t){let e=Dh(i.i,i.x,i.y),s=Dh(t.i,t.x,t.y),n=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=n,n.prev=e,s.next=e,e.prev=s,r.next=s,s.prev=r,s}function jf(i,t,e,s){let n=Dh(i,t,e);return s?(n.next=s.next,n.prev=s,s.next.prev=n,s.next=n):(n.prev=n,n.next=n),n}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(i,t,e,s){let n=0;for(let r=t,o=e-s;r<e;r+=s)n+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return n}var Lh=class{static triangulate(t,e,s=2){return Hm(t,e,s)}},li=class i{static area(t){let e=t.length,s=0;for(let n=e-1,r=0;r<e;n=r++)s+=t[n].x*t[r].y-t[r].x*t[n].y;return s*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let s=[],n=[],r=[];Jf(t),Kf(s,t);let o=t.length;e.forEach(Jf);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Kf(s,e[l]);let a=Lh.triangulate(s,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends oe{constructor(t=new Qn([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let s=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(n,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:rg,S,y=!1,x,_,w,E;m&&(S=m.getSpacedPoints(h),y=!0,d=!1,x=m.computeFrenetFrames(h,!1),_=new k,w=new k,E=new k),d||(p=0,f=0,g=0,v=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!li.isClockWise(M)){M=M.reverse();for(let j=0,Q=C.length;j<Q;j++){let W=C[j];li.isClockWise(W)&&(C[j]=W.reverse())}}function A(j){let W=10000000000000001e-36,nt=j[0];for(let yt=1;yt<=j.length;yt++){let ft=yt%j.length,at=j[ft],Nt=at.x-nt.x,zt=at.y-nt.y,F=Nt*Nt+zt*zt,D=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(nt.x),Math.abs(nt.y)),z=W*D*D;if(F<=z){j.splice(ft,1),yt--;continue}nt=at}}A(M),C.forEach(A);let I=C.length,P=M;for(let j=0;j<I;j++){let Q=C[j];M=M.concat(Q)}function L(j,Q,W){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Q,W)}let N=M.length;function O(j,Q,W){let nt,yt,ft,at=j.x-Q.x,Nt=j.y-Q.y,zt=W.x-j.x,F=W.y-j.y,D=at*at+Nt*Nt,z=at*F-Nt*zt;if(Math.abs(z)>Number.EPSILON){let X=Math.sqrt(D),lt=Math.sqrt(zt*zt+F*F),st=Q.x-Nt/X,Bt=Q.y+at/X,At=W.x-F/lt,Lt=W.y+zt/lt,ht=((At-st)*F-(Lt-Bt)*zt)/(at*F-Nt*zt);nt=st+at*ht-j.x,yt=Bt+Nt*ht-j.y;let tt=nt*nt+yt*yt;if(tt<=2)return new St(nt,yt);ft=Math.sqrt(tt/2)}else{let X=!1;at>Number.EPSILON?zt>Number.EPSILON&&(X=!0):at<-Number.EPSILON?zt<-Number.EPSILON&&(X=!0):Math.sign(Nt)===Math.sign(F)&&(X=!0),X?(nt=-Nt,yt=at,ft=Math.sqrt(D)):(nt=at,yt=Nt,ft=Math.sqrt(D/2))}return new St(nt/ft,yt/ft)}let G=[];for(let j=0,Q=P.length,W=Q-1,nt=j+1;j<Q;j++,W++,nt++)W===Q&&(W=0),nt===Q&&(nt=0),G[j]=O(P[j],P[W],P[nt]);let J=[],ct,ut=G.concat();for(let j=0,Q=I;j<Q;j++){let W=C[j];ct=[];for(let nt=0,yt=W.length,ft=yt-1,at=nt+1;nt<yt;nt++,ft++,at++)ft===yt&&(ft=0),at===yt&&(at=0),ct[nt]=O(W[nt],W[ft],W[at]);J.push(ct),ut=ut.concat(ct)}let Pt;if(p===0)Pt=li.triangulateShape(P,C);else{let j=[],Q=[];for(let W=0;W<p;W++){let nt=W/p,yt=f*Math.cos(nt*Math.PI/2),ft=g*Math.sin(nt*Math.PI/2)+v;for(let at=0,Nt=P.length;at<Nt;at++){let zt=L(P[at],G[at],ft);vt(zt.x,zt.y,-yt),nt===0&&j.push(zt)}for(let at=0,Nt=I;at<Nt;at++){let zt=C[at];ct=J[at];let F=[];for(let D=0,z=zt.length;D<z;D++){let X=L(zt[D],ct[D],ft);vt(X.x,X.y,-yt),nt===0&&F.push(X)}nt===0&&Q.push(F)}}Pt=li.triangulateShape(j,Q)}let rt=Pt.length,xt=g+v;for(let j=0;j<N;j++){let Q=d?L(M[j],ut[j],xt):M[j];y?(w.copy(x.normals[0]).multiplyScalar(Q.x),_.copy(x.binormals[0]).multiplyScalar(Q.y),E.copy(S[0]).add(w).add(_),vt(E.x,E.y,E.z)):vt(Q.x,Q.y,0)}for(let j=1;j<=h;j++)for(let Q=0;Q<N;Q++){let W=d?L(M[Q],ut[Q],xt):M[Q];y?(w.copy(x.normals[j]).multiplyScalar(W.x),_.copy(x.binormals[j]).multiplyScalar(W.y),E.copy(S[j]).add(w).add(_),vt(E.x,E.y,E.z)):vt(W.x,W.y,u/h*j)}for(let j=p-1;j>=0;j--){let Q=j/p,W=f*Math.cos(Q*Math.PI/2),nt=g*Math.sin(Q*Math.PI/2)+v;for(let yt=0,ft=P.length;yt<ft;yt++){let at=L(P[yt],G[yt],nt);vt(at.x,at.y,u+W)}for(let yt=0,ft=C.length;yt<ft;yt++){let at=C[yt];ct=J[yt];for(let Nt=0,zt=at.length;Nt<zt;Nt++){let F=L(at[Nt],ct[Nt],nt);y?vt(F.x,F.y+S[h-1].y,S[h-1].x+W):vt(F.x,F.y,u+W)}}}V(),K();function V(){let j=n.length/3;if(d){let Q=0,W=N*Q;for(let nt=0;nt<rt;nt++){let yt=Pt[nt];dt(yt[2]+W,yt[1]+W,yt[0]+W)}Q=h+p*2,W=N*Q;for(let nt=0;nt<rt;nt++){let yt=Pt[nt];dt(yt[0]+W,yt[1]+W,yt[2]+W)}}else{for(let Q=0;Q<rt;Q++){let W=Pt[Q];dt(W[2],W[1],W[0])}for(let Q=0;Q<rt;Q++){let W=Pt[Q];dt(W[0]+N*h,W[1]+N*h,W[2]+N*h)}}s.addGroup(j,n.length/3-j,0)}function K(){let j=n.length/3,Q=0;mt(P,Q),Q+=P.length;for(let W=0,nt=C.length;W<nt;W++){let yt=C[W];mt(yt,Q),Q+=yt.length}s.addGroup(j,n.length/3-j,1)}function mt(j,Q){let W=j.length;for(;--W>=0;){let nt=W,yt=W-1;yt<0&&(yt=j.length-1);for(let ft=0,at=h+p*2;ft<at;ft++){let Nt=N*ft,zt=N*(ft+1),F=Q+nt+Nt,D=Q+yt+Nt,z=Q+yt+zt,X=Q+nt+zt;_t(F,D,z,X)}}}function vt(j,Q,W){l.push(j),l.push(Q),l.push(W)}function dt(j,Q,W){wt(j),wt(Q),wt(W);let nt=n.length/3,yt=T.generateTopUV(s,n,nt-3,nt-2,nt-1);B(yt[0]),B(yt[1]),B(yt[2])}function _t(j,Q,W,nt){wt(j),wt(Q),wt(nt),wt(Q),wt(W),wt(nt);let yt=n.length/3,ft=T.generateSideWallUV(s,n,yt-6,yt-3,yt-2,yt-1);B(ft[0]),B(ft[1]),B(ft[3]),B(ft[1]),B(ft[2]),B(ft[3])}function wt(j){n.push(l[j*3+0]),n.push(l[j*3+1]),n.push(l[j*3+2])}function B(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return og(e,s,t)}static fromJSON(t,e){let s=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];s.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new xc[n.type]().fromJSON(n)),new i(s,t.options)}},rg={generateTopUV:function(i,t,e,s,n){let r=t[e*3],o=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[n*3],h=t[n*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,s,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],u=t[s*3+2],d=t[n*3],f=t[n*3+1],g=t[n*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-g),new St(v,1-m)]:[new St(a,1-l),new St(h,1-u),new St(f,1-g),new St(p,1-m)]}};function og(i,t,e){if(e.shapes=[],Array.isArray(i))for(let s=0,n=i.length;s<n;s++){let r=i[s];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var di=class i extends yr{constructor(t=1,e=0){let s=(1+Math.sqrt(5))/2,n=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ws=class i extends oe{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,s=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:n},e=Math.floor(e),n=re(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,d=new St,f=new k,g=new k,v=new k,p=0,m=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:p=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[T+1].x-t[T].x,m=t[T+1].y-t[T].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let T=0;T<=e;T++){let S=s+T*h*n,y=Math.sin(S),x=Math.cos(S);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*x,o.push(u.x,u.y,u.z),d.x=T/e,d.y=_/(t.length-1),a.push(d.x,d.y);let w=l[3*_+0]*y,E=l[3*_+1],b=l[3*_+0]*x;c.push(w,E,b)}}for(let T=0;T<e;T++)for(let S=0;S<t.length-1;S++){let y=S+T*t.length,x=y,_=y+t.length,w=y+t.length+1,E=y+1;r.push(x,_,E),r.push(w,E,_)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Go=class i extends yr{constructor(t=1,e=0){let s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},He=class i extends oe{constructor(t=1,e=1,s=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(s),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let T=m*d-o;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-T,0),v.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let S=T+c*m,y=T+c*(m+1),x=T+1+c*(m+1),_=T+1+c*m;f.push(S,y,_),f.push(y,x,_)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pi=class i extends oe{constructor(t=.5,e=1,s=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:n,thetaStart:r,thetaLength:o},s=Math.max(3,s),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new k,g=new St;for(let v=0;v<=n;v++){for(let p=0;p<=s;p++){let m=r+p/s*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){let p=v*(s+1);for(let m=0;m<s;m++){let T=m+p,S=T,y=T+s+1,x=T+s+2,_=T+1;a.push(S,y,_),a.push(y,x,_)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mr=class i extends oe{constructor(t=new Qn([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let s=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(s),this.setAttribute("position",new jt(n,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let u=n.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let T=g[p];li.isClockWise(T)===!0&&(g[p]=T.reverse())}let v=li.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let T=g[p];f=f.concat(T)}for(let p=0,m=f.length;p<m;p++){let T=f[p];n.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let p=0,m=v.length;p<m;p++){let T=v[p],S=T[0]+u,y=T[1]+u,x=T[2]+u;s.push(S,y,x),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ag(e,t)}static fromJSON(t,e){let s=[];for(let n=0,r=t.shapes.length;n<r;n++){let o=e[t.shapes[n]];s.push(o)}return new i(s,t.curveSegments)}};function ag(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,s=i.length;e<s;e++){let n=i[e];t.shapes.push(n.uuid)}else t.shapes.push(i.uuid);return t}var xn=class i extends oe{constructor(t=1,e=32,s=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,d=new k,f=[],g=[],v=[],p=[];for(let m=0;m<=s;m++){let T=[],S=m/s,y=0;m===0&&o===0?y=.5/e:m===s&&l===Math.PI&&(y=-.5/e);for(let x=0;x<=e;x++){let _=x/e;u.x=-t*Math.cos(n+_*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(n+_*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(_+y,1-S),T.push(c++)}h.push(T)}for(let m=0;m<s;m++)for(let T=0;T<e;T++){let S=h[m][T+1],y=h[m][T],x=h[m+1][T],_=h[m+1][T+1];(m!==0||o>0)&&f.push(S,y,_),(m!==s-1||l<Math.PI)&&f.push(y,x,_)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wo=class i extends oe{constructor(t=new Bo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,s=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new St,h=new k,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function v(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),T(),m()}function p(S){h=t.getPointAt(S/e,h);let y=o.normals[S],x=o.binormals[S];for(let _=0;_<=n;_++){let w=_/n*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+E*x.x,l.y=b*y.y+E*x.y,l.z=b*y.z+E*x.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=n;y++){let x=(n+1)*(S-1)+(y-1),_=(n+1)*S+(y-1),w=(n+1)*S+y,E=(n+1)*(S-1)+y;g.push(x,_,E),g.push(_,w,E)}}function T(){for(let S=0;S<=e;S++)for(let y=0;y<=n;y++)c.x=S/e,c.y=y/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Oe=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sr=class extends Oe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $o=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wr=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,s,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,n=e[s],r=e[s-1];n:{t:{let o;e:{i:if(!(t<n)){for(let a=s+2;;){if(n===void 0){if(t<r)break i;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===a)break;if(r=n,n=e[++s],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(s=2,r=a);for(let l=s-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(n=r,r=e[--s-1],t>=r)break t}o=s,s=0;break e}break n}for(;s<o;){let a=s+o>>>1;t<e[a]?o=a:s=a+1}if(n=e[s],r=e[s-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,r,n)}return this.interpolate_(s,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=s[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Ts{constructor(t,e,s,n){super(t,e,s,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,s){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,a=2*e-s;break;case Eh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,l=2*s-e;break;case Eh:o=1,l=s+n[1]-n[0];break;default:o=t-1,l=e}let c=(s-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-s),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,s,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(s-e)/(n-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,T=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*v+.5*g,y=f*p-f*v;for(let x=0;x!==a;++x)r[x]=m*o[h+x]+T*o[c+x]+S*o[l+x]+y*o[u+x];return r}},bc=class extends Ts{constructor(t,e,s,n){super(t,e,s,n)}interpolate_(t,e,s,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(s-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Mc=class extends Ts{constructor(t,e,s,n){super(t,e,s,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,s,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(s,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(s.interpolation=n)}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,n=e.length;s!==n;++s)e[s]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,n=e.length;s!==n;++s)e[s]*=t}return this}trim(t,e){let s=this.times,n=s.length,r=0,o=n-1;for(;r!==n&&s[r]<t;)++r;for(;o!==-1&&s[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=s.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,n=this.values,r=s.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=s[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&cg(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),n=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*s,d=u-s,f=u+s;for(let g=0;g!==s;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*s,d=o*s;for(let f=0;f!==s;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*s,l=o*s,c=0;c!==s;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,n=new s(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=rc;var es=class extends Dn{constructor(t,e,s){super(t,e,s)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=go;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Dn{constructor(t,e,s,n){super(t,e,s,n)}};Sc.prototype.ValueTypeName="color";var wc=class extends Dn{constructor(t,e,s,n){super(t,e,s,n)}};wc.prototype.ValueTypeName="number";var Tc=class extends Ts{constructor(t,e,s,n){super(t,e,s,n)}interpolate_(t,e,s,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(s-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends Dn{constructor(t,e,s,n){super(t,e,s,n)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Dn{constructor(t,e,s){super(t,e,s)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=go;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Dn{constructor(t,e,s,n){super(t,e,s,n)}};Ac.prototype.ValueTypeName="vector";var ec={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ec=class{constructor(t,e,s){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qd=new Ec,Tr=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let s=this;return new Promise(function(n,r){s.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=new WeakMap,Cc=class extends Tr{constructor(t){super(t)}load(t,e,s,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ec.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:e,onError:n})}return o}let a=dr("img");function l(){h(),e&&e(this);let u=lr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}lr.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),ec.remove(`image:${t}`);let d=lr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}lr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ec.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Bi=class extends Tr{constructor(t){super(t)}load(t,e,s,n){let r=new an,o=new Cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},s,n),r}},Ar=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Er=class extends Ar{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new ae,Qf=new k,td=new k,Uh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,s=this.matrix;Qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qf),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qo=class extends So{constructor(t=-1,e=1,s=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=s-t,o=s+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Uh{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Yo=class extends Ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var eu="\\[\\]\\.:\\/",lg=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",hg="[^"+eu.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",nu),fg=/(WCOD+)?/.source.replace("WCOD",hg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),mg=new RegExp("^"+ug+fg+dg+pg+"$"),gg=["material","materials","bones","map"],Nh=class{constructor(t,e,s){let n=s||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,n=this._bindings[s];n!==void 0&&n.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=s.length;n!==r;++n)s[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},Me=class i{constructor(t,e,s){this.path=e,this.parsedPath=s||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,s):new i(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(t){let e=mg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=s.nodeName&&s.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=s.nodeName.substring(n+1);gg.indexOf(r)!==-1&&(s.nodeName=s.nodeName.substring(0,n),s.objectName=r)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=s(a.children);if(l)return l}return null},n=s(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let n=0,r=s.length;n!==r;++n)t[e++]=s[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let n=0,r=s.length;n!==r;++n)s[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let n=0,r=s.length;n!==r;++n)s[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let n=0,r=s.length;n!==r;++n)s[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Nh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);function iu(i,t,e,s){let n=xg(s);switch(e){case Xh:return i*t;case Ur:return i*t/n.components*n.byteLength;case Qo:return i*t/n.components*n.byteLength;case Yh:return i*t*2/n.components*n.byteLength;case $c:return i*t*2/n.components*n.byteLength;case qh:return i*t*3/n.components*n.byteLength;case Mn:return i*t*4/n.components*n.byteLength;case Xc:return i*t*4/n.components*n.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Jc:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(i){switch(i){case ti:case Hh:return{byteLength:1,components:1};case Ir:case Gh:case Pr:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case zi:case Hc:case In:return{byteLength:4,components:1};case Wh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yp(){let i=null,t=!1,e=null,s=null;function n(r,o){e(r,o),s=i.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(s=i.requestAnimationFrame(n),t=!0)},stop:function(){i.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function s(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,mx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,a1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,R1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,G1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,W1=`#define PHONG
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
}`,$1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Y1=`#define TOON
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
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ty=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Sg,alphahash_pars_fragment:wg,alphamap_fragment:Tg,alphamap_pars_fragment:Ag,alphatest_fragment:Eg,alphatest_pars_fragment:Cg,aomap_fragment:Rg,aomap_pars_fragment:Ig,batching_pars_vertex:Pg,batching_vertex:Dg,begin_vertex:Lg,beginnormal_vertex:Ug,bsdfs:Fg,iridescence_fragment:Ng,bumpmap_pars_fragment:Bg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Vg,color_fragment:Hg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:$g,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:jg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:Qg,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:cx,fog_pars_fragment:lx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:fx,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:_x,lights_physical_fragment:vx,lights_physical_pars_fragment:bx,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:wx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Cx,map_fragment:Rx,map_pars_fragment:Ix,map_particle_fragment:Px,map_particle_pars_fragment:Dx,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:Nx,morphnormal_vertex:Bx,morphtarget_pars_vertex:Ox,morphtarget_vertex:kx,normal_fragment_begin:zx,normal_fragment_maps:Vx,normal_pars_fragment:Hx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:jx,packing:Jx,premultiplied_alpha_fragment:Kx,project_vertex:Qx,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:o1,shadowmask_pars_fragment:a1,skinbase_vertex:c1,skinning_pars_vertex:l1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:y1,uv_pars_vertex:_1,uv_vertex:v1,worldpos_vertex:b1,background_vert:M1,background_frag:S1,backgroundCube_vert:w1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:E1,depth_vert:C1,depth_frag:R1,distanceRGBA_vert:I1,distanceRGBA_frag:P1,equirect_vert:D1,equirect_frag:L1,linedashed_vert:U1,linedashed_frag:F1,meshbasic_vert:N1,meshbasic_frag:B1,meshlambert_vert:O1,meshlambert_frag:k1,meshmatcap_vert:z1,meshmatcap_frag:V1,meshnormal_vert:H1,meshnormal_frag:G1,meshphong_vert:W1,meshphong_frag:$1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:j1,points_frag:J1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:ty,sprite_frag:ey},Ut={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},xi={basic:{uniforms:un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:un([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:un([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:un([Ut.points,Ut.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:un([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:un([Ut.common,Ut.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:un([Ut.sprite,Ut.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:un([Ut.common,Ut.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:un([Ut.lights,Ut.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};xi.physical={uniforms:un([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Sl={r:0,b:0,g:0},Rs=new Hn,ny=new ae;function iy(i,t,e,s,n,r,o){let a=new Rt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function v(S){let y=!1,x=g(S);x===null?m(a,l):x&&x.isColor&&(m(x,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?s.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===Jo)?(h===void 0&&(h=new Vt(new Qe(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Cs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Rs.copy(y.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Rs)),h.material.toneMapped=le.getTransfer(x.colorSpace)!==ge,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Vt(new He(2,2),new cn({name:"BackgroundMaterial",uniforms:Cs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,y){S.getRGB(Sl,Qh(i)),s.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:v,addToRenderList:p,dispose:T}}function sy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},n=d(null),r=n,o=!1;function a(M,C,R,A,I){let P=!1,L=u(A,R,C);r!==L&&(r=L,c(r.object)),P=f(M,A,R,I),P&&g(M,A,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,y(M,C,R,A),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,R){let A=R.wireframe===!0,I=s[M.id];I===void 0&&(I={},s[M.id]=I);let P=I[C.id];P===void 0&&(P={},I[C.id]=P);let L=P[A];return L===void 0&&(L=d(l()),P[A]=L),L}function d(M){let C=[],R=[],A=[];for(let I=0;I<e;I++)C[I]=0,R[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:M,attributes:{},index:null}}function f(M,C,R,A){let I=r.attributes,P=C.attributes,L=0,N=R.getAttributes();for(let O in N)if(N[O].location>=0){let J=I[O],ct=P[O];if(ct===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;L++}return r.attributesNum!==L||r.index!==A}function g(M,C,R,A){let I={},P=C.attributes,L=0,N=R.getAttributes();for(let O in N)if(N[O].location>=0){let J=P[O];J===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),I[O]=ct,L++}r.attributes=I,r.attributesNum=L,r.index=A}function v(){let M=r.newAttributes;for(let C=0,R=M.length;C<R;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){let R=r.newAttributes,A=r.enabledAttributes,I=r.attributeDivisors;R[M]=1,A[M]===0&&(i.enableVertexAttribArray(M),A[M]=1),I[M]!==C&&(i.vertexAttribDivisor(M,C),I[M]=C)}function T(){let M=r.newAttributes,C=r.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==M[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function S(M,C,R,A,I,P,L){L===!0?i.vertexAttribIPointer(M,C,R,I,P):i.vertexAttribPointer(M,C,R,A,I,P)}function y(M,C,R,A){v();let I=A.attributes,P=R.getAttributes(),L=C.defaultAttributeValues;for(let N in P){let O=P[N];if(O.location>=0){let G=I[N];if(G===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let J=G.normalized,ct=G.itemSize,ut=t.get(G);if(ut===void 0)continue;let Pt=ut.buffer,rt=ut.type,xt=ut.bytesPerElement,V=rt===i.INT||rt===i.UNSIGNED_INT||G.gpuType===Hc;if(G.isInterleavedBufferAttribute){let K=G.data,mt=K.stride,vt=G.offset;if(K.isInstancedInterleavedBuffer){for(let dt=0;dt<O.locationSize;dt++)m(O.location+dt,K.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<O.locationSize;dt++)p(O.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let dt=0;dt<O.locationSize;dt++)S(O.location+dt,ct/O.locationSize,rt,J,mt*xt,(vt+ct/O.locationSize*dt)*xt,V)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)m(O.location+K,G.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<O.locationSize;K++)p(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let K=0;K<O.locationSize;K++)S(O.location+K,ct/O.locationSize,rt,J,ct*xt,ct/O.locationSize*K*xt,V)}}else if(L!==void 0){let J=L[N];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}T()}function x(){E();for(let M in s){let C=s[M];for(let R in C){let A=C[R];for(let I in A)h(A[I].object),delete A[I];delete C[R]}delete s[M]}}function _(M){if(s[M.id]===void 0)return;let C=s[M.id];for(let R in C){let A=C[R];for(let I in A)h(A[I].object),delete A[I];delete C[R]}delete s[M.id]}function w(M){for(let C in s){let R=s[C];if(R[M.id]===void 0)continue;let A=R[M.id];for(let I in A)h(A[I].object),delete A[I];delete R[M.id]}}function E(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:x,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:T}}function ry(i,t,e){let s;function n(c){s=c}function r(c,h){i.drawArrays(s,c,h),e.update(h,s,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(s,c,h,u),e.update(h,s,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,s,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(s,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,s,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function oy(i,t,e,s){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==Mn&&s.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ti&&s.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:x,maxSamples:_}}function ay(i){let t=this,e=null,s=0,n=!1,r=!1,o=new ci,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||s!==0||n;return n=d,s=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let T=r?0:s,S=T*4,y=m.clippingState||null;l.value=y,y=h(g,d,S,f);for(let x=0;x!==S;++x)y[x]=e[x];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=f;S!==v;++S,y+=4)o.copy(u[S]).applyMatrix4(T,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function cy(i){let t=new WeakMap;function e(o,a){return a===kc?o.mapping=As:a===zc&&(o.mapping=Es),o}function s(o){if(o&&o.isTexture){let a=o.mapping;if(a===kc||a===zc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:s,dispose:r}}var Nr=4,Yd=[.125,.215,.35,.446,.526,.582],Ds=20,su=new qo,Zd=new Rt,ru=null,ou=0,au=0,cu=!1,Ps=(1+Math.sqrt(5))/2,Fr=1/Ps,jd=[new k(-Ps,Fr,0),new k(Ps,Fr,0),new k(-Fr,0,Ps),new k(Fr,0,Ps),new k(0,Ps,-Fr),new k(0,Ps,Fr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ly=new k,Al=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,s=.1,n=100,r={}){let{size:o=256,position:a=ly}=r;ru=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,s,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ru,ou,au),this._renderer.xr.enabled=cu,t.scissorTest=!1,wl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ru=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=e||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,s={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Pr,format:Mn,colorSpace:vs,depthBuffer:!1},n=Jd(t,e,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(t,e,s);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,t,e)}return n}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,su)}_sceneToCubeUV(t,e,s,n,r){let l=new Xe(90,1,e,s),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Zd),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let v=new Se({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new Vt(new Qe,v),m=!1,T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,m=!0):(v.color.copy(Zd),m=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let x=this._cubeSize;wl(n,y*x,S>2?x:0,x,x),u.setRenderTarget(n),m&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let s=this._renderer,n=t.mapping===As||t.mapping===Es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wl(e,0,0,3*l,2*l),s.setRenderTarget(e),s.render(o,su)}_applyPMREM(t){let e=this._renderer,s=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jd[(n-r-1)%jd.length];this._blur(t,r-1,r,o,a)}e.autoClear=s}_blur(t,e,s,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,s,n,"latitudinal",r),this._halfBlur(o,t,s,s,n,"longitudinal",r)}_halfBlur(t,e,s,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Vt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[s]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Ds;p>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ds}`);let m=[],T=0;for(let w=0;w<Ds;++w){let E=w/v,b=Math.exp(-E*E/2);m.push(b),w===0?T+=b:w<p&&(T+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/T;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-s;let y=this._sizeLods[n],x=3*y*(n>S-Nr?n-S+Nr:0),_=4*(this._cubeSize-y);wl(e,x,_,3*y,2*y),l.setRenderTarget(e),l.render(u,su)}};function hy(i){let t=[],e=[],s=[],n=i,r=i-Nr+1+Yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>i-Nr?l=Yd[o-i+Nr-1]:o===0&&(l=0),s.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,T=new Float32Array(v*g*f),S=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let _=0;_<f;_++){let w=_%3*2/3-1,E=_>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];T.set(b,v*g*_),S.set(d,p*g*_);let M=[_,_,_,_,_,_];y.set(M,m*g*_)}let x=new oe;x.setAttribute("position",new Qt(T,v)),x.setAttribute("uv",new Qt(S,p)),x.setAttribute("faceIndex",new Qt(y,m)),t.push(x),n>Nr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:s}}function Jd(i,t,e){let s=new ui(i,t,e);return s.texture.mapping=Jo,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function wl(i,t,e,s,n){i.viewport.set(t,e,s,n),i.scissor.set(t,e,s,n)}function uy(i,t,e){let s=new Float32Array(Ds),n=new k(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Kd(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Qd(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fy(i){let t=new WeakMap,e=null;function s(a){if(a&&a.isTexture){let l=a.mapping,c=l===kc||l===zc,h=l===As||l===Es;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Al(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Al(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:s,dispose:o}}function dy(i){let t={};function e(s){if(t[s]!==void 0)return t[s];let n;switch(s){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(s)}return t[s]=n,n}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let n=e(s);return n===null&&pr("THREE.WebGLRenderer: "+s+" extension not supported."),n}}}function py(i,t,e,s){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),s.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let T=f.array;v=f.version;for(let S=0,y=T.length;S<y;S+=3){let x=T[S+0],_=T[S+1],w=T[S+2];d.push(x,_,_,w,w,x)}}else if(g!==void 0){let T=g.array;v=g.version;for(let S=0,y=T.length/3-1;S<y;S+=3){let x=S+0,_=S+1,w=S+2;d.push(x,_,_,w,w,x)}}else return;let p=new(Kh(d)?Mo:bo)(d,1);p.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function my(i,t,e){let s;function n(d){s=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(s,f,r,d*o),e.update(f,s,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(s,f,r,d*o,g),e.update(f,s,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,s,1)}function u(d,f,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(s,f,0,r,d,0,v,0,g);let m=0;for(let T=0;T<g;T++)m+=f[T]*v[T];e.update(m,s,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:s}}function xy(i,t,e){let s=new WeakMap,n=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=s.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),s.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*x*4*u),w=new bs(_,y,x,u);w.type=In,w.needsUpdate=!0;let E=S*4;for(let M=0;M<u;M++){let C=p[M],R=m[M],A=T[M],I=y*x*4*M;for(let P=0;P<C.count;P++){let L=P*E;f===!0&&(n.fromBufferAttribute(C,P),_[I+L+0]=n.x,_[I+L+1]=n.y,_[I+L+2]=n.z,_[I+L+3]=0),g===!0&&(n.fromBufferAttribute(R,P),_[I+L+4]=n.x,_[I+L+5]=n.y,_[I+L+6]=n.z,_[I+L+7]=0),v===!0&&(n.fromBufferAttribute(A,P),_[I+L+8]=n.x,_[I+L+9]=n.y,_[I+L+10]=n.z,_[I+L+11]=A.itemSize===4?n.w:1)}}d={count:u,texture:w,size:new St(y,x)},s.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yy(i,t,e,s){let n=new WeakMap;function r(l){let c=s.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var _p=new an,tp=new Po(1,1),vp=new bs,bp=new lc,Mp=new wo,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Or(i,t,e){let s=i[0];if(s<=0||s>0)return i;let n=t*e,r=ep[n];if(r===void 0&&(r=new Float32Array(n),ep[n]=r),t!==0){s.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,s=t.length;e<s;e++)i[e]=t[e]}function Cl(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let s=0;s!==t;++s)e[s]=i.allocateTextureUnit();return e}function _y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Sy(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,s))return;rp.set(s),i.uniformMatrix2fv(this.addr,!1,rp),We(e,s)}}function wy(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,s))return;sp.set(s),i.uniformMatrix3fv(this.addr,!1,sp),We(e,s)}}function Ty(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,s))return;ip.set(s),i.uniformMatrix4fv(this.addr,!1,ip),We(e,s)}}function Ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Uy(i,t,e){let s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n);let r;this.type===i.SAMPLER_2D_SHADOW?(tp.compareFunction=Zh,r=tp):r=_p,e.setTexture2D(t||r,n)}function Fy(i,t,e){let s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture3D(t||bp,n)}function Ny(i,t,e){let s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTextureCube(t||Mp,n)}function By(i,t,e){let s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture2DArray(t||vp,n)}function Oy(i){switch(i){case 5126:return _y;case 35664:return vy;case 35665:return by;case 35666:return My;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Iy;case 36294:return Py;case 36295:return Dy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return By}}function ky(i,t){i.uniform1fv(this.addr,t)}function zy(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function Vy(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function Hy(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function Gy(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wy(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $y(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xy(i,t){i.uniform1iv(this.addr,t)}function qy(i,t){i.uniform2iv(this.addr,t)}function Yy(i,t){i.uniform3iv(this.addr,t)}function Zy(i,t){i.uniform4iv(this.addr,t)}function jy(i,t){i.uniform1uiv(this.addr,t)}function Jy(i,t){i.uniform2uiv(this.addr,t)}function Ky(i,t){i.uniform3uiv(this.addr,t)}function Qy(i,t){i.uniform4uiv(this.addr,t)}function t_(i,t,e){let s=this.cache,n=t.length,r=Cl(e,n);Ge(s,r)||(i.uniform1iv(this.addr,r),We(s,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||_p,r[o])}function e_(i,t,e){let s=this.cache,n=t.length,r=Cl(e,n);Ge(s,r)||(i.uniform1iv(this.addr,r),We(s,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||bp,r[o])}function n_(i,t,e){let s=this.cache,n=t.length,r=Cl(e,n);Ge(s,r)||(i.uniform1iv(this.addr,r),We(s,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Mp,r[o])}function i_(i,t,e){let s=this.cache,n=t.length,r=Cl(e,n);Ge(s,r)||(i.uniform1iv(this.addr,r),We(s,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||vp,r[o])}function s_(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Vy;case 35666:return Hy;case 35674:return Gy;case 35675:return Wy;case 35676:return $y;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return jy;case 36294:return Jy;case 36295:return Ky;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var hu=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},uu=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],s)}}},lu=/(\w+)(\])?(\[|\.)?/g;function op(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){let s=i.name,n=s.length;for(lu.lastIndex=0;;){let r=lu.exec(s),o=lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){op(e,c===void 0?new hu(a,i,t):new uu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fu(a),op(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<s;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);r_(r,o,this)}}setValue(t,e,s,n){let r=this.map[e];r!==void 0&&r.setValue(t,s,n)}setOptional(t,e,s){let n=e[s];n!==void 0&&this.setValue(t,s,n)}static upload(t,e,s,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let s=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&s.push(o)}return s}};function ap(i,t,e){let s=i.createShader(t);return i.shaderSource(s,e),i.compileShader(s),s}var o_=37297,a_=0;function c_(i,t){let e=i.split(`
`),s=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;s.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return s.join(`
`)}var cp=new ie;function l_(i){le._getMatrix(cp,le.workingColorSpace,i);let t=`mat3( ${cp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lp(i,t,e){let s=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(s&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(t),a)}else return r}function h_(i,t){let e=l_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u_(i,t){let e;switch(t){case Sd:e="Linear";break;case wd:e="Reinhard";break;case Td:e="Cineon";break;case jo:e="ACESFilmic";break;case Ed:e="AgX";break;case zh:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new k;function f_(){le.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function p_(i){let t=[];for(let e in i){let s=i[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function m_(i,t){let e={},s=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let n=0;n<s;n++){let r=i.getActiveAttrib(t,n),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sa(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(g_,y_)}var x_=new Map;function y_(i,t){let e=ee[t];if(e===void 0){let s=x_.get(t);if(s!==void 0)e=ee[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return du(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(__,v_)}function v_(i,t,e,s){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=s.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function dp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function b_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function M_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Es:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function w_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function T_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:s,maxMip:e}}function A_(i,t,e,s){let n=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=b_(e),c=M_(e),h=S_(e),u=w_(e),d=T_(e),f=d_(e),g=p_(r),v=n.createProgram(),p,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(p=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ee.tonemapping_pars_fragment:"",e.toneMapping!==ki?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=du(o),o=hp(o,e),o=up(o,e),a=du(a),a=hp(a,e),a=up(a,e),o=fp(o),a=fp(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=T+p+o,y=T+m+a,x=ap(n,n.VERTEX_SHADER,S),_=ap(n,n.FRAGMENT_SHADER,y);n.attachShader(v,x),n.attachShader(v,_),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let R=n.getProgramInfoLog(v)||"",A=n.getShaderInfoLog(x)||"",I=n.getShaderInfoLog(_)||"",P=R.trim(),L=A.trim(),N=I.trim(),O=!0,G=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,v,x,_);else{let J=lp(n,x,"vertex"),ct=lp(n,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+J+`
`+ct)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||N==="")&&(G=!1);G&&(C.diagnostics={runnable:O,programLog:P,vertexShader:{log:L,prefix:p},fragmentShader:{log:N,prefix:m}})}n.deleteShader(x),n.deleteShader(_),E=new Br(n,v),b=m_(n,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,o_)),M},this.destroy=function(){s.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=_,this}var E_=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,s=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(s),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new mu(t),e.set(t,s)),s}},mu=class{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}};function C_(i,t,e,s,n,r,o){let a=new vo,l=new pu,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,C,R,A){let I=R.fog,P=A.geometry,L=b.isMeshStandardMaterial?R.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),O=N&&N.mapping===Jo?N.image.height:null,G=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ct=J!==void 0?J.length:0,ut=0;P.morphAttributes.position!==void 0&&(ut=1),P.morphAttributes.normal!==void 0&&(ut=2),P.morphAttributes.color!==void 0&&(ut=3);let Pt,rt,xt,V;if(G){let Jt=xi[G];Pt=Jt.vertexShader,rt=Jt.fragmentShader}else Pt=b.vertexShader,rt=b.fragmentShader,l.update(b),xt=l.getVertexShaderID(b),V=l.getFragmentShaderID(b);let K=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),vt=A.isInstancedMesh===!0,dt=A.isBatchedMesh===!0,_t=!!b.map,wt=!!b.matcap,B=!!N,j=!!b.aoMap,Q=!!b.lightMap,W=!!b.bumpMap,nt=!!b.normalMap,yt=!!b.displacementMap,ft=!!b.emissiveMap,at=!!b.metalnessMap,Nt=!!b.roughnessMap,zt=b.anisotropy>0,F=b.clearcoat>0,D=b.dispersion>0,z=b.iridescence>0,X=b.sheen>0,lt=b.transmission>0,st=zt&&!!b.anisotropyMap,Bt=F&&!!b.clearcoatMap,At=F&&!!b.clearcoatNormalMap,Lt=F&&!!b.clearcoatRoughnessMap,ht=z&&!!b.iridescenceMap,tt=z&&!!b.iridescenceThicknessMap,it=X&&!!b.sheenColorMap,Dt=X&&!!b.sheenRoughnessMap,gt=!!b.specularMap,Tt=!!b.specularColorMap,Ht=!!b.specularIntensityMap,H=lt&&!!b.transmissionMap,pt=lt&&!!b.thicknessMap,bt=!!b.gradientMap,Ct=!!b.alphaMap,ot=b.alphaTest>0,q=!!b.alphaHash,Et=!!b.extensions,Gt=ki;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let ne={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:rt,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:dt,batchingColor:dt&&A._colorsTexture!==null,instancing:vt,instancingColor:vt&&A.instanceColor!==null,instancingMorph:vt&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:wt,envMap:B,envMapMode:B&&N.mapping,envMapCubeUVHeight:O,aoMap:j,lightMap:Q,bumpMap:W,normalMap:nt,displacementMap:d&&yt,emissiveMap:ft,normalMapObjectSpace:nt&&b.normalMapType===Id,normalMapTangentSpace:nt&&b.normalMapType===Ml,metalnessMap:at,roughnessMap:Nt,anisotropy:zt,anisotropyMap:st,clearcoat:F,clearcoatMap:Bt,clearcoatNormalMap:At,clearcoatRoughnessMap:Lt,dispersion:D,iridescence:z,iridescenceMap:ht,iridescenceThicknessMap:tt,sheen:X,sheenColorMap:it,sheenRoughnessMap:Dt,specularMap:gt,specularColorMap:Tt,specularIntensityMap:Ht,transmission:lt,transmissionMap:H,thicknessMap:pt,gradientMap:bt,opaque:b.transparent===!1&&b.blending===ys&&b.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ot,alphaHash:q,combine:b.combine,mapUv:_t&&v(b.map.channel),aoMapUv:j&&v(b.aoMap.channel),lightMapUv:Q&&v(b.lightMap.channel),bumpMapUv:W&&v(b.bumpMap.channel),normalMapUv:nt&&v(b.normalMap.channel),displacementMapUv:yt&&v(b.displacementMap.channel),emissiveMapUv:ft&&v(b.emissiveMap.channel),metalnessMapUv:at&&v(b.metalnessMap.channel),roughnessMapUv:Nt&&v(b.roughnessMap.channel),anisotropyMapUv:st&&v(b.anisotropyMap.channel),clearcoatMapUv:Bt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:it&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(b.sheenRoughnessMap.channel),specularMapUv:gt&&v(b.specularMap.channel),specularColorMapUv:Tt&&v(b.specularColorMap.channel),specularIntensityMapUv:Ht&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:pt&&v(b.thicknessMap.channel),alphaMapUv:Ct&&v(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(nt||zt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(_t||Ct),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:A.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:ft&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Le,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Et&&b.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&b.extensions.multiDraw===!0||dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(T(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],C;if(M){let R=xi[M];C=Vd.clone(R.uniforms)}else C=b.uniforms;return C}function x(b,M){let C;for(let R=0,A=h.length;R<A;R++){let I=h[R];if(I.cacheKey===M){C=I,++C.usedTimes;break}}return C===void 0&&(C=new A_(i,M,b,r),h.push(C)),C}function _(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:x,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:E}}function R_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function s(o){i.delete(o)}function n(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:s,update:n,dispose:r}}function I_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],s=[],n=[];function r(){t=0,e.length=0,s.length=0,n.length=0}function o(u,d,f,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,d,f,g,v,p){let m=o(u,d,f,g,v,p);f.transmission>0?s.push(m):f.transparent===!0?n.push(m):e.push(m)}function l(u,d,f,g,v,p){let m=o(u,d,f,g,v,p);f.transmission>0?s.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||I_),s.length>1&&s.sort(d||pp),n.length>1&&n.sort(d||pp)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:s,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function P_(){let i=new WeakMap;function t(s,n){let r=i.get(s),o;return r===void 0?(o=new mp,i.set(s,[o])):n>=r.length?(o=new mp,r.push(o)):o=r[n],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Rt};break;case"SpotLight":e={position:new k,direction:new k,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function L_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U_=0;function F_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){let t=new D_,e=L_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new k);let n=new k,r=new ae,o=new ae;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)s.probe[b].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,T=0,S=0,y=0,x=0,_=0,w=0;c.sort(F_);for(let b=0,M=c.length;b<M;b++){let C=c[b],R=C.color,A=C.intensity,I=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,u+=R.g*A,d+=R.b*A;else if(C.isLightProbe){for(let L=0;L<9;L++)s.probe[L].addScaledVector(C.sh.coefficients[L],A);w++}else if(C.isDirectionalLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,O=e.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,s.directionalShadow[f]=O,s.directionalShadowMap[f]=P,s.directionalShadowMatrix[f]=C.shadow.matrix,T++}s.directional[f]=L,f++}else if(C.isSpotLight){let L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(R).multiplyScalar(A),L.distance=I,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,s.spot[v]=L;let N=C.shadow;if(C.map&&(s.spotLightMap[x]=C.map,x++,N.updateMatrices(C),C.castShadow&&_++),s.spotLightMatrix[v]=N.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,s.spotShadow[v]=O,s.spotShadowMap[v]=P,y++}v++}else if(C.isRectAreaLight){let L=t.get(C);L.color.copy(R).multiplyScalar(A),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),s.rectArea[p]=L,p++}else if(C.isPointLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let N=C.shadow,O=e.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,s.pointShadow[g]=O,s.pointShadowMap[g]=P,s.pointShadowMatrix[g]=C.shadow.matrix,S++}s.point[g]=L,g++}else if(C.isHemisphereLight){let L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(A),L.groundColor.copy(C.groundColor).multiplyScalar(A),s.hemi[m]=L,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=u,s.ambient[2]=d;let E=s.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==y||E.numSpotMaps!==x||E.numLightProbes!==w)&&(s.directional.length=f,s.spot.length=v,s.rectArea.length=p,s.point.length=g,s.hemi.length=m,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=y,s.spotShadowMap.length=y,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=y+x-_,s.spotLightMap.length=x,s.numSpotLightShadowsWithMaps=_,s.numLightProbes=w,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=y,E.numSpotMaps=x,E.numLightProbes=w,s.version=U_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let S=c[m];if(S.isDirectionalLight){let y=s.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),u++}else if(S.isSpotLight){let y=s.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let y=s.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=s.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let y=s.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:s}}function gp(i){let t=new N_(i),e=[],s=[];function n(h){c.camera=h,e.length=0,s.length=0}function r(h){e.push(h)}function o(h){s.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B_(i){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new gp(i),t.set(n,[a])):r>=o.length?(a=new gp(i),o.push(a)):a=o[r],a}function s(){t=new WeakMap}return{get:e,dispose:s}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z_(i,t,e){let s=new fi,n=new St,r=new St,o=new Pe,a=new wr({depthPacking:bl}),l=new _c,c={},h=e.maxTextureSize,u={[Rn]:tn,[tn]:Rn,[Le]:Le},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:O_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let m=this.type;this.render=function(_,w,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Oi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=m!==mi&&this.type===mi,I=m===mi&&this.type!==mi;for(let P=0,L=_.length;P<L;P++){let N=_[P],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let G=O.getFrameExtents();if(n.multiply(G),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/G.x),n.x=r.x*G.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/G.y),n.y=r.y*G.y,O.mapSize.y=r.y)),O.map===null||A===!0||I===!0){let ct=this.type!==mi?{minFilter:bn,magFilter:bn}:{};O.map!==null&&O.map.dispose(),O.map=new ui(n.x,n.y,ct),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let ct=0;ct<J;ct++){let ut=O.getViewport(ct);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),R.viewport(o),O.updateMatrices(N,ct),s=O.getFrustum(),y(w,E,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===mi&&T(O,E),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,C)};function T(_,w){let E=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ui(n.x,n.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(w,null,E,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(w,null,E,f,v,null)}function S(_,w,E,b){let M=null,C=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=M.uuid,A=w.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let P=I[A];P===void 0&&(P=M.clone(),I[A]=P,w.addEventListener("dispose",x)),M=P}if(M.visible=w.visible,M.wireframe=w.wireframe,b===mi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=E}return M}function y(_,w,E,b,M){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===mi)&&(!_.frustumCulled||s.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let A=t.update(_),I=_.material;if(Array.isArray(I)){let P=A.groups;for(let L=0,N=P.length;L<N;L++){let O=P[L],G=I[O.materialIndex];if(G&&G.visible){let J=S(_,G,b,M);_.onBeforeShadow(i,_,w,E,A,J,O),i.renderBufferDirect(E,null,A,J,_,O),_.onAfterShadow(i,_,w,E,A,J,O)}}}else if(I.visible){let P=S(_,I,b,M);_.onBeforeShadow(i,_,w,E,A,P,null),i.renderBufferDirect(E,null,A,P,_,null),_.onAfterShadow(i,_,w,E,A,P,null)}}let R=_.children;for(let A=0,I=R.length;A<I;A++)y(R[A],w,E,b,M)}function x(_){_.target.removeEventListener("dispose",x);for(let E in c){let b=c[E],M=_.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var V_={[Pc]:Dc,[Lc]:Nc,[Uc]:Bc,[_s]:Fc,[Dc]:Pc,[Nc]:Lc,[Bc]:Uc,[Fc]:_s};function H_(i,t){function e(){let H=!1,pt=new Pe,bt=null,Ct=new Pe(0,0,0,0);return{setMask:function(ot){bt!==ot&&!H&&(i.colorMask(ot,ot,ot,ot),bt=ot)},setLocked:function(ot){H=ot},setClear:function(ot,q,Et,Gt,ne){ne===!0&&(ot*=Gt,q*=Gt,Et*=Gt),pt.set(ot,q,Et,Gt),Ct.equals(pt)===!1&&(i.clearColor(ot,q,Et,Gt),Ct.copy(pt))},reset:function(){H=!1,bt=null,Ct.set(-1,0,0,0)}}}function s(){let H=!1,pt=!1,bt=null,Ct=null,ot=null;return{setReversed:function(q){if(pt!==q){let Et=t.get("EXT_clip_control");q?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),pt=q;let Gt=ot;ot=null,this.setClear(Gt)}},getReversed:function(){return pt},setTest:function(q){q?K(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(q){bt!==q&&!H&&(i.depthMask(q),bt=q)},setFunc:function(q){if(pt&&(q=V_[q]),Ct!==q){switch(q){case Pc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=q}},setLocked:function(q){H=q},setClear:function(q){ot!==q&&(pt&&(q=1-q),i.clearDepth(q),ot=q)},reset:function(){H=!1,bt=null,Ct=null,ot=null,pt=!1}}}function n(){let H=!1,pt=null,bt=null,Ct=null,ot=null,q=null,Et=null,Gt=null,ne=null;return{setTest:function(Jt){H||(Jt?K(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Jt){pt!==Jt&&!H&&(i.stencilMask(Jt),pt=Jt)},setFunc:function(Jt,Ve,Fe){(bt!==Jt||Ct!==Ve||ot!==Fe)&&(i.stencilFunc(Jt,Ve,Fe),bt=Jt,Ct=Ve,ot=Fe)},setOp:function(Jt,Ve,Fe){(q!==Jt||Et!==Ve||Gt!==Fe)&&(i.stencilOp(Jt,Ve,Fe),q=Jt,Et=Ve,Gt=Fe)},setLocked:function(Jt){H=Jt},setClear:function(Jt){ne!==Jt&&(i.clearStencil(Jt),ne=Jt)},reset:function(){H=!1,pt=null,bt=null,Ct=null,ot=null,q=null,Et=null,Gt=null,ne=null}}}let r=new e,o=new s,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,T=null,S=null,y=null,x=null,_=null,w=new Rt(0,0,0),E=0,b=!1,M=null,C=null,R=null,A=null,I=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=N>=2);let G=null,J={},ct=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Pt=new Pe().fromArray(ct),rt=new Pe().fromArray(ut);function xt(H,pt,bt,Ct){let ot=new Uint8Array(4),q=i.createTexture();i.bindTexture(H,q),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<bt;Et++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(pt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return q}let V={};V[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(_s),W(!1),nt(Bh),K(i.CULL_FACE),j(Oi);function K(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function mt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function vt(H,pt){return u[H]!==pt?(i.bindFramebuffer(H,pt),u[H]=pt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function dt(H,pt){let bt=f,Ct=!1;if(H){bt=d.get(pt),bt===void 0&&(bt=[],d.set(pt,bt));let ot=H.textures;if(bt.length!==ot.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let q=0,Et=ot.length;q<Et;q++)bt[q]=i.COLOR_ATTACHMENT0+q;bt.length=ot.length,Ct=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(bt)}function _t(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let wt={[Ki]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};wt[od]=i.MIN,wt[ad]=i.MAX;let B={[cd]:i.ZERO,[ld]:i.ONE,[hd]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[_d]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(H,pt,bt,Ct,ot,q,Et,Gt,ne,Jt){if(H===Oi){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),H!==id){if(H!==p||Jt!==b){if((m!==Ki||y!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,y=Ki),Jt)switch(H){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,S=null,x=null,_=null,w.set(0,0,0),E=0,p=H,b=Jt}return}ot=ot||pt,q=q||bt,Et=Et||Ct,(pt!==m||ot!==y)&&(i.blendEquationSeparate(wt[pt],wt[ot]),m=pt,y=ot),(bt!==T||Ct!==S||q!==x||Et!==_)&&(i.blendFuncSeparate(B[bt],B[Ct],B[q],B[Et]),T=bt,S=Ct,x=q,_=Et),(Gt.equals(w)===!1||ne!==E)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ne),w.copy(Gt),E=ne),p=H,b=!1}function Q(H,pt){H.side===Le?mt(i.CULL_FACE):K(i.CULL_FACE);let bt=H.side===tn;pt&&(bt=!bt),W(bt),H.blending===ys&&H.transparent===!1?j(Oi):j(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ft(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function nt(H){H!==ed?(K(i.CULL_FACE),H!==C&&(H===Bh?i.cullFace(i.BACK):H===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=H}function yt(H){H!==R&&(L&&i.lineWidth(H),R=H)}function ft(H,pt,bt){H?(K(i.POLYGON_OFFSET_FILL),(A!==pt||I!==bt)&&(i.polygonOffset(pt,bt),A=pt,I=bt)):mt(i.POLYGON_OFFSET_FILL)}function at(H){H?K(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Nt(H){H===void 0&&(H=i.TEXTURE0+P-1),G!==H&&(i.activeTexture(H),G=H)}function zt(H,pt,bt){bt===void 0&&(G===null?bt=i.TEXTURE0+P-1:bt=G);let Ct=J[bt];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[bt]=Ct),(Ct.type!==H||Ct.texture!==pt)&&(G!==bt&&(i.activeTexture(bt),G=bt),i.bindTexture(H,pt||V[H]),Ct.type=H,Ct.texture=pt)}function F(){let H=J[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(H){Pt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Pt.copy(H))}function Dt(H){rt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),rt.copy(H))}function gt(H,pt){let bt=c.get(pt);bt===void 0&&(bt=new WeakMap,c.set(pt,bt));let Ct=bt.get(H);Ct===void 0&&(Ct=i.getUniformBlockIndex(pt,H.name),bt.set(H,Ct))}function Tt(H,pt){let Ct=c.get(pt).get(H);l.get(pt)!==Ct&&(i.uniformBlockBinding(pt,Ct,H.__bindingPointIndex),l.set(pt,Ct))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,J={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,T=null,S=null,y=null,x=null,_=null,w=new Rt(0,0,0),E=0,b=!1,M=null,C=null,R=null,A=null,I=null,Pt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:vt,drawBuffers:dt,useProgram:_t,setBlending:j,setMaterial:Q,setFlipSided:W,setCullFace:nt,setLineWidth:yt,setPolygonOffset:ft,setScissorTest:at,activeTexture:Nt,bindTexture:zt,unbindTexture:F,compressedTexImage2D:D,compressedTexImage3D:z,texImage2D:ht,texImage3D:tt,updateUBOMapping:gt,uniformBlockBinding:Tt,texStorage2D:At,texStorage3D:Lt,texSubImage2D:X,texSubImage3D:lt,compressedTexSubImage2D:st,compressedTexSubImage3D:Bt,scissor:it,viewport:Dt,reset:Ht}}function G_(i,t,e,s,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,D){return f?new OffscreenCanvas(F,D):dr("canvas")}function v(F,D,z){let X=1,lt=zt(F);if((lt.width>z||lt.height>z)&&(X=z/Math.max(lt.width,lt.height)),X<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let st=Math.floor(X*lt.width),Bt=Math.floor(X*lt.height);u===void 0&&(u=g(st,Bt));let At=D?g(st,Bt):u;return At.width=st,At.height=Bt,At.getContext("2d").drawImage(F,0,0,st,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+Bt+")."),At}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function p(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,D,z,X,lt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let st=D;if(D===i.RED&&(z===i.FLOAT&&(st=i.R32F),z===i.HALF_FLOAT&&(st=i.R16F),z===i.UNSIGNED_BYTE&&(st=i.R8)),D===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(st=i.R8UI),z===i.UNSIGNED_SHORT&&(st=i.R16UI),z===i.UNSIGNED_INT&&(st=i.R32UI),z===i.BYTE&&(st=i.R8I),z===i.SHORT&&(st=i.R16I),z===i.INT&&(st=i.R32I)),D===i.RG&&(z===i.FLOAT&&(st=i.RG32F),z===i.HALF_FLOAT&&(st=i.RG16F),z===i.UNSIGNED_BYTE&&(st=i.RG8)),D===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(st=i.RG8UI),z===i.UNSIGNED_SHORT&&(st=i.RG16UI),z===i.UNSIGNED_INT&&(st=i.RG32UI),z===i.BYTE&&(st=i.RG8I),z===i.SHORT&&(st=i.RG16I),z===i.INT&&(st=i.RG32I)),D===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(st=i.RGB8UI),z===i.UNSIGNED_SHORT&&(st=i.RGB16UI),z===i.UNSIGNED_INT&&(st=i.RGB32UI),z===i.BYTE&&(st=i.RGB8I),z===i.SHORT&&(st=i.RGB16I),z===i.INT&&(st=i.RGB32I)),D===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),z===i.UNSIGNED_INT&&(st=i.RGBA32UI),z===i.BYTE&&(st=i.RGBA8I),z===i.SHORT&&(st=i.RGBA16I),z===i.INT&&(st=i.RGBA32I)),D===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),D===i.RGBA){let Bt=lt?xo:le.getTransfer(X);z===i.FLOAT&&(st=i.RGBA32F),z===i.HALF_FLOAT&&(st=i.RGBA16F),z===i.UNSIGNED_BYTE&&(st=Bt===ge?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(F,D){let z;return F?D===null||D===zi||D===Dr?z=i.DEPTH24_STENCIL8:D===In?z=i.DEPTH32F_STENCIL8:D===Ir&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===zi||D===Dr?z=i.DEPTH_COMPONENT24:D===In?z=i.DEPTH_COMPONENT32F:D===Ir&&(z=i.DEPTH_COMPONENT16),z}function x(F,D){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==bn&&F.minFilter!==Ke?Math.log2(Math.max(D.width,D.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?D.mipmaps.length:1}function _(F){let D=F.target;D.removeEventListener("dispose",_),E(D),D.isVideoTexture&&h.delete(D)}function w(F){let D=F.target;D.removeEventListener("dispose",w),M(D)}function E(F){let D=s.get(F);if(D.__webglInit===void 0)return;let z=F.source,X=d.get(z);if(X){let lt=X[D.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(F),Object.keys(X).length===0&&d.delete(z)}s.remove(F)}function b(F){let D=s.get(F);i.deleteTexture(D.__webglTexture);let z=F.source,X=d.get(z);delete X[D.__cacheKey],o.memory.textures--}function M(F){let D=s.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),s.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(D.__webglFramebuffer[X]))for(let lt=0;lt<D.__webglFramebuffer[X].length;lt++)i.deleteFramebuffer(D.__webglFramebuffer[X][lt]);else i.deleteFramebuffer(D.__webglFramebuffer[X]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[X])}else{if(Array.isArray(D.__webglFramebuffer))for(let X=0;X<D.__webglFramebuffer.length;X++)i.deleteFramebuffer(D.__webglFramebuffer[X]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let X=0;X<D.__webglColorRenderbuffer.length;X++)D.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[X]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let z=F.textures;for(let X=0,lt=z.length;X<lt;X++){let st=s.get(z[X]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),s.remove(z[X])}s.remove(F)}let C=0;function R(){C=0}function A(){let F=C;return F>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+n.maxTextures),C+=1,F}function I(F){let D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()}function P(F,D){let z=s.get(F);if(F.isVideoTexture&&at(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&z.__version!==F.version){let X=F.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(z,F,D);return}}else F.isExternalTexture&&(z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+D)}function L(F,D){let z=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){V(z,F,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+D)}function N(F,D){let z=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){V(z,F,D);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+D)}function O(F,D){let z=s.get(F);if(F.version>0&&z.__version!==F.version){K(z,F,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+D)}let G={[Qi]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},J={[bn]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ct={[Pd]:i.NEVER,[Bd]:i.ALWAYS,[Dd]:i.LESS,[Zh]:i.LEQUAL,[Ld]:i.EQUAL,[Nd]:i.GEQUAL,[Ud]:i.GREATER,[Fd]:i.NOTEQUAL};function ut(F,D){if(D.type===In&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Ke||D.magFilter===Vc||D.magFilter===Ko||D.magFilter===gi||D.minFilter===Ke||D.minFilter===Vc||D.minFilter===Ko||D.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,G[D.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,G[D.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,G[D.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,J[D.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,J[D.minFilter]),D.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ct[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===bn||D.minFilter!==Ko&&D.minFilter!==gi||D.type===In&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||s.get(D).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),s.get(D).__currentAnisotropy=D.anisotropy}}}function Pt(F,D){let z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,D.addEventListener("dispose",_));let X=D.source,lt=d.get(X);lt===void 0&&(lt={},d.set(X,lt));let st=I(D);if(st!==F.__cacheKey){lt[st]===void 0&&(lt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),lt[st].usedTimes++;let Bt=lt[F.__cacheKey];Bt!==void 0&&(lt[F.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(D)),F.__cacheKey=st,F.__webglTexture=lt[st].texture}return z}function rt(F,D,z){return Math.floor(Math.floor(F/z)/D)}function xt(F,D,z,X){let st=F.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,z,X,D.data);else{st.sort((tt,it)=>tt.start-it.start);let Bt=0;for(let tt=1;tt<st.length;tt++){let it=st[Bt],Dt=st[tt],gt=it.start+it.count,Tt=rt(Dt.start,D.width,4),Ht=rt(it.start,D.width,4);Dt.start<=gt+1&&Tt===Ht&&rt(Dt.start+Dt.count-1,D.width,4)===Tt?it.count=Math.max(it.count,Dt.start+Dt.count-it.start):(++Bt,st[Bt]=Dt)}st.length=Bt+1;let At=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let tt=0,it=st.length;tt<it;tt++){let Dt=st[tt],gt=Math.floor(Dt.start/4),Tt=Math.ceil(Dt.count/4),Ht=gt%D.width,H=Math.floor(gt/D.width),pt=Tt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Ht,H,pt,bt,z,X,D.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function V(F,D,z){let X=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(X=i.TEXTURE_3D);let lt=Pt(F,D),st=D.source;e.bindTexture(X,F.__webglTexture,i.TEXTURE0+z);let Bt=s.get(st);if(st.version!==Bt.__version||lt===!0){e.activeTexture(i.TEXTURE0+z);let At=le.getPrimaries(le.workingColorSpace),Lt=D.colorSpace===Vi?null:le.getPrimaries(D.colorSpace),ht=D.colorSpace===Vi||At===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let tt=v(D.image,!1,n.maxTextureSize);tt=Nt(D,tt);let it=r.convert(D.format,D.colorSpace),Dt=r.convert(D.type),gt=S(D.internalFormat,it,Dt,D.colorSpace,D.isVideoTexture);ut(X,D);let Tt,Ht=D.mipmaps,H=D.isVideoTexture!==!0,pt=Bt.__version===void 0||lt===!0,bt=st.dataReady,Ct=x(D,tt);if(D.isDepthTexture)gt=y(D.format===Lr,D.type),pt&&(H?e.texStorage2D(i.TEXTURE_2D,1,gt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,gt,tt.width,tt.height,0,it,Dt,null));else if(D.isDataTexture)if(Ht.length>0){H&&pt&&e.texStorage2D(i.TEXTURE_2D,Ct,gt,Ht[0].width,Ht[0].height);for(let ot=0,q=Ht.length;ot<q;ot++)Tt=Ht[ot],H?bt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,it,Dt,Tt.data):e.texImage2D(i.TEXTURE_2D,ot,gt,Tt.width,Tt.height,0,it,Dt,Tt.data);D.generateMipmaps=!1}else H?(pt&&e.texStorage2D(i.TEXTURE_2D,Ct,gt,tt.width,tt.height),bt&&xt(D,tt,it,Dt)):e.texImage2D(i.TEXTURE_2D,0,gt,tt.width,tt.height,0,it,Dt,tt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){H&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,gt,Ht[0].width,Ht[0].height,tt.depth);for(let ot=0,q=Ht.length;ot<q;ot++)if(Tt=Ht[ot],D.format!==Mn)if(it!==null)if(H){if(bt)if(D.layerUpdates.size>0){let Et=iu(Tt.width,Tt.height,D.format,D.type);for(let Gt of D.layerUpdates){let ne=Tt.data.subarray(Gt*Et/Tt.data.BYTES_PER_ELEMENT,(Gt+1)*Et/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Gt,Tt.width,Tt.height,1,it,ne)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Tt.width,Tt.height,tt.depth,it,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,gt,Tt.width,Tt.height,tt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Tt.width,Tt.height,tt.depth,it,Dt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,gt,Tt.width,Tt.height,tt.depth,0,it,Dt,Tt.data)}else{H&&pt&&e.texStorage2D(i.TEXTURE_2D,Ct,gt,Ht[0].width,Ht[0].height);for(let ot=0,q=Ht.length;ot<q;ot++)Tt=Ht[ot],D.format!==Mn?it!==null?H?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,it,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,gt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?bt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Tt.width,Tt.height,it,Dt,Tt.data):e.texImage2D(i.TEXTURE_2D,ot,gt,Tt.width,Tt.height,0,it,Dt,Tt.data)}else if(D.isDataArrayTexture)if(H){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,gt,tt.width,tt.height,tt.depth),bt)if(D.layerUpdates.size>0){let ot=iu(tt.width,tt.height,D.format,D.type);for(let q of D.layerUpdates){let Et=tt.data.subarray(q*ot/tt.data.BYTES_PER_ELEMENT,(q+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,tt.width,tt.height,1,it,Dt,Et)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,it,Dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,tt.width,tt.height,tt.depth,0,it,Dt,tt.data);else if(D.isData3DTexture)H?(pt&&e.texStorage3D(i.TEXTURE_3D,Ct,gt,tt.width,tt.height,tt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,it,Dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,tt.width,tt.height,tt.depth,0,it,Dt,tt.data);else if(D.isFramebufferTexture){if(pt)if(H)e.texStorage2D(i.TEXTURE_2D,Ct,gt,tt.width,tt.height);else{let ot=tt.width,q=tt.height;for(let Et=0;Et<Ct;Et++)e.texImage2D(i.TEXTURE_2D,Et,gt,ot,q,0,it,Dt,null),ot>>=1,q>>=1}}else if(Ht.length>0){if(H&&pt){let ot=zt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Ct,gt,ot.width,ot.height)}for(let ot=0,q=Ht.length;ot<q;ot++)Tt=Ht[ot],H?bt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,it,Dt,Tt):e.texImage2D(i.TEXTURE_2D,ot,gt,it,Dt,Tt);D.generateMipmaps=!1}else if(H){if(pt){let ot=zt(tt);e.texStorage2D(i.TEXTURE_2D,Ct,gt,ot.width,ot.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,Dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,gt,it,Dt,tt);p(D)&&m(X),Bt.__version=st.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function K(F,D,z){if(D.image.length!==6)return;let X=Pt(F,D),lt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+z);let st=s.get(lt);if(lt.version!==st.__version||X===!0){e.activeTexture(i.TEXTURE0+z);let Bt=le.getPrimaries(le.workingColorSpace),At=D.colorSpace===Vi?null:le.getPrimaries(D.colorSpace),Lt=D.colorSpace===Vi||Bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ht=D.isCompressedTexture||D.image[0].isCompressedTexture,tt=D.image[0]&&D.image[0].isDataTexture,it=[];for(let q=0;q<6;q++)!ht&&!tt?it[q]=v(D.image[q],!0,n.maxCubemapSize):it[q]=tt?D.image[q].image:D.image[q],it[q]=Nt(D,it[q]);let Dt=it[0],gt=r.convert(D.format,D.colorSpace),Tt=r.convert(D.type),Ht=S(D.internalFormat,gt,Tt,D.colorSpace),H=D.isVideoTexture!==!0,pt=st.__version===void 0||X===!0,bt=lt.dataReady,Ct=x(D,Dt);ut(i.TEXTURE_CUBE_MAP,D);let ot;if(ht){H&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ht,Dt.width,Dt.height);for(let q=0;q<6;q++){ot=it[q].mipmaps;for(let Et=0;Et<ot.length;Et++){let Gt=ot[Et];D.format!==Mn?gt!==null?H?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et,0,0,Gt.width,Gt.height,gt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et,Ht,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et,0,0,Gt.width,Gt.height,gt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et,Ht,Gt.width,Gt.height,0,gt,Tt,Gt.data)}}}else{if(ot=D.mipmaps,H&&pt){ot.length>0&&Ct++;let q=zt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ht,q.width,q.height)}for(let q=0;q<6;q++)if(tt){H?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,it[q].width,it[q].height,gt,Tt,it[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,it[q].width,it[q].height,0,gt,Tt,it[q].data);for(let Et=0;Et<ot.length;Et++){let ne=ot[Et].image[q].image;H?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et+1,0,0,ne.width,ne.height,gt,Tt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et+1,Ht,ne.width,ne.height,0,gt,Tt,ne.data)}}else{H?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,gt,Tt,it[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,gt,Tt,it[q]);for(let Et=0;Et<ot.length;Et++){let Gt=ot[Et];H?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et+1,0,0,gt,Tt,Gt.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et+1,Ht,gt,Tt,Gt.image[q])}}}p(D)&&m(i.TEXTURE_CUBE_MAP),st.__version=lt.version,D.onUpdate&&D.onUpdate(D)}F.__version=D.version}function mt(F,D,z,X,lt,st){let Bt=r.convert(z.format,z.colorSpace),At=r.convert(z.type),Lt=S(z.internalFormat,Bt,At,z.colorSpace),ht=s.get(D),tt=s.get(z);if(tt.__renderTarget=D,!ht.__hasExternalTextures){let it=Math.max(1,D.width>>st),Dt=Math.max(1,D.height>>st);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,Lt,it,Dt,D.depth,0,Bt,At,null):e.texImage2D(lt,st,Lt,it,Dt,0,Bt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),ft(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,lt,tt.__webglTexture,0,yt(D)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,lt,tt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(F,D,z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),D.depthBuffer){let X=D.depthTexture,lt=X&&X.isDepthTexture?X.type:null,st=y(D.stencilBuffer,lt),Bt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=yt(D);ft(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,st,D.width,D.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,st,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,st,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,F)}else{let X=D.textures;for(let lt=0;lt<X.length;lt++){let st=X[lt],Bt=r.convert(st.format,st.colorSpace),At=r.convert(st.type),Lt=S(st.internalFormat,Bt,At,st.colorSpace),ht=yt(D);z&&ft(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Lt,D.width,D.height):ft(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Lt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(F,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=s.get(D.depthTexture);X.__renderTarget=D,(!X.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);let lt=X.__webglTexture,st=yt(D);if(D.depthTexture.format===ur)ft(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(D.depthTexture.format===Lr)ft(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function _t(F){let D=s.get(F),z=F.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==F.depthTexture){let X=F.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),X){let lt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,X.removeEventListener("dispose",lt)};X.addEventListener("dispose",lt),D.__depthDisposeCallback=lt}D.__boundDepthTexture=X}if(F.depthTexture&&!D.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let X=F.texture.mipmaps;X&&X.length>0?dt(D.__webglFramebuffer[0],F):dt(D.__webglFramebuffer,F)}else if(z){D.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[X]),D.__webglDepthbuffer[X]===void 0)D.__webglDepthbuffer[X]=i.createRenderbuffer(),vt(D.__webglDepthbuffer[X],F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=D.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,st)}}else{let X=F.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),vt(D.__webglDepthbuffer,F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(F,D,z){let X=s.get(F);D!==void 0&&mt(X.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&_t(F)}function B(F){let D=F.texture,z=s.get(F),X=s.get(D);F.addEventListener("dispose",w);let lt=F.textures,st=F.isWebGLCubeRenderTarget===!0,Bt=lt.length>1;if(Bt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=D.version,o.memory.textures++),st){z.__webglFramebuffer=[];for(let At=0;At<6;At++)if(D.mipmaps&&D.mipmaps.length>0){z.__webglFramebuffer[At]=[];for(let Lt=0;Lt<D.mipmaps.length;Lt++)z.__webglFramebuffer[At][Lt]=i.createFramebuffer()}else z.__webglFramebuffer[At]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){z.__webglFramebuffer=[];for(let At=0;At<D.mipmaps.length;At++)z.__webglFramebuffer[At]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let At=0,Lt=lt.length;At<Lt;At++){let ht=s.get(lt[At]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&ft(F)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let At=0;At<lt.length;At++){let Lt=lt[At];z.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[At]);let ht=r.convert(Lt.format,Lt.colorSpace),tt=r.convert(Lt.type),it=S(Lt.internalFormat,ht,tt,Lt.colorSpace,F.isXRRenderTarget===!0),Dt=yt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,it,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,z.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ut(i.TEXTURE_CUBE_MAP,D);for(let At=0;At<6;At++)if(D.mipmaps&&D.mipmaps.length>0)for(let Lt=0;Lt<D.mipmaps.length;Lt++)mt(z.__webglFramebuffer[At][Lt],F,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Lt);else mt(z.__webglFramebuffer[At],F,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(D)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let At=0,Lt=lt.length;At<Lt;At++){let ht=lt[At],tt=s.get(ht),it=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(it=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,tt.__webglTexture),ut(it,ht),mt(z.__webglFramebuffer,F,ht,i.COLOR_ATTACHMENT0+At,it,0),p(ht)&&m(it)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(At=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,X.__webglTexture),ut(At,D),D.mipmaps&&D.mipmaps.length>0)for(let Lt=0;Lt<D.mipmaps.length;Lt++)mt(z.__webglFramebuffer[Lt],F,D,i.COLOR_ATTACHMENT0,At,Lt);else mt(z.__webglFramebuffer,F,D,i.COLOR_ATTACHMENT0,At,0);p(D)&&m(At),e.unbindTexture()}F.depthBuffer&&_t(F)}function j(F){let D=F.textures;for(let z=0,X=D.length;z<X;z++){let lt=D[z];if(p(lt)){let st=T(F),Bt=s.get(lt).__webglTexture;e.bindTexture(st,Bt),m(st),e.unbindTexture()}}}let Q=[],W=[];function nt(F){if(F.samples>0){if(ft(F)===!1){let D=F.textures,z=F.width,X=F.height,lt=i.COLOR_BUFFER_BIT,st=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=s.get(F),At=D.length>1;if(At)for(let ht=0;ht<D.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let Lt=F.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ht=0;ht<D.length;ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[ht]);let tt=s.get(D[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,z,X,0,0,z,X,lt,i.NEAREST),l===!0&&(Q.length=0,W.length=0,Q.push(i.COLOR_ATTACHMENT0+ht),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Q.push(st),W.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let ht=0;ht<D.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[ht]);let tt=s.get(D[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let D=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function yt(F){return Math.min(n.maxSamples,F.samples)}function ft(F){let D=s.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function at(F){let D=o.render.frame;h.get(F)!==D&&(h.set(F,D),F.update())}function Nt(F,D){let z=F.colorSpace,X=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||z!==vs&&z!==Vi&&(le.getTransfer(z)===ge?(X!==Mn||lt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),D}function zt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=L,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=wt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ft}function W_(i,t){function e(s,n=Vi){let r,o=le.getTransfer(n);if(s===ti)return i.UNSIGNED_BYTE;if(s===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===Hh)return i.BYTE;if(s===Gh)return i.SHORT;if(s===Ir)return i.UNSIGNED_SHORT;if(s===Hc)return i.INT;if(s===zi)return i.UNSIGNED_INT;if(s===In)return i.FLOAT;if(s===Pr)return i.HALF_FLOAT;if(s===Xh)return i.ALPHA;if(s===qh)return i.RGB;if(s===Mn)return i.RGBA;if(s===ur)return i.DEPTH_COMPONENT;if(s===Lr)return i.DEPTH_STENCIL;if(s===Ur)return i.RED;if(s===Qo)return i.RED_INTEGER;if(s===Yh)return i.RG;if(s===$c)return i.RG_INTEGER;if(s===Xc)return i.RGBA_INTEGER;if(s===ta||s===ea||s===na||s===ia)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qc||s===Yc||s===Zc||s===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Jc||s===Kc||s===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(s===Jc||s===Kc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===Qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===tl||s===el||s===nl||s===il||s===sl||s===rl||s===ol||s===al||s===cl||s===ll||s===hl||s===ul||s===fl||s===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(s===tl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===el)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pl||s===ml||s===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(s===pl)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===xl||s===yl||s===_l||s===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(s===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(s===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dr?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new Do(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new cn({vertexShader:$_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new He(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Ni{constructor(t,e){super();let s=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new gu,m={},T=e.getContextAttributes(),S=null,y=null,x=[],_=[],w=new St,E=null,b=new Xe;b.viewport=new Pe;let M=new Xe;M.viewport=new Pe;let C=[b,M],R=new Rc,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=x[V];return K===void 0&&(K=new gr,x[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=x[V];return K===void 0&&(K=new gr,x[V]=K),K.getGripSpace()},this.getHand=function(V){let K=x[V];return K===void 0&&(K=new gr,x[V]=K),K.getHandSpace()};function P(V){let K=_.indexOf(V.inputSource);if(K===-1)return;let mt=x[K];mt!==void 0&&(mt.update(V.inputSource,V.frame,c||o),mt.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",L),n.removeEventListener("inputsourceschange",N);for(let V=0;V<x.length;V++){let K=_[V];K!==null&&(_[V]=null,x[V].disconnect(K))}A=null,I=null,p.reset();for(let V in m)delete m[V];t.setRenderTarget(S),f=null,d=null,u=null,n=null,y=null,xt.stop(),s.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",L),n.addEventListener("inputsourceschange",N),T.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,vt=null,dt=null;T.depth&&(dt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=T.stencil?Lr:ur,vt=T.stencil?Dr:zi);let _t={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_t),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:Mn,type:ti,depthTexture:new Po(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),xt.setContext(n),xt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(V){for(let K=0;K<V.removed.length;K++){let mt=V.removed[K],vt=_.indexOf(mt);vt>=0&&(_[vt]=null,x[vt].disconnect(mt))}for(let K=0;K<V.added.length;K++){let mt=V.added[K],vt=_.indexOf(mt);if(vt===-1){for(let _t=0;_t<x.length;_t++)if(_t>=_.length){_.push(mt),vt=_t;break}else if(_[_t]===null){_[_t]=mt,vt=_t;break}if(vt===-1)break}let dt=x[vt];dt&&dt.connect(mt)}}let O=new k,G=new k;function J(V,K,mt){O.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(mt.matrixWorld);let vt=O.distanceTo(G),dt=K.projectionMatrix.elements,_t=mt.projectionMatrix.elements,wt=dt[14]/(dt[10]-1),B=dt[14]/(dt[10]+1),j=(dt[9]+1)/dt[5],Q=(dt[9]-1)/dt[5],W=(dt[8]-1)/dt[0],nt=(_t[8]+1)/_t[0],yt=wt*W,ft=wt*nt,at=vt/(-W+nt),Nt=at*-W;if(K.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Nt),V.translateZ(at),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),dt[10]===-1)V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let zt=wt+at,F=B+at,D=yt-Nt,z=ft+(vt-Nt),X=j*B/F*zt,lt=Q*B/F*zt;V.projectionMatrix.makePerspective(D,z,X,lt,zt,F),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ct(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let K=V.near,mt=V.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),R.near=M.near=b.near=K,R.far=M.far=b.far=mt,(A!==R.near||I!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,I=R.far),R.layers.mask=V.layers.mask|6,b.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let vt=V.parent,dt=R.cameras;ct(R,vt);for(let _t=0;_t<dt.length;_t++)ct(dt[_t],vt);dt.length===2?J(R,b,M):R.projectionMatrix.copy(b.projectionMatrix),ut(V,R,vt)};function ut(V,K,mt){mt===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(mt.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=fr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(V){return m[V]};let Pt=null;function rt(V,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let vt=!1;mt.length!==R.cameras.length&&(R.cameras.length=0,vt=!0);for(let B=0;B<mt.length;B++){let j=mt[B],Q=null;if(f!==null)Q=f.getViewport(j);else{let nt=u.getViewSubImage(d,j);Q=nt.viewport,B===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let W=C[B];W===void 0&&(W=new Xe,W.layers.enable(B),W.viewport=new Pe,C[B]=W),W.matrix.fromArray(j.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(j.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(R.matrix.copy(W.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),vt===!0&&R.cameras.push(W)}let dt=n.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=s.getBinding();let B=u.getDepthInformation(mt[0]);B&&B.isValid&&B.texture&&p.init(B,n.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=s.getBinding();for(let B=0;B<mt.length;B++){let j=mt[B].camera;if(j){let Q=m[j];Q||(Q=new Do,m[j]=Q);let W=u.getCameraImage(j);Q.sourceTexture=W}}}}for(let mt=0;mt<x.length;mt++){let vt=_[mt],dt=x[mt];vt!==null&&dt!==void 0&&dt.update(vt,K,c||o)}Pt&&Pt(V,K),K.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:K}),g=null}let xt=new yp;xt.setAnimationLoop(rt),this.setAnimationLoop=function(V){Pt=V},this.dispose=function(){}}},Is=new Hn,q_=new ae;function Y_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function s(p,m){m.color.getRGB(p.fogColor.value,Qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,T,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,T,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=t.get(m),S=T.envMap,y=T.envMapRotation;S&&(p.envMap.value=S,Is.copy(y),Is.x*=-1,Is.y*=-1,Is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),p.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Is)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let T=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:n}}function Z_(i,t,e,s){let n={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let y=S.program;s.uniformBlockBinding(T,y)}function c(T,S){let y=n[T.id];y===void 0&&(g(T),y=h(T),n[T.id]=y,T.addEventListener("dispose",p));let x=S.program;s.updateUBOMapping(T,x);let _=t.render.frame;r[T.id]!==_&&(d(T),r[T.id]=_)}function h(T){let S=u();T.__bindingPointIndex=S;let y=i.createBuffer(),x=T.__size,_=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=n[T.id],y=T.uniforms,x=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,w=y.length;_<w;_++){let E=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,M=E.length;b<M;b++){let C=E[b];if(f(C,_,b,x)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],I=0;for(let P=0;P<A.length;P++){let L=A[P],N=v(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+I,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,I),I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,S,y,x){let _=T.value,w=S+"_"+y;if(x[w]===void 0)return typeof _=="number"||typeof _=="boolean"?x[w]=_:x[w]=_.clone(),!0;{let E=x[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return x[w]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function g(T){let S=T.uniforms,y=0,x=16;for(let w=0,E=S.length;w<E;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,C=b.length;M<C;M++){let R=b[M],A=Array.isArray(R.value)?R.value:[R.value];for(let I=0,P=A.length;I<P;I++){let L=A[I],N=v(L),O=y%x,G=O%N.boundary,J=O+G;y+=G,J!==0&&x-J<N.storage&&(y+=x-J),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=N.storage}}}let _=y%x;return _>0&&(y+=x-_),T.__size=y,T.__cache={},this}function v(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function p(T){let S=T.target;S.removeEventListener("dispose",p);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(let T in n)i.deleteBuffer(n[T]);o=[],n={},r={}}return{bind:l,update:c,dispose:m}}var El=class{constructor(t={}){let{canvas:e=Od(),context:s=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=de;let _=0,w=0,E=null,b=-1,M=null,C=new Pe,R=new Pe,A=null,I=new Rt(0),P=0,L=e.width,N=e.height,O=1,G=null,J=null,ct=new Pe(0,0,L,N),ut=new Pe(0,0,L,N),Pt=!1,rt=new fi,xt=!1,V=!1,K=new ae,mt=new k,vt=new Pe,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function wt(){return E===null?O:1}let B=s;function j(U,Z){return e.getContext(U,Z)}try{let U={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),B===null){let Z="webgl2";if(B=j(Z,U),B===null)throw j(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Q,W,nt,yt,ft,at,Nt,zt,F,D,z,X,lt,st,Bt,At,Lt,ht,tt,it,Dt,gt,Tt,Ht;function H(){Q=new dy(B),Q.init(),gt=new W_(B,Q),W=new oy(B,Q,t,gt),nt=new H_(B,Q),W.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),yt=new gy(B),ft=new R_,at=new G_(B,Q,nt,ft,W,gt,yt),Nt=new cy(y),zt=new fy(y),F=new Mg(B),Tt=new sy(B,F),D=new py(B,F,yt,Tt),z=new yy(B,D,F,yt),tt=new xy(B,W,at),At=new ay(ft),X=new C_(y,Nt,zt,Q,W,Tt,At),lt=new Y_(y,ft),st=new P_,Bt=new B_(Q),ht=new iy(y,Nt,zt,nt,z,f,l),Lt=new z_(y,z,W),Ht=new Z_(B,yt,W,nt),it=new ry(B,Q,yt),Dt=new my(B,Q,yt),yt.programs=X.programs,y.capabilities=W,y.extensions=Q,y.properties=ft,y.renderLists=st,y.shadowMap=Lt,y.state=nt,y.info=yt}H();let pt=new xu(y,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=Q.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Q.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(U){U!==void 0&&(O=U,this.setSize(L,N,!1))},this.getSize=function(U){return U.set(L,N)},this.setSize=function(U,Z,et=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=U,N=Z,e.width=Math.floor(U*O),e.height=Math.floor(Z*O),et===!0&&(e.style.width=U+"px",e.style.height=Z+"px"),this.setViewport(0,0,U,Z)},this.getDrawingBufferSize=function(U){return U.set(L*O,N*O).floor()},this.setDrawingBufferSize=function(U,Z,et){L=U,N=Z,O=et,e.width=Math.floor(U*et),e.height=Math.floor(Z*et),this.setViewport(0,0,U,Z)},this.getCurrentViewport=function(U){return U.copy(C)},this.getViewport=function(U){return U.copy(ct)},this.setViewport=function(U,Z,et,$){U.isVector4?ct.set(U.x,U.y,U.z,U.w):ct.set(U,Z,et,$),nt.viewport(C.copy(ct).multiplyScalar(O).round())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,Z,et,$){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,Z,et,$),nt.scissor(R.copy(ut).multiplyScalar(O).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(U){nt.setScissorTest(Pt=U)},this.setOpaqueSort=function(U){G=U},this.setTransparentSort=function(U){J=U},this.getClearColor=function(U){return U.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(U=!0,Z=!0,et=!0){let $=0;if(U){let Y=!1;if(E!==null){let Mt=E.texture.format;Y=Mt===Xc||Mt===$c||Mt===Qo}if(Y){let Mt=E.texture.type,It=Mt===ti||Mt===zi||Mt===Ir||Mt===Dr||Mt===Gc||Mt===Wc,kt=ht.getClearColor(),Ot=ht.getClearAlpha(),$t=kt.r,Yt=kt.g,Wt=kt.b;It?(g[0]=$t,g[1]=Yt,g[2]=Wt,g[3]=Ot,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=$t,v[1]=Yt,v[2]=Wt,v[3]=Ot,B.clearBufferiv(B.COLOR,0,v))}else $|=B.COLOR_BUFFER_BIT}Z&&($|=B.DEPTH_BUFFER_BIT),et&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ht.dispose(),st.dispose(),Bt.dispose(),ft.dispose(),Nt.dispose(),zt.dispose(),z.dispose(),Tt.dispose(),Ht.dispose(),X.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Fe),pt.removeEventListener("sessionend",Ne),Ae.stop()};function bt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let U=yt.autoReset,Z=Lt.enabled,et=Lt.autoUpdate,$=Lt.needsUpdate,Y=Lt.type;H(),yt.autoReset=U,Lt.enabled=Z,Lt.autoUpdate=et,Lt.needsUpdate=$,Lt.type=Y}function ot(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function q(U){let Z=U.target;Z.removeEventListener("dispose",q),Et(Z)}function Et(U){Gt(U),ft.remove(U)}function Gt(U){let Z=ft.get(U).programs;Z!==void 0&&(Z.forEach(function(et){X.releaseProgram(et)}),U.isShaderMaterial&&X.releaseShaderCache(U))}this.renderBufferDirect=function(U,Z,et,$,Y,Mt){Z===null&&(Z=dt);let It=Y.isMesh&&Y.matrixWorld.determinant()<0,kt=je(U,Z,et,$,Y);nt.setMaterial($,It);let Ot=et.index,$t=1;if($.wireframe===!0){if(Ot=D.getWireframeAttribute(et),Ot===void 0)return;$t=2}let Yt=et.drawRange,Wt=et.attributes.position,se=Yt.start*$t,he=(Yt.start+Yt.count)*$t;Mt!==null&&(se=Math.max(se,Mt.start*$t),he=Math.min(he,(Mt.start+Mt.count)*$t)),Ot!==null?(se=Math.max(se,0),he=Math.min(he,Ot.count)):Wt!=null&&(se=Math.max(se,0),he=Math.min(he,Wt.count));let ve=he-se;if(ve<0||ve===1/0)return;Tt.setup(Y,$,kt,et,Ot);let be,ye=it;if(Ot!==null&&(be=F.get(Ot),ye=Dt,ye.setIndex(be)),Y.isMesh)$.wireframe===!0?(nt.setLineWidth($.wireframeLinewidth*wt()),ye.setMode(B.LINES)):ye.setMode(B.TRIANGLES);else if(Y.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),nt.setLineWidth(Zt*wt()),Y.isLineSegments?ye.setMode(B.LINES):Y.isLineLoop?ye.setMode(B.LINE_LOOP):ye.setMode(B.LINE_STRIP)}else Y.isPoints?ye.setMode(B.POINTS):Y.isSprite&&ye.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,Ee=Y._multiDrawCounts,ue=Y._multiDrawCount,Tn=Ot?F.get(Ot).bytesPerElement:1,Ws=ft.get($).currentProgram.getUniforms();for(let An=0;An<ue;An++)Ws.setValue(B,"_gl_DrawID",An),ye.render(Zt[An]/Tn,Ee[An])}else if(Y.isInstancedMesh)ye.renderInstances(se,ve,Y.count);else if(et.isInstancedBufferGeometry){let Zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ee=Math.min(et.instanceCount,Zt);ye.renderInstances(se,ve,Ee)}else ye.render(se,ve)};function ne(U,Z,et){U.transparent===!0&&U.side===Le&&U.forceSinglePass===!1?(U.side=tn,U.needsUpdate=!0,Ai(U,Z,et),U.side=Rn,U.needsUpdate=!0,Ai(U,Z,et),U.side=Le):Ai(U,Z,et)}this.compile=function(U,Z,et=null){et===null&&(et=U),m=Bt.get(et),m.init(Z),S.push(m),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),U!==et&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let $=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let kt=Mt[It];ne(kt,et,Y),$.add(kt)}else ne(Mt,et,Y),$.add(Mt)}),m=S.pop(),$},this.compileAsync=function(U,Z,et=null){let $=this.compile(U,Z,et);return new Promise(Y=>{function Mt(){if($.forEach(function(It){ft.get(It).currentProgram.isReady()&&$.delete(It)}),$.size===0){Y(U);return}setTimeout(Mt,10)}Q.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Jt=null;function Ve(U){Jt&&Jt(U)}function Fe(){Ae.stop()}function Ne(){Ae.start()}let Ae=new yp;Ae.setAnimationLoop(Ve),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(U){Jt=U,pt.setAnimationLoop(U),U===null?Ae.stop():Ae.start()},pt.addEventListener("sessionstart",Fe),pt.addEventListener("sessionend",Ne),this.render=function(U,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Z),Z=pt.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,Z,E),m=Bt.get(U,S.length),m.init(Z),S.push(m),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),rt.setFromProjectionMatrix(K,zn,Z.reversedDepth),V=this.localClippingEnabled,xt=At.init(this.clippingPlanes,V),p=st.get(U,T.length),p.init(),T.push(p),pt.enabled===!0&&pt.isPresenting===!0){let Mt=y.xr.getDepthSensingMesh();Mt!==null&&Nn(Mt,Z,-1/0,y.sortObjects)}Nn(U,Z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(G,J),_t=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,_t&&ht.addToRenderList(p,U),this.info.render.frame++,xt===!0&&At.beginShadows();let et=m.state.shadowsArray;Lt.render(et,U,Z),xt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,Y=p.transmissive;if(m.setupLights(),Z.isArrayCamera){let Mt=Z.cameras;if(Y.length>0)for(let It=0,kt=Mt.length;It<kt;It++){let Ot=Mt[It];Ti($,Y,U,Ot)}_t&&ht.render(U);for(let It=0,kt=Mt.length;It<kt;It++){let Ot=Mt[It];ii(p,U,Ot,Ot.viewport)}}else Y.length>0&&Ti($,Y,U,Z),_t&&ht.render(U),ii(p,U,Z);E!==null&&w===0&&(at.updateMultisampleRenderTarget(E),at.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(y,U,Z),Tt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(m=S[S.length-1],xt===!0&&At.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function Nn(U,Z,et,$){if(U.visible===!1)return;if(U.layers.test(Z.layers)){if(U.isGroup)et=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Z);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||rt.intersectsSprite(U)){$&&vt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(K);let It=z.update(U),kt=U.material;kt.visible&&p.push(U,It,kt,et,vt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||rt.intersectsObject(U))){let It=z.update(U),kt=U.material;if($&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),vt.copy(U.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),vt.copy(It.boundingSphere.center)),vt.applyMatrix4(U.matrixWorld).applyMatrix4(K)),Array.isArray(kt)){let Ot=It.groups;for(let $t=0,Yt=Ot.length;$t<Yt;$t++){let Wt=Ot[$t],se=kt[Wt.materialIndex];se&&se.visible&&p.push(U,It,se,et,vt.z,Wt)}}else kt.visible&&p.push(U,It,kt,et,vt.z,null)}}let Mt=U.children;for(let It=0,kt=Mt.length;It<kt;It++)Nn(Mt[It],Z,et,$)}function ii(U,Z,et,$){let Y=U.opaque,Mt=U.transmissive,It=U.transparent;m.setupLightsView(et),xt===!0&&At.setGlobalState(y.clippingPlanes,et),$&&nt.viewport(C.copy($)),Y.length>0&&nn(Y,Z,et),Mt.length>0&&nn(Mt,Z,et),It.length>0&&nn(It,Z,et),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Ti(U,Z,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new ui(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Pr:ti,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let Mt=m.state.transmissionRenderTarget[$.id],It=$.viewport||C;Mt.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);let kt=y.getRenderTarget(),Ot=y.getActiveCubeFace(),$t=y.getActiveMipmapLevel();y.setRenderTarget(Mt),y.getClearColor(I),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),_t&&ht.render(et);let Yt=y.toneMapping;y.toneMapping=ki;let Wt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),xt===!0&&At.setGlobalState(y.clippingPlanes,$),nn(U,et,$),at.updateMultisampleRenderTarget(Mt),at.updateRenderTargetMipmap(Mt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let he=0,ve=Z.length;he<ve;he++){let be=Z[he],ye=be.object,Zt=be.geometry,Ee=be.material,ue=be.group;if(Ee.side===Le&&ye.layers.test($.layers)){let Tn=Ee.side;Ee.side=tn,Ee.needsUpdate=!0,qn(ye,et,$,Zt,Ee,ue),Ee.side=Tn,Ee.needsUpdate=!0,se=!0}}se===!0&&(at.updateMultisampleRenderTarget(Mt),at.updateRenderTargetMipmap(Mt))}y.setRenderTarget(kt,Ot,$t),y.setClearColor(I,P),Wt!==void 0&&($.viewport=Wt),y.toneMapping=Yt}function nn(U,Z,et){let $=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,Mt=U.length;Y<Mt;Y++){let It=U[Y],kt=It.object,Ot=It.geometry,$t=It.group,Yt=It.material;Yt.allowOverride===!0&&$!==null&&(Yt=$),kt.layers.test(et.layers)&&qn(kt,Z,et,Ot,Yt,$t)}}function qn(U,Z,et,$,Y,Mt){U.onBeforeRender(y,Z,et,$,Y,Mt),U.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(y,Z,et,$,U,Mt),Y.transparent===!0&&Y.side===Le&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,y.renderBufferDirect(et,Z,$,Y,U,Mt),Y.side=Rn,Y.needsUpdate=!0,y.renderBufferDirect(et,Z,$,Y,U,Mt),Y.side=Le):y.renderBufferDirect(et,Z,$,Y,U,Mt),U.onAfterRender(y,Z,et,$,Y,Mt)}function Ai(U,Z,et){Z.isScene!==!0&&(Z=dt);let $=ft.get(U),Y=m.state.lights,Mt=m.state.shadowsArray,It=Y.state.version,kt=X.getParameters(U,Y.state,Mt,Z,et),Ot=X.getProgramCacheKey(kt),$t=$.programs;$.environment=U.isMeshStandardMaterial?Z.environment:null,$.fog=Z.fog,$.envMap=(U.isMeshStandardMaterial?zt:Nt).get(U.envMap||$.environment),$.envMapRotation=$.environment!==null&&U.envMap===null?Z.environmentRotation:U.envMapRotation,$t===void 0&&(U.addEventListener("dispose",q),$t=new Map,$.programs=$t);let Yt=$t.get(Ot);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===It)return De(U,kt),Yt}else kt.uniforms=X.getUniforms(U),U.onBeforeCompile(kt,y),Yt=X.acquireProgram(kt,Ot),$t.set(Ot,Yt),$.uniforms=kt.uniforms;let Wt=$.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Wt.clippingPlanes=At.uniform),De(U,kt),$.needsLights=si(U),$.lightsStateVersion=It,$.needsLights&&(Wt.ambientLightColor.value=Y.state.ambient,Wt.lightProbe.value=Y.state.probe,Wt.directionalLights.value=Y.state.directional,Wt.directionalLightShadows.value=Y.state.directionalShadow,Wt.spotLights.value=Y.state.spot,Wt.spotLightShadows.value=Y.state.spotShadow,Wt.rectAreaLights.value=Y.state.rectArea,Wt.ltc_1.value=Y.state.rectAreaLTC1,Wt.ltc_2.value=Y.state.rectAreaLTC2,Wt.pointLights.value=Y.state.point,Wt.pointLightShadows.value=Y.state.pointShadow,Wt.hemisphereLights.value=Y.state.hemi,Wt.directionalShadowMap.value=Y.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Wt.spotShadowMap.value=Y.state.spotShadowMap,Wt.spotLightMatrix.value=Y.state.spotLightMatrix,Wt.spotLightMap.value=Y.state.spotLightMap,Wt.pointShadowMap.value=Y.state.pointShadowMap,Wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Yt,$.uniformsList=null,Yt}function cs(U){if(U.uniformsList===null){let Z=U.currentProgram.getUniforms();U.uniformsList=Br.seqWithValue(Z.seq,U.uniforms)}return U.uniformsList}function De(U,Z){let et=ft.get(U);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function je(U,Z,et,$,Y){Z.isScene!==!0&&(Z=dt),at.resetTextureUnits();let Mt=Z.fog,It=$.isMeshStandardMaterial?Z.environment:null,kt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vs,Ot=($.isMeshStandardMaterial?zt:Nt).get($.envMap||It),$t=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Yt=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!et.morphAttributes.position,se=!!et.morphAttributes.normal,he=!!et.morphAttributes.color,ve=ki;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=y.toneMapping);let be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ye=be!==void 0?be.length:0,Zt=ft.get($),Ee=m.state.lights;if(xt===!0&&(V===!0||U!==M)){let mn=U===M&&$.id===b;At.setState($,U,mn)}let ue=!1;$.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ee.state.version||Zt.outputColorSpace!==kt||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isBatchedMesh&&Zt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Zt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Zt.instancingMorph===!1&&Y.morphTexture!==null||Zt.envMap!==Ot||$.fog===!0&&Zt.fog!==Mt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==At.numPlanes||Zt.numIntersection!==At.numIntersection)||Zt.vertexAlphas!==$t||Zt.vertexTangents!==Yt||Zt.morphTargets!==Wt||Zt.morphNormals!==se||Zt.morphColors!==he||Zt.toneMapping!==ve||Zt.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,Zt.__version=$.version);let Tn=Zt.currentProgram;ue===!0&&(Tn=Ai($,Z,Y));let Ws=!1,An=!1,Jr=!1,Ce=Tn.getUniforms(),Bn=Zt.uniforms;if(nt.useProgram(Tn.program)&&(Ws=!0,An=!0,Jr=!0),$.id!==b&&(b=$.id,An=!0),Ws||M!==U){nt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ce.setValue(B,"projectionMatrix",U.projectionMatrix),Ce.setValue(B,"viewMatrix",U.matrixWorldInverse);let _n=Ce.map.cameraPosition;_n!==void 0&&_n.setValue(B,mt.setFromMatrixPosition(U.matrixWorld)),W.logarithmicDepthBuffer&&Ce.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ce.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,An=!0,Jr=!0)}if(Y.isSkinnedMesh){Ce.setOptional(B,Y,"bindMatrix"),Ce.setOptional(B,Y,"bindMatrixInverse");let mn=Y.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ce.setValue(B,"boneTexture",mn.boneTexture,at))}Y.isBatchedMesh&&(Ce.setOptional(B,Y,"batchingTexture"),Ce.setValue(B,"batchingTexture",Y._matricesTexture,at),Ce.setOptional(B,Y,"batchingIdTexture"),Ce.setValue(B,"batchingIdTexture",Y._indirectTexture,at),Ce.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ce.setValue(B,"batchingColorTexture",Y._colorsTexture,at));let On=et.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&tt.update(Y,et,Tn),(An||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,Ce.setValue(B,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Bn.envMap.value=Ot,Bn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&Z.environment!==null&&(Bn.envMapIntensity.value=Z.environmentIntensity),An&&(Ce.setValue(B,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&yn(Bn,Jr),Mt&&$.fog===!0&&lt.refreshFogUniforms(Bn,Mt),lt.refreshMaterialUniforms(Bn,$,O,N,m.state.transmissionRenderTarget[U.id]),Br.upload(B,cs(Zt),Bn,at)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Br.upload(B,cs(Zt),Bn,at),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ce.setValue(B,"center",Y.center),Ce.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ce.setValue(B,"normalMatrix",Y.normalMatrix),Ce.setValue(B,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let mn=$.uniformsGroups;for(let _n=0,$l=mn.length;_n<$l;_n++){let hs=mn[_n];Ht.update(hs,Tn),Ht.bind(hs,Tn)}}return Tn}function yn(U,Z){U.ambientLightColor.needsUpdate=Z,U.lightProbe.needsUpdate=Z,U.directionalLights.needsUpdate=Z,U.directionalLightShadows.needsUpdate=Z,U.pointLights.needsUpdate=Z,U.pointLightShadows.needsUpdate=Z,U.spotLights.needsUpdate=Z,U.spotLightShadows.needsUpdate=Z,U.rectAreaLights.needsUpdate=Z,U.hemisphereLights.needsUpdate=Z}function si(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,Z,et){let $=ft.get(U);$.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ft.get(U.texture).__webglTexture=Z,ft.get(U.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Z){let et=ft.get(U);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0};let Ei=B.createFramebuffer();this.setRenderTarget=function(U,Z=0,et=0){E=U,_=Z,w=et;let $=!0,Y=null,Mt=!1,It=!1;if(U){let Ot=ft.get(U);if(Ot.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(Ot.__webglFramebuffer===void 0)at.setupRenderTarget(U);else if(Ot.__hasExternalTextures)at.rebindTextures(U,ft.get(U.texture).__webglTexture,ft.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Wt=U.depthTexture;if(Ot.__boundDepthTexture!==Wt){if(Wt!==null&&ft.has(Wt)&&(U.width!==Wt.image.width||U.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(U)}}let $t=U.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);let Yt=ft.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Yt[Z])?Y=Yt[Z][et]:Y=Yt[Z],Mt=!0):U.samples>0&&at.useMultisampledRTT(U)===!1?Y=ft.get(U).__webglMultisampledFramebuffer:Array.isArray(Yt)?Y=Yt[et]:Y=Yt,C.copy(U.viewport),R.copy(U.scissor),A=U.scissorTest}else C.copy(ct).multiplyScalar(O).floor(),R.copy(ut).multiplyScalar(O).floor(),A=Pt;if(et!==0&&(Y=Ei),nt.bindFramebuffer(B.FRAMEBUFFER,Y)&&$&&nt.drawBuffers(U,Y),nt.viewport(C),nt.scissor(R),nt.setScissorTest(A),Mt){let Ot=ft.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,et)}else if(It){let Ot=Z;for(let $t=0;$t<U.textures.length;$t++){let Yt=ft.get(U.textures[$t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$t,Yt.__webglTexture,et,Ot)}}else if(U!==null&&et!==0){let Ot=ft.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(U,Z,et,$,Y,Mt,It,kt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){nt.bindFramebuffer(B.FRAMEBUFFER,Ot);try{let $t=U.textures[kt],Yt=$t.format,Wt=$t.type;if(!W.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=U.width-$&&et>=0&&et<=U.height-Y&&(U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt),B.readPixels(Z,et,$,Y,gt.convert(Yt),gt.convert(Wt),Mt))}finally{let $t=E!==null?ft.get(E).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(U,Z,et,$,Y,Mt,It,kt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot)if(Z>=0&&Z<=U.width-$&&et>=0&&et<=U.height-Y){nt.bindFramebuffer(B.FRAMEBUFFER,Ot);let $t=U.textures[kt],Yt=$t.format,Wt=$t.type;if(!W.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),U.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt),B.readPixels(Z,et,$,Y,gt.convert(Yt),gt.convert(Wt),0);let he=E!==null?ft.get(E).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,he);let ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kd(B,ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.deleteBuffer(se),B.deleteSync(ve),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Z=null,et=0){let $=Math.pow(2,-et),Y=Math.floor(U.image.width*$),Mt=Math.floor(U.image.height*$),It=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;at.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,It,kt,Y,Mt),nt.unbindTexture()};let ri=B.createFramebuffer(),ls=B.createFramebuffer();this.copyTextureToTexture=function(U,Z,et=null,$=null,Y=0,Mt=null){Mt===null&&(Y!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Y,Y=0):Mt=0);let It,kt,Ot,$t,Yt,Wt,se,he,ve,be=U.isCompressedTexture?U.mipmaps[Mt]:U.image;if(et!==null)It=et.max.x-et.min.x,kt=et.max.y-et.min.y,Ot=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,Yt=et.min.y,Wt=et.isBox3?et.min.z:0;else{let On=Math.pow(2,-Y);It=Math.floor(be.width*On),kt=Math.floor(be.height*On),U.isDataArrayTexture?Ot=be.depth:U.isData3DTexture?Ot=Math.floor(be.depth*On):Ot=1,$t=0,Yt=0,Wt=0}$!==null?(se=$.x,he=$.y,ve=$.z):(se=0,he=0,ve=0);let ye=gt.convert(Z.format),Zt=gt.convert(Z.type),Ee;Z.isData3DTexture?(at.setTexture3D(Z,0),Ee=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(at.setTexture2DArray(Z,0),Ee=B.TEXTURE_2D_ARRAY):(at.setTexture2D(Z,0),Ee=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let ue=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ws=B.getParameter(B.UNPACK_SKIP_PIXELS),An=B.getParameter(B.UNPACK_SKIP_ROWS),Jr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt);let Ce=U.isDataArrayTexture||U.isData3DTexture,Bn=Z.isDataArrayTexture||Z.isData3DTexture;if(U.isDepthTexture){let On=ft.get(U),mn=ft.get(Z),_n=ft.get(On.__renderTarget),$l=ft.get(mn.__renderTarget);nt.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let hs=0;hs<Ot;hs++)Ce&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.get(U).__webglTexture,Y,Wt+hs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.get(Z).__webglTexture,Mt,ve+hs)),B.blitFramebuffer($t,Yt,It,kt,se,he,It,kt,B.DEPTH_BUFFER_BIT,B.NEAREST);nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||ft.has(U)){let On=ft.get(U),mn=ft.get(Z);nt.bindFramebuffer(B.READ_FRAMEBUFFER,ri),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ls);for(let _n=0;_n<Ot;_n++)Ce?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,On.__webglTexture,Y,Wt+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,On.__webglTexture,Y),Bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,Mt,ve+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,Mt),Y!==0?B.blitFramebuffer($t,Yt,It,kt,se,he,It,kt,B.COLOR_BUFFER_BIT,B.NEAREST):Bn?B.copyTexSubImage3D(Ee,Mt,se,he,ve+_n,$t,Yt,It,kt):B.copyTexSubImage2D(Ee,Mt,se,he,$t,Yt,It,kt);nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bn?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Ee,Mt,se,he,ve,It,kt,Ot,ye,Zt,be.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ee,Mt,se,he,ve,It,kt,Ot,ye,be.data):B.texSubImage3D(Ee,Mt,se,he,ve,It,kt,Ot,ye,Zt,be):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,se,he,It,kt,ye,Zt,be.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,se,he,be.width,be.height,ye,be.data):B.texSubImage2D(B.TEXTURE_2D,Mt,se,he,It,kt,ye,Zt,be);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ws),B.pixelStorei(B.UNPACK_SKIP_ROWS,An),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Jr),Mt===0&&Z.generateMipmaps&&B.generateMipmap(Ee),nt.unbindTexture()},this.initRenderTarget=function(U){ft.get(U).__webglFramebuffer===void 0&&at.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?at.setTextureCube(U,0):U.isData3DTexture?at.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?at.setTexture2DArray(U,0):at.setTexture2D(U,0),nt.unbindTexture()},this.resetState=function(){_=0,w=0,E=null,nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var yi=new DataView(new ArrayBuffer(4)),Xt=i=>{let t=[],e=i>>>0;do{let s=e&127;e>>>=7,e&&(s|=128),t.push(s)}while(e);return t},j_=i=>{let t=[],e=i|0;for(;;){let s=e&127;if(e>>=7,e===0&&(s&64)===0||e===-1&&(s&64)!==0){t.push(s);break}t.push(s|128)}return t},Cp=i=>(yi.setFloat32(0,i,!0),[67,yi.getUint8(0),yi.getUint8(1),yi.getUint8(2),yi.getUint8(3)]),Rp=i=>[65,...j_(i|0)],bu=i=>[253,...Xt(i)],Ln=(i,t)=>[i,...Xt(t.length),...t],is=i=>[i.length,...Array.from(i,t=>t.charCodeAt(0))],J_=i=>[...Cp(i),...bu(19)],K_=i=>[...Rp(i),...bu(17)],Q_=(i,t,e,s)=>{let n=[253,12];for(let r of[i,t,e,s])yi.setFloat32(0,r,!0),n.push(yi.getUint8(0),yi.getUint8(1),yi.getUint8(2),yi.getUint8(3));return n},la=(()=>{try{if(typeof WebAssembly!="object"||typeof WebAssembly.validate!="function")return!1;let i=new Uint8Array([0,97,115,109,1,0,0,0,...Ln(1,[1,96,1,123,1,123]),...Ln(3,[1,0]),...Ln(10,[1,6,0,32,0,253,104,11])]);return WebAssembly.validate(i)}catch{return!1}})(),Mu=8192,ca=!1,ra=null;function tv(){if(ra!==null)return ra;if(!la||typeof SharedArrayBuffer!="function")return ra=!1;try{return ra=new WebAssembly.Memory({initial:1,maximum:2,shared:!0}).buffer instanceof SharedArrayBuffer}catch{return ra=!1}}var $n=class{constructor(t,e){this.params=t,this.results=e,this.locals=[],this.code=[]}local(t){let e=this.params.length+this.locals.length;return this.locals.push(t),e}emit(...t){for(let e=0;e<t.length;e++)this.code.push(t[e])}get(t){this.code.push(32,...Xt(t))}set(t){this.code.push(33,...Xt(t))}tee(t){this.code.push(34,...Xt(t))}i32(t){this.emit(...Rp(t))}f32(t){this.emit(...Cp(t))}f32x4(t){this.emit(...J_(t))}i32x4(t){this.emit(...K_(t))}v128(t,e,s,n){this.emit(...Q_(t,e,s,n))}op(t){this.code.push(t)}simd(t){this.emit(...bu(t))}call(t){this.code.push(16,...Xt(t))}callIndirect(t){this.code.push(17,...Xt(t),0)}loadF32(t=0){this.code.push(42,2,...Xt(t))}storeF32(t=0){this.code.push(56,2,...Xt(t))}loadI32(t=0){this.code.push(40,2,...Xt(t))}storeI32(t=0){this.code.push(54,2,...Xt(t))}loadU8(t=0){this.code.push(45,0,...Xt(t))}storeV128(t=0){this.emit(253,11,2,...Xt(t))}loadSplatF32(t=0){this.emit(253,9,2,...Xt(t))}extractF32(t){this.emit(253,31,t)}replaceF32(t){this.emit(253,32,t)}finish(){let t=[];for(let n of this.locals)t.length&&t[t.length-1][1]===n?t[t.length-1][0]++:t.push([1,n]);let e=[...Xt(t.length)];for(let[n,r]of t)e.push(...Xt(n),r);let s=[...e,...this.code,11];return[...Xt(s.length),...s]}};function ev(){let i=new $n([123,123,123,127],[123]),t=i.local(123),e=i.local(123),s=i.local(123),n=i.local(123),r=i.local(123),o=i.local(123),a=i.local(123),l=i.local(123),c=i.local(123),h=i.local(123),u=i.local(123),d=i.local(123),f=i.local(123),g=i.local(123),v=i.local(123),p=i.local(123),m=(y,x,_)=>{i.get(y),i.simd(104),i.tee(u),i.simd(248),i.set(x),i.get(y),i.get(u),i.simd(229),i.tee(u),i.get(u),i.simd(230),i.f32x4(3),i.f32x4(2),i.get(u),i.simd(230),i.simd(229),i.simd(230),i.set(_)};m(0,t,n),m(1,e,r),m(2,s,o),i.get(t),i.i32x4(374761393),i.simd(181),i.get(e),i.i32x4(668265263),i.simd(181),i.simd(174),i.get(s),i.i32x4(2147483647),i.simd(181),i.simd(174),i.get(3),i.simd(17),i.simd(174),i.set(a);let T=()=>{i.tee(u),i.get(u),i.i32(13),i.simd(173),i.simd(81),i.i32x4(1274126177),i.simd(181),i.tee(u),i.get(u),i.i32(16),i.simd(173),i.simd(81),i.simd(251),i.f32x4(1/4294967295),i.simd(230)},S=(y,x)=>{i.get(y),T(),i.tee(d),i.get(y),i.i32x4(374761393),i.simd(174),T(),i.get(d),i.simd(229),i.get(n),i.simd(230),i.simd(228),i.set(x)};return S(a,f),i.get(a),i.i32x4(668265263),i.simd(174),i.set(l),S(l,g),i.get(f),i.get(g),i.get(f),i.simd(229),i.get(r),i.simd(230),i.simd(228),i.set(v),i.get(a),i.i32x4(2147483647),i.simd(174),i.set(c),S(c,p),i.get(c),i.i32x4(668265263),i.simd(174),i.set(h),S(h,g),i.get(v),i.get(p),i.get(g),i.get(p),i.simd(229),i.get(r),i.simd(230),i.simd(228),i.get(v),i.simd(229),i.get(o),i.simd(230),i.simd(228),i.f32x4(2),i.simd(230),i.f32x4(1),i.simd(229),i}function nv(){let i=new $n([123,123],[123]),t=i.local(123),e=i.local(123),s=i.local(123),n=i.local(123),r=i.local(123),o=i.local(123),a=i.local(123),l=i.local(123);return i.get(1),i.simd(224),i.set(t),i.get(0),i.simd(224),i.set(e),i.get(t),i.get(e),i.simd(232),i.set(s),i.get(t),i.get(e),i.simd(233),i.set(n),i.get(s),i.get(n),i.f32x4(1e-30),i.simd(233),i.simd(231),i.set(r),i.get(r),i.get(r),i.simd(230),i.set(o),i.f32x4(-.0117212),i.get(o),i.simd(230),i.f32x4(.05265332),i.simd(228),i.get(o),i.simd(230),i.f32x4(-.11643287),i.simd(228),i.get(o),i.simd(230),i.f32x4(.19354346),i.simd(228),i.get(o),i.simd(230),i.f32x4(-.33262347),i.simd(228),i.get(o),i.simd(230),i.f32x4(.99997726),i.simd(228),i.get(r),i.simd(230),i.set(a),i.get(e),i.get(t),i.simd(68),i.set(l),i.f32x4(1.5707963267948966),i.get(a),i.simd(229),i.get(a),i.get(l),i.simd(82),i.set(a),i.f32x4(3.141592653589793),i.get(a),i.simd(229),i.get(a),i.get(1),i.f32x4(0),i.simd(67),i.simd(82),i.set(a),i.get(a),i.simd(225),i.get(a),i.get(0),i.f32x4(0),i.simd(67),i.simd(82),i.set(a),i.f32x4(0),i.get(a),i.get(n),i.f32x4(0),i.simd(65),i.simd(82),i}function iv(){let i=new $n([123],[123]),t=i.local(123),e=i.local(123),s=i.local(123),n=i.local(123);return i.get(0),i.get(0),i.f32x4(.5),i.simd(228),i.simd(104),i.simd(229),i.simd(224),i.set(t),i.get(t),i.f32x4(.25),i.simd(68),i.set(n),i.f32x4(.5),i.get(t),i.simd(229),i.get(t),i.get(n),i.simd(82),i.set(e),i.get(e),i.f32x4(6.283185307179586),i.simd(230),i.tee(e),i.get(e),i.simd(230),i.set(s),i.f32x4(1/720),i.get(s),i.f32x4(1/40320),i.simd(230),i.simd(229),i.get(s),i.simd(230),i.set(e),i.f32x4(1/24),i.get(e),i.simd(229),i.get(s),i.simd(230),i.set(e),i.f32x4(.5),i.get(e),i.simd(229),i.get(s),i.simd(230),i.set(e),i.f32x4(1),i.get(e),i.simd(229),i.set(e),i.get(e),i.simd(225),i.get(e),i.get(n),i.simd(82),i}function sv(){let i=new $n([123,123,123,127,127],[123]),t=i.local(123),e=i.local(123),s=i.local(123),n=i.local(123),r=i.local(123),o=i.local(123),a=i.local(127),l=i.local(127),c=i.local(127);return i.f32x4(1e30),i.set(t),i.get(3),i.set(a),i.op(2),i.op(64),i.op(3),i.op(64),i.get(a),i.get(4),i.op(78),i.op(13),i.emit(...Xt(1)),i.get(t),i.get(a),i.loadSplatF32(12),i.simd(228),i.set(o),i.get(0),i.get(a),i.loadSplatF32(0),i.simd(229),i.tee(e),i.get(e),i.simd(230),i.get(1),i.get(a),i.loadSplatF32(4),i.simd(229),i.tee(s),i.get(s),i.simd(230),i.simd(228),i.get(2),i.get(a),i.loadSplatF32(8),i.simd(229),i.tee(n),i.get(n),i.simd(230),i.simd(228),i.get(o),i.get(o),i.simd(230),i.simd(67),i.get(o),i.f32x4(0),i.simd(68),i.simd(78),i.simd(83),i.op(4),i.op(64),i.get(a),i.loadI32(20),i.set(l),i.get(l),i.get(a),i.loadI32(16),i.i32(52),i.op(108),i.op(106),i.set(c),i.op(2),i.op(64),i.op(3),i.op(64),i.get(l),i.get(c),i.op(78),i.op(13),i.emit(...Xt(1)),i.get(t),i.get(l),i.loadSplatF32(12),i.simd(228),i.set(o),i.get(0),i.get(l),i.loadSplatF32(0),i.simd(229),i.tee(e),i.get(e),i.simd(230),i.get(1),i.get(l),i.loadSplatF32(4),i.simd(229),i.tee(s),i.get(s),i.simd(230),i.simd(228),i.get(2),i.get(l),i.loadSplatF32(8),i.simd(229),i.tee(n),i.get(n),i.simd(230),i.simd(228),i.get(o),i.get(o),i.simd(230),i.simd(67),i.get(o),i.f32x4(0),i.simd(68),i.simd(78),i.simd(83),i.op(4),i.op(64),i.get(0),i.get(l),i.loadSplatF32(16),i.simd(229),i.set(e),i.get(1),i.get(l),i.loadSplatF32(20),i.simd(229),i.set(s),i.get(2),i.get(l),i.loadSplatF32(24),i.simd(229),i.set(n),i.get(e),i.get(l),i.loadSplatF32(28),i.simd(230),i.get(s),i.get(l),i.loadSplatF32(32),i.simd(230),i.simd(228),i.get(n),i.get(l),i.loadSplatF32(36),i.simd(230),i.simd(228),i.get(l),i.loadSplatF32(40),i.simd(230),i.f32x4(0),i.simd(233),i.f32x4(1),i.simd(232),i.set(r),i.get(e),i.get(l),i.loadSplatF32(28),i.get(r),i.simd(230),i.simd(229),i.tee(e),i.get(e),i.simd(230),i.get(s),i.get(l),i.loadSplatF32(32),i.get(r),i.simd(230),i.simd(229),i.tee(s),i.get(s),i.simd(230),i.simd(228),i.get(n),i.get(l),i.loadSplatF32(36),i.get(r),i.simd(230),i.simd(229),i.tee(n),i.get(n),i.simd(230),i.simd(228),i.simd(227),i.get(l),i.loadSplatF32(44),i.get(l),i.loadSplatF32(48),i.get(r),i.simd(230),i.simd(228),i.simd(229),i.set(o),i.get(t),i.get(o),i.simd(232),i.set(t),i.op(11),i.get(l),i.i32(52),i.op(106),i.set(l),i.op(12),i.emit(...Xt(0)),i.op(11),i.op(11),i.op(11),i.get(a),i.i32(24),i.op(106),i.set(a),i.op(12),i.emit(...Xt(0)),i.op(11),i.op(11),i.get(t),i}function rv(i){let t=new $n([125,125,125,125,127,127,127,127],[]),e=t.local(127),s=t.local(127),n=t.local(127),r=t.local(123),o=t.local(123),a=t.local(123),l=t.local(123),c=t.local(123),h=t.local(123);t.get(2),t.simd(19),t.set(r),t.get(3),t.f32(4),t.op(148),t.simd(19),t.set(l),t.get(0),t.simd(19),t.v128(0,1,2,3),t.get(3),t.simd(19),t.simd(230),t.simd(228),t.set(c),t.get(6),t.set(n),t.i32(0),t.set(e),t.op(2),t.op(64),t.op(3),t.op(64),t.get(e),t.get(5),t.op(78),t.op(13),t.emit(...Xt(1)),t.get(1),t.get(e),t.op(178),t.get(3),t.op(148),t.op(146),t.simd(19),t.set(o),t.get(c),t.set(a),t.i32(0),t.set(s),t.op(2),t.op(64),t.op(3),t.op(64),t.get(s),t.i32(4),t.op(106),t.get(4),t.op(74),t.op(13),t.emit(...Xt(1)),t.get(n),t.get(a),t.get(o),t.get(r),t.get(7),t.i32(0),t.callIndirect(i),t.storeV128(0),t.get(a),t.get(l),t.simd(228),t.set(a),t.get(n),t.i32(16),t.op(106),t.set(n),t.get(s),t.i32(4),t.op(106),t.set(s),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t.get(s),t.get(4),t.op(72),t.op(4),t.op(64),t.get(a),t.get(o),t.get(r),t.get(7),t.i32(0),t.callIndirect(i),t.set(h);for(let u=0;u<3;u++)t.get(s),t.i32(u),t.op(106),t.get(4),t.op(72),t.op(4),t.op(64),t.get(n),t.get(h),t.extractF32(u),t.storeF32(u*4),t.op(11);return t.get(n),t.get(4),t.get(s),t.op(107),t.i32(2),t.op(116),t.op(106),t.set(n),t.op(11),t.get(e),t.i32(1),t.op(106),t.set(e),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t}function ov(i){let t=new $n([125,125,125,125,127,127,125,127,127,127,127],[]),e=t.local(127),s=t.local(127),n=t.local(127),r=t.local(127),o=t.local(127),a=t.local(125),l=t.local(125),c=t.local(123),h=t.local(123),u=t.local(123),d=t.local(123),f=t.local(123),g=t.local(123);t.get(2),t.simd(19),t.set(c),t.get(3),t.f32(4),t.op(148),t.simd(19),t.set(d),t.get(0),t.simd(19),t.v128(0,1,2,3),t.get(3),t.simd(19),t.simd(230),t.simd(228),t.set(f),t.get(8),t.set(o),t.i32(0),t.set(e),t.op(2),t.op(64),t.op(3),t.op(64),t.get(e),t.get(5),t.op(78),t.op(13),t.emit(...Xt(1)),t.get(7),t.get(9),t.get(e),t.i32(2),t.op(116),t.op(106),t.loadI32(0),t.i32(2),t.op(116),t.op(106),t.set(r),t.get(1),t.get(e),t.op(178),t.get(3),t.op(148),t.op(146),t.simd(19),t.set(h),t.get(f),t.set(u),t.i32(0),t.set(s),t.i32(0),t.set(n),t.op(2),t.op(64),t.op(3),t.op(64),t.get(s),t.i32(4),t.op(106),t.get(4),t.op(74),t.op(13),t.emit(...Xt(1)),t.get(r),t.get(n),t.i32(2),t.op(116),t.op(106),t.loadF32(0),t.set(a),t.get(r),t.get(n),t.i32(2),t.op(116),t.op(106),t.loadF32(4),t.set(l),t.get(a),t.op(139),t.get(6),t.op(94),t.get(l),t.op(139),t.get(6),t.op(94),t.op(113),t.op(4),t.op(64),t.get(o),t.get(a),t.storeF32(0),t.get(o),t.get(a),t.storeF32(4),t.get(o),t.get(l),t.storeF32(8),t.get(o),t.get(l),t.storeF32(12),t.op(5),t.get(o),t.get(u),t.get(h),t.get(c),t.get(10),t.i32(0),t.callIndirect(i),t.storeV128(0),t.op(11),t.get(u),t.get(d),t.simd(228),t.set(u),t.get(o),t.i32(16),t.op(106),t.set(o),t.get(s),t.i32(4),t.op(106),t.set(s),t.get(n),t.i32(1),t.op(106),t.set(n),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t.get(s),t.get(4),t.op(72),t.op(4),t.op(64),t.get(r),t.get(n),t.i32(2),t.op(116),t.op(106),t.loadF32(0),t.set(a),t.get(s),t.i32(2),t.op(106),t.get(4),t.op(72),t.op(4),t.op(125),t.get(r),t.get(n),t.i32(2),t.op(116),t.op(106),t.loadF32(4),t.op(5),t.get(a),t.op(11),t.set(l),t.get(a),t.op(139),t.get(6),t.op(94),t.get(l),t.op(139),t.get(6),t.op(94),t.op(113),t.op(4),t.op(64),t.get(o),t.get(a),t.storeF32(0),t.get(s),t.i32(1),t.op(106),t.get(4),t.op(72),t.op(4),t.op(64),t.get(o),t.get(a),t.storeF32(4),t.op(11),t.get(s),t.i32(2),t.op(106),t.get(4),t.op(72),t.op(4),t.op(64),t.get(o),t.get(l),t.storeF32(8),t.op(11),t.op(5),t.get(u),t.get(h),t.get(c),t.get(10),t.i32(0),t.callIndirect(i),t.set(g);for(let v=0;v<3;v++)t.get(s),t.i32(v),t.op(106),t.get(4),t.op(72),t.op(4),t.op(64),t.get(o),t.get(g),t.extractF32(v),t.storeF32(v*4),t.op(11);return t.op(11),t.get(o),t.get(4),t.get(s),t.op(107),t.i32(2),t.op(116),t.op(106),t.set(o),t.op(11),t.get(e),t.i32(1),t.op(106),t.set(e),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t}function av(i){let t=new $n([125,125,125,125,127,127,127,127,127,127,127,127,127,127,127,127,127,127],[127]),e=t.local(127),s=t.local(127),n=t.local(127),r=t.local(127),o=t.local(127),a=t.local(127),l=t.local(127),c=t.local(127),h=t.local(127),u=t.local(127),d=t.local(127),f=t.local(127),g=t.local(127),v=t.local(127),p=t.local(127),m=t.local(127),T=t.local(127),S=t.local(127),y=Array.from({length:8},()=>t.local(125)),x=t.local(125),_=t.local(125),w=t.local(125),E=t.local(125),b=t.local(125),M=t.local(125),C=t.local(125),R=t.local(125),A=t.local(125),I=t.local(125),P=t.local(125),L=t.local(125),N=t.local(125),O=t.local(125),G=t.local(125),J=t.local(125),ct=t.local(125),ut=t.local(123),Pt=t.local(123),rt=t.local(123),xt=t.local(123);t.get(3),t.f32(.25),t.op(148),t.simd(19),t.set(xt),t.v128(1,-1,-1,1),t.get(xt),t.simd(230),t.set(ut),t.v128(-1,-1,1,1),t.get(xt),t.simd(230),t.set(Pt),t.v128(-1,1,-1,1),t.get(xt),t.simd(230),t.set(rt),t.get(6),t.i32(2),t.op(117),t.set(o),t.get(4),t.i32(1),t.op(107),t.set(l),t.get(5),t.i32(1),t.op(107),t.set(c),t.get(l),t.get(c),t.op(108),t.set(h),t.get(4),t.i32(2),t.op(116),t.set(p),t.get(p),t.get(5),t.op(108),t.set(v);let V=[0,1,0,1,0,1,0,1],K=[0,0,1,1,0,0,1,1],mt=[0,0,0,0,1,1,1,1],vt=[0,2,4,6,0,1,4,5,0,1,2,3],dt=[1,3,5,7,2,3,6,7,4,5,6,7];t.i32(0),t.set(e),t.op(2),t.op(64),t.op(3),t.op(64),t.get(e),t.get(c),t.op(78),t.op(13),t.emit(...Xt(1)),t.get(e),t.i32(2),t.op(117),t.set(a),t.get(10),t.get(a),t.get(8),t.get(o),t.op(108),t.op(106),t.op(106),t.loadU8(0),t.op(4),t.op(64),t.get(9),t.get(e),t.get(5),t.get(6),t.op(108),t.op(106),t.get(p),t.op(108),t.op(106),t.set(u),t.get(l),t.get(e),t.op(108),t.get(h),t.get(6),t.op(108),t.op(106),t.set(d),t.i32(0),t.set(s),t.op(2),t.op(64),t.op(3),t.op(64),t.get(s),t.get(7),t.op(78),t.op(13),t.emit(...Xt(1)),t.get(11),t.get(s),t.get(7),t.get(a),t.get(8),t.get(o),t.op(108),t.op(106),t.op(108),t.op(106),t.op(106),t.loadU8(0),t.op(4),t.op(64),t.get(s),t.i32(2),t.op(116),t.set(n),t.get(s),t.i32(1),t.op(106),t.i32(2),t.op(116),t.tee(r),t.get(l),t.op(74),t.op(4),t.op(64),t.get(l),t.set(r),t.op(11),t.op(2),t.op(64),t.op(3),t.op(64),t.get(n),t.get(r),t.op(78),t.op(13),t.emit(...Xt(1)),t.get(u),t.get(n),t.i32(2),t.op(116),t.op(106),t.tee(f),t.get(v),t.op(106),t.set(g),t.get(f),t.loadF32(0),t.set(y[0]),t.get(f),t.loadF32(4),t.set(y[1]),t.get(f),t.get(p),t.op(106),t.tee(f),t.loadF32(0),t.set(y[2]),t.get(f),t.loadF32(4),t.set(y[3]),t.get(g),t.loadF32(0),t.set(y[4]),t.get(g),t.loadF32(4),t.set(y[5]),t.get(g),t.get(p),t.op(106),t.tee(g),t.loadF32(0),t.set(y[6]),t.get(g),t.loadF32(4),t.set(y[7]),t.get(y[0]),t.f32(0),t.op(93);for(let _t=1;_t<8;_t++)t.get(y[_t]),t.f32(0),t.op(93),t.i32(_t),t.op(116),t.op(114);t.tee(m),t.i32(0),t.op(71),t.get(m),t.i32(255),t.op(71),t.op(113),t.op(4),t.op(64),t.f32(0),t.set(x),t.f32(0),t.set(_),t.f32(0),t.set(w),t.i32(0),t.set(T);for(let _t=0;_t<12;_t++){let wt=vt[_t],B=dt[_t];t.get(m),t.i32(1<<wt),t.op(113),t.i32(0),t.op(71),t.get(m),t.i32(1<<B),t.op(113),t.i32(0),t.op(71),t.op(71),t.op(4),t.op(64),t.get(y[wt]),t.get(y[wt]),t.get(y[B]),t.op(147),t.op(149),t.set(E),V[wt]===V[B]?V[wt]&&(t.get(x),t.f32(1),t.op(146),t.set(x)):(t.get(x),t.get(E),t.op(146),t.set(x)),K[wt]===K[B]?K[wt]&&(t.get(_),t.f32(1),t.op(146),t.set(_)):(t.get(_),t.get(E),t.op(146),t.set(_)),mt[wt]===mt[B]?mt[wt]&&(t.get(w),t.f32(1),t.op(146),t.set(w)):(t.get(w),t.get(E),t.op(146),t.set(w)),t.get(T),t.i32(1),t.op(106),t.set(T),t.op(11)}return t.f32(1),t.get(T),t.op(178),t.op(149),t.set(b),t.get(0),t.get(n),t.op(178),t.get(x),t.get(b),t.op(148),t.op(146),t.get(3),t.op(148),t.op(146),t.set(M),t.get(1),t.get(e),t.op(178),t.get(_),t.get(b),t.op(148),t.op(146),t.get(3),t.op(148),t.op(146),t.set(C),t.get(2),t.get(6),t.op(178),t.get(w),t.get(b),t.op(148),t.op(146),t.get(3),t.op(148),t.op(146),t.set(R),t.get(M),t.simd(19),t.get(ut),t.simd(228),t.get(C),t.simd(19),t.get(Pt),t.simd(228),t.get(R),t.simd(19),t.get(rt),t.simd(228),t.get(17),t.i32(0),t.callIndirect(i),t.set(xt),t.get(xt),t.extractF32(0),t.set(A),t.get(xt),t.extractF32(1),t.set(I),t.get(xt),t.extractF32(2),t.set(P),t.get(xt),t.extractF32(3),t.set(L),t.get(A),t.get(I),t.op(147),t.get(P),t.op(147),t.get(L),t.op(146),t.set(N),t.get(P),t.get(L),t.op(146),t.get(A),t.op(147),t.get(I),t.op(147),t.set(O),t.get(I),t.get(L),t.op(146),t.get(A),t.op(147),t.get(P),t.op(147),t.set(G),t.get(N),t.get(N),t.op(148),t.get(O),t.get(O),t.op(148),t.op(146),t.get(G),t.get(G),t.op(148),t.op(146),t.op(145),t.set(J),t.get(J),t.f32(0),t.op(94),t.op(4),t.op(64),t.get(N),t.get(J),t.op(149),t.set(N),t.get(O),t.get(J),t.op(149),t.set(O),t.get(G),t.get(J),t.op(149),t.set(G),t.op(11),t.get(A),t.get(I),t.op(146),t.get(P),t.op(146),t.get(L),t.op(146),t.f32(.25),t.op(148),t.set(ct),t.get(ct),t.op(139),t.get(3),t.op(93),t.op(4),t.op(64),t.get(M),t.get(N),t.get(ct),t.op(148),t.op(147),t.set(M),t.get(C),t.get(O),t.get(ct),t.op(148),t.op(147),t.set(C),t.get(R),t.get(G),t.get(ct),t.op(148),t.op(147),t.set(R),t.op(11),t.get(15),t.get(16),t.op(78),t.op(4),t.op(64),t.i32(-1),t.op(15),t.op(11),t.get(15),t.i32(12),t.op(108),t.set(S),t.get(12),t.get(S),t.op(106),t.get(M),t.storeF32(0),t.get(12),t.get(S),t.op(106),t.get(C),t.storeF32(4),t.get(12),t.get(S),t.op(106),t.get(R),t.storeF32(8),t.get(13),t.get(S),t.op(106),t.get(N),t.storeF32(0),t.get(13),t.get(S),t.op(106),t.get(O),t.storeF32(4),t.get(13),t.get(S),t.op(106),t.get(G),t.storeF32(8),t.get(14),t.get(15),t.i32(2),t.op(116),t.op(106),t.get(n),t.get(d),t.op(106),t.storeI32(0),t.get(15),t.i32(1),t.op(106),t.set(15),t.op(11),t.get(n),t.i32(1),t.op(106),t.set(n),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t.op(11),t.get(s),t.i32(1),t.op(106),t.set(s),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t.op(11),t.get(e),t.i32(1),t.op(106),t.set(e),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t.get(15),t}function cv(i){let t=new $n([127,127,127,127,127,125,125,127,125,127],[]),e=t.local(127),s=t.local(127),n=t.local(127),r=t.local(127),o=t.local(127),a=t.local(123),l=t.local(123),c=t.local(123),h=t.local(123),u=t.local(123),d=t.local(123),f=t.local(123),g=t.local(123),v=t.local(123),p=t.local(123),m=t.local(123),T=t.local(123),S=t.local(123),y=t.local(123),x=t.local(123),_=t.local(125);t.get(8),t.simd(19),t.set(S),t.f32(1),t.get(6),t.op(149),t.simd(19),t.set(y),t.get(5),t.f32(1.35),t.op(148),t.simd(19),t.set(x);let w=(b,M,C,R,A)=>{t.f32x4(0),t.set(M),t.f32x4(0),t.set(C),t.f32x4(0),t.set(R);for(let I=0;I<4;I++)t.get(e),t.i32(I),t.op(106),t.tee(o),t.get(4),t.op(78),t.op(4),t.op(64),t.get(4),t.i32(1),t.op(107),t.set(o),t.op(11),t.get(b),t.get(o),t.i32(12),t.op(108),t.op(106),t.set(A),t.get(M),t.get(A),t.loadF32(0),t.replaceF32(I),t.set(M),t.get(C),t.get(A),t.loadF32(4),t.replaceF32(I),t.set(C),t.get(R),t.get(A),t.loadF32(8),t.replaceF32(I),t.set(R)};t.get(3),t.set(e),t.op(2),t.op(64),t.op(3),t.op(64),t.get(e),t.get(4),t.op(78),t.op(13),t.emit(...Xt(1)),w(0,a,l,c,s),w(1,h,u,d,n),t.f32x4(0),t.set(g);let E=1;for(let b=1;b<=5;b++)t.get(6),t.f32(b/5),t.op(148),t.set(_),t.get(a),t.get(h),t.get(_),t.simd(19),t.simd(230),t.simd(228),t.get(l),t.get(u),t.get(_),t.simd(19),t.simd(230),t.simd(228),t.tee(f),t.get(c),t.get(d),t.get(_),t.simd(19),t.simd(230),t.simd(228),t.get(9),t.i32(0),t.callIndirect(i),t.set(v),t.get(7),t.op(4),t.op(64),t.get(v),t.get(f),t.get(S),t.simd(229),t.simd(232),t.set(v),t.op(11),t.get(g),t.get(_),t.simd(19),t.get(v),t.simd(229),t.f32x4(0),t.simd(233),t.get(y),t.simd(230),t.f32x4(E),t.simd(230),t.simd(228),t.set(g),E*=.62;t.f32x4(1),t.get(x),t.get(g),t.simd(230),t.simd(229),t.f32x4(.25),t.simd(233),t.set(p),t.get(p),t.f32x4(.975),t.simd(230),t.f32x4(.01),t.simd(228),t.set(m),t.get(p),t.f32x4(.97),t.simd(230),t.set(T);for(let b=0;b<4;b++)t.get(e),t.i32(b),t.op(106),t.get(4),t.op(72),t.op(4),t.op(64),t.get(2),t.get(e),t.i32(b),t.op(106),t.i32(12),t.op(108),t.op(106),t.set(r),t.get(r),t.get(p),t.extractF32(b),t.storeF32(0),t.get(r),t.get(m),t.extractF32(b),t.storeF32(4),t.get(r),t.get(T),t.extractF32(b),t.storeF32(8),t.op(11);return t.get(e),t.i32(4),t.op(106),t.set(e),t.op(12),t.emit(...Xt(0)),t.op(11),t.op(11),t}function lv(){let i=new $n([127,127,127,127,127,127,127],[127]),t=i.local(127),e=i.local(127),s=i.local(127),n=i.local(127),r=i.local(127),o=i.local(127),a=i.local(127),l=i.local(127),c=i.local(127),h=i.local(127),u=i.local(127),d=i.local(127),f=i.local(127),g=i.local(127),v=i.local(127),p=i.local(127);i.get(4),i.i32(1),i.op(107),i.set(t),i.get(t),i.get(5),i.i32(1),i.op(107),i.op(108),i.set(e),i.get(4),i.get(5),i.op(108),i.set(s),i.get(6),i.set(d);let m=(T,S,y,x)=>{let _=(w,E)=>{i.get(1),w(),i.i32(2),i.op(116),i.op(106),i.loadI32(0),i.set(E)};_(T,f),_(S,g),_(y,v),_(x,p),i.get(f),i.get(g),i.op(114),i.get(v),i.op(114),i.get(p),i.op(114),i.i32(0),i.op(78),i.op(4),i.op(64),i.get(u),i.op(4),i.op(64),i.get(d),i.get(f),i.storeI32(0),i.get(d),i.get(g),i.storeI32(4),i.get(d),i.get(v),i.storeI32(8),i.get(d),i.get(f),i.storeI32(12),i.get(d),i.get(v),i.storeI32(16),i.get(d),i.get(p),i.storeI32(20),i.op(5),i.get(d),i.get(f),i.storeI32(0),i.get(d),i.get(v),i.storeI32(4),i.get(d),i.get(g),i.storeI32(8),i.get(d),i.get(f),i.storeI32(12),i.get(d),i.get(p),i.storeI32(16),i.get(d),i.get(v),i.storeI32(20),i.op(11),i.get(d),i.i32(24),i.op(106),i.set(d),i.op(11)};return i.i32(0),i.set(n),i.op(2),i.op(64),i.op(3),i.op(64),i.get(n),i.get(3),i.op(78),i.op(13),i.emit(...Xt(1)),i.get(2),i.get(n),i.i32(2),i.op(116),i.op(106),i.loadI32(0),i.tee(r),i.get(e),i.op(109),i.set(o),i.get(r),i.get(o),i.get(e),i.op(108),i.op(107),i.tee(a),i.get(t),i.op(109),i.set(l),i.get(a),i.get(l),i.get(t),i.op(108),i.op(107),i.set(c),i.get(c),i.i32(0),i.op(71),i.get(l),i.i32(0),i.op(71),i.op(113),i.get(o),i.i32(0),i.op(71),i.op(113),i.op(4),i.op(64),i.get(0),i.get(c),i.get(4),i.get(l),i.get(5),i.get(o),i.op(108),i.op(106),i.op(108),i.op(106),i.i32(2),i.op(116),i.op(106),i.set(h),i.get(h),i.loadF32(0),i.f32(0),i.op(93),i.set(u),i.get(u),i.get(h),i.loadF32(4),i.f32(0),i.op(93),i.op(71),i.op(4),i.op(64),m(()=>{i.get(r),i.get(t),i.op(107),i.get(e),i.op(107)},()=>{i.get(r),i.get(e),i.op(107)},()=>{i.get(r)},()=>{i.get(r),i.get(t),i.op(107)}),i.op(11),i.get(u),i.get(h),i.get(4),i.i32(2),i.op(116),i.op(106),i.loadF32(0),i.f32(0),i.op(93),i.op(71),i.op(4),i.op(64),m(()=>{i.get(r),i.i32(1),i.op(107),i.get(e),i.op(107)},()=>{i.get(r),i.i32(1),i.op(107)},()=>{i.get(r)},()=>{i.get(r),i.get(e),i.op(107)}),i.op(11),i.get(u),i.get(h),i.get(s),i.i32(2),i.op(116),i.op(106),i.loadF32(0),i.f32(0),i.op(93),i.op(71),i.op(4),i.op(64),m(()=>{i.get(r),i.i32(1),i.op(107),i.get(t),i.op(107)},()=>{i.get(r),i.get(t),i.op(107)},()=>{i.get(r)},()=>{i.get(r),i.i32(1),i.op(107)}),i.op(11),i.op(11),i.get(n),i.i32(1),i.op(106),i.set(n),i.op(12),i.emit(...Xt(0)),i.op(11),i.op(11),i.get(d),i.get(6),i.op(107),i.i32(2),i.op(118),i}var _u={shared:null,local:null};function Ip(i=!1){if(!la||ca)return null;let t=i?"shared":"local";if(_u[t])return _u[t];let e=[96,4,123,123,123,127,1,123],s=[ev(),nv(),iv(),sv(),rv(0),ov(0),av(0),cv(0),lv()],n=["vnoise","atan2","cos2pi","coil","coarseSlab","fineSlab","vertsSlab","occRange","emitQuads"],r=[e],o=new Map([["123,123,123,127>123",0]]),a=[];for(let v of s){let p=v.params.join(",")+">"+v.results.join(","),m=o.get(p);m===void 0&&(m=r.length,o.set(p,m),r.push([96,...Xt(v.params.length),...v.params,...Xt(v.results.length),...v.results])),a.push(m)}let l=Ln(1,[...Xt(r.length),...r.flat()]),c=i?[3,...Xt(1),...Xt(Mu)]:[0,...Xt(1)],h=Ln(2,[2,...is("env"),...is("mem"),2,...c,...is("env"),...is("tbl"),1,112,0,1]),u=Ln(3,[...Xt(a.length),...a.flatMap(Xt)]),d=Ln(7,[...Xt(n.length),...n.flatMap((v,p)=>[...is(v),0,...Xt(p)])]),f=Ln(10,[...Xt(s.length),...s.flatMap(v=>v.finish())]),g=new Uint8Array([0,97,115,109,1,0,0,0,...l,...h,...u,...d,...f]);try{return _u[t]=new WebAssembly.Module(g)}catch{return ca=!0,null}}function hv(i){let t=0,e=!1,s=!1,n=!1,r=!1,o=[],a=new Set,l=(...u)=>{for(let d of u)if(typeof d!="number"||!Number.isFinite(Math.fround(d)))return!1;return!0},c=(...u)=>{for(let d of u)if(d===0||!Number.isFinite(Math.fround(1/d)))return!1;return!0},h=u=>{if(!u||++t>2e3)return!1;switch(u.t){case"sphere":return l(u.cx,u.cy,u.cz,u.r);case"ellipsoid":return l(u.cx,u.cy,u.cz,u.rx,u.ry,u.rz,u.rMin)&&c(u.rx,u.ry,u.rz)&&(u.rMin<=0||c(u.rMin));case"capsule":return l(u.ax,u.ay,u.az,u.bax,u.bay,u.baz,u.bb2,u.ra,u.dr)&&(u.bb2===0||c(u.bb2));case"box":return l(u.cx,u.cy,u.cz,u.hx,u.hy,u.hz,u.r);case"torus":return l(u.cx,u.cy,u.cz,u.R,u.r);case"cylinder":return l(u.cx,u.cy,u.cz,u.radius,u.halfHeight,u.r);case"cone":return l(u.cx,u.cy,u.cz,u.r,u.hh,u.r1,u.r2,u.my,u.k2x,u.k2y,u.k2)&&c(u.k2);case"coil":{if(r=!0,!Array.isArray(u.runs))return!1;if(a.has(u))return!0;for(let d of u.runs){if(!l(d.c[0],d.c[1],d.c[2],d.bound))return!1;for(let f of d.segs)if(!l(f.c[0],f.c[1],f.c[2],f.bound,f.ax,f.ay,f.az,f.bax,f.bay,f.baz,f.bb2,f.ra,f.dr)||f.bb2!==0&&!c(f.bb2))return!1}return a.add(u),o.push(u),!0}case"spiral":return s=!0,l(u.cx,u.cy,u.cz,u.r0,u.r1,u.tube,u.b,u.eax,u.eaz,u.ebx,u.ebz)&&c(u.b);case"union":return Array.isArray(u.ch)&&u.ch.length>0&&u.ch.every(h);case"blend":return l(u.k)&&(u.k===0||c(u.k))&&Array.isArray(u.ch)&&u.ch.length>0&&u.ch.every(h);case"carve":return l(u.k)&&(u.k===0||c(u.k))&&h(u.a)&&h(u.b);case"intersect":return h(u.a)&&h(u.b);case"skin":return l(u.thickness,u.k)&&(u.k===0||c(u.k))&&h(u.a)&&h(u.b);case"inflate":return l(u.r)&&h(u.ch);case"move":return l(u.dx,u.dy,u.dz)&&h(u.ch);case"rotX":case"rotY":case"rotZ":return l(u.c,u.s)&&h(u.ch);case"scale":return l(u.sx,u.sy,u.sz,u.m)&&c(u.sx,u.sy,u.sz)&&h(u.ch);case"squash":return l(u.sx,u.sy,u.y0,u.m)&&c(u.sx,u.sy)&&h(u.ch);case"folds":return e=!0,n=!0,l(u.a[0],u.a[1],u.a[2],u.spacing,u.depth,u.seed)&&c(u.spacing)&&l(u.a[0]/u.spacing,u.a[1]/u.spacing,u.a[2]/u.spacing)&&Number.isInteger(u.seed)&&Number.isSafeInteger(u.seed*1442695041)&&h(u.ch);case"noise":return e=!0,l(u.scale,u.amount,u.seed)&&Number.isInteger(u.seed)&&Number.isSafeInteger(u.seed*1442695041)&&h(u.ch);case"handmade":{if(e=!0,t+=u.cuts.length+u.pres.length,t>2e3||!l(u.s,u.amount,u.seed,u.dentSize)||!c(u.dentSize)||!l(1/u.dentSize*(1/u.dentSize))||!Number.isInteger(u.seed)||!Number.isSafeInteger(u.seed*1442695041)||!Number.isSafeInteger((u.seed+9)*1442695041))return!1;for(let d of u.cuts)if(!l(d.p[0],d.p[1],d.p[2],d.n[0],d.n[1],d.n[2],d.depth,d.k,d.reach)||!c(d.k))return!1;for(let d of u.pres)if(!l(d[0],d[1],d[2]))return!1;return h(u.ch)}default:return!1}};return h(i)?{needNoise:e,needAtan2:s,needCos:n,needCoil:r,coils:o}:null}function uv(i){if(!i.length)return{coilMap:new Map,words:null};let t=0,e=new Map;for(let a of i){let l=t,c=a.runs.length*6,h=0;for(let u of a.runs)h+=u.segs.length*13;e.set(a,{runOff:l*4,runEnd:(l+c)*4}),t+=c+h}let s=new ArrayBuffer(t*4),n=new Float32Array(s),r=new Int32Array(s),o=0;for(let a of i){let l=o;o+=a.runs.length*6;let c=l;for(let h of a.runs){n[c]=h.c[0],n[c+1]=h.c[1],n[c+2]=h.c[2],n[c+3]=h.bound,r[c+4]=h.segs.length,r[c+5]=o*4,c+=6;for(let u of h.segs)n[o]=u.c[0],n[o+1]=u.c[1],n[o+2]=u.c[2],n[o+3]=u.bound,n[o+4]=u.ax,n[o+5]=u.ay,n[o+6]=u.az,n[o+7]=u.bax,n[o+8]=u.bay,n[o+9]=u.baz,n[o+10]=u.bb2>0?1/u.bb2:0,n[o+11]=u.ra,n[o+12]=u.dr,o+=13}}return{coilMap:e,words:new Uint32Array(s)}}function fv(i,t,e,s){let n=new $n([123,123,123,127],[123]),r=[],o=()=>r.length?r.pop():n.local(123),a=(...p)=>{for(let m of p)r.push(m)},l=(p,m,T,S,y)=>{if(p.bb){let x=p.bb;return n.get(m),n.f32x4(x[0]),n.get(y),n.simd(229),n.simd(67),n.get(m),n.f32x4(x[3]),n.get(y),n.simd(228),n.simd(68),n.simd(80),n.get(T),n.f32x4(x[1]),n.get(y),n.simd(229),n.simd(67),n.simd(80),n.get(T),n.f32x4(x[4]),n.get(y),n.simd(228),n.simd(68),n.simd(80),n.get(S),n.f32x4(x[2]),n.get(y),n.simd(229),n.simd(67),n.simd(80),n.get(S),n.f32x4(x[5]),n.get(y),n.simd(228),n.simd(68),n.simd(80),n.get(y),n.f32x4(0),n.simd(68),n.simd(78),n.simd(77),n.simd(83),!0}if(p.t==="ellipsoid"&&p.rMin>0){let x=1/p.rMin,_=o();return n.f32x4(1),n.get(y),n.f32x4(x),n.simd(230),n.simd(228),n.set(_),n.get(m),n.f32x4(p.cx),n.simd(229),n.simd(224),n.f32x4(p.rx),n.get(_),n.simd(230),n.simd(68),n.get(T),n.f32x4(p.cy),n.simd(229),n.simd(224),n.f32x4(p.ry),n.get(_),n.simd(230),n.simd(68),n.simd(80),n.get(S),n.f32x4(p.cz),n.simd(229),n.simd(224),n.f32x4(p.rz),n.get(_),n.simd(230),n.simd(68),n.simd(80),n.get(y),n.f32x4(0),n.simd(68),n.simd(78),n.simd(77),n.simd(83),a(_),!0}return!1},c=(p,m,T,S)=>{switch(p.t){case"sphere":{let y=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.get(T),n.f32x4(p.cy),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.simd(228),n.get(S),n.f32x4(p.cz),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.r),n.simd(229),a(y);return}case"ellipsoid":{let y=o(),x=o(),_=o(),w=o(),E=o(),b=o(),M=1/p.rx,C=1/p.ry,R=1/p.rz;n.get(m),n.f32x4(p.cx),n.simd(229),n.f32x4(M),n.simd(230),n.tee(y),n.get(y),n.simd(230),n.get(T),n.f32x4(p.cy),n.simd(229),n.f32x4(C),n.simd(230),n.tee(x),n.get(x),n.simd(230),n.simd(228),n.get(S),n.f32x4(p.cz),n.simd(229),n.f32x4(R),n.simd(230),n.tee(_),n.get(_),n.simd(230),n.simd(228),n.simd(227),n.set(w),n.get(y),n.f32x4(M),n.simd(230),n.tee(b),n.get(b),n.simd(230),n.get(x),n.f32x4(C),n.simd(230),n.tee(b),n.get(b),n.simd(230),n.simd(228),n.get(_),n.f32x4(R),n.simd(230),n.tee(b),n.get(b),n.simd(230),n.simd(228),n.simd(227),n.set(E),n.get(E),n.f32x4(0),n.simd(65),n.set(b),n.f32x4(-p.rMin),n.get(w),n.get(w),n.f32x4(1),n.simd(229),n.simd(230),n.f32x4(1),n.get(E),n.get(b),n.simd(82),n.simd(231),n.get(b),n.simd(82),a(y,x,_,w,E,b);return}case"capsule":{let y=o(),x=o(),_=o(),w=o(),E=o(),b=p.bb2>0?1/p.bb2:0;n.get(m),n.f32x4(p.ax),n.simd(229),n.set(y),n.get(T),n.f32x4(p.ay),n.simd(229),n.set(x),n.get(S),n.f32x4(p.az),n.simd(229),n.set(_),n.get(y),n.f32x4(p.bax),n.simd(230),n.get(x),n.f32x4(p.bay),n.simd(230),n.simd(228),n.get(_),n.f32x4(p.baz),n.simd(230),n.simd(228),n.f32x4(b),n.simd(230),n.f32x4(0),n.simd(233),n.f32x4(1),n.simd(232),n.set(w),n.get(y),n.f32x4(p.bax),n.get(w),n.simd(230),n.simd(229),n.tee(E),n.get(E),n.simd(230),n.get(x),n.f32x4(p.bay),n.get(w),n.simd(230),n.simd(229),n.tee(E),n.get(E),n.simd(230),n.simd(228),n.get(_),n.f32x4(p.baz),n.get(w),n.simd(230),n.simd(229),n.tee(E),n.get(E),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.ra),n.f32x4(p.dr),n.get(w),n.simd(230),n.simd(228),n.simd(229),a(y,x,_,w,E);return}case"box":{let y=o(),x=o(),_=o(),w=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.simd(224),n.f32x4(p.hx-p.r),n.simd(229),n.set(y),n.get(T),n.f32x4(p.cy),n.simd(229),n.simd(224),n.f32x4(p.hy-p.r),n.simd(229),n.set(x),n.get(S),n.f32x4(p.cz),n.simd(229),n.simd(224),n.f32x4(p.hz-p.r),n.simd(229),n.set(_),n.get(y),n.f32x4(0),n.simd(233),n.tee(w),n.get(w),n.simd(230),n.get(x),n.f32x4(0),n.simd(233),n.tee(w),n.get(w),n.simd(230),n.simd(228),n.get(_),n.f32x4(0),n.simd(233),n.tee(w),n.get(w),n.simd(230),n.simd(228),n.simd(227),n.get(y),n.get(x),n.simd(233),n.get(_),n.simd(233),n.f32x4(0),n.simd(232),n.simd(228),n.f32x4(p.r),n.simd(229),a(y,x,_,w);return}case"torus":{let y=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.get(S),n.f32x4(p.cz),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.R),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.get(T),n.f32x4(p.cy),n.simd(229),n.tee(y),n.get(y),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.r),n.simd(229),a(y);return}case"cylinder":{let y=o(),x=o(),_=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.tee(_),n.get(_),n.simd(230),n.get(S),n.f32x4(p.cz),n.simd(229),n.tee(_),n.get(_),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.radius-p.r),n.simd(229),n.set(y),n.get(T),n.f32x4(p.cy),n.simd(229),n.simd(224),n.f32x4(p.halfHeight-p.r),n.simd(229),n.set(x),n.get(y),n.get(x),n.simd(233),n.f32x4(0),n.simd(232),n.get(y),n.f32x4(0),n.simd(233),n.tee(_),n.get(_),n.simd(230),n.get(x),n.f32x4(0),n.simd(233),n.tee(_),n.get(_),n.simd(230),n.simd(228),n.simd(227),n.simd(228),n.f32x4(p.r),n.simd(229),a(y,x,_);return}case"cone":{let y=o(),x=o(),_=o(),w=o(),E=o(),b=o(),M=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.tee(M),n.get(M),n.simd(230),n.get(S),n.f32x4(p.cz),n.simd(229),n.tee(M),n.get(M),n.simd(230),n.simd(228),n.simd(227),n.set(y),n.get(T),n.f32x4(p.my),n.simd(229),n.set(x),n.get(y),n.get(y),n.f32x4(p.r1),n.f32x4(p.r2),n.get(x),n.f32x4(0),n.simd(67),n.simd(82),n.simd(232),n.simd(229),n.set(_),n.get(x),n.simd(224),n.f32x4(p.hh),n.simd(229),n.set(w),n.f32x4(p.r2),n.get(y),n.simd(229),n.f32x4(p.k2x),n.simd(230),n.f32x4(p.hh),n.get(x),n.simd(229),n.f32x4(p.k2y),n.simd(230),n.simd(228),n.f32x4(1/p.k2),n.simd(230),n.f32x4(0),n.simd(233),n.f32x4(1),n.simd(232),n.set(M),n.get(y),n.f32x4(p.r2),n.simd(229),n.f32x4(p.k2x),n.get(M),n.simd(230),n.simd(228),n.set(E),n.get(x),n.f32x4(p.hh),n.simd(229),n.f32x4(p.k2y),n.get(M),n.simd(230),n.simd(228),n.set(b),n.f32x4(-1),n.f32x4(1),n.get(E),n.f32x4(0),n.simd(67),n.get(w),n.f32x4(0),n.simd(67),n.simd(78),n.simd(82),n.get(_),n.get(_),n.simd(230),n.get(w),n.get(w),n.simd(230),n.simd(228),n.get(E),n.get(E),n.simd(230),n.get(b),n.get(b),n.simd(230),n.simd(228),n.simd(232),n.simd(227),n.simd(230),n.f32x4(p.r),n.simd(229),a(y,x,_,w,E,b,M);return}case"coil":{let y=s.get(p);n.get(m),n.get(T),n.get(S),n.get(3),n.i32(y.runOff),n.op(106),n.get(3),n.i32(y.runEnd),n.op(106),n.call(e.coil);return}case"spiral":{let y=o(),x=o(),_=o(),w=o(),E=o(),b=o(),M=o(),C=o(),R=o();n.get(m),n.f32x4(p.cx),n.simd(229),n.set(y),n.get(T),n.f32x4(p.cy),n.simd(229),n.set(x),n.get(S),n.f32x4(p.cz),n.simd(229),n.set(_),n.get(y),n.get(y),n.simd(230),n.get(_),n.get(_),n.simd(230),n.simd(228),n.simd(227),n.set(w),n.get(_),n.get(y),n.call(e.atan2),n.f32x4(3.141592653589793),n.simd(228),n.set(E),n.get(w),n.f32x4(1/p.b),n.simd(230),n.get(E),n.simd(229),n.f32x4(1/6.283185307179586),n.simd(230),n.simd(104),n.set(b),n.f32x4(1e30),n.set(C);for(let A of[-1,0,1])n.get(E),n.get(b),A!==0&&(n.f32x4(A),n.simd(228)),n.f32x4(6.283185307179586),n.simd(230),n.simd(228),n.f32x4(p.b),n.simd(230),n.set(M),n.get(w),n.get(M),n.simd(229),n.tee(R),n.get(R),n.simd(230),n.get(x),n.get(x),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.tube),n.simd(229),n.get(C),n.simd(232),n.get(C),n.get(M),n.f32x4(p.r0-1e-6),n.simd(70),n.get(M),n.f32x4(p.r1+1e-6),n.simd(69),n.simd(78),n.simd(82),n.set(C);n.get(y),n.f32x4(p.eax),n.simd(229),n.tee(R),n.get(R),n.simd(230),n.get(x),n.get(x),n.simd(230),n.simd(228),n.get(_),n.f32x4(p.eaz),n.simd(229),n.tee(R),n.get(R),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.tube),n.simd(229),n.get(C),n.simd(232),n.set(C),n.get(y),n.f32x4(p.ebx),n.simd(229),n.tee(R),n.get(R),n.simd(230),n.get(x),n.get(x),n.simd(230),n.simd(228),n.get(_),n.f32x4(p.ebz),n.simd(229),n.tee(R),n.get(R),n.simd(230),n.simd(228),n.simd(227),n.f32x4(p.tube),n.simd(229),n.get(C),n.simd(232),a(y,x,_,w,E,b,M,C,R);return}case"union":{let y=o();c(p.ch[0],m,T,S),n.set(y);for(let x=1;x<p.ch.length;x++){let _=p.ch[x];l(_,m,T,S,y)?(n.op(4),n.op(64),c(_,m,T,S),n.get(y),n.simd(232),n.set(y),n.op(11)):(c(_,m,T,S),n.get(y),n.simd(232),n.set(y))}n.get(y),a(y);return}case"blend":{let y=o(),x=o(),_=o(),w=o(),E=p.k,b=E!==0?1/E:0;c(p.ch[0],m,T,S),n.set(y);for(let M=1;M<p.ch.length;M++){let C=p.ch[M],R=()=>{c(C,m,T,S),n.set(x),E!==0?(n.f32x4(E),n.get(y),n.get(x),n.simd(229),n.simd(224),n.simd(229),n.f32x4(0),n.simd(233),n.f32x4(b),n.simd(230),n.set(_),n.get(y),n.get(x),n.simd(232),n.get(_),n.get(_),n.simd(230),n.f32x4(E*.25),n.simd(230),n.simd(229),n.set(y)):(n.get(y),n.get(x),n.simd(232),n.set(y))};E>0?(n.get(y),n.f32x4(E),n.simd(228),n.set(w),l(C,m,T,S,w)?(n.op(4),n.op(64),R(),n.op(11)):R()):R()}n.get(y),a(y,x,_,w);return}case"carve":{let y=o(),x=o(),_=o(),w=o(),E=p.k,b=E!==0?1/E:0;c(p.a,m,T,S),n.set(y);let M=()=>{c(p.b,m,T,S),n.simd(225),n.set(x),E!==0?(n.f32x4(E),n.get(y),n.get(x),n.simd(229),n.simd(224),n.simd(229),n.f32x4(0),n.simd(233),n.f32x4(b),n.simd(230),n.set(_),n.get(y),n.get(x),n.simd(233),n.get(_),n.get(_),n.simd(230),n.f32x4(E*.25),n.simd(230),n.simd(228),n.set(y)):(n.get(y),n.get(x),n.simd(233),n.set(y))};if(E>0&&(p.b.bb||p.b.t==="ellipsoid"&&p.b.rMin>0)){if(n.f32x4(E),n.get(y),n.simd(229),n.f32x4(0),n.simd(233),n.set(w),p.b.bb){let C=p.b.bb;n.get(m),n.f32x4(C[0]),n.get(w),n.simd(229),n.simd(67),n.get(m),n.f32x4(C[3]),n.get(w),n.simd(228),n.simd(68),n.simd(80),n.get(T),n.f32x4(C[1]),n.get(w),n.simd(229),n.simd(67),n.simd(80),n.get(T),n.f32x4(C[4]),n.get(w),n.simd(228),n.simd(68),n.simd(80),n.get(S),n.f32x4(C[2]),n.get(w),n.simd(229),n.simd(67),n.simd(80),n.get(S),n.f32x4(C[5]),n.get(w),n.simd(228),n.simd(68),n.simd(80),n.simd(77),n.simd(83)}else{let C=1/p.b.rMin;n.f32x4(1),n.get(w),n.f32x4(C),n.simd(230),n.simd(228),n.set(w),n.get(m),n.f32x4(p.b.cx),n.simd(229),n.simd(224),n.f32x4(p.b.rx),n.get(w),n.simd(230),n.simd(68),n.get(T),n.f32x4(p.b.cy),n.simd(229),n.simd(224),n.f32x4(p.b.ry),n.get(w),n.simd(230),n.simd(68),n.simd(80),n.get(S),n.f32x4(p.b.cz),n.simd(229),n.simd(224),n.f32x4(p.b.rz),n.get(w),n.simd(230),n.simd(68),n.simd(80),n.simd(77),n.simd(83)}n.op(4),n.op(64),M(),n.op(11)}else M();n.get(y),a(y,x,_,w);return}case"intersect":{let y=o();c(p.a,m,T,S),n.set(y),c(p.b,m,T,S),n.get(y),n.simd(233),a(y);return}case"skin":{let y=o(),x=o(),_=o(),w=p.k,E=w!==0?1/w:0;c(p.a,m,T,S),n.f32x4(p.thickness),n.simd(229),n.set(y),c(p.b,m,T,S),n.set(x),w!==0?(n.f32x4(w),n.get(y),n.get(x),n.simd(229),n.simd(224),n.simd(229),n.f32x4(0),n.simd(233),n.f32x4(E),n.simd(230),n.set(_),n.get(y),n.get(x),n.simd(233),n.get(_),n.get(_),n.simd(230),n.f32x4(w*.25),n.simd(230),n.simd(228)):(n.get(y),n.get(x),n.simd(233)),a(y,x,_);return}case"inflate":{c(p.ch,m,T,S),n.f32x4(p.r),n.simd(229);return}case"move":{let y=o(),x=o(),_=o();n.get(m),n.f32x4(p.dx),n.simd(229),n.set(y),n.get(T),n.f32x4(p.dy),n.simd(229),n.set(x),n.get(S),n.f32x4(p.dz),n.simd(229),n.set(_),c(p.ch,y,x,_),a(y,x,_);return}case"rotY":{let y=o(),x=o();n.f32x4(p.c),n.get(m),n.simd(230),n.f32x4(p.s),n.get(S),n.simd(230),n.simd(228),n.set(y),n.f32x4(-p.s),n.get(m),n.simd(230),n.f32x4(p.c),n.get(S),n.simd(230),n.simd(228),n.set(x),c(p.ch,y,T,x),a(y,x);return}case"rotX":{let y=o(),x=o();n.f32x4(p.c),n.get(T),n.simd(230),n.f32x4(p.s),n.get(S),n.simd(230),n.simd(229),n.set(y),n.f32x4(p.s),n.get(T),n.simd(230),n.f32x4(p.c),n.get(S),n.simd(230),n.simd(228),n.set(x),c(p.ch,m,y,x),a(y,x);return}case"rotZ":{let y=o(),x=o();n.f32x4(p.c),n.get(m),n.simd(230),n.f32x4(p.s),n.get(T),n.simd(230),n.simd(229),n.set(y),n.f32x4(p.s),n.get(m),n.simd(230),n.f32x4(p.c),n.get(T),n.simd(230),n.simd(228),n.set(x),c(p.ch,y,x,S),a(y,x);return}case"scale":{let y=o(),x=o(),_=o();n.get(m),n.f32x4(1/p.sx),n.simd(230),n.set(y),n.get(T),n.f32x4(1/p.sy),n.simd(230),n.set(x),n.get(S),n.f32x4(1/p.sz),n.simd(230),n.set(_),c(p.ch,y,x,_),n.f32x4(p.m),n.simd(230),a(y,x,_);return}case"squash":{let y=o(),x=o(),_=o();n.get(m),n.f32x4(1/p.sx),n.simd(230),n.set(y),n.f32x4(p.y0),n.get(T),n.f32x4(p.y0),n.simd(229),n.f32x4(1/p.sy),n.simd(230),n.simd(228),n.set(x),n.get(S),n.f32x4(1/p.sx),n.simd(230),n.set(_),c(p.ch,y,x,_),n.f32x4(p.m),n.simd(230),a(y,x,_);return}case"folds":{let y=o(),x=o();c(p.ch,m,T,S),n.set(y),n.get(m),n.f32x4(p.a[0]/p.spacing),n.simd(230),n.get(T),n.f32x4(p.a[1]/p.spacing),n.simd(230),n.simd(228),n.get(S),n.f32x4(p.a[2]/p.spacing),n.simd(230),n.simd(228),n.get(m),n.f32x4(2.5),n.simd(230),n.get(T),n.f32x4(2.5),n.simd(230),n.get(S),n.f32x4(2.5),n.simd(230),n.i32(p.seed*1442695041|0),n.call(e.vnoise),n.f32x4(.6),n.simd(230),n.simd(228),n.call(e.cos2pi),n.f32x4(.5),n.simd(230),n.f32x4(.5),n.simd(228),n.tee(x),n.get(x),n.simd(230),n.f32x4(p.depth),n.simd(230),n.set(x),n.get(y),n.get(x),n.simd(229),a(y,x);return}case"noise":{let y=o();c(p.ch,m,T,S),n.set(y),n.get(y),n.get(m),n.f32x4(p.scale),n.simd(230),n.get(T),n.f32x4(p.scale),n.simd(230),n.get(S),n.f32x4(p.scale),n.simd(230),n.i32(p.seed*1442695041|0),n.call(e.vnoise),n.f32x4(p.amount),n.simd(230),n.simd(229),a(y);return}case"handmade":{let y=o(),x=o(),_=o(),w=o(),E=o(),b=o(),M=p.amount*4+.02;c(p.ch,m,T,S),n.set(x),n.get(x),n.f32x4(M),n.simd(69),n.set(_),n.get(x),n.set(y),n.get(_),n.simd(83),n.op(4),n.op(64);for(let R of p.cuts){let A=o(),I=o(),P=o();n.get(m),n.f32x4(R.p[0]),n.simd(229),n.set(A),n.get(T),n.f32x4(R.p[1]),n.simd(229),n.set(I),n.get(S),n.f32x4(R.p[2]),n.simd(229),n.set(P),n.get(A),n.f32x4(R.n[0]),n.simd(230),n.get(I),n.f32x4(R.n[1]),n.simd(230),n.simd(228),n.get(P),n.f32x4(R.n[2]),n.simd(230),n.simd(228),n.f32x4(R.depth),n.simd(228),n.get(A),n.get(A),n.simd(230),n.get(I),n.get(I),n.simd(230),n.simd(228),n.get(P),n.get(P),n.simd(230),n.simd(228),n.simd(227),n.f32x4(R.reach),n.simd(229),n.f32x4(0),n.simd(233),n.f32x4(1.2),n.simd(230),n.simd(229),n.get(y),n.f32x4(R.depth*1.5),n.simd(228),n.simd(232),n.set(E),n.f32x4(R.k),n.get(y),n.get(E),n.simd(229),n.simd(224),n.simd(229),n.f32x4(0),n.simd(233),n.f32x4(1/R.k),n.simd(230),n.set(b),n.get(y),n.get(E),n.simd(233),n.get(b),n.get(b),n.simd(230),n.f32x4(R.k*.25),n.simd(230),n.simd(228),n.get(y),n.get(E),n.get(y),n.f32x4(R.k),n.simd(229),n.simd(68),n.simd(82),n.set(y),a(A,I,P)}n.get(y),n.get(m),n.f32x4(p.s),n.simd(230),n.get(T),n.f32x4(p.s),n.simd(230),n.get(S),n.f32x4(p.s),n.simd(230),n.i32(p.seed*1442695041|0),n.call(e.vnoise),n.f32x4(.75),n.simd(230),n.get(m),n.f32x4(p.s*2.3),n.simd(230),n.get(T),n.f32x4(p.s*2.3),n.simd(230),n.get(S),n.f32x4(p.s*2.3),n.simd(230),n.i32((p.seed+9)*1442695041|0),n.call(e.vnoise),n.f32x4(.25),n.simd(230),n.simd(228),n.f32x4(p.amount),n.simd(230),n.simd(228),n.set(y);let C=1/p.dentSize;for(let R of p.pres)n.get(m),n.f32x4(R[0]),n.simd(229),n.tee(w),n.get(w),n.simd(230),n.get(T),n.f32x4(R[1]),n.simd(229),n.tee(w),n.get(w),n.simd(230),n.simd(228),n.get(S),n.f32x4(R[2]),n.simd(229),n.tee(w),n.get(w),n.simd(230),n.simd(228),n.f32x4(C*C),n.simd(230),n.set(E),n.f32x4(1),n.get(E),n.simd(229),n.f32x4(0),n.simd(233),n.tee(b),n.get(b),n.simd(230),n.f32x4(p.amount*1.6),n.simd(230),n.get(y),n.simd(228),n.set(y);n.get(y),n.get(x),n.get(_),n.simd(82),n.set(y),n.op(11),n.get(y),a(y,x,_,w,E,b);return}}};c(i,0,1,2);let[h,u,d,f,g,v]=t;return n.f32x4(h),n.get(0),n.simd(229),n.simd(233),n.get(0),n.f32x4(f),n.simd(229),n.simd(233),n.f32x4(u),n.get(1),n.simd(229),n.simd(233),n.get(1),n.f32x4(g),n.simd(229),n.simd(233),n.f32x4(d),n.get(2),n.simd(229),n.simd(233),n.get(2),n.f32x4(v),n.simd(229),n.simd(233),n}function dv(i,t){if(!la||ca||!Array.isArray(t)||t.length!==6||!t.every(T=>typeof T=="number"&&Number.isFinite(Math.fround(T))))return null;let e=hv(i);if(!e)return null;let{coilMap:s,words:n}=uv(e.coils),r=[],o=[],a={},l=0,c=(T,S,y)=>{let x=r.length;return r.push([96,...Xt(S.length),...S,...Xt(y.length),...y]),o.push([...is("h"),...is(T),0,...Xt(x)]),l++};e.needNoise&&(a.vnoise=c("vnoise",[123,123,123,127],[123])),e.needAtan2&&(a.atan2=c("atan2",[123,123],[123])),e.needCos&&(a.cos2pi=c("cos2pi",[123],[123])),e.needCoil&&(a.coil=c("coil",[123,123,123,127,127],[123]));let h=r.length;r.push([96,4,123,123,123,127,1,123]);let u=fv(i,t,a,s),d=Ln(1,[...Xt(r.length),...r.flat()]),f=o.length?Ln(2,[...Xt(o.length),...o.flat()]):[],g=Ln(3,[1,...Xt(h)]),v=Ln(7,[1,...is("eval"),0,...Xt(l)]),p=Ln(10,[1,...u.finish()]),m=new Uint8Array([0,97,115,109,1,0,0,0,...d,...f,...g,...v,...p]);try{return{module:new WebAssembly.Module(m),coilWords:n}}catch{return null}}function Sp(i,t,e){if(!e||!e.length)return;let s=new Uint32Array(i,t,e.length);s.set(e);let n=0;for(;n<e.length;){let r=e[n+5],o=(r-n*4)/4/6,a=r;for(let l=0;l<o;l++){let c=n+l*6,h=e[c+4],u=e[c+5];s[c+5]=t+u;let d=u+h*52;d>a&&(a=d)}n=a/4}}var pe=i=>Math.ceil(i/16)*16,Su=2147418112,vu=Mu*65536;function wp(i,t,e,s,n,r,o,a,l,c){let h=n*r;t.fill(0),e.fill(0),s.fill(0);for(let u=0;u<l;u++){let d=u*h,f=0;for(let g=0;g<a;g++){let v=d+g*n,p=0;for(let m=0;m<o;m++){let T=v+m,S=i[T],y=i[T+1],x=i[T+n],_=i[T+n+1],w=i[T+h],E=i[T+h+1],b=i[T+h+n],M=i[T+h+n+1],C=Math.abs(S)<=c||Math.abs(y)<=c||Math.abs(x)<=c||Math.abs(_)<=c||Math.abs(w)<=c||Math.abs(E)<=c||Math.abs(b)<=c||Math.abs(M)<=c,R=S<0|(y<0)<<1|(x<0)<<2|(_<0)<<3|(w<0)<<4|(E<0)<<5|(b<0)<<6|(M<0)<<7;(C||R!==0&&R!==255)&&(s[m+o*(g+a*u)]=1,p=1,f=1)}p&&(e[g+a*u]=1)}f&&(t[u]=1)}}function kr(i,t,e=Su){if(!(t>=0&&t<=e))return!1;let s=i.buffer.byteLength;if(t<=s)return!0;let n=Math.ceil((t-s)/65536);try{return i.grow(n),!0}catch{return!1}}var Ls=128,Pp=31e5,Tp=pe(Ls+Pp*4);function Ap(i,t,e=Su){if(t>Pp)return!1;if(i.vidReady>=t)return!0;let s=pe(Ls+t*4);return kr(i.mem,s,e)?(new Int32Array(i.mem.buffer,Ls+i.vidReady*4,t-i.vidReady).fill(-1),i.vidReady=t,!0):!1}var oa=null;function Ep(){if(oa!==null)return oa;let i=Ip(!1);if(!i)return oa=!1;try{let t=new WebAssembly.Memory({initial:32}),e=new WebAssembly.Table({initial:1,element:"anyfunc"}),s=new WebAssembly.Instance(i,{env:{mem:t,tbl:e}});return oa={mem:t,tbl:e,K:s.exports,vidReady:0}}catch{return oa=!1}}var fn=null;function aa(i=fn,t=!1){if(i){i.idleTimer&&(clearTimeout(i.idleTimer),i.idleTimer=null),i.broken=!0;try{Atomics.store(i.ready,1,1)}catch{}for(let e of i.workers)try{e.terminate()}catch{}fn===i&&(fn=t?!1:null)}}function pv(){if(typeof process<"u"&&process.env?.CLAY_SCULPT_WASM==="0")return!1;if(fn!==null)return fn;if(!la||ca)return fn=!1;let i=typeof process<"u"&&process.versions?.node?process.getBuiltinModule?.bind(process):null;if(!i||!tv())return fn=!1;let t=i("node:worker_threads"),e=i("node:os");if(!t||!t.isMainThread)return fn=!1;try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,1,0)}catch{return fn=!1}let s=process.env.CLAY_SCULPT_THREADS,n=s!=null&&s!==""?Number(s):NaN,r=Number.isInteger(n)&&n>=0?Math.max(0,n-1):7,o=Math.min(Math.max(0,(e?.availableParallelism?.()??4)-1),r);if(o===0)return!1;let a=Ip(!0);if(!a)return fn=!1;let l,c,h;try{l=new WebAssembly.Memory({initial:1024,maximum:Mu,shared:!0}),c=new WebAssembly.Table({initial:1,element:"anyfunc"}),h=new WebAssembly.Instance(a,{env:{mem:l,tbl:c}})}catch{return fn=!1}let u=new SharedArrayBuffer(8),d=new Int32Array(u),f=`
const { parentPort, workerData } = process.getBuiltinModule('node:worker_threads');
const ready = new Int32Array(workerData.readyBuf);
const mem = workerData.mem;
const tbl = new WebAssembly.Table({ initial: 1, element: 'anyfunc' });
let K;
try {
  K = new WebAssembly.Instance(workerData.kMod, { env: { mem, tbl } }).exports;
} catch {
  Atomics.store(ready, 1, 1);
  process.exit(1);
}
parentPort.on('message', (j) => {
  const ctrl = new Int32Array(mem.buffer, j.ctrlPtr, 16);
  const waitPhase = (p) => {
    let cur;
    while ((cur = Atomics.load(ctrl, 0)) < p) {
      if (Atomics.load(ctrl, 11) || Atomics.load(ready, 1)) return false;
      Atomics.wait(ctrl, 0, cur, 50);
    }
    return !Atomics.load(ctrl, 11) && !Atomics.load(ready, 1);
  };
  const finishPhase = (slot) => { if (Atomics.add(ctrl, slot, 1) + 1 === j.totalWorkers) Atomics.notify(ctrl, slot); };
  try {
    const pInst = new WebAssembly.Instance(j.sdfMod, { h: K });
    tbl.set(0, pInst.exports.eval);
    const activeSlab = new Uint8Array(mem.buffer, j.activeSlabPtr, j.bz);
    const slabMeta = new Int32Array(mem.buffer, j.slabMetaPtr, (j.nz - 1) * 3);
    const cxy = j.cx * j.cy, nxy = j.nx * j.ny;
    // Phase 1: Coarse
    for (;;) {
      if (Atomics.load(ctrl, 11)) return;
      const k = Atomics.add(ctrl, 1, 1); if (k >= j.cz) break;
      K.coarseSlab(j.x0, j.y0, j.z0 + k * 4 * j.cell, 4 * j.cell, j.cx, j.cy, j.coarsePtr + k * cxy * 4, j.dataPtr);
    }
    finishPhase(2); if (!waitPhase(2)) return;
    // Phase 2: Fine (skipping completely inactive slabs)
    for (;;) {
      if (Atomics.load(ctrl, 11)) return;
      const k = Atomics.add(ctrl, 3, 1); if (k >= j.nz) break;
      const bk = k >> 2;
      if (bk < j.bz && !activeSlab[bk] && (bk === 0 || !activeSlab[bk - 1])) continue;
      const kC = Math.round(k / 4) * cxy;
      K.fineSlab(j.x0, j.y0, j.z0 + k * j.cell, j.cell, j.nx, j.ny, j.far, j.coarsePtr + kC * 4, j.fieldPtr + k * nxy * 4, j.njPtr, j.dataPtr);
    }
    finishPhase(4); if (!waitPhase(3)) return;
    // Phase 3: Surface Nets vertices + 4-tap tetrahedral normals + Newton
    let wLen = 0;
    for (;;) {
      if (Atomics.load(ctrl, 11) || Atomics.load(ctrl, 9)) break;
      const k = Atomics.add(ctrl, 5, 1); if (k >= j.nz - 1) break;
      if (!activeSlab[k >> 2]) { slabMeta[k * 3 + 2] = 0; continue; }
      const next = K.vertsSlab(j.x0, j.y0, j.z0, j.cell, j.nx, j.ny, k, j.bx, j.by, j.fieldPtr, j.activeRowPtr, j.activeBlockPtr, j.wPosPtr, j.wNrmPtr, j.wCellPtr, wLen, j.wCap, j.dataPtr);
      if (next < 0) { Atomics.store(ctrl, 9, 1); break; }
      slabMeta[k * 3] = j.wid; slabMeta[k * 3 + 1] = wLen; slabMeta[k * 3 + 2] = next - wLen;
      wLen = next;
    }
    finishPhase(6);
    if (j.ao > 0) {
      if (!waitPhase(4)) return;
      if (!Atomics.load(ctrl, 9)) {
        const totalV = Atomics.load(ctrl, 10);
        const chunk = 512;
        for (;;) {
          if (Atomics.load(ctrl, 11)) return;
          const s = Atomics.add(ctrl, 7, chunk); if (s >= totalV) break;
          const end = s + chunk < totalV ? s + chunk : totalV;
          K.occRange(j.posPtr, j.nrmPtr, j.colPtr, s, end, j.ao, j.aoReach, j.hasFloor, j.floorY, j.dataPtr);
        }
      }
      finishPhase(8);
    }
  } catch {
    Atomics.store(ctrl, 11, 1);
    for (const s of [0, 2, 4, 6, 8]) Atomics.notify(ctrl, s);
  }
});
parentPort.on('messageerror', () => { Atomics.store(ready, 1, 1); process.exit(1); });
Atomics.add(ready, 0, 1);
`,g=[],v={workers:g,ready:d,mem:l,tbl:c,K:h.exports,broken:!1,busy:!1,idleTimer:null,keepAlive:!1,vidReady:0,ctrlSlot:0};try{for(let p=0;p<o;p++){let m=new t.Worker(f,{eval:!0,workerData:{readyBuf:u,mem:l,kMod:a}});m.on("error",()=>aa(v,!0)),m.on("exit",()=>{v.broken||aa(v,!0)}),m.unref(),g.push(m)}}catch{return aa(v,!0),fn=!1}return fn=v}function Dp(i,t,{x0:e,y0:s,z0:n,cell:r,nx:o,ny:a,nz:l,cx:c,cy:h,cz:u,far:d,ao:f,aoReach:g,floor:v}){if(!la||ca||typeof process<"u"&&process.env?.CLAY_SCULPT_WASM==="0")return null;let p=o*a*l,m=p>=7e4?pv():!1,T=!!(m&&!m.broken&&!m.busy),S=T?null:Ep();if(!T&&!S)return null;let y=dv(i,t);if(!y)return null;let{module:x,coilWords:_}=y,w=c-1,E=h-1,b=u-1,M=o-1,C=c*h,R=o*a,A=v!=null?1:0,I=v??0,P=M*(a-1)*(l-1);if(T){m.idleTimer&&(clearTimeout(m.idleTimer),m.idleTimer=null),m.busy=!0;let{workers:J,ready:ct,mem:ut,tbl:Pt,K:rt}=m,xt=J.length+1,V=null,K=!1,mt=()=>{if(V){Atomics.store(V,11,1);for(let dt of[0,2,4,6,8])Atomics.notify(V,dt)}aa(m,!0)},vt=(dt,_t)=>{if(Atomics.add(V,dt,1)+1>=xt)return!Atomics.load(V,11)&&!Atomics.load(ct,1);let wt=Atomics.load(V,_t),B=Atomics.load(V,dt),j=performance.now();for(;;){let Q=Atomics.load(V,dt);if(Q>=xt)return!Atomics.load(V,11)&&!Atomics.load(ct,1);if(Atomics.load(V,11)||Atomics.load(ct,1))return!1;let W=Atomics.load(V,_t);if(W!==wt||Q!==B)wt=W,B=Q,j=performance.now();else if(performance.now()-j>(Atomics.load(ct,0)<J.length?2e3:15e3))return!1;Atomics.wait(V,dt,Q,50)}};try{let dt=new WebAssembly.Instance(x,{h:rt});Pt.set(0,dt.exports.eval);let _t=o*a+a*l+o*l,wt=Math.min(Math.max(8192,Math.ceil(_t*2.5/xt)+16384),262144),B=Math.min(wt*xt,p),j=Ap(m,P,vu);j||(m.vidReady=0);let Q=m.ctrlSlot*64;m.ctrlSlot^=1;let W=j?Tp:Ls,nt=W;W=pe(W+(_?_.byteLength:16));let yt=W;W=pe(W+c*h*u*4);let ft=W;W=pe(W+p*4);let at=W;W=pe(W+a*4);let Nt=W;W=pe(W+b);let zt=W;W=pe(W+E*b);let F=W;W=pe(W+w*E*b);let D=W;W=pe(W+(l-1)*3*4);let z=[],X=[],lt=[];for(let q=0;q<xt;q++)z.push(W),W=pe(W+wt*12),X.push(W),W=pe(W+wt*12),lt.push(W),W=pe(W+wt*4);let st=W;W=pe(W+B*12);let Bt=W;W=pe(W+B*12);let At=W;W=pe(W+(f>0?B*12:16));let Lt=W;W=pe(W+B*4);let ht=j?Ls:W;j||(W=pe(W+P*4));let tt=W;if(!kr(ut,tt+64,vu))throw 0;let it=ut.buffer;V=new Int32Array(it,Q,16);for(let q=0;q<16;q++)Atomics.store(V,q,0);Sp(it,nt,_);let Dt=new Int32Array(it,at,a);for(let q=0;q<a;q++)Dt[q]=Math.round(q/4)*c;Atomics.store(V,0,1),K=!0;for(let q=0;q<J.length;q++)J[q].postMessage({sdfMod:x,ctrlPtr:Q,dataPtr:nt,coarsePtr:yt,fieldPtr:ft,njPtr:at,activeSlabPtr:Nt,activeRowPtr:zt,activeBlockPtr:F,slabMetaPtr:D,wPosPtr:z[q+1],wNrmPtr:X[q+1],wCellPtr:lt[q+1],wCap:wt,posPtr:st,nrmPtr:Bt,colPtr:At,x0:e,y0:s,z0:n,cell:r,nx:o,ny:a,nz:l,cx:c,cy:h,cz:u,bx:w,by:E,bz:b,far:d,wid:q+1,totalWorkers:xt,ao:f,aoReach:g,hasFloor:A,floorY:I});for(;!Atomics.load(V,11);){let q=Atomics.add(V,1,1);if(q>=u)break;rt.coarseSlab(e,s,n+q*4*r,4*r,c,h,yt+q*C*4,nt)}if(!vt(2,1))throw 0;let gt=new Float32Array(it,yt,c*h*u),Tt=new Uint8Array(it,Nt,b),Ht=new Uint8Array(it,zt,E*b),H=new Uint8Array(it,F,w*E*b);for(wp(gt,Tt,Ht,H,c,h,w,E,b,d),Atomics.store(V,0,2),Atomics.notify(V,0);!Atomics.load(V,11);){let q=Atomics.add(V,3,1);if(q>=l)break;let Et=q>>2;if(Et<b&&!Tt[Et]&&(Et===0||!Tt[Et-1]))continue;let Gt=Math.round(q/4)*C;rt.fineSlab(e,s,n+q*r,r,o,a,d,yt+Gt*4,ft+q*R*4,at,nt)}if(!vt(4,3))throw 0;Atomics.store(V,0,3),Atomics.notify(V,0);let pt=new Int32Array(it,D,(l-1)*3),bt=0;for(;!(Atomics.load(V,11)||Atomics.load(V,9));){let q=Atomics.add(V,5,1);if(q>=l-1)break;if(!Tt[q>>2]){pt[q*3+2]=0;continue}let Et=rt.vertsSlab(e,s,n,r,o,a,q,w,E,ft,zt,F,z[0],X[0],lt[0],bt,wt,nt);if(Et<0){Atomics.store(V,9,1);break}pt[q*3]=0,pt[q*3+1]=bt,pt[q*3+2]=Et-bt,bt=Et}if(!vt(6,5))throw 0;let Ct=Atomics.load(V,9)!==0,ot=0;if(!Ct)for(let q=0;q<l-1;q++)ot+=pt[q*3+2];if(Ct||ot>B){if(f>0&&(Atomics.store(V,9,1),Atomics.store(V,0,4),Atomics.notify(V,0),!vt(8,7)))throw 0;K=!1}else{let q=!0;try{j&&(q=!1);let Et=new Int32Array(it,ht,P);j||Et.fill(-1);let Gt=new Float32Array(it,st,ot*3),ne=new Float32Array(it,Bt,ot*3),Jt=new Int32Array(it,Lt,ot),Ve=z.map(De=>new Float32Array(it,De,wt*3)),Fe=X.map(De=>new Float32Array(it,De,wt*3)),Ne=lt.map(De=>new Int32Array(it,De,wt)),Ae=0;for(let De=0;De<l-1;De++){let je=pt[De*3+2];if(!je)continue;let yn=pt[De*3],si=pt[De*3+1];Gt.set(Ve[yn].subarray(si*3,(si+je)*3),Ae*3),ne.set(Fe[yn].subarray(si*3,(si+je)*3),Ae*3);let Ei=Ne[yn];for(let ri=0;ri<je;ri++){let ls=Ei[si+ri];Et[ls]=Ae+ri,Jt[Ae+ri]=ls}Ae+=je}let Nn=null;if(f>0){Atomics.store(V,10,ot),Atomics.store(V,0,4),Atomics.notify(V,0);let De=512;for(;!Atomics.load(V,11);){let je=Atomics.add(V,7,De);if(je>=ot)break;let yn=je+De<ot?je+De:ot;rt.occRange(st,Bt,At,je,yn,f,g,A,I,nt)}if(!vt(8,7))throw 0;K=!1,Nn=new Float32Array(ot*3),Nn.set(new Float32Array(it,At,ot*3))}else K=!1;let ii=tt+Math.max(16,ot*18*4);if(!kr(ut,ii,vu))throw 0;let Ti=rt.emitQuads(ft,ht,Lt,ot,o,a,tt),nn=ut.buffer;if(j){let De=new Int32Array(nn,ht,P),je=new Int32Array(nn,Lt,ot);for(let yn=0;yn<ot;yn++)De[je[yn]]=-1;q=!0}let qn=new Float32Array(ot*3);qn.set(new Float32Array(nn,st,ot*3));let Ai=new Float32Array(ot*3);Ai.set(new Float32Array(nn,Bt,ot*3));let cs=ot<=65535?new Uint16Array(Ti):new Uint32Array(Ti);return cs.set(new Uint32Array(nn,tt,Ti)),{posArr:qn,nrmArr:Ai,colArr:Nn,idxArr:cs}}finally{q||(m.vidReady=0)}}}catch{K&&mt()}finally{m.busy=!1,!m.broken&&!m.keepAlive&&fn===m&&(m.idleTimer=setTimeout(()=>{!m.busy&&!m.keepAlive&&fn===m&&aa(m,!1)},1500),m.idleTimer.unref?.())}}let L=S||Ep();if(!L)return null;let{mem:N,tbl:O,K:G}=L;try{let J=new WebAssembly.Instance(x,{h:G});O.set(0,J.exports.eval);let ct=o*a+a*l+o*l,ut=Math.min(Math.max(8192,Math.ceil(ct*2.5)+16384),p),Pt=(L.vidReady>=P||P>=131072)&&Ap(L,P,Su);Pt||(L.vidReady=0);let rt=Pt?Tp:Ls,xt=rt;rt=pe(rt+(_?_.byteLength:16));let V=rt;rt=pe(rt+c*h*u*4);let K=rt;rt=pe(rt+p*4);let mt=rt;rt=pe(rt+a*4);let vt=rt;rt=pe(rt+b);let dt=rt;rt=pe(rt+E*b);let _t=rt;rt=pe(rt+w*E*b);let wt=rt,B=D=>{let z=wt,X=z;z=pe(z+D*12);let lt=z;z=pe(z+D*12);let st=z;z=pe(z+(f>0?D*12:16));let Bt=z;z=pe(z+D*4);let At=Pt?Ls:z;return Pt||(z=pe(z+P*4)),{pPtr:X,nPtr:lt,colP:st,cPtr:Bt,vPtr:At,endOff:z}},j=B(ut);if(!kr(N,j.endOff+64))return null;Sp(N.buffer,xt,_);let Q=new Int32Array(N.buffer,mt,a);for(let D=0;D<a;D++)Q[D]=Math.round(D/4)*c;for(let D=0;D<u;D++)G.coarseSlab(e,s,n+D*4*r,4*r,c,h,V+D*C*4,xt);let W=new Float32Array(N.buffer,V,c*h*u),nt=new Uint8Array(N.buffer,vt,b),yt=new Uint8Array(N.buffer,dt,E*b),ft=new Uint8Array(N.buffer,_t,w*E*b);wp(W,nt,yt,ft,c,h,w,E,b,d);for(let D=0;D<l;D++){let z=D>>2;if(z<b&&!nt[z]&&(z===0||!nt[z-1]))continue;let X=Math.round(D/4)*C;G.fineSlab(e,s,n+D*r,r,o,a,d,V+X*4,K+D*R*4,mt,xt)}let at=0;for(;;){at=0;let D=!1;for(let z=0;z<l-1;z++){if(!nt[z>>2])continue;let X=G.vertsSlab(e,s,n,r,o,a,z,w,E,K,dt,_t,j.pPtr,j.nPtr,j.cPtr,at,ut,xt);if(X<0){D=!0;break}at=X}if(!D)break;if(ut>=p||(ut=Math.min(p,ut*2),j=B(ut),!kr(N,j.endOff+64)))return null;nt=new Uint8Array(N.buffer,vt,b)}let Nt=f>0?new Float32Array(at*3):null;f>0&&at>0&&(G.occRange(j.pPtr,j.nPtr,j.colP,0,at,f,g,A,I,xt),Nt.set(new Float32Array(N.buffer,j.colP,at*3)));let zt=j.endOff;if(!kr(N,zt+Math.max(16,at*18*4)))return null;let F=!0;try{Pt&&(F=!1);let D=new Int32Array(N.buffer,j.vPtr,P);Pt||D.fill(-1);let z=new Int32Array(N.buffer,j.cPtr,at);for(let Lt=0;Lt<at;Lt++)D[z[Lt]]=Lt;let X=G.emitQuads(K,j.vPtr,j.cPtr,at,o,a,zt);if(Pt){for(let Lt=0;Lt<at;Lt++)D[z[Lt]]=-1;F=!0}let lt=N.buffer,st=new Float32Array(at*3);st.set(new Float32Array(lt,j.pPtr,at*3));let Bt=new Float32Array(at*3);Bt.set(new Float32Array(lt,j.nPtr,at*3));let At=at<=65535?new Uint16Array(X):new Uint32Array(X);return At.set(new Uint32Array(lt,zt,X)),{posArr:st,nrmArr:Bt,colArr:Nt,idxArr:At}}finally{F||(L.vidReady=0)}}catch{return null}}var ke=Symbol("sdf"),we=(i,t)=>(i[ke]=t,i),Eu=i=>{if(!i.length)return null;let t=1/0,e=1/0,s=1/0,n=-1/0,r=-1/0,o=-1/0;for(let a of i){if(!a)return null;a[0]<t&&(t=a[0]),a[1]<e&&(e=a[1]),a[2]<s&&(s=a[2]),a[3]>n&&(n=a[3]),a[4]>r&&(r=a[4]),a[5]>o&&(o=a[5])}return[t,e,s,n,r,o]},wu=(i,t)=>i?[i[0]-t,i[1]-t,i[2]-t,i[3]+t,i[4]+t,i[5]+t]:null,mv=(i,t,e,s)=>i?[i[0]+t,i[1]+e,i[2]+s,i[3]+t,i[4]+e,i[5]+s]:null,Tu=(i,t,e)=>{if(!i)return null;let s=Math.cos(e),n=Math.sin(e),r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=0;u<8;u++){let d=u&1?i[3]:i[0],f=u&2?i[4]:i[1],g=u&4?i[5]:i[2],v=d,p=f,m=g;t==="x"?(p=s*f-n*g,m=n*f+s*g):t==="y"?(v=s*d+n*g,m=-n*d+s*g):(v=s*d-n*f,p=n*d+s*f),v<r&&(r=v),p<o&&(o=p),m<a&&(a=m),v>l&&(l=v),p>c&&(c=p),m>h&&(h=m)}return[r,o,a,l,c,h]},qt={sphere:(i,t,e,s)=>we((n,r,o)=>{let a=n-i,l=r-t,c=o-e;return Math.sqrt(a*a+l*l+c*c)-s},{t:"sphere",cx:i,cy:t,cz:e,r:s,bb:[i-s,t-s,e-s,i+s,t+s,e+s]}),ellipsoid:(i,t,e,s,n,r)=>{let o=Math.min(s,n,r);return we((a,l,c)=>{let h=(a-i)/s,u=(l-t)/n,d=(c-e)/r,f=Math.sqrt(h*h+u*u+d*d),g=h/s,v=u/n,p=d/r,m=Math.sqrt(g*g+v*v+p*p);return m===0?-o:f*(f-1)/m},{t:"ellipsoid",cx:i,cy:t,cz:e,rx:s,ry:n,rz:r,rMin:o,bb:null})},capsule:(i,t,e,s=e)=>{let n=i[0],r=i[1],o=i[2],a=t[0]-n,l=t[1]-r,c=t[2]-o,h=a*a+l*l+c*c,u=s-e,d=Math.max(e,s);return we((f,g,v)=>{let p=f-n,m=g-r,T=v-o,S=h>0?Math.max(0,Math.min(1,(p*a+m*l+T*c)/h)):0,y=p-a*S,x=m-l*S,_=T-c*S;return Math.sqrt(y*y+x*x+_*_)-(e+u*S)},{t:"capsule",ax:n,ay:r,az:o,bax:a,bay:l,baz:c,bb2:h,ra:e,dr:u,bb:[Math.min(n,t[0])-d,Math.min(r,t[1])-d,Math.min(o,t[2])-d,Math.max(n,t[0])+d,Math.max(r,t[1])+d,Math.max(o,t[2])+d]})},box:(i,t,e,s,n,r,o)=>we((a,l,c)=>{let h=Math.abs(a-i)-s+o,u=Math.abs(l-t)-n+o,d=Math.abs(c-e)-r+o,f=h>0?h:0,g=u>0?u:0,v=d>0?d:0;return Math.sqrt(f*f+g*g+v*v)+Math.min(Math.max(h,u,d),0)-o},{t:"box",cx:i,cy:t,cz:e,hx:s,hy:n,hz:r,r:o,bb:[i-s,t-n,e-r,i+s,t+n,e+r]}),torus:(i,t,e,s,n)=>we((r,o,a)=>{let l=r-i,c=a-e,h=o-t,u=Math.sqrt(l*l+c*c)-s;return Math.sqrt(u*u+h*h)-n},{t:"torus",cx:i,cy:t,cz:e,R:s,r:n,bb:[i-s-n,t-n,e-s-n,i+s+n,t+n,e+s+n]}),cylinder:(i,t,e,s,n,r)=>we((o,a,l)=>{let c=o-i,h=l-e,u=Math.sqrt(c*c+h*h)-s+r,d=Math.abs(a-t)-n+r,f=u>0?u:0,g=d>0?d:0;return Math.min(u>d?u:d,0)+Math.sqrt(f*f+g*g)-r},{t:"cylinder",cx:i,cy:t,cz:e,radius:s,halfHeight:n,r,bb:[i-s,t-n,e-s,i+s,t+n,e+s]}),cone:(i,t,e,s,n,r,o=Math.min(s,r)*.2)=>{o=Math.max(1e-4,Math.min(o,s,r/2));let a=r/2-o,l=s-o,c=Math.max(n-o,0),h=t+r/2,u=c-l,d=2*a,f=u*u+d*d,g=Math.max(s,n,o),v=Math.min(t,h-Math.abs(a)-o),p=Math.max(t+r,h+Math.abs(a)+o);return we((m,T,S)=>{let y=m-i,x=S-e,_=Math.sqrt(y*y+x*x),w=T-h,E=_-Math.min(_,w<0?l:c),b=Math.abs(w)-a,M=Math.max(0,Math.min(1,((c-_)*u+(a-w)*d)/f)),C=_-c+u*M,R=w-a+d*M;return(C<0&&b<0?-1:1)*Math.sqrt(Math.min(E*E+b*b,C*C+R*R))-o},{t:"cone",cx:i,cy:t,cz:e,r:o,hh:a,r1:l,r2:c,my:h,k2x:u,k2y:d,k2:f,bb:[i-g,v,e-g,i+g,p,e+g]})},drop:(i,t,e,s,n,r)=>qt.capsule([i,t+s*.5,e],[i,t+r-n,e],s,n),coil:(i,t,e=t)=>{let s=i.length-1,n=[],r=[];for(let l=0;l<s;l++){let c=i[l],h=i[l+1],u=t+(e-t)*(l/s),d=t+(e-t)*((l+1)/s),f=Math.max(u,d),g=[(c[0]+h[0])/2,(c[1]+h[1])/2,(c[2]+h[2])/2],v=Math.hypot(h[0]-c[0],h[1]-c[1],h[2]-c[2])/2+f,p=h[0]-c[0],m=h[1]-c[1],T=h[2]-c[2];n.push({c:g,bound:v,ax:c[0],ay:c[1],az:c[2],bax:p,bay:m,baz:T,bb2:p*p+m*m+T*T,ra:u,dr:d-u}),r.push([Math.min(c[0],h[0])-f,Math.min(c[1],h[1])-f,Math.min(c[2],h[2])-f,Math.max(c[0],h[0])+f,Math.max(c[1],h[1])+f,Math.max(c[2],h[2])+f])}let o=[];for(let l=0;l<s;l+=8){let c=n.slice(l,l+8),h=[0,1,2].map(u=>c.reduce((d,f)=>d+f.c[u],0)/c.length);o.push({c:h,bound:Math.max(...c.map(u=>Math.hypot(u.c[0]-h[0],u.c[1]-h[1],u.c[2]-h[2])+u.bound)),segs:c})}let a=Eu(r);return we((l,c,h)=>Rl(o,l,c,h),{t:"coil",runs:o,bb:a})},spiral:(i,t,e,s,n,r,o=0)=>{let a=(2*r+o)/(Math.PI*2),l=s/a,c=n/a,h=Math.max(s,n),u=Math.cos(l-Math.PI)*a*l,d=Math.sin(l-Math.PI)*a*l,f=Math.cos(c-Math.PI)*a*c,g=Math.sin(c-Math.PI)*a*c;return we((v,p,m)=>{let T=v-i,S=p-t,y=m-e,x=Math.sqrt(T*T+y*y),_=Math.atan2(y,T)+Math.PI,w=1/0,E=Math.floor((x/a-_)/(Math.PI*2));for(let A=E-1;A<=E+1;A++){let I=_+A*Math.PI*2,P=a*I;if(P<s-1e-6||P>n+1e-6)continue;let L=x-P;w=Math.min(w,Math.sqrt(L*L+S*S)-r)}let b=T-u,M=y-d,C=T-f,R=y-g;return w=Math.min(w,Math.sqrt(b*b+S*S+M*M)-r),w=Math.min(w,Math.sqrt(C*C+S*S+R*R)-r),w},{t:"spiral",cx:i,cy:t,cz:e,r0:s,r1:n,tube:r,b:a,eax:u,eaz:d,ebx:f,ebz:g,bb:[i-h-r-1e-6,t-r,e-h-r-1e-6,i+h+r+1e-6,t+r,e+h+r+1e-6]})}},Te={union:(...i)=>{let t=[];for(let e of i){let s=e?.[ke];s?.t==="union"?t.push(...s.ch):t.push(s||{t:"ext",fn:e,bb:null})}return we((e,s,n)=>{let r=1/0;for(let o of i)r=Math.min(r,o(e,s,n));return r},{t:"union",ch:t,bb:Eu(t.map(e=>e.bb))})},blend:(i,...t)=>{let e=t.map(n=>n?.[ke]||{t:"ext",fn:n,bb:null}),s=Eu(e.map(n=>n.bb));return we((n,r,o)=>{let a=t[0](n,r,o);for(let l=1;l<t.length;l++){let c=t[l](n,r,o);if(i!==0){let h=Math.max(i-Math.abs(a-c),0)/i;a=Math.min(a,c)-h*h*i*.25}else a=Math.min(a,c)}return a},{t:"blend",k:i,ch:e,bb:i>=0?wu(s,i*.25*Math.max(0,e.length-1)):null})},carve:(i,t,e)=>{let s=t?.[ke]||{t:"ext",fn:t,bb:null},n=e?.[ke]||{t:"ext",fn:e,bb:null};return we((r,o,a)=>{let l=t(r,o,a),c=-e(r,o,a);if(i===0)return Math.max(l,c);let h=Math.max(i-Math.abs(l-c),0)/i;return Math.max(l,c)+h*h*i*.25},{t:"carve",k:i,a:s,b:n,bb:s.bb})},intersect:(i,t)=>{let e=i?.[ke]||{t:"ext",fn:i,bb:null},s=t?.[ke]||{t:"ext",fn:t,bb:null},n=o=>(o[3]-o[0])*(o[4]-o[1])*(o[5]-o[2]),r=e.bb&&s.bb?n(e.bb)<=n(s.bb)?e.bb:s.bb:e.bb||s.bb;return we((o,a,l)=>Math.max(i(o,a,l),t(o,a,l)),{t:"intersect",a:e,b:s,bb:r})},skin:(i,t,e=.04,s=.03)=>{let n=i?.[ke]||{t:"ext",fn:i,bb:null},r=t?.[ke]||{t:"ext",fn:t,bb:null};return we((o,a,l)=>{let c=i(o,a,l)-e,h=t(o,a,l);if(s===0)return Math.max(c,h);let u=Math.max(s-Math.abs(c-h),0)/s;return Math.max(c,h)+u*u*s*.25},{t:"skin",a:n,b:r,thickness:e,k:s,bb:r.bb})},inflate:(i,t)=>{let e=i?.[ke]||{t:"ext",fn:i,bb:null};return we((s,n,r)=>i(s,n,r)-t,{t:"inflate",ch:e,r:t,bb:wu(e.bb,Math.max(t,0))})},move:(i,t,e,s)=>{let n=i?.[ke]||{t:"ext",fn:i,bb:null};return we((r,o,a)=>i(r-t,o-e,a-s),{t:"move",ch:n,dx:t,dy:e,dz:s,bb:mv(n.bb,t,e,s)})},rotateY:(i,t)=>{let e=Math.cos(-t),s=Math.sin(-t),n=i?.[ke]||{t:"ext",fn:i,bb:null};return we((r,o,a)=>i(e*r+s*a,o,-s*r+e*a),{t:"rotY",ch:n,c:e,s,bb:Tu(n.bb,"y",t)})},rotateX:(i,t)=>{let e=Math.cos(-t),s=Math.sin(-t),n=i?.[ke]||{t:"ext",fn:i,bb:null};return we((r,o,a)=>i(r,e*o-s*a,s*o+e*a),{t:"rotX",ch:n,c:e,s,bb:Tu(n.bb,"x",t)})},rotateZ:(i,t)=>{let e=Math.cos(-t),s=Math.sin(-t),n=i?.[ke]||{t:"ext",fn:i,bb:null};return we((r,o,a)=>i(e*r-s*o,s*r+e*o,a),{t:"rotZ",ch:n,c:e,s,bb:Tu(n.bb,"z",t)})},scale:(i,t,e,s)=>{let n=Math.min(t,e,s),r=i?.[ke]||{t:"ext",fn:i,bb:null};return we((o,a,l)=>i(o/t,a/e,l/s)*n,{t:"scale",ch:r,sx:t,sy:e,sz:s,m:n,bb:null})},folds:(i,t=[0,0,1],e=.12,s=.02,n=1)=>{let r=Math.hypot(...t)||1,o=t.map(l=>l/r),a=i?.[ke]||{t:"ext",fn:i,bb:null};return we((l,c,h)=>{let u=(l*o[0]+c*o[1]+h*o[2])/e+.6*Us(l*2.5,c*2.5,h*2.5,n);return i(l,c,h)-s*(.5+.5*Math.cos(u*Math.PI*2))**2},{t:"folds",ch:a,a:o,spacing:e,depth:s,seed:n,bb:null})},noise:(i,t=8,e=.015,s=1)=>{let n=i?.[ke]||{t:"ext",fn:i,bb:null};return we((r,o,a)=>i(r,o,a)-e*Us(r*t,o*t,a*t,s),{t:"noise",ch:n,scale:t,amount:e,seed:s,bb:wu(n.bb,Math.abs(e))})},squash:(i,t,e=0)=>{let s=1/Math.sqrt(t),n=Math.min(s,t),r=i?.[ke]||{t:"ext",fn:i,bb:null};return we((o,a,l)=>i(o/s,e+(a-e)/t,l/s)*n,{t:"squash",ch:r,sx:s,sy:t,y0:e,m:n,bb:null})}};function ha(i,t,e,s){let n=i*374761393+t*668265263+e*2147483647+s*1442695041|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Us(i,t,e,s){let n=Math.floor(i),r=Math.floor(t),o=Math.floor(e),a=i-n,l=t-r,c=e-o,h=a*a*(3-2*a),u=l*l*(3-2*l),d=c*c*(3-2*c),f=n*374761393+r*668265263+o*2147483647+s*1442695041|0,g;g=Math.imul(f^f>>>13,1274126177);let v=((g^g>>>16)>>>0)/4294967295,p=f+374761393|0;g=Math.imul(p^p>>>13,1274126177);let m=((g^g>>>16)>>>0)/4294967295,T=f+668265263|0;g=Math.imul(T^T>>>13,1274126177);let S=((g^g>>>16)>>>0)/4294967295,y=T+374761393|0;g=Math.imul(y^y>>>13,1274126177);let x=((g^g>>>16)>>>0)/4294967295,_=f+2147483647|0;g=Math.imul(_^_>>>13,1274126177);let w=((g^g>>>16)>>>0)/4294967295,E=_+374761393|0;g=Math.imul(E^E>>>13,1274126177);let b=((g^g>>>16)>>>0)/4294967295,M=_+668265263|0;g=Math.imul(M^M>>>13,1274126177);let C=((g^g>>>16)>>>0)/4294967295,R=M+374761393|0;g=Math.imul(R^R>>>13,1274126177);let A=((g^g>>>16)>>>0)/4294967295,I=v+(m-v)*h,P=S+(x-S)*h,L=w+(b-w)*h,N=C+(A-C)*h,O=I+(P-I)*u,G=L+(N-L)*u;return(O+(G-O)*d)*2-1}function dn(i,{seed:t=1,size:e=.35,amount:s=.012,dents:n=0,dentSize:r=.12,flats:o=0,bounds:a=null}={}){let l=[];if(o&&a){let d=[0,1,2].map(g=>(a[g]+a[g+3])/2),f=Math.min(...[0,1,2].map(g=>a[g+3]-a[g]));for(let g=0;g<o;g++){let v=1-2*(g+.5)/o,p=g*2.39996+ha(g,5,1,t)*1.2,m=Math.sqrt(1-v*v),T=[Math.cos(p)*m,v,Math.sin(p)*m],S=d[1]+(a[4]-a[1]-f)/2*v,y=0;for(let b=0;b<40;b++){let M=-i(d[0]+T[0]*y,S+T[1]*y,d[2]+T[2]*y);if(M<.001)break;y+=M}let x=[d[0]+T[0]*y,S+T[1]*y,d[2]+T[2]*y],_=.01,w=[i(x[0]+_,x[1],x[2])-i(x[0]-_,x[1],x[2]),i(x[0],x[1]+_,x[2])-i(x[0],x[1]-_,x[2]),i(x[0],x[1],x[2]+_)-i(x[0],x[1],x[2]-_)],E=Math.hypot(...w)||1;l.push({p:x,n:w.map(b=>b/E),depth:f*(.012+.016*ha(g,6,1,t)),k:f*.03,reach:f*.3})}}let c=[];if(n&&a){let[d,f,g,v,p,m]=a;for(let T=0;T<n*6&&c.length<n;T++){let S=[d+(v-d)*ha(T,1,7,t),f+(p-f)*ha(T,2,7,t),g+(m-g)*ha(T,3,7,t)];Math.abs(i(S[0],S[1],S[2]))<r*.5&&c.push(S)}}let h=1/e,u=i?.[ke]||{t:"ext",fn:i,bb:null};return we((d,f,g)=>{let v=i(d,f,g);if(v>s*4+.02)return v;for(let m of l){let T=d-m.p[0],S=f-m.p[1],y=g-m.p[2],x=T*m.n[0]+S*m.n[1]+y*m.n[2]+m.depth-1.2*Math.max(0,Math.sqrt(T*T+S*S+y*y)-m.reach);if(x=Math.min(x,v+m.depth*1.5),x>v-m.k){let _=Math.max(m.k-Math.abs(v-x),0)/m.k;v=Math.max(v,x)+_*_*m.k*.25}}v+=s*(Us(d*h,f*h,g*h,t)*.75+Us(d*h*2.3,f*h*2.3,g*h*2.3,t+9)*.25);let p=1/(r*r);for(let m of c){let T=d-m[0],S=f-m[1],y=g-m[2],x=(T*T+S*S+y*y)*p;x<1&&(v+=s*1.6*(1-x)*(1-x))}return v},{t:"handmade",ch:u,s:h,amount:s,seed:t,dentSize:r,cuts:l,pres:c,bb:null})}function Rl(i,t,e,s){let n=1/0;for(let r=0;r<i.length;r++){let o=i[r],a=n+o.bound;if(a<=0)continue;let l=t-o.c[0],c=e-o.c[1],h=s-o.c[2];if(l*l+c*c+h*h>=a*a)continue;let u=o.segs;for(let d=0;d<u.length;d++){let f=u[d],g=n+f.bound;if(g<=0)continue;let v=t-f.c[0],p=e-f.c[1],m=s-f.c[2];if(v*v+p*p+m*m<g*g){let T=t-f.ax,S=e-f.ay,y=s-f.az,x=f.bb2>0?(T*f.bax+S*f.bay+y*f.baz)/f.bb2:0;x<0?x=0:x>1&&(x=1);let _=T-f.bax*x,w=S-f.bay*x,E=y-f.baz*x,b=Math.sqrt(_*_+w*w+E*E)-(f.ra+f.dr*x);b<n&&(n=b)}}}return n}function Cu(i,t,e,s,n){let r=[],o=[],a=0,l=0,c=()=>"v"+a++,h=x=>{if(typeof x!="number"||!Number.isFinite(x))throw new TypeError("non-finite SDF parameter");return"("+x+")"},u=(x,_,w,E,b)=>{if(x.bb){let M=x.bb;return`(${b} > 0 && (${_} < ${h(M[0])} - ${b} || ${_} > ${h(M[3])} + ${b} || ${w} < ${h(M[1])} - ${b} || ${w} > ${h(M[4])} + ${b} || ${E} < ${h(M[2])} - ${b} || ${E} > ${h(M[5])} + ${b}))`}if(x.t==="ellipsoid"&&x.rMin>0){let M=1/x.rMin;return`(${b} > 0 && (Math.abs(${_} - ${h(x.cx)}) > ${h(x.rx)} * (1 + ${b} * ${h(M)}) || Math.abs(${w} - ${h(x.cy)}) > ${h(x.ry)} * (1 + ${b} * ${h(M)}) || Math.abs(${E} - ${h(x.cz)}) > ${h(x.rz)} * (1 + ${b} * ${h(M)})))`}return null};function d(x,_,w,E){if(++l>2e3)throw new RangeError("SDF AST budget exceeded");let b=c();switch(x.t){case"sphere":{let M=c(),C=c(),R=c();return o.push(`const ${M} = ${_} - ${h(x.cx)}, ${C} = ${w} - ${h(x.cy)}, ${R} = ${E} - ${h(x.cz)}, ${b} = Math.sqrt(${M} * ${M} + ${C} * ${C} + ${R} * ${R}) - ${h(x.r)};`),b}case"ellipsoid":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c(),L=c(),N=c(),O=Math.min(x.rx,x.ry,x.rz);return o.push(`const ${M} = (${_} - ${h(x.cx)}) / ${h(x.rx)}, ${C} = (${w} - ${h(x.cy)}) / ${h(x.ry)}, ${R} = (${E} - ${h(x.cz)}) / ${h(x.rz)};`,`const ${A} = ${M} / ${h(x.rx)}, ${I} = ${C} / ${h(x.ry)}, ${P} = ${R} / ${h(x.rz)};`,`const ${L} = Math.sqrt(${M} * ${M} + ${C} * ${C} + ${R} * ${R}), ${N} = Math.sqrt(${A} * ${A} + ${I} * ${I} + ${P} * ${P});`,`const ${b} = ${N} === 0 ? -${h(O)} : (${L} * (${L} - 1)) / ${N};`),b}case"capsule":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c(),L=c();return o.push(`const ${M} = ${_} - ${h(x.ax)}, ${C} = ${w} - ${h(x.ay)}, ${R} = ${E} - ${h(x.az)};`,x.bb2>0?`let ${A} = (${M} * ${h(x.bax)} + ${C} * ${h(x.bay)} + ${R} * ${h(x.baz)}) / ${h(x.bb2)}; if (${A} < 0) ${A} = 0; else if (${A} > 1) ${A} = 1;`:`const ${A} = 0;`,`const ${I} = ${M} - ${h(x.bax)} * ${A}, ${P} = ${C} - ${h(x.bay)} * ${A}, ${L} = ${R} - ${h(x.baz)} * ${A};`,`const ${b} = Math.sqrt(${I} * ${I} + ${P} * ${P} + ${L} * ${L}) - (${h(x.ra)} + ${h(x.dr)} * ${A});`),b}case"box":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c();return o.push(`const ${M} = Math.abs(${_} - ${h(x.cx)}) - ${h(x.hx)} + ${h(x.r)}, ${C} = Math.abs(${w} - ${h(x.cy)}) - ${h(x.hy)} + ${h(x.r)}, ${R} = Math.abs(${E} - ${h(x.cz)}) - ${h(x.hz)} + ${h(x.r)};`,`const ${A} = ${M} > 0 ? ${M} : 0, ${I} = ${C} > 0 ? ${C} : 0, ${P} = ${R} > 0 ? ${R} : 0;`,`const ${b} = Math.sqrt(${A} * ${A} + ${I} * ${I} + ${P} * ${P}) + Math.min(Math.max(${M}, ${C}, ${R}), 0) - ${h(x.r)};`),b}case"torus":{let M=c(),C=c(),R=c(),A=c();return o.push(`const ${M} = ${_} - ${h(x.cx)}, ${C} = ${w} - ${h(x.cy)}, ${R} = ${E} - ${h(x.cz)}, ${A} = Math.sqrt(${M} * ${M} + ${R} * ${R}) - ${h(x.R)}, ${b} = Math.sqrt(${A} * ${A} + ${C} * ${C}) - ${h(x.r)};`),b}case"cylinder":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c();return o.push(`const ${M} = ${_} - ${h(x.cx)}, ${C} = ${E} - ${h(x.cz)}, ${R} = Math.sqrt(${M} * ${M} + ${C} * ${C}) - ${h(x.radius)} + ${h(x.r)}, ${A} = Math.abs(${w} - ${h(x.cy)}) - ${h(x.halfHeight)} + ${h(x.r)};`,`const ${I} = ${R} > 0 ? ${R} : 0, ${P} = ${A} > 0 ? ${A} : 0;`,`const ${b} = Math.min(${R} > ${A} ? ${R} : ${A}, 0) + Math.sqrt(${I} * ${I} + ${P} * ${P}) - ${h(x.r)};`),b}case"cone":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c(),L=c(),N=c(),O=c();return o.push(`const ${M} = ${_} - ${h(x.cx)}, ${C} = ${E} - ${h(x.cz)}, ${R} = Math.sqrt(${M} * ${M} + ${C} * ${C}), ${A} = ${w} - ${h(x.my)};`,`const ${I} = ${R} - Math.min(${R}, ${A} < 0 ? ${h(x.r1)} : ${h(x.r2)}), ${P} = Math.abs(${A}) - ${h(x.hh)};`,`let ${L} = ((${h(x.r2)} - ${R}) * ${h(x.k2x)} + (${h(x.hh)} - ${A}) * ${h(x.k2y)}) / ${h(x.k2)};`,`if (${L} < 0) ${L} = 0; else if (${L} > 1) ${L} = 1;`,`const ${N} = ${R} - ${h(x.r2)} + ${h(x.k2x)} * ${L}, ${O} = ${A} - ${h(x.hh)} + ${h(x.k2y)} * ${L};`,`const ${b} = (${N} < 0 && ${P} < 0 ? -1 : 1) * Math.sqrt(Math.min(${I} * ${I} + ${P} * ${P}, ${N} * ${N} + ${O} * ${O})) - ${h(x.r)};`),b}case"coil":{let M=r.push(x.runs)-1;return o.push(`const ${b} = evalCoil(D[${M}], ${_}, ${w}, ${E});`),b}case"spiral":{let M=c(),C=c(),R=c(),A=c(),I=c(),P=c(),L=c(),N=c(),O=c(),G=c(),J=c(),ct=c(),ut=c(),Pt=c(),rt=c();return o.push(`const ${M} = ${_} - ${h(x.cx)}, ${C} = ${w} - ${h(x.cy)}, ${R} = ${E} - ${h(x.cz)}, ${A} = Math.sqrt(${M} * ${M} + ${R} * ${R}), ${I} = Math.atan2(${R}, ${M}) + 3.141592653589793;`,`let ${b} = Infinity; const ${P} = Math.floor((${A} / ${h(x.b)} - ${I}) / 6.283185307179586);`,`for (let ${L} = ${P} - 1; ${L} <= ${P} + 1; ${L}++) { const ${N} = ${I} + ${L} * 6.283185307179586, ${O} = ${h(x.b)} * ${N}; if (${O} >= ${h(x.r0)} - 1e-6 && ${O} <= ${h(x.r1)} + 1e-6) { const ${G} = ${A} - ${O}, ${J} = Math.sqrt(${G} * ${G} + ${C} * ${C}) - ${h(x.tube)}; if (${J} < ${b}) ${b} = ${J}; } }`,`const ${ct} = ${M} - ${h(x.eax)}, ${ut} = ${R} - ${h(x.eaz)}, ${Pt} = ${M} - ${h(x.ebx)}, ${rt} = ${R} - ${h(x.ebz)};`,`${b} = Math.min(${b}, Math.sqrt(${ct} * ${ct} + ${C} * ${C} + ${ut} * ${ut}) - ${h(x.tube)}, Math.sqrt(${Pt} * ${Pt} + ${C} * ${C} + ${rt} * ${rt}) - ${h(x.tube)});`),b}case"union":{o.push(`let ${b} = Infinity;`);for(let M of x.ch){let C=u(M,_,w,E,b);if(C){o.push(`if (!${C}) {`);let R=d(M,_,w,E);o.push(`if (${R} < ${b}) ${b} = ${R}; }`)}else{let R=d(M,_,w,E);o.push(`if (${R} < ${b}) ${b} = ${R};`)}}return b}case"blend":{let M=d(x.ch[0],_,w,E),C=h(x.k);o.push(`let ${b} = ${M};`);for(let R=1;R<x.ch.length;R++){let A=x.ch[R],I=c(),P=c(),L=x.k>0?u(A,_,w,E,I):null;if(L){o.push(`{ const ${I} = ${b} + ${C}; if (!${L}) {`);let N=d(A,_,w,E);o.push(`const ${P} = Math.max(${C} - Math.abs(${b} - ${N}), 0) / ${C}; ${b} = Math.min(${b}, ${N}) - ${P} * ${P} * ${C} * 0.25; } }`)}else{let N=d(A,_,w,E);x.k!==0?o.push(`{ const ${P} = Math.max(${C} - Math.abs(${b} - ${N}), 0) / ${C}; ${b} = Math.min(${b}, ${N}) - ${P} * ${P} * ${C} * 0.25; }`):o.push(`if (${N} < ${b}) ${b} = ${N};`)}}return b}case"carve":{let M=d(x.a,_,w,E),C=h(x.k);if(o.push(`let ${b} = ${M};`),x.k>0&&x.b.bb){let R=c(),A=x.b.bb,I=c(),P=c();o.push(`{ const ${R} = ${C} - ${b}; if (${R} > 0 ? !${u(x.b,_,w,E,R)} : !(${_} < ${h(A[0])} || ${_} > ${h(A[3])} || ${w} < ${h(A[1])} || ${w} > ${h(A[4])} || ${E} < ${h(A[2])} || ${E} > ${h(A[5])})) {`);let L=d(x.b,_,w,E);o.push(`const ${P} = -${L}, ${I} = Math.max(${C} - Math.abs(${b} - ${P}), 0) / ${C}; ${b} = Math.max(${b}, ${P}) + ${I} * ${I} * ${C} * 0.25; } }`)}else if(x.k>0&&x.b.t==="ellipsoid"&&x.b.rMin>0){let R=c(),A=c(),I=c(),P=c(),L=1/x.b.rMin;o.push(`{ const ${R} = ${C} - ${b}, ${A} = ${R} > 0 ? 1 + ${R} * ${h(L)} : 1; if (!(Math.abs(${_} - ${h(x.b.cx)}) > ${h(x.b.rx)} * ${A} || Math.abs(${w} - ${h(x.b.cy)}) > ${h(x.b.ry)} * ${A} || Math.abs(${E} - ${h(x.b.cz)}) > ${h(x.b.rz)} * ${A})) {`);let N=d(x.b,_,w,E);o.push(`const ${P} = -${N}, ${I} = Math.max(${C} - Math.abs(${b} - ${P}), 0) / ${C}; ${b} = Math.max(${b}, ${P}) + ${I} * ${I} * ${C} * 0.25; } }`)}else{let R=d(x.b,_,w,E),A=c(),I=c();x.k!==0?o.push(`const ${A} = -${R}, ${I} = Math.max(${C} - Math.abs(${b} - ${A}), 0) / ${C}; ${b} = Math.max(${b}, ${A}) + ${I} * ${I} * ${C} * 0.25;`):o.push(`const ${A} = -${R}; if (${A} > ${b}) ${b} = ${A};`)}return b}case"intersect":{let M=d(x.a,_,w,E),C=d(x.b,_,w,E);return o.push(`const ${b} = Math.max(${M}, ${C});`),b}case"skin":{let M=d(x.a,_,w,E),C=d(x.b,_,w,E),R=c(),A=c(),I=h(x.k);return x.k!==0?o.push(`const ${R} = ${M} - ${h(x.thickness)}, ${A} = Math.max(${I} - Math.abs(${R} - ${C}), 0) / ${I};`,`const ${b} = Math.max(${R}, ${C}) + ${A} * ${A} * ${I} * 0.25;`):o.push(`const ${R} = ${M} - ${h(x.thickness)}, ${b} = Math.max(${R}, ${C});`),b}case"inflate":{let M=d(x.ch,_,w,E);return o.push(`const ${b} = ${M} - ${h(x.r)};`),b}case"move":{let M=c(),C=c(),R=c();return o.push(`const ${M} = ${_} - ${h(x.dx)}, ${C} = ${w} - ${h(x.dy)}, ${R} = ${E} - ${h(x.dz)};`),d(x.ch,M,C,R)}case"rotY":{let M=c(),C=c();return o.push(`const ${M} = ${h(x.c)} * ${_} + ${h(x.s)} * ${E}, ${C} = -${h(x.s)} * ${_} + ${h(x.c)} * ${E};`),d(x.ch,M,w,C)}case"rotX":{let M=c(),C=c();return o.push(`const ${M} = ${h(x.c)} * ${w} - ${h(x.s)} * ${E}, ${C} = ${h(x.s)} * ${w} + ${h(x.c)} * ${E};`),d(x.ch,_,M,C)}case"rotZ":{let M=c(),C=c();return o.push(`const ${M} = ${h(x.c)} * ${_} - ${h(x.s)} * ${w}, ${C} = ${h(x.s)} * ${_} + ${h(x.c)} * ${w};`),d(x.ch,M,C,E)}case"scale":{let M=c(),C=c(),R=c();o.push(`const ${M} = ${_} / ${h(x.sx)}, ${C} = ${w} / ${h(x.sy)}, ${R} = ${E} / ${h(x.sz)};`);let A=d(x.ch,M,C,R);return o.push(`const ${b} = ${A} * ${h(x.m)};`),b}case"squash":{let M=c(),C=c(),R=c();o.push(`const ${M} = ${_} / ${h(x.sx)}, ${C} = ${h(x.y0)} + (${w} - ${h(x.y0)}) / ${h(x.sy)}, ${R} = ${E} / ${h(x.sx)};`);let A=d(x.ch,M,C,R);return o.push(`const ${b} = ${A} * ${h(x.m)};`),b}case"folds":{let M=d(x.ch,_,w,E),C=c();return o.push(`const ${C} = (${_} * ${h(x.a[0])} + ${w} * ${h(x.a[1])} + ${E} * ${h(x.a[2])}) / ${h(x.spacing)} + 0.6 * vnoise(${_} * 2.5, ${w} * 2.5, ${E} * 2.5, ${h(x.seed)});`,`const ${b} = ${M} - ${h(x.depth)} * (0.5 + 0.5 * Math.cos(${C} * 6.283185307179586)) ** 2;`),b}case"noise":{let M=d(x.ch,_,w,E);return o.push(`const ${b} = ${M} - ${h(x.amount)} * vnoise(${_} * ${h(x.scale)}, ${w} * ${h(x.scale)}, ${E} * ${h(x.scale)}, ${h(x.seed)});`),b}case"handmade":{if(l+=x.cuts.length+x.pres.length,l>2e3)throw new RangeError("SDF AST budget exceeded");let M=d(x.ch,_,w,E),C=h(x.amount*4+.02);o.push(`let ${b} = ${M}; if (${b} <= ${C}) {`);for(let A of x.cuts){let I=c(),P=c(),L=c(),N=c(),O=c(),G=h(A.k);o.push(`{ const ${I} = ${_} - ${h(A.p[0])}, ${P} = ${w} - ${h(A.p[1])}, ${L} = ${E} - ${h(A.p[2])};`,`let ${N} = ${I} * ${h(A.n[0])} + ${P} * ${h(A.n[1])} + ${L} * ${h(A.n[2])} + ${h(A.depth)} - 1.2 * Math.max(0, Math.sqrt(${I} * ${I} + ${P} * ${P} + ${L} * ${L}) - ${h(A.reach)});`,`${N} = Math.min(${N}, ${b} + ${h(A.depth)} * 1.5);`,`if (${N} > ${b} - ${G}) { const ${O} = Math.max(${G} - Math.abs(${b} - ${N}), 0) / ${G}; ${b} = Math.max(${b}, ${N}) + ${O} * ${O} * ${G} * 0.25; } }`)}o.push(`${b} += ${h(x.amount)} * (vnoise(${_} * ${h(x.s)}, ${w} * ${h(x.s)}, ${E} * ${h(x.s)}, ${h(x.seed)}) * 0.75 + vnoise(${_} * ${h(x.s)} * 2.3, ${w} * ${h(x.s)} * 2.3, ${E} * ${h(x.s)} * 2.3, ${h(x.seed+9)}) * 0.25);`);let R=h(1/(x.dentSize*x.dentSize));for(let A of x.pres){let I=c(),P=c(),L=c(),N=c();o.push(`{ const ${I} = ${_} - ${h(A[0])}, ${P} = ${w} - ${h(A[1])}, ${L} = ${E} - ${h(A[2])}, ${N} = (${I} * ${I} + ${P} * ${P} + ${L} * ${L}) * ${R}; if (${N} < 1) ${b} += ${h(x.amount)} * 1.6 * (1 - ${N}) * (1 - ${N}); }`)}return o.push("}"),b}case"ext":{let M=e.push(x.fn)-1;return o.push(`const ${b} = F[${M}](${_}, ${w}, ${E});`),b}}}let f=d(i,"x","y","z"),[g,v,p,m,T,S]=t;o.push(`return Math.max(${f}, ${h(g)} - x, x - ${h(m)}, ${h(v)} - y, y - ${h(T)}, ${h(p)} - z, z - ${h(S)});`);let y;try{y=new Function("D","F","vnoise","evalCoil",`return function(x, y, z) {
${o.join(`
`)}
};`)}catch(x){let _=new EvalError(x?.message||"dynamic codegen blocked");throw _.cause=x,_}return y(r,e,s,n)}function Ru(i,t,e,s,n,r,o,a,l,c){for(;;){if(Atomics.load(t,11))return;let h=Atomics.add(t,1,1);if(h>=c)return;let u=r+h*4*o,d=a*l*h;for(let f=0;f<l;f++){let g=n+f*4*o,v=d+a*f;for(let p=0;p<a;p++)e[v+p]=i(s+p*4*o,g,u)}}}function Iu(i,t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p){for(;;){if(Atomics.load(t,11))return;let m=Atomics.add(t,3,1);if(m>=g)return;let T=m>>2,S=h+m*u,y=d*f*m,x=a[m],_=(m&3)===0;if(T<v-1&&!n[T]&&(T===0||!n[T-1])){for(let w=0;w<f;w++){let E=o[w]+x,b=y+d*w;for(let M=0;M<d;M++)s[b+M]=e[r[M]+E]}continue}for(let w=0;w<f;w++){let E=c+w*u,b=o[w]+x,M=y+d*w,C=_&&(w&3)===0;for(let R=0;R<d;R++){let A=e[r[R]+b];s[M+R]=Math.abs(A)>p||C&&(R&3)===0?A:i(l+R*u,E,S)}}}}function Pu(i,t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p,m,T,S){let y=[0,1,0,1,0,1,0,1],x=[0,0,1,1,0,0,1,1],_=[0,0,0,0,1,1,1,1],w=[0,2,4,6,0,1,4,5,0,1,2,3],E=[1,3,5,7,2,3,6,7,4,5,6,7],b=y.map((P,L)=>P+v*(x[L]+p*_[L])),M=v-1,C=M*(p-1),R=c.length,A=new Float32Array(8),I=0;for(;;){if(Atomics.load(t,11)||Atomics.load(t,9))return;let P=Atomics.add(t,5,1);if(P>=m-1)return;let L=P>>2;if(!s[L]){o[P*3+2]=0;continue}let N=I;for(let O=0;O<p-1;O++){let G=O>>2;if(!n[G+S*L])continue;let J=v*(O+p*P),ct=M*O+C*P;for(let ut=0;ut<T;ut++){if(!r[ut+T*(G+S*L)])continue;let Pt=Math.min(v-1,ut+1<<2);for(let rt=ut<<2;rt<Pt;rt++){let xt=rt+J,V=0;for(let z=0;z<8;z++){let X=e[xt+b[z]];A[z]=X,X<0&&(V|=1<<z)}if(V===0||V===255)continue;let K=0,mt=0,vt=0,dt=0;for(let z=0;z<12;z++){let X=w[z],lt=E[z];if(A[X]<0==A[lt]<0)continue;let st=A[X]/(A[X]-A[lt]);K+=y[X]+(y[lt]-y[X])*st,mt+=x[X]+(x[lt]-x[X])*st,vt+=_[X]+(_[lt]-_[X])*st,dt++}let _t=u+(rt+K/dt)*g,wt=d+(O+mt/dt)*g,B=f+(P+vt/dt)*g,j=g*.25,Q=i(_t+j,wt-j,B-j),W=i(_t-j,wt-j,B+j),nt=i(_t-j,wt+j,B-j),yt=i(_t+j,wt+j,B+j),ft=Q-W-nt+yt,at=nt+yt-Q-W,Nt=W+yt-Q-nt,zt=Math.sqrt(ft*ft+at*at+Nt*Nt)||1;ft/=zt,at/=zt,Nt/=zt;let F=(Q+W+nt+yt)*.25;if(Math.abs(F)<g&&(_t-=ft*F,wt-=at*F,B-=Nt*F),I>=R){Atomics.store(t,9,1);return}let D=I*3;a[D]=_t,a[D+1]=wt,a[D+2]=B,l[D]=ft,l[D+1]=at,l[D+2]=Nt,c[I]=rt+ct,I++}}}o[P*3]=h,o[P*3+1]=N,o[P*3+2]=I-N}}function Du(i,t,e,s,n,r,o,a,l){let c=l!=null,h=512;for(;;){if(Atomics.load(t,11))return;let u=Atomics.add(t,7,h);if(u>=r)return;let d=Math.min(r,u+h);for(let f=u;f<d;f++){let g=f*3,v=0,p=1;for(let T=1;T<=5;T++){let S=a*T/5,y=e[g]+s[g]*S,x=e[g+1]+s[g+1]*S,_=e[g+2]+s[g+2]*S,w=i(y,x,_);c&&x-l<w&&(w=x-l),v+=p*Math.max(0,S-w)/a,p*=.62}let m=Math.max(.25,1-o*v*1.35);n[g]=m,n[g+1]=m*.985+.01*(1-m),n[g+2]=m*.97}}}var Lu=!1;function gv(i,t,e){if(Lu)return null;try{return Cu(i,t,e,Us,Rl)}catch(s){return s instanceof EvalError&&(Lu=!0),null}}var Un=null;function ua(i,t=!0){if(i){i.idleTimer&&(clearTimeout(i.idleTimer),i.idleTimer=null),i.broken=!0;for(let e of i.workers)try{e.terminate()}catch{}Un===i&&(Un=t?!1:null)}}function xv(){if(Un!==null)return Un;if(Lu)return Un=!1;let i=typeof process<"u"&&process.versions?.node?process.getBuiltinModule?.bind(process):null;if(!i)return Un=!1;let t=i("node:worker_threads"),e=i("node:os");if(!t||!t.isMainThread)return Un=!1;try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,1,0)}catch{return Un=!1}let s=process.env.CLAY_SCULPT_THREADS,n=s!=null&&s!==""?Number(s):NaN,r=Number.isInteger(n)&&n>=0?Math.max(0,n-1):7,o=Math.min(Math.max(0,(e?.availableParallelism?.()??4)-1),r);if(o===0)return Un=!1;let a=new SharedArrayBuffer(8),l=new Int32Array(a),c=`
const { parentPort, workerData } = process.getBuiltinModule('node:worker_threads');
const ready = new Int32Array(workerData.readyBuf);
try {
${[Us,Rl,Cu,Ru,Iu,Pu,Du].map(d=>d.toString()).join(`
`)}
parentPort.on('message', (j) => {
  const ctrl = new Int32Array(j.ctrlBuf);
  const waitPhase = (p) => { let cur; while ((cur = Atomics.load(ctrl, 0)) < p) { if (Atomics.load(ctrl, 11) || Atomics.load(ready, 1)) return false; Atomics.wait(ctrl, 0, cur, 50); } return !Atomics.load(ctrl, 11) && !Atomics.load(ready, 1); };
  const finishPhase = (slot) => { if (Atomics.add(ctrl, slot, 1) + 1 === j.totalWorkers) Atomics.notify(ctrl, slot); };
  try {
    const f = ${Cu.name}(j.ast, j.bounds, [], ${Us.name}, ${Rl.name});
    const coarse = new Float32Array(j.coarseBuf), field = new Float32Array(j.fieldBuf);
    const activeSlab = new Uint8Array(j.activeSlabBuf), activeRow = new Uint8Array(j.activeRowBuf), activeBlock = new Uint8Array(j.activeBlockBuf);
    const ni = new Int32Array(j.niBuf), nj = new Int32Array(j.njBuf), nk = new Int32Array(j.nkBuf);
    const slabMeta = new Int32Array(j.slabMetaBuf);
    const wPos = new Float64Array(j.wPosBuf), wNrm = new Float64Array(j.wNrmBuf), wCell = new Int32Array(j.wCellBuf);
    ${Ru.name}(f, ctrl, coarse, j.x0, j.y0, j.z0, j.cell, j.cx, j.cy, j.cz);
    finishPhase(2); if (!waitPhase(2)) return;
    ${Iu.name}(f, ctrl, coarse, field, activeSlab, ni, nj, nk, j.x0, j.y0, j.z0, j.cell, j.nx, j.ny, j.nz, j.cz, j.far);
    finishPhase(4); if (!waitPhase(3)) return;
    ${Pu.name}(f, ctrl, field, activeSlab, activeRow, activeBlock, slabMeta, wPos, wNrm, wCell, j.wid, j.x0, j.y0, j.z0, j.cell, j.nx, j.ny, j.nz, j.cx - 1, j.cy - 1);
    finishPhase(6);
    if (j.ao > 0) {
      if (!waitPhase(4)) return;
      if (!Atomics.load(ctrl, 9)) {
        const totalV = Atomics.load(ctrl, 10);
        ${Du.name}(f, ctrl, new Float64Array(j.occPosBuf, 0, totalV * 3), new Float64Array(j.occNrmBuf, 0, totalV * 3), new Float32Array(j.occOutBuf, 0, totalV * 3), totalV, j.ao, j.aoReach, j.floor);
      }
      finishPhase(8);
    }
  } catch {
    Atomics.store(ctrl, 11, 1);
    for (const s of [0, 2, 4, 6, 8]) Atomics.notify(ctrl, s);
  }
});
parentPort.on('messageerror', () => { Atomics.store(ready, 1, 1); process.exit(1); });
Atomics.add(ready, 0, 1);
} catch {
  Atomics.store(ready, 1, 1);
  process.exit(1);
}
`,h=[],u={workers:h,ready:l,broken:!1,busy:!1,idleTimer:null,arena:{coarseBuf:null,fieldBuf:null,activeSlabBuf:null,activeRowBuf:null,activeBlockBuf:null,niBuf:null,njBuf:null,nkBuf:null,slabMetaBuf:null,wCap:0,wPosBufs:[],wNrmBufs:[],wCellBufs:[],wPosViews:[],wNrmViews:[],wCellViews:[],occCap:0,occPosBuf:null,occNrmBuf:null,occOutBuf:null,ensure(d,f){return(!this[d]||this[d].byteLength<f)&&(this[d]=new SharedArrayBuffer(Math.ceil(f*1.25)+7&-8)),this[d]}}};try{for(let d=0;d<o;d++){let f=new t.Worker(c,{eval:!0,workerData:{readyBuf:a}});f.on("error",()=>ua(u,!0)),f.on("exit",()=>{u.broken||ua(u,!0)}),f.unref(),h.push(f)}}catch{return ua(u,!0),Un=!1}return Un=u}var Il=new WeakMap;var Lp=typeof process<"u"&&process.versions?.node?process.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage:null,Up=Lp?new Lp:null,Fp=[],yv=()=>Up?Up.getStore()??null:Fp[Fp.length-1]??null;function ze(i,t,e={}){let s=yv();if(!s)return Op(i,t,e);let n=JSON.stringify([t,e]),r=s.from?.[s.pieces.length];if(r?.key===n){s.pieces.push(r);let c=new oe;for(let[h,u]of Object.entries(r.attributes))c.setAttribute(h,new Qt(u.slice(),3));return c.setIndex(new Qt(r.index.slice(),1)),c.boundingSphere=new Ie(new k(...r.sphere),r.sphere[3]),Il.set(c,{...r.cost}),c}s.from=null;let o=Op(i,t,e),{center:a,radius:l}=o.boundingSphere;return s.pieces.push({key:n,attributes:Object.fromEntries(Object.entries(o.attributes).map(([c,h])=>[c,h.array.slice()])),index:o.index.array.slice(),sphere:[...a,l],cost:Il.get(o)}),o}var ss=new Map,Au=0,Np=64*1024*1024,_v=256;function vv(i){let t=0,e=(s,n)=>{if(!s||typeof s!="object"||n>128||++t>2e3||s.t==="ext")return!1;switch(s.t){case"union":case"blend":return Array.isArray(s.ch)&&s.ch.length>0&&s.ch.every(r=>e(r,n+1));case"carve":case"intersect":case"skin":return e(s.a,n+1)&&e(s.b,n+1);case"handmade":return Array.isArray(s.cuts)&&(t+=s.cuts.length),Array.isArray(s.pres)&&(t+=s.pres.length),t<=2e3&&e(s.ch,n+1);case"inflate":case"move":case"rotX":case"rotY":case"rotZ":case"scale":case"squash":case"folds":case"noise":return e(s.ch,n+1);default:return typeof s.t=="string"}};return e(i,0)}var bv=(i,t)=>{if(typeof t=="number"){if(!Number.isFinite(t))throw new TypeError("non-finite cache key");return Object.is(t,-0)?0:t}return t};function Bp(i,t,e,s,n,r,o){let[a,l,c,h,u,d]=n,f=new oe;f.setAttribute("position",new Qt(i,3)),f.setAttribute("normal",new Qt(t,3)),e&&f.setAttribute("color",new Qt(e,3)),f.setIndex(new Qt(s,1));let g=1/0,v=1/0,p=1/0,m=-1/0,T=-1/0,S=-1/0,y=0,x=0,_=0,w=0,E=0,b=r*.05;for(let R=0;R<i.length;R+=3){let A=i[R],I=i[R+1],P=i[R+2];A<g&&(g=A),A>m&&(m=A),I<v&&(v=I),I>T&&(T=I),P<p&&(p=P),P>S&&(S=P),t[R]<-.98&&Math.abs(A-a)<b&&y++,t[R]>.98&&Math.abs(A-h)<b&&x++,t[R+1]>.98&&Math.abs(I-u)<b&&_++,t[R+2]<-.98&&Math.abs(P-c)<b&&w++,t[R+2]>.98&&Math.abs(P-d)<b&&E++}if(i.length===0)f.boundingSphere=new Ie(new k,0);else{let R=(g+m)*.5,A=(v+T)*.5,I=(p+S)*.5,P=0;for(let L=0;L<i.length;L+=3){let N=i[L]-R,O=i[L+1]-A,G=i[L+2]-I,J=N*N+O*O+G*G;J>P&&(P=J)}f.boundingSphere=new Ie(new k(R,A,I),Math.sqrt(P))}let M=[];y>12&&M.push("left"),x>12&&M.push("right"),_>12&&M.push("top"),w>12&&M.push("back"),E>12&&M.push("front");let C={ms:performance.now()-o,cell:r,triangles:s.length/3,...M.length&&{cut:M,stack:new Error().stack}};return Il.set(f,C),{g:f,cut:M,cost:C}}function Op(i,t,{detail:e=48,maxSamples:s=3e6,ao:n=1,aoReach:r=.25,floor:o=null}={}){let a=performance.now(),[l,c,h,u,d,f]=t,g=(u-l)*(d-c)*(f-h),v=Math.max(1/e,Math.cbrt(g/s)),p=i?.[ke]||null,m=typeof process<"u"&&process.env?.CLAY_SCULPT_CACHE==="1",T=typeof process<"u"&&process.env?.CLAY_SCULPT_WASM==="0",S=!!p&&vv(p),y=null;if(m&&S){try{y=(T?"j:":"w:")+JSON.stringify([p,t,e,s,n,r,o],bv)}catch{}if(y){let ht=ss.get(y);if(ht){ss.delete(y),ss.set(y,ht);let tt=new oe;return tt.setAttribute("position",new Qt(ht.pos.slice(),3)),tt.setAttribute("normal",new Qt(ht.nrm.slice(),3)),ht.col&&tt.setAttribute("color",new Qt(ht.col.slice(),3)),tt.setIndex(new Qt(ht.idx.slice(),1)),tt.boundingSphere=new Ie(new k(...ht.sphere),ht.sphere[3]),Il.set(tt,{ms:performance.now()-a,cell:ht.cell,triangles:ht.idx.length/3,...ht.cut.length&&{cut:ht.cut.slice(),stack:new Error().stack}}),tt}}}let x=(ht,tt,it,Dt,gt,Tt)=>{if(!y)return;let Ht=ht.byteLength+tt.byteLength+(it?it.byteLength:0)+Dt.byteLength;if(Ht>Np/2)return;for(;ss.size>=_v||Au+Ht>Np;){let bt=ss.keys().next().value;if(bt===void 0)break;Au-=ss.get(bt).bytes,ss.delete(bt)}let{center:H,radius:pt}=gt.boundingSphere;ss.set(y,{pos:ht.slice(),nrm:tt.slice(),col:it?it.slice():null,idx:Dt.slice(),sphere:[H.x,H.y,H.z,pt],cell:v,cut:Tt.slice(),bytes:Ht}),Au+=Ht},_=v*1.5,w=l-_,E=c-_,b=h-_,M=u+_,C=d+_,R=f+_,A=Math.ceil((M-w)/v)+1,I=Math.ceil((C-E)/v)+1,P=Math.ceil((R-b)/v)+1,L=4,N=Math.ceil((A-1)/L)+1,O=Math.ceil((I-1)/L)+1,G=Math.ceil((P-1)/L)+1,J=v*L*1.2;if(S&&!T){let ht=Dp(p,t,{x0:w,y0:E,z0:b,cell:v,nx:A,ny:I,nz:P,cx:N,cy:O,cz:G,far:J,ao:n,aoReach:r,floor:o});if(ht){let{g:tt,cut:it}=Bp(ht.posArr,ht.nrmArr,ht.colArr,ht.idxArr,t,v,a);return x(ht.posArr,ht.nrmArr,ht.colArr,ht.idxArr,tt,it),tt}}let ct=[],ut=p?gv(p,t,ct):null,Pt=!!ut&&ct.length===0;ut||(ut=(ht,tt,it)=>Math.max(i(ht,tt,it),l-ht,ht-u,c-tt,tt-d,h-it,it-f));let rt=N-1,xt=O-1,V=G-1,K=[0,1,0,1,0,1,0,1],mt=[0,0,1,1,0,0,1,1],vt=[0,0,0,0,1,1,1,1],dt=K.map((ht,tt)=>ht+A*(mt[tt]+I*vt[tt])),_t=[0,2,4,6,0,1,4,5,0,1,2,3],wt=[1,3,5,7,2,3,6,7,4,5,6,7],B=A-1,j=(A-1)*(I-1),Q=Pt&&A*I*P>=15e4?xv():!1,W=(ht,tt,it,Dt)=>{let gt=N*O;for(let Tt=0;Tt<V;Tt++){let Ht=Tt*gt,H=0;for(let pt=0;pt<xt;pt++){let bt=Ht+pt*N,Ct=0;for(let ot=0;ot<rt;ot++){let q=bt+ot,Et=ht[q],Gt=ht[q+1],ne=ht[q+N],Jt=ht[q+N+1],Ve=ht[q+gt],Fe=ht[q+gt+1],Ne=ht[q+gt+N],Ae=ht[q+gt+N+1],Nn=Math.abs(Et)<=J||Math.abs(Gt)<=J||Math.abs(ne)<=J||Math.abs(Jt)<=J||Math.abs(Ve)<=J||Math.abs(Fe)<=J||Math.abs(Ne)<=J||Math.abs(Ae)<=J,ii=Et<0|(Gt<0)<<1|(ne<0)<<2|(Jt<0)<<3|(Ve<0)<<4|(Fe<0)<<5|(Ne<0)<<6|(Ae<0)<<7;(Nn||ii!==0&&ii!==255)&&(Dt[ot+rt*(pt+xt*Tt)]=1,Ct=1,H=1)}Ct&&(it[pt+xt*Tt]=1)}H&&(tt[Tt]=1)}},nt,yt,ft,at=null,Nt,zt,F,D=!1;if(Q&&!Q.broken){Q.idleTimer&&(clearTimeout(Q.idleTimer),Q.idleTimer=null),Q.busy=!0;let{workers:ht,ready:tt,arena:it}=Q,Dt=ht.length+1,gt=null,Tt=()=>{if(gt){Atomics.store(gt,11,1);for(let H of[0,2,4,6,8])Atomics.notify(gt,H)}ua(Q,!0)},Ht=(H,pt)=>{if(Atomics.add(gt,H,1)+1>=Dt)return!Atomics.load(gt,11)&&!Atomics.load(tt,1);let bt=Atomics.load(gt,pt),Ct=Atomics.load(gt,H),ot=performance.now();for(;;){let q=Atomics.load(gt,H);if(q>=Dt)return!Atomics.load(gt,11)&&!Atomics.load(tt,1);if(Atomics.load(gt,11)||Atomics.load(tt,1))return!1;let Et=Atomics.load(gt,pt);if(Et!==bt||q!==Ct)bt=Et,Ct=q,ot=performance.now();else if(performance.now()-ot>(Atomics.load(tt,0)<ht.length?2e3:15e3))return!1;Atomics.wait(gt,H,q,50)}};try{let H=new SharedArrayBuffer(64);gt=new Int32Array(H);let pt=it.ensure("coarseBuf",N*O*G*4),bt=new Float32Array(pt,0,N*O*G),Ct=it.ensure("fieldBuf",A*I*P*4);nt=new Float32Array(Ct,0,A*I*P);let ot=it.ensure("activeSlabBuf",V),q=new Uint8Array(ot,0,V);q.fill(0);let Et=it.ensure("activeRowBuf",xt*V),Gt=new Uint8Array(Et,0,xt*V);Gt.fill(0);let ne=it.ensure("activeBlockBuf",rt*xt*V),Jt=new Uint8Array(ne,0,rt*xt*V);Jt.fill(0);let Ve=it.ensure("niBuf",A*4),Fe=it.ensure("njBuf",I*4),Ne=it.ensure("nkBuf",P*4),Ae=new Int32Array(Ve,0,A),Nn=new Int32Array(Fe,0,I),ii=new Int32Array(Ne,0,P);for(let $=0;$<A;$++)Ae[$]=Math.round($/L);for(let $=0;$<I;$++)Nn[$]=Math.round($/L)*N;for(let $=0;$<P;$++)ii[$]=Math.round($/L)*N*O;let Ti=it.ensure("slabMetaBuf",(P-1)*3*4),nn=new Int32Array(Ti,0,(P-1)*3),qn=Math.min(Math.max(8192,Math.ceil((A*I+I*P+A*P)*2.5/Dt)+16384),262144);if(it.wCap<qn){let $=[],Y=[],Mt=[],It=[],kt=[],Ot=[];for(let $t=0;$t<Dt;$t++){let Yt=new SharedArrayBuffer(qn*24),Wt=new SharedArrayBuffer(qn*24),se=new SharedArrayBuffer(qn*4);$.push(Yt),Y.push(Wt),Mt.push(se),It.push(new Float64Array(Yt)),kt.push(new Float64Array(Wt)),Ot.push(new Int32Array(se))}it.wPosBufs=$,it.wNrmBufs=Y,it.wCellBufs=Mt,it.wPosViews=It,it.wNrmViews=kt,it.wCellViews=Ot,it.wCap=qn}let{wPosBufs:Ai,wNrmBufs:cs,wCellBufs:De,wPosViews:je,wNrmViews:yn,wCellViews:si}=it,Ei=Math.min(it.wCap*Dt,524288);if(n>0&&it.occCap<Ei){let $=new SharedArrayBuffer(Ei*24),Y=new SharedArrayBuffer(Ei*24),Mt=new SharedArrayBuffer(Ei*12);it.occPosBuf=$,it.occNrmBuf=Y,it.occOutBuf=Mt,it.occCap=Ei}let ri=n>0?it.occPosBuf:null,ls=n>0?it.occNrmBuf:null,U=n>0?it.occOutBuf:null;Atomics.store(gt,0,1);for(let $=0;$<ht.length;$++)ht[$].postMessage({ast:p,bounds:t,ctrlBuf:H,coarseBuf:pt,fieldBuf:Ct,activeSlabBuf:ot,activeRowBuf:Et,activeBlockBuf:ne,niBuf:Ve,njBuf:Fe,nkBuf:Ne,slabMetaBuf:Ti,wPosBuf:Ai[$+1],wNrmBuf:cs[$+1],wCellBuf:De[$+1],occPosBuf:ri,occNrmBuf:ls,occOutBuf:U,x0:w,y0:E,z0:b,cell:v,nx:A,ny:I,nz:P,cx:N,cy:O,cz:G,far:J,wid:$+1,totalWorkers:Dt,ao:n,aoReach:r,floor:o});if(Ru(ut,gt,bt,w,E,b,v,N,O,G),!Ht(2,1)||(W(bt,q,Gt,Jt),Atomics.store(gt,0,2),Atomics.notify(gt,0),Iu(ut,gt,bt,nt,q,Ae,Nn,ii,w,E,b,v,A,I,P,G,J),!Ht(4,3))||(Atomics.store(gt,0,3),Atomics.notify(gt,0),Pu(ut,gt,nt,q,Gt,Jt,nn,je[0],yn[0],si[0],0,w,E,b,v,A,I,P,rt,xt),!Ht(6,5)))throw 0;let Z=Atomics.load(gt,9)!==0,et=0;if(!Z)for(let $=0;$<P-1;$++)et+=nn[$*3+2];if(Z||n>0&&et>it.occCap){if(n>0&&(Atomics.store(gt,9,1),Atomics.store(gt,0,4),Atomics.notify(gt,0),!Ht(8,7)))throw 0;let $=kp(ut,nt,q,Gt,Jt,w,E,b,v,A,I,P,rt,xt,dt,K,mt,vt,_t,wt);({vid:Nt,activeCells:zt,activeCount:F}=$),yt=new Float32Array($.pos),ft=new Float32Array($.nrm),n>0&&(at=zp(ut,$.pos,$.nrm,{strength:n,reach:r,floor:o}))}else{Nt=new Int32Array(B*(I-1)*(P-1)).fill(-1);let $=n>0?new Float64Array(ri,0,et*3):null,Y=n>0?new Float64Array(ls,0,et*3):null;yt=new Float32Array(et*3),ft=new Float32Array(et*3),zt=new Int32Array(et),F=0;let Mt=0;for(let It=0;It<P-1;It++){let kt=nn[It*3+2];if(!kt)continue;let Ot=nn[It*3],$t=nn[It*3+1],Yt=je[Ot].subarray($t*3,($t+kt)*3),Wt=yn[Ot].subarray($t*3,($t+kt)*3);$&&($.set(Yt,Mt*3),Y.set(Wt,Mt*3)),yt.set(Yt,Mt*3),ft.set(Wt,Mt*3);let se=si[Ot];for(let he=0;he<kt;he++){let ve=se[$t+he];Nt[ve]=Mt+he,zt[F++]=ve}Mt+=kt}if(n>0){let It=new Float32Array(U,0,et*3);if(Atomics.store(gt,10,et),Atomics.store(gt,0,4),Atomics.notify(gt,0),Du(ut,gt,$,Y,It,et,n,r,o),!Ht(8,7))throw 0;at=new Float32Array(et*3),at.set(It)}}D=!0}catch{Tt()}finally{Q.busy=!1,!Q.broken&&Un===Q&&(Q.idleTimer=setTimeout(()=>{!Q.busy&&Un===Q&&ua(Q,!1)},1500),Q.idleTimer.unref?.())}}if(!D){nt=new Float32Array(A*I*P);let ht=new Float32Array(N*O*G);for(let Ct=0;Ct<G;Ct++){let ot=b+Ct*L*v,q=N*O*Ct;for(let Et=0;Et<O;Et++){let Gt=E+Et*L*v,ne=q+N*Et;for(let Jt=0;Jt<N;Jt++)ht[ne+Jt]=ut(w+Jt*L*v,Gt,ot)}}let tt=new Uint8Array(V),it=new Uint8Array(xt*V),Dt=new Uint8Array(rt*xt*V);W(ht,tt,it,Dt);let gt=(Ct,ot)=>Int32Array.from({length:Ct},(q,Et)=>Math.round(Et/L)*ot),Tt=gt(A,1),Ht=gt(I,N),H=gt(P,N*O),pt=0;for(let Ct=0;Ct<P;Ct++){let ot=Ct>>2,q=b+Ct*v,Et=(Ct&3)===0,Gt=ot<V&&!tt[ot]&&(ot===0||!tt[ot-1]);for(let ne=0;ne<I;ne++){let Jt=Ht[ne]+H[Ct];if(Gt){for(let Ne=0;Ne<A;Ne++,pt++)nt[pt]=ht[Tt[Ne]+Jt];continue}let Ve=E+ne*v,Fe=Et&&(ne&3)===0;for(let Ne=0;Ne<A;Ne++,pt++){let Ae=ht[Tt[Ne]+Jt];nt[pt]=Math.abs(Ae)>J||Fe&&(Ne&3)===0?Ae:ut(w+Ne*v,Ve,q)}}}let bt=kp(ut,nt,tt,it,Dt,w,E,b,v,A,I,P,rt,xt,dt,K,mt,vt,_t,wt);({vid:Nt,activeCells:zt,activeCount:F}=bt),yt=new Float32Array(bt.pos),ft=new Float32Array(bt.nrm),n>0&&(at=zp(ut,bt.pos,bt.nrm,{strength:n,reach:r,floor:o}))}let z=new Uint32Array(Math.max(64,F*7)),X=0,lt=(ht,tt,it,Dt,gt)=>{if(tt=Nt[tt],it=Nt[it],Dt=Nt[Dt],gt=Nt[gt],!((tt|it|Dt|gt)<0)){if(X+6>z.length){let Tt=new Uint32Array(z.length*2);Tt.set(z),z=Tt}ht?(z[X]=tt,z[X+1]=it,z[X+2]=Dt,z[X+3]=tt,z[X+4]=Dt,z[X+5]=gt):(z[X]=tt,z[X+1]=Dt,z[X+2]=it,z[X+3]=tt,z[X+4]=gt,z[X+5]=Dt),X+=6}},st=A*I;for(let ht=0;ht<F;ht++){let tt=zt[ht],it=tt/j|0,Dt=tt-it*j,gt=Dt/B|0,Tt=Dt-gt*B;if(Tt===0||gt===0||it===0)continue;let Ht=Tt+A*(gt+I*it),H=nt[Ht]<0;H!==nt[Ht+1]<0&&lt(H,tt-B-j,tt-j,tt,tt-B),H!==nt[Ht+A]<0&&lt(H,tt-1-j,tt-1,tt,tt-j),H!==nt[Ht+st]<0&&lt(H,tt-1-B,tt-B,tt,tt-1)}let Bt=yt.length/3<=65535?new Uint16Array(X):new Uint32Array(X);Bt.set(z.subarray(0,X));let{g:At,cut:Lt}=Bp(yt,ft,at,Bt,t,v,a);return x(yt,ft,at,Bt,At,Lt),At}function kp(i,t,e,s,n,r,o,a,l,c,h,u,d,f,g,v,p,m,T,S){let y=c-1,x=(c-1)*(h-1),_=new Int32Array(y*(h-1)*(u-1)).fill(-1),w=[],E=[],b=[],M=new Float32Array(8);for(let C=0;C<u-1;C++){let R=C>>2;if(e[R])for(let A=0;A<h-1;A++){let I=A>>2;if(!s[I+f*R])continue;let P=c*(A+h*C),L=y*A+x*C;for(let N=0;N<d;N++){if(!n[N+d*(I+f*R)])continue;let O=Math.min(c-1,N+1<<2);for(let G=N<<2;G<O;G++){let J=G+P,ct=0;for(let at=0;at<8;at++)M[at]=t[J+g[at]],M[at]<0&&(ct|=1<<at);if(ct===0||ct===255)continue;let ut=0,Pt=0,rt=0,xt=0;for(let at=0;at<12;at++){let Nt=T[at],zt=S[at];if(M[Nt]<0==M[zt]<0)continue;let F=M[Nt]/(M[Nt]-M[zt]);ut+=v[Nt]+(v[zt]-v[Nt])*F,Pt+=p[Nt]+(p[zt]-p[Nt])*F,rt+=m[Nt]+(m[zt]-m[Nt])*F,xt++}let V=r+(G+ut/xt)*l,K=o+(A+Pt/xt)*l,mt=a+(C+rt/xt)*l,vt=l*.25,dt=i(V+vt,K-vt,mt-vt),_t=i(V-vt,K-vt,mt+vt),wt=i(V-vt,K+vt,mt-vt),B=i(V+vt,K+vt,mt+vt),j=dt-_t-wt+B,Q=wt+B-dt-_t,W=_t+B-dt-wt,nt=Math.sqrt(j*j+Q*Q+W*W)||1;j/=nt,Q/=nt,W/=nt;let yt=(dt+_t+wt+B)*.25;Math.abs(yt)<l&&(V-=j*yt,K-=Q*yt,mt-=W*yt);let ft=G+L;_[ft]=w.length/3,b.push(ft),w.push(V,K,mt),E.push(j,Q,W)}}}}return{pos:w,nrm:E,vid:_,activeCells:new Int32Array(b),activeCount:b.length}}function zp(i,t,e,{strength:s=1,reach:n=.25,floor:r=null}){let o=new Float32Array(t.length),a=r==null?i:(l,c,h)=>Math.min(i(l,c,h),c-r);for(let l=0;l<t.length;l+=3){let c=0,h=1;for(let d=1;d<=5;d++){let f=n*d/5;c+=h*Math.max(0,f-a(t[l]+e[l]*f,t[l+1]+e[l+1]*f,t[l+2]+e[l+2]*f))/n,h*=.62}let u=Math.max(.25,1-s*c*1.35);o[l]=u,o[l+1]=u*.985+.01*(1-u),o[l+2]=u*.97}return o}var Vp=`
float clayHash(vec3 p){ p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float clayNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(clayHash(i + vec3(0,0,0)), clayHash(i + vec3(1,0,0)), f.x), mix(clayHash(i + vec3(0,1,0)), clayHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(clayHash(i + vec3(0,0,1)), clayHash(i + vec3(1,0,1)), f.x), mix(clayHash(i + vec3(0,1,1)), clayHash(i + vec3(1,1,1)), f.x), f.y), f.z) * 2.0 - 1.0;
}
float clayFbm(vec3 p){ return clayNoise(p) * 0.55 + clayNoise(p * 2.03 + 7.1) * 0.28 + clayNoise(p * 4.11 + 3.7) * 0.17; }
`,Mv=`
uniform float uClayHand;
vec3 claySlope; float clayFine;
// Returns the height of the cups. slope is how it changes along p, worked out here rather than by looking three times;
// fine is the drag and the prints, too small to matter to anything but the light.
float clayDabs(vec3 p, float pixel, out vec3 slope, out float fine){
  vec3 c = floor(p - 0.5); float sum = 0.0, best = 9.0, next = 9.0; vec3 id = vec3(0.0), q = vec3(0.0); slope = vec3(0.0); fine = 0.0;
  for (int k = 0; k < 2; k++) for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    vec3 g = c + vec3(float(i), float(j), float(k));
    vec3 o = vec3(clayHash(g + 3.1), clayHash(g + 31.7), clayHash(g + 57.3)) * 0.6 + 0.2, d = p - g - o; float l = dot(d, d);
    float w = max(0.0, 1.0 - l / 0.49), kW = w * w * (0.25 + 1.5 * clayHash(g + 77.1));   // gone by 0.7, the nearest a dab that is not looked at can be
    sum += w * kW; slope -= d * kW;
    if (l < best) { next = best; best = l; id = g; q = d; } else next = min(next, l);
  }
  slope *= -1.5 * 6.0 / 0.49 / 8.0 / (sum + 0.2);
  if (pixel * 17.0 < 0.4) {
    float mid = smoothstep(0.0, 0.25, next - best);
    if (mid > 0.0) {
      float dragW = smoothstep(0.35, 0.8, clayHash(id + 17.9));
      bool hasPrint = best < 0.2 && pixel * 95.0 / 6.2831 < 0.42 && clayHash(id + 11.3) >= 0.86;
      if (dragW > 0.0 || hasPrint) {
        float a = clayHash(id + 5.1) * 6.2831, b = clayHash(id + 9.7) * 2.0 - 1.0; vec3 along = normalize(vec3(cos(a), b * 0.7, sin(a))), over = normalize(cross(along, vec3(0.31, 0.9, 0.17)));
        float qOver = dot(q, over), qAlong = dot(q, along);
        if (dragW > 0.0) {
          float drag = clayNoise(vec3(qOver * 17.0, qAlong * 1.6, id.x + id.y * 3.0 + id.z * 7.0)) * (1.0 - smoothstep(0.12, 0.4, pixel * 17.0));
          fine += mid * dragW * drag * 0.03;
        }
        if (hasPrint) {
          float whorl = length(vec2(qOver, qAlong * 0.55 + 0.35)) + 0.03 * clayNoise(p * 4.0);
          float print = sin(whorl * 95.0) * (1.0 - smoothstep(0.12, 0.42, pixel * 95.0 / 6.2831)) * smoothstep(-0.1, 0.5, clayNoise(p * 2.3 + 8.0)) * (1.0 - smoothstep(0.08, 0.2, best)) * mid;
          fine += print * 0.045;
        }
      }
    }
  }
  return -log(sum + 0.2) / 8.0 * 1.5;
}
float clayHandHeight(vec3 p, float pixel, out vec3 slope, out float fine){
  const mat3 turn = mat3(0.73, 0.42, -0.54, -0.61, 0.75, -0.24, 0.31, 0.51, 0.8);   // off the axes, or a flat side shows the rows the dabs come in
  vec3 o = turn * ((p + uClayOff) * uClayScale), s1, s2, squash = vec3(1.3, 0.85, 1.15); float f1, f2; pixel *= uClayScale;
  o += 0.34 * vec3(clayNoise(o * 0.8), clayNoise(o * 0.8 + 9.0), clayNoise(o * 0.8 + 21.0));
  float nick = smoothstep(0.55, 0.8, clayNoise(o * 5.3)) * smoothstep(0.1, 0.5, clayNoise(o * 0.9 + 33.0));
  float worked = smoothstep(-0.55, 0.5, clayNoise(o * 0.55 + 71.0)), big = mix(0.25, 1.0, worked), small = 0.22 * mix(1.0, 0.3, worked), k = uClayDetail * 6.0;   // thumbed here, smoothed there
  float h = big * clayDabs(o * squash, pixel, s1, f1) + small * clayDabs(o * 2.7 + 5.0, pixel * 2.7, s2, f2);
  slope = ((big * squash * s1 + small * 2.7 * s2) * turn) * uClayScale * k; fine = (big * f1 + small * f2 - 0.10 * nick) * k;
  return h * k + fine;
}
`,Sv=`
// Fingerprints: a few loops of fine ridges, stretched and warped like a real print, fading out at their edge.
float clayPrints(vec3 p){
  // Ridges finer than about two pixels would shimmer into moire, so they fade out with distance instead. Where
  // they have faded out completely, or a piece has no prints, skip the search below: it is the costliest part.
  float perPixel = length(fwidth(p)) * 1.8 * 74.0 / 6.2831;
  if (uClayPrints <= 0.0 || perPixel >= 0.42) return 0.0;
  // Prints vanish by distance 0.42 < 0.5, so any cell outside the nearest 2x2x2 octant is guaranteed >= 0.5 away.
  vec3 c = floor(p - 0.5); float bestSq = 9.0; vec3 bestCell = vec3(0.0); vec3 bestD = vec3(0.0);
  for (int k = 0; k < 2; k++) for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    vec3 cell = c + vec3(float(i), float(j), float(k));
    vec3 o = vec3(clayHash(cell), clayHash(cell + 31.7), clayHash(cell + 57.3));
    vec3 d = cell + o - p; float l2 = dot(d, d);
    if (l2 < bestSq) { bestSq = l2; bestCell = cell; bestD = d; }
  }
  if (bestSq >= 0.1764 || clayHash(bestCell + 11.3) < 0.62) return 0.0;
  float best = sqrt(bestSq);
  float a = clayHash(bestCell + 5.1) * 6.2831;
  vec3 ax = vec3(cos(a), sin(a) * 0.6, sin(a));
  vec3 q = bestD + ax * dot(bestD, ax) * 0.8;                 // stretch one way: loops, not targets
  float whorl = length(q) + 0.05 * clayNoise(p * 5.0) + 0.02 * clayNoise(p * 13.0);
  float ridge = (0.5 + 0.5 * sin(whorl * 74.0)) * (1.0 - smoothstep(0.2, 0.42, perPixel));
  float breakup = smoothstep(-0.25, 0.45, clayNoise(p * 7.0 + 2.0));
  return ridge * breakup * (1.0 - smoothstep(0.16, 0.42, best)) * 0.6;
}
float clayHeight(vec3 p){
  vec3 o = p + uClayOff;
  // Strokes run mostly one way, like fingers do, but wander: dead straight ones read as wood grain.
  float drift = clayNoise(o * uClayScale * 0.45 + 41.0);
  float smudge = clayFbm(vec3(o.x + 0.22 * drift, (o.y + 0.3 * drift) * 1.9, o.z) * uClayScale);
  // Thumb presses: broad shallow cups with a soft rim, the flat spots a finger leaves when it smooths clay.
  float press = smoothstep(0.15, 0.75, clayNoise(o * uClayScale * 0.9 + 17.0)) * -0.55;
  // Nicks: small irregular dents (a ragged mask, so they never read as round droplets).
  // A wide smoothstep and only a little fine noise in the mask keep their edges soft: with hard, finely ragged
  // edges they read as stamped marks rather than nicks.
  float pits = smoothstep(0.45, 0.95, clayNoise(o * uClayScale * 6.0) + 0.2 * clayNoise(o * uClayScale * 19.0)) * -0.14;
  float prints = clayPrints(o * uClayScale * 0.9) * uClayPrints * 0.9;
  return (smudge + press + pits + prints) * uClayDetail;
}
vec3 clayBump(vec3 surfPos, vec3 surfNorm, float h){
  vec3 sx = dFdx(surfPos), sy = dFdy(surfPos);
  vec3 r1 = cross(sy, surfNorm), r2 = cross(surfNorm, sx);
  float det = dot(sx, r1);
  if (abs(det) < 1e-10) return surfNorm;                      // a pixel off the edge of a triangle has no slope to read
  vec2 dh = vec2(dFdx(h), dFdy(h));
#ifdef CLAY_HAND
  vec3 hx = dFdx(vClayPos), hy = dFdy(vClayPos);
  dh = (vec2(dot(claySlope, hx), dot(claySlope, hy)) + vec2(dFdx(clayFine), dFdy(clayFine))) * min(1.0, 0.03 / (length(hx) + length(hy)));       // a sliver of surface seen edge on, not a cliff
#endif
  vec3 grad = sign(det) * (dh.x * r1 + dh.y * r2);
#ifdef CLAY_HAND
  grad *= smoothstep(0.12, 0.6, dot(surfNorm, normalize(-surfPos)));   // marks on a surface that turns away would flash
  grad /= max(1.0, length(grad) / (abs(det) * 0.55 + 1e-12));
#endif
  return normalize(abs(det) * surfNorm - grad);
}
`,Hp=[`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;`,`float clayNL = dot( geometryNormal, directLight.direction );
	vec3 clayIn = 0.05 + 0.3 * material.diffuseColor;
	vec3 irradiance = saturate( ( clayNL + clayIn ) / ( 1.0 + clayIn ) ) * directLight.color; float dotNL = saturate( clayNL );`],wv={value:new St(0,0)},Tv=i=>/sampler2DShadow/.test(i)?"":`
#ifdef USE_SHADOWMAP
uniform vec2 uClayLamp;
float clayShadow(sampler2D map, vec2 size, ${/shadowIntensity/.test(i)?"float strength, ":""}float bias, float radius, vec4 coord) {
  if (uClayLamp.x <= 0.0) return getShadow(map, size, ${/shadowIntensity/.test(i)?"strength, ":""}bias, radius, coord);
  vec3 c = coord.xyz / coord.w; c.z += bias;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831, depth = 0.0, n = 0.0;
  // how the lit surface itself slopes under the samples, or a wide search would find the table shading the table
  vec3 px = dFdx(c), py = dFdy(c); float det = px.x * py.y - px.y * py.x;
  vec2 tilt = abs(det) < 1e-12 ? vec2(0.0) : clamp(vec2(py.y * px.z - px.y * py.z, px.x * py.z - py.x * px.z) / det, -2.5, 2.5);
  const mat2 goldenRot = mat2(-0.73736888, 0.67549029, -0.67549029, -0.73736888);
  vec2 dir0 = vec2(cos(turn), sin(turn)), dir = dir0;
  float rClose = 3.0 / size.x;
  for (int i = 0; i < 12; i++) {
    float rad = i < 4 ? rClose : sqrt((float(i) - 3.5) / 8.0) * uClayLamp.y;   // the first four look close by, for contact
    vec2 o = dir * rad; dir = goldenRot * dir;
    float d = unpackRGBAToDepth(texture2D(map, c.xy + o));
    if (d < c.z + dot(tilt, o) - rad * 0.12) { depth += d; n += 1.0; }
  }
  if (n < 0.5) return 1.0;
  float spread = clamp((c.z - depth / n) * uClayLamp.x, 1.2 / size.x, uClayLamp.y), lit = 0.0;
  dir = dir0;
  for (int i = 0; i < 20; i++) {
    float rad = sqrt((float(i) + 0.5) / 20.0) * spread;
    vec2 o = dir * rad; dir = goldenRot * dir;
    lit += step(c.z + dot(tilt, o) - rad * 0.12, unpackRGBAToDepth(texture2D(map, c.xy + o)));
  }
  return lit / 20.0;
}
#endif
`,rs=new Set,zr=typeof WeakRef=="function"?new WeakMap:null,Av=typeof FinalizationRegistry=="function"?new FinalizationRegistry(i=>rs.delete(i)):null,Gp=i=>{if(!zr){rs.add(i);return}let t=zr.get(i);t||(t=new WeakRef(i),zr.set(i,t),Av?.register(i,t)),rs.add(t)},Ev=i=>{if(!zr){rs.delete(i);return}let t=zr.get(i);t&&rs.delete(t)};function Fn(i,{detail:t=1,prints:e=.6,scale:s=4,boil:n=.004,shine:r=.35,tint:o=.5,wax:a=1,grip:l=0,offset:c=0,rest:h=!1,hand:u=0,side:d=Rn,vertexColors:f=!1}={}){let g=new Rt(i),v=g.clone().lerp(new Rt(16777215),.55),p=new Sr({color:g,roughness:.78-r*.3,metalness:0,sheen:.35+r*.4,sheenRoughness:.55,sheenColor:v,clearcoat:r*.12,clearcoatRoughness:.6,side:d,vertexColors:f});p.extensions={...p.extensions||{},derivatives:!0};let m={uClayDetail:{value:.007*t},uClayPrints:{value:e},uClayScale:{value:s},uClayBoil:{value:n},uClaySeed:{value:0},uClayTint:{value:o},uClayWax:{value:a},uClayGrip:{value:l},uClayOff:{value:c},uClayLamp:wv,...u?{uClayHand:{value:u}}:{}};return u&&(p.defines={...p.defines,CLAY_HAND:""}),h&&(p.defines={...p.defines,CLAY_REST:""}),p.userData.clay=m,p.onBeforeCompile=T=>{Gp(p),Object.assign(T.uniforms,m);let S=Tv(ee.shadowmap_pars_fragment);T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
uniform float uClayBoil; uniform float uClaySeed; varying vec3 vClayPos;
#ifdef CLAY_REST
attribute vec3 rest;
#endif
${Vp}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vClayPos = position;
#ifdef CLAY_REST
vClayPos = rest;
#endif
#if defined(USE_INSTANCING) && defined(CLAY_BATCH_INSTANCES)
vClayPos = (instanceMatrix * vec4(position, 1.0)).xyz;
if (uClayBoil > 0.0) {
  mat3 basis = mat3(instanceMatrix);
  vec3 axisNormal = normal / vec3(dot(basis[0], basis[0]), dot(basis[1], basis[1]), dot(basis[2], basis[2]));
  vec3 localShift = axisNormal * inversesqrt(dot(axisNormal, normal));
  transformed += localShift * uClayBoil * clayNoise(vClayPos * 9.0 + vec3(uClaySeed * 3.17, uClaySeed * 1.91, uClaySeed * 2.53));
}
#else
if (uClayBoil > 0.0) transformed += normal * uClayBoil * clayNoise(position * 9.0 + vec3(uClaySeed * 3.17, uClaySeed * 1.91, uClaySeed * 2.53));
#endif`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
uniform float uClayDetail; uniform float uClayPrints; uniform float uClayScale; uniform float uClayTint; uniform float uClayWax; uniform float uClayGrip; uniform float uClayOff; varying vec3 vClayPos;
${Vp}
#ifdef CLAY_HAND
${Mv}
#endif
${Sv}`).replace("#include <color_fragment>",`#include <color_fragment>
if (uClayTint > 0.0) diffuseColor.rgb *= 1.0 + uClayTint * (0.10 * clayFbm(vClayPos * uClayScale * 0.6 + 4.0) - 0.03 * smoothstep(0.3, 0.9, clayNoise(vClayPos * uClayScale * 3.0)));
float clayH;
#ifdef CLAY_HAND
clayH = clayHandHeight(vClayPos, length(dFdx(vClayPos)) + length(dFdy(vClayPos)), claySlope, clayFine);
// traces of other clay left on the fingers, dragged out thin
if (uClayHand > 0.0) {
  vec3 claySm = (vClayPos + uClayOff) * uClayScale;
  float claySmMask = smoothstep(0.0, 0.5, clayNoise(claySm * 0.5 + 80.0));
  if (claySmMask > 0.0) {
    float claySmear = smoothstep(0.42, 0.75, clayNoise(vec3(claySm.x * 0.5 + clayNoise(claySm * 0.7) * 0.9, claySm.y * 1.5 + claySm.x * 0.8 + clayNoise(claySm * 0.6 + 5.0), claySm.z * 0.5) + 60.0)) * claySmMask;
    if (claySmear > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.95, 0.9, 0.82), diffuseColor.rgb, 0.45), claySmear * 0.2 * uClayHand * (0.6 + 0.4 * clayNoise(claySm * vec3(9.0, 3.0, 3.0))));
  }
}
#else
clayH = clayHeight(vClayPos);
#endif
if (uClayGrip > 0.0) {
  float clayTone = clayH / max(uClayDetail, 1e-5);
  diffuseColor.rgb *= 1.0 - uClayGrip * 0.42 * (1.0 - smoothstep(-0.9, 1.1, clayTone));
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + 0.14 * clayFbm(vClayPos * uClayScale * 0.7 + 1.3), 0.08, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = clayBump(-vViewPosition, normal, clayH);`).replace("#include <lights_physical_pars_fragment>",u?ee.lights_physical_pars_fragment.replace(Hp[0],Hp[1]):"#include <lights_physical_pars_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
${S}`).replace("#include <lights_fragment_begin>",S?ee.lights_fragment_begin.replace("getShadow( directionalShadowMap[ i ]","clayShadow( directionalShadowMap[ i ]"):"#include <lights_fragment_begin>").replace("#include <aomap_fragment>",`#include <aomap_fragment>
float clayRim = smoothstep(0.0, 0.3, dot(normal, normalize(vViewPosition)));
reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(1.5)) * clayRim;
#ifdef USE_CLEARCOAT
clearcoatSpecularDirect = min(clearcoatSpecularDirect, vec3(3.0)) * clayRim;
#endif
#ifdef USE_SHEEN
sheenSpecularDirect = min(sheenSpecularDirect, vec3(1.0));
#endif`).replace("#include <opaque_fragment>",`
{ // Wax: light soaks a little way into clay, so its shade is a deeper, richer colour rather than grey,
  // and its edges glow faintly with that colour.
  float lum = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
  float shade = 1.0 - smoothstep(0.02, 0.55, lum);
  outgoingLight = max(mix(vec3(lum), outgoingLight, 1.0 + 0.3 * uClayWax * shade), 0.0);
  float nv = saturate(dot(normal, normalize(vViewPosition)));
  float fres = 1.0 - nv;
  outgoingLight += uClayWax * 0.10 * diffuseColor.rgb * diffuseColor.rgb * (fres * fres) * (0.4 + lum);
}
#include <opaque_fragment>`)},p.customProgramCacheKey=()=>"clay3"+(f?"v":"")+(h?"r":"")+(u?"h":""),Gp(p),p.addEventListener("dispose",()=>Ev(p)),p}function Wp(i){let t=i%997;if(!zr){for(let e of rs)e.userData.clay.uClaySeed.value=t;return}for(let e of rs){let s=e.deref();s?s.userData.clay.uClaySeed.value=t:rs.delete(e)}}function Uu(i=1315344,{gloss:t=1}={}){return new Sr({color:i,roughness:.18-.12*t,clearcoat:1,clearcoatRoughness:.08,metalness:0})}function $p(i=.08,{white:t=16249576,pupil:e=1380622,pupilSize:s=.55}={}){let n=new Kt,r=new Vt(new xn(i,32,24),Fn(t,{detail:.4,prints:0,boil:.001,shine:.8})),o=new Vt(new xn(i*s,24,16),Uu(e));return o.position.z=i*(1-s*.55),r.castShadow=o.castShadow=!0,n.add(r,o),n.userData.pupil=o,n}function Fs(i,t){let e=i.attributes.position,s=i.attributes.normal,n=new Rt,r=new k;i.attributes.color||i.setAttribute("color",new jt(new Float32Array(e.count*3).fill(1),3));let o=i.attributes.color;for(let a=0;a<e.count;a++){s&&r.fromBufferAttribute(s,a);let l=t(e.getX(a),e.getY(a),e.getZ(a),r);l?.isColor?n.copy(l):n.set(l),o.setXYZ(a,o.getX(a)*n.r,o.getY(a)*n.g,o.getZ(a)*n.b)}return o.needsUpdate=!0,i}function Fu(i,t,e,{seed:s=1,lumps:n=1,dents:r=2,flats:o=0,detail:a=48,material:l={},floor:c=0,ao:h=1,paint:u=null}={}){let d=Math.min(t[3]-t[0],t[4]-t[1],t[5]-t[2]),f=n>0?dn(i,{seed:s,size:Math.max(.12,d*.35),amount:.006*n+d*.008*n,dents:r,dentSize:d*.22,flats:o,bounds:t}):i,g=Math.max(.08,d*.28),v=u?Fn(16777215,{offset:s*1.37,...l,vertexColors:!0}):e.isMaterial?e:Fn(e,{offset:s*1.37,...l,vertexColors:!0}),p=ze(f,t,{detail:a,ao:v.vertexColors?h:0,aoReach:g,floor:c});u&&Fs(p,u);let m=new Vt(p,v);return m.castShadow=m.receiveShadow=!0,m}function Vr(i,t=!1){let e=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),n=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new oe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=qp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function qp(i){let t,e,s,n=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qt(o,e,s),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var fa=1.15;function Hr(i,t=fa){let e=i.getAttribute("normal"),s=i.getAttribute("color");if(e){let n=new Int16Array(e.count*3);for(let r=0;r<n.length;r++)n[r]=Math.round(Math.max(-1,Math.min(1,e.array[r]))*32767);i.setAttribute("normal",new Qt(n,3,!0))}if(s){let n=new Uint16Array(s.count*3);for(let r=0;r<n.length;r++)n[r]=Math.round(Math.max(0,Math.min(t,s.array[r]))*(65535/t));i.setAttribute("color",new Qt(n,3,!0))}return i}var Ye={plaster:0,tile:1,timber:2,bark:3,leaf:4,glass:5,metal:6},te=(i,t)=>({surface:Ye[i],tint:t}),_i=Math.PI*2,Pl=ce.clamp,Ue=128,ei;function Cv(i,t,e,s){let n=Math.sin(_i*e)+.45*Math.sin(_i*(t+2*e));switch(i){case Ye.plaster:{let r=s+.23*Math.sin(_i*(4*t+e))*Math.sin(_i*6*e);return[.3*r,.91+.11*r,.88+.1*r]}case Ye.tile:{let r=e*5,o=t*6,a=Math.pow(1-r%1,9),l=(1+Math.cos(_i*o))*.5,c=Math.pow(l,8);return[1.7*l-1.6*a,.94-.16*a-.09*c+s*.04,.66+.16*a]}case Ye.timber:case Ye.bark:{let r=i===Ye.bark,o=Math.sin(_i*t*(r?10:17)+n*(r?3.5:1.8)),a=Math.pow(.5+.5*o,r?4:7);return[-(r?1.65:.5)*a+.12*s,.98-(r?.28:.17)*a+.035*s,(r?.84:.6)+.12*a]}case Ye.leaf:{let r=Math.pow(.5+.5*Math.cos(_i*(5*e+2*Math.cos(_i*2*t))),7),o=Math.sin(_i*(3*t+e))*Math.sin(_i*(2*e-t));return[.5*r+s*.09,.9+.09*r+.07*o,.5+.11*r+s*.04]}case Ye.glass:return[0,.99,.19+.035*s];case Ye.metal:return[.1*s,.98,.37+.07*s]}}function Rv(){if(ei)return ei;let i=Object.values(Ye),t=Ue*Ue,e=new Uint8Array(t*i.length*4),s=new Float32Array(t),n=473;for(let r of i){for(let o=0;o<t;o++){n=Math.imul(n,1664525)+1013904223>>>0;let[a,l,c]=Cv(r,o%Ue/Ue,Math.floor(o/Ue)/Ue,n/4294967296-.5),h=4*(r*t+o);s[o]=a,e[h+2]=Math.round(Pl(l,0,1)*255),e[h+3]=Math.round(Pl(c,0,1)*255)}for(let o=0;o<Ue;o++)for(let a=0;a<Ue;a++){let l=4*(r*t+o*Ue+a),c=s[o*Ue+(a+1)%Ue]-s[o*Ue+(a+Ue-1)%Ue],h=s[(o+1)%Ue*Ue+a]-s[(o+Ue-1)%Ue*Ue+a];e[l]=128+Math.round(127*Pl(c/2,-1,1)),e[l+1]=128+Math.round(127*Pl(h/2,-1,1))}}return ei=new bs(e,Ue,Ue,i.length),ei.name="Scenery relief, pigment and roughness",ei.wrapS=ei.wrapT=Qi,ei.magFilter=Ke,ei.minFilter=gi,ei.generateMipmaps=!0,ei.needsUpdate=!0,ei}function Gr(i,t){let e=new Uint8Array(i.attributes.position.count).fill(t);i.setAttribute("scenerySurface",new Qt(e,1))}function Dl(i=!0){let t=new Oe({vertexColors:i,roughness:1,metalness:0});return t.name="Scenery PBR",i&&t.color.setScalar(fa),t.onBeforeCompile=e=>{e.uniforms.sceneryMaps={value:Rv()};let s="varying vec3 vSurfacePoint; varying vec3 vSurfaceNormal; varying float vSurfaceLayer;";e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float scenerySurface;
      ${s}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vSurfaceLayer = scenerySurface;
      vSurfacePoint = position;
      vSurfaceNormal = normal;
      #ifdef USE_INSTANCING
        vSurfacePoint = (instanceMatrix * vec4(position, 1.0)).xyz;
        mat3 basis = mat3(instanceMatrix);
        vSurfaceNormal = basis * (normal / vec3(dot(basis[0],basis[0]), dot(basis[1],basis[1]), dot(basis[2],basis[2])));
      #endif
      vSurfacePoint *= 0.5;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      uniform highp sampler2DArray sceneryMaps;
      ${s}`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 weights = pow(abs(normalize(vSurfaceNormal)), vec3(4.0));
      weights /= max(dot(weights, vec3(1.0)), 0.0001);
      vec4 sx = texture(sceneryMaps, vec3(vSurfacePoint.zy, vSurfaceLayer));
      vec4 sy = texture(sceneryMaps, vec3(vSurfacePoint.xz, vSurfaceLayer));
      vec4 sz = texture(sceneryMaps, vec3(vSurfacePoint.xy, vSurfaceLayer));
      vec4 surfaceData = sx * weights.x + sy * weights.y + sz * weights.z;
      diffuseColor.rgb *= surfaceData.b;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = surfaceData.a;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = vSurfaceLayer > ${Ye.metal-.5} ? 0.68 : 0.0;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 gx = (sx.rg * 255.0 - 128.0) / 127.0;
        vec2 gy = (sy.rg * 255.0 - 128.0) / 127.0;
        vec2 gz = (sz.rg * 255.0 - 128.0) / 127.0;
        vec3 slope = weights.x * vec3(0., gx.y, gx.x) + weights.y * vec3(gy.x, 0., gy.y)
                   + weights.z * vec3(gz.x, gz.y, 0.);
        vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
        vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
        float det = dot(dpdx, r1);
        vec3 gradient = 2.0 * (dot(slope, dFdx(vSurfacePoint)) * r1 + dot(slope, dFdy(vSurfacePoint)) * r2);
        normal = normalize(normal - gradient * sign(det) / max(abs(det), 1e-8));`)},t}var Yp=new k,Iv=24,Pv=21;function Ns(i){if(i.environmentLOD)return i.environmentLOD;let t=[],e=new WeakMap,s={add(n,r,o){r.visible=!1,t.push({high:n,low:r,bounds:o.clone()})},addBatch(n,r,o){n.setVisibleAt(r[1],!1),t.push({mesh:n,ids:r,bounds:o.clone()})},update(n){let r=null;n&&(r=e.get(n),r||(r=new Uint8Array(t.length),e.set(n,r)),n.getWorldPosition(Yp));for(let o=0;o<t.length;o++){let a=t[o],l=!1;if(n){let c=Math.max(0,Yp.distanceTo(a.bounds.center)-a.bounds.radius),h=n.zoom*Math.tan(Math.PI/6)/Math.tan(n.fov*Math.PI/360);l=c/h>(r[o]?Pv:Iv),a.low?.userData.lodReady===!1&&(l=!1),r[o]=Number(l)}a.mesh?(a.mesh.setVisibleAt(a.ids[0],!l),a.mesh.setVisibleAt(a.ids[1],l)):(a.high.visible=!l,a.low.visible=l)}}};return i.environmentLOD=s,s}function Ll(i){let t=new oe;return t.setAttribute("position",new jt(i,3)),t.computeVertexNormals(),t}function jp({mesh:i,rod:t,rand:e}){let s=["#42969a","#54aca9","#52a29b","#458d95","#64b7b0"],n=[[-6,1,3.1],[7,-4,2.6],[8,6,1.9],[-8,7,2.2],[-13,-3,2]],r=s.map(()=>[]),o=[],a=[],l=22,c=14;for(let h of[-1,1]){let u=function(d,f){let g=(f/l-.5)*2.8,v=d/c*1.49,p=h*16.5*Math.sin(v)*Math.cos(g),m=12.6*Math.sin(g),T=5.15+Math.cos(g)*(5.8*Math.cos(v)+.9*Math.sin(2*v));return[-6+p,T,-17+m]};for(let d=0;d<c;d++)for(let f=0;f<l;f++){let g=u(d,f),v=u(d+1,f),p=u(d+1,f+1),m=u(d,f+1),T=Math.min(...n.map(([y,x,_])=>Math.hypot((g[0]+p[0])/2+6-y,(g[2]+p[2])/2+17-x)-_)),S=T<e()*1.15-.575;if(T<.8&&T>-1.1){let y=g.map((x,_)=>(x+p[_])/2+(e()-.5)*.81);y[1]+=.16,a.push(...g,...v,...y,...v,...g,...y,...g,...m,...y,...m,...g,...y)}if(T<1.4&&(S&&e()>.52&&t("#482d22",g,p,.041),e()>.18&&t("#553b2b",g,v,.052),e()>.18&&t("#4b342c",g,m,.052)),!S){let y=h>0?[g,m,v,v,m,p]:[g,v,m,v,p,m];r[Math.floor(e()*s.length)].push(...y.flat());for(let[x,_,w]of y.reverse())o.push(x,_-.14,w)}if(d===c-1&&t("#f2bca3",v,p,.17),(f===0||f===l-1)&&t("#f2bca3",f?m:g,f?p:v,.17),f%4===1){let y=([x,_,w])=>[x,_-.29,w];t("#634e3d",y(g),y(v),.12)}}for(let d=0;d<l;d++){let f=g=>{let[v,p,m]=u(0,g);return[v+h*.32,p+.26,m]};t("#ffdfbd",f(d),f(d+1),.32)}}r.forEach((h,u)=>i(Ll(h),s[u],0,0,0)),i(Ll(a),"#605243",0,0,0),i(Ll(o),"#ad777e",0,0,0)}function Dv(i,t,e){for(let s=0;s<7;s++){let n=s*2*Math.PI/7+t*.43,r=(o,a)=>{let l=o*(3.12-t*.42),c=Math.sin(o*Math.PI)**.65*a*.55;return[Math.cos(n)*l-Math.sin(n)*c,o*(3.3+t*1.3)-4.1*o*o-Math.abs(c)*.65,Math.sin(n)*l+Math.cos(n)*c]};for(let o of[-1,1])for(let a=0;a<e;a++){let l=a/e,c=(a+1)/e,h=r(l,0),u=r(c,0),d=r(Math.min(1,c+.045),o),f=r(l+.07,o);i.push(...h,...u,...d,...d,...f,...h,...d,...u,...h,...h,...f,...d)}}}function Zp(i){let t=[],e=[];for(let[n,r]of["#28596d","#398b84","#78b98c"].entries()){Dv(t,n,i);let o=new Rt(r);for(;e.length<t.length;)e.push(o.r,o.g,o.b)}let s=Ll(t);return s.setAttribute("color",new jt(e,3)),Gr(s,Ye.leaf),Hr(s),s}function Jp(i,t,e){let s=Ns(i),n=[Zp(7),Zp(4)],r=new Map;for(let a of t){let l=Math.floor(a.x/16)+","+Math.floor(a.z/16);r.has(l)||r.set(l,[]),r.get(l).push(a)}let o=new ae;for(let a of r.values()){let l=new ts(new Float32Array(a.length*4),4),[c,h]=n.map(u=>{let d=new oe;for(let[g,v]of Object.entries(u.attributes))d.setAttribute(g,v);d.setAttribute("windAnchor",l);let f=new ln(d,e.material,a.length);return f.customDepthMaterial=e.depth,f.castShadow=f.receiveShadow=!0,i.add(f),f});for(let[u,{x:d,y:f,z:g,angle:v}]of a.entries()){c.setMatrixAt(u,o.makeRotationY(v).setPosition(d,f,g));let[,,p,m]=e.anchor(d,f,g);l.setXYZW(u,0,0,p,m)}h.instanceMatrix=c.instanceMatrix,c.computeBoundingSphere(),c.boundingSphere.radius+=.2,h.boundingSphere=c.boundingSphere.clone(),s.add(c,h,c.boundingSphere)}}var Kp={shirt:[0,0,512,256],sleeve:[512,0,256,256],trousers:[768,0,256,256],paint:[0,256,128,256],hair:[128,256,128,256],leather:[256,256,128,256],bronze:[384,256,128,256],stone:[512,256,512,256]};var wn=(i,t)=>({surface:i,tint:t});function Fv(){let i=new Oe({vertexColors:!0,roughness:.72}),t=new Bi;return Promise.all(["albedo.webp","normal.webp","orm.webp"].map(e=>t.loadAsync(_a("/assets/vramvroro/"+e)))).then(([e,s,n])=>{e.colorSpace=de,i.map=e,i.normalMap=s,i.aoMap=i.roughnessMap=i.metalnessMap=n,i.roughness=i.metalness=1,i.needsUpdate=!0}).catch(e=>console.warn("Tekstur Vramvroro gagal dimuat",e)),i}function Nv(){let i=[];function t(s,n,r,o,a,l=1,c=1,h=1){let{surface:u,tint:d}=typeof n=="string"?wn("paint",n):n,f=s.clone(),g=f.attributes.uv,[v,p,m,T]=Kp[u],S=new Rt(d).multiplyScalar(1.12).toArray(),y=new Float32Array(g.count*3),x=new Qt(new Uint16Array(g.count*2),2,!0);for(let w=0;w<g.count;w++){let E=ce.clamp(g.getX(w),0,1),b=ce.clamp(g.getY(w),0,1);if(s.type==="BoxGeometry"){let M=s.attributes.normal,C=M.getX(w)?h:l,R=M.getY(w)?h:c,A=C/R/(m/T);E=.5+(E-.5)*Math.min(1,A),b=.5+(b-.5)*Math.min(1,1/A)}x.setXY(w,(v+8+.5+E*(m-16-1))/1024,1-(p+8+.5+(1-b)*(T-16-1))/512),y.set(S,3*w)}f.setAttribute("uv",x),f.setAttribute("color",new Qt(y,3));let _=new _e;return _.position.set(r,o,a),_.scale.set(l,c,h),i.push({geometry:f,transform:_}),_}function e(){let s=Vr(i.map(({geometry:r,transform:o})=>(o.updateMatrix(),r.applyMatrix4(o.matrix))));Hr(s,1);let n=new Vt(s,Fv());return n.name="Vramvroro",n.castShadow=n.receiveShadow=!0,n}return{part:t,build:e}}function Bv(i,t,e){let s=.011588785046728972,n=([S,y,x])=>new k(i+(S-156)*s,2.44+(565-y)*s,t+x*s),r=wn("sleeve","#98c1f1"),o=wn("sleeve","#b6d4f6"),a=wn("sleeve","#749cca"),l=wn("trousers","#263959"),c="#bd7b57",h=wn("hair","#292a33"),u=wn("leather","#24232a"),d="#86452e",f=new xn(1,18,12),g=new k(0,1,0),v=(S,y,x,_,w,E,b)=>e(f,S,...n([y,x,_]),w*s,E*s,b*s);function p(S,y,x,_,w=_){let E=n(y),b=n(x),M=E.clone().lerp(b,.5),C=new qe(w*s,_*s,E.distanceTo(b),18);e(C,S,...M).quaternion.setFromUnitVectors(g,b.sub(E).normalize())}function m(S,y){let x=[],_=[],w=[],b=y[0][1],M=y.at(-1)[1]-b;for(let[A,[I,P,L,N,O]]of y.entries())for(let G=0;G<=32;G++){let J=(G/32-.5)*Math.PI*2;if(w.push(G/32,1-(P-b)/M),x.push((I-156+Math.sin(J)*N)*s,(565-P)*s,(L+Math.cos(J)*O)*s),!A||!G)continue;let ct=A*33+G,ut=ct-32-1;_.push(ut-1,ct-1,ct,ut-1,ct,ut)}let C=new oe;C.setAttribute("position",new jt(x,3)),C.setAttribute("uv",new jt(w,2)),C.setIndex(_),C.computeVertexNormals();let R=C.attributes.normal;for(let A=0;A<R.count;A+=33){let I=new k().fromBufferAttribute(R,A);I.add(new k().fromBufferAttribute(R,A+32)).normalize(),R.setXYZ(A,...I),R.setXYZ(A+32,...I)}e(C,S,i,2.44,t)}for(let S of[-1,1]){let y=155+S*34,x=162+S*48,_=166+S*62,w=S*12;m(l,[[y,306,0,34,36],[y,338,0,36,37],[y,355,0,35,35],[x-S*4,402,5,29,30],[x,423,6,30,30],[x,430,5,27,28],[x+S*3,437,3,30,29],[_,516,w,24,24],[_,527,w,26,26],[_,536,w,24,25],[_,543,w,26,24],[_,544,w,0,0]]),v(u,_,548,w+11,24,16,42).rotation.y=S*.19,v(wn("leather","#131922"),_,559,w+12,25,6,43).rotation.y=S*.19}m(wn("shirt",r.tint),[[150,106,-2,22,22],[148,116,-3,51,34],[147,125,-2,65,39],[146,147,0,71,48],[146,188,1,72,54],[147,212,1,74,57],[147,219,1,72,56],[147,228,1,75,59],[148,267,0,75,57],[149,296,0,77,56],[149,329,0,80,56],[149,337,0,78,55],[149,339,0,0,0]]),p(c,[157,94,1],[157,130,5],23,21);for(let[S,y,x]of[[163,150,48],[168,178,53],[176,233,56],[181,262,52],[185,291,50],[190,320,48]])v(wn("bronze","#435470"),S,y,x,2.4,2.4,2.2);for(let S of[-1,1])p(o,[156+S*17,104,19],[162+S*29,136,40],10,1),p(a,[156+S*17,110,24],[161,142,45],4.3,2.1);m(c,[[155,32,3,7,8],[155,42,3,25,26],[155,54,4,30,30],[155,67,4,30,31],[156,73,4,30,30],[156,80,5,31,31],[157,89,6,31,30],[158,99,8,28,28],[159,107,10,23,24],[160,114,13,15,19],[160,117,13,0,0]]),m(h,[[154,29,0,0,0],[154,31,0,15,19],[155,36,-2,24,29],[155,44,-3,31,33],[155,54,-5,33,31],[155,68,-9,32,22],[155,84,-13,26,18],[155,96,-12,15,13],[155,99,-12,0,0]]),v(h,151,41,21,22,6,12).rotation.z=.13;for(let S of[-1,1]){let y=160+S*12;v(c,156+S*30,78,1,5.6,10.5,6.5),v(h,155+S*29,61,7,3.7,13,8).rotation.z=S*.15,v("#402e28",y,65,33-S*1.7,9.1,1.85,2.7).rotation.z=-S*.1,v("#492a23",y,72,33-S*1.6,7.4,2.55,2.7),v("#eee2cd",y,72.6,34-S*1.6,6.6,1.96,2.5),v("#241a19",y+.6,72.3,36-S*1.6,2.54,2.35,1.7),v(c,161+S*4.5,85,36,4.1,3.1,4.2)}v(c,161,79,35,4.7,9,6),v(c,161,84,39,5.1,4,4),v(d,161,96,35,11.4,2.8,2.6),v("#432321",161,95.7,36,10,1.65,2.3),v("#b26450",161,98.4,35,8,1.65,2.6);for(let[S,y,x,_]of[[[105,147,8],[108,202,38],[155,201,68],[180,199,75]],[[193,148,-9],[237,196,8],[249,178,22],[259,160,32]]]){v(r,...S,27,29,29),p(r,S,y,27,24),v(r,...y,24,24,24),p(r,y,x,24,20),p(a,x,_,20,18);let w=_.map((E,b)=>E*.88+x[b]*.12);p(r,x,w,19,18.7)}p(u,[256,166,29],[260,158,33],14),v(u,263,163,44,7,7,4),v(wn("bronze","#96afc1"),263,163,47,5,5,2);function T(S,y,x){p(c,S,y,x,x*.81),v(c,...y,x*.82,x*.82,x*.82)}v(c,194,198,76,19,14,8).rotation.z=.09,v(c,269,148,36,10,18,8).rotation.z=-.54;for(let S=0;S<4;S++){let y=189+S*5.45,x=264+S*4.6;T([201,y,77],[[231,235,233,226][S],y-3,77],3.25),T([x,141+S,37],[x+15,[117,115,117,121][S],38],3.1)}T([187,192,76],[203,171,75],4.7),T([264,149,37],[266,129,42],4.5)}function Qp(i,t,e,s){let{part:n,build:r}=Nv(),o=new Qe,a=wn("stone","#948b75"),l=wn("stone","#c4b99e"),c=wn("bronze","#96a079");for(let[d,f,g,v]of[[5,.13,.26,a],[4.55,.37,.22,l],[4.05,.58,.2,a],[3.5,1.39,1.45,a],[3.86,2.15,.18,l],[4.08,2.34,.2,c]])n(o,v,t,f,e,d,g,d);for(let d of[-1,1])for(let f of[-1,1])n(o,l,t+d*1.64,1.39,e+f*1.64,.34,1.5,.34);s(i,"Vramvroro",t,1.41,e+1.77,2.62,.79,"#384638","#ffda85"),Bv(t,e,n);let h=new Kt;h.add(r()),i.add(h);let u=new Vt(new Qe(4.12,.09,4.12),new Se({color:"#ffce55"}));return u.position.set(t,2.29,e),u.visible=!1,h.add(u),u}var Ov=new Qe,kv=new Lo(1),t0=new di(1,1),zv=new qe(1,1,1,10),Ze="#f0c7b7",vi="#b68e9d",Xn="#42445f",os="#2e2d46",bi="#87424d",da="#c97662",Wr="#e6af4a",pa="#a93754",Fl="#367786",en=[-1,1];function e0(i,t,e,{shape:s,stick:n,sign:r,rand:o}){let a=[],l=(_,w,...E)=>s(i,_,w,...E),c=(..._)=>l(Ov,..._),h=(..._)=>l(kv,..._),u=(_,w,E,b,M,C)=>l(zv,_,w,E,b,M,C,M),d=new ws([[0,-.5],[.43,-.5],[.5,-.46],[.5,.46],[.43,.5],[0,.5]].map(([_,w])=>new St(_,w)),12),f=(_,w,E,b)=>n(i,_,w,E,b,b>.1?d:void 0),g=(_,w,E,b,M,C)=>r(i,_,w,E,b,M,C,"#214c48","#ffe5a4"),v=(_,w,E,b)=>{for(let M=0;M<5;M++)h(["#316b72","#4b9384","#74b9a2"][M%3],_+Math.sin(M*2.4)*b*.5,w+b*(.32+o()*.4),E+Math.cos(M*2.4)*b*.5,b*.55,b*.68,b*.5)},p=(..._)=>{let w=c(..._);w.userData.receivesOnly=!0,w.userData.batchKey="paving"};p("#897763",0,-.92,0,77,1.72,77);for(let _ of[-26,12]){for(let w=0;w<8;w++)c(Ze,_,0,3+3*w,6.6,.018,.095);c(Ze,_-3.3,0,13.5,.1,.02,21)}for(let _=0;_<14;_++)c("#e4c580",-31,0,-27+4*_,.16,.018,2.2);for(let _=0;_<110;_++){let w=o()*68-34,E=o()*34+1,b=o()*Math.PI*2;for(let M=0;M<5;M++){let C=b+o()*1.8-.9,R=Math.cos(C),A=Math.sin(C);c("#71647b",w+R/2,-.004,E+A/2,1.08,.018,.03+.065*o()).rotation.y=-C,w+=R,E+=A}}for(let _ of en)for(let w=-36;w<=36;w+=4)for(let E of[!0,!1]){let b=E&&_===1&&Math.abs(w)<6,M=E?w:_*38.2,C=E?_*38.2:w,R=o()<.16?.7+o():2.45+o()*.35,A=(I,P,L,N,O,G)=>c(I,E?M+P:M,L,E?C:C+P,E?N:G,O,E?G:N);if(A("#82718b",-2,1.47,.44,2.94,.55),b){for(let I=0;I<10;I++)A(Xn,I*.4-1.8,1.4,.084,2.8,.1);for(let I of[.4,2.35])A(Xn,0,I,4,.14,.1)}else A(vi,0,R/2,4,R,.36),A(Ze,0,R,4,.15,.43),o()<.42&&v(M*.98,0,C*.98,.75)}for(let[_,w,E,b,M]of e.sites){if(_==="ruin"||_==="wreck"||_==="planter")for(let C=0;C<42;C++){let R=w+(o()-.5)*(b+3.8),A=E+(o()-.5)*(M+3.6),I=.07+o()*.24;h([vi,"#685c50","#c0b294","#644736"][C%4],R,.018,A,I,I*.47,I*.74).rotation.y=o()*3}if(_==="palm"||_==="ruin"||_==="sandbags")for(let C=0;C<10;C++){let R=w+(o()-.5)*4.2,A=E+(o()-.5)*3.6;h(C%2?"#468878":"#84b877",R,.053,A,.095,o()*.38,.15).rotation.z=o()-.5}if(_==="desk"||_==="bench"||_==="shelf")for(let C=0;C<5;C++){let R=w+(o()-.5)*(b+2.6),A=E+(o()-.5)*(M+2);c(C%2?"#eee0c4":"#baa581",R,.035+C*.002,A,.39,.009,.51).rotation.y=o()*3}}for(let _ of en)for(let w=-2;w<=2;w++){let{x:E,z:b}=e.monument;c(w%2?Ze:pa,E+_*2.56,.115,b+w,.24,.23,.96),c(w%2?Ze:pa,E+w,.115,b+_*2.56,.96,.23,.24),Math.abs(w)===2&&v(E+_*2.13,.27,b+w,.41)}p("#dbc3c1",-6,-.07,-17,40.5,.17,22.5);for(let _=-26;_<=14;_+=2)p("#a793a2",_,.017,-17,.025,.005,22);for(let _=-28;_<=-6;_+=2)p("#a793a2",-6,.018,_,40,.005,.024);for(let _=0;_<16;_++){let w=-5.8+_*.43;c(_%2?Ze:"#d5b2b2",-6,0,w,8.6,.054,.41),c("#b66a7b",-6,.03,w,3.45,.024,.43)}for(let _ of en){p(Wr,-6+_*1.73,.037,-17,.085,.018,22);for(let w of[-6,-28]){let E=-6+_*3;c(Ze,E,2.5,w,.53,5,.86),f(vi,[E,4.9,w],[-6+_*.3,6.55,w+(w===-6?1.4:-1.4)],.28)}for(let w of[-25,-18,-9]){for(let E of[2.4,7.5]){let b=-6+_*E;f(Xn,[b,4.75,w],[b,w===-18?10.6:9.12,w],.032)}c("#675943",-6+_*5,4.75,w,7.5,.15,.19),c("#ffe2a2",-6+_*5,4.63,w,4.8,.1,.26)}}p("#a6314c",-6,.025,-17,3.4,.017,22);for(let[_,w,E]of e.lamps)u(Xn,_,w+.32,E,.054,.64);for(let _ of en)for(let w of[4.2,8.5]){let E=-6+_*w;c("#a93024",E-.31,2.98,-27.65,.63,3.51,.15),c("#f6e5c9",E+.31,2.98,-27.65,.63,3.51,.15),c(Wr,E,4.76,-27.65,1.48,.1,.23)}g("DPR RI",-6,4.56,-5.46,4,.86),g("PARIPURNA",-6,4.56,-27.46,4.65,.86),g("ARSIP",9,3.54,-27.7,3,.75),g("RUANG RAPAT",-21,3.54,-27.7,4,.75),g("POS JAGA",-6,4.54,34.03,3.1,.58),jp({mesh:l,rod:f,rand:o});let m=Qp(i,e.monument.x,e.monument.z,r);function T(_,w,E,b,M){let C=b>M,R=Math.max(b,M),A=(P,L,N,O,G,J)=>c(P,C?w+L:w,N,C?E:E+L,C?O:J,G,C?J:O);if(_==="partition"){A("#d89b93",0,2.2,R,4.4,.4);for(let P of[.15,1.28,4.21])A(bi,0,P,R,.17,.47);return}A(Ze,0,.49,R,.98,.48),A(vi,0,4.55,R,.9,.64),A(Ze,0,4.94,R,.18,.76);let I=Math.round(R/1.6);for(let P=0;P<I;P++){let L=-R/2+P*R/I;A(Xn,L,2.5,.13,3.2,.43),A(P%3?"#32607a":"#42778b",L+R/I/2,2.52,R/I,3.16,.14),A("#64a3ac",L+R/I/2,3.53,R/I,.99,.16)}for(let P=0;P<I;P++)if(!(o()>.24))for(let L of en){let N=-R/2+(P+.5)*R/I,O=A(L===1?"#79614b":"#957250",N,2.13+L*.31,1.9,.19,.26);C?O.rotation.z=L*.49:O.rotation.x=L*.49}for(let P of[1,3,4])A(Xn,0,P,R,.1,.36)}function S(_,w,E=0){let b=Math.sin(E),M=Math.cos(E);u(Xn,_,.27,w,.095,.54),u(Xn,_,.075,w,.31,.09),c(pa,_,.54,w,.78,.17,.74),c(pa,_+b*.32,.91,w+M*.32,.78,.78,.17).rotation.y=E,c(Wr,_+b*.32,1.3,w+M*.32,.74,.04,.16).rotation.y=E}function y(_,w,E,b,M){let C=_==="conference",R=_==="coffee",A=C?2.5:b,I=C||R?M:.93,P=R?.54:.86,L=C||R?E:E-.34;c(da,w,P,L,A,.14,I);for(let O of en)c(bi,w+O*(A/2-.22),P/2,L,.2,P,I*.92);if(!R&&!C&&(c(bi,w,.48,L-.27,b-.16,.74,.2),c(Wr,w,.78,L-.41,b,.055,.1)),R){c(Fl,w-.5,.68,E,.55,.13,.72).rotation.y=.23,u(Ze,w+.5,.74,E,.15,.26);return}let N=C||_==="bench"?4:b>3?2:1;for(let O=0;O<N;O++){let G=C?w:w+b*((O+.5)/N-.5),J=C?E+(O-1.5)*1.5:L;if(C)for(let ct of en)S(w+ct*1.77,J,ct*Math.PI/2);else S(G,E+.49);c("#f5dfb5",G-.16,.956,J+.04,.46,.04,.52).rotation.y=o()*.6,_==="desk"?(c(os,G+.3,1.28,J-.08,.8,.53,.1),c("#739791",G+.3,1.28,J-.02,.72,.44,.03),u(os,G+.3,1,J-.08,.065,.23)):(f(os,[G+.35,.94,J],[G+.35,1.29,J+.12],.025),h(os,G+.35,1.29,J+.12,.07,.07,.12))}}function x(_,w,E,b,M,C){switch(_){case"monument":break;case"facade":case"partition":T(_,w,E,b,M);break;case"wingRoof":case"boothRoof":case"portico":{let R=e.heights[_],A=e.bottoms[_];if(c(Ze,w,(R+A)/2,E,b,R-A,M),c(vi,w,R,E,b-.55,.14,M-.55),_==="wingRoof"){for(let I of en)c(Ze,w+I*5.3,5.24,E,.26,.51,23),c(Ze,w,5.24,E+I*11.34,11,.51,.27);for(let I=0;I<14;I++)v(w+Math.sign(w)*(2.7+o()*1.8),5,E-10+o()*20,.8);for(let I=0;I<34;I++)h("#736957",w+o()*9-4.5,5.12,E+o()*21-10.5,.47,.24,.36)}break}case"rail":c(vi,w,.26,E,b,.52,M),c(Ze,w,1,E,b,.15,M);for(let R=-2;R<=2;R++)u(Xn,w,.7,E+R,.072,.6);break;case"planter":c(vi,w,.34,E,b,.68,M),c(Ze,w,.65,E,b+.14,.14,M+.14);for(let R=-2;R<=2;R++){let A=w+R*.8;v(A,.67,E,.55);for(let I=0;I<14;I++){let P=I*2.4,L=Math.cos(P),N=Math.sin(P),O=1.17+.14*Math.cos(I*3.7);l(t0,I%2?"#80c1b6":"#589b97",A+L*.38,O,E+N*.36,.09,.105,.34).rotation.set(-.36,Math.PI/2-P,0,"YXZ"),I%2&&h(I%3?"#ed517c":"#ffc3bc",A+L*.54,O+.11,E+N*.52,.105,.12,.105)}}break;case"pot":u(bi,w,.43,E,.43,.86),u(da,w,.79,E,.49,.15),v(w,.8,E,.75);break;case"coffee":case"desk":case"bench":case"conference":y(_,w,E,b,M);break;case"lectern":c(bi,w,.66,E,.84,1.32,.67),c(da,w,1.31,E,b,.17,M).rotation.x=.21,h(Wr,w,.92,E+.33,.24,.24,.045);break;case"sofa":c(bi,w,.27,E,b,.42,M),c(Fl,w,.73,E+.49,b,.87,.4);for(let R of en)c(Fl,w+R*1.95,.58,E,.36,.72,M);for(let R=-1;R<=1;R++)c("#55877b",w+R*1.19,.53,E-.14,1.15,.3,1.1);break;case"shelf":c(bi,w+C*.43,1.34,E,.14,2.68,M);for(let R of en)c(bi,w,1.34,E+R*(M/2-.06),b,2.68,.12);for(let R=0;R<=4;R++){let A=.1+R*.64;if(c(da,w,A,E,b,.1,M),R!==4)for(let I=0;I<M*3-1;I++){if(o()<.22)continue;let P=E-M/2+.34+I*.33;c([pa,Fl,"#c19b57",Xn][I%4],w,A+.3,P,.75,.5,.29),c(Ze,w-C*.38,A+.35,P,.025,.17,.19)}}break;case"palm":{let R=4.3+Math.sin(C*77)*.68;l(new qe(.31,.48,R,9),te("bark","#755238"),w,R/2,E);for(let A=0;A<8;A++)u(te("bark","#946842"),w,.35+R*A/8,E,.48-A*.02,.14);for(let A of en)h("#a44b22",w+A*.35,R-.21,E,.33,.39,.36);a.push({x:w,y:R,z:E,angle:C*.72}),v(w,0,E,.66);break}case"flagpole":u(vi,w,.26,E,.31,.52),u(Ze,w,4.5,E,.085,9),h(Wr,w,9,E,.15,.15,.15);for(let R=0;R<12;R++)for(let A of[0,1])c(A?"#ffefd5":"#c5352d",w+.126+R*.24,8.32-.91*A-R*.02,E+.18*Math.sin(R*.62),.26,.93,.11).rotation.y=-.43*Math.cos(R*.62);break;case"container":{let R=C?"#c25562":"#36778b";c(R,w,1.5,E,b,3,M);for(let A of en){for(let I=-8;I<=8;I++)c(R,w+I*.4,1.5,E+A*1.51,.19,2.84,.14);for(let I of[.12,2.9])c(Xn,w,I,E+A*1.51,b,.15,.12);for(let I of[-1,-.25,.25,1])u(vi,w+A*3.54,1.48,E+I,.066,2.82)}g(C?"BARIKADE":"LOGISTIK",w,1.64,E+1.6,3.4,.81);break}case"wreck":{let R=w>0?"#467474":"#a25056";c(os,w,.57,E,5.5,.46,2.1),c(R,w,1.05,E,5.6,.71,2.25),c(Xn,w+.45,1.73,E,3.84,.85,2.09);for(let A of en){for(let I=0;I<10;I++){let P=.12+o()*.28;h("#5c4030",w+o()*4.6-2.3,.85+o()*.49,E+A*1.13,P,P*.54,.025)}f(os,[w-1.42,2.16,E+A*1.07],[w-.2,1.49,E+A*1.07],.04)}c(R,w+.45,2.18,E,4,.18,2.28).rotation.z=.03;for(let A of en){let I=E+A*1.08;for(let P of[-1.46,-.16,1.09,2.33])c(R,w+P,1.74,I,.13,.91,.1);for(let P of[-1.8,1.8])u(os,w+P,.5,I,.52,.36).rotation.x=Math.PI/2,u("#796650",w+P,.5,I+A*.18,.3,.08).rotation.x=Math.PI/2;c("#dfba71",w-2.83,1.1,E+A*.79,.12,.24,.41)}c(os,w-2.84,1,E,.15,.42,.98);break}case"sandbags":for(let R=0;R<4;R++)for(let A=0;A<5;A++)l(t0,R%2?"#b19865":"#a18858",w+A-2+(R%2-.5)*.32,.19+R*.28,E,.61,.21,.52);break;case"ruin":for(let R=0;R<19;R++){let A=o()*.49+.32;h(R%2?"#8a7987":vi,w+o()*3.6-1.8,.28+o()*.43,E+o()*1.6-.8,A,A,A).rotation.z=o()}c(Ze,w,1.08,E,3.6,.39,.92).rotation.set(.28,.34,.33);for(let R of en)f("#7a492f",[w,1,E],[w+R*1.9,1.87,E-.46],.047);break;case"crate":c(da,w,.75,E,1.44,1.48,1.44);for(let R of en){for(let A of[.15,1.35])c(bi,w,A,E,1.55,.2,1.55);c(bi,w,.75,E+R*.73,1.77,.16,.09).rotation.z=.73}break;case"tent":c("#556472",w,.61,E,4.8,1.22,3.84);for(let R of en)c("#798397",w+R*1.26,1.9,E,3.16,.19,4).rotation.z=-R*.6;for(let R=0;R<12;R++)c("#666d83",w,1.25+R*.13,E,4.71-R*.39,.14,3.83);c("#373726",w,.84,E+1.93,1.3,1.68,.05);break;default:return!1}return!0}return{draw:x,beacon:m,addCrowns:_=>Jp(t,a,_)}}var Nl=8.6;function n0(i,t,e,s){let n=document.createElement("canvas");n.width=n.height=e;let r=n.getContext("2d");r.translate(n.width/2,n.height/2),r.scale(n.width/i,n.height/i);function o(h,u,d,f,g){r.save(),r.translate(h,u),r.scale(d,f);let v=r.createRadialGradient(0,0,.12,0,0,1);v.addColorStop(0,g),v.addColorStop(1,g.slice(0,7)+"00"),r.fillStyle=v,r.fillRect(-1,-1,2,2),r.restore()}s(r,o,i);let a=new hn(n);a.colorSpace=de,a.anisotropy=4,a.repeat.setScalar(t/i),a.offset.setScalar((1-a.repeat.x)/2);let l=Fn("#ffffff",{scale:1.8,boil:0,shine:.08,wax:.35});l.map=a;let c=new Vt(new He(t,t).rotateX(-Math.PI/2),l);return c.position.y=-.01,c.receiveShadow=!0,c}function Vv(i,t,e,s,n,r){let o=s.id==="kebun";i.fillStyle=o?"#65b589":"#70b778",i.fillRect(-e/2,-e/2,e,e);let a=o?80:64;for(let h=0;h<850;h++)t(r()*a-a/2,r()*a-a/2,1+r()*4,1+r()*3,h%2?"#addd796e":"#16666555");let l=o?["#cd9381","#dba386","#da9c84","#dea987","#d5a08a","#e4b790"]:["#ad7468","#996762","#af7469","#b78075","#ab776e","#c58e79"];for(let[h,u,d,f]of n){i.save(),i.translate(h,u),f>d&&i.rotate(Math.PI/2);let g=Math.max(d,f),v=Math.min(d,f);i.translate(-g/2,-v/2),i.fillStyle=o?"#9c776e":"#644c5a",i.fillRect(0,0,g,v);let p=Math.round(v/.31),m=v/p;for(let T=0;T<p;T++)for(let S=T%2?-.31:0;S<g;S+=.62){let y=Math.max(0,S),x=Math.min(g,S+.62)-y;if(x<.05)continue;let _=T*m;i.fillStyle=o?"#efc6a2":"#c99985",i.fillRect(y+.012,_+.01,x-.024,m-.023),i.fillStyle=l[Math.floor(r()*l.length)],i.fillRect(y+.025,_+.026,x-.04,m-.045)}i.restore();for(let T=0;T<g*3;T++){let S=(r()-.5)*g,y=(T%2?1:-1)*(v/2+r()*.21);t(h+(d>f?S:y),u+(d>f?y:S),.27+r()*.52,.24+r()*.5,"#346b54a0")}}i.beginPath(),i.arc(0,0,Nl,0,Math.PI*2);let c=i.createRadialGradient(0,0,4,0,0,Nl);c.addColorStop(0,"#e8b99a"),c.addColorStop(.86,"#dca88b"),c.addColorStop(1,"#bd8c76"),i.fillStyle=c,i.fill();for(let h=0;h<370;h++){let u=r()*2*Math.PI,d=Math.sqrt(r())*Nl;t(Math.sin(u)*d,Math.cos(u)*d,.2+r(),.12+r()*.6,h%3?"#ffe5bc30":"#ad66571f")}for(let[h,u,d,f,g]of s.sites)h!=="arch"&&t(u,d,f*.8+.65,g*.8+.65,"#382148bf")}function Hv(i){let t=[],e=[],s=[];for(let r=0;r<12;r++){let o=r*2.4,a=Math.sin(o),l=Math.cos(o),c=i()*.17,h=.15+i()*.22,u=.013+i()*.016,d=.04+c*.75,f=a*c,g=l*c;t.push(f-l*u,0,g+a*u,f+l*u,0,g-a*u,f+a*d,h,g+l*d),e.push(.18,.34,.38,.22,.42,.36,1,1,.72);for(let v=0;v<3;v++)s.push(a*.6,.8,l*.6)}let n=new oe;return n.setAttribute("position",new jt(t,3)),n.setAttribute("color",new jt(e,3)),n.setAttribute("normal",new jt(s,3)),n}function i0(i,t,e){let s=t.limit,n=t.paths??[[0,0,4,s*2+11],[0,0,s*2+11,3.5],[-8,-6,11,2.2],[7,8,12,2.3],[21,16,2.8,24],[-20,-17,2.8,26],[3,-21,37,2.6],[-5,21,35,2.6]],r=t.id==="kebun";i.add(n0(r?84:72,240,2048,(c,h,u)=>Vv(c,h,u,t,n,e)));let o=[...n,...t.walkways.map(({x:c,z:h,w:u,d})=>[c,h,u,d])],a=r0(i,t,e,o,r?["#88d881","#5ac49b","#bbde73","#78cdae"]:["#98dc6d","#6bcb73","#9fda68","#65c696"]),l=t.limit*2;for(let c=0;c<(r?3500:2600);c++)a.patch((e()-.5)*l,(e()-.5)*l);for(let[c,h,u,d]of n)for(let f of[-1,1]){let g=Math.max(u,d);for(let v=-g/2;v<g/2;v+=.27){let p=f*(Math.min(u,d)/2+e()*.44);a.patch(c+(u>d?v:p),h+(u>d?p:v))}}a.build()}function s0(i,t,e){let s=t.limit*2,n=[[28,-15,20,3.5],[28,-15,2.4,46]],r=n0(s,s,1024,(l,c)=>{l.fillStyle="#a694a0",l.fillRect(-t.limit,-t.limit,s,s),l.fillStyle="#538878",l.fillRect(18,-38,20,46),l.fillRect(-26.5,-37.5,43,9),l.fillRect(-38,-38,4.65,60),l.fillStyle="#d59685";for(let[h,u,d,f]of n)l.fillRect(h-d/2,u-f/2,d,f);for(let h=0;h<660;h++)c((e()-.5)*s,(e()-.5)*s,1+e()*4,1+e()*3,h%2?"#eed2bc4b":"#56557756");for(let[h,u,d,f,g]of t.sites)h in t.bottoms||c(u,d,f*.8+.55,g*.8+.55,"#36304b9a")});r.position.y=-.02,i.add(r);let o=[...n,[-6,-17,41,23],[-6,-2,9,7],[-6,31,7,6],[0,12,3,24]],a=r0(i,t,e,o,["#62b296","#8ec7af","#90b974","#75b7b8"],-.026);for(let[l,c,h,u,d]of t.sites)if(["palm","planter","wreck","ruin","sandbags","container"].includes(l))for(let f of[-1,1])for(let g=0;g<u;g+=.45)a.patch(c+g-u/2,h+f*(d/2+.25));for(let l=0;l<900;l++)a.patch(18+e()*20,-38+e()*46);for(let l=0;l<280;l++)a.patch(-26+e()*42,-37+e()*8);a.build()}function r0(i,t,e,s,n,r=-.015){let o=Hv(e),a=o.clone();a.setDrawRange(0,9);let l=new $o({vertexColors:!0,side:Le});l.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)};let c=n.map(g=>new Rt(g)),h=new Map,u=new _e;function d(g,v){let p=c[Math.floor(e()*c.length)];for(let m=0;m<9;m++){let T=g+e()-.5,S=v+e()-.5;if(T*T+S*S<Nl**2||t.blocked(T,S,0)||s.some(([x,_,w,E])=>Math.abs(T-x)<w/2-.04&&Math.abs(S-_)<E/2-.04))continue;let y=Math.floor(T/16)+","+Math.floor(S/16);h.has(y)||h.set(y,[]),u.position.set(T,r,S),u.rotation.y=e()*Math.PI*2,u.scale.set(1.2,.5+e()*.68,1.2),u.updateMatrix(),h.get(y).push({matrix:u.matrix.clone(),color:p})}}function f(){for(let g of h.values()){let v=new ln(o,l,g.length);g.forEach(({matrix:m,color:T},S)=>{v.setMatrixAt(S,m),v.setColorAt(S,T)});let p=new ln(a,l,g.length);p.instanceMatrix=v.instanceMatrix,p.instanceColor=v.instanceColor,v.receiveShadow=p.receiveShadow=!0,v.computeBoundingSphere(),i.add(v,p),Ns(i).add(v,p,v.boundingSphere)}}return{patch:d,build:f}}var Gv=new Rt("#fff0e1"),Wv=new Rt("#ff9b76"),$v={kampung:{horizon:"#ffd1dc",dusk:"#e091b5",bounce:"#eea2b6",near:4,far:54},kebun:{horizon:"#ffdccc",dusk:"#f293a8",bounce:"#dfbfa9",near:5,far:63},dpr:{horizon:"#edc8ec",dusk:"#c688ac",bounce:"#edafbc",near:10,far:70}};function o0(i,t,e){let s=$v[t],n=new Rt(s.horizon),r=new Rt(s.dusk),o=new Uint8Array(16384);for(let u=0;u<o.length;u++)o[u]=e()*256;let a=new Fi(o,128,128,Ur);a.wrapS=a.wrapT=Qi,a.minFilter=a.magFilter=Ke,a.needsUpdate=!0;let l={noiseMap:{value:a},horizon:{value:new Rt},sunDir:{value:new k},dusk:{value:0}},c=new cn({uniforms:l,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec3 ray;
      void main() {
        vec2 slope = position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
        ray = vec3(slope, -1.0) * mat3(viewMatrix);
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 horizon, sunDir;
      uniform sampler2D noiseMap;
      uniform float dusk;

      float noiseAt(vec2 p) {
        return texture2D(noiseMap, (floor(p) + smoothstep(0.0, 1.0, fract(p)) + 0.5) / 128.0).r;
      }
      void main() {
        vec3 dir = normalize(ray);
        float h = max(dir.y, 0.0);
        vec3 lilac = mix(vec3(0.72, 0.29, 0.98), vec3(0.24, 0.105, 0.48), dusk);
        vec3 blue = mix(vec3(0.22, 0.36, 0.92), vec3(0.045, 0.035, 0.21), dusk);
        vec3 sky = mix(horizon, lilac, smoothstep(0.0, 0.34, h));
        sky = mix(sky, blue, smoothstep(0.24, 0.82, h));

        vec2 p = dir.xz * 2.7 / (h + 0.31);
        float cloud = noiseAt(p) * 0.55 + noiseAt(p * 2.2) * 0.26
                    + noiseAt(p * 5.1) * 0.13 + noiseAt(p * 12.0) * 0.06;
        vec3 light = mix(vec3(1.0, 0.96, 1.0), vec3(1.0, 0.46, 0.42), dusk);
        sky = mix(sky, light, smoothstep(0.44, 0.77, cloud) * 0.78);
        float sun = max(dot(dir, sunDir), 0.0);
        sky += vec3(1.0, 0.72, 0.44) * (0.52 * pow(sun, 12.0) + 1.4 * pow(sun, 200.0));

        // Hazy ridges beyond the arena. Fade to the exact ground fog at the horizon.
        float ridge = 0.03 + 0.13 * noiseAt(dir.xz * 6.0) + 0.03 * noiseAt(dir.xz * 25.0);
        sky = mix(horizon * vec3(0.72, 0.66, 0.86), sky, smoothstep(ridge - 0.008, ridge + 0.006, h));
        gl_FragColor = vec4(mix(horizon, sky, smoothstep(0.0, 0.12, h)), 1.0);
        #include <colorspace_fragment>
      }`}),h=new Vt(new He(2,2),c);return h.frustumCulled=!1,h.renderOrder=100,i.add(h),{mesh:h,bounce:s.bounce,update(u,d,f,g){f.fog.near=g?36:s.near,f.fog.far=g?89:s.far;let v=ce.smoothstep(u,.28,1);d.color.copy(Gv).lerp(Wv,v),f.background.copy(n).lerp(r,v),l.horizon.value.copy(f.background),l.sunDir.value.copy(d.position).normalize(),l.dusk.value=v}}}var Xv=new di(1,0),qv=new di(1,1),Yv=new qe(1,1,1,9),Zv=new Qe(1,1,1),ni="#925956",Gi="#634149",$r="#db926d",Bs="#f8c967",Nu=["#499680","#65b587","#9bcf83","#347b78"];function a0(i,t,e,{box:s,shape:n,cylinder:r,stick:o,sign:a,plant:l,trees:c,rand:h}){let u=(b,M,C,R,A,I,P)=>n(i,qv,b,M,C,R,A,I,P),d=(b,M,C,R,A,I,P)=>n(i,Zv,b,M,C,R,A,I,P),f=(b,M,C,R,A,I)=>n(i,Yv,b,M,C,R,A,I,A),g=(b,M,C,R,A,I,P)=>n(i,Xv,b,M,C,R,A,I,P),v=(b,M,C,R,A)=>{s(i,$r,M,C,R,A+.18,.83,.18);let I=a(i,b,M,C,R+.105,A,.7,"#ffe1a0","#583a26");I.material.side=Rn},p=[-1,1];for(let b of p){let M=b*(e.limit+.12);for(let C=-e.limit;C<=e.limit;C+=4)for(let[R,A]of[[C,M],[M,C]])if(f(ni,R,.76,A,.17,1.52),C<e.limit){let I=R===M?0:1,P=1-I;for(let L of[.48,1.14])d($r,R+I*2,L,A+P*2,.14+I*4,.2,.14+P*4)}}function m(b,M,C){r(i,te("bark",ni),b,1.9,M,.27,.56,3.8);for(let A=0;A<5;A++){let I=A*1.257,P=Math.cos(I),L=Math.sin(I);o(i,te("bark",ni),[b,1.8,M],[b+P,3.5,M+L],.16);for(let N=-1;N<=1;N++){let O=b+2.1*P-N*.29*L,G=M+2.1*L+N*.29*P,J=3.12+h()*.38;o(i,te("bark",Gi),[b+1.45*P,4.03,M+1.45*L],[O,J,G],.027),u(C?"#ffb62c":N?"#c93428":"#ef4931",O,J,G,.205,C?.36:.23,.22).rotation.z=P*.5}}let R=n(t,c.crown,C?"#76b67e":"#499b86",b,4.22,M,1.2,1.15,1.2);R.userData.windHinge=-.6,R.rotation.y=h()*Math.PI*2}function T(b,M){for(let C=0;C<7;C++){let R=C*2.4,A=b+Math.cos(R)*1.13,I=M+Math.sin(R)*1.13,P=4.6+h()*2.7;f(te("bark",C%2?"#6aa578":"#488d72"),A,P/2,I,.18,P);for(let L=.6;L<P;L+=1.25)f(te("bark","#adb96d"),A,L,I,.21,.08);for(let L=0;L<5;L++){let N=L*2.4;g(te("leaf",Nu[L%4]),A+.5*Math.sin(N),P-L*.36,I+.5*Math.cos(N),.28,.14,1).rotation.set(-.58,N,0,"YXZ")}}}function S(b,M,C,R,A){let I=A?2.6:1.65;s(i,"#276c65",b,I/2,M,C,I,R);let P=Math.ceil(Math.max(C,R)*1.4);for(let L=0;L<P;L++){let N=(L+.5)/P-.5,O=b+(C>R?N*C:0),G=M+(C>R?0:N*R);u(L%3?"#419883":"#67b989",O,I-.26,G,.84,.4+h()*.24,.84);for(let J of p){let ct=C>R?0:J,ut=C>R?J:0,Pt=.42+h()*(I-.65),rt=O+ct*.78,xt=G+ut*.78;for(let V of p)g(Nu[(L+V+1)%4],rt,Pt,xt,.15,.26,.14).rotation.set(0,ct?Math.PI/2:0,V*.78,"YXZ");if(L%3===0){for(let V=0;V<5;V++){let K=V*Math.PI*2/5;g(L%2?"#ffe3c2":"#ffa2be",rt+ct*.14+ut*.09*Math.sin(K),Pt+.08+.09*Math.cos(K),xt+ut*.14+ct*.09*Math.sin(K),.086,.086,.086)}g(Bs,rt+ct*.19,Pt+.08,xt+ut*.19,.07,.07,.07)}}}}function y(b,M,C){s(i,"#975857",b,.04,M,1.95,.29,8.2);for(let R=0;R<(C?9:5);R++){let A=M-3.4+R*(C?.85:1.7),I=b+(R%2?.18:-.18);if(C){f("#76902c",I,1,A,.08,2);for(let P=0;P<6;P++){let L=P%2?1:-1;g(Nu[P%3],I+L*.32,.52+P*.24,A,.16,.62,.27).rotation.z=-L*.77}u("#ffbf28",I+.2,1.42,A+.12,.15,.39,.15).rotation.z=-.43,g(Bs,I,2.12,A,.12,.36,.12)}else{for(let P=0;P<7;P++){let L=P*Math.PI*2/7,N=Math.sin(L),O=Math.cos(L);g("#588339",I+N*.6,.26,A+O*.6,.42,.14,.36),u(P%2?"#ff8522":"#ec6717",I+N*.3,.62,A+O*.3,.31,.44,.31)}f("#697632",I,1.07,A,.09,.31).rotation.z=.22}}}function x(b,M,C,R,A){let I=M?2.55:2.2;s(i,te("timber",$r),b,M+I/2,C,R,I,A);for(let P=0;P<5;P++)for(let L of p)d(te("timber",ni),b+L*R/2,M+.4+.38*P,C,.05,.06,A);s(i,te("timber",Gi),b,M+.88,C+A/2,1.2,1.77,.13);for(let P of p)s(i,te("timber","#513e2f"),b+P*R*.32,M+1.36,C+A/2,.83,.85,.14),d(te("timber",Bs),b+P*R*.32,M+1.36,C+A/2+.08,.06,.85,.05);for(let P of p){s(i,te("tile","#a04466"),b,M+I+.3,C+P*A*.25,R+.9,.32,A*.69).rotation.x=P*.44;for(let L=-3;L<=3;L++)d(te("tile","#d46a70"),b+L*R/6,M+I+.46,C+P*A*.25,.13,.1,A*.68).rotation.x=P*.44}s(i,te("timber",ni),b,M+I+.3,C,R*.94,.94,A*.65)}function _(b,M,C,R){let A=te("metal","#326278");s(i,te("glass","#72cbd3"),b,1.56,M,C-.1,3.1,R-.1);for(let I of p){let P=b+I*C/2;s(i,te("glass","#c5ecf0"),b+I*C/4,3.58,M,C*.55,.16,R).rotation.z=-I*.37;for(let L=-2;L<=2;L++){let N=M+L*R/4;d(A,P,1.55,N,.16,3.2,.16),o(i,A,[P,3,N],[b,4.23,N],.1),L<2&&(d("#c6ead4",P,2.22,N+.95,.08,.94,.13).rotation.x=.49)}for(let L of[.28,1.45,3.04])d(A,P,L,M,.18,.15,R),d(A,b,L,M+I*R/2,C,.15,.18);for(let L of p)d(A,b+I,1.55,M+L*R/2,.15,3.1,.15)}d(A,b,4.18,M,.2,.16,R+.2),s(i,te("glass","#5397a7"),b,1.35,M+R/2,1.85,2.72,.25),v("RUMAH KACA",b,2.86,M+R/2+.18,3.5)}function w(b,M,C,R){let A=Math.sign(M-e.walkways[0].z);s(i,"#3cb9c0",b,-.02,M-A*.1,C,.11,R+.22);for(let P=0;P<13;P++){let L=b-4.6+P*.77;if(u(P%2?"#897e95":"#c5a8a3",L,.13,M+A*1.76,.52,.26+h()*.29,.43),!(P%3))for(let N=-2;N<=2;N++)g("#4e9e72",L+.12*N,.54,M+A*1.48,.15,.6+h()*.43,.15).rotation.z=-N*.19}for(let P=0;P<8;P++){let L=b-3.7+P*1.03,N=M+h()*2-1;if(f("#7dc376",L,.065,N,.43,.06),P%3===0){for(let O=0;O<5;O++)u("#ff9ec4",L+.12*Math.sin(O*1.26),.17,N+.12*Math.cos(O*1.26),.12,.13,.12);u(Bs,L,.25,N,.1,.1,.1)}}for(let P of p)for(let L=0;L<4;L++)u("#a59b87",b+P*4.73,.16,M-1.55+L,.48,.36,.64);let I=M-A*R/2;for(let P of[-5,-2.5,0,2.5,5])f(ni,b+P,.45,I,.11,.9);d($r,b,.77,I,C,.14,.15)}function E(b,M,C,R,A){switch(b){case"mango":case"rambutan":m(M,C,b==="mango");break;case"banana":l(i,M,C,!0,t,c);for(let I=0;I<8;I++)u("#ffca31",M+.47+Math.sin(I*2.4)*.19,2.57-I*.087,C+.35+Math.cos(I*2.4)*.19,.13,.27,.12).rotation.z=.38;break;case"bamboo":T(M,C);break;case"maze":case"hedge":S(M,C,R,A,b==="maze"),M===-9&&C===-18&&v("LABIRIN SEMAK",M+2,1.9,C+.92,3.9);break;case"corn":case"pumpkin":y(M,C,b==="corn");break;case"barrow":f(Gi,M,.47,C-1,.5,.31).rotation.z=Math.PI/2,s(i,"#b45638",M,.89,C-.27,1.58,.62,1.87);for(let I of p){d(ni,M+I*.59,.74,C+.23,.13,.14,2.72).rotation.x=-.26,f(Gi,M+I*.59,.34,C+.39,.07,.68);for(let P=0;P<4;P++)u(P%2?"#dd4531":Bs,M+I*.34,1.22,C-.91+P*.41,.24,.23,.24)}break;case"scarecrow":f(ni,M,1.08,C,.1,2.16),d(ni,M,1.7,C,2.5,.12,.13),s(i,"#467b99",M,1.48,C,.92,.86,.58),s(i,"#528eab",M,1.7,C,1.93,.38,.4),u("#e7ad62",M,2.14,C,.44,.44,.44);for(let I of p)u(Gi,M+I*.16,2.18,C+.38,.06,.08,.06);r(i,Bs,M,2.5,C,.23,.82,.47);break;case"pond":w(M,C,R,A);break;case"greenhouse":_(M,C,R,A);break;case"coop":case"shed":if(x(M,0,C,R,A),b==="coop")for(let I of p){let P=M+I*1.35,L=C+2.36,N=I===1?"#fff1cd":"#dd8e41";u(N,P,.43,L,.41,.38,.4),u(N,P,.79,L+.21,.23,.25,.24),u("#ca3929",P,1.02,L+.21,.08,.13,.18),g(Bs,P,.75,L+.46,.12,.09,.16);for(let O of p)u(Gi,P+O*.12,.84,L+.408,.04,.04,.04)}v(b==="coop"?"KANDANG AYAM":"GUDANG",M,2.08,C+A/2+.17,3.25);break;case"treehouse":r(i,te("bark",Gi),M,2.1,C,.98,1.85,4.2),s(i,te("timber",$r),M,3.29,C,5.5,.32,5.1),x(M,3.45,C-.35,4.4,3.6);for(let I of p)o(i,te("timber",$r),[M+I*.57,0,C+2.55],[M+I*.57,3.55,C+1.65],.13);for(let I=1;I<=8;I++)d(te("timber",ni),M,I*.4,C+2.63-I*.1,1.37,.16,.19);for(let I=0;I<5;I++){let P=I*Math.PI/4,L=Math.cos(P)*3,N=-Math.sin(P)*3;o(i,te("bark",ni),[M,2.6,C],[M+L,6.6,C+N],.45);let O=n(t,c.crown,I%2?"#84b9bc":"#ad8dd1",M+L,7.5+h(),C+N,1.22,1.37,1.22);O.userData.windHinge=-1.2,O.rotation.y=P}v("RUMAH POHON",M,3.3,C+2.63,3.63);break;case"hay":s(i,"#dca139",M,.92,C,R,1.88,A);for(let I of p)s(i,"#96612b",M+I*.87,.94,C,.1,1.93,A+.06);for(let I=0;I<9;I++){let P=.18+I*.18;for(let L of p)d(I%3?"#efbb51":"#ffd373",M,P,C+L*.996,2.68,.054,.04)}break;case"rock":for(let I=-1;I<=1;I++)u("#837c95",M,1.4,C+I*1.64,1.73,2.07,1.66),u("#ad9cab",M,3.35,C+I*1.64,1.58,1.45,1.51);break;case"arch":s(i,"#87849c",M,4.02,C,R,1.84,A);for(let I=-2;I<=2;I++)u("#bca9b4",M+I*1.45,4.36,C+1.96,1.42,1.08,1.32),u("#5a9d75",M+I*1.45,5.03,C+1.5,1.4,.73,1.75);v("GUA BATU",M,4.28,C+3.31,3.1);break;case"log":case"stump":{let I=b==="log",P=I?.77:1.82,L=I?R:2.28;for(let N=0;N<5;N++){let O=f([Gi,"#ebb770","#b77a47","#e4a55e","#986035"][N],M,I?P:L/2,C,P*(1-N*.23),L+N*.03);I&&(O.rotation.z=Math.PI/2)}if(!I)for(let N=0;N<8;N++){let O=Math.sin(N*.79),G=Math.cos(N*.79);o(i,Gi,[M+O,1.45,C+G],[M+O*2.42,0,C+G*2.42],.41)}break}default:return!1}return!0}return{draw:E}}var ma={flags:{degrees:6,minPeriod:1.6,maxPeriod:2.4},crowns:{degrees:1.5,minPeriod:2.5,maxPeriod:3.5},steam:{capacity:6,interval:.42,life:1.2,rise:.5}};function c0(i,t,e){let s=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+":kampung-wind",i.onBeforeCompile=function(r,o){s.call(this,r,o),r.uniforms.kampungTime=t,r.uniforms.kampungBend=e,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 windAnchor;
      uniform float kampungTime;
      uniform float kampungBend;
      mat2 windTilt() {
        float tilt = sin(kampungTime * windAnchor.z + windAnchor.w) * kampungBend;
        float s = sin(tilt), c = cos(tilt);
        return mat2(c, s, -s, c);
      }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xy = windTilt() * objectNormal.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xy = windAnchor.xy + windTilt() * (transformed.xy - windAnchor.xy);`)}}function Bu(i,t){let e={value:0},{degrees:s,minPeriod:n,maxPeriod:r}=ma[t],o=ce.degToRad(s),a={value:o},l=new wr({depthPacking:bl});return c0(i,e,a),c0(l,e,a),{material:i,depth:l,anchor(c,h,u){let d=Math.sin(c*12.9898+u*78.233)*43758.5453,f=d-Math.floor(d);return[c,h,2*Math.PI/ce.lerp(n,r,f),f*2*Math.PI]},update(c,h){e.value=c,a.value=h?o:0}}}var Bl=class{constructor(t,{sites:e,obstruction:s}){this.obstruction=s;let{capacity:n}=ma.steam;this.emitters=e.filter(([a])=>a==="cart").map(([,a,l])=>({spout:new k(a-.65,1.89,l+.12),roof:new k(a,2.5,l),bounds:new Ie(new k(a,1.4,l),1.6),nextAt:0})),this.slots=Array.from({length:n},()=>({start:-1/0,emitter:null})),this.position=new Qt(new Float32Array(n*3),3).setUsage(Hi),this.opacity=new Qt(new Float32Array(n),1).setUsage(Hi),this.viewportHeight={value:1};let r=new oe;r.setAttribute("position",this.position),r.setAttribute("puffOpacity",this.opacity);let o=new cn({uniforms:{viewportHeight:this.viewportHeight},transparent:!0,depthWrite:!1,vertexShader:`
        attribute float puffOpacity;
        uniform float viewportHeight;
        varying float alpha;
        void main() {
          alpha = puffOpacity;
          vec4 point = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * point;
          gl_PointSize = (0.20 + 0.12 * (1.0 - alpha)) * viewportHeight * projectionMatrix[1][1] / max(1.0, -2.0 * point.z);
        }`,fragmentShader:`
        varying float alpha;
        void main() {
          float r = length(gl_PointCoord - 0.5);
          float soft = 1.0 - smoothstep(0.05, 0.5, r);
          gl_FragColor = vec4(0.95, 0.92, 0.86, soft * alpha * 0.48);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new Io(r,o),this.mesh.name="bakso-steam",this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh),this.frustum=new fi,this.projection=new ae}update(t,e){if(this.time=t,this.enabled=e,!e)return;let{life:s,rise:n}=ma.steam;for(let r=0;r<this.slots.length;r++){let o=this.slots[r],a=(t-o.start)/s;if(a>=1){this.opacity.setX(r,0);continue}let{x:l,y:c,z:h}=o.emitter.spout;this.position.setXYZ(r,l+a*.14*Math.sin(r+o.start),c+n*a,h+.08*a),this.opacity.setX(r,Math.min(1,a*12)*(1-a))}this.position.needsUpdate=this.opacity.needsUpdate=!0}show(t,e){if(this.mesh.visible=!1,!this.enabled)return;this.viewportHeight.value=e,this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let s=t.position;for(let n of this.emitters){if(!this.frustum.intersectsSphere(n.bounds)||this.obstruction(s.x,s.z,s.y,n.roof.x,n.roof.z,n.roof.y)<1||(this.mesh.visible=!0,this.time<n.nextAt))continue;let r=this.slots.find(o=>this.time-o.start>=ma.steam.life);r&&(r.start=this.time,r.emitter=n,n.nextAt=this.time+ma.steam.interval)}}};var kl=1908,xe=()=>(kl=Math.imul(kl,1664525)+1013904223>>>0,kl/4294967296),l0=ce.smoothstep,u0={vertexColors:!0,detail:1,prints:.55,scale:3,wax:.85,grip:.2},xa=Fn(16777215,u0);xa.defines={...xa.defines,CLAY_BATCH_INSTANCES:""};function f0(){let i=Fn(16777215,u0),t=i.onBeforeCompile;return i.onBeforeCompile=e=>{t(e),e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR
vColor.rgb *= ${fa.toFixed(2)};
#endif`)},i}var jv=f0(),Jv=Dl(),Ol=new Map;function qr(i,t={}){let e=i+JSON.stringify(t);return Ol.has(e)||Ol.set(e,Fn(i,{detail:.9,prints:.45,scale:2.8,wax:.75,grip:.15,offset:Ol.size*1.73,...t})),Ol.get(e)}var d0=i=>ze(dn(qt.box(0,0,0,.5,.5,.5,.085),{seed:11,size:.35,amount:.012,dents:2,dentSize:.25,flats:6,bounds:[-.56,-.56,-.56,.56,.56,.56]}),[-.56,-.56,-.56,.56,.56,.56],{detail:i,ao:.7,aoReach:.2,floor:null}),p0=i=>ze(dn(qt.cylinder(0,0,0,.5,.5,.08),{seed:23,size:.35,amount:.012,dents:2,dentSize:.22,flats:4,bounds:[-.56,-.56,-.56,.56,.56,.56]}),[-.56,-.56,-.56,.56,.56,.56],{detail:i,ao:.7,aoReach:.2,floor:null}),Vu=i=>ze(dn(qt.sphere(0,0,0,1),{seed:37,size:.45,amount:.045,dents:3,dentSize:.35,flats:6,bounds:[-1.12,-1.12,-1.12,1.12,1.12,1.12]}),[-1.12,-1.12,-1.12,1.12,1.12,1.12],{detail:i,ao:.85,aoReach:.35,floor:null}),Hu=d0(12),Gu=p0(12),Xr=Vu(16),ku=Vu(6),Yr=new Map([[Hu,d0(6)],[Gu,p0(6)],[Xr,ku],[ku,Vu(4)]]);function pn(i,t,e,s,n,r,o=1,a=1,l=1,c){let h=e.tint??e,u=new Vt(t,c?qr(h,c):qr(h));return e.surface!==void 0&&(u.userData.scenerySurface=e.surface),u.position.set(s,n,r),u.scale.set(o,a,l),u.castShadow=!0,u.receiveShadow=!0,i.add(u),u}var fe=(i,t,e,s,n,r=1,o=1,a=1)=>pn(i,Hu,t,e,s,n,r,o,a);function Wi(i,t,e,s,n,r,o,a,l=10){return Math.abs(r-o)<.005?pn(i,Gu,t,e,s,n,r*2,a,r*2):pn(i,new qe(r,o,a,l),t,e,s,n)}var Kv=new qe(.5,.5,1,8);function Mi(i,t,e,s,n,r=n<=.1?Kv:Gu){let o=new k(...e),a=new k(...s),l=a.clone().sub(o),c=pn(i,r,t,0,0,0,n*2,l.length(),n*2);return c.position.copy(o.add(a).multiplyScalar(.5)),c.quaternion.setFromUnitVectors(new k(0,1,0),l.normalize()),c}var h0=["#72924f","#83a14f","#a7af50","#597d4b","#b4ac54"],zu=10,m0=({x:i,z:t})=>Math.floor(i/zu)+","+Math.floor(t/zu);function Os(i,t=!1,e=!1,s=null,n=[],r=!1){if(!r&&!s){let f=i.children.filter(g=>g.isMesh&&g.userData.scenerySurface!==void 0);if(f.length){let g=new Kt;i.add(g),g.add(...f),Os(g,t,e,null,n,!0)}}i.updateWorldMatrix(!0,!0);let o=i.matrixWorld.clone().invert(),a=new Map,l=new ae,c=new Ie;for(let f of[...i.children]){if(!f.isMesh||f.isInstancedMesh||f.material.map)continue;let g=t&&!f.userData.receivesOnly?Yr.get(f.geometry):null,v=t?f.userData.batchKey??(Math.max(f.scale.x,f.scale.z)>zu?f:m0(f.position)):0;a.has(v)||a.set(v,{high:[],low:null,receivesOnly:f.userData.receivesOnly});let p=a.get(v);g&&!p.low&&(p.low=p.high.slice());for(let[m,T]of g?[[0,f.geometry],[1,g]]:[[0,f.geometry]]){let S=T.clone();S.index||S.setIndex(Array.from({length:S.attributes.position.count},(R,A)=>A)),S.deleteAttribute("uv"),r&&Gr(S,f.userData.scenerySurface??Ye.leaf),S.applyMatrix4(l.multiplyMatrices(o,f.matrixWorld));let y=[];if(t){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),c.copy(f.geometry.boundingSphere).applyMatrix4(l);let R=(c.radius+5.5)**2;y=n.filter(([A,I,P])=>(A-c.center.x)**2+(I-c.center.y)**2+(P-c.center.z)**2<=R)}let x=S.attributes.position,_=x.count,w=new Float32Array(_*3),{r:E,g:b,b:M}=f.material.color,C=S.attributes.color;if(s){let{x:R,y:A,z:I}=f.position,P=s.anchor(R,A+f.userData.windHinge,I),L=new Float32Array(_*4);for(let N=0;N<_;N++)L.set(P,N*4);S.setAttribute("windAnchor",new Qt(L,4))}for(let R=0;R<_;R++){let A=C?C.getX(R):1,I=C?C.getY(R):1,P=C?C.getZ(R):1;if(y.length){let L=x.getX(R),N=x.getY(R),O=x.getZ(R);for(let G of y){let J=L-G[0],ct=N-G[1],ut=O-G[2],Pt=J*J+ct*ct+ut*ut;if(Pt<30){let rt=(1-Math.sqrt(Pt)/5.5)*.22;rt>0&&(A+=rt*.35,I+=rt*.22,P+=rt*.04)}}}w[R*3]=Math.min(1.15,E*A),w[R*3+1]=Math.min(1.15,b*I),w[R*3+2]=Math.min(1.15,M*P)}S.setAttribute("color",new Qt(w,3)),m===0&&p.high.push(S),p.low&&(m===1||!g)&&p.low.push(S)}i.remove(f)}let h=[];for(let{high:f,low:g,receivesOnly:v}of a.values()){let p=(g?[f,g]:[f]).map(m=>{let T=Vr(m);return T.computeBoundingSphere(),s&&(T.boundingSphere.radius+=.2),Hr(T),T});for(let m of f)m.dispose();g&&g.forEach((m,T)=>{m!==f[T]&&m.dispose()}),h.push({geometries:p,receivesOnly:v})}let u=Ns(i),d=s?.material??(r?Jv:jv);if(e){let f=h.filter(g=>!g.receivesOnly);if(f.length){let g=f.flatMap(T=>T.geometries),v=g.reduce((T,S)=>T+S.attributes.position.count,0),p=g.reduce((T,S)=>T+S.index.count,0),m=new Ro(g.length,v,p,d);for(let{geometries:T}of f){let S=T.map(y=>m.addInstance(m.addGeometry(y)));S.length===2&&u.addBatch(m,S,T[0].boundingSphere);for(let y of T)y.dispose()}m.computeBoundingSphere(),m.castShadow=m.receiveShadow=!0,s&&(m.customDepthMaterial=s.depth),i.add(m)}}for(let{geometries:f,receivesOnly:g}of h){if(e&&!g)continue;let v=f.map(p=>{let m=new Vt(p,d);return m.castShadow=!g,m.receiveShadow=!0,s&&(m.customDepthMaterial=s.depth),i.add(m),m});v.length===2&&u.add(v[0],v[1],f[0].boundingSphere)}}function ya(i,t,e,s,n,r,o,a,l){let c=document.createElement("canvas");c.width=512,c.height=128;let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,512,128),h.strokeStyle=l,h.lineWidth=6,h.strokeRect(8,8,496,112),h.fillStyle=l,h.textAlign="center",h.textBaseline="middle",h.font="bold 73px Georgia",h.fillText(t,256,68,480);let u=new hn(c);u.colorSpace=de;let d=new Vt(new He(r,o),new Oe({map:u,roughness:.85,side:Le}));return d.position.set(e,s,n),i.add(d),d}var Qv=new di(1,0);function tb(i,t,e,s,n,r,o){let a=["#ef9ca9","#f6cfb2","#68c3be","#e99489"],u=te("tile",["#b55b65","#bb6d67","#537c95","#af5661"][o]);fe(i,te("plaster","#a99e84"),e,.17,s,n+.42,.34,r+.5),fe(i,te("plaster",a[o]),e,1.59,s,n,2.63,r),fe(i,te("plaster","#789486"),e,.47,s,n+.04,.44,r+.04);let d=new oe,f=n/2+.52,g=r/2+.5,v=f-.92,p=[[-f,0,g],[f,0,g],[-f,0,-g],[f,0,-g],[-v,1.45,0],[v,1.45,0]],m=[0,1,5,0,5,4,2,4,5,2,5,3,0,4,2,1,3,5];d.setAttribute("position",new jt(m.flatMap(x=>p[x]),3)),d.computeVertexNormals(),pn(i,d,u,e,2.9,s),fe(i,te("timber","#744f3c"),e,2.9-.05,s,n+1,.15,r+1),Mi(i,te("tile","#d5895b"),[e-v,2.9+1.45,s],[e+v,2.9+1.45,s],.13);for(let x=1;x<6;x++){let _=x/6,w=f-(f-v)*_,E=g*(1-_),b=2.9+_*1.45+.025;for(let M of[-1,1])Mi(i,u,[e-w,b,s+M*E],[e+w,b,s+M*E],.042)}let T=s+r/2+.055,S=te("timber","#654f40");fe(i,S,e-.77,1.35,T,1.05,2.1,.12),fe(i,te("timber","#9c7755"),e-.77,1.35,T+.08,.82,1.89,.09);let y=new Vt(new xn(.055,12,10),Uu(15520648));y.position.set(e-.48,1.3,T+.14),y.userData.scenerySurface=Ye.metal,i.add(y);for(let x of[e+n*.23]){fe(i,te("timber","#ece2bb"),x,1.75,T,1.48,1.3,.15),fe(i,te("glass","#476666"),x,1.75,T+.09,1.23,1.06,.07),fe(i,te("timber","#d9bf8e"),x,1.75,T+.15,.08,1.07,.07);for(let _=0;_<4;_++)fe(i,S,x,1.34+.24*_,T+.17,1.26,.055,.04)}for(let x of[-.5,.45])fe(i,te("glass","#64897f"),e-n/2-.04,1.75,s+x*r*.5,.1,1.1,.85);if(t==="house"){let x=e+n*.23;fe(i,te("tile","#d28369"),x,1.02,T+.09,1.55,.25,.27);for(let _=0;_<7;_++){let w=(_-3)*.21;pn(i,Yr.get(ku),_%2?"#478b75":"#5ca991",x+w,1.18,T+.19,.19,.16,.16),pn(i,Qv,_%3?"#ef5378":"#ffdfb8",x+w,1.28+.06*(_%2),T+.31,.095,.095,.095)}}if(t==="shop"){let x=new Kt;x.position.set(e,2.4,T+.64),x.rotation.x=.16,i.add(x);for(let _=0;_<11;_++){let w=_%2?"#f0d49c":"#ba5745";fe(x,w,(_-5)*.47,0,0,.48,.13,1.38),fe(x,w,(_-5)*.47,-.16,.65,.48,.26,.11)}Os(x),ya(i,"WARUNG",e,2.86,T+.16,2.8,.65,"#355e54","#f6de96");for(let _ of[-1.9,1.9])Mi(i,S,[e+_,0,T+1],[e+_,2.36,T+1],.07);fe(i,te("timber","#c49863"),e,.75,T+.65,3.9,1.2,.84);for(let _=0;_<14;_++)pn(i,Xr,_%3?"#e3ac36":"#b96843",e-1.6+_*.24,1.45,T+.64,.19,.17,.18)}}var g0=i=>ze(dn(Te.blend(.35,qt.ellipsoid(0,.5,0,1.4,1.2,1.4),qt.ellipsoid(1,.1,.4,1.15,1,1.15),qt.ellipsoid(-1,.2,-.3,1.1,.95,1.1),qt.ellipsoid(.1,.1,-1,1.05,.95,1.05),qt.ellipsoid(-.2,0,1,1,.9,1)),{seed:71,size:.7,amount:.08,dents:4,dentSize:.45,flats:6,bounds:[-2.3,-1.1,-2.3,2.3,1.9,2.3]}),[-2.3,-1.1,-2.3,2.3,1.9,2.3],{detail:i,ao:.9,aoReach:.5,floor:null}),x0=i=>ze(dn(Te.squash(Te.move(qt.ellipsoid(0,0,0,.35,.06,1),0,0,1),.9,0),{seed:83,size:.35,amount:.02,dents:2,dentSize:.25,flats:0,bounds:[-.45,-.2,-.1,.45,.2,2.1]}),[-.45,-.2,-.1,.45,.2,2.1],{detail:i,ao:.6,aoReach:.2,floor:null}),ga=g0(10),Wu=x0(18);Yr.set(ga,g0(6));Yr.set(Wu,x0(8));function eb(){let{position:i,normal:t}=ga.attributes,e=new k,s=new k,n=new k,r=new k,o=new k,a=new k,l=[],c=[],h=[],u=[],d=[[0,0],[.32,-.23],[.7,-.19],[1,0],[.7,.19],[.32,.23]];for(let S=0;S<2100;S++){let y=Math.floor(xe()*i.count);e.fromBufferAttribute(i,y),s.fromBufferAttribute(t,y).normalize(),n.set(xe()-.5,xe()-.68,xe()-.5),r.crossVectors(s,n).normalize(),n.crossVectors(r,s);let x=.17+xe()*.22,_=.65+xe()*.78,w=l.length/3;for(let[E,b]of d){let M=.06+E*.4+Math.abs(b)*.45;o.copy(e).addScaledVector(n,x*E).addScaledVector(r,x*b).addScaledVector(s,x*M).toArray(l,l.length),a.copy(s).addScaledVector(n,-.35).addScaledVector(r,-b).normalize().toArray(c,c.length);let C=_*(.7+E*.65);h.push(C,C,C)}for(let E=1;E<5;E++)u.push(w,w+E,w+E+1)}let f=new oe;f.setAttribute("position",new jt(l,3)),f.setAttribute("normal",new jt(c,3)),f.setAttribute("color",new jt(h,3)),f.setIndex(u);let g=Vr([ga,f]),v=new oe,p=500;for(let[S,y]of Object.entries(f.attributes)){let x=y.array.subarray(0,p*d.length*y.itemSize);v.setAttribute(S,new Qt(x,y.itemSize))}v.setIndex(u.slice(0,p*(d.length-2)*3)),Yr.set(g,Vr([Yr.get(ga),v]));let m=Wu.clone(),T=m.attributes.position;for(let S=0;S<T.count;S++){let y=T.getZ(S);T.setY(S,T.getY(S)+y*(1.15-.58*y)-Math.abs(T.getX(S))*.36)}return m.computeVertexNormals(),m.computeBoundingSphere(),{crown:g,frond:m}}function $u(i,t,e,s=!1,n=i,r=null){let o=s?3.35:4.6,a=te("bark",s?"#999052":"#806245");if(Mi(i,a,[t,0,e],[t+.2,o,e],s?.21:.32),s){let l=r?["#4ca896","#69c294","#9bd577","#418687","#88cc9c"]:h0;for(let c=0;c<8;c++){let h=c*2.38,u=.85+xe()*.35,d=pn(n,r?.frond??Wu,te("leaf",l[c%5]),t+.2,o-.15,e,u,1,u);d.userData.windHinge=0,d.rotation.y=h,d.rotation.order=r?"YXZ":"XYZ",d.rotation.x=r?xe()*.46-.52:.25+xe()*.28}}else{let l=r?["#a481d3","#7db1c0","#a389d0","#598f93","#bd86cf"]:h0;r&&(Mi(i,a,[t,2.6,e],[t-.86,4.85,e+.28],.15),Mi(i,a,[t,3.1,e],[t+1.14,4.65,e-.42],.12));let c=pn(n,r?.crown??ga,te("leaf",r&&t===0?"#a384d7":l[Math.floor(xe()*l.length)]),t+.2,o+.5,e,1.05+xe()*.25,1+xe()*.25,1.05+xe()*.25);c.userData.windHinge=-.5,c.rotation.y=xe()*Math.PI*2}}var nb=ze(dn(Te.carve(.04,Te.blend(.08,qt.cylinder(0,.55,0,.96,.55,.06),qt.torus(0,1.12,0,.92,.12)),qt.cylinder(0,.95,0,.72,.45,.04)),{seed:53,size:.35,amount:.02,dents:3,dentSize:.25,flats:6,bounds:[-1.15,-.02,-1.15,1.15,1.3,1.15]}),[-1.15,-.02,-1.15,1.15,1.3,1.15],{detail:16,ao:.9,aoReach:.3,floor:0}),ib=ze(dn(Te.blend(.04,qt.cylinder(0,.65,0,.48,.65,.05),qt.torus(0,.15,0,.48,.045),qt.torus(0,.45,0,.48,.045),qt.torus(0,.95,0,.48,.045),qt.torus(0,1.25,0,.48,.045)),{seed:61,size:.25,amount:.015,dents:2,dentSize:.18,flats:4,bounds:[-.58,-.02,-.58,.58,1.38,.58]}),[-.58,-.02,-.58,.58,1.38,.58],{detail:22,ao:.9,aoReach:.25,floor:0});function sb(i,t,e){for(let s of[-1,1]){let n=Wi(i,"#4e5049",t+s*.91,.47,e,.46,.46,.18);n.rotation.z=Math.PI/2}fe(i,"#4c9390",t,.91,e,2.18,.85,1.25),fe(i,"#d6af72",t,1.38,e,2.4,.15,1.45);for(let s of[-1,1])for(let n of[-1,1])fe(i,"#aa8059",t+s*.99,1.85,e+n*.55,.11,.95,.11);fe(i,"#db8e4c",t,2.39,e,2.65,.18,1.73);for(let s=0;s<3;s++)Wi(i,"#babdb0",t-.65+s*.6,1.64,e,.23,.23,.37);ya(i,"BAKSO",t,1.02,e+.635,1.55,.39,"#efd699","#844c34")}function rb(i,t,e,s,n,r,o,a,l){if(s==="tree"||s==="banana"){$u(i,n,r,s==="banana",t,e);return}if(s==="house"||s==="shop"){tb(i,s,n,r,o,a,l);return}if(s==="cart"){sb(i,n,r);return}if(s==="fence"){for(let u=0;u<=Math.ceil(o/.4);u++){let d=n-o/2+u*o/Math.ceil(o/.4);Wi(i,"#b29665",d,.68,r,.11,.11,1.36+xe()*.18,6)}for(let u of[.48,1.02])fe(i,"#98794f",n,u,r+.09,o,.12,.1);return}if(s==="post"){fe(i,"#a97b51",n,.45,r,o,.34,a);for(let d of[-1,1])for(let f of[-1,1])fe(i,"#94744c",n+d*(o/2-.14),1.47,r+f*(a/2-.15),.19,2.9,.19);let u=Wi(i,"#748f80",n,3.05,r,0,1,1.27,4);u.scale.set(o*.83,1,a*.84),u.rotation.y=Math.PI/4,fe(i,"#a9885b",n,.99,r-a/2+.12,o,1.12,.2),ya(i,"POS RONDA",n,2.26,r+a/2,2.5,.44,"#4d6151","#f3d792");return}if(s==="well"){let u=new Vt(nb.clone(),qr("#9b9989",{vertexColors:!0,scale:2.2}));u.position.set(n,0,r),u.castShadow=u.receiveShadow=!0,i.add(u);let d=new Vt(new qe(.7,.7,.05,16),qr("#3c5652",{shine:.9,prints:.2,detail:.3}));d.position.set(n,.92,r),i.add(d);for(let f of[-1,1])fe(i,"#987a52",n+f*.84,1.67,r,.13,1.5,.15);fe(i,"#8b6548",n,2.46,r,1.95,.15,.17);return}let c=Fs(ib.clone(),(u,d)=>Math.abs(d-.15)<.05||Math.abs(d-.45)<.05||Math.abs(d-.95)<.05||Math.abs(d-1.25)<.05?7503472:l?11234895:6916999),h=new Vt(c,xa);h.position.set(n,0,r),h.castShadow=h.receiveShadow=!0,i.add(h)}function ob(i,t){let e=new Qe(1,1,1),s=new Qn().moveTo(-.5,0).lineTo(.5,0).lineTo(0,1).closePath(),n=new Ss(s,{depth:1,bevelEnabled:!1}).translate(0,0,-.5);Gr(e,Ye.plaster),Gr(n,Ye.tile);let r=Dl(!1),o=["#b7a181","#a1a68a","#c7b194","#c69b81"].map(c=>new Rt(c)),a=["#946a57","#a87b64","#7b7567"].map(c=>new Rt(c)),l=new _e;for(let[c,h,u]of[[t+8,22,0],[t+29,28,.2]]){let d=new ln(e,r,h),f=new ln(n,r,h);for(let g=0;g<h;g++){let v=g/h*2*Math.PI+u+(xe()-.5)*.12,p=Math.sin(v),m=Math.cos(v),T=(c+xe()*6)/Math.max(Math.abs(p),Math.abs(m)),S=3.4+xe()*4,y=2.5+xe()*2.6,x=4.4+xe()*3;l.rotation.y=Math.round(v/(Math.PI/2))*Math.PI/2+(xe()-.5)*.28,l.position.set(p*T,y/2,m*T),l.scale.set(S,y,x),l.updateMatrix(),d.setMatrixAt(g,l.matrix),d.setColorAt(g,o[g%o.length]),l.position.y=y,l.scale.set(S+.8,1.35+xe(),x+.8),l.updateMatrix(),f.setMatrixAt(g,l.matrix),f.setColorAt(g,a[g%a.length])}i.add(d,f)}}function ab(i,t,e){let s=[],n=new Bi().load(_a("/assets/tree-impostor.png"),()=>{for(let h of s)h.userData.lodReady=!0});n.colorSpace=de;let r=new He(7.6,7.6).translate(0,3.8,0),o=new Oe({map:n,alphaTest:.4,roughness:.84});o.name="Distant tree PBR",o.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
       mvPosition.xy += position.xy;
       gl_Position = projectionMatrix * mvPosition;`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       vec2 crown = (vMapUv - vec2(0.5, 0.55)) * vec2(1.8, 1.6);
       normal = normalize(vec3(crown, sqrt(max(0.12, 1.0 - dot(crown, crown)))));`)};let a=new Kt;i.add(a);let l=new Map;for(let h=0;h<40;h++){let u=h*2.4,d=Math.cos(u),f=Math.sin(u),g=(e+1.5+xe()*9)/Math.max(Math.abs(d),Math.abs(f)),v=new k(d*g,0,f*g),p=m0(v);l.has(p)||l.set(p,[]);let m=new Kt;$u(m,v.x,v.z),l.get(p).push({position:v,tree:m})}let c=Ns(a);for(let h of l.values()){let u=new Kt,d=[];for(let{position:p,tree:m}of h)d.push(p),u.add(...m.children.slice());a.add(u),Os(u,!0,t);let f=new ln(r,o,d.length);f.userData.lodReady=!1,s.push(f);let g=new ae;d.forEach((p,m)=>f.setMatrixAt(m,g.makeTranslation(p.x,0,p.z))),f.computeBoundingSphere(),a.add(f);let v=new Je().setFromObject(u).getBoundingSphere(new Ie);c.add(u,f,v)}}function cb(i,t){for(let[s,n]of[[-14,-17],[6,-19],[19,5],[-19,8]]){fe(i,"#827762",s,3.5,n,.28,7,.28),fe(i,"#68665a",s,6.6,n,1.8,.18,.2);for(let r of[-.6,.6])Wi(i,"#cbc2a5",s+r,6.8,n,.11,.11,.34)}function e(s,n,r,o,a){let l=s;for(let c=1;c<=14;c++){let h=c/14,u=s.map((d,f)=>d+(n[f]-d)*h-(f===1?Math.sin(h*Math.PI)*r:0));Mi(i,o,l,u,a),l=u}}for(let s of[-.6,.6])e([-14+s,6.9,-17],[6+s,6.9,-19],1,"#525b56",.025);for(let[s,n]of[[-9,-6],[9,-7],[-10,7]]){Mi(i,"#98815d",[s,0,n],[s,4.7,n],.055);for(let r=0;r<4;r++)fe(i,r%2?"#f4dcb1":"#cb5947",s+.15,4.35-r*.34,n,.31,.34,.055)}e([-9,4.6,-6],[9,4.6,-7],.72,"#8e7960",.024);for(let s=1;s<17;s++){let n=s/17,r=Wi(t,["#c85d47","#e4bb60","#799e8c","#f3dcb2"][s%4],-9+18*n,4.36-Math.sin(n*Math.PI)*.72,-6-n,.22,0,.46,3);r.rotation.y=.6,r.userData.windHinge=.23}}function lb(i,t){for(let e of t){let s=e.w/e.tiles;for(let n=0;n<e.tiles;n++){let r=e.surface==="cement"?"#b2ad97":n%3?"#b78f5c":"#9d784e";fe(i,r,e.x-e.w/2+(n+.5)*s,.016,e.z,s-.025,.04,e.d)}}}function y0(i,t,e){let{limit:s,sites:n,forms:r,lamps:o}=e;kl=1908;let a=new Kt,l=new Kt,c=new Kt;a.add(l,c),i.add(a);let h=e.id==="kampung",u=e.id==="dpr"?null:eb(),d=e.id==="kebun"?a0(a,l,e,{box:fe,shape:pn,cylinder:Wi,stick:Mi,sign:ya,plant:$u,trees:u,rand:xe}):null,f=e.id==="dpr"?e0(a,l,e,{shape:pn,stick:Mi,sign:ya,rand:xe}):null;f||(i0(a,e,xe),lb(a,e.walkways));let g={};for(let w of n){let[E,b,M]=w,C=a.children.length,R=l.children.length;if((f??d)?.draw(...w)||rb(a,l,u,...w),!(E in r)||g[E])continue;let A=new Kt;for(let I of[...a.children.slice(C),...l.children.slice(R)]){let P=I.clone();P.position.x-=b,P.position.z-=M,A.add(P)}(E==="tree"||E==="banana")&&Os(A),g[E]=A}ab(i,t,s),h&&cb(a,c),Os(a,!0,t,null,o);let v=Bu(Dl(),"crowns"),p=Bu(f0(),"flags");f?f.addCrowns(v):Os(l,!0,t,v,o,!0),Os(c,!0,t,p,o),a.traverse(w=>{w.updateMatrix(),w.matrixAutoUpdate=!1}),h&&ob(i,s);let m=document.createElement("canvas");m.width=m.height=64;let T=m.getContext("2d"),S=T.createRadialGradient(32,32,2,32,32,32);S.addColorStop(0,"rgba(255, 226, 150, 0.95)"),S.addColorStop(.45,"rgba(255, 185, 88, 0.38)"),S.addColorStop(1,"rgba(255, 185, 88, 0)"),T.fillStyle=S,T.fillRect(0,0,64,64);let y=new hn(m);y.colorSpace=de;let x=o.map(([w,E,b])=>{let M=new Oe({color:"#fff0af",emissive:"#ffb958",emissiveIntensity:.35,roughness:.4}),C=new Vt(new xn(.16,8,6),M);C.position.set(w,E,b),i.add(C);let R=new Gn({map:y,transparent:!0,opacity:0,blending:Rr,depthWrite:!1}),A=new Wn(R);return A.position.copy(C.position),A.scale.setScalar(3.2),i.add(A),{bulbMat:M,haloMat:R}});return f&&s0(i,e,xe),{sky:o0(i,e.id,xe),lights:x,crowns:v,flags:p,camouflage:g,beacon:f?.beacon,steam:new Bl(i,e)}}var hb=ze(Te.blend(.025,qt.capsule([0,-.02,0],[0,-.25,0],.135,.105),qt.sphere(0,-.27,0,.105)),[-.18,-.39,-.18,.18,.14,.18],{detail:28,ao:.85,aoReach:.12,floor:null}),ub=ze(Te.blend(.03,qt.capsule([0,0,0],[0,-.23,0],.103,.085),qt.ellipsoid(0,-.285,.055,.115,.072,.175)),[-.18,-.365,-.18,.18,.12,.25],{detail:28,ao:.85,aoReach:.12,floor:-.36}),fb=ze(qt.capsule([0,0,0],[0,-.2,0],.115,.098),[-.15,-.31,-.15,.15,.13,.15],{detail:22,ao:.85,aoReach:.1,floor:null}),db=ze(Te.blend(.03,qt.capsule([0,0,0],[0,-.17,0],.087,.073),qt.sphere(0,-.2,.02,.09)),[-.12,-.31,-.11,.12,.11,.14],{detail:23,ao:.85,aoReach:.1,floor:null}),pb=ze(dn(Te.blend(.06,qt.ellipsoid(0,.92,0,.32,.34,.22),qt.capsule([0,1.15,0],[0,1.32,0],.12,.1)),{seed:113,size:.22,amount:.012,dents:3,dentSize:.16,flats:4,bounds:[-.38,.54,-.28,.38,1.38,.28]}),[-.38,.54,-.28,.38,1.38,.28],{detail:28,ao:.9,aoReach:.16,floor:null}),mb=Te.carve(.015,Te.blend(.04,qt.ellipsoid(0,0,0,.34,.31,.29),qt.ellipsoid(-.34,-.02,0,.06,.085,.065),qt.ellipsoid(.34,-.02,0,.06,.085,.065),qt.sphere(0,-.04,.295,.052)),qt.coil([[-.08,-.13,.26],[0,-.155,.28],[.08,-.13,.26]],.014)),gb=ze(dn(mb,{seed:127,size:.22,amount:.008,dents:2,dentSize:.14,flats:3,bounds:[-.43,-.35,-.33,.43,.35,.37]}),[-.43,-.35,-.33,.43,.35,.37],{detail:32,ao:.85,aoReach:.14,floor:null}),Ou=new Map;function xb(i){if(Ou.has(i))return Ou.get(i).clone();let{skin:t,hair:e,accent:s}=va[i],n=new Kt,r=new Rt(t),o=new Rt("#c58265"),a=new Rt("#804d3e"),l=new Rt,c=Fs(gb.clone(),(g,v,p)=>{l.copy(r);let m=Math.hypot(Math.abs(g)-.21,v+.075,p-.24);l.lerp(o,.65*(1-l0(m,.03,.09)));let T=Math.hypot(g*.7,v+.145,p-.275);return l.lerp(a,.85*(1-l0(T,.02,.05))),l}),h=new Vt(c,qr("#ffffff",{vertexColors:!0,scale:4.5}));h.castShadow=h.receiveShadow=!0,n.add(h);for(let g of[-1,1]){let v=$p(.052,{white:16249576,pupil:1380622,pupilSize:.6});delete v.userData.pupil,v.position.set(g*.145,.028,.265),v.rotation.y=g*.15,n.add(v);let p=new Vt(Hu,qr(e));p.position.set(g*.15,.11,.285),p.scale.set(.11,.034,.032),p.rotation.z=g*.09,n.add(p)}let u=Te.blend(.04,qt.ellipsoid(0,.21,-.02,.365,.15,.325),qt.ellipsoid(0,.06,-.24,.355,.21,.12),qt.ellipsoid(-.31,.11,-.02,.07,.14,.28),qt.ellipsoid(.31,.11,-.02,.07,.14,.28)),d=u;if(i===2)d=Te.blend(.04,u,qt.ellipsoid(-.33,-.08,-.04,.08,.22,.28),qt.ellipsoid(.33,-.08,-.04,.08,.22,.28),qt.ellipsoid(0,-.22,-.2,.24,.18,.15));else if(i===3){let g=[];for(let v=0;v<10;v++){let p=v*Math.PI/5;g.push(qt.sphere(.28*Math.cos(p),.24+Math.sin(v*3)*.03,.22*Math.sin(p),.14))}d=Te.blend(.05,u,...g)}else i===1?d=Te.blend(.03,u,qt.capsule([.08,-.02,-.35],[.08,-.32,-.37],.11,.08),qt.ellipsoid(-.18,.18,.25,.16,.06,.08)):d=Te.blend(.03,u,qt.ellipsoid(.08,.19,.24,.22,.065,.08));let f=Fu(d,[-.46,-.45,-.52,.46,.44,.36],e,{seed:140+i,lumps:.7,dents:2,detail:24,floor:null,material:{scale:4.5,prints:.5,grip:.2}});if(n.add(f),i===1){let g=Fu(qt.torus(.08,-.32,-.36,.085,.03),[-.06,-.38,-.5,.22,-.26,-.22],16239704,{detail:36,floor:null});n.add(g)}if(i===4)pn(n,Xr,s,0,.23,-.01,.38,.18,.34),pn(n,Xr,s,0,.18,.29,.32,.036,.22);else if(i===5)for(let g of[-1,1])pn(n,Xr,s,g*.29,.24,-.06,.095,.1,.1),pn(n,Xr,e,g*.37,.3,-.09,.14,.15,.14);else i===6?(Wi(n,s,0,.155,-.01,.37,.37,.083).scale.z*=.89,fe(n,s,.35,.085,-.05,.08,.2,.08).rotation.z=.38):i===7&&(Wi(n,s,0,.27,-.015,.32,.38,.23,24).scale.z=.87);return Ou.set(i,n),n.clone()}function _0(i,t=rf(i)){let e=new Kt,s=new Kt,n=new Kt,r=[],o=[],a=[],l=[];e.add(s),s.add(n),n.position.set(0,1.56,.015);let c=Fn(16777215,{vertexColors:!0,detail:1,prints:.65,scale:4.5,wax:.9,grip:.28,offset:i*2.13}),h=new Rt,u=new Rt,d=new Rt,f=new Rt,g=new Rt,v=new Rt,p=new Rt,m=new Rt("#e5d2a0");function T(x,_,w){let E=_.clone(),b=new Vt(E,c);b.castShadow=b.receiveShadow=!0,x.add(b),l.push(()=>{E.attributes.color.copyArray(_.attributes.color.array),Fs(E,w)})}for(let x of[-1,1]){let _=new Kt,w=new Kt;_.position.set(x*af,.63,0),w.position.y=-.27,_.add(w),_.userData.knee=w,r.push(_),s.add(_),T(_,hb,(C,R,A)=>t.bottom===1&&C*x>.085&&Math.abs(A)<.05||t.bottom===7&&x<0&&R<-.16&&A>.07?p:f),T(w,ub,(C,R,A)=>R<(t.bottom===6?-.085:-.22)?g:t.bottom===4&&(Math.abs(R+.07)<.022||Math.abs(R+.13)<.017)||t.bottom===5&&R<-.15||t.bottom===7&&x>0&&R<-.06&&R>-.16&&A>.06||t.bottom===1&&C*x>.07&&Math.abs(A)<.05?p:v);let E=new Kt;E.position.set(x*.36,1.12,0),s.add(E),o.push(E);let b=new Kt;b.position.y=-.2,E.add(b),a.push(b);let M=(C,R)=>R<-.35?h:t.top===6&&C*x>.055?d:R>-.18?t.top===1&&R<-.13?d:u:t.top===2?d:t.top===6?u:h;T(E,fb,M),T(b,db,(C,R)=>M(C,R+b.position.y))}T(s,pb,(x,_,w)=>{if(_>1.2)return h;if(_>1.13&&Math.abs(x)<.15)return m;let E=w>.06;switch(t.top){case 0:if(Math.abs(w)>.13&&(Math.abs(_-1.03)<.025&&Math.abs(x)<.075||_>.85&&_<1.04&&Math.abs(x-(_-.94)*.55)<.024))return d;break;case 1:if([.76,.92,1.08].some(b=>Math.abs(_-b)<.033))return d;break;case 4:if(Math.abs(x-(_-.91)*.88)<.065)return d;break;case 5:if(_<.84||E&&Math.abs(x)<.18&&_<1.03||Math.abs(Math.abs(x)-.146)<.039)return d;break;case 6:if(E&&(Math.abs(x)<.022||Math.abs(x)>.13&&Math.abs(_-.69-Math.abs(x)*.49)<.022))return d;break;case 7:if(E&&Math.abs(Math.abs(x)-.15)<.08&&_>.87&&_<1)return d;break}return u});let S;function y(x){if(S&&x.head===t.head&&x.top===t.top&&x.bottom===t.bottom)return!1;(!S||x.head!==t.head)&&(S&&n.remove(S),S=xb(x.head),n.add(S)),t={...x};let _=sf[t.bottom];h.set(va[t.head].skin),u.set(Xl[t.top].color),d.set(Xl[t.top].accent),f.set(_.pants),g.set(_.shoe),v.set(_.bare?va[t.head].skin:_.sock||_.pants),p.set(_.stripe||_.cuff||_.patch||_.pants);for(let w of l)w();return!0}return y(t),{g:e,body:s,legs:r,arms:o,elbows:a,head:n,setLook:y}}var v0=ze(dn(Te.blend(.015,qt.cylinder(0,.16,0,.18,.16,.022),qt.torus(0,.025,0,.18,.022),qt.torus(0,.295,0,.18,.022)),{seed:211,size:.14,amount:.006,dents:2,dentSize:.09,flats:2,bounds:[-.23,-.02,-.23,.23,.34,.23]}),[-.23,-.02,-.23,.23,.34,.23],{detail:34,ao:.85,aoReach:.1,floor:0});Fs(v0,(i,t)=>t<.048||t>.272?9083281:t>.075&&t<.235?13068876:14866346);function b0(){let i=new Kt,t=new Vt(v0,xa);return t.castShadow=t.receiveShadow=!0,i.add(t),i}var M0=ze(dn(Te.carve(.01,qt.sphere(0,0,0,.245),Te.union(qt.torus(0,0,0,.245,.012),Te.rotateX(qt.torus(0,0,0,.245,.012),Math.PI/2))),{seed:223,size:.16,amount:.01,dents:3,dentSize:.12,flats:4,bounds:[-.28,-.28,-.28,.28,.28,.28]}),[-.28,-.28,-.28,.28,.28,.28],{detail:34,ao:.8,aoReach:.1,floor:null});Fs(M0,(i,t,e)=>{let s=Math.abs(t)<.022,n=Math.abs(e)<.022;return s||n?15253376:12416337});function S0(){let i=new Kt,t=new Vt(M0,xa);return t.castShadow=t.receiveShadow=!0,i.add(t),i}var Xu=.63,Ft=ce.lerp,ks=.27,Zr=.285,w0=.075,Zu=.54,as=ce.smoothstep;function ju(i,t){let e=as(t,0,.32),s=as(i,-.14,0),n=as(i,0,.2),r=as(i,.18,Zu);return{strike:s,follow:n,weight:e*(1-r),lunge:s*(1-r)}}var Yu=.48,yb=.18,Vl=i=>as(i,.045,.14);function Ju(i,t){if(!t||t.caught||t.ballPickup||t.kick||t.id===i.guard&&i.stackCarry)return null;if(i.phase==="opening"){if(t.id!==i.turn%4||!i.roll&&!i.charging)return null;let e=i.roll?i.roll.t*wa:-1;return e<Yu?{kind:"ball",age:e}:null}if(i.phase!=="stack"&&!i.combatActive)return null;if(t.handAction){let{at:e,kind:s}=t.handAction,n=i.time-e-(s==="buff"?yb:0);if(n<Yu)return{kind:s,age:n}}if(t.aiming){if(t.id===i.guard&&i.ball?.mode==="held")return{kind:"ball",age:-1};let e=ba[t.charge];if(e?.kind==="nerf"&&e.activation!=="direct")return{kind:"item",age:-1}}return null}var T0=new k(0,-1,0),zl=new k,qu=new Vn,A0=new Vn;function _b(i,t,e,s,n){let{kind:r,age:o}=e,a=r==="ball"?0:1,l=a===0?-1:1,c=as(o,0,.095),h=as(o,.095,.24),u=r==="buff",d=i.arms[a],f=i.elbows[a],g=l*Ft(u?.28:.57,-.56,c);t.rotation.y=Ft(t.rotation.y,g,s),t.rotation.x+=s*Ft(-.1,.24,c),t.rotation.z+=l*s*Ft(.14,-.12,c),i.head.rotation.y=Ft(i.head.rotation.y,-g*.85,s),zl.set(l*Ft(.94,.36-.68*h,c),Ft(u?-.45:.58,.55-.82*h,c),Ft(-.29,.93,c)),qu.setFromUnitVectors(T0,zl.normalize()),zl.set(l*Ft(.13,-.16-.38*h,c),Ft(u?.75:1,.37-.76*h,c),Ft(u?.56:-.3,1,c)),A0.setFromUnitVectors(T0,zl.normalize()),d.quaternion.slerp(qu,s),f.quaternion.slerp(qu.invert().multiply(A0),s);let v=i.arms[1-a];if(v.rotation.x=Ft(v.rotation.x,Ft(-1.13,.25,c),s),v.rotation.z=Ft(v.rotation.z,-l*Ft(.58,.26,c),s),!n)for(let[p,m]of i.legs.entries()){let T=p!==a;m.rotation.x+=s*(T?-.25:.24),m.rotation.z+=s*(p===0?-.22:.22),m.userData.knee.rotation.x+=s*(T?.38:.15)}}function E0(i,t,e,s,n){let r=Math.hypot(e,s),o=Math.hypot(r,n),a=ce.clamp(o,Math.abs(ks-Zr)+.001,ks+Zr-.001),l=Math.acos(ce.clamp((ks**2+a**2-Zr**2)/(2*ks*a),-1,1));i.rotation.order="ZXY",i.rotation.z=Math.atan2(e,-s),i.rotation.x=Math.atan2(-n,r)-l,t.rotation.x=Math.acos(ce.clamp((a**2-ks**2-Zr**2)/(2*ks*Zr),-1,1))}function C0(i){let t=new Kt;t.position.y=Xu;for(let g of[...i.body.children])i.legs.includes(g)||(g.position.y-=Xu,t.add(g));i.body.add(t);let e=0,s=0,n=0,r=0,o=-1,a=i.legs.map(g=>({x:g.position.x,z:g.position.z})),l=0,c=0,h=null,u=new Kt,d=new Go(.06),f=new Se({color:16765503});for(let g=0;g<3;g++){let v=new Vt(d,f),p=g*Math.PI*2/3;v.position.set(Math.cos(p)*.34,0,Math.sin(p)*.34),u.add(v)}return u.position.y=.48,u.visible=!1,i.head.add(u),function(v,p,m,T=0,S=0,y=!1,x=null,_=null,w=null){let E=x?.gait,b=Math.sin(x?.yaw??0),M=Math.cos(x?.yaw??0),C=E?E.dx*b+E.dz*M:0,R=E?E.dx*M-E.dz*b:0,A=E&&p>.1&&!x.airborne&&!y&&!S;o=y?(o<0?0:o)+v:-1,y&&(p=0,m=!1,T=0,S=0),u.visible=y&&o<2.8,i.body.rotation.y=0,i.body.rotation.z=0,i.head.rotation.z=0;let I=1-Math.exp(-12*v);e=Ft(e,p>.1?1:0,I),s=Ft(s,x?.running&&p>.1&&!y&&!S?1:0,I),n=Ft(n,m?1:0,I),r+=v;let P=Math.sin((E?.phase??0)*Math.PI),L=Math.sin(r*2.5),N=.25*n,O=ce.smoothstep(S,.07,.44)*(1-ce.smoothstep(S,.49,1)),G=Math.min(1,T*2),J=P*P*Ft(.013,.039,s),ct=Ft(.535,.53,s)+J,ut=Ft(A?ct:Ft(Xu,ct,e),.39,n)-.22*O;t.position.y=ut+L*.006*(1-e);let Pt=1-Math.exp(-8*v);l=Ft(l,-R*e*.11,Pt),t.rotation.x=Ft(Ft(.14*e,.91,s),.55,n)+.96*O,t.rotation.z=l*(1-O),t.rotation.y=P*.12*e*(1-s)*(1-n)*(1-O),i.head.rotation.x=-t.rotation.x*Ft(.7,.93,s),i.head.rotation.y=-t.rotation.y+Math.sin(r*.9)*.35*n*(1-e);for(let rt=0;rt<2;rt++){let xt=rt===0?-1:1,V=i.legs[rt],K=i.arms[rt],mt=V.userData.knee;if(K.rotation.y=0,i.elbows&&i.elbows[rt].rotation.set(0,0,0),V.position.set(a[rt].x,ut,a[rt].z),V.rotation.order="ZXY",V.rotation.x=Ft(-.25*n,rt===0?-.52:.32,G)+(rt===0?-.18:.23)*O,V.rotation.z=xt*(N+.12*O),mt&&(mt.rotation.x=.12+1*n+.5*G+.55*O),E&&mt&&e>.01&&!x.airborne&&!y&&!S){let _t=lf(E.phase,rt),{stance:wt,step:B,lift:j}=E.style,Q=cf(E.style),W=Q-_t*B,nt=w0;if(_t>=wt){let at=(_t-wt)/(2-wt);W=Ft(-Q,Q,ce.smoothstep(at,.12,.88)),nt+=j*Math.sin(at*Math.PI)**1.35}let yt=A?1:e,ft=Ft(ut-ks-Zr+.002,nt,yt);E0(V,mt,R*W*yt,ft-ut,C*W*yt)}let vt=P*-xt*(C<-.05?-1:1)*.83*e,dt=Ft(vt,.84+.05*vt,s);K.rotation.x=Ft(dt,-1.1+vt*.2,n)-.54*G-(rt===0?1.58:.72)*O,K.rotation.z=xt*(Ft(.08+L*.02,.05,n)+.2*G)+(rt===0?.42*O:0)}if(y||_||S)c=0,h=null;else{w&&(h=w);let rt=w?1-as(w.age,.2,Yu):0;c=Ft(c,rt,1-Math.exp(-24*v)),h&&c>.002&&_b(i,t,h,c,p>.1||T>0)}if(_){let{strike:rt,follow:xt,weight:V,advance:K}=_,mt=i.legs[0],vt=i.legs[1],dt=mt.userData.knee,_t=vt.userData.knee,wt=Ft(.49,.57,rt);t.position.y=Ft(t.position.y,wt,V),t.rotation.x=Ft(t.rotation.x,Ft(.24,-.38,rt)+.16*xt,V),t.rotation.y=Ft(t.rotation.y,Ft(.51,-.65,rt),V),t.rotation.z=Ft(t.rotation.z,Ft(.25,.42,rt),V),i.head.rotation.x=Ft(i.head.rotation.x,Ft(.05,.52,rt),V),i.head.rotation.y=Ft(i.head.rotation.y,-t.rotation.y*.86,V);for(let W of i.legs)W.position.y=Ft(W.position.y,wt,V);let B=mt.rotation.x,j=mt.rotation.z,Q=dt.rotation.x;E0(mt,dt,-.06,w0-wt,.39-K),mt.rotation.x=Ft(B,mt.rotation.x,V),mt.rotation.z=Ft(j,mt.rotation.z,V),dt.rotation.x=Ft(Q,dt.rotation.x,V),vt.rotation.x=Ft(vt.rotation.x,Ft(.61,-1.23,rt)+.32*xt,V),vt.rotation.z=Ft(vt.rotation.z,Ft(.4,-.09,rt),V),_t.rotation.x=Ft(_t.rotation.x,Ft(1.95,.2,rt)+.42*xt,V),i.arms[0].rotation.x=Ft(i.arms[0].rotation.x,Ft(-.62,.33,rt),V),i.arms[1].rotation.x=Ft(i.arms[1].rotation.x,Ft(.66,-.54,rt),V),i.arms[0].rotation.z=Ft(i.arms[0].rotation.z,-Ft(.84,1.4,rt),V),i.arms[1].rotation.z=Ft(i.arms[1].rotation.z,Ft(1.25,.72,rt),V)}if(y){let rt=dt=>ce.smoothstep(dt,0,1),xt=Math.min(o/1.4,1),V=ce.clamp((o-1.4)/.35,0,1),K=V*V,mt=rt(o/.2)*(1-V),vt=rt((o-1.75)/.8);i.body.rotation.y=Math.PI*6*(1-(1-xt)**2),i.body.rotation.z=Math.sin(o*9)*.16*xt*mt,i.head.rotation.z=Ft(Math.sin(o*7)*.28,.2,vt),u.rotation.y=o*6,t.position.y=Ft(t.position.y,.13,K),t.rotation.x=Ft(t.rotation.x,-.3,K),i.head.rotation.x=Ft(Ft(i.head.rotation.x,.5,K),-.22,mt),i.legs.forEach((dt,_t)=>{let wt=_t===0?-1:1;dt.position.y=t.position.y,dt.rotation.x=Ft(dt.rotation.x,-1.5,K),dt.rotation.z=Ft(dt.rotation.z,wt*.18,K),dt.scale.y=1,dt.userData.knee&&(dt.userData.knee.rotation.x=Ft(dt.userData.knee.rotation.x,.5,K))}),i.arms.forEach((dt,_t)=>{let wt=_t===0?-1:1;dt.rotation.z=Ft(Ft(dt.rotation.z,wt*1.1,mt),wt*.35,K),dt.rotation.x=Ft(Ft(dt.rotation.x,0,mt),.75,K)}),i.arms[1].rotation.z=Ft(i.arms[1].rotation.z,2.7,mt)}}}var Si=220,zs=128,R0=new Map,I0=0,Hl=i=>(Math.ceil(i*10)/10).toFixed(1).replace(".",",")+" dtk";function jr(i,t,e,s,n,r,o){let a=Math.min(6,s/2,n/2),l=t+s,c=e+n;i.beginPath(),i.moveTo(t+a,e),i.arcTo(l,e,l,c,a),i.arcTo(l,c,t,c,a),i.arcTo(t,c,t,e,a),i.arcTo(t,e,l,e,a),i.closePath(),i.fillStyle=r,i.fill(),o&&(i.strokeStyle=o,i.stroke())}function Ku(i,t,e,s,n,r,o){let a=bf(t,e),l=R0.get(a);if(l||(l=new Image,l.onload=()=>{I0++},l.src=a,R0.set(a,l)),l.naturalWidth){let c=Math.min(r/l.naturalWidth,o/l.naturalHeight),h=l.naturalWidth*c,u=l.naturalHeight*c;i.drawImage(l,s+(r-h)/2,n+(o-u)/2,h,u)}else{jr(i,s+1,n+1,r-2,o-2,"#e3c08b"),i.font="bold 10px system-ui",i.fillStyle="#21372c";let c=Mf(t,e);i.fillText(c,s+(r-i.measureText(c).width)/2,n+o/2,r)}}var Qu=class{constructor(t,e){this.canvas=document.createElement("canvas"),this.canvas.width=Si*2,this.canvas.height=zs*2,this.ctx=this.canvas.getContext("2d"),this.ctx.scale(2,2),this.ctx.textBaseline="middle",this.texture=new hn(this.canvas),this.texture.colorSpace=de,this.texture.generateMipmaps=!1,this.texture.minFilter=Ke,this.sprite=new Wn(new Gn({map:this.texture,transparent:!0,fog:!1,depthWrite:!1,toneMapped:!1})),this.sprite.name=e,this.sprite.center.set(.5,0),this.sprite.renderOrder=8,this.sprite.visible=!1,t.add(this.sprite)}paint({title:t,button:e,keys:s,cursor:n=0,next:r=-1,hint:o,lift:a,warning:l,progress:c},h){let u=c==null?null:Math.round(ce.clamp(c,0,1)*24)/24,d=[t,e,s,n,r,o,a,l,u,h,I0].join("|");if(d===this.signature)return;this.signature=d;let f=this.ctx;f.clearRect(0,0,Si,zs);let g=e==="space"?38:23;f.font="bold 14px system-ui";let v=f.measureText(t).width+(e?g+6:0);f.font="11px system-ui";let p=o?f.measureText(o).width:0,m=Math.min(Si-6,Math.ceil(22+Math.max(v,p,s?170:0))),T=30+(s?36:0)+(o?17:0)+(u==null?0:9)+(a?24:0),S=(Si-m)/2,y=zs-8,x=y-T;this.anchorToTop=zs-x,jr(f,S,x,m,T,"#20382ff5",l?"#ffc3a3":"#ecd6a5"),f.beginPath(),f.moveTo(Si/2-5,y-1),f.lineTo(Si/2,y+6),f.lineTo(Si/2+5,y-1),f.fillStyle="#ecd6a5",f.fill();let _=x+15,w=S+11;if(e&&(Ku(f,e,h,w,_-11,g,22),w+=g+6),f.font="bold 14px system-ui",f.fillStyle="#fff4d8",f.fillText(t,w,_,S+m-11-w),_+=15,s){let E=h?43:34,b=(Si-s.length*E)/2;s.forEach((M,C)=>{let R=b+C*E+2;C===r?jr(f,R,_+2,E-4,28,"#9a6a35","#ffe3a5"):C<n&&jr(f,R,_+2,E-4,28,"#4c7357"),Ku(f,vf[M][h?0:1],h,R+2,_+4,E-8,24)}),_+=36}o&&(f.font="11px system-ui",f.fillStyle=l?"#ffccb1":"#fff2d2",f.fillText(o,S+11,_+5,m-22),_+=17),u!=null&&(jr(f,S+11,_,m-22,4,"#526955"),u>0&&jr(f,S+11,_,(m-22)*u,4,"#f2c574"),_+=9),a&&(Ku(f,h?"k":"dpad-down",h,S+11,_-1,20,20),f.font="bold 11px system-ui",f.fillStyle="#fff0a8",f.fillText("Angkat kaleng",S+36,_+9)),this.texture.needsUpdate=!0}};function vb(i,t){let e=i,s=e.row===e.rows.length,n=e.cooldown>0&&!e.error,r=e.rows[n?e.row-1:e.row],o="Tekan berurutan dari kiri",a;return e.error?o=e.error+" \xB7 Ulangi baris":e.cooldown?(o="Tunggu "+Hl(e.cooldown),a=1-e.cooldown/e.cooldownTotal):e.cursor&&(o="Sisa waktu "+Hl(e.remaining),a=e.remaining/_f(r.length)),{title:s?"Piramida lengkap":n?"Baris "+e.row+" terpasang":"Susun baris "+(e.row+1)+"/"+e.rows.length,keys:r,cursor:n?r.length:e.cursor,next:e.cooldown?-1:e.cursor,hint:o,lift:t,warning:!!e.error,progress:a}}var Gl=class{constructor(t){this.scene=t,this.cards=new Map,this.visibleCards=[],this.cameraPoint=new k}hide(){for(let t of this.visibleCards)t.sprite.visible=!1;this.visibleCards.length=0}show(t,e,s,n,r,o,a,l,c=0){if(this.hide(),e.caught||r<=c)return;let h=e.id===t.guard,u=o?"space":"cross",d,f;if(h&&t.stackCarry?d=t.canPlaceStack(e)?{title:"Taruh kaleng",button:o?"k":"dpad-down"}:{title:"Cari tempat lapang"}:h&&t.withinStackReach(e,t.stackBuildRadius)?(!e.jumpLeft&&!e.ballPickup||t.assembly.cooldown)&&(d=vb(t.assembly,t.canLiftStack(e))):!h&&t.phase==="hunt"&&!e.jumpLeft&&t.withinStackReach(e,df.kickReachM)?d=e.kick?{title:"Tendang \xB7 "+Hl($s(e)-e.kick),progress:e.kick/$s(e)}:{title:"Tendang kaleng",button:u,hint:"Tahan tombol"}:l&&Math.hypot(a.x-e.x,a.z-e.z)<=Kr(e,1/0)&&(d={title:"Kaleng ditendang",hint:"Sisa "+Hl($s(l)-l.kick),warning:!0}),h&&e.ballPickup?f={title:"Mengambil bola",progress:Qr(e,t.time)}:t.canTakeBall(e)&&(f={title:"Ambil bola",button:u}),!(!d&&!f)){if(s.updateMatrixWorld(),d){let g=t.stackCarry?a.y+1.08:.95+t.stack*.09;this.place(e.id+"-cans",a.x,g,a.z,d,s,n,r,o,c)}if(f){let g=e.ballPickup??t.ball,v=s.matrixWorld.elements[0],p=s.matrixWorld.elements[2],T=.8*((g.x-e.x)*v+(g.z-e.z)*p<0?-1:1);this.place(e.id+"-ball",g.x+v*T,.82,g.z+p*T,f,s,n,r,o,c)}}}place(t,e,s,n,r,o,a,l,c,h){let u=-this.cameraPoint.set(e,s,n).applyMatrix4(o.matrixWorldInverse).z;if(u<=o.near)return;let d=this.cards.get(t);d||(d=new Qu(this.scene,"interaction-"+t),this.cards.set(t,d)),d.paint(r,c);let f=2*Math.tan(ce.degToRad(o.fov/2))*u/l,g=f*Math.min(1,(a-8)/Si,l/220,(l-h)/zs);if(r.keys){let v=(l/2-4)*f;this.cameraPoint.y=Math.min(this.cameraPoint.y,v-zs*g)}if(h){let v=(l/2-h)*f;this.cameraPoint.y=Math.min(this.cameraPoint.y,v-d.anchorToTop*g)}d.sprite.material.depthTest=!r.keys,d.sprite.position.copy(this.cameraPoint.applyMatrix4(o.matrixWorld)),d.sprite.scale.set(Si*g,zs*g,1),d.sprite.visible=!0,d.sprite.updateMatrixWorld(),this.visibleCards.push(d)}};var{lerp:Vs,smoothstep:P0}=ce,bb={kampung:{x:0,z:0,yaw:.13},kebun:{x:0,z:1,yaw:.32},dpr:{x:.8,z:16,yaw:.1}},tf=[1.15,.84,.61],Mb=[15646296,14082264,12419171],D0=[16760149,14776418,16771250,8501912,10266837];function Hs(i,t,e=0,s=0,n=0){let r=new Vt(i,t);return r.position.set(e,s,n),r.castShadow=r.receiveShadow=!0,r}function Sb(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#fff1cd",e.font="900 88px system-ui",e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,68);let s=new hn(t);return s.colorSpace=de,new Vt(new He(.41,.41),new Se({map:s,transparent:!0}))}function wb(i){let t=new Kt,e=tf[i-1],s=new Oe({color:16772304,roughness:.83}),n=new Oe({color:Mb[i-1],roughness:.55}),r=new Oe({color:3691333,roughness:.72}),o=new Qn().moveTo(-.65,-.6).lineTo(.65,-.6).lineTo(.65,.6).lineTo(-.65,.6).closePath(),a=Hs(new Ss(o,{depth:e-.13,bevelEnabled:!0,bevelThickness:.055,bevelSize:.06,bevelSegments:2,steps:1}),s,0,.06);a.rotation.x=-Math.PI/2,t.add(a,Hs(new Qe(1.43,.055,1.32),n,0,e-.025));let l=Hs(new qe(.225,.225,.035,32),r,0,e*.48,.665);l.rotation.x=Math.PI/2;let c=Sb(i);return c.position.set(0,e*.48,.686),t.add(l,c),t}function Tb(){let i=new Kt,t=new Oe({color:16762192,roughness:.27,metalness:.38}),e=new Oe({color:7951172,roughness:.68}),s=[[0,.04],[.075,.04],[.067,.14],[.1,.19],[.15,.24],[.196,.34],[.208,.44],[.195,.46],[.178,.44],[.164,.35],[.115,.25],[0,.22]],n=new ws(s.map(([r,o])=>new St(r,o)),32);i.add(Hs(n,t),Hs(new qe(.14,.18,.075,24),e,0,.005),Hs(new qe(.095,.14,.038,24),t,0,.058));for(let r of[-1,1]){let o=new vr(new k(r*.187,.403,0),new k(r*.41,.443,0),new k(r*.28,.195,0),new k(r*.112,.228,0));i.add(Hs(new Wo(o,16,.023,8),t))}return i}function Ab(){let i=new Qn().moveTo(-.106,-.105).quadraticCurveTo(0,-.155,.106,-.105).bezierCurveTo(.087,-.217,-.087,-.217,-.106,-.105),t=new Qn().moveTo(-.087,-.116).quadraticCurveTo(0,-.146,.087,-.116).quadraticCurveTo(0,-.193,-.087,-.116),e=new Kt;return e.add(new Vt(new Mr(i),new Oe({color:6368815})),new Vt(new Mr(t).translate(0,0,.002),new Oe({color:16773592}))),e.position.z=.285,e}var Wl=class{constructor(){this.group=new Kt,this.group.name="awards-podium",this.steps=[1,2,3].map(wb),this.cup=Tb(),this.smile=Ab(),this.pose=new _e,this.grip=new k,this.confetti=new ln(new He(.095,.14),new Se({side:Le}),44),this.confetti.frustumCulled=!1,this.confetti.instanceMatrix.setUsage(Hi);for(let t=0;t<this.confetti.count;t++)this.confetti.setColorAt(t,new Rt(D0[t%D0.length]))}show(t,e,s){this.location=bb[s.id];let{x:n,z:r}=this.location;this.group.position.set(n,0,r);let o=t.filter(({place:l})=>l<=3),a=o.length===4?[-.79,-2.42,.84,2.47]:[0,-1.65,1.65];return this.actors=o.map(({p:l,place:c},h)=>{let u=e[l.id],d=this.steps[c-1].clone(),f=c===1?this.cup.clone():null,g=this.smile.clone();return d.position.set(a[h],0,0),this.group.add(d),u.head.add(g),f&&this.group.add(f),{model:u,step:d,trophy:f,face:g,place:c}}),this.group.add(this.confetti),this.actors.map(({model:l})=>l)}hide(){for(let{face:t}of this.actors)t.removeFromParent();this.actors=[],this.group.clear()}animate(t,e,s,n){let{x:r,z:o,yaw:a}=this.location,l=P0(s,0,5),c=a+(n?0:Vs(.13,-.09,l)),h=n?9:Vs(10,8.85,l),u=this.actors.length>3?8.1:6.4,d=Math.max(.33,u/(2*h*e));t.fov=ce.radToDeg(2*Math.atan(d)),t.position.set(r+h*Math.sin(c),3.55,o+h*Math.cos(c)),t.lookAt(r,1.43,o);for(let[f,{model:g,step:v,trophy:p,place:m}]of this.actors.entries()){let T=n?1:P0(s,.22+f*.12,.94+f*.12),S=n?0:Math.sin(s*5.2+f),y=Math.max(0,s-.95-f*.06)*.94%1,x=p&&!n&&y<.53?.34*Math.sin(Math.PI*y/.53):0,_=tf[m-1]*Vs(.72,1,T);if(v.scale.y=_/tf[m-1],g.g.position.set(r+v.position.x,_+x,o),g.g.rotation.y=Math.atan2(t.position.x-g.g.position.x,t.position.z-o),g.body.scale.y=1+x*.17,g.animate(n?1:.075,0,!1,x),g.head.rotation.z=S*(p?-.09:.045),p)g.arms[1].rotation.set(-.38,0,Vs(.7,2.5,T)+S*.085),g.arms[0].rotation.set(-.26,0,Vs(-.18,-2.15,T)+S*.19),g.g.updateMatrixWorld(!0),p.position.copy(g.arms[1].localToWorld(this.grip.set(0,-.42,.045))),p.position.x-=r,p.position.z-=o,p.rotation.set(.06,g.g.rotation.y,-.12+S*.08);else{let w=n?.32:.28+.24*Math.sin(s*7+f);g.arms[0].rotation.set(-1.04,0,Vs(-.1,w,T)),g.arms[1].rotation.set(-1.04,0,Vs(.1,-w,T))}}if(this.confetti.visible=!n&&s>.7&&s<5,!!this.confetti.visible){for(let f=0;f<this.confetti.count;f++){let g=s-.68-f%19*.065,v=f*2.399,p=3.5+Math.sin(v)*.7+g*(1.25-g*.54);this.pose.position.set(Math.cos(v)*(2.1+g*.42),p,Math.sin(v)*1.45+.73),this.pose.rotation.set(v+g*4,g*2.6,v-g*3.2),this.pose.scale.setScalar(g>0&&p>.12?.9:0),this.pose.updateMatrix(),this.confetti.setMatrixAt(f,this.pose.matrix)}this.confetti.instanceMatrix.needsUpdate=!0}}};var nf=(i,t,e)=>new k(i,t,e),Eb=nf(0,-1,0),wi=(i,t,e)=>i+(t-i)*e,Gs={buff:"#68edc2",nerf:"#ff946c"},W0={buff:new Rt(Gs.buff),nerf:new Rt(Gs.nerf)},Cb=new Rt("#56c9ff"),Rb=new Rt("#c38aff"),L0=8,Ib=.28,ef=4,U0={soil:"#d1a87e",boards:"#e4c49f",cement:"#e6dbe6"},F0=.86,N0=()=>Math.min(devicePixelRatio||1,1.5);function Pb(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d");for(let[e,s,n,r]of[[30,35,23,.79],[43,34,16,.57],[32,23,16,.68],[17,38,14,.53]]){let o=t.createRadialGradient(e,s,n*.19,e,s,n);o.addColorStop(0,"rgba(255,255,255,"+r+")"),o.addColorStop(.54,"rgba(255,255,255,"+r*.45+")"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(e-n,s-n,n*2,n*2)}return new hn(i)}function B0(i,t,e){let s=new He(t,e).translate(0,e/2,0),n=new Se({transparent:!0,depthWrite:!1,alphaTest:.01,toneMapped:!1});n.onBeforeCompile=o=>{o.vertexShader=`varying vec2 beamUv;
${o.vertexShader.replace("#include <project_vertex>",`
      beamUv = uv;
      vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, transformed.y, 0.0, 1.0);
      mvPosition.x += transformed.x;
      gl_Position = projectionMatrix * mvPosition;
    `)}`,o.fragmentShader=`varying vec2 beamUv;
${o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float side = abs(beamUv.x * 2.0 - 1.0) / mix(1.0, 0.64, beamUv.y);
      float halo = 1.0 - smoothstep(0.1, 1.0, side);
      float core = 1.0 - smoothstep(0.05, 0.32, side);
      float foot = (1.0 - smoothstep(0.0, 0.12, beamUv.y)) * halo;
      float fade = 1.0 - smoothstep(0.66, 1.0, beamUv.y);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), 0.76 * core);
      diffuseColor.a *= min(0.96, 0.58 * halo + 0.51 * core + 0.20 * foot) * fade;
    `)}`};let r=new ln(s,n,i);return r.setColorAt(0,W0.buff),r.instanceMatrix.setUsage(Hi),r.instanceColor.setUsage(Hi),r.frustumCulled=!1,r.renderOrder=-1,r.count=0,r.visible=!1,r}function Db(){let i=document.createElement("canvas"),t=128;i.width=i.height=t*2;let e=i.getContext("2d"),s=e.createRadialGradient(t,t,0,t,t,t);for(let[a,l]of[[0,"#86e4d408"],[.76,"#93eed920"],[.84,"#5bc8bb48"],[.87,"#205f6299"],[.893,"#ddfff1f5"],[.914,"#8cebd5bf"],[.95,"#a3ffea35"],[1,"#6bd6c800"]])s.addColorStop(a,l);e.fillStyle=s,e.fillRect(0,0,i.width,i.height);let n=new hn(i);n.colorSpace=de;let r=2/.893,o=new Vt(new He(r,r).rotateX(-Math.PI/2),new Se({map:n,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.renderOrder=-1,o.visible=!1,o}function Lb(){let i=Fn("#879fff",{detail:.55,prints:.65,scale:6,shine:.44,wax:1,boil:0});i.transparent=!0,i.depthWrite=!1,i.emissive.set("#394d9c"),i.emissiveIntensity=.35;let t=i.onBeforeCompile;return i.onBeforeCompile=e=>{t(e),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float shieldFacing = dot(normalize(nonPerturbedNormal), normalize(vViewPosition));
      float shieldRim = 1.0 - smoothstep(0.02, 0.68, shieldFacing);
      outgoingLight = mix(outgoingLight, vec3(0.56, 0.78, 1.0), shieldRim * 0.78);
      diffuseColor.a *= mix(0.24, 1.0, shieldRim) * smoothstep(0.0, 0.075, vClayPos.y);
      #include <opaque_fragment>
    `)},i.customProgramCacheKey=()=>"clay-shield",i}function Ub(i){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d");e.fillStyle="#203a30",e.beginPath(),e.arc(48,48,42,0,Math.PI*2),e.fill(),e.strokeStyle=Gs[i],e.lineWidth=6,e.stroke(),e.fillStyle=Gs[i],e.fillRect(23,43,50,10),i==="buff"&&e.fillRect(43,23,10,50);let s=new hn(t);return s.colorSpace=de,new Gn({map:s,depthWrite:!1})}function O0(i,t,e){let s=yf(t,e);i.position.set(s.x,s.y,s.z),i.lookAt(s.x+s.dx,s.y+s.dy,s.z+s.dz),i.fov=63}function k0(i,t){let e=i.stackSite;return t.id===i.guard&&!i.stackCarry&&i.withinStackReach(t,i.stackBuildRadius)?e:null}function z0(i,t,e,{obstruction:s},n=null){let r=t.yaw+(n?.yaw??0),o=Math.max(-.42,Math.min(.42,t.pitch+(n?.pitch??0))),a=Math.sin(r),l=Math.cos(r),c=t.crouched,h=t.crouched?2.45:4.25,u=t.x-a*h,d=t.z-l*h,f=t.elevation*.65,g=(c?.84:1.5)+f,v=(e?4.5:c?1.35:3)+f,p=Math.max(.05,Math.min(1,s(t.x,t.z,g,u,d,v,.13)-.035));i.position.set(wi(t.x,u,p),wi(g,v,p),wi(t.z,d,p)),i.fov=62,e?i.lookAt(e.x,.45,e.z):i.lookAt(t.x+a*1.25,(c?.65:.95)+o*5+f,t.z+l*1.25)}function V0(i,t,e,s){if(e===1)return[0,0,i,t];let n=Math.floor(i/2),r=Math.floor(t/2),o=s%2===0,a=s<2;return[o?0:n,e===2||!a?0:r,o?n:i-n,e===2?t:a?t-r:r]}function H0(i){let t=new Map,e=[];return i.traverse(s=>{if(!s.isMesh)return;let n=s.material;if(!t.has(n)){let r=n.clone();r.onBeforeCompile=n.onBeforeCompile,r.customProgramCacheKey=n.customProgramCacheKey,r.transparent=!0,r.opacity=.5,r.depthWrite=!1,t.set(n,r)}e.push({mesh:s,solid:n,ghost:t.get(n),castsShadow:s.castShadow})}),e}var G0=class{constructor(t,e=of.kampung,s=[]){this.stage=t,this.shakeLeft=0,this.shakeOpening=!1,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)"),this.r=new El({antialias:!0,powerPreference:"high-performance"}),this.maxRatio=N0(),this.ratio=this.maxRatio,this.r.setPixelRatio(this.ratio),this.resolutionTime=0,this.resolutionFrames=0,this.stableTime=0,this.upscaleDelay=0,this.r.toneMapping=jo,this.r.toneMappingExposure=1.05,t.prepend(this.r.domElement),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Zo,this.r.shadowMap.autoUpdate=!1,this.scene=new Eo,this.scene.matrixAutoUpdate=!1,this.scene.matrixWorldAutoUpdate=!1,this.interactionPrompts=new Gl(this.scene),this.scene.fog=new Ao("#e6c797",19,105),this.scene.background=new Rt("#e7cca1"),this.dustFog=new To("#d9b07b",Math.sqrt(Math.log(10))/ff),this.dustColor=new Rt("#d9b07b"),this.scene.add(new Yo("#ffe2f3",.38)),this.sky=new Er("#c6d4ff","#eea2b6",1.9),this.scene.add(this.sky),this.sun=new Cr("#fff0cf",2.5),this.sun.position.set(-11,18,10),this.scene.add(this.sun),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:.1,far:160}),this.sun.shadow.normalBias=.03,this.sun.shadow.bias=-25e-5,this.environments=new Map,this.ambientDetail=ef;let n=this.r.shadowMap.render.bind(this.r.shadowMap);this.r.shadowMap.render=(T,S,y)=>{let x=this.r.shadowMap.needsUpdate;if(x)for(let _ of this.environmentLODs)_.update(null);if(n(T,S,y),x)for(let _ of this.environmentLODs)_.update(y)};let r=new xn(.08,8,6),o=new xn(1,32,16,0,Math.PI*2,0,Math.PI/2);this.kids=[0,1,2,3].map(T=>{let S=_0(T,s[T]);S.animate=C0(S);let y=new pi(.49,.56,24);S.rings={};for(let x of["buff","nerf"]){let _=new Vt(y,new Se({color:Gs[x],side:Le}));_.rotation.x=-Math.PI/2,_.position.y=.055,_.visible=!1,S.g.add(_),S.rings[x]=_}S.aura=new Kt,S.auraMaterial=new Se({color:"#ffffff",transparent:!0,opacity:.8});for(let x=0;x<5;x++)S.aura.add(new Vt(r,S.auraMaterial));return S.g.add(S.aura),S.shield=new Vt(o,Lb()),S.shield.visible=!1,S.shield.renderOrder=2,S.g.add(S.shield),S.forms=[],S.parts=H0(S.body),S.ghost=!1,S.g.traverse(x=>{x.isMesh&&x.layers.set(T+1)}),this.scene.add(S.g),S}),this.setArena(e),this.canGroup=new Kt,this.scene.add(this.canGroup),this.stackGuide=Db(),this.scene.add(this.stackGuide),this.cans=Array.from({length:10},()=>{let T=b0();return this.canGroup.add(T),T}),this.canMotion=new Array(10).fill(1),this.wasPlaced=new Array(10).fill(!0),this.ball=S0(),this.ballGrip=new k,this.scene.add(this.ball);let a=ze(dn(Te.blend(.08,qt.ellipsoid(0,0,0,.34,.44,.34),qt.ellipsoid(0,0,0,.44,.24,.24),qt.ellipsoid(0,0,0,.24,.24,.44)),{seed:301,size:.2,amount:.015,dents:2,dentSize:.14,flats:4,bounds:[-.5,-.5,-.5,.5,.5,.5]}),[-.5,-.5,-.5,.5,.5,.5],{detail:22,ao:.6,aoReach:.15,floor:null});this.giftMaterials={},this.giftIcons={},this.giftRims={};for(let T of["buff","nerf"]){let S=Fn(Gs[T],{detail:.8,prints:.4,shine:.6,wax:1});S.emissive.set(T==="buff"?"#24745a":"#963d2b"),S.emissiveIntensity=.35,this.giftMaterials[T]=S,this.giftIcons[T]=Ub(T),this.giftRims[T]=new Se({color:Gs[T]})}this.kids.forEach((T,S)=>{let y=new Vt(a,this.giftMaterials.buff),x=new Wn(this.giftIcons.buff);x.position.y=.46,x.scale.setScalar(.64),y.add(x),y.layers.set(S+1),x.layers.set(S+1),y.visible=!1,T.g.add(y),T.handItem=y}),this.aimHands=this.kids.map(T=>T.elbows.map((S,y)=>{let x=new Kt,_=S.clone(),w=y===0?this.ball.clone():T.handItem.clone();return _.position.set(0,0,0),_.add(w),x.add(_),x.traverse(E=>{E.layers.set(0),E.castShadow=!1}),x.visible=!1,this.scene.add(x),{root:x,forearm:_,prop:w}})),this.worldShotPosition=new k,this.worldShotScale=new k;let l=new pi(.66,.8,32).rotateX(-Math.PI/2);this.gifts=Array.from({length:Yl},()=>{let T=new Vt(a,this.giftMaterials.buff),S=new Wn(this.giftIcons.buff);S.scale.setScalar(.92),S.position.y=.94,T.add(S);let y=new Vt(l,this.giftRims.buff);y.position.y=.04;let x=new Kt;return x.add(T,y),x.visible=!1,this.scene.add(x),{pickup:x,mesh:T,icon:S,rim:y}}),this.pickupBeams=B0(Yl,1.65,18),this.scene.add(this.pickupBeams),this.signalBeams=B0(this.kids.length*2,1.15,16),this.signalBeams.layers.set(L0),this.scene.add(this.signalBeams),this.beamMatrix=new ae;let c=new Bi;this.projectileIcons={};for(let[T,S]of Object.entries(ba)){if(S.kind!=="nerf"||S.activation==="direct")continue;let y=c.load(hf(T));y.colorSpace=de,this.projectileIcons[T]=new Gn({map:y,transparent:!0,depthWrite:!1})}this.itemProjectiles=Array.from({length:32},()=>{let T=new Kt,S=new Vt(a,this.giftMaterials.nerf);S.scale.setScalar(.52);let y=new Wn(this.projectileIcons.blur);return y.scale.setScalar(.56),y.position.y=.36,T.add(S,y),T.visible=!1,this.scene.add(T),{group:T,body:S,icon:y}});let h=new pi(ql-.12,ql,48).rotateX(-Math.PI/2);this.itemImpactRings=this.itemProjectiles.map(()=>{let T=new Vt(h,new Se({transparent:!0,depthWrite:!1}));return T.visible=!1,this.scene.add(T),T});let u=ze(dn(qt.sphere(0,0,0,.14),{seed:311,size:.1,amount:.018,dents:2,dentSize:.08,flats:0,bounds:[-.18,-.18,-.18,.18,.18,.18]}),[-.18,-.18,-.18,.18,.18,.18],{detail:22,ao:0,floor:null}),d=Pb();this.dust=Array.from({length:48},()=>{let T=new Gn({map:d,depthWrite:!1}),S=new Wn(T);return S.visible=!1,this.scene.add(S),{o:S,age:0,life:0,vx:0,vy:0,vz:0,size:0}}),this.dustIndex=0;let f=new Se({color:"#ffdf78"});this.sparks=Array.from({length:24},()=>{let T=new Vt(u,f);return T.visible=!1,this.scene.add(T),{o:T,t:0,vx:0,vy:0,vz:0}}),this.sparkIndex=0;let g=new xn(.075,10,8),v=new Se({color:"#fff3a8"}),p=new Se({color:"#303b30",side:tn});this.ripples=Array.from({length:12},()=>{let T=new Vt(new pi(.76,.92,24),new Se({color:"#afffe4",transparent:!0,side:Le,depthTest:!1,depthWrite:!1}));return T.layers.set(7),T.rotation.x=-Math.PI/2,T.visible=!1,this.scene.add(T),{ring:T,left:0}}),this.nextRipple=0,this.arcDots=Array.from({length:20},()=>{let T=new Vt(g,v),S=new Vt(g,p);return S.scale.setScalar(1.65),T.add(S),T.visible=!1,this.scene.add(T),T}),this.landingRing=new Vt(new pi(.28,.42,24),new Se({color:"#ffe566",side:Le})),this.landingRing.rotation.x=-Math.PI/2;let m=new Vt(new pi(.2,.5,24),new Se({color:"#303b30",side:Le}));m.position.z=-.004,this.landingRing.add(m),this.landingRing.visible=!1,this.scene.add(this.landingRing),this.cams=Array.from({length:4},()=>new Xe(55,1,.05,this.scene.fog.far)),this.cam=new Xe(43,1,.1,this.scene.fog.far),this.cam.layers.enableAll(),this.sight=new Xe(63,1,.05,75),this.v=nf(0,0,0),this.target=nf(0,0,0),this.w=0,this.h=0,this.frame=0,this.posLoop=0}setArena(t){if(this.layout===t)return;let e=this.environments.get(t);if(!e){let r=new Kt,o=y0(r,this.r.extensions.has("WEBGL_multi_draw"),t),a=[];r.traverse(l=>{l.environmentLOD&&a.push(l.environmentLOD)}),e={group:r,ambient:o,lods:a},this.environments.set(t,e)}this.layout&&this.scene.remove(this.environments.get(this.layout).group),this.scene.add(e.group),this.layout=t,this.sky.groundColor.set(e.ambient.sky.bounce),this.ambient=e.ambient,this.environmentLODs=e.lods;let s=Math.max(46,Math.ceil(t.limit*Math.SQRT2)+2),n=this.sun.shadow.camera;Object.assign(n,{left:-s,right:s,top:s,bottom:-s}),n.updateProjectionMatrix(),this.frame=0,this.kids.forEach((r,o)=>{for(let a of r.forms)r.g.remove(a.model);r.forms=Object.entries(this.ambient.camouflage).map(([a,l])=>{let c=l.clone();return c.visible=!1,c.traverse(h=>{h.isMesh&&h.layers.set(o+1)}),r.g.add(c),{type:a,model:c}})})}setLooks(t){this.kids.forEach((e,s)=>{if(e.ghost){for(let{mesh:n,solid:r,castsShadow:o}of e.parts)n.material=r,n.castShadow=o;e.ghost=!1}if(e.setLook(t[s])){for(let n of new Set(e.parts.map(r=>r.ghost)))n.dispose();e.parts=H0(e.body);for(let{mesh:n}of e.parts)n.layers.set(s+1);this.r.shadowMap.needsUpdate=!0}})}resetRipples(){this.shakeLeft=0,this.nextRipple=0;for(let t of this.ripples)t.left=0,t.ring.visible=!1;for(let t of this.dust)t.o.visible=!1}shakeThrow(t){this.reducedMotion.matches||(this.shakeOpening=t,this.shakeLeft=.28)}applyThrowShake(t){if(this.shakeLeft<=0)return;let e=1-this.shakeLeft/.28,s=.035*(1-e)**2;t.translateX(Math.sin(e*31)*s),t.translateY(Math.sin(e*23)*s*.6)}ripple(t,e){let s=this.ripples[this.nextRipple++%this.ripples.length];s.ring.position.set(t,.09,e),s.left=.65}hearingCue(t){if(t.buff?.type!=="hearing"||!this.nextRipple)return null;let{ring:e,left:s}=this.ripples[(this.nextRipple-1)%this.ripples.length];if(!s)return null;let{x:n,y:r,z:o}=e.position,a=this.project(t.id,n,r,o);if(a.z>=-1&&a.z<=1&&Math.abs(a.x)<.95&&Math.abs(a.y)<.95)return null;let l=Math.atan2(n-t.x,o-t.z)-t.yaw;return{x:50-Math.sin(l)*42,y:50-Math.cos(l)*34,opacity:s/.65}}popDust({x:t,z:e,dx:s,dz:n},r){if(this.ambientDetail<1)return;let o=this.reducedMotion.matches?1:3;for(let a=0;a<o;a++){let l=a===0?0:a===1?-.13:.14,c=.12*a,h=.85+a*.48;this.emitDust(t-s*c+n*l,.09,e-n*c-s*l,-s*h+n*l,.42,-n*h-s*l,(a===0?.44:.27)*(r==="soil"?1:.82),.46+.07*a,r)}}popStackDust({x:t,z:e},s){let n=this.layout.surfaceAt(t,e),r=this.reducedMotion.matches?4:this.ambientDetail<2?7:12,o=s==null?0:Math.sin(s)*.8,a=s==null?0:Math.cos(s)*.8;for(let l=0;l<r;l++){let c=l*2.4,h=Math.sin(c),u=Math.cos(c),d=.45+Math.random()*1.5;this.emitDust(t+h*.28,.11+Math.random()*.2,e+u*.28,h*d+o,.58+Math.random()*.5,u*d+a,.35+Math.random()*.46,.95+Math.random()*.48,n)}}emitDust(t,e,s,n,r,o,a,l,c){let h=this.dust[this.dustIndex++%this.dust.length];Object.assign(h,{age:0,life:l,vx:n,vy:r,vz:o,size:a}),h.o.position.set(t,e,s),h.o.scale.set(a,a*.73,1),h.o.material.color.set(U0[c]??U0.soil),h.o.material.rotation=Math.random()*2*Math.PI,h.o.material.opacity=F0,h.o.visible=!0}popSpark(t,e,s,n=6){for(let r=0;r<n;r++){let o=this.sparks[this.sparkIndex++%this.sparks.length],a=r/n*Math.PI*2+Math.random()*.5,l=1.8+Math.random()*2.4;o.t=.38,o.vx=Math.cos(a)*l,o.vy=2+Math.random()*2.2,o.vz=Math.sin(a)*l,o.o.position.set(t,e,s),o.o.scale.setScalar(.55),o.o.visible=!0}}project(t,e,s,n){return this.v.set(e,s,n).project(t<0?this.cam:this.cams[t])}occluded(t,e,s,n){let r=this.cams[t].position;return this.layout.obstruction(r.x,r.z,r.y,e,n,s)<1}visible(t,e,s,n=!1){let r=s.humans.indexOf(t.id),[,,o,a]=V0(this.stage.clientWidth,this.stage.clientHeight,s.humans.length,r),l=this.sight;l.aspect=o/Math.max(1,a),t.aiming||n?O0(l,t,s.time):z0(l,t,k0(s,t),this.layout),l.updateProjectionMatrix(),l.updateMatrixWorld();let c=gf(e);return(n?[c*.68,c*.9,c*.4]:[e.crouched?.78:1.35]).some(u=>{let d=u+e.elevation,f=this.v.set(e.x,d,e.z).project(l);return Math.abs(f.z)<=1&&Math.abs(f.x)<=1&&Math.abs(f.y)<=1&&this.layout.obstruction(l.position.x,l.position.z,l.position.y,e.x,e.z,d)===1})}viewport(t,e,s,n,r,o=!1){t.aspect=n/r,t.updateProjectionMatrix(),this.r.setViewport(e,s,n,r),this.r.setScissor(e,s,n,r),t.updateMatrixWorld(),this.ambient.steam.show(t,r*this.ratio);for(let c of this.environmentLODs)c.update(t);let{fog:a,background:l}=this.scene;o&&(this.scene.fog=this.dustFog,this.scene.background=this.dustFog.color,this.ambient.sky.mesh.visible=!1),this.r.render(this.scene,t),o&&(this.ambient.sky.mesh.visible=!0),this.scene.fog=a,this.scene.background=l}showPickupBeams(t,e){let s=this.pickupBeams,n=Kr(e,1/0),r=0;for(let o of t.pickups)t.canCollectPickup(e,o)&&((e.x-o.x)**2+(e.z-o.z)**2>n**2||(s.setMatrixAt(r,this.beamMatrix.makeTranslation(o.x,.18,o.z)),s.setColorAt(r,W0[o.kind]),r++));s.count=r,s.visible=r>0,r&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}showSignalBeams(t){let e=this.signalBeams,s=0;if(t&&(t.combatActive||t.phase==="stack")){let n=t.players[t.guard],r=Kr(n,1/0),o=({x:a,z:l},c)=>{(a-n.x)**2+(l-n.z)**2>r**2||(e.setMatrixAt(s,this.beamMatrix.makeTranslation(a,.08,l)),e.setColorAt(s++,c))};for(let a of t.players)a.whistleMarker?.until>t.time&&o(a.whistleMarker,Cb),!a.caught&&!Ma(a)&&a.nerf?.type==="hiccup"&&o(a,Rb)}e.count=s,e.visible=s>0,s&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}adjustResolution(t,e,s){s!==4&&(this.ambientDetail=ef);let n=N0(),r=this.ratio;if(n!==this.maxRatio&&(r=n,this.maxRatio=n),!t)this.resolutionTime=this.resolutionFrames=this.stableTime=0;else if(e>0&&(this.resolutionTime+=e,this.resolutionFrames++,this.upscaleDelay=Math.max(0,this.upscaleDelay-e),this.resolutionTime>=.6)){let o=this.resolutionTime/this.resolutionFrames;o>.0185?(s===4&&this.ambientDetail>0?this.ambientDetail--:r=Math.max(Math.min(n,.85),r-.15),this.upscaleDelay=6,this.stableTime=0):(this.stableTime=o<=.0172?this.stableTime+this.resolutionTime:0,this.stableTime>=2.4&&this.upscaleDelay===0&&(r<n||this.ambientDetail<ef)&&(r<n?r=Math.min(n,r+.15):this.ambientDetail++,this.stableTime=0)),this.resolutionTime=this.resolutionFrames=0}Math.abs(r-this.ratio)>.001&&(this.ratio=r,this.r.setPixelRatio(r))}startPodium(t){this.podium??(this.podium=new Wl),this.interactionPrompts.hide();let e=this.podium.show(t,this.kids,this.layout),s=new Set([this.environments.get(this.layout).group,...e.map(n=>n.g)]);this.podiumHidden=this.scene.children.filter(n=>n.visible&&!n.isLight&&!s.has(n));for(let n of this.podiumHidden)n.visible=!1;for(let n of e){n.g.visible=n.body.visible=!0;for(let{model:r}of n.forms)r.visible=!1;for(let r of Object.values(n.rings))r.visible=!1;if(n.aura.visible=n.shield.visible=n.handItem.visible=!1,n.ghost){for(let{mesh:r,solid:o,castsShadow:a}of n.parts)r.material=o,r.castShadow=a;n.ghost=!1}}this.scene.add(this.podium.group),this.r.shadowMap.needsUpdate=!0}endPodium(){if(this.podiumHidden){for(let t of this.podiumHidden)t.visible=!0;this.podiumHidden=null,this.podium.hide(),this.podium.group.removeFromParent(),this.r.shadowMap.needsUpdate=!0}}drawPodium(t,e){var r;let s=this.stage.clientWidth,n=this.stage.clientHeight;s<1||n<1||(this.resize(s,n),this.lightArena(Math.min(.74,(t.round+t.time/t.duration)/4)),this.ambient.beacon&&(this.ambient.beacon.visible=!1),this.podium.animate(this.cam,s/n,e,this.reducedMotion.matches),this.scene.updateMatrixWorld(),this.r.setScissorTest(!1),(r=this.r.shadowMap).needsUpdate||(r.needsUpdate=this.frame++%5===0),this.viewport(this.cam,0,0,s,n))}gripPosition(t,e){let s=e===0?.37:.3;return this.kids[t].elbows[e].localToWorld(this.ballGrip.set(0,-s,.045))}releaseFromHand(t,e,s,n){let r=Vl(n);r<1&&t.lerp(this.gripPosition(e,s),1-r)}showAimHand(t,e,s,n){let r=Ju(s,e);if(!r||Zl(e))return null;let o=r.kind==="ball"?0:1,{root:a,forearm:l,prop:c}=this.aimHands[e.id][o],h=o===0?1:-1,u=ce.smoothstep(r.age,0,.095),d=ce.smoothstep(r.age,.095,.24);a.position.set(h*.29*Math.min(n,1.5),-.4+.045*u,-.66).applyQuaternion(t.quaternion).add(t.position),a.quaternion.copy(t.quaternion),a.scale.setScalar(.56),l.quaternion.setFromUnitVectors(Eb,this.v.set(-h*(.2+.42*u),.98-.46*u-.3*d,-.15-.82*u).normalize()),c.position.set(0,o===0?-.37:-.3,.045);let f=r.kind==="buff";if(c.visible=r.age<0||f,c.scale.setScalar(.78),o===1){let v=f?ce.smoothstep(r.age,.055,.41):0;c.scale.setScalar(.4*(1-v)),c.position.y-=Math.sin(v*Math.PI)*.42,c.material=this.giftMaterials[f?"buff":"nerf"],c.children[0].material=this.giftIcons[f?"buff":"nerf"]}a.visible=!0,a.updateMatrixWorld(!0);let g=null;if(!f&&r.age>=0&&Vl(r.age)<1){let v;if(o===0&&s.ball.mode==="flight")g=this.ball,v=s.ball;else if(o===1){let p=s.itemShots.findIndex(m=>m.owner===e.id&&m.releasedAt===e.handAction.at);p>=0&&(g=this.itemProjectiles[p].group,v=s.itemShots[p])}if(g){this.worldShotPosition.copy(g.position),this.worldShotScale.copy(g.scale);let p=Vl(r.age);g.position.set(v.x,v.y,v.z).lerp(c.getWorldPosition(this.ballGrip),1-p);let m=a.scale.x*c.scale.x/(o===0?1:this.itemProjectiles[0].body.scale.x);g.scale.setScalar(wi(m,1,p)),g.updateMatrixWorld(!0)}}return{root:a,shot:g}}resize(t,e){t===this.w&&e===this.h||(this.r.setSize(t,e,!1),this.w=t,this.h=e)}lightArena(t,e=!1){this.sun.position.set(-12-9*t,21-16*t,10+t*5).multiplyScalar(2.4),this.sun.intensity=2.45-t*.8,this.sky.intensity=1.9-.9*t,this.ambient.sky.update(t,this.sun,this.scene,e),this.scene.fog.color.copy(this.scene.background),this.dustFog.color.copy(this.scene.background).lerp(this.dustColor,.72);let s=Math.max(0,(t-.62)/.38);for(let n of this.ambient.lights)n.bulbMat.emissiveIntensity=.35+s*1.4,n.haloMat.opacity=s*.72}draw(t,e,s,n=[],r=[],o=null){let a=this.stage.clientWidth,l=this.stage.clientHeight;if(a<1||l<1)return;this.interactionPrompts.hide(),this.adjustResolution(e==="play"&&!t?.paused,s,t?.humans.length),this.resize(a,l),this.posLoop+=s,this.shakeLeft=Math.max(0,this.shakeLeft-s);let c=this.posLoop,{crowns:h,flags:u,steam:d,beacon:f}=this.ambient;f&&(f.visible=!!t?.players.some(A=>A.monumentUntil>t.time)),h.update(c,this.ambientDetail>=3&&!this.reducedMotion.matches),u.update(c,this.ambientDetail>=2&&!this.reducedMotion.matches),d.update(c,this.ambientDetail>=4),Wp(Math.floor(c*12));let g=!t,v=t&&["opening","choose","last"].includes(t.phase),p=t?(t.round+t.time/t.duration)/4:.1;this.lightArena(p,v);let m=!1,T=t?.kickImpact;for(let A=0;A<4;A++){let I=t?.players[A],P=this.kids[A];P.g.visible=!0;let L=I&&T?.player===I.id&&t.time-T.time<Zu,N=I?.kick||L?null:Zl(I),O=Ma(I);P.body.visible=!N;for(let{type:_t,model:wt}of P.forms)wt.visible=_t===N;if(P.ghost!==O){P.ghost=O,m=!0;for(let{mesh:_t,solid:wt,ghost:B,castsShadow:j}of P.parts)_t.material=O?B:wt,_t.castShadow=!O&&j}for(let _t of["buff","nerf"]){let wt=P.rings[_t];wt.visible=!!I?.[_t]&&!N&&!O&&!I.caught,wt.position.y=.055-(I?.elevation??0),wt.scale.setScalar((_t==="buff"?1:1.38)+.07*Math.sin(c*6))}let G=I?.nerf?.type,J=I?.buff?.type==="shield",ct=I?Math.max(0,1-(t.time-I.shieldHitAt)/Ib):0;if(P.shield.visible=!!(I&&!I.caught&&!N&&!O&&(J||ct)),P.shield.visible){let _t=this.reducedMotion.matches?1:1+(1-ct)*.14*+!J;P.shield.scale.set(1.08*_t,(I.crouched?1.82:2.18)*_t,1.08*_t),P.shield.position.y=.025,P.shield.material.opacity=J?.68:.85*ct}if(P.aura.visible=!!(G&&!I.caught&&!N&&!O),P.aura.visible&&(P.auraMaterial.color.set(Sa[G]),P.aura.children.forEach((_t,wt)=>{let B=c*1.7+wt*Math.PI*2/5;_t.position.set(Math.cos(B)*.58,.5+(c*.6+wt*.31)%1.4,Math.sin(B)*.58)}),P.rings.nerf.material.color.set(Sa[G])),g){let _t=[[-1.65,.05,.42],[-.58,-.72,.31],[.67,-.95,.53],[1.82,.01,-.14]],[wt,B,j]=_t[A];P.g.position.set(wt,0,B),P.g.rotation.y=j+.025*Math.sin(c+A)}else P.g.position.set(I.x,I.elevation,I.z),P.g.rotation.y=v&&A===t.turn%4?Math.PI-t.openingAim:I.yaw;for(let _t of P.forms)_t.model.visible&&(_t.model.rotation.y=-P.g.rotation.y);let ut=!!I?.crouched,Pt=I?.moving&&!I.caught?I.crouched?1.5:I.running?5.9:I.aiming?2:3.7:0;P.body.scale.y=1;let rt=I?.ballPickup?Qr(I,t.time):0,xt=null;if(!v&&I&&!I.caught&&!I.jumpLeft&&(I.kick||L)){let _t=t.stackSite.x-I.x,wt=t.stackSite.z-I.z,B=L?T.distance:Math.hypot(_t,wt),j=L?T.yaw:B>.01?Math.atan2(_t,wt):I.yaw;xt=L?ju(t.time-T.time,1):ju(I.kick-$s(I),I.kick);let Q=Math.atan2(Math.sin(j-I.yaw),Math.cos(j-I.yaw));P.g.rotation.y=I.yaw+Q*xt.weight,xt.advance=(.22*xt.weight+.78*xt.lunge)*ce.clamp(B-.7,0,1.1),L&&I.moving&&(xt.advance*=.4),P.g.position.x+=Math.sin(j)*xt.advance,P.g.position.z+=Math.cos(j)*xt.advance}let V=xt?null:Ju(t,I);P.animate(s,Pt,ut,I?.elevation,rt,!!I?.caught,!g&&I?{yaw:I.yaw,gait:I.gait,running:I.running,airborne:I.jumpLeft>0}:null,xt,V);let K=P.handItem,mt=V?.kind==="buff";if(K.visible=!N&&(mt||V?.kind==="item"&&V.age<0),K.visible){let _t=mt?"buff":"nerf",wt=mt?ce.smoothstep(V.age,.055,.41):0;K.material=this.giftMaterials[_t],K.children[0].material=this.giftIcons[_t],K.position.copy(P.g.worldToLocal(this.gripPosition(A,1))),K.position.lerp(this.target.set(0,1.02,.23),wt),K.position.y+=.55*Math.sin(wt*Math.PI),K.scale.setScalar(.4*(1-wt))}if(I?.caught)continue;I?.id===t?.guard&&t?.stackCarry&&(P.arms[0].rotation.x=P.arms[1].rotation.x=-1.37);let vt=Math.max(0,Math.sin(c*1.5+A*1.8)-.6)*2.5,dt=I?.kid??A;(g||v)&&dt===0&&(P.legs[1].rotation.x-=vt*.18),!V&&(g||v)&&dt===3&&(P.body.scale.y=1-vt*.13,P.arms[0].rotation.x-=vt*.48),!V&&!xt&&dt===2&&I?.cool>7&&(P.arms[0].rotation.x=P.arms[1].rotation.x=-1.5),dt===1&&ut&&!I?.moving?P.head.rotation.z=vt*.13:P.head.rotation.z=0,P.head.rotation.y+=Math.sin(c*.85+A)*.08}let S=t?.stack??10,y=t?.stackCarry?t.players[t.guard]:null;y?(this.canGroup.position.set(y.x+.75*Math.sin(y.yaw),.9+y.elevation,y.z+.75*Math.cos(y.yaw)),this.canGroup.rotation.y=y.yaw,this.canGroup.scale.setScalar(.55)):(this.canGroup.position.set(t?.stackSite.x??0,0,t?.stackSite.z??0),this.canGroup.rotation.y=0,this.canGroup.scale.setScalar(1));let x=0;for(let A=0;A<4;A++)for(let I=0;I<4-A;I++,x++){let P=this.cans[x],L=x*2.399;if(y){P.position.set((x%5-2)*.37,0,(Math.floor(x/5)-.5)*.38),P.rotation.set(Math.PI/2,0,0);continue}let N=x<S;N!==this.wasPlaced[x]&&(this.wasPlaced[x]=N,this.canMotion[x]=0),this.canMotion[x]=Math.min(1,this.canMotion[x]+s*(N?4:2.3));let O=this.canMotion[x],G=N?1-O:O,J=T&&!N,ct=J?.86*(1+x%3*.31):0,ut=J?1-(1-G)**2:G,Pt=wi((I-(3-A)/2)*.38,Math.cos(L)*(1.1+x%3*.28),ut),rt=wi(A*.32,.185,G)+Math.sin(O*Math.PI)*(J?.95:.52),xt=wi(g?1.55:0,Math.sin(L)*1.5,ut);P.position.set(Pt+ut*Math.sin(T?.yaw??0)*ct,rt,xt+ut*Math.cos(T?.yaw??0)*ct),P.rotation.set(G*(J?1.47+2*Math.PI:1.47),0,G*L)}if(this.ball.visible=!(y&&t.ball.mode==="held"),this.ball.traverse(A=>{A.isMesh&&A.layers.set(t?.ball?.mode==="held"?t.guard+1:0)}),g)this.ball.position.set(-1.1,.245,1.72);else if(v)t.roll?(this.ball.position.set(t.roll.x,t.roll.y,t.roll.z),this.releaseFromHand(this.ball.position,t.turn%4,0,t.roll.t*wa)):t.phase==="opening"?this.ball.position.copy(this.gripPosition(t.turn%4,0)):this.ball.position.set(0,.25,0);else if(t.ball.mode==="held"){let A=t.players[t.guard],I=this.gripPosition(A.id,0);if(A.ballPickup){let P=Qr(A,t.time);I.y=Math.max(.245,I.y),this.ball.position.set(A.ballPickup.x,.245,A.ballPickup.z).lerp(I,ce.smoothstep(P,.4,.58))}else this.ball.position.copy(I)}else this.ball.position.set(t.ball.x,t.ball.mode==="flight"?t.ball.y:.24,t.ball.z),t.ball.mode==="flight"&&this.releaseFromHand(this.ball.position,t.guard,0,t.time-t.ball.releasedAt);this.ball.rotation.x=c*(t?.roll?9:.3);for(let A=0;A<this.arcDots.length;A++)this.arcDots[A].visible=!1;this.landingRing.visible=!1;let _=v?0:6;for(let A of this.arcDots)A.traverse(I=>I.layers.set(_));if(this.landingRing.layers.set(_),this.landingRing.children[0].layers.set(_),t?.phase==="opening"&&!t.roll){let A=t.players[t.turn%4].z,I=t.power,P=pf(I),L=t.openingAim,N=Math.sin(L)*P,O=A-Math.cos(L)*P,G=.55+I*1.15,J=Math.min(.5,A*.5/P);for(let ct=0;ct<this.arcDots.length;ct++){let ut=(ct+1)/this.arcDots.length*J,Pt=this.arcDots[ct];Pt.position.set(N*ut,.25+Math.sin(ut*Math.PI)*G,A+(O-A)*ut),Pt.scale.setScalar(.85-.3*ut),Pt.visible=!0}this.landingRing.position.set(N*J,.04,A+(O-A)*J),this.landingRing.scale.setScalar(1+.12*Math.sin(c*7)),this.landingRing.visible=!0}else if(t?.canThrow&&t.ball?.mode==="held"){let A=t.players[t.guard];if(A.aiming&&A.buff?.type==="focus"){let I=t.guardPower(A),P=xf(A,I,t.time),L=P.x,N=P.y,O=P.z,G=P.vy,J=.045;for(let ct=0;ct<7;ct++){let ut=L+P.vx*J,Pt=O+P.vz*J;G-=mf*J;let rt=N+G*J;if(rt<.08||this.layout.obstruction(L,O,N,ut,Pt,rt)<1)break;L=ut,N=rt,O=Pt;let xt=this.arcDots[ct];xt.position.set(L,N,O),xt.scale.setScalar(.72-.22*(ct/this.arcDots.length)),xt.visible=!0}}}for(let A=0;A<this.itemProjectiles.length;A++){let I=this.itemProjectiles[A],P=t?.itemShots[A];I.group.visible=!!P,P&&(I.group.position.set(P.x,P.y,P.z),this.releaseFromHand(I.group.position,P.owner,1,t.time-P.releasedAt),I.body.material=this.giftMaterials.nerf,I.body.rotation.set(c*6,c*4,c*2),I.icon.material=this.projectileIcons[P.type])}for(let A=0;A<this.itemImpactRings.length;A++){let I=this.itemImpactRings[A],P=t?.combatActive&&t.itemImpacts[A];I.visible=!!P,P&&(I.position.set(P.x,.08,P.z),I.material.color.set(Sa[P.type]),I.material.opacity=.9*(P.until-t.time)/uf)}for(let A=0;A<this.gifts.length;A++){let{pickup:I,mesh:P,icon:L,rim:N}=this.gifts[A],O=t?.pickups[A];if(I.visible=!!O,!O)continue;let G=.31*(O.x+O.z);P.material=this.giftMaterials[O.kind],L.material=this.giftIcons[O.kind],N.material=this.giftRims[O.kind],I.position.set(O.x,0,O.z),P.position.y=.9+.13*Math.sin(c*3+G),P.rotation.y=c*1.6+G}let w=.68+.29*Math.sin(c*1.8),E=.29*Math.cos(c*1.3+.6),b=1-Math.exp(-3.2*s);for(let A of this.dust){if(!A.o.visible)continue;A.age+=s;let I=A.age/A.life;if(I>=1){A.o.visible=!1;continue}let P=.18*Math.sin(c*4+A.o.position.z*3);A.vx=wi(A.vx,w+P,b),A.vy=wi(A.vy,.23-.34*I,b),A.vz=wi(A.vz,E-P,b),A.o.position.x+=A.vx*s,A.o.position.y=Math.max(.08,A.o.position.y+A.vy*s),A.o.position.z+=A.vz*s;let L=A.size*(1+.75*I);A.o.scale.set(L,L*(.73+.17*I),1),A.o.material.rotation+=s*P*2,A.o.material.opacity=F0*(1-I**1.4)}for(let A=0;A<this.sparks.length;A++){let I=this.sparks[A];I.o.visible&&(I.t-=s,I.vy-=9.5*s,I.o.position.x+=I.vx*s,I.o.position.y=Math.max(.04,I.o.position.y+I.vy*s),I.o.position.z+=I.vz*s,I.o.scale.setScalar(Math.max(.01,I.t*1.5)),I.t<=0&&(I.o.visible=!1))}if(this.r.setScissorTest(!0),this.r.shadowMap.needsUpdate=!t?.paused&&(this.frame++%5===0||m),this.showSignalBeams(t),g||v){if(this.pickupBeams.visible=!1,g){let A=a/l,I=A<.85?7.4:5.65;this.cam.position.set(2.5+.095*Math.sin(c*.21),2.48,I),this.cam.fov=42,this.cam.lookAt(.08,1.04,-.1)}else this.cam.fov=47,this.cam.position.set(7,25,34),this.cam.lookAt(0,.22,10.5);this.shakeOpening&&v&&this.applyThrowShake(this.cam),this.scene.updateMatrixWorld(),this.viewport(this.cam,0,0,a,l);return}let M=t.players[t.guard];for(let A of this.ripples)A.left=Math.max(0,A.left-s),A.ring.visible=!!(A.left&&M.buff?.type==="hearing"),A.ring.scale.setScalar(.35+.85*(1-A.left/.65)),A.ring.material.opacity=A.left;this.scene.updateMatrixWorld(),(t.humans.length===3||t.humans.some(A=>jl(t.players[A])))&&(this.r.setScissorTest(!1),this.r.setClearColor("#181d18"),this.r.clear(),this.r.setScissorTest(!0));let C=t.players.find(A=>A.kick>0),R=e==="play"&&!y?t.stackBuildRadius:0;R&&(this.stackGuide.position.set(t.stackSite.x,.05,t.stackSite.z),this.stackGuide.scale.setScalar(R),this.stackGuide.material.opacity=this.reducedMotion.matches?.9:.87+.09*Math.sin(c*2.8));for(let[A,I]of t.humans.entries()){let P=t.players[I];if(jl(P))continue;let L=P.caught?M:P,N=this.cams[I];if(N.layers.enableAll(),I!==t.guard&&(N.layers.disable(6),N.layers.disable(7)),L.id!==t.guard)N.layers.disable(L0);else for(let J of t.players)Ma(J)&&N.layers.disable(J.id+1);let O=V0(a,l,t.humans.length,A),G=null;if(!P.caught&&L.monumentUntil>t.time){let{x:J,z:ct}=this.layout.monument;N.layers.set(0),N.position.set(J,6.55,ct+13.8),N.lookAt(J,4.86,ct),N.fov=39}else if(L.aiming&&t.combatActive&&!(o?.seat===I&&(o.offset.active||o.offset.yaw||o.offset.pitch)))O0(N,L,t.time),N.layers.disable(L.id+1),G=this.showAimHand(N,L,t,O[2]/O[3]);else{let J=o?.seat===I&&!P.caught?o.offset:null;z0(N,L,J?null:k0(t,L),this.layout,J)}!this.shakeOpening&&I!==t.guard&&this.applyThrowShake(N),this.showPickupBeams(t,P),e==="play"&&this.interactionPrompts.show(t,P,N,O[2],O[3],!n.includes(I),this.canGroup.position,C,r[A]),this.stackGuide.visible=R>0&&I===t.guard,this.viewport(N,...O,L.nerf?.type==="blur"),G&&(G.root.visible=!1,G.shot&&(G.shot.position.copy(this.worldShotPosition),G.shot.scale.copy(this.worldShotScale),G.shot.updateMatrixWorld(!0)))}this.stackGuide.visible=!1}};export{G0 as View};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
