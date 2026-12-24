(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=`attached`,bi=1e3,Cs=1001,ed=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,ee=33778,te=33779,F=35840,I=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,L=37488,se=37489,R=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,z=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,B=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,et=36286,tt=2201,nt=2202,rt=2300,V=2301,it=2302,at=2303,ot=2400,H=2401,st=2402,ct=2500,lt=2501,ut=3200,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function St(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in yt||(yt[t]=!0,U(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:an,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new G,hn=new pn,gn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new gn,vn=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=vt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new G,rr=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Cs,i=Cs,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=rn(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x-=Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y-=Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new G,dr=new lr,fr=new G(0,0,0),pr=new G(1,1,1),mr=new G,hr=new G,gr=new G,_r=new lr,vr=new pn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new G,Cr=new pn,wr=new lr,Tr=new G,Er=new G,ei=new G,ti=new pn,ni=new G(1,0,0),ri=new G(0,1,0),ii=new G(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new yr,r=new pn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new gn}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?St(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):St(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new G(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=on(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=hi[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(an(yi.r*255,0,255))*65536+Math.round(an(yi.g*255,0,255))*256+Math.round(an(yi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=dt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=sn(gi.h,_i.h,t),r=sn(gi.s,_i.s,t),i=sn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new K;K.NAMES=hi;var t=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new G,ta=new G,na=new G,ra=new G,ia=new G,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new G,new G,new G,new G,new G,new G,new G,new G],da=new G,fa=new la,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=new G,xa=new G,Sa=new G,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new G,Ea=new W,eo=0,to=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new G,so=new G,co=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new lr,fo=new di,po=new G,mo=new la,ho=new la,go=new G,_o=new G,vo=new G,yo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)St(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)St(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new G,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.round(e*t)}},wo=new G,To=new G,Eo=new gn,es=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,as=new G,os=new G,ss=new G,cs=new W,ls=new W,us=new lr,ds=new G,fs=new G,ps=new G,ms=new W,hs=new W,gs=new W,_s=class extends di{constructor(e=new rs){if(super(),this.isSprite=!0,this.type=`Sprite`,is===void 0){is=new yo;let e=new bo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);is.setIndex([0,1,2,0,2,3]),is.setAttribute(`position`,new Co(e,3,0,!1)),is.setAttribute(`uv`,new Co(e,2,3,!1))}this.geometry=is,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&St(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),os.setFromMatrixScale(this.matrixWorld),us.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vs(ds.set(-.5,-.5,0),ss,a,os,r,i),vs(fs.set(.5,-.5,0),ss,a,os,r,i),vs(ps.set(.5,.5,0),ss,a,os,r,i),ms.set(0,0),hs.set(1,0),gs.set(1,1);let o=e.ray.intersectTriangle(ds,fs,ps,!1,as);if(o===null&&(vs(fs.set(-.5,.5,0),ss,a,os,r,i),hs.set(0,1),(o=e.ray.intersectTriangle(ds,ps,fs,!1,as))===null))return;let s=e.ray.origin.distanceTo(as);s<e.near||s>e.far||t.push({distance:s,point:as.clone(),uv:ca.getInterpolation(as,ds,fs,ps,ms,hs,gs,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vs(e,t,n,r,i,a){cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ls.copy(cs):(ls.x=a*cs.x-i*cs.y,ls.y=i*cs.x+a*cs.y),e.copy(t),e.x+=ls.x,e.y+=ls.y,e.applyMatrix4(us)}var ys=new G,bs=new G,xs=new G,Ss=new G,n=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bs.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(bs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=Ss.dot(this.direction),s=-Ss.dot(xs),c=Ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bs).addScaledVector(xs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),r=ys.dot(ys)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*re-ae*ne,L=F*ae-I*ie,se=ne*I-re*F;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let R=oe+L+se;if(R===0)return null;let ce=te*(oe*D+L*A+se*N);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},q=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ws=new lr,Ts=new n,Es=new co,ec=new G,tc=new G,nc=new G,rc=new G,ic=new G,ac=new G,oc=new G,sc=new W,cc=new W,lc=new W,uc=new ir,dc=new ir,fc=new G,pc=new G,J=class extends di{constructor(e=new yo,t=new q){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){dc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(uc.fromBufferAttribute(a[e],t),o?dc.addScaledVector(uc,r):dc.addScaledVector(uc.sub(n),r))}n.add(dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Ts.copy(e.ray).recast(e.near),Es.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Es,ec)===null||Ts.origin.distanceToSquared(ec)>(e.far-e.near)**2)||(ws.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(ws),(n.boundingBox===null||Ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,tc),e.getVertexAttribute(`position`,c,nc),e.getVertexAttribute(`position`,l,rc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;pc.copy(s),pc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pc);return c<n.near||c>n.far?null:{distance:c,point:pc.clone(),object:e}}(e,t,n,r,tc,nc,rc,fc);if(u){let t=new G;ca.getBarycoord(fc,tc,nc,rc,t),i&&(e.getVertexAttribute(`uv`,s,sc),e.getVertexAttribute(`uv`,c,cc),e.getVertexAttribute(`uv`,l,lc),u.uv=new W().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,sc),e.getVertexAttribute(`uv1`,c,cc),e.getVertexAttribute(`uv1`,l,lc),u.uv1=new W().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ic),e.getVertexAttribute(`normal`,c,ac),e.getVertexAttribute(`normal`,l,oc),u.normal=new G().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ca.getNormal(tc,nc,rc,n.normal),u.face=n,u.barycoord=t}return u}var hc=new ir,gc=new ir,_c=new ir,vc=new ir,yc=new ir,bc=new G,xc=new co,Sc=new lr,Cc=new n,wc=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=cr,this.bindMatrix=new lr,this.bindMatrixInverse=new lr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new la),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingSphere.expandByPoint(bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(r),e.ray.intersectsSphere(xc)!==!1&&(Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc),this.boundingBox===null||Cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(yc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yc),n.x=yc.x,n.y=yc.y,n.z=yc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gc.fromBufferAttribute(r.attributes.skinIndex,e),_c.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hc.copy(t),t.set(0,0,0,0)):(hc.set(t.x,t.y,t.z,1),t.set(0,0,0)),hc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_c.getComponent(e);if(r!==0){let i=gc.getComponent(e);vc.copy(hc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(vc,r)}}return t.isVector4&&(t.w=hc.w),t.applyMatrix4(this.bindMatrixInverse)}},Tc=class extends di{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ec=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},el=new lr,tl=new lr,nl=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new lr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new lr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tl;el.multiplyMatrices(i,t[r]),el.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ec(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new Tc),this.bones.push(i),this.boneInverses.push(new lr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rl=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},il=new lr,al=new lr,ol=[],sl=new la,cl=new lr,ll=new J,ul=new co,dl=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),sl.copy(e.boundingBox).applyMatrix4(il),this.boundingBox.union(sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),ul.copy(e.boundingSphere).applyMatrix4(il),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,il),al.multiplyMatrices(n,il),ll.matrixWorld=al,ll.raycast(e,ol);for(let e=0,n=ol.length;e<n;e++){let n=ol[e];n.instanceId=i,n.object=this,t.push(n)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fl=new co,pl=new W(.5,.5),ml=new G,hl=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fl)}intersectsSprite(e){return fl.center.set(0,0,0),fl.radius=.7071067811865476+pl.distanceTo(e.center),fl.applyMatrix4(e.matrixWorld),this.intersectsSphere(fl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gl=new lr,_l=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hl),n[e].setFromProjectionMatrix(gl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vl=class extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new G,bl=new G,xl=new lr,Sl=new n,Cl=new co,wl=new G,Tl=new G,El=class extends di{constructor(e=new yo,t=new vl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yl.fromBufferAttribute(t,e-1),bl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yl.distanceTo(bl);e.setAttribute(`lineDistance`,new io(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=i,e.ray.intersectsSphere(Cl)===!1)return;xl.copy(r).invert(),Sl.copy(e.ray).applyMatrix4(xl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=eu(this,e,Sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=eu(this,e,Sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=eu(this,e,Sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=eu(this,e,Sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yl.fromBufferAttribute(s,i),bl.fromBufferAttribute(s,a),n.distanceSqToSegment(yl,bl,wl,Tl)>r)return;wl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wl);if(!(c<t.near||c>t.far))return{distance:c,point:Tl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var tu=new G,nu=new G,ru=class extends El{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)tu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+tu.distanceTo(nu);e.setAttribute(`lineDistance`,new io(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},iu=class extends El{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},au=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ou=new lr,su=new n,cu=new co,lu=new G,uu=class extends di{constructor(e=new yo,t=new au){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(r),cu.radius+=i,e.ray.intersectsSphere(cu)===!1)return;ou.copy(r).invert(),su.copy(e.ray).applyMatrix4(ou);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);lu.fromBufferAttribute(l,n),du(lu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)lu.fromBufferAttribute(l,a),du(lu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function du(e,t,n,r,i,a,o){let s=su.distanceSqToPoint(e);if(s<n){let n=new G;su.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fu=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pu=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mu=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hu=class extends mu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_u=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vu=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yu=class e extends vu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bu=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new io(i,3)),this.setAttribute(`normal`,new io(i.slice(),3)),this.setAttribute(`uv`,new io(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xu=class e extends bu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cu=class e extends yo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new io(s,3)),this.setAttribute(`normal`,new io(c,3)),this.setAttribute(`uv`,new io(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wu=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tu=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Eu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(td(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(td(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=Eu(e[n]);for(let e in r)t[e]=r[e]}return t}function td(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var rd={clone:Eu,merge:r},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,od=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sd=class extends od{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cd=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ld=class extends cd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ud=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dd=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function md(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function hd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var gd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_d=class extends gd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case H:i=e,o=2*t-n;break;case st:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case H:a=e,s=2*n-t;break;case st:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bd=class extends gd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cd(n,t,g,y,r);i[p]=xd(x,o,_,b,m)}return i}};function xd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fd(t,this.TimeBufferType),this.values=fd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fd(e.times,Array),values:fd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pd(e.settings)&&(n.settings={inTangents:fd(e.settings.inTangents,Array),outTangents:fd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case V:t=this.InterpolantFactoryMethodLinear;break;case it:t=this.InterpolantFactoryMethodSmooth;break;case at:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return V;case this.InterpolantFactoryMethodSmooth:return it;case this.InterpolantFactoryMethodBezier:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pd(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pd(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(St(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(St(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){St(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){St(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){St(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===it,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wd.prototype.ValueTypeName=``,wd.prototype.TimeBufferType=Float32Array,wd.prototype.ValueBufferType=Float32Array,wd.prototype.DefaultInterpolation=V;var ef=class extends wd{constructor(e,t,n){super(e,t,n)}};ef.prototype.ValueTypeName=`bool`,ef.prototype.ValueBufferType=Array,ef.prototype.DefaultInterpolation=rt,ef.prototype.InterpolantFactoryMethodLinear=void 0,ef.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`color`;var nf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`number`;var rf=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},af=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}};af.prototype.ValueTypeName=`quaternion`,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends wd{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`string`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=rt,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`vector`;var cf=class{constructor(e=``,t=-1,n=[],r=ct){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(lf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(wd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=md(o);o=hd(o,1,c),s=hd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new nf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return nf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return sf;case`color`:return tf;case`quaternion`:return af;case`bool`:case`boolean`:return ef;case`string`:return of}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),pd(e.settings)&&(n.settings={inTangents:fd(e.settings.inTangents,Float32Array),outTangents:fd(e.settings.outTangents,Float32Array)}),n}var uf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(df(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!df(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function df(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ff=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},pf=class{constructor(e){this.manager=e===void 0?ff:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var mf={},hf=class extends Error{constructor(e,t){super(e),this.response=t}},gf=class extends pf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=uf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(mf[e]!==void 0){mf[e].push({onLoad:t,onProgress:n,onError:r});return}mf[e]=[],mf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&U(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=mf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new hf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{uf.add(`file:${e}`,t);let n=mf[e];delete mf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=mf[e];if(n===void 0)throw this.manager.itemError(e),t;delete mf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_f=new WeakMap,vf=class extends pf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_f.get(a);e===void 0&&(e=[],_f.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=_f.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_f.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),uf.remove(`image:${e}`);let n=_f.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_f.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),uf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},yf=class extends pf{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Ec,o=new gf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?St(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new Ec;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?Cs:t.wrapS,e.wrapT=t.wrapT===void 0?Cs:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},bf=class extends pf{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new vf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},xf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sf=class extends xf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cf=new lr,wf=new G,Tf=new G,Ef=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ep=new G,tp=new pn,np=new G,rp=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ep,tp,np),np.x===1&&np.y===1&&np.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ep,tp,np.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ep,tp,np),np.x===1&&np.y===1&&np.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ep,tp,np.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ip=new G,ap=new W,op=new W,sp=class extends rp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ip.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ip.x,ip.y).multiplyScalar(-e/ip.z),ip.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ip.x,ip.y).multiplyScalar(-e/ip.z)}getViewSize(e,t){return this.getViewBounds(e,ap,op),t.subVectors(op,ap)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cp=class extends Ef{constructor(){super(new sp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lp=class extends xf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new cp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},up=class extends Ef{constructor(){super(new sp(90,1,.5,500)),this.isPointLightShadow=!0}},dp=class extends xf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new up}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fp=class extends rp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pp=class extends Ef{constructor(){super(new fp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mp=class extends xf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new pp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gp=new WeakMap,_p=class extends pf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&U(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&U(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{gp.has(a)===!0?(r&&r(gp.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return uf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),gp.set(s,t),uf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});uf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vp=-90,yp=1,bp=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sp(vp,yp,e,t);r.layers=this.layers,this.add(r);let i=new sp(vp,yp,e,t);i.layers=this.layers,this.add(i);let a=new sp(vp,yp,e,t);a.layers=this.layers,this.add(a);let o=new sp(vp,yp,e,t);o.layers=this.layers,this.add(o);let s=new sp(vp,yp,e,t);s.layers=this.layers,this.add(s);let c=new sp(vp,yp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xp=class extends sp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cp.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cp(){this._document.hidden===!1&&this.reset()}var wp=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){pn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;pn.multiplyQuaternionsFlat(e,a,e,t,e,n),pn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Tp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ep=`[^\\[\\]\\.:\\/]`,em=`((?:WC+[\\/:])*)`.replace(`WC`,Ep),tm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ep),nm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ep),rm=RegExp(`^`+em+`([^\\[\\]:\\/]+)?`+tm+nm+`$`),im=[`material`,`materials`,`bones`,`map`],am=[`__proto__`,`constructor`,`prototype`],om=class{constructor(e,t,n){let r=n||sm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tp,``)}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);im.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(am.includes(r)||am.includes(n.objectIndex)||am.includes(i)||am.includes(a)){St(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){St(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){St(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){St(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){St(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){St(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){St(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){St(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){St(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){St(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){St(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){St(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sm.Composite=om,sm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sm.prototype.GetterByBindingType=[sm.prototype._getValue_direct,sm.prototype._getValue_array,sm.prototype._getValue_arrayElement,sm.prototype._getValue_toArray],sm.prototype.SetterByBindingTypeAndVersioning=[[sm.prototype._setValue_direct,sm.prototype._setValue_direct_setNeedsUpdate,sm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_array,sm.prototype._setValue_array_setNeedsUpdate,sm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_arrayElement,sm.prototype._setValue_arrayElement_setNeedsUpdate,sm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sm.prototype._setValue_fromArray,sm.prototype._setValue_fromArray_setNeedsUpdate,sm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cm=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ot,endingEnd:ot};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case lt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case ct:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===nt;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=H,r.endingEnd=H):(r.endingStart=e?this.zeroSlopeAtStart?H:ot:st,r.endingEnd=t?this.zeroSlopeAtEnd?H:ot:st),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},lm=new Float32Array(1),um=class extends Tt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new wp(sm.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new vd(new Float32Array(2),new Float32Array(2),1,lm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?cf.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?ct:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new cm(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?cf.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var dm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),fm=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&U(`DataUtils.toHalfFloat(): Value out of range.`),e=an(e,-65504,65504),dm.floatView[0]=e;let t=dm.uint32View[0],n=t>>23&511;return dm.baseTable[n]+((t&8388607)>>dm.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return dm.uint32View[0]=dm.mantissaTable[dm.offsetTable[t]+(e&1023)]+dm.exponentTable[t],dm.floatView[0]}(e)}};function pm(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case L:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case R:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case z:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case B:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var gm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_m=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _u(5,5,5),i=new od({name:`CubemapFromEquirect`,uniforms:Eu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new bp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bp(1,10,null),this._boxMesh=new J(new _u(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ym(e,t,n){return new _m(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ft,depthBuffer:n})}function bm(e,t,n){return new od({name:e,uniforms:t,vertexShader:gm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xm(e){return bm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sm(e){return bm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,wm=256,Tm=512,Em=class{constructor(e){this._cubeMapGenerator=new vm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),Cm),o=Math.min(2*a,wm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ym(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),wm),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ym(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},eh={basic:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:gm.meshbasic_vert,fragmentShader:gm.meshbasic_frag},lambert:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:gm.meshlambert_vert,fragmentShader:gm.meshlambert_frag},phong:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gm.meshphong_vert,fragmentShader:gm.meshphong_frag},standard:{uniforms:r([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag},toon:{uniforms:r([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new K(0)}}]),vertexShader:gm.meshtoon_vert,fragmentShader:gm.meshtoon_frag},matcap:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:gm.meshmatcap_vert,fragmentShader:gm.meshmatcap_frag},points:{uniforms:r([Y.points,Y.fog]),vertexShader:gm.points_vert,fragmentShader:gm.points_frag},dashed:{uniforms:r([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gm.linedashed_vert,fragmentShader:gm.linedashed_frag},depth:{uniforms:r([Y.common,Y.displacementmap]),vertexShader:gm.depth_vert,fragmentShader:gm.depth_frag},normal:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:gm.meshnormal_vert,fragmentShader:gm.meshnormal_frag},sprite:{uniforms:r([Y.sprite,Y.fog]),vertexShader:gm.sprite_vert,fragmentShader:gm.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gm.background_vert,fragmentShader:gm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:gm.backgroundCube_vert,fragmentShader:gm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gm.cube_vert,fragmentShader:gm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gm.equirect_vert,fragmentShader:gm.equirect_frag},distance:{uniforms:r([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gm.distance_vert,fragmentShader:gm.distance_frag},shadow:{uniforms:r([Y.lights,Y.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:gm.shadow_vert,fragmentShader:gm.shadow_frag}};eh.physical={uniforms:r([eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag};var th={r:0,b:0,g:0},nh=new lr,rh=new gn;rh.set(-1,0,0,0,1,0,0,0,1);function ih(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(th,nd(e)),n.buffers.color.setClear(th.r,th.g,th.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new _u(1,1,1),new od({name:`BackgroundCubeMaterial`,uniforms:Eu(eh.backgroundCube.uniforms),vertexShader:eh.backgroundCube.vertexShader,fragmentShader:eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rh),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new Su(2,2),new od({name:`BackgroundMaterial`,uniforms:Eu(eh.background.uniforms),vertexShader:eh.background.vertexShader,fragmentShader:eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ah(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function oh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ch(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lh=256,uh=3,dh=20,fh=256,ph=16,mh=3,hh=new G,gh=new K,_h=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gh));let h=new bp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-uh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`),this._integrationMaterial=bm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ph);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _m(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:St(`WebGLInfo: Unknown draw mode:`,r)}}}}function Ch(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Th={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eh(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new fp(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new mu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Th[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eg=new rr,tg=new mu(1,1),ng=new hu(1),rg=new sr,ig=new e,ag=new fu,og=[],sg=[],cg=new Float32Array(16),lg=new Float32Array(9),ug=new Float32Array(4);function dg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=og[i];if(a===void 0&&(a=new Float32Array(i),og[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mg(e,t){let n=sg[t];n===void 0&&(n=new Int32Array(t),sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2fv(this.addr,t),pg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fg(n,t))return;e.uniform3fv(this.addr,t),pg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4fv(this.addr,t),pg(n,t)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;ug.set(r),e.uniformMatrix2fv(this.addr,!1,ug),pg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;lg.set(r),e.uniformMatrix3fv(this.addr,!1,lg),pg(n,r)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;cg.set(r),e.uniformMatrix4fv(this.addr,!1,cg),pg(n,r)}}function Sg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2iv(this.addr,t),pg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3iv(this.addr,t),pg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4iv(this.addr,t),pg(n,t)}}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2uiv(this.addr,t),pg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3uiv(this.addr,t),pg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4uiv(this.addr,t),pg(n,t)}}function r_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg,n.setTexture2D(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ig,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag,n.setTextureCube(t||a,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rg,i)}function c_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let n=dg(t,this.size,2);e.uniform2fv(this.addr,n)}function u_(e,t){let n=dg(t,this.size,3);e.uniform3fv(this.addr,n)}function d_(e,t){let n=dg(t,this.size,4);e.uniform4fv(this.addr,n)}function f_(e,t){let n=dg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p_(e,t){let n=dg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m_(e,t){let n=dg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h_(e,t){e.uniform1iv(this.addr,t)}function g_(e,t){e.uniform2iv(this.addr,t)}function __(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function y_(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function S_(e,t){e.uniform4uiv(this.addr,t)}function C_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ig,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rg,a[e])}var e1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return s_}}(t.type)}},t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return h_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return x_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}(t.type)}},n1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r1=/(\w+)(\])?(\[|\.)?/g;function i1(e,t){e.seq.push(t),e.map[t.id]=t}function a1(e,t,n){let r=e.name,i=r.length;for(r1.lastIndex=0;;){let a=r1.exec(r),o=r1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i1(n,l===void 0?new e1(s,e,t):new t1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n1(s),i1(n,e)),n=e}}}var o1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c1=37297,l1=0,u1=new gn;function d1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p1=new G;function m1(e){return e!==``}function h1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function v1(e){return e.replace(_1,y1)}function y1(e,t){let n=gm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v1(n)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x1(e){return e.replace(b1,S1)}function S1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T1={302:`ENVMAP_MODE_REFRACTION`},E1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(g+=`
`)):(h=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m1).join(`
`),g=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f1[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gm.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(u1,bn.workingColorSpace,e);let t=`mat3( ${u1.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(p1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p1.x.toFixed(4)}, ${p1.y.toFixed(4)}, ${p1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m1).join(`
`)),o=v1(o),o=h1(o,n),o=g1(o,n),s=v1(s),s=h1(s,n),s=g1(s,n),o=x1(o),s=x1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s1(i,i.VERTEX_SHADER,v),x=s1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d1(i,b,`vertex`),n=d1(i,x,`fragment`);St(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t0=0,n0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r0(e),t.set(e,n)),n}},r0=class{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}};function i0(e,t,n,r,i,a){let o=new br,s=new n0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,z=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,B=le&&!!i.clearcoatRoughnessMap,ve=ue&&!!i.diffuseRoughnessMap,ye=z&&!!i.iridescenceMap,be=z&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=me&&!!i.transmissionMap,et=me&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,V=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ot.length-1:null,envMapSize:I?ot[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:R,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:B,diffuseRoughness:ue,diffuseRoughnessMap:ve,dispersion:de,retroreflection:fe,iridescence:z,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:me,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:V,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eh[t];n=rd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o0),r.length>1&&r.sort(t||s0),i.length>1&&i.sort(t||s0)}}}function l0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c0,e.set(t,[i])):n>=r.length?(i=new c0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var d0=0;function f0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p0(e){let t=new u0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m0(e){let t=new p0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m0(e),t.set(n,[a])):r>=i.length?(a=new m0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`,v0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],y0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],b0=new lr,x0=new G,S0=new G;function C0(e,t,n){let r=new hl,a=new W,o=new W,c=new ir,l=new ud,u=new dd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new od({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new J(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new mu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new _m(a.x),p.map.depthTexture=new hu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new mu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x0.setFromMatrixPosition(d.matrixWorld),e.position.copy(x0),S0.copy(e.position),S0.add(v0[t]),e.up.copy(y0[t]),e.lookAt(S0),e.updateMatrixWorld(),n.makeTranslation(-x0.x,-x0.y,-x0.z),b0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(b0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new ir().fromArray(ee),I=new ir().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:St(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:St(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:St(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:St(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){St(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){St(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T0(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new W,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):vt(`canvas`)}function w(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function P(e){te(e.target)}function ee(e){F(e.target)}function te(e){e.removeEventListener(`dispose`,P),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function F(t){t.removeEventListener(`dispose`,ee),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ne=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=R(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ge(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[bi]:e.REPEAT,[Cs]:e.CLAMP_TO_EDGE,[ed]:e.MIRRORED_REPEAT},oe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),M(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=R(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ge(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=pm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=pm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,me(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);he(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=me(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function z(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(u.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):St(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ne;return e>=u.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&z(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee),M(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&he(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&z(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):te(t))}b.clear(),_.clear()}}function E0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,nv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new od({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Su(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rv=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new nv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new W,k=null,A=null,j=new sp;j.viewport=new ir;let M=new sp;M.viewport=new ir;let N=[j,M],P=new xp,ee=null,te=null;function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new mu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ie=null,ae=new mm;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new sp,o.layers.enable(n),o.viewport=new ir,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new gu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},iv=new lr,av=new gn;av.set(-1,0,0,0,1,0,0,0,1);function ov(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(av),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lv=null,uv=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([M,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=dt;let L=0,se=0,R=null,ce=-1,le=null,ue=new ir,de=new ir,fe=null,z=new K(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,B=null,ve=new ir(0,0,me,he),ye=new ir(0,0,me,he),be=!1,xe=new hl,Se=new _l,Ce=!1,we=!1,Te=new lr,Ee=new G,et=new ir,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return R===null?ge:1}let V=n;function it(e,n){return t.getContext(e,n)}let at,ot,H,st,ct,lt,ut,ft,pt,mt,ht,gt,yt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),V===null){let t=`webgl2`;if((V=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),St(`WebGLRenderer: `+e.message),e}function on(){at=new yh(V),at.init(),nn=new E0(V,at),ot=new sh(V,at,e,nn),H=new w0(V,at),ot.reversedDepthBuffer&&g&&H.buffers.depth.setReversed(!0),ie=V.createFramebuffer(),ae=V.createFramebuffer(),oe=V.createFramebuffer(),st=new Sh(V),ct=new a0,lt=new T0(V,at,H,ct,ot,nn,st),ut=new vh(I),ft=new hm(V),rn=new ah(V,ft),pt=new bh(V,ft,st,rn),mt=new wh(V,pt,ft,rn,st),Et=new Ch(V,ot,lt),Ct=new ch(ct),ht=new i0(I,ut,at,ot,rn,Ct),gt=new ov(I,ct),yt=new l0,xt=new h0(at),Tt=new ih(I,ut,H,mt,S,c),wt=new C0(I,mt,ot),an=new sv(V,st,ot,H),en=new oh(V,at,st),tn=new xh(V,at,st),st.programs=ht.programs,I.capabilities=ot,I.extensions=at,I.properties=ct,I.renderLists=yt,I.shadowMap=wt,I.state=H,I.info=st}C!==1009&&(F=new Eh(C,t.width,t.height,o,r,i));let sn=new rv(I,V);function cn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),ne=!0}function ln(){bt(`WebGLRenderer: Context Restored.`),ne=!1;let e=st.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),st.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){St(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),ct.remove(e)}(t)}function fn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ce===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){sn.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)St(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),H.viewport(ue.copy(ve).multiplyScalar(rt()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),H.scissor(de.copy(ye).multiplyScalar(rt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){H.setScissorTest(be=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=w.has(t)}if(e){let e=R.texture.type,t=T.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferuiv(V.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,V.clearBufferiv(V.COLOR,0,D))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),F!==null&&F.dispose(),Tt.dispose(),yt.dispose(),xt.dispose(),lt.dispose(),ct.dispose(),ut.dispose(),mt.dispose(),pt.dispose(),rn.dispose(),an.dispose(),ht.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,pn),sn.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=tt),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=R===null?I.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ut.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(g=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ct.get(r),x=P.state.lights;if(Ce===!0&&(we===!0||e!==le)){let t=e===le&&r.id===ce;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ct.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Cn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(H.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(V,`projectionMatrix`,e.projectionMatrix),k.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(V,Ee.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&k.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(V,`sunShadowMap`,x.state.sunShadowMap,lt),x.state.directionalShadowMap.length>0&&k.setValue(V,`directionalShadowMap`,x.state.directionalShadowMap,lt),x.state.spotShadowMap.length>0&&k.setValue(V,`spotShadowMap`,x.state.spotShadowMap,lt),x.state.pointShadowMap.length>0&&k.setValue(V,`pointShadowMap`,x.state.pointShadowMap,lt)),i.isSkinnedMesh){k.setOptional(V,i,`bindMatrix`),k.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(V,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(k.setOptional(V,i,`batchingTexture`),k.setValue(V,`batchingTexture`,i._matricesTexture,lt),k.setOptional(V,i,`batchingIdTexture`),k.setValue(V,`batchingIdTexture`,i._indirectTexture,lt),k.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(V,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Et.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(lv===null&&(lv=new Ec(cv,16,16,A,_),lv.name=`DFG_LUT`,lv.minFilter=s,lv.magFilter=s,lv.wrapS=Cs,lv.wrapT=Cs,lv.generateMipmaps=!1,lv.needsUpdate=!0),lv)),E){if(k.setValue(V,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&gt.refreshFogUniforms(j,a),gt.refreshMaterialUniforms(j,r,ge,he,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o1.upload(V,wn(b),j,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o1.upload(V,wn(b),j,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(V,`center`,i.center),k.setValue(V,`modelViewMatrix`,i.modelViewMatrix),k.setValue(V,`normalMatrix`,i.normalMatrix),k.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);H.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=pt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rn.setup(i,r,c,n,l);let g,v=en;if(l!==null&&(g=ft.get(l),(v=tn).setIndex(g)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*rt()),v.setMode(V.LINES)):v.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*rt()),i.isLineSegments?v.setMode(V.LINES):i.isLineLoop?v.setMode(V.LINE_LOOP):v.setMode(V.LINE_STRIP)}else i.isPoints?v.setMode(V.POINTS):i.isSprite&&v.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ft.get(l).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),P=xt.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),re!==null&&re.updateLights(P.state.lightsArray),we=this.localClippingEnabled,(Ce=Ct.init(this.clippingPlanes,we))===!0&&Ct.setGlobalState(this.clippingPlanes,t),re!==null&&wt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),P=te.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let W=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new mm;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=mt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,et.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,et.z,s,t)}}else a.visible&&N.push(e,i,a,n,et.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ce===!0&&Ct.setGlobalState(I.clippingPlanes,n),r&&H.viewport(ue.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(z),(pe=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),nt&&Tt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ce===!0&&Ct.setGlobalState(I.clippingPlanes,r),yn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(z,pe),p!==void 0&&(r.viewport=p),I.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=tt);let r=ct.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=ht.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,I),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){W&&W(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){W=e,sn.setAnimationLoop(e),e===null?hn.stop():hn.start()},sn.addEventListener(`sessionstart`,pn),sn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){St(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=F!==null&&(R===null||n)&&F.begin(I,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,R),P=xt.get(e,te.length),P.init(t),P.state.textureUnits=lt.getTextureUnits(),te.push(P),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,_t,t.reversedDepth),we=this.localClippingEnabled,Ce=Ct.init(this.clippingPlanes,we),N=yt.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,I.sortObjects)}gn(e,t,0,I.sortObjects),N.finish(),re!==null&&re.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(_e,B),(nt=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ct.beginShadows();let i=P.state.shadowsArray;if(wt.render(i,e,t),Ce===!0&&Ct.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);nt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(N,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),nt&&Tt.render(e),_n(N,e,t)}R!==null&&se===0&&(lt.updateMultisampleRenderTarget(R),lt.updateRenderTargetMipmap(R)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),ce=-1,le=null,te.pop(),te.length>0?(P=te[te.length-1],lt.setTextureUnits(P.state.textureUnits),Ce===!0&&Ct.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,L=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,H.viewport(ue),H.scissor(de),H.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(ve).multiplyScalar(ge).round(),de.copy(ye).multiplyScalar(ge).round(),fe=be;if(n!==0&&(r=ie),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ue),H.scissor(de),H.setScissorTest(fe),i){let r=ct.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ct.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ct.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){St(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,ae),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){L=0,se=0,R=null,H.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},dv={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},fv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},pv=new fp(-1,1,1,-1,0,1),mv=new class extends yo{constructor(){super(),this.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new io([0,2,0,0,2,0],2))}},hv=class{constructor(e){this._mesh=new J(mv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},gv=class extends fv{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof od?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rd.clone(e.uniforms),this.material=new od({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_v=class extends fv{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},vv=class extends fv{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},yv=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gv(dv),this.copyPass.material.blending=0,this.timer=new Sp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}_v!==void 0&&(r instanceof _v?n=!0:r instanceof vv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},bv=class extends fv{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},xv={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Sv=class e extends fv{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new or(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new or(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=xv;this.highPassUniforms=rd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new od({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rd.clone(dv.uniforms),this.blendMaterial=new od({uniforms:this.copyUniforms,vertexShader:dv.vertexShader,fragmentShader:dv.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new q,this._fsQuad=new hv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new od({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new od({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sv.BlurDirectionX=new W(1,0),Sv.BlurDirectionY=new W(0,1);var Cv={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new W(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};function wv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Tv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Tv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Tv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function Ev(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ey(e){let t=new Map,n=new Map,r=e.clone();return ty(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function ty(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ty(e.children[r],t.children[r],n)}var ny=class extends pf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ly(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new dy(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new xy(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new oy(e)}),this.register(function(e){return new Cy(e,ay.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cy(e,ay.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new wy(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=hp.extractUrlBase(e);a=hp.resolveURL(t,this.path)}else a=hp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new gf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ty){try{a[ay.KHR_BINARY_GLTF]=new t2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ay.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new T2(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ay.KHR_MATERIALS_UNLIT:a[t]=new sy;break;case ay.KHR_DRACO_MESH_COMPRESSION:a[t]=new n2(i,this.dracoLoader);break;case ay.KHR_TEXTURE_TRANSFORM:a[t]=new r2;break;case ay.KHR_MESH_QUANTIZATION:a[t]=new i2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ry(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function iy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ay={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},oy=class{constructor(e){this.parser=e,this.name=ay.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ft);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new mp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new dp(s),o.distance=c;break;case`spot`:o=new lp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),y2(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},sy=class{constructor(){this.name=ay.KHR_MATERIALS_UNLIT}getMaterialType(){return q}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ft),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,dt))}return Promise.all(r)}},cy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ly=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},uy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},dy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_DISPERSION}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},fy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},py=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_SHEEN}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ft)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},my=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},hy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_VOLUME}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],ft),Promise.all(r)}},gy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_IOR}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_y=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_SPECULAR}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],ft),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,dt)),Promise.all(r)}},vy=class{constructor(e){this.parser=e,this.name=ay.EXT_MATERIALS_BUMP}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},yy=class{constructor(e){this.parser=e,this.name=ay.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return iy(this.parser,e,this.name)===null?null:ld}extendMaterialParams(e,t){let n=iy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},by=class{constructor(e){this.parser=e,this.name=ay.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},xy=class{constructor(e){this.parser=e,this.name=ay.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Sy=class{constructor(e){this.parser=e,this.name=ay.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Cy=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},wy=class{constructor(e){this.name=ay.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==c2.TRIANGLES&&e.mode!==c2.TRIANGLE_STRIP&&e.mode!==c2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new lr,n=new G,a=new pn,s=new G(1,1,1),c=new dl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new rl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new yo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new rl(t.array,t.itemSize,t.normalized))}di.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ty=`glTF`,Ey=12,e2={JSON:0x4e4f534a,BIN:5130562},t2=class{constructor(e){this.name=ay.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ey),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ty)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Ey,i=new DataView(e,Ey),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===e2.JSON){let r=new Uint8Array(e,Ey+a,t);this.content=n.decode(r)}else if(r===e2.BIN){let n=Ey+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},n2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ay.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=p2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=p2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=l2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ft,n)})})}},r2=class{constructor(){this.name=ay.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},i2=class{constructor(){this.name=ay.KHR_MESH_QUANTIZATION}},a2=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},o2=new pn,s2=class extends a2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return o2.fromArray(i).normalize().toArray(i),i}},c2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},l2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},u2={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},d2={33071:Cs,33648:ed,10497:bi},f2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},p2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},m2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},h2={CUBICSPLINE:void 0,LINEAR:V,STEP:rt},g2={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function _2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new cd({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function v2(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function y2(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function b2(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function x2(e){let t,n=e.extensions&&e.extensions[ay.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+S2(n.attributes):e.indices+`:`+S2(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+S2(e.targets[n]);return t}function S2(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function C2(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var w2=new lr,T2=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ry,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new bf(this.options.manager):new _p(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return v2(i,a,r),y2(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ay.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(hp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=f2[r.type],t=l2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new to(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=f2[r.type],o=l2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new bo(f,u/s),t.cache.add(n,c)),p=new Co(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new to(f,a,d);if(r.sparse!==void 0){let t=f2.SCALAR,n=l2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new to(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=u2[n.magFilter]||1006,t.minFilter=u2[n.minFilter]||1008,t.wrapS=d2[n.wrapS]||1e3,t.wrapT=d2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new rr(e);t.needsUpdate=!0,n(t)}),t.load(hp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),y2(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ay.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ay.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ay.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new au,ns.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vl,ns.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return cd}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ay.KHR_MATERIALS_UNLIT]){let e=r[ay.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ft),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,dt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||g2.OPAQUE;if(l===g2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===g2.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==q&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==q&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==q){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],ft)}return i.emissiveTexture!==void 0&&a!==q&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,dt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),y2(n,i),t.associations.set(n,{materials:e}),i.extensions&&v2(r,n,i),n})}createUniqueName(e){let t=sm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ay.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return E2(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=x2(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ay.KHR_DRACO_MESH_COMPRESSION]?i(o):E2(new yo,o,t),o.mode===c2.TRIANGLE_STRIP?e=e.then(e=>Ev(e,1)):o.mode===c2.TRIANGLE_FAN&&(e=e.then(e=>Ev(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?_2(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===c2.TRIANGLES||u.mode===c2.TRIANGLE_STRIP||u.mode===c2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new wc(l,f):new J(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===c2.LINES)d=new ru(l,f);else if(u.mode===c2.LINE_STRIP)d=new El(l,f);else if(u.mode===c2.LINE_LOOP)d=new iu(l,f);else if(u.mode===c2.POINTS)d=new uu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&b2(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),y2(d,i),u.extensions&&v2(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&v2(r,c[0],i),c[0];let l=new fi;i.extensions&&v2(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new sp(fn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new fp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),y2(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new lr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new nl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new cf(i,void 0,l);return y2(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,w2)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Tc:t.length>1?new fi:t.length===1?t[0]:new di)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),y2(o,i),i.extensions&&v2(n,o,i),i.matrix!==void 0){let e=new lr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new fi;n.name&&(i.name=r.createUniqueName(n.name)),y2(i,n),n.extensions&&v2(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ey(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ns||e instanceof rr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(m2[i.path]===m2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),m2[i.path]){case m2.weights:c=nf;break;case m2.rotation:c=af;break;case m2.translation:case m2.scale:c=sf;break;default:c=n.itemSize===1?nf:sf}let u=r.interpolation===void 0?V:h2[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+m2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=C2(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof af?s2:a2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E2(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=p2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bn.workingColorSpace}" not supported.`),y2(e,t),function(e,t,n){let r=t.attributes,i=new la;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=C2(l2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=C2(l2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new co;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var e4=class extends yf{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=fm.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=fm.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=fm.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=fm.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:ft,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};async function t4(e,t=4,n=()=>{}){let r=new ny,i=new e4,a=new bf,o=0,s=e=>{o++,n(Math.min(100,Math.round(o/10*100)),e)},c=e=>r.loadAsync(e).catch(()=>null);function l(e,n=!0,r=bi){return new Promise((i,o)=>{a.load(e,e=>{e.wrapS=r,e.wrapT=r,e.anisotropy=t,e.colorSpace=n?dt:``,e.needsUpdate=!0,i(e)},void 0,o)})}n(5,`야경 HDRI 환경맵 로딩...`);let u=new _h(e),d=null;try{u.compileEquirectangularShader();let e=await new Promise((e,t)=>{i.load(`./assets/hdri/city_night.hdr`,e,void 0,t)}),t=e.image?.data;if(t){if(t instanceof Float32Array)for(let e=0;e<t.length;e+=4)for(let n=0;n<3;n++){let r=t[e+n];t[e+n]=r/(1+r*.45)}else if(t instanceof Uint16Array&&fm?.fromHalfFloat)for(let e=0;e<t.length;e+=4)for(let n=0;n<3;n++){let r=fm.fromHalfFloat(t[e+n]);t[e+n]=fm.toHalfFloat(r/(1+r*.45))}e.needsUpdate=!0}let n=u.fromEquirectangular(e);e.dispose(),d=n.texture}catch{let e=new xi;e.background=new K(725538);for(let[t,n,r]of[[[0,8,-14],[26,6,1],58879],[[-14,6,0],[1,8,22],0xff2e88],[[14,7,2],[1,6,20],0xffb84d]]){let i=new J(new _u(1,1,1),new q({color:r}));i.position.set(...t),i.scale.set(...n),e.add(i)}d=u.fromScene(e,.04).texture}u.dispose(),s(`야경 HDRI 완료`),n(18,`실사 3D 차량 라인업 로딩...`);let[f,p,m,h,g]=await Promise.all([r.loadAsync(`./assets/models/car_concept.glb`),c(`./assets/models/taxi.glb`),c(`./assets/models/suv.glb`),c(`./assets/models/police.glb`),c(`./assets/models/swat_van.glb`)]);s(`차량 모델 완료`),n(32,`애니메이션 캐릭터 리깅 로딩...`);let[_,v]=await Promise.all([r.loadAsync(`./assets/models/soldier.glb`),c(`./assets/models/xbot.glb`)]);s(`캐릭터 모델 완료`),n(44,`3D 무기 및 거리 에셋 로딩...`);let[y,b,x,S,C,w,T,E,D]=await Promise.all([c(`./assets/models/weapon_pistol.glb`),c(`./assets/models/weapon_smg.glb`),c(`./assets/models/weapon_shotgun.glb`),c(`./assets/props/food_stall.glb`),c(`./assets/props/traffic_light.glb`),c(`./assets/props/bench.glb`),c(`./assets/props/trashcan.glb`),c(`./assets/props/barrel.glb`),c(`./assets/props/cone.glb`)]);s(`무기 · 거리 소품 완료`),n(56,`실사 아스팔트 PBR 스캔맵 로딩...`);let[O,k,A]=await Promise.all([function(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>t(r),r.onerror=n,r.src=e})}(`./assets/pbr/asphalt_diff.jpg`),l(`./assets/pbr/asphalt_nor.jpg`,!1),l(`./assets/pbr/asphalt_rough.jpg`,!1)]),j=function(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=n.getContext(`2d`);r.drawImage(e,0,0,256,256);let i=r.getImageData(0,0,256,256),a=i.data,o=(e,t,n)=>{let r=(e%n+n)%n,i=(t%n+n)%n,a=Math.sin(r*127.1+i*311.7)*43758.5453;return a-Math.floor(a)},s=(e,t,n)=>{let r=e*n,i=t*n,a=Math.floor(r),s=Math.floor(i),c=r-a,l=i-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=o(a,s,n),p=o(a+1,s,n),m=o(a,s+1,n),h=o(a+1,s+1,n);return(f*(1-u)+p*u)*(1-d)+(m*(1-u)+h*u)*d};for(let e=0;e<256;e++){let t=e/256;for(let n=0;n<256;n++){let r=n/256,i=s(r,t,3)*.58+s(r,t,6)*.28+s(r,t,12)*.14,o=(e*256+n)*4,c=a[o]/255,l=Math.max(0,Math.min(1,(i-.34)/.36)),u=Math.round((.16+l*.36+c*.14)*255);a[o]=a[o+1]=a[o+2]=Math.max(30,Math.min(185,u)),a[o+3]=255}}r.putImageData(i,0,0);let c=new pu(n);return c.wrapS=c.wrapT=bi,c.anisotropy=t,c.colorSpace=``,c.needsUpdate=!0,c}(A.image,t),M=function(e,t,n,r){let i=document.createElement(`canvas`);i.width=512,i.height=512;let a=i.getContext(`2d`);a.drawImage(e,0,0,512,512),a.fillStyle=`rgba(9, 13, 21, 0.58)`,a.fillRect(0,0,512,512),a.fillStyle=`rgba(4, 6, 10, 0.22)`;for(let e of[.16,.32,.6,.75])a.fillRect(512*e,0,40.96,512);a.fillStyle=`rgba(218, 158, 44, 0.82)`,a.fillRect(247.808,0,4,512),a.fillRect(260.096,0,4,512),a.fillStyle=`rgba(215, 224, 234, 0.68)`;for(let e=14;e<512;e+=96)a.fillRect(130.56,e,4,46),a.fillRect(376.32,e,4,46);a.fillStyle=`rgba(200, 210, 222, 0.52)`,a.fillRect(8,0,4,512),a.fillRect(500,0,4,512),a.save(),a.fillStyle=`rgba(220, 204, 152, 0.32)`,a.font=`bold 44px "Noto Sans SC", "PingFang SC", sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`慢`,189.44,266.24),a.translate(322.56,266.24),a.rotate(Math.PI),a.fillText(`60`,0,0),a.restore();let o=new pu(i);return o.wrapS=o.wrapT=bi,o.anisotropy=r,o.colorSpace=dt,o.needsUpdate=!0,{map:o,normalMap:t,roughnessMap:n}}(O,k,j,t),N=function(e,t,n,r){let i=document.createElement(`canvas`);i.width=512,i.height=512;let a=i.getContext(`2d`);a.drawImage(e,0,0,512,512),a.fillStyle=`rgba(9, 13, 21, 0.58)`,a.fillRect(0,0,512,512);let o=428/11;a.fillStyle=`rgba(215, 224, 234, 0.65)`;for(let e=0;e<11;e++){let t=42+e*o+4,n=o*.5;a.fillRect(t,16,n,30),a.fillRect(t,466,n,30),a.fillRect(16,t,30,n),a.fillRect(466,t,30,n)}a.strokeStyle=`rgba(218, 168, 52, 0.24)`,a.lineWidth=3,a.strokeRect(153.6,153.6,204.8,204.8);let s=new pu(i);return s.wrapS=s.wrapT=bi,s.anisotropy=r,s.colorSpace=dt,s.needsUpdate=!0,{map:s,normalMap:t,roughnessMap:n}}(O,k,j,t);s(`아스팔트 PBR 완료`),n(66,`보도블록 PBR 스캔맵 로딩...`);let[P,ee,te]=await Promise.all([l(`./assets/pbr/paver_diff.jpg`,!0),l(`./assets/pbr/paver_nor.jpg`,!1),l(`./assets/pbr/paver_rough.jpg`,!1)]);for(let e of[P,ee,te])e.repeat.set(22,22);s(`보도블록 PBR 완료`),n(76,`충칭 고층 빌딩 실사 텍스처 로딩...`);let[F,I,ne,re,ie,ae]=await Promise.all([l(`./assets/textures/tower_alb.jpg`,!0),l(`./assets/textures/tower_emi.jpg`,!0),l(`./assets/textures/tower_nor.jpg`,!1),l(`./assets/textures/kowloon_alb.jpg`,!0),l(`./assets/textures/kowloon_emi.jpg`,!0),l(`./assets/textures/kowloon_nor.jpg`,!1)]);s(`빌딩 외벽 완료`),n(85,`24시 야시장 · 아케이드 · 흑시장 상가 로딩...`);let[oe,L,se,R,ce,le,ue,de,fe]=await Promise.all([l(`./assets/textures/storefront_alb.jpg`,!0),l(`./assets/textures/storefront_emi.jpg`,!0),l(`./assets/textures/storefront_nor.jpg`,!1),l(`./assets/textures/storefront2_alb.jpg`,!0).catch(()=>null),l(`./assets/textures/storefront2_emi.jpg`,!0).catch(()=>null),l(`./assets/textures/storefront2_nor.jpg`,!1).catch(()=>null),l(`./assets/textures/storefront3_alb.jpg`,!0).catch(()=>null),l(`./assets/textures/storefront3_emi.jpg`,!0).catch(()=>null),l(`./assets/textures/storefront3_nor.jpg`,!1).catch(()=>null)]),z=[{map:oe,emissiveMap:L,normalMap:se},R?{map:R,emissiveMap:ce,normalMap:le}:{map:oe,emissiveMap:L,normalMap:se},ue?{map:ue,emissiveMap:de,normalMap:fe}:{map:oe,emissiveMap:L,normalMap:se}];s(`상가 텍스처 완료`),n(94,`사이버 네온 간판 로딩...`);let[pe,me,he,ge,_e,B,ve,ye]=await Promise.all([l(`./assets/textures/billboard_alb.jpg`,!0,Cs),l(`./assets/textures/billboard_emi.jpg`,!0,Cs),l(`./assets/textures/sign_main_alb.jpg`,!0,Cs),l(`./assets/textures/sign_main_emi.jpg`,!0,Cs),l(`./assets/textures/sign_sub1_alb.jpg`,!0,Cs),l(`./assets/textures/sign_sub1_emi.jpg`,!0,Cs),l(`./assets/textures/sign_sub2_alb.jpg`,!0,Cs),l(`./assets/textures/sign_sub2_emi.jpg`,!0,Cs)]);s(`네온 간판 완료`),s(`도시 초기화 중...`);let be={};try{let e=await fetch(`./assets/custom-manifest.json`);e.ok&&(be=await e.json())}catch{}let xe={},Se=Object.keys(be);return Se.length>0&&await Promise.all(Se.map(async e=>{xe[e]=await c(be[e])})),{envMap:d,conceptGltf:xe.hypercar||f,vehicleModels:{concept:xe.hypercar||f,taxi:xe.taxi||p||f,suv:xe.suv||m||f,police:xe.police_car||h||f,swat:xe.swat||g||f},soldierGltf:xe.protagonist||_,policeCharGltf:xe.police_char||_,gangCharGltf:xe.gang||_,xbotGltf:xe.citizen_m||v,citizenFemaleGltf:xe.citizen_f||v,weapons:{pistol:y,smg:b,shotgun:x},props:{foodStall:S,trafficLight:C,bench:w,trashcan:T,barrel:E,cone:D},roadTex:M,interTex:N,sidewalkTex:{map:P,normalMap:ee,roughnessMap:te},facadeSets:[{map:F,emissiveMap:I,normalMap:ne,accent:`#38e8ff`,tint:0xd8e4f2},{map:re,emissiveMap:ie,normalMap:ae,accent:`#ff5268`,tint:0xe6dcd6},{map:F,emissiveMap:I,normalMap:ne,accent:`#5cc8ff`,tint:0xb8cee6},{map:re,emissiveMap:ie,normalMap:ae,accent:`#ffc94d`,tint:0xe2d0be},{map:F,emissiveMap:I,normalMap:ne,accent:`#00ffaa`,tint:0xbce6dc},{map:re,emissiveMap:ie,normalMap:ae,accent:`#ff5ec4`,tint:0xdac2d6}],storefrontTex:z[0],storefrontSets:z,billboards:[{map:pe,emissiveMap:me,ratio:16/9},{map:he,emissiveMap:ge,ratio:3},{map:_e,emissiveMap:B,ratio:2.56},{map:ve,emissiveMap:ye,ratio:2.56}]}}function n4(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function r4(e,{repeatX:t=1,repeatY:n=1,srgb:r=!0,anisotropy:i=4,wrap:a=bi}={}){let o=new pu(e);return o.wrapS=a,o.wrapT=a,o.repeat.set(t,n),o.anisotropy=i,o.generateMipmaps=!0,o.minFilter=l,o.magFilter=s,o.colorSpace=r?dt:``,o.needsUpdate=!0,o}function i4(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function a4(){let e=n4(128,128),t=e.getContext(`2d`),n=t.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.24,`rgba(255,255,255,0.62)`),n.addColorStop(.58,`rgba(255,255,255,0.14)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=n4(128,128),i=r.getContext(`2d`),a=i.createRadialGradient(64,64,6,64,64,58);a.addColorStop(0,`rgba(225,232,244,0.78)`),a.addColorStop(.52,`rgba(175,186,204,0.36)`),a.addColorStop(1,`rgba(140,150,170,0)`),i.fillStyle=a,i.fillRect(0,0,128,128);let o=n4(128,256),s=o.getContext(`2d`),c=s.createRadialGradient(64,224,4,64,128,145);c.addColorStop(0,`rgba(235,248,255,0.92)`),c.addColorStop(.32,`rgba(195,232,255,0.36)`),c.addColorStop(.75,`rgba(130,198,255,0.06)`),c.addColorStop(1,`rgba(100,180,255,0)`),s.fillStyle=c,s.beginPath(),s.moveTo(46,252),s.lineTo(0,10),s.lineTo(128,10),s.lineTo(82,252),s.closePath(),s.fill();let l=n4(128,128),u=l.getContext(`2d`);u.save(),u.translate(64,64);let d=(e,t,n,r)=>{u.save(),u.rotate(e);let i=u.createLinearGradient(0,0,t,0);i.addColorStop(0,`rgba(255,255,245,${r})`),i.addColorStop(.35,`rgba(255,235,180,${r*.65})`),i.addColorStop(1,`rgba(255,190,90,0)`),u.fillStyle=i,u.beginPath(),u.moveTo(0,-n),u.lineTo(t,0),u.lineTo(0,n),u.lineTo(-t*.12,0),u.closePath(),u.fill(),u.restore()};for(let e=0;e<4;e++)d(e*Math.PI*.5,62,7.5,1);for(let e=0;e<4;e++)d(e*Math.PI*.5+Math.PI*.25,42,4.5,.85);let f=u.createRadialGradient(0,0,1,0,0,24);f.addColorStop(0,`rgba(255,255,255,1)`),f.addColorStop(.45,`rgba(255,242,190,0.82)`),f.addColorStop(1,`rgba(255,190,90,0)`),u.fillStyle=f,u.beginPath(),u.arc(0,0,24,0,Math.PI*2),u.fill(),u.restore();let p=n4(128,128),m=p.getContext(`2d`),h=i4(8921);m.fillStyle=`rgba(255,255,255,0.96)`,m.beginPath(),m.arc(64,64,17,0,Math.PI*2),m.fill();for(let e=0;e<18;e++){let t=e/18*Math.PI*2+(h()-.5)*.28,n=16+h()*38,r=2.6+h()*6.2,i=64+Math.cos(t)*n,a=64+Math.sin(t)*n;m.save(),m.translate(i,a),m.rotate(t),m.globalAlpha=.72+h()*.28,m.beginPath(),m.ellipse(0,0,r*(1.2+h()*.9),r*.65,0,0,Math.PI*2),m.fill(),m.restore()}m.globalAlpha=.9;for(let e=0;e<7;e++){let e=h()*Math.PI*2,t=24+h()*34;m.strokeStyle=`rgba(255,255,255,0.85)`,m.lineWidth=2.2+h()*3,m.lineCap=`round`,m.beginPath(),m.moveTo(64+Math.cos(e)*8,64+Math.sin(e)*8),m.lineTo(64+Math.cos(e)*t,64+Math.sin(e)*t),m.stroke()}let g=n4(64,64),_=g.getContext(`2d`),v=_.createLinearGradient(0,0,0,64);v.addColorStop(0,`rgba(10,12,16,0)`),v.addColorStop(.2,`rgba(10,12,16,0.72)`),v.addColorStop(.8,`rgba(10,12,16,0.72)`),v.addColorStop(1,`rgba(10,12,16,0)`),_.fillStyle=v,_.fillRect(10,0,17,64),_.fillRect(37,0,17,64),_.fillStyle=`rgba(0,0,0,0.45)`,_.fillRect(14,4,9,56),_.fillRect(41,4,9,56);let y=n4(128,128),b=y.getContext(`2d`),x=b.createRadialGradient(64,64,8,64,64,60);x.addColorStop(0,`rgba(6,6,8,0.94)`),x.addColorStop(.45,`rgba(18,15,14,0.72)`),x.addColorStop(.75,`rgba(32,26,22,0.28)`),x.addColorStop(1,`rgba(0,0,0,0)`),b.fillStyle=x,b.fillRect(0,0,128,128);let S=i4(4412);b.fillStyle=`rgba(12,10,10,0.5)`;for(let e=0;e<16;e++){let e=S()*Math.PI*2,t=18+S()*34;b.beginPath(),b.ellipse(64+Math.cos(e)*t,64+Math.sin(e)*t,10+S()*8,4+S()*3,e,0,Math.PI*2),b.fill()}let C=n4(128,128),w=C.getContext(`2d`),T=i4(9903),E=w.createRadialGradient(64,64,4,64,64,48);E.addColorStop(0,`rgba(120,4,18,0.92)`),E.addColorStop(.65,`rgba(85,2,14,0.78)`),E.addColorStop(1,`rgba(50,0,8,0)`),w.fillStyle=E,w.beginPath(),w.arc(64,64,46,0,Math.PI*2),w.fill(),w.fillStyle=`rgba(98,3,16,0.72)`;for(let e=0;e<9;e++){let t=e/9*Math.PI*2+T()*.4,n=22+T()*24;w.beginPath(),w.ellipse(64+Math.cos(t)*n,64+Math.sin(t)*n,9+T()*9,6+T()*6,t,0,Math.PI*2),w.fill()}let D=n4(64,64),O=D.getContext(`2d`),k=O.createRadialGradient(32,32,2,32,32,24);return k.addColorStop(0,`rgba(5,5,7,0.96)`),k.addColorStop(.28,`rgba(20,18,16,0.85)`),k.addColorStop(.45,`rgba(255,140,60,0.42)`),k.addColorStop(.7,`rgba(40,36,32,0.22)`),k.addColorStop(1,`rgba(0,0,0,0)`),O.fillStyle=k,O.beginPath(),O.arc(32,32,26,0,Math.PI*2),O.fill(),{glow:r4(e,{wrap:Cs}),smoke:r4(r,{wrap:Cs}),lightCone:r4(o,{wrap:Cs}),starFlash:r4(l,{wrap:Cs}),splatter:r4(p,{wrap:Cs}),skid:r4(g,{wrap:Cs}),scorch:r4(y,{wrap:Cs}),bloodPool:r4(C,{wrap:Cs}),bulletHole:r4(D,{wrap:Cs})}}var o4=`modulepreload`,s4={},c4={},l4=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},u4=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return l4(s4,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?c4[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:o4,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete c4[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(c4[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function d4(){let e=await u4(()=>import(`./rapier-BWUkNcUJ.js`),[],import.meta.url),t=e.default||e;await t.init();let n=new t.World({x:0,y:-22,z:0}),r=n.createRigidBody(t.RigidBodyDesc.fixed());n.createCollider(t.ColliderDesc.cuboid(1400,.5,1400).setTranslation(0,-.5,0).setFriction(.75),r);let i=n.createRigidBody(t.RigidBodyDesc.fixed()),a=new Map,o=n.createCharacterController(.08);return o.enableAutostep(.35,.25,!0),o.setApplyImpulsesToDynamicBodies(!1),{RAPIER:t,world:n,addWorldBounds:function(e){let r=[[0,14,-e,e+4,14,2],[0,14,e,e+4,14,2],[-e,14,0,2,14,e+4],[e,14,0,2,14,e+4]];for(let[e,a,o,s,c,l]of r)n.createCollider(t.ColliderDesc.cuboid(s,c,l).setTranslation(e,a,o).setFriction(.1),i)},addChunkColliders:function(e,r,o){if(a.has(e))return;let s=[];for(let e of r){let r=(e.minX+e.maxX)*.5,a=(e.minZ+e.maxZ)*.5,o=Math.max(.2,(e.maxX-e.minX)*.5),c=Math.max(.2,(e.maxZ-e.minZ)*.5),l=Math.max(2,(e.maxY||20)*.5),u=n.createCollider(t.ColliderDesc.cuboid(o,l,c).setTranslation(r,l,a).setFriction(.2).setRestitution(.25),i);s.push(u)}for(let e of o){let r=Math.hypot(e.length,e.height),a=-Math.atan2(e.height,e.length),o=Math.atan2(e.dirX,e.dirZ),c=Math.cos(o*.5),l=Math.sin(o*.5),u=Math.cos(a*.5),d=Math.sin(a*.5),f={x:c*d,y:l*u,z:-l*d,w:c*u},p=n.createCollider(t.ColliderDesc.cuboid(e.width*.5,.18,r*.5).setTranslation(e.cx,e.height*.5,e.cz).setRotation(f).setFriction(.6),i);s.push(p)}a.set(e,s)},removeChunkColliders:function(e){let t=a.get(e);if(t){for(let e of t)try{n.removeCollider(e,!1)}catch{}a.delete(e)}},createVehicleBody:function(e,r,i,a,o){let s=Math.cos(a*.5),c=Math.sin(a*.5),l=t.RigidBodyDesc.dynamic().setTranslation(e,r+.55,i).setRotation({x:0,y:c,z:0,w:s}).setLinearDamping(.35).setAngularDamping(2.8).enabledRotations(!1,!0,!1),u=n.createRigidBody(l);return{body:u,collider:n.createCollider(t.ColliderDesc.cuboid(o.width*.46,.55,o.length*.46).setDensity(o.mass).setFriction(.18).setRestitution(.32),u)}},removeVehicleBody:function(e){if(e&&e.body)try{n.removeRigidBody(e.body)}catch{}},createCharacterCollider:function(e,r,i){let a=n.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(e,r+.9,i));return{body:a,collider:n.createCollider(t.ColliderDesc.capsule(.45,.42),a)}},moveCharacter:function(e,t,n,r){let i={x:t,y:n,z:r};o.computeColliderMovement(e.collider,i);let a=o.computedMovement(),s=e.body.translation(),c={x:s.x+a.x,y:s.y+a.y,z:s.z+a.z};return e.body.setNextKinematicTranslation(c),c},step:function(e){n.timestep=Math.min(.04,Math.max(.008,e)),n.step()}}}var f4={uniforms:{tDiffuse:{value:null},uExposure:{value:1.18},uContrast:{value:1.08},uSaturation:{value:1.16},uBoost:{value:0},uImpact:{value:0},uTime:{value:0},uRain:{value:1},uShadowTint:{value:[.91,.98,1.08]},uHighlightTint:{value:[1.05,1,.94]}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uBoost;
    uniform float uImpact;
    uniform float uTime;
    uniform float uRain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    varying vec2 vUv;

    float pgHash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    vec3 acesFilm(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);

      // Subtle nitro boost & combat impact radial chromatic aberration
      float ca = (0.0007 + uBoost * 0.0042 + uImpact * 0.0075) * r2;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + centered * ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - centered * ca).b;

      // Subtle falling rain-lens micro-shimmer near screen edges
      if (uRain > 0.01) {
        float edgeMask = smoothstep(0.14, 0.42, r2);
        float streak = sin(vUv.x * 165.0 + sin(uTime * 1.4 + vUv.y * 8.0)) * sin(vUv.y * 18.0 + uTime * 9.5);
        col += vec3(0.14, 0.24, 0.34) * max(0.0, streak - 0.72) * edgeMask * uRain * 0.055;
      }

      // ACES Filmic Tone Mapping
      col *= uExposure;
      col = acesFilm(col);

      // Contrast & Saturation
      col = clamp((col - 0.5) * uContrast + 0.5, 0.0, 1.0);
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, uSaturation);

      // Split-tone cinematic grade (cool cyan shadows / warm golden highlights)
      vec3 grade = mix(uShadowTint, uHighlightTint, smoothstep(0.15, 0.85, luma));
      col *= grade;

      // Smooth cinema vignette
      float vig = 1.0 - smoothstep(0.32, 0.82, r2 * 1.45);
      col *= mix(0.76, 1.0, vig);

      // Convert linear to sRGB
      col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

      // 8-bit OLED film-grain dithering in sRGB space (eliminates dark night-sky banding without shadow speckles)
      float grain = (pgHash(vUv * 512.0 + fract(uTime) * 37.0) - 0.5) * 0.009;
      col = clamp(col + grain, 0.0, 1.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `};function p4(e,t){let n=Math.floor((e+38)/76),r=Math.floor((t+38)/76);return Math.abs(n)>=5||Math.abs(r)>=5?{zh:`賽博高架區`,ko:`사이버 외곽 고속지구`,id:`expressway`}:n>=-1&&n<=0&&r>=-1&&r<=0?{zh:`霓虹廣場`,ko:`네온 광장`,id:`plaza`}:n>=1&&r<=0?{zh:`天際金融區`,ko:`스카이 금융구`,id:`financial`}:n<=0&&r>=1?{zh:`九龍夜市`,ko:`구룡 야시장`,id:`kowloon`}:n<=-2&&r<=0?{zh:`洪崖舊城`,ko:`홍야 구시가지`,id:`hongya`}:{zh:`量子碼頭`,ko:`양자 부두`,id:`dock`}}function m4(e,t,n=882089){let r=e*374761393+t*668265263+n*0x55fdc781|0;r=(r^r>>13)*0x4bf19f61|0;let i=Math.abs(r^r>>16)%0x7fffffff;return i<=0&&(i+=1234567),()=>((i=i*16807%0x7fffffff)-1)/0x7ffffffe}function h4(e,t,n,r,i,a,o=1,s=1,c=null){let l=new _u(r,i,a);if(o!==1||s!==1){let e=l.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*o,e.getY(t)*s)}l.translate(e,t,n);let u=l.toNonIndexed();if(l.dispose(),c!==null){let e=new K(c),t=u.attributes.position.count,n=new Float32Array(t*3);for(let r=0;r<t;r++)n[r*3]=e.r,n[r*3+1]=e.g,n[r*3+2]=e.b;u.setAttribute(`color`,new to(n,3))}return u}function g4(e){if(!e||e.length===0)return null;let t=wv(e,!1);for(let t of e)t.dispose();return t}function _4(e,t=1,n={}){if(!e||!e.scene)return null;let r=e.scene;r.updateMatrixWorld(!0);let i=[];return r.traverse(e=>{if(!e.isMesh||!e.geometry)return;let r=e.geometry.clone();r.applyMatrix4(e.matrixWorld),r.scale(t,t,t);let a=e.material.clone();n.roughness!==void 0&&(a.roughness=n.roughness),n.metalness!==void 0&&(a.metalness=n.metalness),a.envMapIntensity=n.envMapIntensity??.55,i.push({geo:r,mat:a})}),i.length?i:null}function v4(e,{roadTex:t,interTex:n,sidewalkTex:r,facadeSets:i,storefrontSets:a,storefrontTex:o,billboards:s,props:c,sprites:l,wetRoad:u,physics:d}){let f=new fi;e.add(f);let p=[],m=[],h=new cd({map:t.map,roughnessMap:t.roughnessMap,normalMap:t.normalMap,normalScale:new W(.14,.14),roughness:.85,metalness:.14,envMapIntensity:.32}),g={map:t.map.clone(),roughnessMap:t.roughnessMap.clone(),normalMap:t.normalMap.clone()};for(let e of[g.map,g.roughnessMap,g.normalMap])e.needsUpdate=!0,e.rotation=Math.PI*.5,e.center.set(.5,.5);let _=new cd({map:g.map,roughnessMap:g.roughnessMap,normalMap:g.normalMap,normalScale:new W(.14,.14),roughness:.85,metalness:.14,envMapIntensity:.32}),v=new cd({map:n.map,roughnessMap:n.roughnessMap,normalMap:n.normalMap,normalScale:new W(.14,.14),roughness:.85,metalness:.14,envMapIntensity:.32});u&&(u.applyWetReflectionShader(h),u.applyWetReflectionShader(_),u.applyWetReflectionShader(v));let y=new cd({map:r.map,roughnessMap:r.roughnessMap,normalMap:r.normalMap,normalScale:new W(.45,.45),roughness:.82,metalness:.08,envMapIntensity:.45}),b=new cd({color:1581100,roughness:.48,metalness:.55,envMapIntensity:.48}),x=new q({vertexColors:!0}),S=new q({color:0xff3b2f});new q({color:0xff2244});let C=new cd({color:1975860,metalness:.58,roughness:.36}),w=new q({color:0xffc94d}),T=i.map(e=>{let t=new cd({color:e.tint||0xc4d0dc,map:e.map,emissiveMap:e.emissiveMap,normalMap:e.normalMap,normalScale:new W(.7,.7),emissive:new K(0xffffff),emissiveIntensity:.92,roughness:.65,metalness:.18,envMapIntensity:.42});return function(e){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`
          #include <common>
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNorm;
          `).replace(`#include <worldpos_vertex>`,`
          #include <worldpos_vertex>
          vec4 intWp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            intWp = instanceMatrix * intWp;
          #endif
          intWp = modelMatrix * intWp;
          vIntWorldPos = intWp.xyz;
          vIntWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
          #include <common>
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNorm;

          float intHash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }
          `).replace(`#include <emissivemap_fragment>`,`
          #include <emissivemap_fragment>
          vec3 nAbs = abs(vIntWorldNorm);
          if (nAbs.y < 0.45) {
            vec3 viewW = normalize(vIntWorldPos - cameraPosition);
            float useX = step(0.5, nAbs.x);
            float horizCoord = mix(vIntWorldPos.x, vIntWorldPos.z, useX);
            float normalSign = mix(sign(vIntWorldNorm.z + 0.0001), sign(vIntWorldNorm.x + 0.0001), useX);
            float uView = mix(viewW.x, viewW.z, useX) * normalSign;
            float dView = mix(viewW.z, viewW.x, useX) * normalSign;

            vec2 roomSize = vec2(4.2, 3.6);
            vec2 roomId = floor(vec2(horizCoord, vIntWorldPos.y) / roomSize);
            vec2 fUv = fract(vec2(horizCoord, vIntWorldPos.y) / roomSize);
            float rnd = intHash(vec3(roomId, floor((useX > 0.5 ? vIntWorldPos.x : vIntWorldPos.z) * 0.12)));

            // Intersect interior room box (back wall at depth = 1.0, floor/ceil at 0/1, side walls at 0/1)
            float invD = 1.0 / (abs(dView) + 0.25);
            vec2 wallDist = mix(1.0 - fUv, fUv, step(vec2(0.0), vec2(-uView, -viewW.y)));
            float tX = wallDist.x / (abs(uView) + 0.001);
            float tY = wallDist.y / (abs(viewW.y) + 0.001);
            float tBack = 0.88 * invD;
            float tMin = min(tBack, min(tX, tY));
            float isBack = step(tBack - 0.02, tMin);
            float isFloorCeil = step(tY - 0.01, tMin) * (1.0 - isBack);

            // Mask parallax interior strictly to lit window panes + subtle floor-slab occlusion
            float winMask = smoothstep(0.08, 0.38, max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b)));
            float slabAO = smoothstep(0.0, 0.12, fUv.y) * smoothstep(1.0, 0.88, fUv.y);
            vec3 roomCol = rnd < 0.48
              ? vec3(1.0, 0.72, 0.36)   // warm tungsten office/apt
              : (rnd < 0.80 ? vec3(0.18, 0.84, 1.0) : vec3(0.96, 0.24, 0.58)); // cyber cyan / magenta
            float roomLit = smoothstep(0.22, 0.28, rnd) * (0.28 + isBack * 0.72 + isFloorCeil * 0.22);
            vec3 interior = roomCol * roomLit * slabAO * 0.62;

            // Grazing glass Fresnel glint
            float fDist = length(cameraPosition - vIntWorldPos);
            float fade = 1.0 - smoothstep(140.0, 290.0, fDist);
            float glassF = pow(1.0 - clamp(abs(dot(normalize(vIntWorldNorm), -viewW)), 0.0, 1.0), 3.2);
            totalEmissiveRadiance += (interior * winMask + vec3(0.14, 0.28, 0.46) * glassF * (0.35 + winMask * 0.65)) * fade;
          }
          `)},e.customProgramCacheKey=()=>`facade-interior-v1`,e.needsUpdate=!0}(t),p.push(t),t}),E=(a&&a.length>0?a:[o]).map(e=>{let t=new cd({map:e.map,emissiveMap:e.emissiveMap,normalMap:e.normalMap,normalScale:new W(.6,.6),emissive:new K(0xffffff),emissiveIntensity:.98,roughness:.52,metalness:.18,envMapIntensity:.45});return p.push(t),t}),D=s.map(e=>{let t=new cd({map:e.map,emissiveMap:e.emissiveMap,emissive:new K(0xffffff),emissiveIntensity:.9,roughness:.3,metalness:.12,side:2});return p.push(t),t}),O=new vu(.18,2.9,8.5,8,1,!0),k=new q({color:9368831,map:l?.lightCone||null,transparent:!0,opacity:.065,blending:2,side:2,depthWrite:!1}),A=new q({color:0xffc682,map:l?.lightCone||null,transparent:!0,opacity:.065,blending:2,side:2,depthWrite:!1}),j=new Su(22,22).rotateX(-Math.PI*.5),M=new Su(22,54).rotateX(-Math.PI*.5),N=new Su(54,22).rotateX(-Math.PI*.5),P=new _u(54,.22,54),ee=new wu(.45,7,5),te=new vu(.32,.32,1.05,8),F=new cd({color:0xcc2233,roughness:.4,metalness:.65}),I={trafficLight:_4(c?.trafficLight,2.8,{roughness:.4,metalness:.65}),foodStall:_4(c?.foodStall,1.45,{roughness:.48,metalness:.3}),bench:_4(c?.bench,1.5,{roughness:.6,metalness:.25}),trashcan:_4(c?.trashcan,1.5,{roughness:.45,metalness:.55})},ne=new J(new Su(2400,2400),new cd({color:461328,roughness:.55,metalness:.15}));ne.rotation.x=-Math.PI*.5,ne.position.y=-.06,ne.receiveShadow=!0,f.add(ne),u&&u.registerRoadMesh(ne);let re=new fi,ie=new _u(1,1,1),ae=new cd({color:593436,roughness:.82,metalness:.22});ae.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSkyLocalPos;
varying vec3 vSkyWorldPos;`).replace(`#include <worldpos_vertex>`,`
        #include <worldpos_vertex>
        vSkyLocalPos = position;
        vec4 swp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          swp = instanceMatrix * swp;
        #endif
        vSkyWorldPos = (modelMatrix * swp).xyz;
        `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSkyLocalPos;
varying vec3 vSkyWorldPos;`).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float floorBand = step(0.55, fract(vSkyWorldPos.y * 0.11));
        float colBand = step(0.42, fract((vSkyWorldPos.x + vSkyWorldPos.z) * 0.085));
        float seed = fract(sin(dot(floor(vec2(vSkyWorldPos.x * 0.06, vSkyWorldPos.y * 0.09)), vec2(12.9898, 78.233))) * 43758.5453);
        float lit = step(0.62, seed) * floorBand * colBand;
        vec3 winCol = seed > 0.86 ? vec3(0.0, 0.78, 1.0) : (seed > 0.76 ? vec3(1.0, 0.22, 0.48) : vec3(1.0, 0.74, 0.36));
        float roofPip = smoothstep(0.46, 0.495, vSkyLocalPos.y) * smoothstep(0.18, 0.02, length(vSkyLocalPos.xz));
        totalEmissiveRadiance += winCol * lit * 0.55 + vec3(1.0, 0.15, 0.22) * roofPip * 1.4;
        `)},ae.customProgramCacheKey=()=>`horizon-skyline-v1`;let oe=new dl(ie,ae,64),L=m4(77,99,111),se=new di;for(let e=0;e<64;e++){let t=e/64*Math.PI*2,n=290+L()*115,r=28+L()*46,i=75+L()*170;se.position.set(Math.cos(t)*n,i*.5,Math.sin(t)*n),se.scale.set(r,i,r*(.7+L()*.6)),se.rotation.set(0,L()*Math.PI,0),se.updateMatrix(),oe.setMatrixAt(e,se.matrix)}oe.instanceMatrix.needsUpdate=!0,re.add(oe),f.add(re),function(e,t){let n=new fi,r=new cd({color:1712688,metalness:.72,roughness:.3}),i=new q({color:55807}),a=new J(new _u(1200,1.35,3.1),r);a.position.set(0,14.5,-76),n.add(a);for(let e of[-1.62,1.62]){let t=new J(new _u(1200,.2,.12),i);t.position.set(0,14.4,-76+e),n.add(t)}for(let e=-7;e<=7;e++){let t=new J(new _u(1.7,14.5,1.7),r);t.position.set(e*76+11+1.8,7.25,-76),n.add(t)}let o=new fi,s=new ld({color:0xe6f1ff,metalness:.5,roughness:.16,clearcoat:1}),c=new q({color:3798015}),l=new q({color:0xff2e63});for(let e=0;e<4;e++){let t=(e-1.5)*14.2,n=new J(new _u(13.2,2.9,3),s);n.position.set(t,16.5,-76),o.add(n);let r=new J(new _u(12.2,.85,3.12),c);r.position.set(t,16.85,-76),o.add(r)}let u=new J(new _u(.35,.55,2.4),c);u.position.set(28.1,16.25,-76),o.add(u);let d=new J(new _u(.35,.55,2.4),l);d.position.set(-28.1,16.25,-76),o.add(d),n.add(o),e.add(n),t.push(e=>{o.position.x=e*36%1100-550})}(f,m),y4(f,0,-28,0xff2e63,61695),y4(f,0,46,61695,0xffc94d),y4(f,76,-12,0xff47c2,65450);let R=new G(38,0,38),ce=new G(-38,0,20),le=[0xff2e63,61695,0xffc94d,0xff47c2,65450],ue=new Map,de=[],fe=99999,z=99999,pe=[],me=[],he=[],ge=[],_e=[],B=[],ve=[];for(let e=-12;e<=12;e++)ve.push(e*76);function ye(){pe=[],me=[],he=[],ge=[],_e=[],B=[];for(let e of ue.values()){for(let t of e.colliders)pe.push(t);for(let t of e.buildingRects)me.push(t);for(let t of e.ramps)he.push(t);for(let t of e.destructibles)ge.push(t);for(let t of e.steamVents)_e.push(t);for(let t of e.vendorSpots)B.push(t)}we.colliders=pe,we.buildingRects=me,we.ramps=he,we.destructibles=ge,we.steamVents=_e,we.vendorSpots=B}function be(e,t,n,r){if(t&&n.length)for(let r of t){let t=new dl(r.geo,r.mat,n.length);t.receiveShadow=!0,t.castShadow=!1;for(let e=0;e<n.length;e++){let r=n[e];se.position.set(r.x,r.y,r.z),se.rotation.set(0,r.ry||0,0),se.scale.setScalar(r.s||1),se.updateMatrix(),t.setMatrixAt(e,se.matrix)}t.instanceMatrix.needsUpdate=!0,e.add(t)}}function xe(e,t){let n=`${e},${t}`;if(ue.has(n))return;let r=m4(e,t),a=new fi,o=[],p=[],m=[],g=[],ne=[],re=[],ie=[],ae=[],oe=[],L=e*76+38,R=t*76+38,de=e*76,fe=t*76,z=p4(L,R),pe=new J(j,v);pe.position.set(de,.015,fe),pe.receiveShadow=!0;let me=new J(M,h);me.position.set(de,.015,R),me.receiveShadow=!0;let he=new J(N,_);he.position.set(L,.015,fe),he.receiveShadow=!0,a.add(pe,me,he),oe.push(pe,me,he),u&&(u.registerRoadMesh(pe),u.registerRoadMesh(me),u.registerRoadMesh(he));let ge=new J(P,y);ge.position.set(L,.11,R),ge.receiveShadow=!0,a.add(ge);let _e=i.map(()=>[]),B=E.map(()=>[]),ve=[],ye=[],xe=s.map(()=>[]),Se=[],Ce=[],we=[],Te=[],Ee=[],et=26.86;ve.push(h4(L,.1144,R-et,54,.25,.28),h4(L,.1144,R+et,54,.25,.28),h4(L-et,.1144,R,.28,.25,54),h4(L+et,.1144,R,.28,.25,54));let tt=z.id===`plaza`?58879:z.id===`kowloon`?0xff3b6b:z.id===`financial`?5423103:z.id===`hongya`?0xff8c42:z.id===`expressway`?0xb388ff:59034;ye.push(h4(L,.18,R-et-.02,40,.04,.08,1,1,tt),h4(L,.18,R+et+.02,40,.04,.08,1,1,tt),h4(L-et-.02,.18,R,.08,.04,40,1,1,tt),h4(L+et+.02,.18,R,.08,.04,40,1,1,tt));let nt=25.6;for(let[e,t,n,r,i]of[[L-nt,R-nt,-1,-1,0xaef6ff],[L+nt,R+nt,1,1,0xffc682]])ve.push(h4(e,4.4,t,.2,8.8,.2),h4(e+n*1.1,8.75,t+r*1.1,2.4,.14,.2)),ye.push(h4(e+n*1.9,8.6,t+r*1.1,.85,.12,.34,1,1,i));if((e+t)%2==0&&(Ce.push({x:de+11+1,y:.22,z:fe+11+1,ry:Math.PI}),re.push({x:de+6.5,z:fe+9.2})),Te.push({x:L-7,y:.22,z:R+24.7,ry:Math.PI}),Ee.push({x:L-10.5,y:.22,z:R+24.7,ry:0}),z.id===`kowloon`||z.id===`hongya`||z.id===`plaza`){let e=L+24.7-.5,t=R+2;we.push({x:e,y:.22,z:t,ry:-Math.PI*.5}),ie.push({x:e-1.2,z:t,name:z.id===`hongya`?`홍야 훠궈 노점`:`충칭 샤오미엔 노점`})}if((z.id===`kowloon`||z.id===`hongya`)&&(e+t)%2==0)for(let e=-2;e<=2;e++)Se.push({x:L+e*5.4,y:6.4-Math.abs(e)*.12,z:R+27-.8});if(e===0&&t===-1||(z.id===`dock`||z.id===`expressway`)&&r()<.22){let e={cx:de,cz:fe-32,dirX:0,dirZ:-1,width:7.5,length:14,height:3.1},t=new fi;t.position.set(e.cx,0,e.cz);let n=Math.hypot(e.length,e.height),r=Math.atan2(e.height,e.length),i=new _u(e.width,.35,n),s=new _u(.2,.45,n);o.push(i,s);let c=new J(i,C);c.position.set(0,e.height*.5,0),c.rotation.x=-r,c.receiveShadow=!0,t.add(c);for(let n of[-1,1]){let i=new J(s,w);i.position.set(n*(e.width*.5-.1),e.height*.5+.18,0),i.rotation.x=-r,t.add(i)}a.add(t),g.push(e)}let rt=c?.barrel?.scene,V=c?.cone?.scene;if((e+t)%2==0){let n=de+11+1.35,r=fe+11+1.35,i=Math.abs(e+t)%4==0||z.id===`dock`,o;i&&rt?(o=rt.clone(!0),o.scale.setScalar(1.45)):!i&&V?(o=V.clone(!0),o.scale.setScalar(1.6)):o=new J(te,F);let s=i&&rt||!i&&V?.22:.74;o.position.set(n,s,r),a.add(o),ne.push({mesh:o,x:n,z:r,homeX:n,homeY:s,homeZ:r,vx:0,vy:0,vz:0,rotVel:0,explosive:i,hp:i?25:10,knocked:!1,respawnTimer:0})}let it=e===-1&&t===-1,at=e===0&&t===0,ot=!at&&Math.abs(e)%5==3&&Math.abs(t)%5==3,H=e===-1&&t===0;if(it){let e=l,t=u,n=new fi;n.position.set(L,.22,R);let r=new cd({color:1317412,roughness:.65,metalness:.35}),i=new cd({color:1054242,roughness:.32,metalness:.8}),s=new vu(10.5,11.4,.5,24),c=new vu(6.6,7.4,1.1,18),d=new vu(1.1,2.2,16.5,6),f=new _u(.42,14.5,3.2),h=new _u(.14,13.8,.22),g=new Cu(7.9,9.2,36).rotateX(-Math.PI*.5),_=new Tu(5.2,.12,8,40),v=new Tu(6.6,.09,8,40),y=new _u(1.1,6.2,1.1),b=new _u(1.18,.22,1.18);o.push(s,c,d,f,h,g,_,v,y,b);let x=new J(s,r);x.position.y=.25,x.receiveShadow=!0,n.add(x);let S=new J(c,r);S.position.y=.8,n.add(S);let C=new J(d,i);C.position.y=9.5,n.add(C);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,r=new J(f,i);r.position.set(Math.sin(t)*1.9,8.6,Math.cos(t)*1.9),r.rotation.y=t,n.add(r);let a=new J(h,new q({color:e===0?0xff2e63:55541}));a.position.set(Math.sin(t)*3.48,8.6,Math.cos(t)*3.48),a.rotation.y=t,n.add(a)}let w=new J(g,new q({color:34986,side:2}));w.position.y=.54,n.add(w);let T=new J(_,new q({color:0xff2e63}));T.position.y=14.5,n.add(T);let E=new J(v,new q({color:55807}));E.position.y=14.5,n.add(E);let D=new _s(new rs({map:e.glow,color:47334,transparent:!0,opacity:.12,blending:2,depthWrite:!1}));D.position.y=14.5,D.scale.set(9,9,1),n.add(D),t&&t.registerReflectionHidden(D);let O=new cd({color:1448998,metalness:.78,roughness:.28}),k=new q({color:4776191});for(let[e,t]of[[-17,-17],[17,-17],[-17,17],[17,17]]){let r=new J(y,O);r.position.set(e,3.1,t),n.add(r);let i=new J(b,k);i.position.set(e,5.8,t),n.add(i)}a.add(n),p.push({minX:L-6.6,maxX:L+6.6,minZ:R-6.6,maxZ:R+6.6,maxY:18}),m.push({minX:L-6.6,maxX:L+6.6,minZ:R-6.6,maxZ:R+6.6,accent:`#00f0ff`}),ae.push(e=>{T.rotation.x=e*.55,T.rotation.y=e*.35,E.rotation.x=-e*.42,E.rotation.z=e*.48})}else if(at||ot){let e=D[1],t=new fi;t.position.set(L,.22,R);let n=new Su(24,24).rotateX(-Math.PI*.5),r=new _u(24,1.4,22),i=new _u(24.4,.3,22.4),s=new _u(1.5,8.2,1.5),c=new Su(14,4.2),l=new Cu(5.5,6.2,28).rotateX(-Math.PI*.5);o.push(n,r,i,s,c,l);let u=new J(n,new q({color:65433,transparent:!0,opacity:.18,side:2}));u.position.y=.06,t.add(u);let d=new cd({color:1055770,roughness:.38,metalness:.65}),f=new J(r,d);f.position.y=8.4,t.add(f);let h=new J(i,new q({color:65450}));h.position.y=7.75,t.add(h);for(let[e,n]of[[-10.8,-9.8],[10.8,-9.8],[-10.8,9.8],[10.8,9.8]]){let r=new J(s,d);r.position.set(e,4.1,n),t.add(r),p.push({minX:L+e-.85,maxX:L+e+.85,minZ:R+n-.85,maxZ:R+n+.85,maxY:9})}let g=new J(c,e);g.position.set(0,11.2,10.6),t.add(g);let _=new J(c,e);_.position.set(0,11.2,-10.6),_.rotation.y=Math.PI,t.add(_);let v=new J(l,new q({color:3735452,side:2}));v.position.y=.1,t.add(v),a.add(t),m.push({minX:L-12,maxX:L+12,minZ:R-11,maxZ:R+11,accent:`#00ffaa`,isGarage:!0}),ae.push(e=>{let t=.92+Math.sin(e*3.5)*.12;v.scale.set(t,t,1)})}else{let n=!H&&(r()<.34||z.id===`financial`&&r()<.62),c=n?[{ox:0,oz:0,w:34+r()*6,d:34+r()*6}]:H?[{ox:-10.5,oz:10.5,w:18,d:18},{ox:10.5,oz:10.5,w:18,d:18}]:[{ox:-10.5,oz:-10.5,w:17+r()*2,d:17+r()*2},{ox:10.5,oz:-10.5,w:17+r()*2,d:17+r()*2},{ox:-10.5,oz:10.5,w:17+r()*2,d:17+r()*2},{ox:10.5,oz:10.5,w:17+r()*2,d:17+r()*2}];H&&function(e,t,n,r,i,a,o,s){let c=new fi;c.position.set(t,.22,n);let l=new Su(14,10).rotateX(-Math.PI*.5),u=new _u(16,1,10),d=new _u(16.3,.26,10.3),f=new _u(.9,6,.9),p=new Su(11,3.6),m=new Cu(3.4,4.1,28).rotateX(-Math.PI*.5),h=new vu(.18,.6,10,12,1,!0);s.push(l,u,d,f,p,m,h);let g=new J(l,new q({color:0xffa62b,transparent:!0,opacity:.2,side:2}));g.position.y=.06,c.add(g);let _=new cd({color:1906196,roughness:.42,metalness:.65}),v=new J(u,_);v.position.set(0,6.2,0),c.add(v);let y=new J(d,new q({color:0xffa62b}));y.position.set(0,5.7,0),c.add(y);for(let[e,i]of[[-7.2,-4.2],[7.2,-4.2],[-7.2,4.2],[7.2,4.2]]){let a=new J(f,_);a.position.set(e,3,i),c.add(a),r.push({minX:t+e-.55,maxX:t+e+.55,minZ:n+i-.55,maxZ:n+i+.55,maxY:6.5})}let b=new J(p,o);b.position.set(0,8.6,5.1),c.add(b);let x=new J(p,o);x.position.set(0,8.6,-5.1),x.rotation.y=Math.PI,c.add(x);let S=new J(m,new q({color:0xffb703,side:2}));S.position.y=.1,c.add(S);let C=new J(h,new q({color:0xffa62b,transparent:!0,opacity:.22,blending:2,side:2,depthWrite:!1}));C.position.y=5,c.add(C),e.add(c),i.push({minX:t-8,maxX:t+8,minZ:n-5,maxZ:n+5,accent:`#ffb703`,isArmory:!0}),a.push(e=>{let t=.92+Math.sin(e*4.2)*.14;S.scale.set(t,t,1)})}(a,ce.x,ce.z,p,m,ae,D[2],o);for(let a=0;a<c.length;a++){let o=c[a],l=L+o.ox,u=R+o.oz,d,f;d=z.id===`financial`?n?80+r()*58:40+r()*34:z.id===`plaza`?n?58+r()*42:28+r()*28:z.id===`kowloon`||z.id===`hongya`?n?46+r()*24:22+r()*24:z.id===`dock`?n?26+r()*18:14+r()*16:n?48+r()*36:24+r()*26,f=z.id===`financial`?r()<.75?r()<.5?0:2:4:z.id===`kowloon`||z.id===`hongya`?r()<.78?r()<.55?1:3:5:Math.floor(r()*i.length);let h=H?2:(Math.abs(e+t)+a)%B.length,g=Math.max(1,Math.round(o.w/18));B[h].push(h4(l,3.3200000000000003,u,o.w+.16,6.2,o.d+.16,g,1));let _=le[(Math.abs(e*3+t*5)+a)%le.length];ve.push(h4(l,6.6,u,o.w+2.2,.26,o.d+2.2)),ye.push(h4(l,6.42+.02,u,o.w+1.85,.06,o.d+1.85,1,1,_));let v=d-6.2,y=Math.max(1,Math.round(o.w/22)),b=Math.max(1,Math.round(v/32));if(_e[f].push(h4(l,6.42+v*.5,u,o.w,v,o.d,y,b)),d>32){let e=o.w*.5+.12,t=o.d*.5+.12,n=6.42+v*.5;ve.push(h4(l-e,n,u-t,.55,v,.55),h4(l+e,n,u-t,.55,v,.55),h4(l-e,n,u+t,.55,v,.55),h4(l+e,n,u+t,.55,v,.55))}let x=.22+d,S=o.w+1.1,C=o.d+1.1;if(d>36){let e=10+r()*14;_e[f].push(h4(l,x+e*.5,u,o.w*.72,e,o.d*.72,1,1)),ve.push(h4(l,x+.4,u,S,.72,C)),ye.push(h4(l,x+.12,u,o.w+1.25,.16,o.d+1.25,1,1,le[Math.floor(r()*le.length)])),x+=e}if(ve.push(h4(l,x+.45,u-(d>36?o.d*.36:o.d*.5),d>36?o.w*.74:o.w+.3,.9,.45),h4(l,x+.45,u+(d>36?o.d*.36:o.d*.5),d>36?o.w*.74:o.w+.3,.9,.45),h4(l-o.w*.18,x+.9,u+o.d*.12,2.2,1.8,1.6),h4(l+o.w*.16,x+.75,u-o.d*.14,1.8,1.5,1.4)),r()<.55){let e=3.2+r()*4.2;ve.push(h4(l,x+e*.5,u,o.w*.36,e,o.d*.36)),x+=e}if(d>44){let e=8+r()*11;ve.push(h4(l,x+e*.5,u,.34,e,.34)),ye.push(h4(l,x+e+.35,u,.75,.75,.75,1,1,0xff2244)),x+=e}let w={minX:l-o.w*.5,maxX:l+o.w*.5,minZ:u-o.d*.5,maxZ:u+o.d*.5,maxY:x,accent:i[f].accent};if(p.push(w),m.push(w),r()<.78){let e=Math.floor(r()*s.length),t=s[e],n=Math.min(o.w*.82,14.5),i=n/t.ratio,a=10+r()*Math.min(Math.max(4,d-14),22),c=Math.floor(r()*4),f=new Su(n,i);c===0?f.translate(l,a,u+o.d*.5+.32):c===1?(f.rotateY(Math.PI),f.translate(l,a,u-o.d*.5-.32)):c===2?(f.rotateY(Math.PI*.5),f.translate(l+o.w*.5+.32,a,u)):(f.rotateY(-Math.PI*.5),f.translate(l-o.w*.5-.32,a,u)),xe[e].push(f.toNonIndexed()),f.dispose()}if(r()<.68){let e=5.2+r()*4,t=7.4+r()*Math.min(Math.max(3,d-10),14),n=Math.floor(r()*4),i=le[Math.floor(r()*le.length)],a=l,s=u,c=.22,f=1.4,p=0,m=0;n===0?(s=u+o.d*.5+1.6,m=-.8):n===1?(s=u-o.d*.5-1.6,m=.8):n===2?(a=l+o.w*.5+1.6,c=1.4,f=.22,p=-.8):(a=l-o.w*.5-1.6,c=1.4,f=.22,p=.8),ve.push(h4(a+p,t+e*.3,s+m,Math.max(.18,Math.abs(p)*2),.14,Math.max(.18,Math.abs(m)*2)),h4(a,t,s,c+.08,e+.16,f+.08)),ye.push(h4(a,t,s,c+.14,e-.25,f+.14,1,1,i))}}}_e.forEach((e,t)=>{let n=g4(e);if(!n)return;o.push(n);let r=new J(n,T[t]);r.receiveShadow=!0,a.add(r)}),B.forEach((e,t)=>{let n=g4(e);if(!n)return;o.push(n);let r=new J(n,E[t]);r.receiveShadow=!0,a.add(r)});let st=g4(ve);if(st){o.push(st);let e=new J(st,b);e.receiveShadow=!0,a.add(e)}let ct=g4(ye);ct&&(o.push(ct),a.add(new J(ct,x))),xe.forEach((e,t)=>{let n=g4(e);n&&(o.push(n),a.add(new J(n,D[t])))});let lt=new fi;if(Se.length>0){let e=new dl(ee,S,Se.length);Se.forEach((t,n)=>{se.position.set(t.x,t.y,t.z),se.scale.set(.85,1.15,.85),se.rotation.set(0,0,0),se.updateMatrix(),e.setMatrixAt(n,se.matrix)}),e.instanceMatrix.needsUpdate=!0,lt.add(e)}be(lt,I.trafficLight,Ce,o),be(lt,I.foodStall,we,o),be(lt,I.bench,Te,o),be(lt,I.trashcan,Ee,o);let ut=[[L-nt-1.9,4.35,R-nt-1.1,k],[L+nt+1.9,4.35,R+nt+1.1,A]];for(let[e,t,n,r]of ut){let i=new J(O,r);i.position.set(e,t,n),lt.add(i),oe.push(i),u&&u.registerReflectionHidden(i)}a.add(lt),f.add(a),d&&d.addChunkColliders(n,p,g),ue.set(n,{key:n,cxIdx:e,czIdx:t,group:a,detailGroup:lt,ownGeos:o,colliders:p,buildingRects:m,ramps:g,destructibles:ne,steamVents:re,vendorSpots:ie,animated:ae,roadMeshes:oe})}function Se(e){let t=ue.get(e);if(t){f.remove(t.group);for(let e of t.ownGeos)e.dispose();if(u&&u.unregisterRoadMesh)for(let e of t.roadMeshes)u.unregisterRoadMesh(e);d&&d.removeChunkColliders(e),ue.delete(e)}}function Ce(e,t,n=!1){ne.position.set(e,-.06,t),re.position.set(e,0,t);let r=Math.max(-12,Math.min(11,Math.floor(e/76))),i=Math.max(-12,Math.min(11,Math.floor(t/76)));if(r!==fe||i!==z){fe=r,z=i;let e=!1;for(let[t,n]of ue)(Math.abs(n.cxIdx-r)>2||Math.abs(n.czIdx-i)>2)&&(Se(t),e=!0);de.length=0;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=r+e,a=i+t;if(n<-12||n>=12||a<-12||a>=12)continue;let o=`${n},${a}`;ue.has(o)||de.push({nx:n,nz:a,distSq:e*e+t*t})}de.sort((e,t)=>e.distSq-t.distSq),e&&ye()}if(de.length>0){let e=n?de.length:2;for(let t=0;t<e&&de.length>0;t++){let e=de.shift();xe(e.nx,e.nz)}ye()}for(let e of ue.values())e.detailGroup&&(e.detailGroup.visible=Math.abs(e.cxIdx-r)<=1&&Math.abs(e.czIdx-i)<=1)}let we={group:f,colliders:pe,buildingRects:me,ramps:he,destructibles:ge,steamVents:_e,vendorSpots:B,roadCenters:ve,garagePos:R,garageRadius:11,armoryPos:ce,armoryRadius:7.5,emissiveMaterials:p,worldHalf:912,getActiveChunkCount:()=>ue.size,updateStreaming:Ce,isNearAnyGarage(e,t){for(let n of me)if(n.isGarage&&e>n.minX-2&&e<n.maxX+2&&t>n.minZ-2&&t<n.maxZ+2)return!0;return Math.hypot(e-R.x,t-R.z)<11},update(e,t,n=0,r=0){Ce(n,r,!1);for(let n of m)n(t,e);for(let n of ue.values())for(let r of n.animated)r(t,e);for(let t of ge)t.knocked&&(t.vy-=22*e,t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.mesh.rotation.x+=t.rotVel*e,t.mesh.rotation.z+=t.rotVel*.7*e,t.mesh.position.y<.25&&(t.mesh.position.y=.25,t.vy*=-.35,t.vx*=.8,t.vz*=.8,t.rotVel*=.8),t.respawnTimer-=e,t.respawnTimer<=0&&(t.knocked=!1,t.hp=t.explosive?25:10,t.mesh.visible=!0,t.mesh.position.set(t.homeX,t.homeY,t.homeZ),t.mesh.rotation.set(0,0,0),t.vx=t.vy=t.vz=t.rotVel=0))},getRandomRoadPointAround(e=0,t=0,n=32,r=115){let i=Math.random()<.5,a=Math.round(e/76),o=Math.round(t/76),s=Math.floor(Math.random()*3)-1,c=n+Math.random()*(r-n),l=Math.random()<.5?1:-1;if(i){let t=Math.max(-874,Math.min(874,(o+s)*76));return{x:Math.max(-874,Math.min(874,e+l*c)),z:t,dirX:Math.random()<.5?1:-1,dirZ:0}}return{x:Math.max(-874,Math.min(874,(a+s)*76)),z:Math.max(-874,Math.min(874,t+l*c)),dirX:0,dirZ:Math.random()<.5?1:-1}},getRandomRoadPoint(){return this.getRandomRoadPointAround(0,0,28,125)}};return d&&d.addWorldBounds(912),Ce(0,0,!0),we}function y4(e,t,n,r,i){let a=new fi;a.position.set(t,0,n);let o=new cd({color:1383206,metalness:.78,roughness:.28});for(let e of[-1,1]){let t=new J(new _u(.85,11.2,.85),o);t.position.set(e*12,5.6,0),a.add(t)}let s=new J(new _u(26.1,1.1,1.05),o);s.position.set(0,11.2,0),a.add(s);let c=new J(new _u(25.5,.22,1.16),new q({color:r}));c.position.set(0,11.5,0),a.add(c);let l=new J(new _u(25.5,.22,1.16),new q({color:i}));l.position.set(0,10.9,0),a.add(l),e.add(a)}var b4={hypercar:{id:`hypercar`,model:`concept`,name:`龍影 Concept Hyper`,koName:`용영 컨셉 하이퍼카`,width:2.15,length:4.65,height:1.24,maxSpeed:56,accel:36,brake:44,handling:2.85,driftGrip:.9,mass:1.2,maxHp:150,colors:[0xc8102e,730437,0xe8edf5,998718],ledColor:9368831,tailColor:0xff2244,isPolice:!1},gt:{id:`gt`,model:`concept`,name:`龍影 Concept GT`,koName:`용영 컨셉 GT`,width:2.08,length:4.58,height:1.28,maxSpeed:51,accel:32,brake:40,handling:2.75,driftGrip:.88,mass:1.3,maxHp:140,colors:[0xd92670,1087684,0xe68414,0xd8e0ec],ledColor:0xfff0b0,tailColor:0xff265e,isPolice:!1},taxi:{id:`taxi`,model:`taxi`,name:`重慶出租 Cyber`,koName:`충칭 사이버 택시`,width:2.1,length:4.45,height:1.65,maxSpeed:40,accel:23,brake:35,handling:2.6,driftGrip:.9,mass:1.45,maxHp:125,colors:[0xf0b822],ledColor:0xfff3c4,tailColor:0xff3b30,isTaxi:!0,isPolice:!1},suv:{id:`suv`,model:`suv`,name:`鐵甲 Cruiser`,koName:`철갑 SUV`,width:2.24,length:4.75,height:1.78,maxSpeed:41,accel:24,brake:33,handling:2.35,driftGrip:.92,mass:2.1,maxHp:210,colors:[2240064,3096134,6038058,0xc8d0dc],ledColor:0xcff6ff,tailColor:0xff334e,isPolice:!1},police:{id:`police`,model:`police`,name:`公安 Interceptor`,koName:`공안 순찰차`,width:2.12,length:4.6,height:1.6,maxSpeed:50,accel:32,brake:42,handling:2.75,driftGrip:.91,mass:1.6,maxHp:170,colors:[1318968],ledColor:9497599,tailColor:0xff2244,isPolice:!0},swat:{id:`swat`,model:`swat`,name:`特警 Enforcer`,koName:`특경 장갑밴`,width:2.38,length:5.15,height:2.15,maxSpeed:37,accel:22,brake:30,handling:2,driftGrip:.94,mass:3,maxHp:300,colors:[1580844],ledColor:0xdff8ff,tailColor:0xff2e3b,isPolice:!0,isSwat:!0}},x4=new _u(1,1,1),S4=new cd({color:724500,roughness:.4,metalness:.7}),C4=null,w4=new Map;function T4(e,t,n,r,i,a,o,s=null){let c=b4[e]||b4.hypercar,l=s===null?c.colors[Math.floor(Math.random()*c.colors.length)]:s,u=c.model||`concept`,d=i.vehicleModels?.[u]||i.conceptGltf,f=d===i.conceptGltf,p=function(e,t,n){if(w4.has(e))return w4.get(e);let r=new fi,i=t.clone(!0);i.rotation.y=n,r.add(i),r.updateMatrixWorld(!0);let a=new la().setFromObject(r),o=new G,s=new G;a.getSize(o),a.getCenter(s);let c={size:o,center:s,minY:a.min.y,maxY:a.max.y};return w4.set(e,c),c}(f?`concept`:u,d.scene,0),m=new fi;m.position.set(t,0,n),m.rotation.y=r;let h=new fi;m.add(h);let g=d.scene.clone(!0);g.rotation.y=0;let _=Math.max(.5,p.size.x),v=Math.max(1,p.size.z),y=Math.max(.4,p.size.y),b,x,S;if(f){let e=Math.max(.95,Math.min(c.width/_,c.length/v));S=b=e,x=e*1.08}else b=c.width/_,S=c.length/v,x=c.isSwat?(b+S)*.62:(b+S)*.52;g.scale.set(b,x,S),g.position.set(-p.center.x*b,-p.minY*x-.01,-p.center.z*S);let C=Math.max(1.15,y*x),w=new ld({color:l,metalness:c.isSwat?.42:.68,roughness:c.isSwat?.34:.16,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.82}),T=new q({color:c.tailColor}),E=new q({color:c.ledColor}),D=[],O=[],k=new Set;g.traverse(e=>{let t=(e.name||``).toLowerCase();if(f?t!==`wheelfrontl`&&t!==`wheelfrontr`&&t!==`wheelrearl`&&t!==`wheelrearr`||k.has(t)||(k.add(t),D.push(e),t.includes(`front`)&&O.push(e)):t!==`wheel-front-left`&&t!==`wheel-front-right`&&t!==`wheel-back-left`&&t!==`wheel-back-right`||k.has(t)||(k.add(t),D.push(e),t.includes(`front`)&&O.push(e)),!e.isMesh)return;let n=(e.material?.name||``).toLowerCase();if(e.castShadow=f&&(t.includes(`body`)||t.includes(`roof`)||t.includes(`hood`)),e.receiveShadow=!0,f)n.includes(`paint 1`)||n.includes(`paint 2`)||n.includes(`body_color`)||t===`body`||t.includes(`bodyrearpanels`)||t.includes(`bodyroofpanel`)?e.material=w:n.includes(`taillight`)||t.includes(`taillight`)||t.includes(`lights_red`)?e.material=T:(n.includes(`projector`)||t.includes(`headlight`)||t.includes(`lights`)&&!t.includes(`red`)&&!t.includes(`turn`))&&(e.material=E);else{let n=e.material?.map||null;e.material=new ld({map:n,color:c.isPolice||c.isTaxi?0xe6e6e6:l,metalness:c.isSwat?.3:.28,roughness:c.isSwat?.44:.34,clearcoat:.42,clearcoatRoughness:.22,envMapIntensity:.35}),(t===`body`||t.includes(`body`))&&(w.map=n)}}),h.add(g);for(let e of O)e.rotation.order=`YXZ`;let A=new fi,j=f?-.34:-.36,M=f?.56:c.isSwat?1.05:.78,N=f?.12:.24;A.position.set(j,M,N);let P=new J(x4,S4);P.scale.set(.36,.42,.24);let ee=new J(x4,S4);ee.scale.set(.24,.24,.26),ee.position.set(0,.34,.02);let te=new J(x4,new q({color:c.isPolice?2795775:c.ledColor}));if(te.scale.set(.2,.06,.04),te.position.set(0,.35,.145),A.add(P,ee,te),A.visible=!1,h.add(A),!f){let e=new J(x4,E);e.scale.set(c.width*.76,.16,.08),e.position.set(0,.62,c.length*.49),h.add(e);let t=new J(x4,T);t.scale.set(c.width*.78,.16,.08),t.position.set(0,.68,-c.length*.49),h.add(t)}let F=[];if(a?.glow){let e=f?.74:.68,t=-c.length*.505;for(let n of[-1,1]){let r=new _s(new rs({map:a.glow,color:c.tailColor,transparent:!0,opacity:.22,blending:2,depthWrite:!1}));r.position.set(n*c.width*.34,e,t),r.scale.set(.95,.55,1),h.add(r),F.push(r)}}let I=new J(new Su(c.width*1.38,c.length*1.22).rotateX(-Math.PI*.5),function(){if(C4)return C4;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,10,64,64,62);return n.addColorStop(0,`rgba(0, 0, 0, 0.72)`),n.addColorStop(.55,`rgba(0, 0, 0, 0.36)`),n.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=n,t.fillRect(0,0,128,128),C4=new q({map:new pu(e),transparent:!0,depthWrite:!1})}());I.position.set(0,.032,0),m.add(I);let ne=new J(new Su(c.width*2.4,13.5),new q({map:a.lightCone,color:c.ledColor,transparent:!0,opacity:.2,blending:2,depthWrite:!1}));if(ne.rotation.x=-Math.PI*.5,ne.position.set(0,.055,c.length*.5+6.2),m.add(ne),e===`hypercar`||e===`gt`){let t=e===`hypercar`?55807:0xff2e88,n=new J(new Su(c.width*1.12,c.length*1.02),new q({map:a.glow,color:t,transparent:!0,opacity:.2,blending:2,depthWrite:!1}));n.rotation.x=-Math.PI*.5,n.position.set(0,.045,0),m.add(n)}let re=null,ie=null;if(c.isPolice){let e=C+.04,t=new J(x4,S4);t.scale.set(1.24,.12,.26),t.position.set(0,e,.05),h.add(t),(re=new J(x4,new q({color:0xff1e3c}))).scale.set(.46,.13,.28),re.position.set(-.35,e,.05),h.add(re),(ie=new J(x4,new q({color:2002175}))).scale.set(.46,.13,.28),ie.position.set(.35,e,.05),h.add(ie)}let ae=o?o.createVehicleBody(t,0,n,r,c):null;return{typeId:e,spec:c,mesh:m,bodyPivot:h,model:g,driverSeatGroup:A,brakeFlares:F,isConcept:f,paintMat:w,tailMat:T,cone:ne,sirenRed:re,sirenBlue:ie,wheels:D,frontWheels:O,phys:ae,x:t,y:0,z:n,vx:0,vy:0,vz:0,heading:r,speed:0,steerAngle:0,hp:c.maxHp,maxHp:c.maxHp,nitro:100,onGround:!0,sirenActive:!1,destroyed:!1,isOccupied:!1,driverType:`none`,aiDirX:Math.sin(r),aiDirZ:Math.cos(r),aiTurnCooldown:0,panicTimer:0,_skidAccum:0,colorHex:l,radius:c.width*.62,roofY:C,repaint(e){this.colorHex=e,this.paintMat.color.setHex(e),this.isConcept||this.model.traverse(t=>{t.isMesh&&t.material&&t.material.color&&t.material.color.setHex(e)})}}}function E4(e,t,n,r,i,a=!1){if(e.phys){let o=e.phys.body,s=o.translation(),c=o.rotation(),l=o.linvel();if(e.heading=Math.atan2(2*(c.w*c.y+c.x*c.z),1-2*(c.y*c.y+c.z*c.z)),e.x=s.x,e.y=Math.max(0,s.y-.55),e.z=s.z,e.vx=l.x,e.vy=l.y,e.vz=l.z,!e.destroyed){let s=e.spec,c=Math.sin(e.heading),u=Math.cos(e.heading),d=Math.cos(e.heading),f=-Math.sin(e.heading),p=e.vx*c+e.vz*u,m=e.vx*d+e.vz*f,h=t.throttle||0,g=t.brake||0,_=t.steer||0,v=!!t.drift,y=!!t.boost&&e.nitro>4&&h>.1,b=s.maxSpeed*(y?1.38:1);y?(e.nitro=Math.max(0,e.nitro-28*n),i&&Math.random()<.72&&i.spawnNitro(e.x-c*(s.length*.52),.45+e.y,e.z-u*(s.length*.52),-c*8,-u*8)):e.nitro=Math.min(100,e.nitro+(v&&Math.abs(p)>10?22:9)*n),h>.01&&(p+=s.accel*(y?1.65:1)*h*n),g>.01&&(p=p>1.5?Math.max(0,p-s.brake*g*n):Math.max(-s.maxSpeed*.42,p-s.accel*.65*g*n)),v&&Math.abs(p)>2&&(p*=.65**n),p*=(Math.abs(h)<.05&&Math.abs(g)<.05?.5:.88)**n,p=Math.max(-s.maxSpeed*.42,Math.min(b,p));let x=v?.24:s.driftGrip;m*=(1-x)**(n*8.5);let S=Math.min(1,Math.abs(p)/8.5),C=p>=-.2?1:-1,w=_*s.handling*S*(v?1.48:1)*C;if(e.steerAngle+=(_*.42-e.steerAngle)*Math.min(1,10*n),o.setLinvel({x:c*p+d*m,y:l.y,z:u*p+f*m},!0),o.setAngvel({x:0,y:w,z:0},!0),e.speed=p,i&&(v&&Math.abs(p)>9||Math.abs(m)>6.5||g>.7&&p>14)){if(Math.random()<(a?.72:.2))for(let t of[-.78,.78])i.spawnSmoke(e.x-c*(s.length*.36)+d*t,.22+e.y,e.z-u*(s.length*.36)+f*t,.62);if(e._skidAccum=(e._skidAccum||0)+Math.abs(p)*n,e._skidAccum>.85&&i.spawnSkidMark&&e.y<.2){e._skidAccum=0;let t=Math.atan2(e.vx,e.vz);for(let n of[-.78,.78])i.spawnSkidMark(e.x-c*(s.length*.35)+d*n,e.y,e.z-u*(s.length*.35)+f*n,t,.36,1.2)}}else e._skidAccum=0;if(Math.abs(e.speed)>4)for(let t of r.destructibles){if(t.knocked)continue;let n=t.x-e.x,r=t.z-e.z;n*n+r*r<(e.radius+.55)**2&&(t.knocked=!0,t.vx=e.vx*1.15+(Math.random()-.5)*6,t.vy=5+Math.random()*5,t.vz=e.vz*1.15+(Math.random()-.5)*6,t.rotVel=(Math.random()-.5)*14,t.respawnTimer=18,t.explosive&&Math.abs(e.speed)>16&&i?(i.spawnExplosion(t.x,.8,t.z),t.mesh.visible=!1):i&&i.spawnSparks(t.x,.8,t.z,6))}let T=fn.clamp(-m*.014-Math.abs(p)/45*_*.085,-.11,.11),E=fn.clamp(-h*.032+g*.044,-.065,.065);e.bodyPivot.rotation.z+=(T-e.bodyPivot.rotation.z)*Math.min(1,10*n),e.bodyPivot.rotation.x+=(E-e.bodyPivot.rotation.x)*Math.min(1,10*n);let D=g>.1||v;if(e.tailMat.color.setHex(D?0xff7088:s.tailColor),e.brakeFlares){let t=D?.9:.22,r=D?1.55:.95,i=D?.9:.55;for(let a of e.brakeFlares)a.material.opacity+=(t-a.material.opacity)*Math.min(1,16*n),a.scale.set(r,i,1)}let O=p/.38*n;for(let t of e.wheels)t.rotation.x+=O;for(let t of e.frontWheels)t.rotation.y=e.steerAngle}e.driverSeatGroup&&(e.driverSeatGroup.visible=!!e.isOccupied&&!e.destroyed);let u=e.hp/e.maxHp;if(!e.destroyed&&u<.45&&i&&Math.random()<(u<.22?.65:.25)){let t=Math.sin(e.heading),n=Math.cos(e.heading);i.spawnSmoke(e.x+t*(e.spec.length*.32),e.y+.9,e.z+n*(e.spec.length*.32),.72,u<.22?0xff5a22:3356738)}return e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.heading,0}if(!e.destroyed){let i=e.spec,a=Math.sin(e.heading),o=Math.cos(e.heading),s=Math.cos(e.heading),c=-Math.sin(e.heading),l=e.vx*a+e.vz*o,u=e.vx*s+e.vz*c,d=t.throttle||0,f=t.brake||0,p=t.steer||0,m=!!t.drift,h=!!t.boost&&e.nitro>4&&d>.1;d>.01&&(l+=i.accel*(h?1.65:1)*d*n),f>.01&&(l=l>1.5?Math.max(0,l-i.brake*f*n):Math.max(-i.maxSpeed*.4,l-i.accel*.65*f*n)),l*=(Math.abs(d)<.05&&Math.abs(f)<.05?.5:.88)**n,l=Math.max(-i.maxSpeed*.4,Math.min(i.maxSpeed*(h?1.38:1),l)),u*=(1-(m?.24:i.driftGrip))**(n*8.5);let g=Math.min(1,Math.abs(l)/8.5);e.heading+=p*i.handling*g*(m?1.48:1)*(l>=-.2?1:-1)*n,e.steerAngle+=(p*.42-e.steerAngle)*Math.min(1,10*n);let _=Math.sin(e.heading),v=Math.cos(e.heading),y=Math.cos(e.heading),b=-Math.sin(e.heading);e.vx=_*l+y*u,e.vz=v*l+b*u,e.x+=e.vx*n,e.z+=e.vz*n,e.speed=l;let x=r.worldHalf-3;e.x=Math.max(-x,Math.min(x,e.x)),e.z=Math.max(-x,Math.min(x,e.z));for(let t of r.colliders){let n=Math.max(t.minX,Math.min(e.x,t.maxX)),r=Math.max(t.minZ,Math.min(e.z,t.maxZ)),i=e.x-n,a=e.z-r,o=i*i+a*a;if(o<e.radius*e.radius){let t=Math.sqrt(o)||.001,n=e.radius-t;e.x+=i/t*n,e.z+=a/t*n,e.vx*=.6,e.vz*=.6}}let S=l/.38*n;for(let t of e.wheels)t.rotation.x+=S;if(!e.isConcept)for(let t of e.frontWheels)t.rotation.y=e.steerAngle;e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.heading}return 0}function e3(e,t,n,r=.016){for(let t=0;t<e.length;t++)e[t]._colCd=Math.max(0,(e[t]._colCd||0)-r);for(let r=0;r<e.length;r++){let i=e[r];for(let a=r+1;a<e.length;a++){let r=e[a],o=r.x-i.x,s=r.z-i.z,c=i.radius+r.radius+.35;if(o*o+s*s<c*c){if(i._colCd>0&&r._colCd>0)continue;let e=Math.hypot(r.vx-i.vx,r.vz-i.vz);if(e>9){i._colCd=.55,r._colCd=.55,t&&t.spawnSparks((i.x+r.x)*.5,.85,(i.z+r.z)*.5,Math.min(12,Math.floor(e)));let a=(e-7.5)*.55;i.destroyed||(i.hp=Math.max(0,i.hp-a*(i.driverType===`player`?.28:.48))),r.destroyed||(r.hp=Math.max(0,r.hp-a*(r.driverType===`player`?.28:.48))),n&&n(i,r,e)}}}}}function t3(e,t,n,r,i=null){e.panicTimer>0&&(e.panicTimer-=t),e.aiTurnCooldown>0&&(e.aiTurnCooldown-=t);let a=e.panicTimer>0?22:12.5;if(e.aiTurnCooldown<=0){for(let t of n.roadCenters)if(Math.abs(e.x-t)<3.8)for(let t of n.roadCenters)Math.abs(e.z-t)<3.8&&(Math.abs(e.x)>n.worldHalf-28||Math.abs(e.z)>n.worldHalf-28||Math.random()<.35?(Math.abs(e.aiDirX)>.5?(e.aiDirX=0,e.aiDirZ=e.z>0?-1:1):(e.aiDirZ=0,e.aiDirX=e.x>0?-1:1),e.aiTurnCooldown=3.5):e.aiTurnCooldown=2)}let o=e.x+e.aiDirX*18,s=e.z+e.aiDirZ*18;Math.abs(e.aiDirX)>.5?s=n3(n.roadCenters,e.z)+(e.aiDirX>0?4.6:-4.6):o=n3(n.roadCenters,e.x)+(e.aiDirZ>0?-4.6:4.6);let c=r3(Math.atan2(o-e.x,s-e.z)-e.heading),l=fn.clamp(c*2.2,-1,1),u=Math.sin(e.heading),d=Math.cos(e.heading),f=!1;if(r&&e.panicTimer<=0){let t=r.x-e.x,n=r.z-e.z,i=Math.hypot(t,n);i<10&&(t*u+n*d)/(i||1)>.72&&(f=!0)}if(!f&&i)for(let t=0;t<i.length;t++){let n=i[t];if(n===e)continue;let r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a);if(o<11.5&&(r*u+a*d)/(o||1)>.8){f=!0;break}}return{throttle:f?0:e.speed<a?.62:.15,brake:f?.85:0,steer:l,drift:!1,boost:!1}}function n3(e,t){let n=e[0],r=Math.abs(t-n);for(let i=1;i<e.length;i++){let a=Math.abs(t-e[i]);a<r&&(r=a,n=e[i])}return n}function r3(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}var i3=[`unarmed`,`pistol`,`smg`,`shotgun`,`railgun`],a3={unarmed:{id:`unarmed`,koName:`맨손 격투`,shortName:`격투`,isGun:!1,twoHanded:!1,damage:28,fireRate:.34,range:2.8,pellets:1,spread:0,magSize:0,reloadTime:0,recoilKick:0,auto:!1,tracerColor:61695,cost:0},pistol:{id:`pistol`,koName:`네온 9mm 권총`,shortName:`권총`,isGun:!0,twoHanded:!1,damage:28,fireRate:.24,range:62,pellets:1,spread:.012,magSize:12,reloadTime:1.15,recoilKick:.55,auto:!0,tracerColor:61695,muzzleColor:6355199,scale:.44,muzzleZ:.24,cost:0},smg:{id:`smg`,koName:`펄스 SMG`,shortName:`SMG`,isGun:!0,twoHanded:!0,damage:16,fireRate:.095,range:58,pellets:1,spread:.028,magSize:32,reloadTime:1.45,recoilKick:.34,auto:!0,tracerColor:0xffd166,muzzleColor:0xffc857,scale:1.02,muzzleZ:.36,cost:600},shotgun:{id:`shotgun`,koName:`전술 샷건`,shortName:`샷건`,isGun:!0,twoHanded:!0,damage:18,fireRate:.72,range:34,pellets:6,spread:.072,magSize:6,reloadTime:1.85,recoilKick:1,auto:!1,tracerColor:0xff5a36,muzzleColor:0xff8c42,scale:1.24,muzzleZ:.48,cost:1e3},railgun:{id:`railgun`,koName:`양자 레일 카빈`,shortName:`레일건`,isGun:!0,twoHanded:!0,damage:82,fireRate:.45,range:96,pellets:1,spread:.002,magSize:8,reloadTime:1.55,recoilKick:.85,auto:!0,tracerColor:0xff2e93,muzzleColor:61695,scale:1.28,muzzleZ:.58,cost:2800}},o3=new cd({color:1909808,metalness:.84,roughness:.28}),s3=new cd({color:856344,metalness:.35,roughness:.65});function c3(e,t,n=null){let r=a3[e],i=new fi,a=new fi,o=new di;if(i.add(a),!r||!r.isGun)return i.add(o),{group:i,muzzleTip:o,slideGroup:a};let s=new q({color:n??r.tracerColor??61695}),c=e===`railgun`?t?.weapons?.shotgun||t?.weapons?.smg:t?.weapons?.[e];if(c&&c.scene){let e=c.scene.clone(!0);e.scale.setScalar(r.scale||1),e.rotation.y=Math.PI,e.traverse(e=>{if(!e.isMesh)return;e.castShadow=!0;let t=(e.material?.name||``).toLowerCase();e.material=t.includes(`pink`)||t.includes(`purple`)?s:t.includes(`dark`)&&!t.includes(`metal`)?s3:o3}),a.add(e)}else{let e=new J(new _u(.06,.11,r.muzzleZ*1.5),o3);e.position.set(0,.03,r.muzzleZ*.45);let t=new J(new _u(.025,.02,r.muzzleZ*1.2),s);t.position.set(0,.095,r.muzzleZ*.45);let n=new J(new _u(.05,.12,.06),s3);n.position.set(0,-.05,0),n.rotation.x=.25,a.add(e,t,n)}let l=new J(new _u(.038,.028,.012),o3);l.position.set(0,.092,.06);let u=new J(new _u(.012,.012,.014),s);u.position.set(0,.092,.06);let d=new J(new _u(.008,.012,.09),s);if(d.position.set(.03,.055,.09),a.add(l,u,d),e===`railgun`){let e=new _u(.018,.022,.44),t=new q({color:61695}),n=new J(e,t);n.position.set(-.028,.055,.34);let r=new J(e,t);r.position.set(.028,.055,.34);let i=new J(new _u(.012,.014,.42),new q({color:0xff2e93}));i.position.set(0,.055,.34),a.add(n,r,i)}return o.position.set(0,.04,r.muzzleZ||.34),i.add(o),{group:i,muzzleTip:o,slideGroup:a}}var l3=null,u3=new cd({color:1185826,roughness:.42,metalness:.72}),d3=new _u(1,1,1);function f3(e,{bodyTint:t=9348286,visorColor:n=61695,castShadow:r=!1,yawFix:i=Math.PI,archetype:a=`citizen`}={}){let o=new fi,s=ey(e.scene);s.rotation.y=i;let c={},l=[];s.traverse(e=>{if(e.isBone||e.name&&e.name.includes(`mixamorig`)){let t=e.name.replace(/^mixamorig:?/,``);c[t]=e}if(!e.isMesh)return;e.castShadow=r,e.receiveShadow=!0;let i=(e.material?.name||``).toLowerCase();if(i.includes(`visor`)||i.includes(`joints`))e.material=new cd({color:n,emissive:n,emissiveIntensity:i.includes(`visor`)?1.2:.35,roughness:.3,metalness:.6});else if(e.material){let r=e.material.clone();r.color&&r.color.multiply(new K(t)),r.envMapIntensity=.55,function(e,t){let n=new K(t);e.onBeforeCompile=e=>{e.uniforms.uRimColor={value:n},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRimColor;`).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float rim = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += uRimColor * rim * 0.55;
        `)},e.customProgramCacheKey=()=>`char-rim-v1`}(r,n),e.material=r,r.emissive&&l.push(r)}}),a!==`citizen`&&function(e,t,n,r){let i=e.Spine2||e.Spine1||t,a=e.Head||t,o=new q({color:r}),s=(e,t,n,r,i,a,o,s)=>{let c=new J(d3,s);c.scale.set(t,n,r),c.position.set(i,a,o),e.add(c)},c=e.Spine2&&Math.abs(e.Spine2.position.y)>3?100:1;if(n===`protagonist`)s(i,.24*c,.28*c,.1*c,0,.08*c,-.15*c,u3),s(i,.04*c,.22*c,.03*c,0,.08*c,-.205*c,o),s(i,.28*c,.035*c,.18*c,0,.24*c,0,o);else if(n===`police`||n===`swat`)s(i,.34*c,.3*c,.24*c,0,.07*c,0,u3),s(i,.18*c,.035*c,.02*c,0,.14*c,.125*c,o),n===`swat`&&(s(i,.16*c,.12*c,.22*c,.22*c,.18*c,0,u3),s(i,.16*c,.12*c,.22*c,-.22*c,.18*c,0,u3));else if(n===`triad`||n===`boss`){if(s(i,.18*c,.12*c,.22*c,-.21*c,.18*c,0,u3),s(i,.19*c,.03*c,.23*c,-.21*c,.23*c,0,o),s(i,.045*c,.26*c,.04*c,0,.07*c,-.14*c,o),n===`boss`){let e=new q({color:0xffd166});s(i,.2*c,.13*c,.24*c,.22*c,.2*c,0,u3),s(i,.21*c,.035*c,.25*c,.22*c,.26*c,0,e)}}else n===`vendor`&&(s(a,.24*c,.025*c,.28*c,0,.11*c,.04*c,o),s(i,.28*c,.28*c,.03*c,0,-.04*c,.13*c,u3))}(c,o,a,n);let u=!1;o.add(s);let d=new J(new Su(1.15,1.15).rotateX(-Math.PI*.5),function(){if(l3)return l3;let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,4,32,32,30);return n.addColorStop(0,`rgba(0,0,0,0.68)`),n.addColorStop(.6,`rgba(0,0,0,0.28)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),l3=new q({map:new pu(e),transparent:!0,depthWrite:!1})}());d.position.y=.03,o.add(d);let f=new um(s),p={};for(let t of e.animations||[])p[t.name.toLowerCase()]=f.clipAction(t);let m=p.idle||Object.values(p)[0];m&&m.play();let h=`idle`;return{root:o,model:s,bones:c,mixer:f,setAnim:function(e,t=1){let n=e.toLowerCase(),r=p[n]||p.idle;if(!r||(r.timeScale=t,h===n))return;let i=p[h];r.reset().setEffectiveWeight(1).fadeIn(.16).play(),i&&i.fadeOut(.16),h=n},hasAnim:function(e){return!!p[e.toLowerCase()]},setHitFlash:function(e,t=0xff2244){if(e>.01){u=!0;for(let n=0;n<l.length;n++)l[n].emissive.setHex(t),l[n].emissiveIntensity=e*1.35}else if(u){u=!1;for(let e=0;e<l.length;e++)l[e].emissive.setHex(0),l[e].emissiveIntensity=0}}}}function p3(e,t){if(!e)return;let{aimBlend:n=0,aimPitch:r=0,twoHanded:i=!1,recoil:a=0,reloadPhase:o=0,meleePhase:s=0,meleeStep:c=0,airborne:l=0,flinch:u=0,hitVariant:d=0,deathStyle:f=`crumple_fwd`,npcGesture:p=`none`,gestureTime:m=0,collapseProgress:h=0,dodgePhase:g=0,breathTime:_=0,strafeTwist:v=0,adsCrouch:y=0}=t;if(h>.01){let t=Math.min(1,h),n=t*t*(3-2*t);if(f===`back_launch`)e.Spine1&&(e.Spine1.rotation.x-=.62*n),e.Spine2&&(e.Spine2.rotation.x-=.45*n),e.Head&&(e.Head.rotation.x-=.55*n),e.RightArm&&(e.RightArm.rotation.z-=.95*n,e.RightArm.rotation.x-=.8*n),e.LeftArm&&(e.LeftArm.rotation.z+=.95*n,e.LeftArm.rotation.x-=.72*n),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=.42*n),e.LeftLeg&&(e.LeftLeg.rotation.x+=.35*n),e.RightUpLeg&&(e.RightUpLeg.rotation.x+=.18*n),e.RightLeg&&(e.RightLeg.rotation.x+=.52*n);else if(f===`spin_fall`)e.Spine1&&(e.Spine1.rotation.y+=.55*n,e.Spine1.rotation.x-=.32*n),e.Spine2&&(e.Spine2.rotation.y+=.45*n,e.Spine2.rotation.z+=.28*n),e.Head&&(e.Head.rotation.y+=.5*n,e.Head.rotation.x-=.45*n),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=.62*n),e.LeftLeg&&(e.LeftLeg.rotation.x+=1.08*n),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=.22*n),e.RightLeg&&(e.RightLeg.rotation.x+=.48*n),e.RightArm&&(e.RightArm.rotation.z-=.85*n),e.LeftArm&&(e.LeftArm.rotation.z+=.52*n);else{let n=Math.min(1,t/.5),r=n*n*(3-2*n),i=Math.max(0,(t-.32)/.68),a=i*i*(3-2*i);e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=.68*r),e.LeftLeg&&(e.LeftLeg.rotation.x+=1.15*r),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=.48*r),e.RightLeg&&(e.RightLeg.rotation.x+=.88*r),e.Spine1&&(e.Spine1.rotation.x+=.48*a),e.Spine2&&(e.Spine2.rotation.x+=.38*a),e.Head&&(e.Head.rotation.x+=.42*a),e.RightArm&&(e.RightArm.rotation.z-=.58*a),e.LeftArm&&(e.LeftArm.rotation.z+=.58*a)}}else if(g>.01){let t=Math.sin(g*Math.PI);e.Spine1&&(e.Spine1.rotation.x+=t*.72),e.Spine2&&(e.Spine2.rotation.x+=t*.35),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=t*.68),e.LeftLeg&&(e.LeftLeg.rotation.x+=t*.95),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=t*.45),e.RightLeg&&(e.RightLeg.rotation.x+=t*.72),e.RightArm&&(e.RightArm.rotation.x=-.65*t),e.LeftArm&&(e.LeftArm.rotation.x=-.65*t)}else if(o>.01){let t=o;e.Spine2&&(e.Spine2.rotation.y+=.25),e.RightArm&&(e.RightArm.rotation.x=-.95,e.RightArm.rotation.z=.38),e.RightForeArm&&(e.RightForeArm.rotation.x=-.82,e.RightForeArm.rotation.y=-.55);let n=-.4,r=-.2,i=-.5;if(t<.32){let e=t/.32;n=fn.lerp(-.9,.22,e),r=fn.lerp(-.4,.15,e),i=fn.lerp(-.5,-1.15,e)}else if(t<.64){let e=(t-.32)/.32;n=fn.lerp(.22,-.95,e),r=fn.lerp(.15,-.58,e),i=fn.lerp(-1.15,-.85,e)}else if(t<.88){let e=Math.sin((t-.64)/.24*Math.PI);n=-1.02+e*.28,r=-.52,i=-.92-e*.32}else{let e=(t-.88)/.12;n=fn.lerp(-1.02,-1.1,e),r=-.5,i=fn.lerp(-.92,-.65,e)}e.LeftArm&&(e.LeftArm.rotation.x=n,e.LeftArm.rotation.y=r),e.LeftForeArm&&(e.LeftForeArm.rotation.x=i)}else{if(n>.01){let t=n,o=fn.clamp(r,-.52,.52),s=a*a;e.Spine1&&(e.Spine1.rotation.y+=.22*t,e.Spine1.rotation.x+=(-.06+s*.12)*t),e.Spine2&&(e.Spine2.rotation.y+=.3*t,e.Spine2.rotation.x+=(-.08+o*.32-s*.22)*t),e.Head&&(e.Head.rotation.y-=.44*t,e.Head.rotation.x+=o*.28*t),e.RightShoulder&&(e.RightShoulder.rotation.y+=.12*t),e.RightArm&&(e.RightArm.rotation.x=fn.lerp(e.RightArm.rotation.x,-1.36+o*.85-s*.38,t),e.RightArm.rotation.y=fn.lerp(e.RightArm.rotation.y,.16,t),e.RightArm.rotation.z=fn.lerp(e.RightArm.rotation.z,.18,t)),e.RightForeArm&&(e.RightForeArm.rotation.x=fn.lerp(e.RightForeArm.rotation.x,-.22-s*.28,t),e.RightForeArm.rotation.z=fn.lerp(e.RightForeArm.rotation.z,-.08,t)),e.LeftArm&&(i?(e.LeftArm.rotation.x=fn.lerp(e.LeftArm.rotation.x,-1.16+o*.78-s*.2,t),e.LeftArm.rotation.y=fn.lerp(e.LeftArm.rotation.y,-.62,t),e.LeftArm.rotation.z=fn.lerp(e.LeftArm.rotation.z,-.32,t)):(e.LeftArm.rotation.x=fn.lerp(e.LeftArm.rotation.x,-1.12+o*.72-s*.18,t),e.LeftArm.rotation.y=fn.lerp(e.LeftArm.rotation.y,-.48,t),e.LeftArm.rotation.z=fn.lerp(e.LeftArm.rotation.z,-.22,t))),e.LeftForeArm&&(e.LeftForeArm.rotation.x=fn.lerp(e.LeftForeArm.rotation.x,i?-.74:-.58,t),e.LeftForeArm.rotation.z=fn.lerp(e.LeftForeArm.rotation.z,.42,t))}if(s>.01){let t=0,n=0;if(s<.12)t=Math.sin(s/.12*Math.PI*.5);else if(s<.38){let e=(s-.12)/.26;t=1-e,n=1-(1-e)**3}else if(s<.54)n=1;else{let e=(s-.54)/.46;n=Math.cos(e*Math.PI*.5)}if(c===0)e.Spine1&&(e.Spine1.rotation.y+=t*.26-n*.48),e.Spine2&&(e.Spine2.rotation.y+=t*.34-n*.72,e.Spine2.rotation.x+=n*.2),e.RightArm&&(e.RightArm.rotation.x=fn.lerp(e.RightArm.rotation.x,-1.62+t*.42,Math.max(t,n)),e.RightArm.rotation.z+=n*.28-t*.18),e.RightForeArm&&(e.RightForeArm.rotation.x=fn.lerp(e.RightForeArm.rotation.x,-.1-t*.85,Math.max(t,n))),e.LeftArm&&(e.LeftArm.rotation.x=fn.lerp(e.LeftArm.rotation.x,-.82,n));else if(c===1)e.Spine1&&(e.Spine1.rotation.y-=t*.32-n*.58),e.Spine2&&(e.Spine2.rotation.y-=t*.42-n*.88,e.Spine2.rotation.x+=n*.25),e.LeftArm&&(e.LeftArm.rotation.x=fn.lerp(e.LeftArm.rotation.x,-1.64+t*.48,Math.max(t,n)),e.LeftArm.rotation.z-=n*.34-t*.22),e.LeftForeArm&&(e.LeftForeArm.rotation.x=fn.lerp(e.LeftForeArm.rotation.x,-.16-t*.78,Math.max(t,n))),e.RightArm&&(e.RightArm.rotation.x=fn.lerp(e.RightArm.rotation.x,-.62,n));else{let r=s<.24?Math.sin(s/.24*Math.PI):0;e.Spine1&&(e.Spine1.rotation.x-=n*.48,e.Spine1.rotation.y+=t*.35-n*.62),e.Spine2&&(e.Spine2.rotation.z-=n*.22,e.Spine2.rotation.y-=n*.38),e.RightUpLeg&&(e.RightUpLeg.rotation.x=fn.lerp(e.RightUpLeg.rotation.x,-1.68,n),e.RightUpLeg.rotation.z-=n*.42),e.RightLeg&&(e.RightLeg.rotation.x=fn.lerp(e.RightLeg.rotation.x,r*1.15+.12,Math.max(r,n))),e.LeftArm&&(e.LeftArm.rotation.x-=n*.92),e.RightArm&&(e.RightArm.rotation.z-=n*.78)}}if(l>.01&&(e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=.48*l),e.LeftLeg&&(e.LeftLeg.rotation.x+=.68*l),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=.32*l),e.RightLeg&&(e.RightLeg.rotation.x+=.5*l)),p===`chat`){let t=Math.sin(m*3.8);e.RightArm&&(e.RightArm.rotation.x-=.42+t*.14),e.RightForeArm&&(e.RightForeArm.rotation.x-=.65+t*.18),e.Head&&(e.Head.rotation.x+=Math.sin(m*2.1)*.12)}else p===`call`?(e.RightArm&&(e.RightArm.rotation.x=-1.05,e.RightArm.rotation.z=-.35),e.RightForeArm&&(e.RightForeArm.rotation.x=-1.65),e.Head&&(e.Head.rotation.z=.14)):p===`cower`&&(e.Spine1&&(e.Spine1.rotation.x+=.48),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=.72),e.LeftLeg&&(e.LeftLeg.rotation.x+=1.25),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=.72),e.RightLeg&&(e.RightLeg.rotation.x+=1.25),e.RightArm&&(e.RightArm.rotation.x=-1.45,e.RightArm.rotation.z=-.4),e.RightForeArm&&(e.RightForeArm.rotation.x=-1.45),e.LeftArm&&(e.LeftArm.rotation.x=-1.45,e.LeftArm.rotation.z=.4),e.LeftForeArm&&(e.LeftForeArm.rotation.x=-1.45));if(u>.01){let t=Math.sin(Math.min(1,u)*Math.PI*.82)*Math.min(1.35,u);if(d===0)e.Head&&(e.Head.rotation.x-=t*.92,e.Head.rotation.y+=t*.58),e.Spine2&&(e.Spine2.rotation.x-=t*.65),e.Spine1&&(e.Spine1.rotation.x-=t*.25),e.RightArm&&(e.RightArm.rotation.z-=t*.52),e.LeftArm&&(e.LeftArm.rotation.z+=t*.52),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=t*.22),e.LeftLeg&&(e.LeftLeg.rotation.x+=t*.36);else if(d===1)e.Spine1&&(e.Spine1.rotation.x+=t*.68),e.Spine2&&(e.Spine2.rotation.x+=t*.52),e.Head&&(e.Head.rotation.x+=t*.34),e.RightArm&&(e.RightArm.rotation.x-=t*.65,e.RightArm.rotation.z+=t*.24),e.LeftArm&&(e.LeftArm.rotation.x-=t*.65,e.LeftArm.rotation.z-=t*.24),e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=t*.32),e.LeftLeg&&(e.LeftLeg.rotation.x+=t*.52),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=t*.28),e.RightLeg&&(e.RightLeg.rotation.x+=t*.44);else{let n=d===2?1:-1;e.Spine1&&(e.Spine1.rotation.y+=n*.42*t,e.Spine1.rotation.z+=n*.14*t),e.Spine2&&(e.Spine2.rotation.y+=n*.4*t,e.Spine2.rotation.z+=n*.12*t,e.Spine2.rotation.x-=.28*t),e.Head&&(e.Head.rotation.y-=n*.35*t,e.Head.rotation.x-=.24*t),n>0&&e.LeftArm&&(e.LeftArm.rotation.x-=t*.72),n<0&&e.RightArm&&(e.RightArm.rotation.x-=t*.72)}}if(_>0){let t=Math.sin(_*2.1);e.Spine1&&(e.Spine1.rotation.x+=t*.022),e.Spine2&&(e.Spine2.rotation.x+=t*.028),e.RightArm&&(e.RightArm.rotation.z-=t*.018),e.LeftArm&&(e.LeftArm.rotation.z+=t*.018)}Math.abs(v)>.01&&(e.Hips&&(e.Hips.rotation.y+=v*.42),e.Spine1&&(e.Spine1.rotation.y-=v*.22),e.Spine2&&(e.Spine2.rotation.y-=v*.2)),y>.01&&(e.LeftUpLeg&&(e.LeftUpLeg.rotation.x-=y*.16),e.LeftLeg&&(e.LeftLeg.rotation.x+=y*.28),e.RightUpLeg&&(e.RightUpLeg.rotation.x-=y*.14),e.RightLeg&&(e.RightLeg.rotation.x+=y*.24),e.Spine1&&(e.Spine1.rotation.x+=y*.08))}}var m3=new G,h3=new G,g3=new G;function _3(e,t,n,r=-4.5,i=22){let a=f3(t.soldierGltf,{bodyTint:0x9ab4d4,visorColor:61695,castShadow:!0,yawFix:Math.PI,archetype:`protagonist`});a.root.position.set(r,0,i),e.add(a.root);let o=new fi;a.root.add(o);let s={};for(let e of i3){let n=c3(e,t);n.group.visible=!1,o.add(n.group),s[e]=n}let c=n?n.createCharacterCollider(r,0,i):null,l={mesh:a.root,model:a.model,bones:a.bones,mixer:a.mixer,setAnim:a.setAnim,breathClock:0,bankRoll:0,strafeTwist:0,weaponAnchor:o,weaponRigs:s,charHandle:c,x:r,y:0,z:i,vx:0,vy:0,vz:0,heading:Math.PI,hp:100,maxHp:100,armor:60,maxArmor:100,cash:2500,onGround:!0,vehicle:null,shootCooldown:0,invulnTimer:0,radius:.52,currentWeapon:`pistol`,ownedWeapons:new Set([`unarmed`,`pistol`,`smg`]),ammoInMag:{pistol:12,smg:32,shotgun:6,railgun:8},ammoReserve:{pistol:96,smg:160,shotgun:30,railgun:32},grenades:3,maxGrenades:6,damageMult:1,reloadSpeedMult:1,dodgeTimer:0,dodgeCooldown:0,dodgeDirX:0,dodgeDirZ:0,reloadTimer:0,reloadDuration:1.2,isAds:!1,aimHoldTimer:0,aimBlend:0,aimPitch:0,recoil:0,meleeTimer:0,meleeDuration:.34,meleeStep:0,meleeComboReset:0,lungeVx:0,lungeVz:0,lungeTimer:0,hitFlinch:0,airborneBlend:0,setVisible(e){a.root.visible=e},getWeaponSpec(){return a3[this.currentWeapon]||a3.pistol},triggerDodge(e,t,n){if(this.vehicle||!this.onGround||this.dodgeCooldown>0)return!1;let r=-Math.sin(n),i=-Math.cos(n),a=Math.cos(n),o=-Math.sin(n),s=a*e+r*-t,c=o*e+i*-t,l=Math.hypot(s,c);return l>.1?(s/=l,c/=l):(s=Math.sin(this.heading),c=Math.cos(this.heading)),this.dodgeDirX=s,this.dodgeDirZ=c,this.dodgeTimer=.34,this.dodgeCooldown=.95,this.invulnTimer=Math.max(this.invulnTimer,.36),this.heading=Math.atan2(s,c),!0},switchWeapon(e){if(!a3[e]||!this.ownedWeapons.has(e))return!1;if(this.currentWeapon===e)return!0;this.currentWeapon=e,this.reloadTimer=0;for(let t of i3)this.weaponRigs[t]&&(this.weaponRigs[t].group.visible=t===e&&a3[e].isGun);return!0},startReload(){let e=this.getWeaponSpec();if(!e.isGun||this.reloadTimer>0)return!1;let t=this.ammoInMag[e.id]||0,n=this.ammoReserve[e.id]||0;return t>=e.magSize||n<=0?!1:(this.reloadDuration=e.reloadTime,this.reloadTimer=e.reloadTime,!0)},triggerMelee(){if(this.meleeTimer>.08)return!1;this.meleeDuration=this.meleeStep===2?.42:.32,this.meleeTimer=this.meleeDuration,this.meleeComboReset=1.25;let e=this.meleeStep;return e===2&&this.onGround&&(this.vy=3.2,this.onGround=!1),this.meleeStep=(this.meleeStep+1)%3,{step:e}},getMuzzleWorldPos(e=g3){let t=this.weaponRigs[this.currentWeapon];return t&&a3[this.currentWeapon]?.isGun?(a.root.updateMatrixWorld(!0),t.muzzleTip.getWorldPosition(e),e):e.set(this.x+Math.sin(this.heading)*.5,this.y+1.38,this.z+Math.cos(this.heading)*.5)},damage(e){if(!(this.invulnTimer>0)){if(this.hitFlinch=1,this.timeSinceHit=0,this.armor>0){let t=Math.min(this.armor,e*.65);this.armor-=t,e-=t}this.hp=Math.max(0,this.hp-e)}},reset(e,t){this.x=e,this.y=0,this.z=t,this.vx=this.vy=this.vz=0,this.heading=Math.PI,this.hp=this.maxHp,this.armor=60,this.timeSinceHit=10,this.vehicle=null,this.invulnTimer=1.5,this.reloadTimer=0,this.meleeTimer=0,this.isAds=!1,this.setVisible(!0),this.charHandle&&this.charHandle.body.setTranslation({x:e,y:.9,z:t},!0),a.root.position.set(e,0,t)},timeSinceHit:10};return s.pistol.group.visible=!0,l}var v3=[`오늘 구룡 야시장 샤오미엔 끝내주더라`,`공안 드론 요즘 너무 자주 뜨네...`,`저 빨간 용영 하이퍼카 봤어? 미쳤던데`,`비 오는 날엔 네온 광장이 제일 예뻐`,`흑시장 무기점에 신형 샷건 들어왔대`,`홍야 구시가지 쪽에 갱단들 모인다더라`,`스카이 금융구 야경 진짜 높다...`],y3=[`안녕! 구룡 야시장 노점 국수 먹으면 체력 확 차.`,`조심해, 공안 순찰대가 요즘 빡세게 돌아.`,`수배 올라가면 초록색 수리소(賽博改裝)로 튀어!`,`야시장 흑시장(賽博軍火)에서 샷건 파는 거 알지?`,`양자 부두 점프대에서 날아보면 보너스 준대!`],b3=[`으악! 총이다!!`,`미친놈이다! 도망쳐!`,`공안 불러!!`,`살려주세요!`],x3=[`구룡 구역에서 나대냐?!`,`오늘 제대로 걸렸어!`,`주먹 맛 좀 볼래?!`];function S3(e,t,n,r=14){let i=[9347770,0xb88f84,8037546,0xa88eb8,0xb8ab88,8562838],a=[61695,0xff4275,0xffc94d,65450,0xb388ff],o=[],s=!!t.xbotGltf;for(let n=0;n<r;n++){let r=t6(0,0,14,66),c=n%6==0?`vendor`:n%5==0?`triad`:`citizen`,l=s&&c!==`triad`,u=f3(c===`triad`?t.gangCharGltf||t.soldierGltf:l?n%2==0?t.xbotGltf:t.citizenFemaleGltf||t.xbotGltf:t.soldierGltf,{bodyTint:c===`triad`?9056828:c===`vendor`?0xc8a464:i[n%i.length],visorColor:c===`triad`?0xff4275:c===`vendor`?0xffc94d:a[n%a.length],castShadow:!1,yawFix:l?0:Math.PI,archetype:c});u.root.position.set(r.x,.22,r.z),u.setAnim(c===`vendor`?`idle`:`walk`,.85),e.add(u.root),o.push({mesh:u.root,bones:u.bones,mixer:u.mixer,setAnim:u.setAnim,hasAnim:u.hasAnim,setHitFlash:u.setHitFlash,role:c,name:c===`vendor`?`야시장 노점상`:c===`triad`?`구룡 갱단원`:`신충칭 시민`,x:r.x,z:r.z,dirX:Math.random()<.5?1:-1,dirZ:0,speed:c===`vendor`?0:1.8+Math.random()*.9,hp:c===`triad`?80:60,maxHp:c===`triad`?80:60,state:c===`vendor`?`vendor`:`walk`,chatPartner:null,stateTimer:2+Math.random()*5,speechText:c===`vendor`?`따끈한 충칭 샤오미엔 ¥60!`:``,speechTimer:c===`vendor`?5:0,reportedPolice:!1,attackCooldown:0,comboStep:0,hitFlinch:0,hitFlash:0,hitVariant:0,deathStyle:`crumple_fwd`,knockVx:0,knockVz:0,staggerTimer:0,collapseAnim:0,fleeTimer:0,turnTimer:3+Math.random()*6,hitCooldown:0,knockedTimer:0})}return o}function C3(e,t,n,r,i,a,o=!1){let s=!!t.xbotGltf&&!o,c=f3(s?t.xbotGltf:t.gangCharGltf||t.soldierGltf,{bodyTint:o?9057342:0xb09c88,visorColor:o?0xff3b5c:0xffc94d,castShadow:!1,yawFix:s?0:Math.PI,archetype:o?`triad`:`citizen`});c.root.position.set(n,0,r),c.setAnim(`run`,1.1),e.add(c.root);let l=Math.hypot(i,a)||1;return{mesh:c.root,bones:c.bones,mixer:c.mixer,setAnim:c.setAnim,hasAnim:c.hasAnim,setHitFlash:c.setHitFlash,role:o?`triad`:`citizen`,name:o?`분노한 차주`:`도망치는 운전자`,x:n,z:r,dirX:i/l,dirZ:a/l,speed:6.4,hp:o?75:50,maxHp:o?75:50,state:o?`fight`:`flee`,stateTimer:9,speechText:o?`내 차에서 내려!!`:`내 차!! 도둑이야!!`,speechTimer:3.5,reportedPolice:!1,attackCooldown:1,comboStep:0,hitFlinch:0,hitFlash:0,hitVariant:0,deathStyle:`crumple_fwd`,knockVx:0,knockVz:0,staggerTimer:0,collapseAnim:0,fleeTimer:8.5,turnTimer:5,hitCooldown:1,knockedTimer:0,temporary:!0}}var w3=0;function T3(e,t,n,r=30,i=!1){let a=r*r,o=!1;for(let r of e){if(r.knockedTimer>0)continue;let e=r.x-t,s=r.z-n,c=e*e+s*s;if(c<a){let t=Math.sqrt(c)||1;r.dirX=e/t,r.dirZ=s/t,r.chatPartner=null,r.role===`triad`&&t<22?(r.state=`fight`,r.speechText=x3[Math.floor(Math.random()*x3.length)],r.speechTimer=3):!i&&w3<=0&&!o&&t>10&&t<28&&!r.reportedPolice?(o=!0,w3=20,r.state=`call_police`,r.stateTimer=4.8,r.speechText=`📞 공안 신고 중! (제지 가능)`,r.speechTimer=4.8):t<12&&Math.random()<.45?(r.state=`cower`,r.stateTimer=5,r.speechText=b3[Math.floor(Math.random()*b3.length)],r.speechTimer=2.8):(r.state=`flee`,r.fleeTimer=7.5,r.speechText=b3[Math.floor(Math.random()*b3.length)],r.speechTimer=2.6)}}}function E3(e,t,n,r,i,a={}){if(!e||e.knockedTimer>0)return!1;let{isCrit:o=!1,isHeavy:s=!1}=a||{};e.hp-=t,e.hitFlash=1,e.hitFlinch=o||s?1.25:1,e.hitVariant=o?0:s?1:2+Math.floor(Math.random()*2),e.staggerTimer=s?.48:.25,e.chatPartner=null;let c=Math.hypot(n,r)||1,l=n/c,u=r/c;return e.knockVx=l*(s?10.5:4.8),e.knockVz=u*(s?10.5:4.8),e.dirX=l,e.dirZ=u,e.role===`triad`?(e.state=`fight`,e.speechText=`이 자식이!!`,e.speechTimer=2.5):(e.state=`flee`,e.fleeTimer=8,e.speechText=`악! 살려줘!`,e.speechTimer=2.4),i&&i.spawnHitImpact(e.x,.22+1.15,e.z,!0,{isCrit:o,isHeavy:s,dirX:l,dirZ:u}),e.hp<=0&&(e.knockedTimer=8,e.collapseAnim=.01,e.hitCooldown=8.5,e.speechTimer=0,e.deathStyle=s?`back_launch`:o?`spin_fall`:`crumple_fwd`,i&&(i.spawnPickup(`cash`,e.x,.22,e.z,e.role===`triad`?220:90+Math.floor(Math.random()*80)),i.spawnBloodPool?.(e.x,.245,e.z,e.role===`triad`?1.45:1.25)),!0)}function e6(e,t,n,r,i,a,o){if(!e||e.knockedTimer>0)return;e.chatPartner=null,e.dirX=n.x-e.x,e.dirZ=n.z-e.z;let s=Math.hypot(e.dirX,e.dirZ)||1;if(e.dirX/=s,e.dirZ/=s,t===`buy`&&e.role===`vendor`){if(n.cash<60){e.speechText=`돈이 모자라네, ¥60이야!`,e.speechTimer=2.6,o.showNotification(`현금 부족 (필요: ¥60)`);return}n.cash-=60,n.hp=Math.min(n.maxHp,n.hp+35),n.armor=Math.min(n.maxArmor,n.armor+15),a.playPickup(),e.speechText=`맛있게 먹어! 기운 날 거야!`,e.speechTimer=3,o.showNotification(`충칭 샤오미엔 섭취! 체력 +35 · 방탄 +15`)}else if(t===`greet`)e.state=`chat`,e.stateTimer=3.5,e.speechText=e.role===`triad`?`볼일 없으면 빨리 꺼져.`:e.role===`vendor`?`어서 와! 샤오미엔 한 그릇 ¥60에 줄게!`:y3[Math.floor(Math.random()*y3.length)],e.speechTimer=3.6;else if(t===`provoke`){if(e.role===`triad`)e.state=`fight`,e.speechText=x3[Math.floor(Math.random()*x3.length)],e.speechTimer=3,o.showNotification(`구룡 갱단원이 적대적으로 변했습니다!`);else if(e.state===`call_police`)e.reportedPolice=!0,e.state=`flee`,e.fleeTimer=7,e.dirX=-e.dirX,e.dirZ=-e.dirZ,e.speechText=`아, 알겠어요! 신고 안 할게요!`,e.speechTimer=2.6,o.showNotification(`목격자 신고 저지 성공!`);else{let t=90+Math.floor(Math.random()*110);i.spawnPickup(`cash`,e.x,.22,e.z,t),e.state=`flee`,e.fleeTimer=8,e.dirX=-e.dirX,e.dirZ=-e.dirZ,e.speechText=`돈 줄게요! 제발 살려주세요!`,e.speechTimer=3,r.addHeat(16),o.showNotification(`시민 협박 성공! 현금 ¥${t} 드랍`)}}}function t6(e,t,n=20,r=68){let i=Math.random()*Math.PI*2,a=n+Math.random()*(r-n),o=e+Math.cos(i)*a,s=t+Math.sin(i)*a,c=Math.round(o/76)*76,l=Math.round(s/76)*76,u=Math.random()<.5?-1:1;return Math.random()<.5?{x:c+u*13.5,z:s}:{x:o,z:l+u*13.5}}var n6=new G,r6=new G,i6=new G;function a6(e,t,n,r,i){let a=0,o=0,s=!1,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=[],g=[],_=[],v=[],y=new dp(0xff1e3c,0,26,1.5),b=new dp(2002175,0,26,1.5);e.add(y,b);function x(t){a=0,o=0,s=!1,c=0,l=0,f=0,p=0,m=0,function(){for(let t of g)e.remove(t.mesh);g=[]}(),function(){for(let t of h)e.remove(t.group);h=[]}(),function(){for(let t of _)e.remove(t.mesh);_=[]}();for(let n=v.length-1;n>=0;n--){let r=v[n];if(r.sirenActive=!1,r.driverType!==`player`&&(r.driverType=`none`,t)){let a=t.indexOf(r);a>=0&&(e.remove(r.mesh),i?.removeVehicleBody&&r.phys&&i.removeVehicleBody(r.phys),t.splice(a,1),v.splice(n,1))}}}function S(t,n,i=!1){let a=f3(r.policeCharGltf||r.soldierGltf,{bodyTint:i?1843758:2505052,visorColor:i?0xff2e4c:2795775,castShadow:!1,yawFix:Math.PI,archetype:i?`swat`:`police`});a.root.position.set(t,0,n);let o=new J(new _u(.18,.08,.12),new q({color:0xff1e3c}));o.position.set(.24,1.55,0),a.root.add(o);let s=c3(i?`shotgun`:`smg`,r,0xff2e4c);return a.root.add(s.group),e.add(a.root),{mesh:a.root,bones:a.bones,mixer:a.mixer,setAnim:a.setAnim,setHitFlash:a.setHitFlash,weaponRig:s,beacon:o,x:t,z:n,heading:0,hp:i?110:75,maxHp:i?110:75,isSwatOfficer:i,shootTimer:1.1+Math.random()*.8,recoil:0,hitFlinch:0,hitFlash:0,hitVariant:0,deathStyle:`crumple_fwd`,knockVx:0,knockVz:0,staggerTimer:0,aimBlend:0,deadTimer:0,dead:!1,strafeSign:Math.random()<.5?1:-1}}function C(t,n){let r=new fi;r.position.set(t,22,n);let i=new J(new vu(1.6,2,.75,8),new cd({color:1449774,metalness:.75,roughness:.25}));r.add(i);let a=new J(new wu(.45,8,8),new q({color:0xff2e4c}));a.position.set(0,-.35,1.35),r.add(a);let o=new J(new _u(.4,.2,.4),new q({color:0xff1e3c}));o.position.set(-1.5,.45,0),r.add(o);let s=new J(new _u(.4,.2,.4),new q({color:2002175}));s.position.set(1.5,.45,0),r.add(s);let c=new q({color:0xdff6ff,transparent:!0,opacity:.14,blending:2,side:2,depthWrite:!1}),l=new J(new yu(8.5,23,18,1,!0),c);return l.position.set(0,-11.5,0),r.add(l),e.add(r),{mesh:r,x:t,y:22,z:n,orbitAngle:Math.random()*Math.PI*2,hp:80,shootTimer:3,redL:o,blueL:s,beam:l}}function w(a,o,s=!1){let c=Math.random()*Math.PI*2,l=64+Math.random()*32,u=Math.max(-t.worldHalf+18,Math.min(t.worldHalf-18,o.x+Math.cos(c)*l)),d=Math.max(-t.worldHalf+18,Math.min(t.worldHalf-18,o.z+Math.sin(c)*l));Math.random()<.5?u=t.roadCenters.reduce((e,t)=>Math.abs(t-u)<Math.abs(e-u)?t:e):d=t.roadCenters.reduce((e,t)=>Math.abs(t-d)<Math.abs(e-d)?t:e);let f=Math.atan2(o.x-u,o.z-d),p=T4(s?`swat`:`police`,u,d,f,r,n,i);return p.driverType=`police`,p.isOccupied=!0,p.sirenActive=!0,e.add(p.mesh),a.push(p),v.push(p),p}return{getStars:()=>o,getHeat:()=>a,isSeen:()=>s,getEvasionProgress:()=>c,getBustProgress:()=>l,getPoliceVehicles:()=>v,getFootCops:()=>_,getDrones:()=>g,addHeat:function(e){var t;if(e<=0)return;a=Math.min(660,a+e),p=0;let n=(t=a)>=560?5:t>=400?4:t>=260?3:t>=135?2:+(t>=45);n>o?(o=n,c=0,f=3.2):s&&(c=Math.max(0,c-.25))},clearWanted:x,update:function(n,r,T,E,D,O,k,A){let j=T.vehicle?T.vehicle.x:T.x,M=T.vehicle?T.vehicle.y+.9:T.y+1.25,N=T.vehicle?T.vehicle.z:T.z,P=T.vehicle?Math.abs(T.vehicle.speed):Math.hypot(T.vx,T.vz),ee=T.vehicle?T.vehicle.heading:T.heading,te=Math.sin(r*16)>0,F=null,I=1/0;for(let e of E)if(e.spec.isPolice){if(e.sirenActive&&!e.destroyed){e.sirenRed&&e.sirenRed.material.color.setHex(te?0xff1e3c:2820110),e.sirenBlue&&e.sirenBlue.material.color.setHex(te?597043:2795775);let t=Math.hypot(e.x-j,e.z-N);t<I&&(I=t,F=e)}else e.sirenRed&&e.sirenRed.material.color.setHex(4853272),e.sirenBlue&&e.sirenBlue.material.color.setHex(863053)}if(F&&I<65){let e=Math.max(0,1-I/65);y.intensity=te?38*e:0,b.intensity=te?0:38*e,y.position.set(F.x-.6,F.y+3,F.z),b.position.set(F.x+.6,F.y+3,F.z)}else y.intensity=0,b.intensity=0;for(let e=v.length-1;e>=0;e--){let t=v[e];(t.destroyed||t.driverType===`player`)&&v.splice(e,1)}if(p+=n,f>0&&(f=Math.max(0,f-n)),m>0&&(m=Math.max(0,m-n)),o===0){a>0&&p>3&&(a=Math.max(0,a-n*7.5)),c=0,l=0,s=!1;return}let ne=[0,1,2,3,4,4][o],re=o>=5?2:+(o>=4),ie=o>=5?2:+(o>=3),ae=T.vehicle?o>=3?2:+(o>=2):[0,1,2,3,4,4][o];if((u-=n)<=0){let n=v.filter(e=>e.typeId===`swat`).length;v.length<ne?(w(E,{x:j,z:N},n<re),u=o===1?4.5:3.2):o>=3&&h.length<2?(function(n,r,i){let a=n+Math.sin(i)*88,o=r+Math.cos(i)*88,s=t.roadCenters.reduce((e,t)=>Math.abs(t-a)<Math.abs(e-a)?t:e),c=t.roadCenters.reduce((e,t)=>Math.abs(t-o)<Math.abs(e-o)?t:e),l=Math.abs(Math.sin(i))>Math.abs(Math.cos(i)),u=new fi,d=l?s:a,f=l?o:c;u.position.set(Math.max(-t.worldHalf+24,Math.min(t.worldHalf-24,d)),0,Math.max(-t.worldHalf+24,Math.min(t.worldHalf-24,f))),l||(u.rotation.y=Math.PI*.5);let p=new cd({color:1712688,roughness:.5,metalness:.6}),m=new q({color:0xff3b3b});for(let e of[-5.2,0,5.2]){let t=new J(new _u(3.6,1.15,.9),p);t.position.set(e,.58,0),t.castShadow=!0,u.add(t);let n=new J(new _u(3.7,.25,.96),m);n.position.set(e,.95,0),u.add(n)}e.add(u),h.push({group:u,x:u.position.x,z:u.position.z,life:42})}(j,N,ee),u=6.5):u=1.6}d-=n;let oe=_.filter(e=>!e.dead).length;if(d<=0&&oe<ae){let e=null,n=null;if(F&&I<34)e=F.x+Math.cos(F.heading)*2.4,n=F.z-Math.sin(F.heading)*2.4;else if(!T.vehicle){let r=Math.random()*Math.PI*2,i=26+Math.random()*14;e=Math.max(-t.worldHalf+14,Math.min(t.worldHalf-14,j+Math.cos(r)*i)),n=Math.max(-t.worldHalf+14,Math.min(t.worldHalf-14,N+Math.sin(r)*i))}e!==null&&(_.push(S(e,n,o>=4&&Math.random()<.5)),d=o===1?5:3.6)}for(;g.length<ie&&m<=0;)g.push(C(j+(Math.random()-.5)*44,N+(Math.random()-.5)*44));let L=!1;for(let r=0;r<v.length;r++){let a=v[r],s=j-a.x,c=N-a.z,l=Math.hypot(s,c);if(l>175){a.sirenActive=!1,e.remove(a.mesh),i?.removeVehicleBody&&a.phys&&i.removeVehicleBody(a.phys);let t=E.indexOf(a);t>=0&&E.splice(t,1),v.splice(r,1),r--;continue}l<48&&(L=!0);let u=!T.vehicle&&l<16,d=r%2==0?1:-1,f=o>=2&&l>16?Math.min(18,P*.45):0,p=j+Math.sin(ee)*f+Math.cos(ee)*(l<18?0:d*4),m=N+Math.cos(ee)*f-Math.sin(ee)*(l<18?0:d*4),h=r3(Math.atan2(p-a.x,m-a.z)-a.heading),g=fn.clamp(h*2.4,-1,1),_=!!T.vehicle&&l<24&&Math.abs(h)<.7;E4(a,u?{throttle:0,brake:.9,steer:g,drift:!1,boost:!1}:{throttle:Math.abs(h)>1.8&&l<14?.25:.9+o*.04,brake:Math.abs(h)>2&&a.speed>10?.75:0,steer:g,drift:Math.abs(h)>1.2&&a.speed>16,boost:_&&o>=3},n,t,D,!1)}for(let r=_.length-1;r>=0;r--){let i=_[r];if(i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-n*9.5),i.setHitFlash&&i.setHitFlash(i.hitFlash,i.hitVariant===0?0xffb703:0xff2244)),i.staggerTimer>0&&(i.staggerTimer=Math.max(0,i.staggerTimer-n)),Math.hypot(i.knockVx||0,i.knockVz||0)>.08&&(!i.dead||(i.deadBlend||0)<.88)){i.x+=i.knockVx*n,i.z+=i.knockVz*n;let e=Math.exp(-10*n);i.knockVx*=e,i.knockVz*=e;for(let e of t.colliders)if(i.x>e.minX-.6&&i.x<e.maxX+.6&&i.z>e.minZ-.6&&i.z<e.maxZ+.6){i.x-=i.knockVx*n*1.4,i.z-=i.knockVz*n*1.4,i.knockVx=0,i.knockVz=0;break}}if(i.dead){i.deadTimer-=n,i.deadBlend=Math.min(1,(i.deadBlend||0)+n*3.2);let t=i.deadBlend*i.deadBlend;i.deathStyle===`back_launch`?i.mesh.rotation.x=fn.lerp(0,-Math.PI*.47,t):i.deathStyle===`spin_fall`?(i.mesh.rotation.x=fn.lerp(0,-Math.PI*.44,t),i.mesh.rotation.y+=n*(1-i.deadBlend)*4.5):i.mesh.rotation.x=fn.lerp(0,Math.PI*.47,t),i.mesh.position.set(i.x,fn.lerp(i.mesh.position.y,.24,Math.min(1,n*8)),i.z),p3(i.bones,{collapseProgress:i.deadBlend,deathStyle:i.deathStyle}),i.deadBlend>=.99&&i.setHitFlash&&i.setHitFlash(0),i.deadTimer<=0&&(e.remove(i.mesh),_.splice(r,1));continue}i.recoil>0&&(i.recoil=Math.max(0,i.recoil-n*6)),i.hitFlinch>0&&(i.hitFlinch=Math.max(0,i.hitFlinch-n*4.5)),i.beacon.material.color.setHex(te?0xff1e3c:2795775);let a=j-i.x,s=N-i.z,c=Math.hypot(a,s)||1;if(c>110){e.remove(i.mesh),_.splice(r,1);continue}c<38&&(L=!0),i.heading=Math.atan2(a,s);let l=c<34;if(i.staggerTimer>0)i.setAnim(`idle`,1);else if(c>17){let e=o===1?5.2:6.1;i.x+=a/c*e*n,i.z+=s/c*e*n,i.setAnim(`run`,1.05)}else if(c>10){let e=-s/c*i.strafeSign*2.1,t=a/c*i.strafeSign*2.1;i.x+=e*n,i.z+=t*n,i.setAnim(`walk`,.9)}else i.setAnim(`idle`,1);for(let e of t.colliders)i.x>e.minX-.6&&i.x<e.maxX+.6&&i.z>e.minZ-.6&&i.z<e.maxZ+.6&&(i.x-=a/c*.8,i.z-=s/c*.8,i.strafeSign*=-1);i.aimBlend+=((l&&i.staggerTimer<=0?1:.25)-i.aimBlend)*Math.min(1,10*n),i.mixer.update(n),p3(i.bones,{aimBlend:i.aimBlend,aimPitch:0,twoHanded:!0,recoil:i.recoil,flinch:i.hitFlinch,hitVariant:i.hitVariant||0});let u=(i.x%76+76)%76,d=(i.z%76+76)%76,f=u>11&&u<65&&d>11&&d<65?.22:0;if(i.mesh.position.set(i.x,f,i.z),i.mesh.rotation.y=i.heading,i.bones.RightHand&&(i.mesh.updateMatrixWorld(!0),i.bones.RightHand.getWorldPosition(n6),i.mesh.worldToLocal(n6),i.weaponRig.group.position.set(n6.x,n6.y+.04,n6.z+.14),r6.set(j,M,N),i.weaponRig.group.lookAt(r6)),l&&i.staggerTimer<=0&&(i.shootTimer-=n,i.shootTimer<=0)){i.shootTimer=(o===1?2.1:i.isSwatOfficer?1.2:1.55)+Math.random()*.9,i.recoil=1,i.mesh.updateMatrixWorld(!0),i.weaponRig.muzzleTip.getWorldPosition(i6);let e=(Math.random()-.5)*2.2,t=o===1?.24:Math.min(.5,.28+o*.04),n=T.vehicle?Math.min(.24,t*.65):Math.max(.18,t-P*.025),r=Math.random()<n,a=j+(r?0:e),s=N+(r?0:(Math.random()-.5)*2.2);D.spawnMuzzleFlash(i6.x,i6.y,i6.z,0xff4d6d,.75),D.spawnTracer(i6.x,i6.y,i6.z,a,M,s,0xff2e4c),O&&O.playGunshot(`smg`),r&&A&&A(i.isSwatOfficer?8:o===1?4:6)}}for(let t=g.length-1;t>=0;t--){let i=g[t];i.orbitAngle+=n*(.55+t*.2);let a=14+t*6,s=j+Math.cos(i.orbitAngle)*a,c=N+Math.sin(i.orbitAngle)*a,l=s-i.x,u=c-i.z,d=Math.hypot(l,u),f=(18.5+o*.6)*n;d>f&&d>.001?(i.x+=l/d*f,i.z+=u/d*f):(i.x=s,i.z=c),i.y=20+Math.sin(r*2+t)*1.4,i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.y=Math.atan2(j-i.x,N-i.z),i.redL.material.color.setHex(te?0xff1e3c:2229771),i.blueL.material.color.setHex(te?399664:2002175);let p=Math.hypot(j-i.x,N-i.z);p>130?(e.remove(i.mesh),g.splice(t,1),m=14):(p<35&&(L=!0),o>=4&&p<44&&(i.shootTimer-=n,i.shootTimer<=0&&(i.shootTimer=o>=5?1.9:2.9,D.spawnTracer(i.x,i.y-1,i.z,j,1,N,0xff3b5c),A&&A(o>=5?8:5))))}for(let t=h.length-1;t>=0;t--)h[t].life-=n,h[t].life<=0&&(e.remove(h[t].group),h.splice(t,1));if(s=L||=f>0,L){c=Math.max(0,c-n*.35);let e=!T.vehicle&&_.some(e=>!e.dead&&Math.hypot(e.x-j,e.z-N)<3.4);F&&I<9.5&&P<2.4||e&&P<1.8?(l=Math.min(1,l+n*.25))>=1&&k&&k():l=Math.max(0,l-n*.55)}else{l=Math.max(0,l-n*.85);let e=1/(5.5+o*2.1);(c=Math.min(1,c+n*e))>=1&&x(E)}},hitFootCop(e,t,n,r,i,a={}){let o=_[e];if(!o||o.dead)return!1;let{isCrit:s=!1,isHeavy:c=!1}=a||{};o.hp-=t,o.hitFlash=1,o.hitFlinch=s||c?1.25:1,o.hitVariant=s?0:c?1:2+Math.floor(Math.random()*2),o.staggerTimer=c||s?.42:.22;let l=Math.hypot(n,r)||1,u=n/l,d=r/l,f=c?11:4.6;return o.knockVx=u*f,o.knockVz=d*f,i.spawnHitImpact(o.x,1.25,o.z,!0,{isCrit:s,isHeavy:c,dirX:u,dirZ:d}),o.hp<=0&&(o.dead=!0,o.deadTimer=8,o.deathStyle=c?`back_launch`:s?`spin_fall`:`crumple_fwd`,o.weaponRig.group.visible=!1,i.spawnPickup(`cash`,o.x,.2,o.z,o.isSwatOfficer?320:180),i.spawnPickup(`ammo`,o.x+.6,.2,o.z-.4,1),i.spawnBloodPool?.(o.x,.04,o.z,o.isSwatOfficer?1.55:1.35),!0)},hitDrone(t,n,r){let i=g[t];return i?(i.hp-=n,r.spawnSparks(i.x,i.y,i.z,8),i.hp<=0&&(r.spawnExplosion(i.x,i.y,i.z),e.remove(i.mesh),g.splice(t,1),m=16,!0)):!1}}}var o6=new G,s6=new G,c6=new G,l6=[{id:`kowloon_purge`,ch:`CH.1`,act:`ACT 1 · 구룡 입성`,title:`구룡의 피 · 야시장 숙청`,district:`구룡 야시장`,desc:`갱단 지대를 소탕하고 보스 혈아 웨이(血牙 魏)를 제거하세요.`,bonusRewardText:`보상: 방탄복 완충 + EMP 수류탄 2발`,reward:2200,xp:260,startX:-14,startZ:-16,color:0xff4275},{id:`sky_heist`,ch:`CH.2`,act:`ACT 1 · 구룡 입성`,title:`스카이 하이스트 · 황금 프로토타입`,district:`스카이 금융구`,desc:`기업 경비대를 뚫고 황금 하이퍼카를 탈취해 추격을 따돌리세요.`,bonusRewardText:`보상: 황금 하이퍼카 + 전술 샷건 해금!`,reward:3200,xp:360,startX:60,startZ:-38,color:0xffd166},{id:`hongya_hack`,ch:`CH.3`,act:`ACT 2 · 기업 전쟁`,title:`홍야 블랙아웃 · 중계탑 해킹 사수`,district:`홍야 구시가지`,desc:`해킹 구역을 사수하며 2차 웨이브 습격을 버티고 탈출하세요.`,bonusRewardText:`보상: 피하 장갑 무료 강화 (+25 HP/방탄)`,reward:3600,xp:420,startX:-114,startZ:-38,color:61695},{id:`dock_convoy`,ch:`CH.4`,act:`ACT 2 · 기업 전쟁`,title:`양자 부두 · 장갑 호송대 요격`,district:`양자 부두`,desc:`이동 중인 장갑 호송 차량을 무력화하고 보스 철벽 캉을 제압하세요.`,bonusRewardText:`보상: 화력 오버클럭 무료 강화 (+15% 피해)`,reward:4200,xp:500,startX:-38,startZ:-114,color:0xff8c42},{id:`neon_gp`,ch:`CH.5`,act:`ACT 3 · 흑룡회 결전`,title:`미드나잇 데스레이스 · 외곽 순환 GP`,district:`네온 광장 ~ 외곽`,desc:`AI 라이벌 레이서 2명과 7개 체크포인트 고속 레이스를 펼치세요.`,bonusRewardText:`보상: 산데비스탄 코어 강화 + 풀충전`,reward:3e3,xp:350,startX:0,startZ:-56,color:3735452},{id:`syndicate_finale`,ch:`CH.6`,act:`ACT 3 · 흑룡회 결전`,title:`최종장 · 흑룡회 총수 롱황 결전`,district:`사이버 외곽 고속지구`,desc:`정예 호위대를 돌파하고 레일건을 든 최종 보스 롱황을 쓰러뜨리세요.`,bonusRewardText:`보상: 양자 레일 카빈 해금 + 신충칭의 전설`,reward:7500,xp:1e3,startX:114,startZ:-114,color:0xff2e93}];function u6(e,t){let n=(e%76+76)%76,r=(t%76+76)%76;return n>11&&n<65&&r>11&&r<65?.22:0}function d6(e,t,n,r,i,a){let o=null,s=[],c=[],l=[],u=null,d=null,f=65,p=null,m=0,h=new fi,g=new J(new vu(2.6,2.6,18,20,1,!0),new q({color:0xffc94d,transparent:!0,opacity:.22,blending:2,side:2,depthWrite:!1}));g.position.y=9;let _=new J(new Cu(2.4,3,28).rotateX(-Math.PI*.5),new q({color:0xffd166,side:2}));_.position.y=.26,h.add(g,_),h.visible=!1,e.add(h);let v=new J(new Cu(15.2,16,40).rotateX(-Math.PI*.5),new q({color:61695,side:2,transparent:!0,opacity:.72}));v.position.y=.28,v.visible=!1,e.add(v);let y=new Cu(2.1,2.6,24).rotateX(-Math.PI*.5),b=new vu(1.1,2.1,9,14,1,!0),x=l6.map(t=>{let n=new fi;n.position.set(t.startX,0,t.startZ);let r=new J(y,new q({color:t.color,side:2,transparent:!0,opacity:.8}));r.position.y=.28;let i=new J(b,new q({color:t.color,transparent:!0,opacity:.14,blending:2,side:2,depthWrite:!1}));return i.position.y=4.6,n.add(r,i),e.add(n),{spec:t,group:n,ring:r}});function S(e,t,n=0xffd166){h.position.set(e,0,t),h.visible=!0,_.material.color.setHex(n),g.material.color.setHex(n)}function C(t,n){if(!t)return;if(e.remove(t.mesh),i?.removeVehicleBody&&t.phys&&i.removeVehicleBody(t.phys),n){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}let r=l.indexOf(t);r!==-1&&l.splice(r,1)}function w(t){if(d){for(let t=s.length-1;t>=0;t--)s[t].isStreetEvent&&(e.remove(s[t].mesh),s.splice(t,1));for(let e of d.vehicles||[]){C(e,t);let n=c.indexOf(e);n!==-1&&c.splice(n,1)}d=null}}function T(t,n=null){for(let t of s)e.remove(t.mesh);s=[];for(let e of c)e===n?e.isMissionProtected=!1:C(e,t);c=[],l=[],u=null,d=null,h.visible=!1,v.visible=!1,o=null;for(let e of x)e.group.visible=!0}function E({x:t,z:r,name:i=`구룡 갱단원`,weapon:a=`smg`,hp:o=90,isBoss:c=!1,faction:l=`triad`,isStreetEvent:u=!1,bodyTint:d=null,visorColor:f=null,runner:p=!1}){let m=d??(l===`corp`?3886440:c?4001053:6038056),h=f??(l===`corp`?61695:a===`railgun`?0xff2e93:c?0xffd166:0xff4275),g=f3(l===`corp`?n.soldierGltf||n.gangCharGltf:n.gangCharGltf||n.soldierGltf,{bodyTint:m,visorColor:h,castShadow:c,yawFix:Math.PI,archetype:c?`boss`:l===`corp`?`police`:`triad`});c&&g.root.scale.setScalar(1.16);let _=u6(t,r);g.root.position.set(t,_,r);let v=c3(a,n,h);g.root.add(v.group),e.add(g.root);let y={mesh:g.root,bones:g.bones,mixer:g.mixer,setAnim:g.setAnim,setHitFlash:g.setHitFlash,weaponRig:v,weapon:a,name:i,faction:l,isBoss:c,isStreetEvent:u,runner:p,x:t,z:r,heading:0,hp:o,maxHp:o,shootTimer:(c?1:1.35)+Math.random()*.9,strafeSign:Math.random()<.5?1:-1,recoil:0,hitFlinch:0,hitFlash:0,hitVariant:0,deathStyle:`crumple_fwd`,knockVx:0,knockVz:0,staggerTimer:0,aimBlend:0,dead:!1,deadTimer:0,collapseAnim:0,reinforced:!1};return s.push(y),y}function D(t,a,o,s,u,d,{hostile:f=!1,hp:p=null,aiRole:m=`chase`,waypoints:h=null}={}){let g=T4(t,a,o,s,n,r,i,u);return g.driverType=`mission`,g.isMissionProtected=!0,g.aiRole=m,g.waypoints=h,g.wpIdx=0,p!==null&&(g.hp=p,g.maxHp=p),e.add(g.mesh),d.push(g),c.push(g),f&&l.push(g),g}function O(){return l6.find(e=>!a?.isMissionCompleted?.(e.id))||null}function k(e,t,n,r,i=0,s=``,c=null){if(!o)return;let l=o;a?.markMissionCompleted?.(l.id);let u=i,d=s;r&&(l.id===`kowloon_purge`?(r.armor=r.maxArmor,r.grenades=Math.min(r.maxGrenades||6,(r.grenades||0)+2),d+=` · 방탄 완충+수류탄2`):l.id===`sky_heist`?r.ownedWeapons.has(`shotgun`)||(r.ownedWeapons.add(`shotgun`),r.ammoInMag.shotgun=6,r.ammoReserve.shotgun=Math.max(24,r.ammoReserve.shotgun||0),d+=` · 전술 샷건 해금!`):l.id===`hongya_hack`?a?.grantFreeUpgrade?.(`kevlar`,r,t)||(u+=1200):l.id===`dock_convoy`?a?.grantFreeUpgrade?.(`firepower`,r,t)||(u+=1500):l.id===`neon_gp`?(a?.grantFreeUpgrade?.(`overdrive`,r,t)||(u+=1500),a?.addOverdrive?.(100)):l.id===`syndicate_finale`&&(r.ownedWeapons.has(`railgun`)||(r.ownedWeapons.add(`railgun`),r.ammoInMag.railgun=8,r.ammoReserve.railgun=Math.max(32,r.ammoReserve.railgun||0),d+=` · 양자 레일 카빈 해금!`)));let h=l.reward+u;a?.award?.(l.ch,h,l.xp,{bumpCombo:!1,player:r,hud:t,audio:n}),a?.addOverdrive?.(45),n?.playFanfare?.(!0),t?.showStamp?.(`MISSION PASSED`,`${l.title} · +¥${h.toLocaleString()} · +${l.xp} XP${d}`,`gold`);let g=O();t?.showFixerComms?.(g?`깔끔했어! 다음 의뢰 [${g.ch} ${g.title}] 해금됐다. 3D 화살표를 따라 이동해.`:`전 챕터 정복 완료! 너야말로 신충칭의 진짜 전설이다.`),p=null,m=0,T(e,c),f=55}function A(e,t,n,r){if(!o)return;let i=o.title;p=o.id,m=16,r?.playFanfare?.(!1),n?.showStamp?.(`MISSION FAILED`,`${i} · ${e}`,`red`),n?.showFixerComms?.(`젠장, 틀어졌군. (${e}) 16초 내 [Y] 키나 버튼으로 즉시 재도전할 수 있어.`),T(t,null),f=50}function j(e,t,n,r){let i=l6.find(t=>t.id===e);if(i){if(a?.isMissionUnlocked&&!a.isMissionUnlocked(e,l6))n?.showNotification?.(`이전 챕터를 먼저 완료하거나 자유 해금을 켜세요`);else{p=null,m=0,w(t),T(t,null);for(let e of x)e.group.visible=!1;if(e===`kowloon_purge`)o={...i,stage:`reach`,total:4,killed:0,wave2Spawned:!1},S(-44,60,0xff4275),n?.showFixerComms?.(`첸 브로커: 구룡 야시장에 혈아 웨이(血牙 魏) 일당이 집결했다. 지정 구역으로 접근해.`),n?.showNotification?.(`Ch.1 시작: 구룡 야시장 갱단 구역으로 이동!`);else if(e===`sky_heist`){let e=D(`hypercar`,76,-68,Math.PI,0xffb703,t,{hostile:!1,hp:320,aiRole:`parked`});u=e,E({x:70,z:-64,name:`기업 경비병`,weapon:`smg`,hp:90,faction:`corp`}),E({x:82,z:-64,name:`기업 경비병`,weapon:`smg`,hp:90,faction:`corp`}),E({x:76,z:-76,name:`기업 보안 팀장`,weapon:`shotgun`,hp:130,faction:`corp`}),o={...i,stage:`clear_guards`,guardsAlive:3},S(e.x,e.z,0xffd166),n?.showFixerComms?.(`첸 브로커: 스카이 금융구의 황금 프로토타입이다. 경비대 3명을 먼저 처리하고 차를 탈취해!`)}else if(e===`hongya_hack`)o={...i,stage:`reach`,hackPct:0,wave1:!1,wave2:!1},S(-152,-38,61695),n?.showFixerComms?.(`첸 브로커: 홍야 중계탑에 도달해 16m 반경을 지키면서 데이터를 해킹해.`);else if(e===`dock_convoy`){let e=[{x:0,z:-152},{x:-152,z:-152},{x:-152,z:-76},{x:0,z:-76}],r=D(`swat`,-38,-152,-Math.PI*.5,2241348,t,{hostile:!0,hp:360,aiRole:`convoy`,waypoints:e}),a=D(`suv`,-24,-152,-Math.PI*.5,6035750,t,{hostile:!0,hp:180,aiRole:`escort`,waypoints:e});u=r,o={...i,stage:`intercept`,escort:a},S(r.x,r.z,0xff8c42),n?.showFixerComms?.(`첸 브로커: 장갑 호송 차량이 양자 부두 외곽을 지나간다! 체력을 38% 아래로 깎아 멈춰 세워!`)}else if(e===`neon_gp`){let e=[{x:0,z:-76},{x:76,z:-76},{x:152,z:-152},{x:152,z:76},{x:0,z:152},{x:-76,z:76},{x:0,z:0}];D(`hypercar`,-4,-64,Math.PI,55807,t,{hostile:!1,aiRole:`racer`,waypoints:e}),D(`hypercar`,4,-64,Math.PI,0xff2e93,t,{hostile:!1,aiRole:`racer`,waypoints:e}),o={...i,stage:`race`,points:e,idx:0,timer:62},S(e[0].x,e[0].z,3735452),n?.showFixerComms?.(`첸 브로커: 신충칭 미드나잇 GP 개막! 라이벌 2대를 제치고 7개 게이트를 돌파해!`)}else if(e===`syndicate_finale`){for(let[e,t]of[[144,-144],[160,-144],[144,-160],[160,-160]])E({x:e,z:t,name:`흑룡회 정예병`,weapon:`smg`,hp:135,faction:`triad`});o={...i,stage:`breach`},S(152,-152,0xff2e93),n?.showFixerComms?.(`첸 브로커: 마지막 의뢰다. 외곽 거점의 흑룡회 정예병을 돌파해 총수 롱황을 끌어내!`)}r?.playPickup?.()}}}function M(){return!o&&m>0&&p?p:null}return{startMission:j,cancelMission:function(e,t){o&&(T(e,null),t?.showNotification?.(`진행 중인 의뢰를 취소했습니다`))},failMission:A,getRogues:()=>s,getHostileVehicles:()=>l,hitRogue:function(e,t,n,r,i,c,l,u,f,p={}){let m=s[e];if(!m||m.dead)return{killed:!1,rogue:m};let{isCrit:h=!1,isHeavy:g=!1}=p||{};m.hp-=t,m.hitFlash=1,m.hitFlinch=h||g?1.25:1,m.hitVariant=h?0:g?1:2+Math.floor(Math.random()*2),m.staggerTimer=m.isBoss?.14:g||h?.42:.22;let _=Math.hypot(n,r)||1,v=n/_,y=r/_,b=(g?11.2:4.6)*(m.isBoss?.35:1);if(m.knockVx=v*b,m.knockVz=y*b,i?.spawnHitImpact?.(m.x,u6(m.x,m.z)+1.25,m.z,!0,{isCrit:h,isHeavy:g,dirX:v,dirZ:y}),m.isBoss&&o?.id===`syndicate_finale`&&!m.reinforced&&m.hp>0&&m.hp<m.maxHp*.5&&(m.reinforced=!0,E({x:m.x+12,z:m.z+8,name:`흑룡회 증원병`,weapon:`shotgun`,hp:120,faction:`triad`}),E({x:m.x-12,z:m.z+8,name:`흑룡회 증원병`,weapon:`smg`,hp:110,faction:`triad`}),l?.showFixerComms?.(`롱황: 감히 날 건드려?! 전 병력 투입해라!!`)),m.hp<=0){m.dead=!0,m.deadTimer=6.5,m.deathStyle=g?`back_launch`:h?`spin_fall`:`crumple_fwd`,m.weaponRig.group.visible=!1;let e=u6(m.x,m.z);return i?.spawnPickup?.(`cash`,m.x,e,m.z,m.isBoss?600:180),i?.spawnBloodPool?.(m.x,e+.025,m.z,m.isBoss?1.85:1.35),(m.isBoss||Math.random()<.38)&&i?.spawnPickup?.(Math.random()<.45?`grenade`:`medkit`,m.x+.8,e,m.z,1),m.isStreetEvent&&d&&d.kind===`vip_runner`&&m===d.runner&&(a?.award?.(`밀사 제압`,d.reward,d.xp,{player:c,hud:l,audio:u}),l?.showNotification?.(`암시장 밀사 제압! +¥${d.reward.toLocaleString()}`),w(f)),{killed:!0,rogue:m}}return{killed:!1,rogue:m}},update:function(n,r,i,l,p,g,y,b,C){let T=i.vehicle?i.vehicle.x:i.x,j=i.vehicle?i.vehicle.y+.9:i.y+1.25,M=i.vehicle?i.vehicle.z:i.z;if(m>0&&(m=Math.max(0,m-n)),!o){let e=O(),t=.94+Math.sin(r*3.6)*.09;for(let n of x){let r=!a?.isMissionUnlocked||a.isMissionUnlocked(n.spec.id,l6);if(n.group.visible=r,r){let r=e&&e.id===n.spec.id;n.ring.scale.set(r?t*1.18:t,r?t*1.18:t,1)}}}else if(h.visible){let e=.92+Math.sin(r*4.2)*.12;_.scale.set(e,e,1)}{let e=t;for(let t=c.length-1;t>=0;t--){let r=c[t];if(!r||r.destroyed||r.driverType===`player`)continue;let i={throttle:0,brake:.4,steer:0,drift:!1,boost:!1};if(r.aiRole===`chase`){let e=T-r.x,t=M-r.z,n=Math.atan2(e,t)-r.heading;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;i={throttle:.92,brake:0,steer:fn.clamp(n*2.2,-1,1),drift:Math.abs(n)>.75&&r.speed>12,boost:Math.hypot(e,t)>28}}else if(r.aiRole===`convoy`||r.aiRole===`escort`||r.aiRole===`racer`){let e=r.waypoints||[];if(e.length>0){let t=e[r.wpIdx%e.length],n=t.x-r.x,a=t.z-r.z;Math.hypot(n,a)<14&&(r.wpIdx=(r.wpIdx+1)%e.length);let o=Math.atan2(n,a)-r.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;let s=r.aiRole===`racer`?1:.62;i={throttle:Math.abs(o)>1?s*.6:s,brake:0,steer:fn.clamp(o*2,-1,1),drift:Math.abs(o)>.85&&r.speed>14,boost:r.aiRole===`racer`&&Math.abs(o)<.2}}}else if(r.aiRole===`roam`){if(Math.sin(r.heading),Math.cos(r.heading),Math.abs(r.x)>320||Math.abs(r.z)>320){let e=Math.atan2(-r.x,-r.z)-r.heading;i={throttle:.6,brake:0,steer:Math.sin(e)}}else i={throttle:.56,brake:0,steer:Math.sin((r.x+r.z)*.008)*.12}}r.aiRole!==`parked`&&E4(r,i,n,e,g,!1)}}let N=function(n,r,i,a,o,c,l,u){let f=null,p=1/0;for(let m=s.length-1;m>=0;m--){let h=s[m];if(h.hitFlash>0&&(h.hitFlash=Math.max(0,h.hitFlash-n*9.5),h.setHitFlash&&h.setHitFlash(h.hitFlash,h.hitVariant===0?0xffb703:0xff2244)),h.staggerTimer>0&&(h.staggerTimer=Math.max(0,h.staggerTimer-n)),Math.hypot(h.knockVx||0,h.knockVz||0)>.08&&(!h.dead||h.collapseAnim<.88)){h.x+=h.knockVx*n,h.z+=h.knockVz*n;let e=Math.exp(-10*n);h.knockVx*=e,h.knockVz*=e;for(let e of t.colliders)if(h.x>e.minX-.6&&h.x<e.maxX+.6&&h.z>e.minZ-.6&&h.z<e.maxZ+.6){h.x-=h.knockVx*n*1.4,h.z-=h.knockVz*n*1.4,h.knockVx=0,h.knockVz=0;break}}if(h.dead){h.deadTimer-=n,h.collapseAnim=Math.min(1,h.collapseAnim+n*3.1);let t=h.collapseAnim*h.collapseAnim;h.deathStyle===`back_launch`?h.mesh.rotation.x=fn.lerp(0,-Math.PI*.47,t):h.deathStyle===`spin_fall`?(h.mesh.rotation.x=fn.lerp(0,-Math.PI*.44,t),h.mesh.rotation.y+=n*(1-h.collapseAnim)*4.5):h.mesh.rotation.x=fn.lerp(0,Math.PI*.47,t),h.mesh.position.set(h.x,fn.lerp(h.mesh.position.y,.25,Math.min(1,n*8)),h.z),p3(h.bones,{collapseProgress:h.collapseAnim,deathStyle:h.deathStyle}),h.collapseAnim>=.99&&h.setHitFlash&&h.setHitFlash(0),h.deadTimer<=0&&(e.remove(h.mesh),s.splice(m,1));continue}h.recoil>0&&(h.recoil=Math.max(0,h.recoil-n*6)),h.hitFlinch>0&&(h.hitFlinch=Math.max(0,h.hitFlinch-n*4.5));let g=r-h.x,_=a-h.z,v=Math.hypot(g,_)||1;!h.isStreetEvent&&v<p&&(p=v,f=h);let y=r,b=i,x=a,S=v,C=null;if(h.isStreetEvent&&d?.kind===`turf_war`)for(let e of s){if(e===h||e.dead||!e.isStreetEvent||e.faction===h.faction)continue;let t=Math.hypot(e.x-h.x,e.z-h.z);t<S&&t<32&&(S=t,y=e.x,b=1.25,x=e.z,C=e)}let w=y-h.x,T=x-h.z;if(h.staggerTimer>0)h.setAnim(`idle`,1);else if(h.runner)h.heading=Math.atan2(-g,-_),v<65?(h.x-=g/v*6.8*n,h.z-=_/v*6.8*n,h.setAnim(`run`,1.2)):h.setAnim(`idle`,1);else{h.heading=Math.atan2(w,T);let e=S<48;if(e&&S>16){let e=h.isBoss?5.2:4.8;h.x+=w/(S||1)*e*n,h.z+=T/(S||1)*e*n,h.setAnim(`run`,1.02)}else if(e&&S>9){let e=2.1*h.strafeSign;h.x+=-T/(S||1)*e*n,h.z+=w/(S||1)*e*n,h.setAnim(`walk`,.9)}else h.setAnim(`idle`,1);for(let e of t.colliders)h.x>e.minX-.6&&h.x<e.maxX+.6&&h.z>e.minZ-.6&&h.z<e.maxZ+.6&&(h.x-=w/(S||1)*.9,h.z-=T/(S||1)*.9,h.strafeSign*=-1);if(e&&S<(h.weapon===`railgun`?46:36)&&(h.shootTimer-=n,h.shootTimer<=0)){h.shootTimer=(h.isBoss?1.15:1.55)+Math.random()*.75,h.recoil=1,h.mesh.updateMatrixWorld(!0),h.weaponRig.muzzleTip.getWorldPosition(c6);let e=h.weapon===`railgun`?0xff2e93:h.weapon===`shotgun`?0xff6b35:0xff9f1c;c?.spawnMuzzleFlash?.(c6.x,c6.y,c6.z,e,h.isBoss?1.05:.72);let t=Math.random()<(C?.55:o.vehicle?.2:.36);c?.spawnTracer?.(c6.x,c6.y,c6.z,y+(t?0:(Math.random()-.5)*2.4),b,x+(t?0:(Math.random()-.5)*2.4),e,h.weapon===`railgun`?2.2:1),l?.playGunshot?.(h.weapon),t&&(C?(C.hp-=12,C.hitFlash=.85,C.hitFlinch=.9,C.hp<=0&&(C.dead=!0,C.deadTimer=5,C.deathStyle=`crumple_fwd`,C.weaponRig.group.visible=!1)):u&&u(h.weapon===`railgun`?14:h.weapon===`shotgun`?9:6))}}h.aimBlend+=((S<42&&!h.runner&&h.staggerTimer<=0?1:.2)-h.aimBlend)*Math.min(1,10*n),h.mixer.update(n),p3(h.bones,{aimBlend:h.aimBlend,twoHanded:!0,recoil:h.recoil,flinch:h.hitFlinch,hitVariant:h.hitVariant||0});let E=u6(h.x,h.z);h.mesh.position.set(h.x,E,h.z),h.mesh.rotation.y=h.heading,h.bones.RightHand&&!h.runner&&(h.mesh.updateMatrixWorld(!0),h.bones.RightHand.getWorldPosition(o6),h.mesh.worldToLocal(o6),h.weaponRig.group.position.set(o6.x,o6.y+.04,o6.z+.14),s6.set(y,b,x),h.weaponRig.group.lookAt(s6))}return f}(n,T,j,M,i,g,y,C);if(!o){if(!d)(p?.getStars?.()||0)===0&&(f-=n)<=0&&function(e,n,r){let i=e.vehicle?e.vehicle.x:e.x,a=e.vehicle?e.vehicle.z:e.z,o=t.getRandomRoadPointAround(i,a,68,104),s=Math.random();if(w(n),s<.38){let e={kind:`turf_war`,x:o.x,z:o.z,title:`돌발 이벤트: 갱단·보안대 시가전`,reward:1e3,xp:150,timer:90,vehicles:[]};for(let e=0;e<3;e++)E({x:o.x-7+e*2.5,z:o.z-5,name:`삼합회 습격대`,weapon:`smg`,hp:85,faction:`triad`,isStreetEvent:!0});for(let e=0;e<2;e++)E({x:o.x+6+e*2.5,z:o.z+5,name:`기업 보안대`,weapon:`smg`,hp:90,faction:`corp`,isStreetEvent:!0});d=e,r?.showFixerComms?.(`⚡ 돌발 상황! 근처에서 삼합회와 기업 보안대 시가전이 벌어지고 있어.`)}else if(s<.72){let e=D(`swat`,o.x,o.z,Math.atan2(o.dirX,o.dirZ),1989698,n,{hostile:!0,hp:260,aiRole:`roam`});d={kind:`cash_van`,x:o.x,z:o.z,title:`돌발 이벤트: 장갑 현금수송차 기습`,reward:1400,xp:180,timer:75,vehicles:[e],van:e,nextDropPct:.75},r?.showFixerComms?.(`⚡ 현금수송차 포착! 차량을 부수면 지폐 다발이 쏟아진다!`)}else{let e=E({x:o.x,z:o.z,name:`암시장 밀사`,weapon:`pistol`,hp:150,faction:`corp`,isStreetEvent:!0,runner:!0,bodyTint:47252,visorColor:0xffd166});d={kind:`vip_runner`,x:o.x,z:o.z,title:`돌발 이벤트: 암시장 밀사 추격`,reward:1100,xp:160,timer:45,vehicles:[],runner:e},r?.showFixerComms?.(`⚡ 암시장 기밀 밀사가 도주 중이다! 45초 안에 제압해 보너스를 챙겨!`)}}(i,l,b);else{d.timer-=n;let e=Math.hypot(d.x-T,d.z-M);if(d.kind===`cash_van`&&d.van){d.x=d.van.x,d.z=d.van.z;let e=d.van.hp/d.van.maxHp;e<=d.nextDropPct&&e>0&&(d.nextDropPct-=.25,g?.spawnPickup?.(`cash`,d.x,.2,d.z,250)),(d.van.destroyed||d.van.hp<=0)&&(a?.award?.(`수송차 기습`,d.reward,d.xp,{player:i,hud:b,audio:y}),b?.showNotification?.(`장갑 현금수송차 탈취! +¥${d.reward.toLocaleString()}`),w(l),f=58)}else d.kind===`turf_war`&&s.filter(e=>e.isStreetEvent&&!e.dead).length===0&&(a?.award?.(`시가전 제압`,d.reward,d.xp,{player:i,hud:b,audio:y}),b?.showNotification?.(`시가전 정리 완료! +¥${d.reward.toLocaleString()}`),w(l),f=58);d&&(d.timer<=0||e>180)&&(w(l),f=48)}}else if(o.id===`kowloon_purge`){if(o.stage===`reach`){if(Math.hypot(T- -44,M-60)<18){o.stage=`wave1`;for(let[e,t]of[[-42,46],[-56,54],[-34,62],[-48,70]])E({x:e,z:t,name:`구룡 갱단원`,weapon:`smg`,hp:85});b?.showFixerComms?.(`첸 브로커: 녀석들이 나타났다! 4명 전부 쓸어버려!`)}}else if(o.stage===`wave1`){let e=s.filter(e=>!e.dead).length;N&&S(N.x,N.z,0xff4275),e===0&&(o.stage=`boss`,E({x:-56,z:76,name:`혈아 웨이 (血牙 魏)`,weapon:`shotgun`,hp:340,isBoss:!0}),E({x:-52,z:72,name:`웨이 경호원`,weapon:`shotgun`,hp:115}),E({x:-60,z:72,name:`웨이 경호원`,weapon:`shotgun`,hp:115}),b?.showFixerComms?.(`혈아 웨이: 내 구역에서 깽판을 쳐?! 찢어주마!!`),b?.showNotification?.(`보스 출현: 혈아 웨이 (血牙 魏)!`))}else if(o.stage===`boss`){let e=s.filter(e=>!e.dead).length;N&&S(N.x,N.z,0xff2e4c),e===0&&k(l,b,y,i)}}else if(o.id===`sky_heist`){if(!u||u.destroyed){A(`황금 하이퍼카 파괴됨`,l,b,y);return}if(o.stage===`clear_guards`){let e=s.filter(e=>!e.dead).length;o.guardsAlive=e,S(u.x,u.z,0xffd166),(e===0||i.vehicle===u)&&(o.stage=`steal`,b?.showFixerComms?.(`첸 브로커: 좋아! 황금 하이퍼카에 탑승해!`))}o.stage===`steal`?(S(u.x,u.z,0xffd166),i.vehicle===u&&(o.stage=`deliver`,p.addHeat(95),D(`suv`,u.x-16,u.z-22,0,3871260,l,{hostile:!0,hp:200,aiRole:`chase`}),b?.showFixerComms?.(`첸 브로커: 삼합회 SUV와 공안이 추격한다! 사이버 개조소(賽博改裝)로 몰아!`))):o.stage===`deliver`&&(S(t.garagePos.x,t.garagePos.z,65450),i.vehicle===u&&Math.hypot(T-t.garagePos.x,M-t.garagePos.z)<t.garageRadius+3&&(p.clearWanted([]),k(l,b,y,i,0,` · 황금 하이퍼카 획득!`,u)))}else if(o.id===`hongya_hack`){let e=-152;if(o.stage===`reach`)S(e,-38,61695),Math.hypot(T-e,M- -38)<16&&(o.stage=`defend`,v.position.set(e,.28,-38),v.visible=!0,b?.showFixerComms?.(`첸 브로커: 업링크 연결! 16m 반경을 벗어나지 말고 버텨!`));else if(o.stage===`defend`){if(Math.hypot(T-e,M- -38)<=16.5&&(o.hackPct=Math.min(100,o.hackPct+n*4.6)),o.hackPct>=15&&!o.wave1){o.wave1=!0;for(let[t,n]of[[18,-8],[-18,-8],[0,20]])E({x:e+t,z:-38+n,name:`중계탑 습격병`,weapon:`smg`,hp:90,faction:`corp`});b?.showNotification?.(`1차 웨이브 접근! 해킹 구역을 사수하세요!`)}if(o.hackPct>=60&&!o.wave2){o.wave2=!0,p.addHeat(48);for(let[t,n]of[[20,10],[-20,10],[0,-22]])E({x:e+t,z:-38+n,name:`특수 보안대`,weapon:`shotgun`,hp:110,faction:`corp`});b?.showNotification?.(`2차 웨이브 + 공안 경보 발령!`)}o.hackPct>=100&&(v.visible=!1,o.stage=`exfil`,b?.showFixerComms?.(`첸 브로커: 데이터 확보 완료! 즉시 중계탑에서 75m 이상 이탈해!`),S(-76,-38,3735452))}else o.stage===`exfil`&&Math.hypot(T-e,M- -38)>=75&&k(l,b,y,i)}else if(o.id===`dock_convoy`){if(o.stage===`intercept`){if(!u){A(`호송 차량 분실`,l,b,y);return}S(u.x,u.z,0xff8c42),(u.destroyed||u.hp<=u.maxHp*.38)&&(u.aiRole=`parked`,u.driverType=`none`,o.stage=`boss`,E({x:u.x+4,z:u.z,name:`호송대장 철벽 캉 (鐵壁 康)`,weapon:`shotgun`,hp:260,isBoss:!0,faction:`corp`}),E({x:u.x-4,z:u.z+2,name:`호송 정예병`,weapon:`smg`,hp:115,faction:`corp`}),E({x:u.x-4,z:u.z-2,name:`호송 정예병`,weapon:`smg`,hp:115,faction:`corp`}),b?.showFixerComms?.(`철벽 캉: 호송 차량이 멈췄다! 전 대원 하차, 침입자를 제거해!`))}else o.stage===`boss`?(N&&S(N.x,N.z,0xff2e4c),s.filter(e=>!e.dead).length===0&&(o.stage=`deliver`,S(-38,-38,61695),b?.showFixerComms?.(`첸 브로커: 양자 코어 회수 완료! 네온 광장(-38, -38)으로 가져와!`))):o.stage===`deliver`&&Math.hypot(T- -38,M- -38)<14&&k(l,b,y,i)}else if(o.id===`neon_gp`){if(o.timer-=n,o.timer<=0){A(`제한시간 초과`,l,b,y);return}let e=o.points[o.idx];if(S(e.x,e.z,3735452),Math.hypot(T-e.x,M-e.z)<10.5){if(y?.playPickup?.(),i.vehicle&&(i.vehicle.nitro=Math.min(100,i.vehicle.nitro+18)),o.idx++,o.idx>=o.points.length){let e=o.timer>15?800:0;k(l,b,y,i,e,e?` · 초고속 보너스 +¥800!`:``)}else o.timer+=9,b?.showNotification?.(`체크포인트 ${o.idx}/${o.points.length} 통과! (+9초 · 니트로 충전)`)}}else o.id===`syndicate_finale`&&(o.stage===`breach`?(N&&S(N.x,N.z,0xff2e93),s.filter(e=>!e.dead).length===0&&(o.stage=`boss`,E({x:152,z:-158,name:`흑룡회 총수 롱황 (黑龍會 龍皇)`,weapon:`railgun`,hp:620,isBoss:!0,faction:`triad`}),E({x:145,z:-152,name:`황실 친위대`,weapon:`shotgun`,hp:135,faction:`triad`}),E({x:159,z:-152,name:`황실 친위대`,weapon:`smg`,hp:130,faction:`triad`}),E({x:152,z:-145,name:`황실 친위대`,weapon:`smg`,hp:130,faction:`triad`}),p.addHeat(95),b?.showFixerComms?.(`롱황: 신충칭의 밤은 나의 것이다! 양자 레일건으로 재로 만들어주마!`),b?.showNotification?.(`최종 보스 출현: 흑룡회 총수 롱황!`))):o.stage===`boss`?(N&&S(N.x,N.z,0xff2e4c),s.filter(e=>!e.dead).length===0&&(o.stage=`escape`,S(-38,-38,3735452),b?.showFixerComms?.(`첸 브로커: 롱황이 쓰러졌다!! 네온 광장이나 가까운 사이버 개조소로 탈출해!`))):o.stage===`escape`&&(Math.hypot(T- -38,M- -38)<16||t.isNearAnyGarage(T,M))&&(p.clearWanted([]),k(l,b,y,i,0,` · 캠페인 최종 클리어!`)))},getActiveObjective:function(e=0,t=0){if(!o)return null;let n=h.position.x,r=h.position.z,i=``;return o.id===`kowloon_purge`?i=o.stage===`reach`?`야시장 구역으로 이동`:o.stage===`boss`?`보스·경호원 ${s.filter(e=>!e.dead).length}명 처치`:`갱단 ${s.filter(e=>!e.dead).length}명 소탕`:o.id===`sky_heist`?i=o.stage===`clear_guards`?`기업 경비병 ${s.filter(e=>!e.dead).length}명 제거`:o.stage===`steal`?`황금 하이퍼카 탑승`:`사이버 개조소(賽博改裝) 배달`:o.id===`hongya_hack`?i=o.stage===`reach`?`중계탑 해킹 구역 이동`:o.stage===`defend`?`업로드 ${Math.floor(o.hackPct)}% (16m 사수)`:`중계탑에서 75m 이탈`:o.id===`dock_convoy`?i=o.stage===`intercept`?`호송 차량 체력 ${Math.max(0,Math.round((u?.hp||0)/(u?.maxHp||1)*100))}%`:o.stage===`boss`?`보스 철벽 캉 & 경호원 처치`:`양자 코어 네온 광장 배달`:o.id===`neon_gp`?i=`게이트 ${o.idx}/${o.points.length} · ${Math.ceil(o.timer)}초`:o.id===`syndicate_finale`&&(i=o.stage===`breach`?`정예병 ${s.filter(e=>!e.dead).length}명 돌파`:o.stage===`boss`?`최종 보스 롱황 처치`:`네온 광장 / 개조소 탈출`),{id:o.id,title:`${o.ch} ${o.title}`,detail:i,x:n,z:r,dist:Math.round(Math.hypot(n-e,r-t))}},getBossInfo:function(){let e=s.find(e=>e.isBoss&&!e.dead);return e?{name:e.name,hp:Math.max(0,e.hp),maxHp:e.maxHp}:null},getStreetMarkers:()=>l6.filter(e=>!a?.isMissionUnlocked||a.isMissionUnlocked(e.id,l6)),getStreetEventObjective:function(){return!d||o?null:{title:d.title,x:d.x,z:d.z,timer:Math.ceil(d.timer)}},getNearbyMissionTrigger:function(e,t,n=5.6){if(o)return null;for(let r of l6)if((!a?.isMissionUnlocked||a.isMissionUnlocked(r.id,l6))&&Math.hypot(e-r.startX,t-r.startZ)<=n)return r;return null},getNextRecommendedMission:O,getRetryMissionId:M,retryLastMission:function(e,t,n){let r=M();return r?(j(r,e,t,n),!0):!1},isActive:()=>!!o,getActiveId:()=>o?.id||null}}var f6=`neo_chongqing_save_v1`,p6=[{lv:1,title:`길거리 해결사`,xp:0},{lv:2,title:`네온 러너`,xp:300},{lv:3,title:`구룡 집행자`,xp:750},{lv:4,title:`스카이 팬텀`,xp:1400},{lv:5,title:`홍야 그림자`,xp:2200},{lv:6,title:`양자 사냥꾼`,xp:3200},{lv:7,title:`사이버 아수라`,xp:4500},{lv:8,title:`신충칭의 전설`,xp:6200}],m6={kevlar:[900,1800,3200],firepower:[1100,2200,3800],overdrive:[1200,2500]};function h6(){let e=0,t={kevlarLv:0,firepowerLv:0,overdriveLv:1},n=new Set,r=null;try{let i=localStorage.getItem(f6);if(i){let a=JSON.parse(i);a&&typeof a==`object`&&(r=a,typeof a.xp==`number`&&a.xp>=0&&(e=a.xp),a.upgrades&&(t.kevlarLv=Math.min(3,Math.max(0,a.upgrades.kevlarLv|0)),t.firepowerLv=Math.min(3,Math.max(0,a.upgrades.firepowerLv|0)),t.overdriveLv=Math.min(3,Math.max(1,a.upgrades.overdriveLv|0||1))),Array.isArray(a.completedMissions)&&(n=new Set(a.completedMissions)))}}catch{}let i=100,a=!1,o=0,s=0,c=``;function l(e){let t=p6[0],n=p6[1];for(let r=0;r<p6.length;r++)e>=p6[r].xp&&(t=p6[r],n=p6[r+1]||null);let r=n?Math.min(1,(e-t.xp)/(n.xp-t.xp)):1;return{lv:t.lv,title:t.title,xp:e,nextXp:n?n.xp:t.xp,progress:r}}function u(e,n=!1){if(e){if(n&&r){if(typeof r.cash==`number`&&r.cash>=0&&(e.cash=r.cash),Array.isArray(r.ownedWeapons))for(let t of r.ownedWeapons)e.ownedWeapons.add(t);typeof r.grenades==`number`&&(e.grenades=Math.max(0,Math.min(e.maxGrenades||6,r.grenades|0)))}e.maxHp=100+t.kevlarLv*25,e.maxArmor=100+t.kevlarLv*25,e.damageMult=1+t.firepowerLv*.15,e.reloadSpeedMult=1+t.firepowerLv*.12,n&&(e.hp=e.maxHp,e.armor=Math.min(e.maxArmor,60+t.kevlarLv*25))}}function d(r){try{let i={xp:e,cash:r?Math.round(r.cash):2500,ownedWeapons:r?[...r.ownedWeapons]:[`unarmed`,`pistol`,`smg`],upgrades:t,completedMissions:[...n],grenades:r?r.grenades:3};localStorage.setItem(f6,JSON.stringify(i))}catch{}}function f(e){return e===`kevlar`?t.kevlarLv<3?m6.kevlar[t.kevlarLv]:null:e===`firepower`?t.firepowerLv<3?m6.firepower[t.firepowerLv]:null:e===`overdrive`&&t.overdriveLv<3?m6.overdrive[t.overdriveLv-1]:null}let p=!1;function m(e){if(!e||!e.length)return 0;let t=-1;for(let r=0;r<e.length;r++)n.has(e[r].id)&&(t=r);return Math.min(e.length-1,t+1)}return{applyToPlayer:e=>u(e,!0),save:d,resetSave:function(l){e=0,t={kevlarLv:0,firepowerLv:0,overdriveLv:1},n.clear(),r=null,i=100,a=!1,o=0,s=0,c=``;try{localStorage.removeItem(f6)}catch{}l&&(l.cash=2500,l.ownedWeapons=new Set([`unarmed`,`pistol`,`smg`]),l.grenades=3,l.ammoInMag={pistol:12,smg:32,shotgun:6,railgun:8},l.ammoReserve={pistol:96,smg:160,shotgun:30,railgun:32},l.switchWeapon(`pistol`),u(l,!1),l.hp=l.maxHp,l.armor=60)},toggleOverdrive:function(e,t){return a?(a=!1,e?.playOverdrive?.(!1),!1):i<18?(t?.showNotification?.(`산데비스탄 에너지가 부족합니다`),!1):(a=!0,e?.playOverdrive?.(!0),!0)},addOverdrive:function(e){i=Math.min(100,Math.max(0,i+e))},isOverdriveActive:()=>a,getOverdriveEnergy:()=>i,update:function(e,n=!1){if(s>0&&(s-=e)<=0&&(s=0,o=0,c=``),a){let n=21/(1+(t.overdriveLv-1)*.25);(i-=n*e)<=0&&(i=0,a=!1)}else{let n=8.5+(t.overdriveLv-1)*3.5;i=Math.min(100,i+n*e)}return{active:a,energy:i,worldScale:a?n?.52:.36:1,playerScale:a?.85:1}},award:function(t,n,r,{bumpCombo:i=!0,player:a,hud:u,audio:f}={}){let p=l(e).lv;i&&(o++,s=4.5,c=t);let m=i?Math.min(2.5,1+Math.max(0,o-1)*.2):1,h=Math.round(n*m),g=Math.round(r*m);a&&h>0&&(a.cash+=h),e+=Math.max(0,g);let _=l(e);return _.lv>p&&(a&&(a.hp=a.maxHp,a.armor=Math.max(a.armor,a.maxArmor)),f?.playFanfare?.(!0),u?.showStamp?.(`RANK UP · 등급 승급`,`Lv.${_.lv} ${_.title} 달성! 체력·방탄 완충`,`gold`)),a&&d(a),{cashGain:h,xpGain:g,mult:m,comboCount:o}},getRankInfo:()=>l(e),getComboInfo:()=>({count:o,mult:Math.min(2.5,1+Math.max(0,o-1)*.2),timer:s,maxTimer:4.5,label:c}),getUpgrades:()=>({...t}),getUpgradePrice:f,upgradeItem:function(e,n,r,a){let o=f(e);return o===null?(a?.showNotification?.(`이미 최고 단계(MAX) 업그레이드입니다!`),!1):n.cash<o?(a?.showNotification?.(`현금이 부족합니다! (필요: ¥${o.toLocaleString()})`),!1):(n.cash-=o,e===`kevlar`?(t.kevlarLv++,u(n,!1),n.hp=n.maxHp,n.armor=n.maxArmor,a?.showNotification?.(`피하 장갑 Lv.${t.kevlarLv} 장착! (최대 HP/방탄 ${n.maxHp})`)):e===`firepower`?(t.firepowerLv++,u(n,!1),a?.showNotification?.(`화력·장전 오버클럭 Lv.${t.firepowerLv}! (피해 +${t.firepowerLv*15}%)`)):e===`overdrive`&&(t.overdriveLv++,i=100,a?.showNotification?.(`산데비스탄 코어 Lv.${t.overdriveLv} 장착! (지속·충전 강화)`)),r?.playPickup?.(),d(n),!0)},grantFreeUpgrade:function(e,n,r){return e===`kevlar`&&t.kevlarLv<3?(t.kevlarLv++,u(n,!1),n.hp=n.maxHp,n.armor=n.maxArmor,d(n),r?.showNotification?.(`마일스톤 보상: 피하 장갑 Lv.${t.kevlarLv}!`),!0):e===`firepower`&&t.firepowerLv<3?(t.firepowerLv++,u(n,!1),d(n),r?.showNotification?.(`마일스톤 보상: 화력·장전 오버클럭 Lv.${t.firepowerLv}!`),!0):e===`overdrive`&&t.overdriveLv<3&&(t.overdriveLv++,i=100,d(n),r?.showNotification?.(`마일스톤 보상: 산데비스탄 코어 Lv.${t.overdriveLv}!`),!0)},getUnlockedChapterIndex:m,isMissionUnlocked:function(e,t){if(p||n.has(e))return!0;let r=t?t.findIndex(t=>t.id===e):-1;return r<0?!1:r<=m(t)},toggleFreeUnlock:function(){return p=!p},isFreeUnlockAll:()=>p,markMissionCompleted:e=>n.add(e),isMissionCompleted:e=>n.has(e),getCompletedCount:()=>n.size}}function g6(e,t){let n=0,r=new dp(0xff7b29,0,48,1.4);e.add(r);let i=0,a=new dp(8975615,0,14,1.8);e.add(a);let o=0,s=900,c=new Float32Array(5400),l=[];for(let e=0;e<900;e++)l.push({x:(Math.random()-.5)*90,y:Math.random()*44,z:(Math.random()-.5)*90,speed:28+Math.random()*14});let u=new yo;u.setAttribute(`position`,new to(c,3));let d=new ru(u,new vl({color:0x9cd8ff,transparent:!0,opacity:.32,blending:2,depthWrite:!1}));d.frustumCulled=!1,e.add(d);let f=new dl(new _u(.09,.09,.38),new q({color:0xffcf6e}),140);f.frustumCulled=!1,f.visible=!1,e.add(f);let p=Array.from({length:140},()=>({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0})),m=0,h=new di,g=new dl(new _u(.028,.028,.075),new q({color:0xffd166}),24);g.frustumCulled=!1,g.visible=!1,e.add(g);let _=Array.from({length:24},()=>({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,spin:18,life:0})),v=0,y=new rs({map:t.smoke,color:0xd0dced,transparent:!0,opacity:.4,depthWrite:!1}),b=new rs({map:t.glow,color:3729663,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),x=new rs({map:t.glow,color:0xff7b29,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),S=new rs({map:t.starFlash||t.glow,color:0xfff2c2,transparent:!0,opacity:.98,blending:2,depthWrite:!1}),C=new rs({map:t.starFlash||t.glow,color:0xffd166,transparent:!0,opacity:.98,blending:2,depthWrite:!1}),w=new rs({map:t.splatter||t.glow,color:0xd90429,transparent:!0,opacity:.92,depthWrite:!1}),T=new rs({map:t.glow,color:0xff2e5f,transparent:!0,opacity:.88,blending:2,depthWrite:!1}),E=Array.from({length:96},()=>{let t=new _s(y);return t.visible=!1,e.add(t),{sp:t,active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,grow:0,gravity:0,life:0,maxLife:1}}),D=0;function O(e,t,n,r,i,a,o,s,c,l,u=0){let d=E[D];D=(D+1)%96,d.active=!0,d.sp.material=e,d.sp.visible=!0,d.x=t,d.y=n,d.z=r,d.vx=i,d.vy=a,d.vz=o,d.scale=s,d.grow=c,d.gravity=u,d.life=l,d.maxLife=l,d.sp.position.set(t,n,r),d.sp.scale.set(s,s,1)}let k=new _u(.055,.055,1),A=Array.from({length:18},()=>{let t=new q({color:61695,transparent:!0,opacity:.95,blending:2,depthWrite:!1}),n=new J(k,t);return n.visible=!1,n.frustumCulled=!1,e.add(n),{mesh:n,mat:t,active:!1,life:0,maxLife:.11}}),j=0,M=new G,N=new G,P=new G,ee=new J(new vu(.01,.01,1,6).rotateX(Math.PI*.5),new q({color:61695,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));ee.visible=!1,ee.frustumCulled=!1,e.add(ee);let te=new _s(new rs({map:t.glow,color:61695,transparent:!0,opacity:.92,blending:2,depthWrite:!1}));te.scale.set(.38,.38,1),te.visible=!1,e.add(te);let F=new Cu(.48,.96,24),I=Array.from({length:12},()=>{let t=new q({color:0xffa644,transparent:!0,opacity:.9,blending:2,side:2,depthWrite:!1}),n=new J(F,t);return n.visible=!1,e.add(n),{mesh:n,mat:t,active:!1,life:0,maxLife:.42,maxScale:15}}),ne=0,re=new Cu(.58,1.28,18,1,-Math.PI*.46,Math.PI*.92).rotateX(-Math.PI*.5),ie=Array.from({length:5},()=>{let t=new q({color:61695,transparent:!0,opacity:.92,blending:2,side:2,depthWrite:!1}),n=new J(re,t);return n.visible=!1,e.add(n),{mesh:n,mat:t,active:!1,life:0,maxLife:.17,baseYaw:0,tilt:0,baseScale:1,dir:1}}),ae=0,oe=new xu(.32,0),L={cash:new q({color:3735452}),ammo:new q({color:0xffc94d}),medkit:new q({color:0xff4d6d}),grenade:new q({color:61695})},se=[],R=new wu(.14,8,8),ce=new q({color:0xff3355}),le=Array.from({length:4},()=>{let t=new J(R,ce);return t.visible=!1,e.add(t),{mesh:t,active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0}}),ue=0,de=new Su(1,1).rotateX(-Math.PI*.5),fe=new Su(1,1),z=new di,pe=(e,n=.85,r=-2)=>new q({map:e||t.glow,transparent:!0,opacity:n,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:r,polygonOffsetUnits:-2,side:2}),me=(t,n)=>{z.scale.set(0,0,0),z.updateMatrix();for(let e=0;e<n;e++)t.setMatrixAt(e,z.matrix);t.instanceMatrix.needsUpdate=!0,t.frustumCulled=!1,t.visible=!1,e.add(t)},he=new dl(de,pe(t.skid,.72,-2),96);me(he,96);let ge=0,_e=new dl(de,pe(t.scorch,.9,-3),16);me(_e,16);let B=0,ve=new dl(de,pe(t.bloodPool,.86,-2),24);me(ve,24);let ye=Array.from({length:24},()=>({active:!1,x:0,y:0,z:0,targetScale:1,prog:1,yaw:0})),be=0,xe=new dl(fe,pe(t.bulletHole,.92,-4),48);me(xe,48);let Se=0;function Ce(e,t,n,r=3.2){z.position.set(e,Math.max(.035,t),n),z.rotation.set(0,Math.random()*Math.PI*2,0),z.scale.set(r*2,1,r*2),z.updateMatrix(),_e.setMatrixAt(B,z.matrix),B=(B+1)%16,_e.instanceMatrix.needsUpdate=!0,_e.visible=!0}let we=0;function Te(e,t,n,r=8,i=0,a=0){let o=Math.abs(i)+Math.abs(a)>.01;for(let s=0;s<r;s++){let c=p[m];m=(m+1)%140;let l=Math.random()*Math.PI*2,u=5.5+Math.random()*14;if(c.active=!0,c.x=e,c.y=t,c.z=n,o&&s<r*.65){let e=.7+Math.random()*.75;c.vx=i*u*e+(Math.random()-.5)*5.2,c.vz=a*u*e+(Math.random()-.5)*5.2}else c.vx=Math.cos(l)*u,c.vz=Math.sin(l)*u;c.vy=3.2+Math.random()*8.2,c.life=.22+Math.random()*.22}f.visible=!0}function Ee(e,t,n,r=0,i=0){let a=_[v];v=(v+1)%24;let o=r,s=i;if(Math.abs(o)+Math.abs(s)<.01){let e=Math.random()*Math.PI*2;o=Math.cos(e),s=Math.sin(e)}let c=2.2+Math.random()*1.6;a.active=!0,a.x=e,a.y=t,a.z=n,a.vx=o*c+(Math.random()-.5)*.9,a.vy=2.6+Math.random()*1.4,a.vz=s*c+(Math.random()-.5)*.9,a.rx=Math.random()*Math.PI,a.ry=Math.random()*Math.PI,a.spin=16+Math.random()*14,a.life=.65,g.visible=!0}function et(e,t,n,r=0xffa644,i=3.5,a=.24,o=0,s=1,c=0){let l=I[ne];ne=(ne+1)%I.length,l.active=!0,l.life=a,l.maxLife=a,l.maxScale=i,l.mat.color.setHex(r),l.mat.opacity=.92,l.mesh.position.set(e,t,n),Math.abs(s)>.9?l.mesh.rotation.set(-Math.PI*.5,0,0):l.mesh.lookAt(e+o,t+s,n+c),l.mesh.scale.set(.32,.32,1),l.mesh.visible=!0}function tt(e,t,a){n=Math.min(1.5,n+1.1),r.position.set(e,t+3.5,a),r.intensity=120,i=.45;for(let n=0;n<10;n++)O(n<7?x:y,e+(Math.random()-.5)*2.2,t+1+Math.random()*1.5,a+(Math.random()-.5)*2.2,(Math.random()-.5)*7,3+Math.random()*5,(Math.random()-.5)*7,3.2+Math.random()*2.6,5.8,.72+Math.random()*.25);Te(e,t+1.5,a,20),et(e,.25,a,0xffa644,15,.42,0,1,0),Ce(e,.035,a,3.2)}return{spawnSmoke:function(e,t,n,r=1,i=0xcad6e8){O(i===0xff5a22?x:y,e,t,n,(Math.random()-.5)*1.2,1.5+Math.random()*1.2,(Math.random()-.5)*1.2,r,2.2*r,.82)},spawnNitro:function(e,t,n,r,i){O(b,e,t,n,r+(Math.random()-.5)*1.6,.35,i+(Math.random()-.5)*1.6,1.05,-2.6,.16)},spawnSparks:Te,spawnShellCasing:Ee,spawnShockRing:et,spawnMeleeSlash:function(e,t,n,r,i=0){let a=ie[ae];ae=(ae+1)%ie.length;let o=i===2,s=i===0?61695:i===1?0xffb703:0xff2e7e;a.active=!0,a.life=o?.21:.16,a.maxLife=a.life,a.baseYaw=r-Math.PI*.5,a.tilt=i===0?-.26:i===1?.32:-.18,a.baseScale=i===0?1.05:i===1?1.2:1.62,a.dir=i===1?-1:1,a.mat.color.setHex(s),a.mat.opacity=.95,a.mesh.position.set(e,t,n),a.mesh.rotation.set(a.tilt,a.baseYaw-a.dir*.55,0),a.mesh.scale.setScalar(a.baseScale*.72),a.mesh.visible=!0,o&&et(e,Math.max(.14,t-.85),n,0xff2e7e,3.6,.26,0,1,0)},spawnSkidMark:function(e,t,n,r,i=.34,a=1.15){z.position.set(e,t+.032,n),z.rotation.set(0,r,0),z.scale.set(i,1,a),z.updateMatrix(),he.setMatrixAt(ge,z.matrix),ge=(ge+1)%96,he.instanceMatrix.needsUpdate=!0,he.visible=!0},spawnScorchMark:Ce,spawnBloodPool:function(e,t,n,r=1.45){let i=ye[be];be=(be+1)%24,i.active=!0,i.x=e,i.y=Math.max(.035,t),i.z=n,i.targetScale=r,i.prog=.12,i.yaw=Math.random()*Math.PI*2,ve.visible=!0},spawnBulletMark:function(e,t,n,r=0,i=1,a=0){let o=e+r*.035,s=t+i*.035,c=n+a*.035;z.position.set(o,s,c),z.lookAt(o+r,s+i,c+a),z.rotateZ(Math.random()*Math.PI*2);let l=.24+Math.random()*.12;z.scale.set(l,l,1),z.updateMatrix(),xe.setMatrixAt(Se,z.matrix),Se=(Se+1)%48,xe.instanceMatrix.needsUpdate=!0,xe.visible=!0},spawnMuzzleFlash:function(e,t,n,r=0xfff0b8,i=.95,s=0,c=0){S.rotation=Math.random()*Math.PI,O(S,e,t,n,0,.15,0,i*1.18,-7.2,.06),O(y,e,t+.08,n,(Math.random()-.5)*.65,1.05,(Math.random()-.5)*.65,.38,1.55,.3),Ee(e,t+.04,n,s,c),a.color.setHex(r),a.position.set(e,t,n),a.intensity=28,o=.06},spawnHitImpact:function(e,t,n,r=!1,i={}){let{isCrit:a=!1,isHeavy:o=!1,dirX:s=0,dirZ:c=0}=i||{};if(r){let r=a?1.35:o?1.15:.9,i=a?1.45:.95;O(w,e,t,n,s*1.4,.35,c*1.4,r,2.2,.24),O(T,e,t,n,0,.4,0,i,2.6,.15);for(let r=0;r<3;r++)O(w,e+(Math.random()-.5)*.18,t+(Math.random()-.5)*.18,n+(Math.random()-.5)*.18,s*(3.5+Math.random()*4)+(Math.random()-.5)*2.2,1.6+Math.random()*2.8,c*(3.5+Math.random()*4)+(Math.random()-.5)*2.2,.26+Math.random()*.16,.4,.32+Math.random()*.12,16);Te(e,t,n,a?14:o?10:6,s,c),(a||o)&&(C.rotation=Math.random()*Math.PI,O(C,e,t,n,0,.2,0,a?1.55:1.25,-5.5,.11),et(e,t,n,a?0xffd166:0xff2e63,a?2.6:2.2,.2,s||0,.1,c||1))}else S.rotation=Math.random()*Math.PI,O(S,e,t,n,0,.3,0,.78,-3.2,.09),O(y,e,t+.05,n,-s*.8,1.1,-c*.8,.42,1.6,.34),Te(e,t,n,9,-s,-c),et(e,t,n,8317183,1.8,.16,s||0,.2,c||1)},spawnMeleeImpact:function(e,t,n,r=0){let i=r===2,a=r===0?61695:r===1?0xffb703:0xff2e7e;C.rotation=Math.random()*Math.PI,O(C,e,t,n,0,.25,0,i?1.75:1.15,-5,.12),O(b,e,t,n,0,.35,0,i?1.35:1,4.2,.18),Te(e,t,n,i?16:10),et(e,t,n,a,i?3.8:2.6,i?.26:.2,0,1,0)},spawnExplosion:tt,spawnTracer:function(e,t,n,r,i,a,o=61695,s=1){let c=A[j];j=(j+1)%18,M.set(e,t,n),N.set(r,i,a);let l=Math.max(.2,M.distanceTo(N));P.copy(M).add(N).multiplyScalar(.5),c.mesh.position.copy(P),c.mesh.lookAt(N);let u=.65*s;if(c.mesh.scale.set(u,u,Math.min(l,s>1.8?48:22)),c.mat.color.setHex(o),c.mat.opacity=s>1.8?1:.88,c.mesh.visible=!0,c.active=!0,c.life=s>1.5?.12:.065,c.maxLife=c.life,s>1.8){let o=r-e,s=i-t,c=a-n,l=Math.max(.1,Math.hypot(o,s,c)),u=o/l,d=s/l,f=c/l;et(e+o*.28,t+s*.28,n+c*.28,61695,1.5,.2,u,d,f),et(e+o*.62,t+s*.62,n+c*.62,0xff2e93,1.9,.24,u,d,f)}},updateAimLaser:function(){ee.visible=!1,te.visible=!1},spawnPickup:function(t,n,r,i,a=100){if(se.length>24){let t=se.shift();e.remove(t.mesh)}let o=new J(oe,L[t]||L.cash);o.position.set(n,Math.max(.55,r+.55),i),e.add(o),se.push({kind:t,mesh:o,x:n,y:Math.max(.55,r+.55),z:i,value:a,life:35})},updatePickups:function(t,n,r,i,a,o){for(let i=se.length-1;i>=0;i--){let s=se[i];if(s.life-=t,s.life<=0){e.remove(s.mesh),se.splice(i,1);continue}s.mesh.rotation.y=n*2.8+i;let c=r-s.x,l=a-s.z,u=Math.hypot(c,l);if(u<4.5&&u>.1){let e=Math.min(1,t*8.5);s.x+=c*e,s.z+=l*e}s.mesh.position.set(s.x,s.y+Math.sin(n*4+i)*.14,s.z),u<1.35&&(e.remove(s.mesh),se.splice(i,1),o&&o(s))}},throwGrenade:function(e,t,n,r,i,a){let o=le[ue];ue=(ue+1)%le.length,o.active=!0,o.x=e,o.y=t,o.z=n,o.vx=r,o.vy=i,o.vz=a,o.life=1.15,o.mesh.position.set(e,t,n),o.mesh.visible=!0},updateGrenades:function(e,t,n){for(let r=0;r<le.length;r++){let i=le[r];if(!i.active)continue;i.life-=e,i.vy-=21*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y<=.16&&(i.y=.16,i.vy=Math.abs(i.vy)*.42,i.vx*=.65,i.vz*=.65),i.mesh.position.set(i.x,i.y,i.z),Math.random()<.45&&O(y,i.x,i.y,i.z,0,.7,0,.28,.9,.24);let a=i.life<.98&&t&&t(i.x,i.y,i.z);(i.life<=0||a)&&(i.active=!1,i.mesh.visible=!1,tt(i.x,i.y,i.z),n&&n(i.x,i.y,i.z))}},addShake(e){n=Math.min(1.5,n+e)},consumeShake:()=>n,setRainConfig(e,t){d.visible=e,s=Math.min(900,t),u.setDrawRange(0,s*2)},update(e,t,c=null){n=Math.max(0,n-e*2.6),i>0&&(i-=e,r.intensity=Math.max(0,i/.45*120)),o>0&&(o-=e,a.intensity=Math.max(0,o/.06*28));let m=!1;for(let t=0;t<24;t++){let n=ye[t];if(!n.active||n.prog>=1)continue;n.prog=Math.min(1,n.prog+e*1.65);let r=1-(1-n.prog)**2.2,i=n.targetScale*(.25+r*.75);z.position.set(n.x,n.y,n.z),z.rotation.set(0,n.yaw,0),z.scale.set(i,1,i),z.updateMatrix(),ve.setMatrixAt(t,z.matrix),m=!0}if(m&&(ve.instanceMatrix.needsUpdate=!0),c&&c.length>0&&(we-=e)<=0){we=.48;for(let e of c)Math.hypot(e.x-t.x,e.z-t.z)<55&&O(y,e.x,.25,e.z,(Math.random()-.5)*.4,1.8,(Math.random()-.5)*.4,1.15,2,1.4)}if(d.visible){let n=u.attributes.position;for(let r=0;r<s;r++){let i=l[r];i.y-=i.speed*e,i.y<0&&(i.y=38+Math.random()*8,i.x=(Math.random()-.5)*84,i.z=(Math.random()-.5)*84);let a=t.x+i.x,o=t.z+i.z,s=r*6;n.array[s]=a,n.array[s+1]=i.y,n.array[s+2]=o,n.array[s+3]=a+.14,n.array[s+4]=i.y-1.9,n.array[s+5]=o+.1}n.needsUpdate=!0}let v=!1;for(let t=0;t<140;t++){let n=p[t];n.active?(v=!0,n.life-=e,n.life<=0?(n.active=!1,h.scale.set(0,0,0)):(n.vy-=24*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,h.position.set(n.x,n.y,n.z),h.rotation.set(n.life*14,n.life*10,0),h.scale.set(1,1,1))):h.scale.set(0,0,0),h.updateMatrix(),f.setMatrixAt(t,h.matrix)}f.visible=v,v&&(f.instanceMatrix.needsUpdate=!0);let b=!1;for(let t=0;t<24;t++){let n=_[t];n.active?(b=!0,n.life-=e,n.life<=0?(n.active=!1,h.scale.set(0,0,0)):(n.vy-=22*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<=.05&&(n.y=.05,n.vy=Math.abs(n.vy)*.38,n.vx*=.62,n.vz*=.62,n.spin*=.65),n.rx+=n.spin*e,n.ry+=n.spin*.65*e,h.position.set(n.x,n.y,n.z),h.rotation.set(n.rx,n.ry,0),h.scale.set(1,1,1))):h.scale.set(0,0,0),h.updateMatrix(),g.setMatrixAt(t,h.matrix)}g.visible=b,b&&(g.instanceMatrix.needsUpdate=!0);for(let t=0;t<96;t++){let n=E[t];n.active&&(n.life-=e,n.life<=0?(n.active=!1,n.sp.visible=!1):(n.gravity&&(n.vy-=n.gravity*e),n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.gravity&&n.y<.06&&(n.y=.06,n.vy=0,n.vx*=.4,n.vz*=.4),n.scale=Math.max(.05,n.scale+n.grow*e),n.sp.position.set(n.x,n.y,n.z),n.sp.scale.set(n.scale,n.scale,1)))}for(let t=0;t<18;t++){let n=A[t];n.active&&(n.life-=e,n.life<=0?(n.active=!1,n.mesh.visible=!1):n.mat.opacity=n.life/n.maxLife)}for(let t=0;t<I.length;t++){let n=I[t];if(n.active){if(n.life-=e,n.life<=0)n.active=!1,n.mesh.visible=!1;else{let e=1-n.life/n.maxLife,t=.35+(1-(1-e)**2.2)*n.maxScale;n.mesh.scale.set(t,t,1),n.mat.opacity=(1-e)**1.35*.92}}}for(let t=0;t<ie.length;t++){let n=ie[t];if(n.active){if(n.life-=e,n.life<=0)n.active=!1,n.mesh.visible=!1;else{let e=1-n.life/n.maxLife,t=1-(1-e)**2.4;n.mesh.rotation.y=n.baseYaw+n.dir*(-.55+t*1.45);let r=n.baseScale*(.72+t*.48);n.mesh.scale.setScalar(r),n.mat.opacity=(1-e)**1.5*.95}}}}}}function _6(){let e=null,t=!1,n=!1,r=!0,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=0,h=[`신충칭 신스웨이브 FM`,`구룡 다크 트랩 FM`,`양자 인더스트리얼 FM`,`라디오 OFF`],g=0,_=[293.66,349.23,392,440,523.25,587.33,698.46,523.25],v=[73.42,73.42,87.31,73.42,98,87.31,65.41,73.42],y=[55,55,0,65.41,55,49,0,58.27],b=[110,110,164.81,110,130.81,110,146.83,196];function x(e){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}function S(){p&&clearInterval(p),p=setInterval(()=>{if(!e||!r||g===3||n||e.state!==`running`)return;let t=e.currentTime,o=m%8;if(g===0){let n=e.createOscillator(),r=e.createGain(),a=e.createBiquadFilter();if(n.type=`sawtooth`,n.frequency.value=v[o],a.type=`lowpass`,a.frequency.setValueAtTime(520,t),a.frequency.exponentialRampToValueAtTime(140,t+.22),r.gain.setValueAtTime(.085,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(a),a.connect(r),r.connect(i),n.start(t),n.stop(t+.25),m%2==0||Math.random()<.45){let n=e.createOscillator(),r=e.createGain();n.type=`triangle`,n.frequency.value=_[m*3%_.length],r.gain.setValueAtTime(.042,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),n.connect(r),r.connect(i),n.start(t),n.stop(t+.36)}}else if(g===1){let n=y[o];if(n>0){let r=e.createOscillator(),a=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(n*1.35,t),r.frequency.exponentialRampToValueAtTime(n,t+.08),a.gain.setValueAtTime(.14,t),a.gain.exponentialRampToValueAtTime(.001,t+.34),r.connect(a),a.connect(i),r.start(t),r.stop(t+.36)}if(a&&(o%2==1||Math.random()<.35)){let n=e.createBufferSource();n.buffer=a;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=6800;let o=e.createGain();o.gain.setValueAtTime(.032,t),o.gain.exponentialRampToValueAtTime(.001,t+.045),n.connect(r),r.connect(o),o.connect(i),n.start(t,Math.random(),.05)}}else if(g===2){if(o%2==0){let n=e.createOscillator(),r=e.createGain();n.type=`sine`,n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(42,t+.11),r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(r),r.connect(i),n.start(t),n.stop(t+.15)}let n=e.createOscillator(),r=e.createBiquadFilter(),a=e.createGain();n.type=`square`,n.frequency.value=b[o],r.type=`lowpass`,r.Q.value=6,r.frequency.setValueAtTime(o%3==0?1200:620,t),r.frequency.exponentialRampToValueAtTime(180,t+.17),a.gain.setValueAtTime(.042,t),a.gain.exponentialRampToValueAtTime(.001,t+.19),n.connect(r),r.connect(a),a.connect(i),n.start(t),n.stop(t+.2)}m++},g===2?210:g===1?240:260)}return{unlock:function(){if(!t)try{e=new(window.AudioContext||window.webkitAudioContext),e.state===`suspended`&&e.resume(),i=e.createGain(),i.gain.value=n?0:.44,i.connect(e.destination),a=x(e),c=e.createBiquadFilter(),c.type=`lowpass`,c.frequency.value=320,l=e.createGain(),l.gain.value=0,o=e.createOscillator(),o.type=`sawtooth`,o.frequency.value=60,s=e.createOscillator(),s.type=`triangle`,s.frequency.value=120,o.connect(c),s.connect(c),c.connect(l),l.connect(i),o.start(),s.start(),u=e.createOscillator(),u.type=`triangle`,u.frequency.value=640,d=e.createGain(),d.gain.value=0,u.connect(d),d.connect(i),u.start();let r=e.createBufferSource();r.buffer=a,r.loop=!0;let p=e.createBiquadFilter();p.type=`bandpass`,p.frequency.value=1350,p.Q.value=.65,f=e.createGain(),f.gain.value=.07,r.connect(p),p.connect(f),f.connect(i),r.start(),S(),t=!0}catch{}},update:function(t,{inVehicle:r,speed:i,maxSpeed:a,boost:p,sirenLevel:m,rainOn:h}){if(!e||n)return;let g=e.currentTime;if(r){let e=Math.min(1.2,Math.abs(i)/(a||45)),t=52+e*155+(p?48:0);o.frequency.setTargetAtTime(t,g,.05),s.frequency.setTargetAtTime(t*1.98,g,.05),c.frequency.setTargetAtTime(240+e*950+(p?500:0),g,.05),l.gain.setTargetAtTime(.075+e*.075,g,.06)}else l.gain.setTargetAtTime(0,g,.08);if(m>.01){let e=610+Math.sin(t*5.2)*260;u.frequency.setTargetAtTime(e,g,.04),d.gain.setTargetAtTime(Math.min(.09,m*.09),g,.08)}else d.gain.setTargetAtTime(0,g,.08);f.gain.setTargetAtTime(h?.065:0,g,.15)},playCrash:function(t=1){if(!e||n||!a)return;let r=e.currentTime,o=e.createBufferSource();o.buffer=a;let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.setValueAtTime(900,r),s.frequency.exponentialRampToValueAtTime(120,r+.28);let c=e.createGain();c.gain.setValueAtTime(Math.min(.45,.22*t),r),c.gain.exponentialRampToValueAtTime(.001,r+.28),o.connect(s),s.connect(c),c.connect(i),o.start(r,Math.random()*1.2,.30000000000000004);let l=e.createOscillator(),u=e.createGain();l.type=`triangle`,l.frequency.setValueAtTime(110,r),l.frequency.exponentialRampToValueAtTime(30,r+.28),u.gain.setValueAtTime(Math.min(.35,.16*t),r),u.gain.exponentialRampToValueAtTime(.001,r+.28),l.connect(u),u.connect(i),l.start(r),l.stop(r+.28+.02)},playGunshot:function(t=`pistol`){if(!e||n||!a)return;let r=e.currentTime;if(t===`railgun`){let t=e.createOscillator(),n=e.createGain();t.type=`sine`,t.frequency.setValueAtTime(1400,r),t.frequency.exponentialRampToValueAtTime(180,r+.26),n.gain.setValueAtTime(.45,r),n.gain.exponentialRampToValueAtTime(.001,r+.28),t.connect(n),n.connect(i),t.start(r),t.stop(r+.3);let o=e.createBufferSource();o.buffer=a;let s=e.createBiquadFilter();s.type=`highpass`,s.frequency.setValueAtTime(2100,r);let c=e.createGain();c.gain.setValueAtTime(.32,r),c.gain.exponentialRampToValueAtTime(.001,r+.14),o.connect(s),s.connect(c),c.connect(i),o.start(r,Math.random(),.16);return}let o=t===`shotgun`,s=t===`smg`,c=o?.28:s?.11:.16,l=e.createBufferSource();l.buffer=a;let u=e.createBiquadFilter();u.type=`bandpass`,u.frequency.setValueAtTime(o?950:s?1900:1450,r),u.frequency.exponentialRampToValueAtTime(o?180:380,r+c),u.Q.value=o?.55:.9;let d=e.createGain();d.gain.setValueAtTime(o?.62:s?.34:.44,r),d.gain.exponentialRampToValueAtTime(.001,r+c),l.connect(u),u.connect(d),d.connect(i),l.start(r,Math.random()*1.4,c+.02);let f=e.createOscillator(),p=e.createGain();f.type=o?`triangle`:`sine`,f.frequency.setValueAtTime(o?165:s?240:200,r),f.frequency.exponentialRampToValueAtTime(o?34:52,r+c*.75),p.gain.setValueAtTime(o?.52:s?.24:.34,r),p.gain.exponentialRampToValueAtTime(.001,r+c*.8),f.connect(p),p.connect(i),f.start(r),f.stop(r+c)},playHeadshot:function(){if(!e||n)return;let t=e.currentTime;if(a){let n=e.createBufferSource();n.buffer=a;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=3200;let o=e.createGain();o.gain.setValueAtTime(.32,t),o.gain.exponentialRampToValueAtTime(.001,t+.048),n.connect(r),r.connect(o),o.connect(i),n.start(t,Math.random(),.055)}for(let[n,r,a]of[[0,2350,1780],[.042,2080,1380]]){let o=e.createOscillator(),s=e.createGain();o.type=`sine`,o.frequency.setValueAtTime(r,t+n),o.frequency.exponentialRampToValueAtTime(a,t+n+.055),s.gain.setValueAtTime(.26,t+n),s.gain.exponentialRampToValueAtTime(.001,t+n+.07),o.connect(s),s.connect(i),o.start(t+n),o.stop(t+n+.075)}},playOverdrive:function(t=!0){if(!e||n)return;let r=e.currentTime,a=e.createOscillator(),o=e.createGain();a.type=`sawtooth`;let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.value=1800,a.frequency.setValueAtTime(t?240:760,r),a.frequency.exponentialRampToValueAtTime(t?920:180,r+.28),o.gain.setValueAtTime(.18,r),o.gain.exponentialRampToValueAtTime(.001,r+.34),a.connect(s),s.connect(o),o.connect(i),a.start(r),a.stop(r+.36)},playFanfare:function(t=!0){if(!e||n)return;let r=e.currentTime;(t?[523.25,659.25,783.99,1046.5]:[220,164.8]).forEach((n,a)=>{let o=e.createOscillator(),s=e.createGain();o.type=t?`triangle`:`sawtooth`;let c=r+a*(t?.085:.18);o.frequency.setValueAtTime(n,c),s.gain.setValueAtTime(t?.16:.13,c),s.gain.exponentialRampToValueAtTime(.001,c+(t?.38:.42)),o.connect(s),s.connect(i),o.start(c),o.stop(c+.45)})},playMelee:function(t=!1,r=!1){if(!e||n||!a)return;let o=e.currentTime,s=e.createBufferSource();s.buffer=a;let c=e.createBiquadFilter();c.type=`bandpass`,c.frequency.setValueAtTime(t?680:r?920:1180,o),c.frequency.exponentialRampToValueAtTime(200,o+(r?.2:.14));let l=e.createGain();if(l.gain.setValueAtTime(t?.46:.19,o),l.gain.exponentialRampToValueAtTime(.001,o+(r?.22:.15)),s.connect(c),c.connect(l),l.connect(i),s.start(o,Math.random()*1.2,.24),t){let t=e.createBufferSource();t.buffer=a;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=1550,n.Q.value=1.2;let s=e.createGain();s.gain.setValueAtTime(r?.42:.3,o),s.gain.exponentialRampToValueAtTime(.001,o+.045),t.connect(n),n.connect(s),s.connect(i),t.start(o,Math.random(),.052);let c=e.createOscillator(),l=e.createGain();if(c.type=`sine`,c.frequency.setValueAtTime(165,o),c.frequency.exponentialRampToValueAtTime(36,o+.13),l.gain.setValueAtTime(r?.56:.48,o),l.gain.exponentialRampToValueAtTime(.001,o+.15),c.connect(l),l.connect(i),c.start(o),c.stop(o+.16),r){let t=e.createOscillator(),n=e.createGain();t.type=`triangle`,t.frequency.setValueAtTime(115,o),t.frequency.exponentialRampToValueAtTime(25,o+.24),n.gain.setValueAtTime(.55,o),n.gain.exponentialRampToValueAtTime(.001,o+.26),t.connect(n),n.connect(i),t.start(o),t.stop(o+.28);let r=e.createOscillator(),a=e.createGain();r.type=`sawtooth`,r.frequency.setValueAtTime(1900,o),r.frequency.exponentialRampToValueAtTime(420,o+.075),a.gain.setValueAtTime(.18,o),a.gain.exponentialRampToValueAtTime(.001,o+.085),r.connect(a),a.connect(i),r.start(o),r.stop(o+.09)}}},playHitmarker:function(t=!1,r=!1){if(!e||n)return;let a=e.currentTime,o=e.createOscillator(),s=e.createGain();o.type=`sine`,o.frequency.setValueAtTime(t?250:230,a),o.frequency.exponentialRampToValueAtTime(t?52:72,a+(t?.09:.048)),s.gain.setValueAtTime(t?.34:.22,a),s.gain.exponentialRampToValueAtTime(.001,a+(t?.1:.052)),o.connect(s),s.connect(i),o.start(a),o.stop(a+.11);let c=e.createOscillator(),l=e.createGain();if(c.type=`triangle`,c.frequency.setValueAtTime(t?1480:r?2280:1950,a),c.frequency.exponentialRampToValueAtTime(t?680:1150,a+.055),l.gain.setValueAtTime(t?.26:.18,a),l.gain.exponentialRampToValueAtTime(.001,a+.062),c.connect(l),l.connect(i),c.start(a),c.stop(a+.068),t){let t=e.createOscillator(),n=e.createGain();t.type=`sine`,t.frequency.setValueAtTime(1180,a+.05),t.frequency.exponentialRampToValueAtTime(1620,a+.12),n.gain.setValueAtTime(.22,a+.05),n.gain.exponentialRampToValueAtTime(.001,a+.14),t.connect(n),n.connect(i),t.start(a+.05),t.stop(a+.15)}},playPlayerHit:function(t=!1){if(!e||n)return;let r=e.currentTime;if(t){let t=e.createOscillator(),n=e.createGain();t.type=`triangle`,t.frequency.setValueAtTime(1680,r),t.frequency.exponentialRampToValueAtTime(520,r+.09),n.gain.setValueAtTime(.2,r),n.gain.exponentialRampToValueAtTime(.001,r+.1),t.connect(n),n.connect(i),t.start(r),t.stop(r+.11)}else{let t=e.createOscillator(),n=e.createGain();t.type=`sine`,t.frequency.setValueAtTime(125,r),t.frequency.exponentialRampToValueAtTime(36,r+.16),n.gain.setValueAtTime(.45,r),n.gain.exponentialRampToValueAtTime(.001,r+.18),t.connect(n),n.connect(i),t.start(r),t.stop(r+.2)}},playReload:function(){if(!e||n)return;let t=e.currentTime;for(let[n,r]of[[0,620],[.16,980]]){let a=e.createOscillator(),o=e.createGain();a.type=`square`,a.frequency.setValueAtTime(r,t+n),a.frequency.exponentialRampToValueAtTime(r*.55,t+n+.045),o.gain.setValueAtTime(.11,t+n),o.gain.exponentialRampToValueAtTime(.001,t+n+.05),a.connect(o),o.connect(i),a.start(t+n),a.stop(t+n+.055)}},playPickup:function(){if(!e||n)return;let t=e.currentTime;for(let[n,r]of[[0,587.33],[.07,880]]){let a=e.createOscillator(),o=e.createGain();a.type=`sine`,a.frequency.value=r,o.gain.setValueAtTime(.14,t+n),o.gain.exponentialRampToValueAtTime(.001,t+n+.14),a.connect(o),o.connect(i),a.start(t+n),a.stop(t+n+.15)}},playExplosion:function(){if(!e||n||!a)return;let t=e.currentTime,r=e.createBufferSource();r.buffer=a;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(640,t),o.frequency.exponentialRampToValueAtTime(65,t+.72);let s=e.createGain();s.gain.setValueAtTime(.55,t),s.gain.exponentialRampToValueAtTime(.001,t+.75),r.connect(o),o.connect(s),s.connect(i),r.start(t,0,.78);let c=e.createOscillator(),l=e.createGain();c.type=`sawtooth`,c.frequency.setValueAtTime(105,t),c.frequency.exponentialRampToValueAtTime(22,t+.65),l.gain.setValueAtTime(.38,t),l.gain.exponentialRampToValueAtTime(.001,t+.68),c.connect(l),l.connect(i),c.start(t),c.stop(t+.7)},playHorn:function(){if(!e||n)return;let t=e.currentTime;for(let n of[390,492]){let r=e.createOscillator(),a=e.createGain();r.type=`sawtooth`,r.frequency.value=n,a.gain.setValueAtTime(.11,t),a.gain.exponentialRampToValueAtTime(.001,t+.28),r.connect(a),a.connect(i),r.start(t),r.stop(t+.3)}},cycleRadio:function(){return g=(g+1)%h.length,r=g!==3,t&&S(),h[g]},getRadioName:()=>h[g],setMuted(t){n=t,i&&e&&i.gain.setTargetAtTime(t?0:.44,e.currentTime,.05)},isMuted:()=>n,setRadio(e){r=e,e?g===3&&(g=0):g=3,t&&S()},isRadioOn:()=>r&&g!==3}}function v6({onAction:e,onCameraDrag:t}){let n=new Set,r={joyX:0,joyY:0,gas:!1,brake:!1,drift:!1,boost:!1,sprint:!1,firing:!1,driveFiring:!1,steerLeft:!1,steerRight:!1},i=`joystick`,a=null,o={x:0,y:0},s=null,c={x:0,y:0},l=!1,u=document.getElementById(`joy-zone`),d=document.getElementById(`joy-base`),f=document.getElementById(`joy-knob`),p=document.getElementById(`steer-buttons`),m=document.getElementById(`cam-drag-zone`);function h(e,t){let n=document.getElementById(e);if(!n)return;let i=null,a=e=>{e.preventDefault(),e.stopPropagation(),i===null&&(i=e.pointerId,n.setPointerCapture?.(e.pointerId),n.classList.add(`active`),r[t]=!0)},o=e=>{e.pointerId===i&&(i=null,n.classList.remove(`active`),r[t]=!1)};n.addEventListener(`pointerdown`,a,{passive:!1}),n.addEventListener(`pointerup`,o),n.addEventListener(`pointercancel`,o)}function g(t,n){let r=document.getElementById(t);r&&r.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),r.classList.add(`active`),e(n),setTimeout(()=>r.classList.remove(`active`),140)},{passive:!1})}let _=document.getElementById(`btn-fire`);if(_){let n=null,i={x:0,y:0};_.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),n===null&&(n=t.pointerId,i={x:t.clientX,y:t.clientY},_.setPointerCapture?.(t.pointerId),_.classList.add(`active`),r.firing=!0,e(`fire`))},{passive:!1}),_.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;e.preventDefault();let r=e.clientX-i.x,a=e.clientY-i.y;i={x:e.clientX,y:e.clientY},Math.abs(r)+Math.abs(a)>.4&&t(r,a)},{passive:!1});let a=e=>{e.pointerId===n&&(n=null,_.classList.remove(`active`),r.firing=!1)};_.addEventListener(`pointerup`,a),_.addEventListener(`pointercancel`,a)}if(h(`btn-gas`,`gas`),h(`btn-brake`,`brake`),h(`btn-drift`,`drift`),h(`btn-boost`,`boost`),h(`btn-drive-fire`,`driveFiring`),g(`btn-exit`,`vehicle`),g(`btn-horn`,`horn`),g(`btn-cam`,`camera`),h(`btn-steer-l`,`steerLeft`),h(`btn-steer-r`,`steerRight`),h(`btn-sprint`,`sprint`),g(`btn-jump`,`jump`),g(`btn-melee`,`melee`),g(`btn-aim`,`toggle_ads`),g(`btn-reload`,`reload`),g(`btn-enter`,`interact`),g(`btn-overdrive`,`overdrive`),g(`btn-drive-overdrive`,`overdrive`),g(`btn-grenade`,`grenade`),g(`btn-dodge`,`dodge`),g(`btn-radio`,`radio`),g(`btn-npc-greet`,`npc:greet`),g(`btn-npc-provoke`,`npc:provoke`),g(`btn-npc-buy`,`npc:buy`),g(`btn-retry-mission`,`retry_mission`),u&&d&&f){u.addEventListener(`pointerdown`,e=>{if(i!==`joystick`||(e.preventDefault(),a!==null))return;a=e.pointerId,u.setPointerCapture?.(e.pointerId);let t=d.getBoundingClientRect();o={x:t.left+t.width*.5,y:t.top+t.height*.5},v(e.clientX,e.clientY,44)},{passive:!1}),u.addEventListener(`pointermove`,e=>{e.pointerId===a&&(e.preventDefault(),v(e.clientX,e.clientY,44))},{passive:!1});let e=e=>{e.pointerId===a&&(a=null,r.joyX=0,r.joyY=0,f.style.transform=`translate(0px, 0px)`)};u.addEventListener(`pointerup`,e),u.addEventListener(`pointercancel`,e)}function v(e,t,n){let i=e-o.x,a=t-o.y,s=Math.hypot(i,a);s>n&&(i=i/s*n,a=a/s*n),f.style.transform=`translate(${i}px, ${a}px)`,r.joyX=i/n,r.joyY=a/n}if(m){let n={x:0,y:0},r=!1;m.addEventListener(`contextmenu`,e=>e.preventDefault()),m.addEventListener(`pointerdown`,t=>{t.button===2?e(`toggle_ads`):s===null&&(s=t.pointerId,c={x:t.clientX,y:t.clientY},n={x:t.clientX,y:t.clientY},r=!1,m.setPointerCapture?.(t.pointerId))}),m.addEventListener(`pointermove`,e=>{if(e.pointerId!==s)return;let i=e.clientX-c.x,a=e.clientY-c.y;c={x:e.clientX,y:e.clientY},Math.hypot(e.clientX-n.x,e.clientY-n.y)>7&&(r=!0),t(i,a)});let i=t=>{t.pointerId===s&&(t.pointerType===`mouse`&&t.button===0&&!r&&e(`fire`),s=null,l=!1)};m.addEventListener(`pointerup`,i),m.addEventListener(`pointercancel`,i)}return window.addEventListener(`keydown`,t=>{let r=t.code;[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(r)&&t.preventDefault();let i=!n.has(r);n.add(r),i&&((r===`KeyF`||r===`KeyE`)&&e(`interact`),r===`KeyC`&&e(`camera`),r===`KeyH`&&e(`horn`),r===`KeyJ`&&e(`fire`),r===`KeyK`&&e(`melee`),r===`KeyQ`&&e(`toggle_ads`),r===`KeyR`&&e(`reload`),r===`KeyM`&&e(`missions`),r===`KeyG`&&e(`npc:greet`),r===`KeyB`&&e(`npc:provoke`),r===`KeyV`&&e(`npc:buy`),r===`KeyT`&&e(`overdrive`),r===`KeyZ`&&e(`grenade`),r===`KeyX`&&e(`dodge`),r===`KeyN`&&e(`radio`),r===`KeyY`&&e(`retry_mission`),r===`Space`&&e(`jump`),r===`Digit1`&&e(`weapon:unarmed`),r===`Digit2`&&e(`weapon:pistol`),r===`Digit3`&&e(`weapon:smg`),r===`Digit4`&&e(`weapon:shotgun`),r===`Digit5`&&e(`weapon:railgun`))}),window.addEventListener(`keyup`,e=>{n.delete(e.code)}),{getVehicleInput:function(){let e=n.has(`KeyW`)||n.has(`ArrowUp`)?1:0,t=n.has(`KeyS`)||n.has(`ArrowDown`)?1:0,a=(n.has(`KeyA`)||n.has(`ArrowLeft`)?1:0)-(n.has(`KeyD`)||n.has(`ArrowRight`)?1:0),o=i===`buttons`?+!!r.steerLeft-!!r.steerRight:-r.joyX,s=r.joyY<-.25?Math.min(1,(-r.joyY-.25)/.75):0,c=r.joyY>.35?Math.min(1,(r.joyY-.35)/.65):0;return{throttle:Math.max(e,+!!r.gas,s),brake:Math.max(t,+!!r.brake,c),steer:Math.max(-1,Math.min(1,a+o)),drift:n.has(`Space`)||r.drift,boost:n.has(`ShiftLeft`)||n.has(`ShiftRight`)||r.boost,firing:n.has(`KeyJ`)||r.driveFiring}},getFootInput:function(){let e=(n.has(`KeyD`)||n.has(`ArrowRight`)?1:0)-(n.has(`KeyA`)||n.has(`ArrowLeft`)?1:0),t=(n.has(`KeyS`)||n.has(`ArrowDown`)?1:0)-(n.has(`KeyW`)||n.has(`ArrowUp`)?1:0),a=i===`buttons`?+!!r.steerRight-!!r.steerLeft:r.joyX,o=r.joyY;return{moveX:Math.max(-1,Math.min(1,e+a)),moveZ:Math.max(-1,Math.min(1,t+o)),sprint:n.has(`ShiftLeft`)||n.has(`ShiftRight`)||r.sprint,firing:n.has(`KeyJ`)||r.firing||l}},setSteerMode:function(e){i=e,d&&(d.style.display=e===`joystick`?`flex`:`none`),p&&(p.style.display=e===`buttons`?`flex`:`none`)},setModeUI:function(e){let t=document.getElementById(`drive-controls`),n=document.getElementById(`foot-controls`),r=document.getElementById(`weapon-cluster`);t&&t.classList.toggle(`hidden`,!e),n&&n.classList.toggle(`hidden`,e),r&&r.classList.toggle(`hidden`,e)}}}var y6=new G;function b6(e){let t=document.getElementById(`hud-cash`),n=document.getElementById(`hud-stars`),r=document.getElementById(`evade-bar-wrap`),i=document.getElementById(`evade-bar-fill`),a=document.getElementById(`bust-bar-wrap`),o=document.getElementById(`bust-bar-fill`),s=document.getElementById(`hp-fill`),c=document.getElementById(`armor-fill`),l=document.getElementById(`od-fill`),u=document.getElementById(`hud-rank`),d=document.getElementById(`overdrive-vignette`),f=document.getElementById(`damage-vignette`),p=document.getElementById(`btn-overdrive`),m=document.getElementById(`btn-drive-overdrive`),h=document.getElementById(`btn-grenade`),g=document.getElementById(`speed-cluster`),_=document.getElementById(`speed-num`),v=document.getElementById(`veh-hp-fill`),y=document.getElementById(`nitro-fill`),b=document.getElementById(`veh-name`),x=document.getElementById(`radio-label`),S=document.getElementById(`district-toast`),C=document.getElementById(`context-prompt`),w=document.getElementById(`btn-enter`),T=document.getElementById(`btn-aim`),E=document.getElementById(`hud-fps`),D=document.getElementById(`crosshair`),O=document.getElementById(`hitmarker`),k=document.getElementById(`weapon-name`),A=document.getElementById(`ammo-nums`),j=document.getElementById(`mission-banner`),M=document.getElementById(`mission-title`),N=document.getElementById(`mission-detail`),P=document.getElementById(`boss-bar-wrap`),ee=document.getElementById(`boss-name`),te=document.getElementById(`boss-hp-fill`),F=document.getElementById(`fixer-comms`),I=document.getElementById(`fixer-text`),ne=document.getElementById(`combo-hud`),re=document.getElementById(`combo-mult`),ie=document.getElementById(`combo-label`),ae=document.getElementById(`combo-fill`),oe=document.getElementById(`mission-stamp`),L=document.getElementById(`stamp-title`),se=document.getElementById(`stamp-sub`),R=document.getElementById(`btn-retry-mission`),ce=document.getElementById(`npc-interact-bar`),le=document.getElementById(`npc-target-name`),ue=document.getElementById(`btn-npc-buy`),de=document.getElementById(`speech-layer`),fe=document.querySelectorAll(`.w-slot`),z=[],pe=[],me=[],he=[];if(de){for(let e=0;e<4;e++){let e=document.createElement(`div`);e.className=`speech-bubble hidden`,de.appendChild(e),z.push(e)}for(let e=0;e<10;e++){let e=document.createElement(`div`);e.className=`world-popup hidden`,de.appendChild(e),pe.push(e),me.push({active:!1,el:e,x:0,y:0,z:0,life:0,maxLife:1,text:``,kind:`hit`})}for(let e=0;e<6;e++){let e=document.createElement(`div`);e.className=`enemy-hp-tag hidden`;let t=document.createElement(`div`);t.className=`enemy-hp-fill`,e.appendChild(t),de.appendChild(e),he.push({wrap:e,fill:t})}}let ge=0,_e=document.getElementById(`minimap-canvas`),B=_e?_e.getContext(`2d`):null,ve=``,ye=0,be=0,xe=1,Se=0,Ce=!1,we=0,Te=0;return{update:function(x,I,L,se,de,pe,ge,Ee,et,tt,nt,rt,V,it,at,ot,H,st,ct,lt,ut=null,dt=null){if(t&&(t.textContent=`¥${L.cash.toLocaleString()}`),s&&(s.style.width=`${Math.max(0,L.hp/L.maxHp*100)}%`),c&&(c.style.width=`${Math.max(0,L.armor/L.maxArmor*100)}%`),lt){let e=lt.getRankInfo();u&&(u.textContent=`Lv.${e.lv} ${e.title}`);let t=lt.isOverdriveActive(),n=lt.getOverdriveEnergy();l&&(l.style.width=`${n}%`),d&&d.classList.toggle(`hidden`,!t),p&&p.classList.toggle(`toggled`,t),m&&m.classList.toggle(`toggled`,t);let r=lt.getComboInfo();if(ne){let e=r.count>=2&&r.timer>0;ne.classList.toggle(`hidden`,!e),e&&(re&&(re.textContent=`x${r.mult.toFixed(1)}`),ie&&(ie.textContent=`${r.label} ${r.count}`),ae&&(ae.style.width=`${r.timer/r.maxTimer*100}%`))}}if(h&&(h.textContent=`폭탄 ${L.grenades??0}`),R&&R.classList.toggle(`hidden`,!dt),be>0&&(be-=x,xe+=(1-xe)*Math.min(1,x*16),O&&O.style.setProperty(`--hm-scale`,xe.toFixed(2)),be<=0&&O&&O.classList.add(`hidden`)),f){if(Se>0){Se-=x;let e=Ce?.24:.34;f.style.opacity=String(Math.max(0,Se/e*(Ce?.78:.92))),f.classList.toggle(`armor`,Ce),f.classList.remove(`hidden`)}else if(L.hp>0&&L.hp<28){let e=.22+Math.sin(I*6.5)*.14;f.classList.remove(`armor`),f.style.opacity=e.toFixed(2),f.classList.remove(`hidden`)}else f.classList.add(`hidden`)}if(we>0&&(we-=x)<=0&&F&&F.classList.add(`hidden`),Te>0&&(Te-=x)<=0&&oe&&oe.classList.add(`hidden`),D){let e=L.getWeaponSpec(),t=!L.vehicle&&(e.isGun||L.isAds);if(D.classList.toggle(`hidden`,!t),t){D.classList.toggle(`locked`,!!rt),D.classList.toggle(`ads`,!!L.isAds);let e=(L.isAds?4:6)+Math.round(L.recoil*12);D.style.setProperty(`--gap`,`${e}px`)}}T&&T.classList.toggle(`toggled`,!!L.isAds);let ft=L.getWeaponSpec();if(k&&(k.textContent=ft.koName),A&&(ft.isGun?L.reloadTimer>0?A.textContent=`재장전 중...`:A.textContent=`${L.ammoInMag[ft.id]??0} / ${L.ammoReserve[ft.id]??0}`:A.textContent=`3연타 콤보`),fe.forEach(e=>{let t=e.dataset.weapon;e.classList.toggle(`active`,L.currentWeapon===t),e.classList.toggle(`locked`,!L.ownedWeapons.has(t))}),ce){let e=!L.vehicle&&!!Ee;ce.classList.toggle(`hidden`,!e),e&&(le&&(le.textContent=Ee.name||`신충칭 시민`),ue&&ue.classList.toggle(`hidden`,Ee.role!==`vendor`))}if(j){let t=L.vehicle?L.vehicle.x:L.x,n=L.vehicle?L.vehicle.z:L.z,r=de.getStars(),i=!V&&r>=2,a=!V&&!ot&&!i&&!!ut,o=!!V||!!ot||i||a;if(j.classList.toggle(`hidden`,!o),V)M&&(M.textContent=V.title),N&&(N.textContent=`${V.detail} · ${V.dist}m`);else if(ot)M&&(M.textContent=ot.title),N&&(N.textContent=`남은 시간 ${ot.timer}초`);else if(i){let r=Math.round(Math.hypot(e.garagePos.x-t,e.garagePos.z-n));M&&(M.textContent=`수배 추격 회피`),N&&(N.textContent=`시야 이탈 또는 개조소(賽博改裝) 진입 · ${r}m`)}else if(a){let e=Math.round(Math.hypot(ut.startX-t,ut.startZ-n));M&&(M.textContent=`다음 메인 의뢰 · ${ut.ch}`),N&&(N.textContent=`${ut.title} · ${e}m`)}}P&&(P.classList.toggle(`hidden`,!it),it&&(ee&&(ee.textContent=it.name),te&&(te.style.width=`${Math.max(0,it.hp/it.maxHp*100)}%`)));let pt=de.getStars(),mt=de.isSeen();if(n){let e=Math.sin(I*12)>0,t=Math.sin(I*8)>0,r=``;for(let n=1;n<=5;n++)r+=n<=pt?`<span class="${mt?e?`star active-red`:`star active-blue`:t?`star active-evade`:`star dim`}">★</span>`:`<span class="star">★</span>`;n.innerHTML=r}if(r&&i){let e=pt>0&&!mt;r.classList.toggle(`hidden`,!e),e&&(i.style.width=`${de.getEvasionProgress()*100}%`)}if(a&&o){let e=de.getBustProgress();a.classList.toggle(`hidden`,e<=.02),e>.02&&(o.style.width=`${e*100}%`)}if(g){let e=!!L.vehicle;if(g.classList.toggle(`hidden`,!e),e){let e=Math.round(Math.abs(L.vehicle.speed)*3.8);_&&(_.textContent=String(e).padStart(3,`0`)),v&&(v.style.width=`${Math.max(0,L.vehicle.hp/L.vehicle.maxHp*100)}%`),y&&(y.style.width=`${L.vehicle.nitro}%`),b&&(b.textContent=L.vehicle.spec.koName)}}tt.zh!==ve&&(ve=tt.zh,ye=3.2,S&&(S.innerHTML=`<span class="zh">${tt.zh}</span><span class="ko">${tt.ko}</span>`,S.classList.add(`show`))),ye>0&&(ye-=x)<=0&&S&&S.classList.remove(`show`);let ht=!L.vehicle&&!!ge,gt=!L.vehicle&&!ht&&!!et,_t=!L.vehicle&&!ht&&!gt&&!!pe;if(w&&(w.classList.toggle(`highlight`,_t||ht||gt),w.textContent=ht?`상점`:gt?`의뢰`:_t&&(pe.driverType===`civilian`||pe.driverType===`police`)?`탈취`:`탑승`),C){if(C.classList.toggle(`hidden`,!_t&&!ht&&!gt),ht)C.textContent=`[F] 賽博軍火 · 무기 & 사이버웨어 상점`;else if(gt)C.textContent=`[F] 의뢰 시작: ${et.ch} ${et.title}`;else if(_t){let e=pe.driverType===`civilian`||pe.driverType===`police`?`차량 탈취`:`탑승`;C.textContent=`[F] ${pe.spec.koName} ${e}`}}E&&(E.textContent=`${Math.round(nt)} FPS`),function(e,t,n,r,i){if(!t)return;let a=window.innerWidth,o=window.innerHeight,s=0;if(n)for(let e=0;e<n.length&&s<z.length;e++){let r=n[e];if(r.knockedTimer>0||r.speechTimer<=0||!r.speechText||!r.mesh.visible||(y6.set(r.x,2.25,r.z),y6.distanceToSquared(t.position)>1296)||(y6.project(t),y6.z>1))continue;let i=(y6.x*.5+.5)*a,c=(-y6.y*.5+.5)*o;if(i<40||i>a-40||c<40||c>o-40)continue;let l=z[s++];l.textContent=r.speechText,l.style.left=`${i.toFixed(0)}px`,l.style.top=`${c.toFixed(0)}px`,l.classList.remove(`hidden`),l.classList.toggle(`alert`,r.state===`call_police`||r.state===`fight`||r.state===`flee`||r.state===`cower`),l.classList.toggle(`vendor`,r.role===`vendor`)}for(let e=s;e<z.length;e++)z[e].classList.add(`hidden`);for(let n=0;n<me.length;n++){let r=me[n];if(!r.active)continue;if(r.life-=e,r.y+=e*1.45,r.life<=0){r.active=!1,r.el.classList.add(`hidden`);continue}if(y6.set(r.x,r.y,r.z).project(t),y6.z>1){r.el.classList.add(`hidden`);continue}let i=(y6.x*.5+.5)*a,s=(-y6.y*.5+.5)*o,c=r.maxLife-r.life,l=c<.15?1+(1-c/.15)*(r.kind===`crit`||r.kind===`kill`?.58:.34):1;r.el.style.left=`${i.toFixed(0)}px`,r.el.style.top=`${s.toFixed(0)}px`,r.el.style.transform=`translate(-50%, -100%) scale(${l.toFixed(2)})`,r.el.style.opacity=String(Math.min(1,r.life/r.maxLife*1.4)),r.el.classList.remove(`hidden`)}let c=0,l=e=>{if(c>=he.length||e.dead||e.isBoss||e.hp>=e.maxHp||(y6.set(e.x,2.35,e.z),y6.distanceToSquared(t.position)>1444)||(y6.project(t),y6.z>1))return;let n=(y6.x*.5+.5)*a,r=(-y6.y*.5+.5)*o;if(n<24||n>a-24||r<24||r>o-24)return;let i=he[c++];i.wrap.style.left=`${n.toFixed(0)}px`,i.wrap.style.top=`${r.toFixed(0)}px`,i.fill.style.width=`${Math.max(0,Math.min(100,e.hp/e.maxHp*100))}%`,i.wrap.classList.remove(`hidden`)};if(i)for(let e=0;e<i.length;e++)l(i[e]);if(r)for(let e=0;e<r.length;e++)l(r[e]);for(let e=c;e<he.length;e++)he[e].wrap.classList.add(`hidden`)}(x,st,ct,de.getFootCops(),H),function(t,n,r,i,a,o,s,c){if(!B)return;let l=_e.width,u=_e.height,d=l*.5,f=u*.5,p=n.vehicle?n.vehicle.x:n.x,m=n.vehicle?n.vehicle.z:n.z,h=n.vehicle?n.vehicle.heading:n.heading;B.clearRect(0,0,l,u),B.save(),B.beginPath(),B.arc(d,f,d-2,0,Math.PI*2),B.clip(),B.fillStyle=`#090e18`,B.fillRect(0,0,l,u),B.translate(d,f),B.rotate(h-Math.PI),B.fillStyle=`#1e2a3d`;let g=7.92;for(let t of e.roadCenters){if(Math.abs(t-p)<150){let e=(t-p)*.72;B.fillRect(e-g,-187.2,g*2,374.4)}if(Math.abs(t-m)<150){let e=(t-m)*.72;B.fillRect(-187.2,e-g,374.4,g*2)}}for(let t of e.buildingRects){let e=(t.minX-p)*.72,n=(t.minZ-m)*.72;if(Math.abs(e)>d+40||Math.abs(n)>f+40)continue;let r=(t.maxX-t.minX)*.72,i=(t.maxZ-t.minZ)*.72;t.isGarage?(B.fillStyle=`rgba(0, 255, 170, 0.45)`,B.strokeStyle=`#00ffaa`,B.lineWidth=2,B.fillRect(e,n,r,i),B.strokeRect(e,n,r,i)):t.isArmory?(B.fillStyle=`rgba(255, 183, 3, 0.45)`,B.strokeStyle=`#ffb703`,B.lineWidth=2,B.fillRect(e,n,r,i),B.strokeRect(e,n,r,i)):(B.fillStyle=`#0f1624`,B.fillRect(e,n,r,i))}let _=(e,t,n,r=4.2,i=!1)=>{let a=(e-p)*.72,o=(t-m)*.72,s=Math.hypot(a,o),c=d-9;if(i&&s>c)a=a/s*c,o=o/s*c;else if(s>d+10)return;B.fillStyle=n,B.beginPath(),B.arc(a,o,r,0,Math.PI*2),B.fill()};if(_(e.garagePos.x,e.garagePos.z,`#00ffaa`,4.5,!1),e.armoryPos&&_(e.armoryPos.x,e.armoryPos.z,`#ffb703`,4.5,!1),!a&&s)for(let e of s)_(e.startX,e.startZ,`#${e.color.toString(16).padStart(6,`0`)}`,4,!0);c&&_(c.x,c.z,Math.sin(t*9)>0?`#00f0ff`:`#ffd166`,5,!0);for(let e of r){if(e===n.vehicle||e.destroyed||e.spec.isPolice&&e.sirenActive)continue;let t=(e.x-p)*.72,r=(e.z-m)*.72;t*t+r*r>d*d*1.4||(B.fillStyle=e.driverType===`mission`?`#ff8c42`:e.typeId===`hypercar`?`#00f0ff`:`rgba(200,220,245,0.65)`,B.fillRect(t-2,r-2,4,4))}let v=Math.sin(t*14)>0;for(let e of i.getPoliceVehicles()){let t=(e.x-p)*.72,n=(e.z-m)*.72;B.save(),B.translate(t,n),B.rotate(-e.heading+Math.PI),B.fillStyle=v?`rgba(255,45,75,0.22)`:`rgba(40,150,255,0.22)`,B.beginPath(),B.moveTo(0,0),B.arc(0,0,26,Math.PI*.5-.55,Math.PI*.5+.55),B.closePath(),B.fill(),B.restore(),B.fillStyle=v?`#ff2e4c`:`#2aa8ff`,B.beginPath(),B.arc(t,n,4.2,0,Math.PI*2),B.fill()}for(let e of i.getFootCops())e.dead||_(e.x,e.z,v?`#ff2e4c`:`#38b6ff`,3,!1);for(let e of i.getDrones()){let t=(e.x-p)*.72,n=(e.z-m)*.72;B.strokeStyle=v?`#ff2e4c`:`#38b6ff`,B.lineWidth=2,B.beginPath(),B.arc(t,n,6,0,Math.PI*2),B.stroke()}if(o)for(let e of o)e.dead||_(e.x,e.z,e.isBoss?`#ff2e4c`:`#ff9f1c`,e.isBoss?5.2:3.6,!1);if(a){let e=(a.x-p)*.72,n=(a.z-m)*.72,r=Math.hypot(e,n),i=d-9;r>i&&(e=e/r*i,n=n/r*i),B.fillStyle=`#ffd166`,B.strokeStyle=`#090e18`,B.lineWidth=1.5,B.beginPath(),B.arc(e,n,5.2+Math.sin(t*6)*1,0,Math.PI*2),B.fill(),B.stroke()}B.restore(),B.save(),B.translate(d,f),B.fillStyle=`#00f0ff`,B.strokeStyle=`#060a12`,B.lineWidth=1.5,B.beginPath(),B.moveTo(0,-7),B.lineTo(5.5,6),B.lineTo(0,3),B.lineTo(-5.5,6),B.closePath(),B.fill(),B.stroke(),B.restore(),B.strokeStyle=i.getStars()>0?v?`rgba(255,46,76,0.9)`:`rgba(42,168,255,0.9)`:`rgba(0,240,255,0.5)`,B.lineWidth=2.5,B.beginPath(),B.arc(d,f,d-2,0,Math.PI*2),B.stroke()}(I,L,se,de,V,H,at,ot)},showNotification:function(e){S&&(ye=2.8,S.innerHTML=`<span class="ko" style="font-size:14.5px">${e}</span>`,S.classList.add(`show`))},flashHitmarker:function(e=`hit`){if(!O)return;let t=e===!0?`kill`:e===!1?`hit`:e;be=t===`kill`?.28:t===`crit`?.22:.14,xe=t===`kill`?1.45:t===`crit`?1.32:1.18,O.style.setProperty(`--hm-scale`,xe.toFixed(2)),O.classList.remove(`hidden`),O.classList.toggle(`kill`,t===`kill`),O.classList.toggle(`crit`,t===`crit`)},flashDamage:function(e=!1){f&&(Ce=!!e,Se=e?.24:.34,f.classList.toggle(`armor`,Ce),f.classList.remove(`hidden`),f.style.opacity=e?`0.78`:`0.92`)},showFixerComms:function(e,t=4.6){F&&I&&(I.textContent=e,F.classList.remove(`hidden`),we=t)},showStamp:function(e,t,n=`gold`,r=3.4){oe&&L&&se&&(L.textContent=e,se.textContent=t,oe.classList.toggle(`red`,n===`red`),oe.classList.remove(`hidden`),Te=r)},spawnWorldPopup:function(e,t,n,r,i=`hit`){if(!me.length)return;let a=me[ge];ge=(ge+1)%me.length,a.active=!0,a.x=e,a.y=t,a.z=n,a.text=r,a.kind=i,a.life=i===`bonus`?1.15:.85,a.maxLife=a.life,a.el.textContent=r,a.el.className=`world-popup ${i}`},setRadioLabel:function(e){x&&(x.textContent=e)}}}var x6={night:{sky:396056,fog:594212,fogDensity:.0042,hemiSky:5408972,hemiGround:1843764,hemiInt:.88,sunColor:9094399,sunInt:.68,sunPos:[45,72,35],exposure:1.08,bloomStrength:.24,emissiveBoost:1.22,rain:!0,shadowTint:[.91,.97,1.08],highlightTint:[1.05,1,.94]},dusk:{sky:2495012,fog:4004396,fogDensity:.004,hemiSky:0xff8c5c,hemiGround:1970980,hemiInt:.85,sunColor:0xff9a52,sunInt:1.35,sunPos:[80,32,-45],exposure:.9,bloomStrength:.2,emissiveBoost:.65,rain:!1,shadowTint:[.98,.91,1.06],highlightTint:[1.08,.98,.88]},dawn:{sky:1189432,fog:1782854,fogDensity:.0048,hemiSky:9496319,hemiGround:1909808,hemiInt:1.35,sunColor:0xbef2ff,sunInt:1.75,sunPos:[-65,55,40],exposure:1.08,bloomStrength:.32,emissiveBoost:.95,rain:!1,shadowTint:[.91,.99,1.06],highlightTint:[1.03,1.02,.98]}},S6={low:{dpr:1,bloom:!1,fxaa:!1,shadows:!1,shadowSize:512,rainCount:220,planarRefl:!1},high:{dpr:1.5,bloom:!0,fxaa:!0,shadows:!0,shadowSize:1024,rainCount:520,planarRefl:!0},ultra:{dpr:2,bloom:!0,fxaa:!0,shadows:!0,shadowSize:2048,rainCount:850,planarRefl:!0}},C6=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),w6=document.getElementById(`game-canvas`),T6=new uv({canvas:w6,antialias:!1,powerPreference:`high-performance`,stencil:!1});T6.toneMapping=0,T6.outputColorSpace=ft,T6.shadowMap.enabled=!0,T6.shadowMap.type=1,T6.setSize(window.innerWidth,window.innerHeight);var E6=Math.min(C6?4:8,T6.capabilities.getMaxAnisotropy()),eb=new xi;eb.background=new K(x6.night.sky),eb.fog=new t(x6.night.fog,x6.night.fogDensity);var tb=new sp(62,window.innerWidth/window.innerHeight,.35,720),nb=function(e){let t={uTime:{value:0},uTopColor:{value:new K(330264)},uMidColor:{value:new K(924214)},uHorizonColor:{value:new K(2758716)},uCityGlowA:{value:new K(51455)},uCityGlowB:{value:new K(0xff2a6d)},uSunDir:{value:new G(.45,.35,.6).normalize()},uSunColor:{value:new K(8967423)},uSunStrength:{value:.45},uCloudOpacity:{value:.72}},n=new od({uniforms:t,side:1,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldDir;
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uCityGlowA;
      uniform vec3 uCityGlowB;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunStrength;
      uniform float uCloudOpacity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p *= 2.06;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        // Smooth atmospheric gradient
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, h));
        col = mix(col, uTopColor, smoothstep(0.28, 0.92, h));

        // Megacity neon light-pollution bounce along horizon
        float azim = atan(dir.z, dir.x);
        float cityMask = pow(1.0 - h, 4.5);
        vec3 neonBounce = mix(uCityGlowA, uCityGlowB, 0.5 + 0.5 * sin(azim * 2.0 + 0.6));
        col += neonBounce * cityMask * 0.38;

        // Animated storm clouds under-lit by city glow
        if (dir.y > 0.01) {
          vec2 cuv = dir.xz / (dir.y + 0.24) * 1.45;
          float n = fbm(cuv + vec2(uTime * 0.016, uTime * 0.008));
          float clouds = smoothstep(0.36, 0.78, n) * smoothstep(0.01, 0.22, dir.y);
          vec3 cloudLit = mix(uMidColor * 1.35, neonBounce * 0.65 + uHorizonColor * 0.85, (1.0 - h) * 0.85);
          col = mix(col, cloudLit, clouds * uCloudOpacity);
        }

        // Mie sun / moon glow disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 22.0) * 0.35 * uSunStrength;
        col += uSunColor * pow(sunDot, 220.0) * 1.2 * uSunStrength;

        // Slight subtle darkening below horizon (for mirror reflections)
        if (dir.y < 0.0) col = mix(uHorizonColor, uTopColor * 0.5, clamp(-dir.y * 3.0, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `}),r=new J(new wu(520,24,16),n);return r.frustumCulled=!1,e.add(r),{mesh:r,setPreset(e){e===`dusk`?(t.uTopColor.value.setHex(1446446),t.uMidColor.value.setHex(5120317),t.uHorizonColor.value.setHex(0xff7844),t.uCityGlowA.value.setHex(0xff9c44),t.uCityGlowB.value.setHex(0xff3870),t.uSunDir.value.set(.82,.2,-.45).normalize(),t.uSunColor.value.setHex(0xffbb66),t.uSunStrength.value=1.25,t.uCloudOpacity.value=.62):e===`dawn`?(t.uTopColor.value.setHex(795192),t.uMidColor.value.setHex(2643571),t.uHorizonColor.value.setHex(8178400),t.uCityGlowA.value.setHex(4904191),t.uCityGlowB.value.setHex(0x9ec6ff),t.uSunDir.value.set(-.7,.34,.5).normalize(),t.uSunColor.value.setHex(0xd6f6ff),t.uSunStrength.value=.9,t.uCloudOpacity.value=.55):(t.uTopColor.value.setHex(330264),t.uMidColor.value.setHex(924987),t.uHorizonColor.value.setHex(2627643),t.uCityGlowA.value.setHex(55807),t.uCityGlowB.value.setHex(0xff2e6b),t.uSunDir.value.set(.38,.58,.45).normalize(),t.uSunColor.value.setHex(9101567),t.uSunStrength.value=.36,t.uCloudOpacity.value=.78)},update(e,n){t.uTime.value=e,r.position.copy(n)}}}(eb),rb=new Sf(4554946,1972264,1.05);eb.add(rb);var ib=new mp(9099519,1.45);ib.position.set(45,72,35),ib.castShadow=!0,ib.shadow.mapSize.set(1024,1024),ib.shadow.camera.near=10,ib.shadow.camera.far=180,ib.shadow.camera.left=-48,ib.shadow.camera.right=48,ib.shadow.camera.top=48,ib.shadow.camera.bottom=-48,ib.shadow.bias=-6e-4,eb.add(ib),eb.add(ib.target);var ab=new lp(0xdff8ff,0,52,Math.PI*.24,.65,1.2);eb.add(ab),eb.add(ab.target);var ob=function(e,t,n=.02){let r=new sp,i=new or(Math.max(128,Math.floor(window.innerWidth*.35)),Math.max(128,Math.floor(window.innerHeight*.35)),{minFilter:s,magFilter:s,format:T,depthBuffer:!0,stencilBuffer:!1,samples:0}),a=!0,o=!0,c=!1,l=[],u=new lr,d=new G,f=new G,p={uReflTex:{value:i.texture},uReflMatrix:{value:u},uReflStrength:{value:.56},uReflTime:{value:0},uRainRipples:{value:1}};return{uniforms:p,registerRoadMesh:function(e){e&&!l.includes(e)&&l.push(e)},unregisterRoadMesh:function(e){let t=l.indexOf(e);t>=0&&l.splice(t,1)},registerReflectionHidden:function(e){e&&!l.includes(e)&&l.push(e)},applyWetReflectionShader:function(e){e.onBeforeCompile=e=>{e.uniforms.uReflTex=p.uReflTex,e.uniforms.uReflMatrix=p.uReflMatrix,e.uniforms.uReflStrength=p.uReflStrength,e.uniforms.uReflTime=p.uReflTime,e.uniforms.uRainRipples=p.uRainRipples,e.vertexShader=e.vertexShader.replace(`#include <common>`,`
          #include <common>
          uniform mat4 uReflMatrix;
          varying vec4 vReflClip;
          varying vec3 vWetWorldPos;
          `).replace(`#include <worldpos_vertex>`,`
          #include <worldpos_vertex>
          vec4 wetWp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wetWp = instanceMatrix * wetWp;
          #endif
          wetWp = modelMatrix * wetWp;
          vWetWorldPos = wetWp.xyz;
          vReflClip = uReflMatrix * wetWp;
          `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
          #include <common>
          uniform sampler2D uReflTex;
          uniform float uReflStrength;
          uniform float uReflTime;
          uniform float uRainRipples;
          varying vec4 vReflClip;
          varying vec3 vWetWorldPos;

          vec3 wetRippleLayer(vec2 wp, float t, float scale, float speed) {
            vec2 p = wp * scale;
            vec2 id = floor(p);
            vec2 gv = fract(p) - 0.5;
            float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
            float phase = fract(t * speed + rnd);
            float dist = length(gv);
            float wavePos = phase * 0.38;
            float env = exp(-abs(dist - wavePos) * 26.0) * exp(-dist * 5.2) * (1.0 - phase);
            float ring = sin((dist - wavePos) * 42.0) * env;
            float mask = smoothstep(0.42, 0.06, dist);
            vec2 dir = normalize(gv + 0.0001) * ring * mask;
            float spark = max(0.0, ring) * mask * (1.0 - phase);
            return vec3(dir, spark);
          }

          vec3 wetRippleOffset(vec2 wp, float t) {
            vec3 r1 = wetRippleLayer(wp, t, 0.92, 1.18);
            vec3 r2 = wetRippleLayer(wp + vec2(3.7, 9.1), t, 0.55, 0.72);
            return vec3((r1.xy * 0.0026 + r2.xy * 0.0032), (r1.z * 0.55 + r2.z * 0.45));
          }
          `).replace(`#include <opaque_fragment>`,`
          if (uReflStrength > 0.01 && vReflClip.w > 0.01) {
            vec2 ruv = (vReflClip.xy / vReflClip.w) * 0.5 + 0.5;
            float distFade = 1.0 - smoothstep(34.0, 125.0, length(cameraPosition - vWetWorldPos));
            vec3 rip = (uRainRipples > 0.5 && distFade > 0.04) ? wetRippleOffset(vWetWorldPos.xz, uReflTime) * distFade : vec3(0.0);
            vec2 sampleUv = clamp(ruv + rip.xy, 0.004, 0.996);

            // Soft-clamp reflection radiance so bright halos/lights never blow out the road
            vec3 rawRefl = texture2D(uReflTex, sampleUv).rgb;
            vec3 reflCol = rawRefl / (vec3(1.0) + rawRefl * 0.58);

            // Sharper puddle contrast: dark dry tire lanes vs crisp neon-mirroring puddles
            float puddle = smoothstep(0.56, 0.16, roughnessFactor);
            vec3 viewDirW = normalize(cameraPosition - vWetWorldPos);
            float fresnel = pow(1.0 - clamp(viewDirW.y, 0.0, 1.0), 2.8);
            float reflAmt = uReflStrength * (0.06 + puddle * 0.68) * (0.18 + fresnel * 0.82);
            vec3 dryDarkened = outgoingLight * mix(0.88, 0.62, puddle);
            vec3 rippleGlint = vec3(0.62, 0.84, 1.0) * rip.z * puddle * 0.065;
            outgoingLight = mix(dryDarkened, dryDarkened * 0.68 + reflCol * 0.72, clamp(reflAmt, 0.0, 0.64)) + rippleGlint;
          }
          #include <opaque_fragment>
          `)},e.customProgramCacheKey=()=>`wet-road-planar-v5`,e.needsUpdate=!0},render:function(s,m){if(p.uReflTime.value=m,p.uRainRipples.value=+!!o,!a||!c){p.uReflStrength.value=0;return}p.uReflStrength.value=o?.54:.32,r.fov=s.fov,r.aspect=s.aspect,r.near=s.near,r.far=s.far,r.position.set(s.position.x,2*n-s.position.y,s.position.z),s.getWorldDirection(d),d.y=-d.y,f.copy(r.position).add(d),r.up.set(0,1,0),r.lookAt(f),r.updateMatrixWorld(),r.updateProjectionMatrix(),u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let h=e.getRenderTarget(),g=e.shadowMap.autoUpdate,_=l.map(e=>e.visible);e.shadowMap.autoUpdate=!1;for(let e of l)e.visible=!1;e.setRenderTarget(i),e.clear(),e.render(t,r);for(let e=0;e<l.length;e++)l[e].visible=_[e];e.shadowMap.autoUpdate=g,e.setRenderTarget(h)},resize:function(e,t){let n=Math.max(128,Math.floor(e*.35)),r=Math.max(128,Math.floor(t*.35));i.setSize(n,r)},markReady(){c=!0},setEnabled(e){a=!!e},isEnabled:()=>a,setRainActive(e){o=!!e},dispose(){i.dispose()}}}(T6,eb,.02),sb=null,cb=null,lb=null,ub=null;try{(sb=new yv(T6)).addPass(new bv(eb,tb)),cb=new Sv(new W(Math.floor(window.innerWidth*.5),Math.floor(window.innerHeight*.5)),.22,.24,1.48),sb.addPass(cb),lb=new gv(f4),sb.addPass(lb),ub=new gv(Cv),sb.addPass(ub)}catch{sb=null,T6.toneMapping=4,T6.outputColorSpace=dt}var db=document.getElementById(`load-bar-wrap`),fb=document.getElementById(`load-label`),pb=document.getElementById(`load-fill`),mb=document.getElementById(`btn-start`);function hb(e,t){pb&&(pb.style.width=`${e}%`),fb&&(fb.textContent=`${t} ${e}%`)}var gb=null,_b=null,vb=null,yb=null,X=null,Z=null,bb=null,xb=null,Sb=null,Q=null,$=null,Cb=[],wb=[],Tb=null,Eb=`high`,e8=`night`,t8=`loading`,n8=!1,r8=0,i8=0,a8=.22,o8=0,s8=0,c8=!0,l8=1,u8=0,d8=!0,f8=60,p8=0,m8=0,h8=0,g8=0,_8=!1,v8=!1,y8=0,b8=0,x8=0,S8=0,C8=0,w8=1,T8=0,E8=0,ex=0,tx=0,nx=0,rx=null,ix=null,ax=null;function ox(e){return!!(e&&e.spec?.isPolice&&e.driverType!==`mission`&&!e.isMissionProtected)}var sx=new G,cx=new G,lx=new G,ux=new G,dx=null;function fx(){let e=S6[Eb]||S6.high,t=Math.min(window.devicePixelRatio||1,e.dpr),n=Math.max(.65,t*l8);T6.setPixelRatio(n),T6.setSize(window.innerWidth,window.innerHeight),sb&&sb.setSize(window.innerWidth,window.innerHeight),cb&&cb.setSize(Math.floor(window.innerWidth*.5),Math.floor(window.innerHeight*.5)),ub&&ub.uniforms.resolution.value.set(1/(window.innerWidth*n),1/(window.innerHeight*n)),ob.resize(window.innerWidth*n,window.innerHeight*n)}function px(e){Eb=e,l8=1;let t=S6[e]||S6.high;fx(),cb&&(cb.enabled=t.bloom),ub&&(ub.enabled=t.fxaa),sb&&t.bloom&&lb?(T6.toneMapping=0,T6.outputColorSpace=ft):(T6.toneMapping=4,T6.outputColorSpace=dt,T6.toneMappingExposure=x6[e8].exposure),T6.shadowMap.enabled=t.shadows,ib.castShadow=t.shadows,t.shadows&&ib.shadow.mapSize.x!==t.shadowSize&&(ib.shadow.mapSize.set(t.shadowSize,t.shadowSize),ib.shadow.map?.dispose(),ib.shadow.map=null),ob.setEnabled(t.planarRefl&&d8),X&&X.setRainConfig(x6[e8].rain,t.rainCount),document.querySelectorAll(`[data-q]`).forEach(t=>t.classList.toggle(`active`,t.dataset.q===e)),document.querySelectorAll(`[data-set-q]`).forEach(t=>t.classList.toggle(`active`,t.dataset.setQ===e))}function mx(e){e8=e;let t=x6[e]||x6.night;if(eb.background.setHex(t.sky),eb.fog.color.setHex(t.fog),eb.fog.density=t.fogDensity,rb.color.setHex(t.hemiSky),rb.groundColor.setHex(t.hemiGround),rb.intensity=t.hemiInt,ib.color.setHex(t.sunColor),ib.intensity=t.sunInt,ib.position.set(...t.sunPos),nb.setPreset(e),ob.setRainActive(t.rain),cb&&(cb.strength=t.bloomStrength),lb?(lb.uniforms.uExposure.value=t.exposure,lb.uniforms.uRain.value=+!!t.rain,lb.uniforms.uShadowTint.value=t.shadowTint,lb.uniforms.uHighlightTint.value=t.highlightTint):T6.toneMappingExposure=t.exposure,vb)for(let e of vb.emissiveMaterials)e.emissiveIntensity=t.emissiveBoost;X&&X.setRainConfig(t.rain,S6[Eb].rainCount),document.querySelectorAll(`[data-weather]`).forEach(t=>t.classList.toggle(`active`,t.dataset.weather===e))}function hx(){let e=document.getElementById(`mission-list`),t=document.getElementById(`btn-unlock-all`);if(t&&Sb){let e=Sb.isFreeUnlockAll();t.textContent=e?`자유 해금 ON`:`순차 해금`,t.classList.toggle(`active`,e)}if(!e||!xb)return;let n=xb.getNextRecommendedMission();e.innerHTML=``;for(let t of l6){let r=Sb?.isMissionCompleted?.(t.id),i=!Sb?.isMissionUnlocked||Sb.isMissionUnlocked(t.id,l6),a=n&&n.id===t.id,o=document.createElement(`button`);o.className=`mission-item${r?` done`:``}${i?``:` locked`}${a&&i?` next-up`:``}`,o.dataset.mission=t.id,o.disabled=!i,o.innerHTML=`
      <div class="mi-head">
        <strong><span class="mi-ch">${i?t.ch:`🔒 `+t.ch}</span>${t.title}${r?` ✓`:a?` · 추천`:``}</strong>
        <span class="mi-pay">+¥${t.reward.toLocaleString()}</span>
      </div>
      <p>${t.desc}</p>
      <div class="mi-meta">${t.act} · ${t.district} · +${t.xp} XP</div>
      <div class="mi-bonus">${t.bonusRewardText||``}</div>
    `,o.addEventListener(`click`,()=>{i?(Z.unlock(),xb.startMission(t.id,Cb,Q,Z),document.getElementById(`mission-modal`)?.classList.add(`hidden`)):Q.showNotification(`이전 챕터를 먼저 완료하거나 상단 자유 해금을 켜세요`)}),e.appendChild(o)}}function gx(e=4.2){if(!$)return null;let t=null,n=e;for(let e=0;e<wb.length;e++){let r=wb[e];if(!r||r.dead||r.knockedTimer>0)continue;let i=Math.hypot(r.x-$.x,r.z-$.z);i<n&&(n=i,t=r)}return t}function _x(e=5.6){let t=null,n=e;for(let e of Cb){if(e.destroyed)continue;let r=Math.hypot(e.x-$.x,e.z-$.z);r<n&&(n=r,t=e)}return t}function vx(){return!vb?.armoryPos||!$||$.vehicle?!1:Math.hypot($.x-vb.armoryPos.x,$.z-vb.armoryPos.z)<vb.armoryRadius}function yx(){let e=document.getElementById(`armory-cash-val`);if(e&&$&&(e.textContent=`¥${$.cash.toLocaleString()}`),!Sb)return;let t=Sb.getUpgrades(),n=(e,t,n)=>{let r=Sb.getUpgradePrice(e),i=document.getElementById(`lbl-${e}`),a=document.getElementById(`price-${e}`);i&&(i.textContent=r===null?`${t} (MAX Lv.${n})`:`${t} (Lv.${n} → ${n+1})`),a&&(a.textContent=r===null?`MAX`:`¥${r.toLocaleString()}`)};n(`kevlar`,`피하 장갑 강화`,t.kevlarLv),n(`firepower`,`화력·장전 오버클럭`,t.firepowerLv),n(`overdrive`,`산데비스탄 코어`,t.overdriveLv)}function bx(){if(t8!==`playing`)return;if(!$.vehicle&&vx()){yx(),document.getElementById(`armory-modal`)?.classList.remove(`hidden`);return}if(!$.vehicle){let e=xb.getNearbyMissionTrigger($.x,$.z);if(e){xb.startMission(e.id,Cb,Q,Z);return}}if($.vehicle){let e=$.vehicle;$.x=e.x-Math.cos(e.heading)*(e.spec.width*.98),$.z=e.z+Math.sin(e.heading)*(e.spec.width*.98),$.y=e.y,$.heading=e.heading,$.charHandle&&$.charHandle.body.setTranslation({x:$.x,y:$.y+.9,z:$.z},!0),$.vehicle=null,$.invulnTimer=Math.max($.invulnTimer,.85),w8=.08,e.driverType=`none`,e.isOccupied=!1,$.setVisible(!0),Tb.setModeUI(!1);return}let e=_x(5.8);if(e){if(e.driverType===`civilian`||e.driverType===`police`){let t=e.driverType===`police`||ox(e),n=!t&&Math.random()<.35;wb.push(C3(eb,gb,e.x+Math.cos(e.heading)*2.4,e.z-Math.sin(e.heading)*2.4,Math.cos(e.heading),-Math.sin(e.heading),n)),bb.addHeat(t?140:xb.isActive()?22:46),$.cash+=t?0:120,Q.showNotification(t?`공안 차량 탈취! 수배 +2★`:n?`차량 탈취! 격분한 운전자가 반격합니다!`:`차량 탈취! 수배 +1★`)}$.vehicle=e,$.isAds=!1,w8=.08,e.driverType=`player`,e.isOccupied=!0,$.setVisible(!1),i8=e.heading+Math.PI,Tb.setModeUI(!0)}}function xx(e=64,t=0){sx.copy(tb.position),tb.getWorldDirection(cx),t>0&&(cx.x+=(Math.random()-.5)*t,cx.y+=(Math.random()-.5)*t,cx.z+=(Math.random()-.5)*t,cx.normalize());let n=e,r=null,i=(e,t,i,a,o,s,c,l=!1)=>{let u=e-sx.x,d=t-sx.y,f=i-sx.z,p=u*cx.x+d*cx.y+f*cx.z;p<1.2||p>n||u*u+d*d+f*f-p*p<=a*a&&(n=p,r={kind:o,idx:s,obj:c,isHeadshot:l,x:sx.x+cx.x*p,y:sx.y+cx.y*p,z:sx.z+cx.z*p})},a=C6?1.35:1,o=bb.getFootCops();for(let e=0;e<o.length;e++)o[e].dead||(i(o[e].x,1.62,o[e].z,.34*a,`cop`,e,o[e],!0),i(o[e].x,1.15,o[e].z,1.08*a,`cop`,e,o[e],!1));let s=xb.getRogues();for(let e=0;e<s.length;e++){if(s[e].dead)continue;let t=s[e].isBoss?1.88:1.62;i(s[e].x,t,s[e].z,(s[e].isBoss?.42:.34)*a,`rogue`,e,s[e],!0),i(s[e].x,1.22,s[e].z,(s[e].isBoss?1.25:1.08)*a,`rogue`,e,s[e],!1)}let c=bb.getDrones();for(let e=0;e<c.length;e++)i(c[e].x,c[e].y,c[e].z,2.35*a,`drone`,e,c[e],!1);for(let e=0;e<wb.length;e++)wb[e].knockedTimer>0||(i(wb[e].x,1.62,wb[e].z,.32*a,`ped`,e,wb[e],!0),i(wb[e].x,1.12,wb[e].z,.88,`ped`,e,wb[e],!1));for(let e=0;e<Cb.length;e++){let t=Cb[e];t.destroyed||t===$.vehicle||i(t.x,t.y+.9,t.z,Math.max(1.5,t.radius*1.1),`vehicle`,e,t)}for(let e=0;e<vb.destructibles.length;e++){let t=vb.destructibles[e];t.knocked||i(t.x,.75,t.z,.9,`prop`,e,t)}for(let e=0;e<vb.colliders.length;e++){let t=vb.colliders[e],i=(t.minX-sx.x)/(cx.x||1e-6),a=(t.maxX-sx.x)/(cx.x||1e-6),o=Math.min(i,a),s=Math.max(i,a),c=(t.minZ-sx.z)/(cx.z||1e-6),l=(t.maxZ-sx.z)/(cx.z||1e-6),u=Math.min(c,l),d=Math.max(c,l),f=Math.max(o,u);if(Math.min(s,d)>=f&&f>1&&f<n){let i=sx.y+cx.y*f;if(i>=0&&i<=(t.maxY||40)){n=f;let a=sx.x+cx.x*f,s=sx.z+cx.z*f,c=o>=u?cx.x>0?-1:1:0,l=u>o?cx.z>0?-1:1:0;r={kind:`building`,idx:e,obj:t,x:a,y:i,z:s,nx:c,ny:0,nz:l}}}}if(cx.y<-.01){let e=(.05-sx.y)/cx.y;e>1&&e<n&&(n=e,r={kind:`ground`,idx:-1,obj:null,x:sx.x+cx.x*e,y:.05,z:sx.z+cx.z*e,nx:0,ny:1,nz:0})}let l=r?r.x:sx.x+cx.x*n,u=r?r.y:Math.max(.2,sx.y+cx.y*n),d=r?r.z:sx.z+cx.z*n;return{hit:r,endX:l,endY:u,endZ:d}}function Sx(e=4.4){let t=-Math.sin(i8),n=-Math.cos(i8),r=null,i=1/0,a=(a,o,s=0)=>{let c=a-$.x,l=o-$.z,u=Math.hypot(c,l);if(u<.05||u>e)return;let d=(c*t+l*n)/u;if(d<-.25)return;let f=u+s-d*1.1;f<i&&(i=f,r={x:a,z:o,d:u,dx:c/u,dz:l/u})};for(let e of xb.getRogues())e.dead||a(e.x,e.z,0);for(let e of bb.getFootCops())e.dead||a(e.x,e.z,.25);for(let e of wb)e.knockedTimer<=0&&e.state===`fight`&&a(e.x,e.z,.35);if(!r){for(let e of wb)e.knockedTimer<=0&&a(e.x,e.z,1);for(let e of vb.destructibles)e.knocked||a(e.x,e.z,1.4)}return r}function Cx(){if(t8!==`playing`||$.vehicle)return;let e=$.triggerMelee();if(!e)return;let t=e.step===2,n=Sx(4.4);if(n&&($.heading=Math.atan2(n.dx,n.dz),n.d>1.2)){let e=Math.max(0,n.d-1.15),t=Math.min(18.5,e/.14);$.lungeVx=n.dx*t,$.lungeVz=n.dz*t,$.lungeTimer=.14}let r=Math.sin($.heading),i=Math.cos($.heading),a=$.x+r*(t?1.65:1.45),o=$.z+i*(t?1.65:1.45),s=t?2.95:2.55,c=Math.round((t?52:30)*($.damageMult||1)),l={isHeavy:t},u=!1,d=!1;X.spawnMeleeSlash($.x+r*.85,$.y+1.12,$.z+i*.85,$.heading,e.step);let f=(e,t)=>{let n=e-$.x,a=t-$.z,o=Math.hypot(n,a);return o>s?!1:o<.85||(n*r+a*i)/o>-.05},p=bb.getFootCops();for(let e=0;e<p.length;e++){let n=p[e];if(!n.dead&&f(n.x,n.z)&&(u=!0,Q.spawnWorldPopup(n.x,2.05,n.z,t?`KO! -${c}`:`-${c}`,t?`crit`:`hit`),bb.hitFootCop(e,c,r,i,X,l))){d=!0,bb.addHeat(45);let e=Sb.award(`격투 제압`,180,45,{player:$,hud:Q,audio:Z});Sb.addOverdrive(14),Q.spawnWorldPopup(n.x,2.45,n.z,`+¥${e.cashGain}`,`kill`)}}let m=xb.getRogues();for(let e=0;e<m.length;e++){let n=m[e];if(!n.dead&&f(n.x,n.z)&&(u=!0,Q.spawnWorldPopup(n.x,2.05,n.z,t?`KO! -${c}`:`-${c}`,t?`crit`:`hit`),xb.hitRogue(e,c,r,i,X,$,Q,Z,Cb,l).killed)){d=!0;let e=Sb.award(`격투 처치`,n.isBoss?500:120,n.isBoss?180:40,{player:$,hud:Q,audio:Z});Sb.addOverdrive(n.isBoss?30:14),Q.spawnWorldPopup(n.x,2.5,n.z,`KO +¥${e.cashGain}`,`kill`)}}for(let e=0;e<wb.length;e++){let t=wb[e];t.knockedTimer<=0&&f(t.x,t.z)&&(u=!0,E3(t,c,r,i,X,l)?(d=!0,bb.addHeat(34)):bb.addHeat(16))}for(let e of vb.destructibles)!e.knocked&&f(e.x,e.z)&&(u=!0,e.knocked=!0,e.vx=r*10,e.vy=5,e.vz=i*10,e.rotVel=10,e.respawnTimer=18);Z.playMelee(u,t),u&&(X.spawnMeleeImpact(a,$.y+1.15,o,e.step),X.addShake(t?.34:.16),b8=Math.min(3.5,b8+(t?2.6:.9)),S8+=(e.step===1?-1:1)*(t?.028:.014),(t||d)&&(C8=Math.max(C8,t?.85:.6)),Q.flashHitmarker(d?`kill`:t?`crit`:`hit`),Z.playHitmarker(d,t),y8=d||t?.052:.026)}function wx(){if(t8!==`playing`||$.vehicle)return;let e=$.getWeaponSpec();if(!e.isGun){Cx();return}if($.shootCooldown>0||$.reloadTimer>0)return;let t=$.ammoInMag[e.id]||0;if(t<=0){$.startReload()?(Z.playReload(),Q.showNotification(`자동 재장전 중...`)):Q.showNotification(`탄약 부족! 구룡 무기 상점(賽博軍火)에서 보급하세요`);return}$.ammoInMag[e.id]=t-1,$.shootCooldown=e.fireRate,$.aimHoldTimer=1.65,$.recoil=Math.min(1,$.recoil+e.recoilKick),x8=Math.min(.14,x8+e.recoilKick*.026),b8=Math.min(3.5,b8+(e.id===`shotgun`||e.id===`railgun`?2.4:e.id===`pistol`?.8:.42)),$.heading=Math.atan2(-Math.sin(i8),-Math.cos(i8)),$.getMuzzleWorldPos(ux);let n=Math.cos(i8),r=-Math.sin(i8);Z.playGunshot(e.id),X.spawnMuzzleFlash(ux.x,ux.y,ux.z,e.muzzleColor,e.id===`shotgun`||e.id===`railgun`?1.38:.94,n,r),X.addShake(e.recoilKick*.2),T3(wb,$.x,$.z,30,xb.isActive()||!!xb.getStreetEventObjective());let i=!1,a=!1,o=!1,s=0,c=0,l=Math.sin($.heading),u=Math.cos($.heading),d=e.damage*($.damageMult||1),f=e.id===`shotgun`||e.id===`railgun`,p=e.id===`railgun`?2.5:1;for(let t=0;t<e.pellets;t++){let t=xx(e.range,e.spread*($.isAds?.52:1));X.spawnTracer(ux.x,ux.y,ux.z,t.endX,t.endY,t.endZ,e.tracerColor,p);let n=t.hit;if(!n)continue;let r=!!n.isHeadshot,m=Math.round(d*(r?2.2:1)),h={isCrit:r,isHeavy:f,dirX:l,dirZ:u};if(n.kind===`cop`){if(i=!0,r&&(o=!0),Q.spawnWorldPopup(n.x,n.y+.35,n.z,r?`CRIT -${m}`:`-${m}`,r?`crit`:`hit`),bb.hitFootCop(n.idx,m,l,u,X,h)){a=!0,s=Math.max(s,34);let e=Sb.award(r?`헤드샷!`:`공안 제압`,r?220:140,r?60:38,{player:$,hud:Q,audio:Z});Sb.addOverdrive(r?20:12),Q.spawnWorldPopup(n.x,n.y+.72,n.z,`+¥${e.cashGain}`,`kill`)}else c=Math.max(c,10)}else if(n.kind===`rogue`){i=!0,r&&(o=!0),Q.spawnWorldPopup(n.x,n.y+.35,n.z,r?`CRIT -${m}`:`-${m}`,r?`crit`:`hit`);let e=xb.hitRogue(n.idx,m,l,u,X,$,Q,Z,Cb,h);if(e.killed){a=!0;let t=!!e.rogue?.isBoss,i=Sb.award(t?`보스 처치!`:r?`헤드샷!`:`갱단 제압`,t?600:r?180:110,t?180:r?52:34,{player:$,hud:Q,audio:Z});Sb.addOverdrive(t?36:r?18:11),Q.spawnWorldPopup(n.x,n.y+.78,n.z,`${t?`BOSS `:``}+¥${i.cashGain}`,`kill`)}}else if(n.kind===`drone`){if(i=!0,Q.spawnWorldPopup(n.x,n.y+.4,n.z,`-${m}`,`hit`),bb.hitDrone(n.idx,m,X)){a=!0,Z.playExplosion(),s=Math.max(s,42);let e=Sb.award(`드론 격추`,500,90,{player:$,hud:Q,audio:Z});Sb.addOverdrive(18),Q.spawnWorldPopup(n.x,n.y+.9,n.z,`+¥${e.cashGain}`,`kill`)}}else if(n.kind===`ped`)i=!0,r&&(o=!0),E3(n.obj,m,l,u,X,h)?(a=!0,s=Math.max(s,xb.isActive()?18:34)):c=Math.max(c,10);else if(n.kind===`vehicle`){i=!0;let t=Math.round(m*(e.id===`railgun`?1.35:.9));n.obj.hp-=t,X.spawnHitImpact(n.x,n.y,n.z,!1,h),Q.spawnWorldPopup(n.x,n.y+.5,n.z,`-${t}`,`hit`),n.obj.driverType!==`mission`&&!n.obj.isMissionProtected&&(ox(n.obj)?c=Math.max(c,18):n.obj.driverType===`civilian`&&(c=Math.max(c,6)))}else if(n.kind===`prop`){i=!0;let e=n.obj;e.hp-=m,X.spawnSparks(n.x,n.y,n.z,8,-l,-u),e.hp<=0&&(e.knocked=!0,e.respawnTimer=18,e.explosive?(e.mesh.visible=!1,X.spawnExplosion(e.x,.8,e.z),Z.playExplosion(),xb.isActive()||(c=Math.max(c,14)),Tx(e.x,e.z,8,95),a=!0):(e.vx=l*12,e.vy=5,e.vz=u*12,e.rotVel=12))}else(n.kind===`building`||n.kind===`ground`)&&(X.spawnHitImpact(n.x,n.y,n.z,!1,{dirX:l,dirZ:u}),X.spawnBulletMark?.(n.x,n.y,n.z,n.nx??0,n.ny??1,n.nz??0))}s>0?bb.addHeat(s):c>0&&tx<=0&&(bb.addHeat(c),tx=.55),i&&(Q.flashHitmarker(a?`kill`:o?`crit`:`hit`),o?(Z.playHeadshot(),C8=Math.max(C8,.72)):Z.playHitmarker(a,o),a?(y8=.042,C8=Math.max(C8,.65)):(o||f)&&(y8=.024)),$.ammoInMag[e.id]===0&&($.ammoReserve[e.id]||0)>0&&($.startReload(),Z.playReload())}function Tx(e,t,n,r){b8=Math.min(3.5,b8+2.8),C8=Math.max(C8,1);let i=bb.getFootCops();for(let a=0;a<i.length;a++){let o=i[a];!o.dead&&Math.hypot(o.x-e,o.z-t)<n&&bb.hitFootCop(a,r,o.x-e,o.z-t,X,{isHeavy:!0})&&(Sb.award(`폭발 제압`,180,48,{player:$,hud:Q,audio:Z}),Sb.addOverdrive(14))}let a=xb.getRogues();for(let i=0;i<a.length;i++){let o=a[i];!o.dead&&Math.hypot(o.x-e,o.z-t)<n&&xb.hitRogue(i,r,o.x-e,o.z-t,X,$,Q,Z,Cb,{isHeavy:!0}).killed&&(Sb.award(`폭발 처치`,o.isBoss?600:150,o.isBoss?180:45,{player:$,hud:Q,audio:Z}),Sb.addOverdrive(18))}let o=bb.getDrones();for(let i=0;i<o.length;i++){let a=o[i];Math.hypot(a.x-e,a.z-t)<n+2.5&&bb.hitDrone(i,r,X)&&Sb.award(`드론 격추`,500,90,{player:$,hud:Q,audio:Z})}for(let i of Cb)!i.destroyed&&Math.hypot(i.x-e,i.z-t)<n+1.2&&(i.hp-=r*1.15)}function Ex(){if(t8!==`playing`)return;if(($.grenades||0)<=0){Q.showNotification(`EMP 수류탄이 없습니다! 무기 상점(賽博軍火)에서 구매하세요`);return}$.grenades--,Sb.save($);let e=$.vehicle?$.vehicle.x:$.x,t=$.vehicle?$.vehicle.y+1.6:$.y+1.5,n=$.vehicle?$.vehicle.z:$.z,r=-Math.sin(i8),i=-Math.cos(i8);$.vehicle&&(r=Math.sin($.vehicle.heading),i=Math.cos($.vehicle.heading)),X.throwGrenade(e+r*.8,t,n+i*.8,r*19.5,7.8,i*19.5),Z.playMelee(!1),Q.showNotification(`EMP 파쇄 수류탄 투척! (남은 수량 ${$.grenades})`)}function e5(){if(t8!==`playing`||!$.vehicle||$.shootCooldown>0)return;$.shootCooldown=.14;let e=$.vehicle,t=e.x,n=e.y+1.15,r=e.z,i=null,a=50,o=`none`,s=-1,c=xb.getRogues();for(let e=0;e<c.length;e++){let n=c[e];if(n.dead)continue;let l=Math.hypot(n.x-t,n.z-r);l<a&&(a=l,i={x:n.x,y:1.25,z:n.z},o=`rogue`,s=e)}let l=xb.getHostileVehicles();for(let n=0;n<l.length;n++){let c=l[n];if(!c||c.destroyed||c===e)continue;let u=Math.hypot(c.x-t,c.z-r);u<a&&(a=u,i={x:c.x,y:1.1,z:c.z},o=`hveh`,s=n)}for(let e=0;e<bb.getDrones().length;e++){let n=bb.getDrones()[e],c=Math.hypot(n.x-t,n.z-r);c<a&&(a=c,i=n,o=`drone`,s=e)}for(let e=0;e<bb.getFootCops().length;e++){let n=bb.getFootCops()[e];if(n.dead)continue;let c=Math.hypot(n.x-t,n.z-r);c<a&&(a=c,i={x:n.x,y:1.2,z:n.z},o=`cop`,s=e)}for(let n=0;n<Cb.length;n++){let c=Cb[n];if(c===e||c.destroyed||!c.spec.isPolice)continue;let l=Math.hypot(c.x-t,c.z-r);l<a&&(a=l,i={x:c.x,y:1,z:c.z},o=`vehicle`,s=n)}Z.playGunshot(`smg`),X.spawnMuzzleFlash(t,n,r,0xffc857,.8);let u=Math.round(24*($.damageMult||1));i?(X.spawnTracer(t,n,r,i.x,i.y,i.z,0xffd166),Q.flashHitmarker(!1),Z.playHitmarker(!1),o===`rogue`?xb.hitRogue(s,u,i.x-t,i.z-r,X,$,Q,Z,Cb).killed&&Sb.award(`드라이브바이`,150,42,{player:$,hud:Q,audio:Z}):o===`hveh`?(l[s].hp-=u*1.1,X.spawnSparks(i.x,i.y,i.z,6)):o===`drone`?(bb.hitDrone(s,u,X)&&(Z.playExplosion(),Sb.award(`드론 격추`,500,90,{player:$,hud:Q,audio:Z})),tx<=0&&(bb.addHeat(10),tx=.55)):o===`cop`?(bb.hitFootCop(s,u,i.x-t,i.z-r,X),tx<=0&&(bb.addHeat(10),tx=.55)):o===`vehicle`&&(Cb[s].hp-=u*.9,X.spawnSparks(i.x,i.y,i.z,6),ox(Cb[s])&&tx<=0&&(bb.addHeat(10),tx=.55))):X.spawnTracer(t,n,r,t+Math.sin(e.heading)*32,n,r+Math.cos(e.heading)*32,0xffd166)}function t5(e){if(t8!==`playing`)return;t8=e,xb?.isActive?.()&&xb.failMission(e===`busted`?`체포됨`:`사망`,Cb,Q,Z);let t=document.getElementById(`end-overlay`),n=document.getElementById(`end-title`),r=document.getElementById(`end-sub`);n.textContent=e===`busted`?`BUSTED`:`WASTED`,n.classList.toggle(`busted`,e===`busted`),r.textContent=e===`busted`?`공안 체포 · 벌금 ¥500`:`사망 · 긴급 복원`,t.classList.remove(`hidden`),e===`busted`&&($.cash=Math.max(0,$.cash-500),Sb?.save?.($))}function n5(){bb.clearWanted(Cb),$.vehicle&&($.vehicle.driverType=`none`,$.vehicle.isOccupied=!1,$.vehicle=null),$.reset(-4.5,22),Tb.setModeUI(!1);let e=T4(`hypercar`,3.2,16,Math.PI,gb,yb,_b,0xc8102e);eb.add(e.mesh),Cb.push(e),document.getElementById(`end-overlay`).classList.add(`hidden`),t8=`playing`,Q.showNotification(`네온 광장으로 복귀했습니다`)}document.addEventListener(`visibilitychange`,()=>{n8=document.hidden,document.hidden&&Z&&Z.setMuted(!0)}),w6.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),n8=!0}),w6.addEventListener(`webglcontextrestored`,()=>{n8=!1,fx()}),window.__GAME_STATS__=()=>({drawCalls:h8||T6.info.render.calls,triangles:g8||T6.info.render.triangles,geometries:T6.info.memory.geometries,textures:T6.info.memory.textures,renderScale:Number(l8.toFixed(2)),planarReflection:ob.isEnabled(),rapierPhysics:!!_b,realAssetsLoaded:!!gb,hasConceptCar:!!gb?.conceptGltf,weapon:$?.currentWeapon||null,isAds:!!$?.isAds,footCops:bb?.getFootCops()?.length||0,activeChunks:vb?.getActiveChunkCount?.()||0,rank:Sb?.getRankInfo()?.lv||1,xp:Sb?.getRankInfo()?.xp||0,overdriveEnergy:Math.round(Sb?.getOverdriveEnergy?.()||0),overdriveActive:!!Sb?.isOverdriveActive?.(),grenades:$?.grenades??0,activeMission:xb?.getActiveId?.()||null,completedMissions:Sb?.getCompletedCount?.()||0,unlockedChapters:(Sb?.getUnlockedChapterIndex?.(l6)??0)+1,nextMission:xb?.getNextRecommendedMission?.()?.id||null,stars:bb?.getStars?.()||0,heat:Math.round(bb?.getHeat?.()||0),streetEvent:!!xb?.getStreetEventObjective?.(),fps:Math.round(f8)}),window.__SET_PAUSED__=e=>{n8=!!e},document.querySelectorAll(`[data-q]`).forEach(e=>e.addEventListener(`click`,()=>px(e.dataset.q))),document.querySelectorAll(`[data-set-q]`).forEach(e=>e.addEventListener(`click`,()=>px(e.dataset.setQ))),document.querySelectorAll(`[data-weather]`).forEach(e=>e.addEventListener(`click`,()=>mx(e.dataset.weather))),document.querySelectorAll(`[data-steer]`).forEach(e=>{e.addEventListener(`click`,()=>{Tb?.setSteerMode(e.dataset.steer),document.querySelectorAll(`[data-steer]`).forEach(t=>t.classList.toggle(`active`,t===e))})}),mb?.addEventListener(`click`,()=>{t8===`title`&&(Z.unlock(),document.getElementById(`title-screen`).classList.add(`hidden`),document.getElementById(`hud`).classList.remove(`hidden`),Tb.setModeUI(!1),t8=`playing`,Q.showFixerComms(`첸 브로커: 신충칭에 온 걸 환영해. 🎯 의뢰 보드나 거리의 네온 비컨으로 작업을 시작해!`))}),document.getElementById(`btn-settings`)?.addEventListener(`click`,()=>document.getElementById(`settings-modal`).classList.remove(`hidden`)),document.getElementById(`btn-close-settings`)?.addEventListener(`click`,()=>document.getElementById(`settings-modal`).classList.add(`hidden`)),document.getElementById(`btn-missions`)?.addEventListener(`click`,()=>{hx(),document.getElementById(`mission-modal`).classList.remove(`hidden`)}),document.getElementById(`btn-close-missions`)?.addEventListener(`click`,()=>document.getElementById(`mission-modal`).classList.add(`hidden`)),document.getElementById(`btn-close-armory`)?.addEventListener(`click`,()=>document.getElementById(`armory-modal`).classList.add(`hidden`)),document.getElementById(`btn-respawn`)?.addEventListener(`click`,n5),document.getElementById(`btn-cancel-mission`)?.addEventListener(`click`,()=>{xb.cancelMission(Cb,Q),document.getElementById(`mission-modal`).classList.add(`hidden`)}),document.getElementById(`btn-unlock-all`)?.addEventListener(`click`,()=>{let e=Sb.toggleFreeUnlock();hx(),Q.showNotification(e?`자유 해금 ON: 모든 챕터를 바로 선택할 수 있습니다`:`스토리 순차 해금 모드로 전환되었습니다`)}),document.querySelectorAll(`[data-buy]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.unlock();let t=e.dataset.buy;if(t===`kevlar`||t===`firepower`||t===`overdrive`){Sb.upgradeItem(t,$,Z,Q),yx();return}let n={shotgun:1e3,railgun:2800,grenade:350,ammo:250,armor:400,medkit:300}[t]||0;(t===`shotgun`||t===`railgun`)&&$.ownedWeapons.has(t)?Q.showNotification(`이미 ${t===`railgun`?`양자 레일 카빈`:`전술 샷건`}을 보유 중입니다!`):t===`grenade`&&$.grenades>=$.maxGrenades?Q.showNotification(`수류탄을 이미 최대치(${$.maxGrenades}발) 보유 중입니다!`):$.cash<n?Q.showNotification(`현금이 부족합니다! (필요: ¥${n.toLocaleString()})`):($.cash-=n,Z.playPickup(),t===`shotgun`?($.ownedWeapons.add(`shotgun`),$.ammoInMag.shotgun=6,$.ammoReserve.shotgun=36,$.switchWeapon(`shotgun`),Q.showNotification(`전술 샷건 구매 완료 & 장착!`)):t===`railgun`?($.ownedWeapons.add(`railgun`),$.ammoInMag.railgun=8,$.ammoReserve.railgun=32,$.switchWeapon(`railgun`),Q.showNotification(`양자 레일 카빈 구매 완료 & 장착!`)):t===`grenade`?($.grenades=Math.min($.maxGrenades,$.grenades+2),Q.showNotification(`EMP 파쇄 수류탄 +2발 (총 ${$.grenades}발)`)):t===`ammo`?($.ammoReserve.pistol=120,$.ammoReserve.smg=240,$.ammoReserve.shotgun=42,$.ammoReserve.railgun=40,Q.showNotification(`전 무기 탄약 풀충전 완료!`)):t===`armor`?($.armor=$.maxArmor,Q.showNotification(`방탄복 100% 완충!`)):t===`medkit`&&($.hp=$.maxHp,Q.showNotification(`체력 100% 회복!`)),Sb.save($),yx())})});var r5=document.getElementById(`btn-toggle-refl`);r5?.addEventListener(`click`,()=>{d8=!d8,ob.setEnabled(d8&&S6[Eb].planarRefl),r5.textContent=d8?`ON`:`OFF`,r5.classList.toggle(`active`,d8)});var i5=document.getElementById(`btn-toggle-drs`);i5?.addEventListener(`click`,()=>{(c8=!c8)||(l8=1,fx()),i5.textContent=c8?`자동 최적화`:`고정 해상도`,i5.classList.toggle(`active`,c8)});var a5=document.getElementById(`btn-toggle-sfx`);a5?.addEventListener(`click`,()=>{let e=!Z.isMuted();Z.setMuted(e),a5.textContent=e?`효과음 OFF`:`효과음 ON`,a5.classList.toggle(`active`,!e)});var o5=document.getElementById(`btn-toggle-radio`);o5?.addEventListener(`click`,()=>{let e=!Z.isRadioOn();Z.setRadio(e),o5.textContent=e?`라디오 ON`:`라디오 OFF`,o5.classList.toggle(`active`,e)}),document.getElementById(`btn-spawn-car`)?.addEventListener(`click`,()=>{let e=$.vehicle?$.vehicle.x:$.x,t=$.vehicle?$.vehicle.z:$.z,n=$.vehicle?$.vehicle.heading:$.heading,r=T4(`hypercar`,e+Math.cos(n)*5,t-Math.sin(n)*5,n,gb,yb,_b,0xc8102e);eb.add(r.mesh),Cb.push(r),Q.showNotification(`용영 컨셉 하이퍼카가 도착했습니다!`),document.getElementById(`settings-modal`).classList.add(`hidden`)}),document.getElementById(`btn-reset-pos`)?.addEventListener(`click`,()=>{n5(),document.getElementById(`settings-modal`).classList.add(`hidden`)}),document.getElementById(`btn-reset-save`)?.addEventListener(`click`,()=>{Sb.resetSave($),xb.cancelMission(Cb,Q),hx(),Q.showNotification(`저장 진행도가 초기화되었습니다`),document.getElementById(`settings-modal`).classList.add(`hidden`)}),window.addEventListener(`resize`,()=>{tb.aspect=window.innerWidth/window.innerHeight,tb.updateProjectionMatrix(),fx()});var s5=performance.now(),c5=new G,l5=new G,u5=0;function d5(e){if(requestAnimationFrame(d5),n8){s5=e;return}let t=(e-s5)*.001;s5=e;let n=Math.min(.05,Math.max(.001,t)),r=e*.001;if(p8+=t,m8++,p8>=.5&&(f8=m8/p8,m8=p8=0),c8&&t8===`playing`&&(u8+=n)>=1.5&&(u8=0,f8>8&&f8<42&&l8>.68?(l8=Math.max(.65,l8-.1),fx()):f8>55&&l8<1&&(l8=Math.min(1,l8+.08),fx()),f8>8&&f8<28&&ob.isEnabled()&&ob.setEnabled(!1)),vb.update(n,r,$?$.x:0,$?$.z:0),t8===`title`){let e=r*.24;tb.position.set(3.2+Math.cos(e)*11.2,2.7+Math.sin(e*.7)*.5,16+Math.sin(e)*11.2),tb.lookAt(3.2,1.15,16),$.mixer.update(n),nb.update(r,tb.position),X.update(n,tb.position,vb.steamVents),f5(r,0);return}let i=0;if(t8===`playing`){let e=Sb.update(n,!!$.vehicle),t=n*e.worldScale,a=n*e.playerScale;if(y8>0){y8=Math.max(0,y8-n),nb.update(r,tb.position),f5(r,0);return}if(s8>0&&(s8-=n),ex>0&&(ex-=n),tx>0&&(tx=Math.max(0,tx-n)),nx>0&&(nx=Math.max(0,nx-n)),$.vehicle){$.timeSinceHit=($.timeSinceHit??10)+n,$.timeSinceHit>6.5&&$.hp>0&&$.hp<$.maxHp*.55&&($.hp=Math.min($.maxHp*.55,$.hp+7.5*n)),X.updateAimLaser(!1);let e=$.vehicle,t=Tb.getVehicleInput();if(i=t.boost&&e.nitro>4&&t.throttle>.1?1:0,E4(e,t,a,vb,X,!0),e.y>1.75)e._stuntAir=(e._stuntAir||0)+a;else if(e._stuntAir>.35&&e.y<.35){let t=Math.min(800,200+Math.round(e._stuntAir*250));Sb.award(`스턴트 점프`,t,75,{player:$,hud:Q,audio:Z}),Sb.addOverdrive(20),Z.playPickup(),Q.spawnWorldPopup(e.x,e.y+2.2,e.z,`STUNT +¥${t}`,`bonus`),e._stuntAir=0}else e.y<.25&&(e._stuntAir=0);if(t.drift&&Math.abs(e.speed)>12){if((E8+=n)>=1.3){E8=0;let t=Sb.award(`드리프트`,60,18,{player:$,hud:Q,audio:Z});Sb.addOverdrive(10),Q.spawnWorldPopup(e.x,e.y+2,e.z,`드리프트! +¥${t.cashGain}`,`bonus`)}}else E8=Math.max(0,E8-n*.8);if(ex<=0&&Math.abs(e.speed)>20)for(let t of Cb){if(t===e||t.destroyed)continue;let n=Math.hypot(t.x-e.x,t.z-e.z);if(n<3.9&&n>e.radius+t.radius-.1){ex=1.25,e.nitro=Math.min(100,e.nitro+8),Sb.addOverdrive(8);let t=Sb.award(`아슬아슬!`,45,14,{player:$,hud:Q,audio:Z});Q.spawnWorldPopup(e.x,e.y+2.1,e.z,`아슬아슬! +¥${t.cashGain}`,`bonus`);break}}t.firing&&e5(),$.x=e.x,$.y=e.y,$.z=e.z,$.heading=e.heading;let r=Math.sin(e.heading),o=Math.cos(e.heading);if(ab.intensity=24,ab.color.setHex(e.spec.ledColor),ab.position.set(e.x+r*1.9,e.y+1,e.z+o*1.9),ab.target.position.set(e.x+r*22,e.y,e.z+o*22),ab.target.updateMatrixWorld(),s8<=0&&vb.isNearAnyGarage(e.x,e.z)){e.hp=e.maxHp,e.nitro=100;let t=[0xc8102e,47321,1087684,0xf59f00,0xe8edf5,730437];e.repaint(t[Math.floor(Math.random()*t.length)]),bb.clearWanted(Cb),s8=8,Q.showNotification(`賽博改裝 · 수리 · 도색 · 수배 해제!`)}}else{ab.intensity=0;let e=Tb.getFootInput(),t=$.getWeaponSpec(),n=xx(t.isGun?t.range:25,0);dx=n.hit,lx.set(n.endX,n.endY,n.endZ),function(e,t,n,r,i,a,o,s,c,l,u){if(e.timeSinceHit=(e.timeSinceHit??10)+a,e.timeSinceHit>6.5&&e.hp>0&&e.hp<e.maxHp*.55&&(e.hp=Math.min(e.maxHp*.55,e.hp+7.5*a)),e.invulnTimer>0&&(e.invulnTimer-=a),e.shootCooldown>0&&(e.shootCooldown-=a),e.aimHoldTimer>0&&(e.aimHoldTimer-=a),e.recoil>0&&(e.recoil=Math.max(0,e.recoil-a*6.5)),e.hitFlinch>0&&(e.hitFlinch=Math.max(0,e.hitFlinch-a*5)),e.meleeTimer>0&&(e.meleeTimer=Math.max(0,e.meleeTimer-a)),e.meleeComboReset>0&&(e.meleeComboReset-=a,e.meleeComboReset<=0&&(e.meleeStep=0)),e.dodgeCooldown>0&&(e.dodgeCooldown=Math.max(0,e.dodgeCooldown-a)),e.dodgeTimer>0&&(e.dodgeTimer=Math.max(0,e.dodgeTimer-a)),e.reloadTimer>0&&(e.reloadTimer-=a*(e.reloadSpeedMult||1),e.reloadTimer<=0)){e.reloadTimer=0;let t=e.getWeaponSpec();if(t.isGun){let n=t.magSize-(e.ammoInMag[t.id]||0),r=Math.min(n,e.ammoReserve[t.id]||0);e.ammoInMag[t.id]=(e.ammoInMag[t.id]||0)+r,e.ammoReserve[t.id]=(e.ammoReserve[t.id]||0)-r}}let d=e.getWeaponSpec(),f=d.isGun&&(e.isAds||e.aimHoldTimer>0)&&e.meleeTimer<=0,p=f?1:d.isGun?.25:0;e.aimBlend+=(p-e.aimBlend)*Math.min(1,14*a),e.aimPitch=-(s-.24)*1.1;let m=-Math.sin(o),h=-Math.cos(o),g=Math.cos(o),_=-Math.sin(o),v=g*t+m*-n,y=_*t+h*-n,b=Math.hypot(v,y),x=f?4.4:r?10.6:5.6;if(e.dodgeTimer>0)e.vx=e.dodgeDirX*14.2,e.vz=e.dodgeDirZ*14.2,e.heading=Math.atan2(e.dodgeDirX,e.dodgeDirZ),e.setAnim(`Run`,1.5);else if(b>.08){let t=v/b,n=y/b,i=x*Math.min(1,b);if(e.vx=t*i,e.vz=n*i,!f){let r=Math.atan2(t,n)-e.heading;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;e.heading+=r*Math.min(1,12*a)}e.setAnim(!f&&r?`Run`:`Walk`,!f&&r?1.15:1)}else e.vx*=.001**a,e.vz*=.001**a,e.setAnim(`Idle`,1);if(e.lungeTimer>0?(e.lungeTimer=Math.max(0,e.lungeTimer-a),e.vx=e.lungeVx,e.vz=e.lungeVz,e.lungeVx*=Math.exp(-8*a),e.lungeVz*=Math.exp(-8*a)):e.meleeTimer>e.meleeDuration*.62&&(e.vx+=Math.sin(e.heading)*1.4,e.vz+=Math.cos(e.heading)*1.4),f&&e.dodgeTimer<=0){let t=Math.atan2(m,h)-e.heading;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;e.heading+=t*Math.min(1,18*a)}i&&e.onGround&&(e.vy=8.4,e.onGround=!1);let S=(e.x%76+76)%76,C=(e.z%76+76)%76,w=S>11&&S<65&&C>11&&C<65?.22:0,T=0;if(e.y>w||e.vy>0?(e.vy-=22*a,T=e.vy*a,e.y+T<=w&&(T=w-e.y,e.vy=0,e.onGround=!0)):(T=w-e.y,e.onGround=!0),u&&e.charHandle){let t=u.moveCharacter(e.charHandle,e.vx*a,T,e.vz*a);e.x=t.x,e.y=Math.max(0,t.y-.9),e.z=t.z}else e.x+=e.vx*a,e.y+=T,e.z+=e.vz*a;e.airborneBlend+=(+!e.onGround-e.airborneBlend)*Math.min(1,12*a),e.breathClock=(e.breathClock||0)+a;let E=f&&b>.1?fn.clamp(t*.9,-1,1):0;e.strafeTwist=(e.strafeTwist||0)+(E-(e.strafeTwist||0))*Math.min(1,10*a);let D=!f&&b>.1?fn.clamp(-t*(r?.1:.055),-.11,.11):0;e.bankRoll=(e.bankRoll||0)+(D-(e.bankRoll||0))*Math.min(1,9*a),e.model&&(e.model.rotation.z=e.bankRoll),e.mixer.update(a);let O=e.reloadTimer>0?1-e.reloadTimer/(e.reloadDuration||1.2):0,k=e.meleeTimer>0?1-e.meleeTimer/e.meleeDuration:0,A=e.dodgeTimer>0?1-e.dodgeTimer/.34:0,j=(e.meleeStep+2)%3;p3(e.bones,{aimBlend:e.aimBlend,aimPitch:e.aimPitch,twoHanded:d.twoHanded,recoil:e.recoil,reloadPhase:O,meleePhase:k,meleeStep:j,airborne:e.airborneBlend,flinch:e.hitFlinch,hitVariant:1,dodgePhase:A,breathTime:e.breathClock,strafeTwist:e.strafeTwist,adsCrouch:e.isAds?e.aimBlend:0}),e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.heading;let M=e.weaponRigs[e.currentWeapon];if(M?.slideGroup&&(M.slideGroup.position.z=-e.recoil*.065),d.isGun&&e.bones.RightHand){e.mesh.updateMatrixWorld(!0),e.bones.RightHand.getWorldPosition(m3),h3.copy(m3),e.mesh.worldToLocal(h3);let t=e.aimBlend*.08-e.recoil*.07,n=-.02+e.aimBlend*.02+e.recoil*.025;e.weaponAnchor.position.set(h3.x,h3.y+n,h3.z+t),O>.01?e.weaponAnchor.rotation.set(.35,-.55,.45):k>.05?e.weaponAnchor.rotation.set(.15,0,0):c&&e.aimBlend>.35?(e.weaponAnchor.lookAt(c),e.weaponAnchor.rotateX(-e.recoil*.24)):e.weaponAnchor.rotation.set(.32-e.aimBlend*.32,.12,0)}}($,e.moveX,e.moveZ,e.sprint,v8,a,i8,a8,lx,vb,_b),v8=!1,X.updateAimLaser(!1),e.firing&&wx()}for(let e of Cb)if(!(e===$.vehicle||e.driverType===`police`||e.driverType===`mission`||e.destroyed)){if(e.driverType===`civilian`){if(!e.isMissionProtected&&Math.hypot(e.x-$.x,e.z-$.z)>138){let t=vb.getRandomRoadPointAround($.x,$.z,64,118),n=t.x+(t.dirZ===0?0:t.dirZ>0?3.2:-3.2),r=t.z+(t.dirX===0?0:t.dirX>0?-3.2:3.2),i=Math.atan2(t.dirX,t.dirZ);e.x=n,e.y=0,e.z=r,e.heading=i,e.speed=11,e.vx=t.dirX*11,e.vy=0,e.vz=t.dirZ*11,e.aiDirX=t.dirX,e.aiDirZ=t.dirZ,e.aiTurnCooldown=1.2,e.panicTimer=0,e.phys?.body&&(e.phys.body.setTranslation({x:n,y:.55,z:r},!0),e.phys.body.setRotation({x:0,y:Math.sin(i*.5),z:0,w:Math.cos(i*.5)},!0),e.phys.body.setLinvel({x:e.vx,y:0,z:e.vz},!0))}E4(e,t3(e,t,vb,{x:$.x,z:$.z},Cb),t,vb,X,!1)}else E4(e,{throttle:0,brake:.2,steer:0},t,vb,X,!1)}_b&&_b.step(t),e3(Cb,X,(e,t,n)=>{if(e===$.vehicle||t===$.vehicle){Z.playCrash(Math.min(2,n/16)),X.addShake(Math.min(.8,n*.03));let r=e===$.vehicle?t:e;ox(r)&&n>11?bb.addHeat(26):r.driverType===`civilian`&&n>18&&!xb.isActive()&&bb.addHeat(10),r.driverType===`civilian`&&(r.panicTimer=8)}},t);for(let e of Cb)!e.destroyed&&e.hp<=0&&(e.destroyed=!0,e.repaint(1447446),X.spawnExplosion(e.x,e.y+.8,e.z),Z.playExplosion(),ox(e)&&(bb.addHeat(65),Sb.award(`공안차 파괴`,350,75,{player:$,hud:Q,audio:Z}),Q.showNotification(`공안 차량 파괴! +¥350`)),e===$.vehicle&&($.hp=0,t5(`wasted`)));let o=e=>{let t=$.armor>4;$.damage(e),Q.flashDamage(t),Z.playPlayerHit(t),X.addShake(.24),S8+=(Math.random()<.5?-1:1)*.02,C8=Math.max(C8,t?.45:.78),$.hp<=0&&t5(`wasted`)};(function(e,t,n,r,i,a,o,s,c,l,u,d){w3>0&&(w3=Math.max(0,w3-t));let f=r.vehicle?r.vehicle.x:r.x,p=r.vehicle?r.vehicle.z:r.z;for(let m=e.length-1;m>=0;m--){let h=e[m];if(h.hitCooldown>0&&(h.hitCooldown-=t),h.hitFlinch>0&&(h.hitFlinch=Math.max(0,h.hitFlinch-t*4.5)),h.staggerTimer>0&&(h.staggerTimer=Math.max(0,h.staggerTimer-t)),h.hitFlash>0&&(h.hitFlash=Math.max(0,h.hitFlash-t*9.5),h.setHitFlash&&h.setHitFlash(h.hitFlash,h.hitVariant===0?0xffb703:0xff2244)),h.speechTimer>0&&(h.speechTimer-=t),h.attackCooldown>0&&(h.attackCooldown-=t),Math.hypot(h.knockVx||0,h.knockVz||0)>.08&&(h.knockedTimer<=0||h.collapseAnim<.88)){h.x+=h.knockVx*t,h.z+=h.knockVz*t;let e=Math.exp(-10*t);h.knockVx*=e,h.knockVz*=e;for(let e of a.colliders)if(h.x>e.minX-.5&&h.x<e.maxX+.5&&h.z>e.minZ-.5&&h.z<e.maxZ+.5){h.x-=h.knockVx*t*1.4,h.z-=h.knockVz*t*1.4,h.knockVx=0,h.knockVz=0;break}}if(h.knockedTimer>0){h.knockedTimer-=t,h.collapseAnim=Math.min(1,h.collapseAnim+t*2.9);let n=h.collapseAnim*h.collapseAnim;if(h.deathStyle===`back_launch`?h.mesh.rotation.x=-n*Math.PI*.47:h.deathStyle===`spin_fall`?(h.mesh.rotation.x=-n*Math.PI*.44,h.mesh.rotation.y+=t*(1-h.collapseAnim)*4.5):h.mesh.rotation.x=n*Math.PI*.48,h.mesh.position.set(h.x,fn.lerp(.22,.26,n),h.z),p3(h.bones,{collapseProgress:h.collapseAnim,deathStyle:h.deathStyle}),h.knockedTimer<=0){if(h.setHitFlash&&h.setHitFlash(0),h.temporary){o.remove(h.mesh),e.splice(m,1);continue}let t=t6(f,p,28,72);h.x=t.x,h.z=t.z,h.hp=h.maxHp,h.collapseAnim=0,h.reportedPolice=!1,h.hitFlash=0,h.knockVx=0,h.knockVz=0,h.staggerTimer=0,h.state=h.role===`vendor`?`vendor`:`walk`,h.mesh.rotation.x=0,h.mesh.position.y=.22}continue}let g=Math.hypot(h.x-f,h.z-p);if(g>86){if(h.temporary){o.remove(h.mesh),e.splice(m,1);continue}let t=h.role===`vendor`&&a.vendorSpots?.length?a.vendorSpots[m%a.vendorSpots.length]:t6(f,p,30,74);h.x=t.x,h.z=t.z,h.state=h.role===`vendor`?`vendor`:`walk`,h.chatPartner=null,h.reportedPolice=!1,h.mesh.position.set(h.x,.22,h.z);continue}let _=`none`,v=0;if(h.state===`fight`){let e=f-h.x,t=p-h.z,n=Math.hypot(e,t)||1;h.dirX=e/n,h.dirZ=t/n,h.staggerTimer>0?h.setAnim(`idle`,1):n>2.2&&!r.vehicle?(v=5.4,h.setAnim(`run`,1.05)):(h.setAnim(`idle`,1),!r.vehicle&&n<=2.4&&h.attackCooldown<=0&&(h.attackCooldown=1.25,h.comboStep=((h.comboStep||0)+1)%3,l&&l.playMelee(!0,h.comboStep===2),c&&c.spawnSparks(f,r.y+1.1,p,6),d&&d(h.comboStep===2?14:10)))}else if(h.state===`call_police`)_=`call`,h.setAnim(`idle`,1),h.stateTimer-=t,h.stateTimer<=0&&(h.reportedPolice=!0,s&&s.addHeat(24),h.state=`flee`,h.fleeTimer=6,h.speechText=`신고 완료! 공안 온다!`,h.speechTimer=2.4);else if(h.state===`cower`){let e=h.hasAnim&&h.hasAnim(`sad_pose`);_=e?`none`:`cower`,h.setAnim(e?`sad_pose`:`idle`,1),h.stateTimer-=t,h.stateTimer<=0&&(h.state=`flee`,h.fleeTimer=5)}else if(h.state===`flee`||h.fleeTimer>0){h.fleeTimer-=t,v=h.staggerTimer>0?1.5:6.6;let n=h.hasAnim&&h.hasAnim(`sneak_pose`)&&h.fleeTimer>6.6;if(h.setAnim(n?`sneak_pose`:`run`,n?1.2:1.15),h.fleeTimer<=0){if(h.temporary){o.remove(h.mesh),e.splice(m,1);continue}h.state=h.role===`vendor`?`vendor`:`walk`}}else if(h.state===`chat`){let e=h.hasAnim&&(m%2==0?h.hasAnim(`agree`):h.hasAnim(`headshake`))?m%2==0?`agree`:`headShake`:null;_=e?`none`:`chat`,h.setAnim(e||`idle`,1),h.stateTimer-=t,h.stateTimer<=0&&(h.state=h.role===`vendor`?`vendor`:`walk`,h.chatPartner=null)}else if(h.state===`vendor`){let e=h.hasAnim&&h.hasAnim(`agree`)&&Math.sin(n*.6+m)>.35?`agree`:`idle`;_=e===`agree`?`none`:Math.sin(n+m)>.3?`chat`:`none`,h.setAnim(e,.9),g<12&&h.speechTimer<=0&&Math.random()<t*.25&&(h.speechText=`충칭 샤오미엔 ¥60 · [V] 구매!`,h.speechTimer=4)}else{if(v=h.speed,h.setAnim(`walk`,.88),h.turnTimer-=t,h.turnTimer<=0){h.turnTimer=3.5+Math.random()*5.5;let e=Math.random()*Math.PI*2;h.dirX=Math.cos(e),h.dirZ=Math.sin(e)}if(Math.random()<t*.14)for(let t=m-1;t>=0;t--){let n=e[t];if(n.state===`walk`&&Math.hypot(n.x-h.x,n.z-h.z)<2.8){let e=n.x-h.x,t=n.z-h.z,r=Math.hypot(e,t)||1;h.state=`chat`,n.state=`chat`,h.stateTimer=n.stateTimer=4.5+Math.random()*3,h.dirX=e/r,h.dirZ=t/r,n.dirX=-e/r,n.dirZ=-t/r,h.speechText=v3[Math.floor(Math.random()*v3.length)],h.speechTimer=4;break}}}if(v>0){h.x+=h.dirX*v*t,h.z+=h.dirZ*v*t;for(let e of a.colliders)h.x>e.minX-.5&&h.x<e.maxX+.5&&h.z>e.minZ-.5&&h.z<e.maxZ+.5&&(h.dirX=-h.dirX,h.dirZ=-h.dirZ,h.x+=h.dirX*1.1,h.z+=h.dirZ*1.1)}if(h.hitCooldown<=0)for(let e of i){let t=h.x-e.x,n=h.z-e.z,r=t*t+n*n;if(r<(e.radius+.6)**2&&Math.abs(e.speed)>4.5){let i=Math.sqrt(r)||1;h.knockedTimer=6,h.collapseAnim=.01,h.hitCooldown=6.5,h.deathStyle=`back_launch`,h.knockVx=t/i*Math.min(14,Math.abs(e.speed)*.65),h.knockVz=n/i*Math.min(14,Math.abs(e.speed)*.65),h.hitFlash=1,u&&e.driverType===`player`&&u(h,e);break}if(r<64&&Math.abs(e.speed)>16&&h.state!==`flee`){let e=Math.sqrt(r)||1;h.dirX=t/e,h.dirZ=n/e,h.state=`flee`,h.fleeTimer=3.5}}h.mesh.visible&&(h.mixer.update(t),p3(h.bones,{flinch:h.hitFlinch,hitVariant:h.hitVariant||0,npcGesture:_,gestureTime:n+m*1.3,meleePhase:h.state===`fight`&&h.attackCooldown>.9?(1.25-h.attackCooldown)/.35:0,meleeStep:h.comboStep||0})),h.mesh.position.set(h.x,.22,h.z),h.mesh.rotation.y=Math.atan2(h.dirX,h.dirZ)}})(wb,t,r,$,Cb,vb,eb,bb,X,Z,(e,t)=>{t.driverType===`player`&&(nx<=0&&(bb.addHeat(xb.isActive()?16:28),nx=1.4),$.cash+=40,X.addShake(.18))},o),bb.update(t,r,$,Cb,X,Z,()=>t5(`busted`),o),xb.update(t,r,$,Cb,bb,X,Z,Q,o),X.updateGrenades(t,(e,t,n)=>{for(let t of xb.getRogues())if(!t.dead&&Math.hypot(t.x-e,t.z-n)<1.9)return!0;for(let t of bb.getFootCops())if(!t.dead&&Math.hypot(t.x-e,t.z-n)<1.9)return!0;for(let t of xb.getHostileVehicles())if(!t.destroyed&&Math.hypot(t.x-e,t.z-n)<3)return!0;return!1},(e,t,n)=>{Z.playExplosion(),xb.isActive()||bb.addHeat(18),Tx(e,n,9.5,135)}),X.updatePickups(n,r,$.x,$.y,$.z,e=>{Z.playPickup(),e.kind===`cash`?($.cash+=e.value,Q.spawnWorldPopup(e.x,e.y+.8,e.z,`+¥${e.value}`,`bonus`),Sb.save($)):e.kind===`ammo`?($.ammoReserve.pistol+=18,$.ammoReserve.smg+=32,$.ownedWeapons.has(`shotgun`)&&($.ammoReserve.shotgun+=6),$.ownedWeapons.has(`railgun`)&&($.ammoReserve.railgun+=6),Q.showNotification(`탄약 보급 획득!`)):e.kind===`grenade`?($.grenades=Math.min($.maxGrenades,$.grenades+1),Q.showNotification(`EMP 수류탄 +1 (총 ${$.grenades}발)`),Sb.save($)):e.kind===`medkit`&&($.hp=Math.min($.maxHp,$.hp+45),Q.showNotification(`체력 회복 +45`))});let s=bb.getPoliceVehicles().reduce((e,t)=>Math.min(e,Math.hypot(t.x-$.x,t.z-$.z)),999),c=$.vehicle&&$.vehicle.sirenActive?.95:bb.getStars()>0?Math.max(.15,1-s/85):0;if(Z.update(r,{inVehicle:!!$.vehicle,speed:$.vehicle?$.vehicle.speed:0,maxSpeed:$.vehicle?$.vehicle.spec.maxSpeed:45,boost:i>.5,sirenLevel:c,rainOn:x6[e8].rain}),o8>0&&(o8-=n),$.vehicle&&o8<=0){let e=$.vehicle.heading+Math.PI-i8;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;i8+=e*Math.min(1,5.2*n)}let l=!$.vehicle&&($.isAds||$.aimHoldTimer>0);u5+=(+!!l-u5)*Math.min(1,10*n),x8*=Math.exp(-14*n),b8*=Math.exp(-11*n),S8*=Math.exp(-12*n),C8*=Math.exp(-9*n),w8=Math.min(1,w8+n*2.2);let u=X.consumeShake(),d=(Math.random()-.5)*u*.6,f=(Math.random()-.5)*u*.42;if($.vehicle&&r8===2){let e=$.vehicle,t=Math.sin(e.heading),n=Math.cos(e.heading);tb.position.set(e.x+t*.5+d,e.y+e.roofY+.1+f,e.z+n*.5),tb.lookAt(e.x+t*30,e.y+1,e.z+n*30)}else if($.vehicle){let e=(r8===0?9.6:6.6)+i*1.35,t=r8===0?3.4:2.5;c5.set($.x,$.y+1.15,$.z),l5.set(c5.x+Math.sin(i8)*Math.cos(a8)*e,c5.y+Math.sin(a8)*e+t*.3,c5.z+Math.cos(i8)*Math.cos(a8)*e),tb.position.lerp(l5,Math.min(1,(6.5+w8*5)*n)),tb.position.x+=d,tb.position.y+=f,tb.lookAt(c5)}else{let e=fn.clamp(a8-x8,-.24,.78),t=fn.lerp(5.2,$.isAds?2.65:3.35,u5),r=fn.lerp(.28,.78,u5),i=Math.cos(i8),a=-Math.sin(i8),o=-Math.sin(i8),s=-Math.cos(i8),c=Math.hypot($.vx,$.vz);$.onGround&&c>1.2&&!$.isAds&&(T8+=n*(c>7.5?12.5:8.5));let l=$.onGround&&!$.isAds&&c>1.2?Math.min(1,c/10)*(1-u5*.9)*.045:0,u=Math.sin(T8)*l,p=Math.cos(T8*.5)*l*.5;c5.set($.x+i*(r+p)+u5*8*o,$.y+fn.lerp(1.42,1.56,u5)+u*.6-u5*4.5*Math.sin(e),$.z+a*(r+p)+u5*8*s),l5.set($.x+i*(r+p)+Math.sin(i8)*Math.cos(e)*t,$.y+1.58+u+Math.sin(e)*t*.85,$.z+a*(r+p)+Math.cos(i8)*Math.cos(e)*t),tb.position.lerp(l5,Math.min(1,(7.5+w8*6)*n)),tb.position.x+=d,tb.position.y+=f,tb.lookAt(c5)}Math.abs(S8)>5e-4&&tb.rotateZ(S8);let p=($.vehicle?62+Math.min(16,Math.abs($.vehicle.speed)*.28)+i*4.5:fn.lerp(60,$.isAds?46:52,u5))+b8;tb.fov+=(p-tb.fov)*Math.min(1,12*n),tb.updateProjectionMatrix();let m=x6[e8];ib.position.set($.x+m.sunPos[0]*.65,m.sunPos[1],$.z+m.sunPos[2]*.65),ib.target.position.set($.x,0,$.z),ib.target.updateMatrixWorld();let h=xb.getActiveObjective($.x,$.z),g=xb.getStreetEventObjective(),_=xb.getNextRecommendedMission(),v=xb.getRetryMissionId();if(rx){let e=null,t=null,n=61695;if(h?(e=h.x,t=h.z,n=0xffd166):g&&Math.hypot(g.x-$.x,g.z-$.z)<130?(e=g.x,t=g.z,n=0xff9f1c):bb.getStars()>=2?(e=vb.garagePos.x,t=vb.garagePos.z,n=65450):_&&(e=_.startX,t=_.startZ,n=61695),e!==null&&t!==null){let i=e-$.x,a=t-$.z,o=Math.hypot(i,a);if(o>10){let e=$.vehicle?4.4:3.2;rx.position.set($.x+i/o*e,$.y+.34+Math.sin(r*5.2)*.08,$.z+a/o*e),rx.rotation.y=Math.atan2(i,a),ix.color.setHex(n),ax.color.setHex(n),rx.visible=!0}else rx.visible=!1}else rx.visible=!1}let y=!$.vehicle&&dx&&[`cop`,`rogue`,`drone`,`ped`,`vehicle`,`prop`].includes(dx.kind),b=$.vehicle?null:gx(4.2),x=$.vehicle?null:xb.getNearbyMissionTrigger($.x,$.z);Q.update(n,r,$,Cb,bb,$.vehicle?null:_x(5.8),vx(),b,x,p4($.x,$.z),f8,y,h,xb.getBossInfo(),xb.getStreetMarkers(),g,xb.getRogues(),tb,wb,Sb,_,v),nb.update(r,tb.position),X.update(t,tb.position,vb.steamVents),f5(r,i)}else nb.update(r,tb.position),X.update(n,tb.position,vb.steamVents),f5(r,i)}function f5(e,t){if(function(e,t){for(let n=0;n<Cb.length;n++){let r=Cb[n];if(r===$.vehicle){r.mesh.visible=!0;continue}let i=(r.x-e)*(r.x-e)+(r.z-t)*(r.z-t);r.mesh.visible=i<11025}for(let n=0;n<wb.length;n++){let r=wb[n],i=(r.x-e)*(r.x-e)+(r.z-t)*(r.z-t);r.mesh.visible=i<4096}}(tb.position.x,tb.position.z),_8&&ob.render(tb,e),lb&&(lb.uniforms.uTime.value=e,lb.uniforms.uBoost.value+=(t-lb.uniforms.uBoost.value)*.14,lb.uniforms.uImpact&&(lb.uniforms.uImpact.value=C8)),sb&&cb&&cb.enabled){let e=T6.info.autoReset;T6.info.autoReset=!1,T6.info.reset(),sb.render(),h8=T6.info.render.calls,g8=T6.info.render.triangles,T6.info.autoReset=e}else T6.render(eb,tb),h8=T6.info.render.calls,g8=T6.info.render.triangles;_8||(_8=!0,ob.markReady())}(async function(){try{hb(2,`에셋 로딩 준비 중...`);let e=Promise.race([d4().catch(()=>null),new Promise(e=>setTimeout(()=>e(null),8e3))]),[t,n]=await Promise.all([t4(T6,E6,hb),e]);_b=n,gb=t,eb.environment=gb.envMap,eb.environmentIntensity=.72,yb=a4(),vb=v4(eb,{roadTex:gb.roadTex,interTex:gb.interTex,sidewalkTex:gb.sidewalkTex,facadeSets:gb.facadeSets,storefrontSets:gb.storefrontSets,storefrontTex:gb.storefrontTex,billboards:gb.billboards,props:gb.props,sprites:yb,wetRoad:ob,physics:_b}),X=g6(eb,yb),Z=_6(),Sb=h6(),bb=a6(eb,vb,yb,gb,_b),xb=d6(eb,vb,gb,yb,_b,Sb),Q=b6(vb),rx=new fi,ix=new q({color:61695,transparent:!0,opacity:.85,depthWrite:!1});let r=new J(new yu(.42,1.15,4).rotateX(Math.PI*.5),ix);r.scale.set(1,.45,1),r.position.y=.2,ax=new q({color:61695,transparent:!0,opacity:.45,side:2,depthWrite:!1});let i=new J(new Cu(.55,.72,18).rotateX(-Math.PI*.5),ax);rx.add(r,i),rx.visible=!1,eb.add(rx),$=_3(eb,gb,_b,-4.5,22),Sb.applyToPlayer($),Q.setRadioLabel(Z.getRadioName()),hx(),wb=S3(eb,gb,vb,C6?10:14);let a=T4(`hypercar`,3.2,16,Math.PI,gb,yb,_b,0xc8102e);eb.add(a.mesh),Cb.push(a);let o=[{type:`gt`,x:-16,z:-38,h:Math.PI*.5,col:750213},{type:`taxi`,x:8.5,z:4,h:0,col:0xf0b822},{type:`suv`,x:-8.5,z:34,h:0,col:2504781},{type:`police`,x:18,z:-12,h:Math.PI,col:1318968}];for(let e of o){let t=T4(e.type,e.x,e.z,e.h,gb,yb,_b,e.col);eb.add(t.mesh),Cb.push(t)}let s=[`taxi`,`suv`,`gt`,`taxi`,`suv`,`police`,`taxi`],c=C6?7:10;for(let e=0;e<c;e++){let t=vb.getRandomRoadPoint(),n=T4(s[e%s.length],t.x,t.z,Math.atan2(t.dirX,t.dirZ),gb,yb,_b);n.driverType=`civilian`,n.isOccupied=!0,n.aiDirX=t.dirX,n.aiDirZ=t.dirZ,eb.add(n.mesh),Cb.push(n)}Tb=v6({onAction(e){if(Z.unlock(),e===`interact`||e===`vehicle`)bx();else if(e===`camera`)r8=(r8+1)%3;else if(e===`horn`)Z.playHorn(),$.vehicle&&$.vehicle.spec.isPolice&&($.vehicle.sirenActive=!$.vehicle.sirenActive);else if(e===`fire`)$.vehicle?e5():wx();else if(e===`melee`)Cx();else if(e===`toggle_ads`)$.vehicle||($.isAds=!$.isAds);else if(e===`reload`)!$.vehicle&&$.startReload()&&(Z.playReload(),Q.showNotification(`재장전 중...`));else if(e===`overdrive`)Sb.toggleOverdrive(Z,Q);else if(e===`grenade`)Ex();else if(e===`dodge`){let e=Tb.getFootInput();if($.triggerDodge(e.moveX,e.moveZ,i8)){Z.playMelee(!1);let e=$.timeSinceHit<1.2;if(!e){for(let t of xb.getRogues())if(!t.dead&&Math.hypot(t.x-$.x,t.z-$.z)<6.5){e=!0;break}}if(!e){for(let t of bb.getFootCops())if(!t.dead&&Math.hypot(t.x-$.x,t.z-$.z)<6.5){e=!0;break}}if(!e){for(let t of wb)if(t.knockedTimer<=0&&t.state===`fight`&&Math.hypot(t.x-$.x,t.z-$.z)<6.5){e=!0;break}}e&&(Sb.addOverdrive(14),X.spawnShockRing($.x,$.y+.12,$.z,61695,2.8,.22,0,1,0),Q.spawnWorldPopup($.x,$.y+2.1,$.z,`⚡ 회피!`,`bonus`))}}else if(e===`radio`){let e=Z.cycleRadio();Q.setRadioLabel(e),Q.showNotification(`📻 ${e}`)}else if(e===`retry_mission`)xb.retryLastMission(Cb,Q,Z)&&(document.getElementById(`end-overlay`)?.classList.add(`hidden`),t8!==`playing`&&($.reset($.x,$.z),t8=`playing`));else if(e===`missions`)hx(),document.getElementById(`mission-modal`)?.classList.toggle(`hidden`);else if(e===`jump`)v8=!0;else if(e===`reset`)n5();else if(e.startsWith(`weapon:`)){let t=e.split(`:`)[1];$.switchWeapon(t)||Q.showNotification(`구룡 흑시장 무기 상점(賽博軍火)에서 구매할 수 있습니다`)}else if(e.startsWith(`npc:`)&&!$.vehicle){let t=gx(4.6);t?e6(t,e.split(`:`)[1],$,bb,X,Z,Q):Q.showNotification(`근처에 대화할 시민이나 상인이 없습니다`)}},onCameraDrag(e,t){if(t8!==`playing`)return;let n=$?.isAds?.0038:.0055;i8-=e*n,a8=fn.clamp(a8+n*.72*t,-.18,.78),o8=2.6}}),document.querySelectorAll(`.w-slot`).forEach(e=>{e.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),Z.unlock();let n=e.dataset.weapon;$.switchWeapon(n)||Q.showNotification(`구룡 흑시장 무기 상점(賽博軍火)에서 구매할 수 있습니다`)},{passive:!1})}),px(Eb),mx(`night`),db&&db.classList.add(`hidden`),mb&&(mb.disabled=!1,mb.textContent=`게임 시작`),t8=`title`,requestAnimationFrame(d5)}catch(e){console.error(`Boot error:`,e),fb&&(fb.textContent=`로딩 실패: ${e.message}`)}})();