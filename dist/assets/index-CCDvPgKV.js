(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oo="172",Ol=0,Ro=1,kl=2,Wc=1,Xc=2,Rn=3,qn=0,Ve=1,Se=2,Xn=0,ci=1,li=2,Po=3,Lo=4,Bl=5,ii=100,zl=101,Gl=102,Vl=103,Hl=104,Wl=200,Xl=201,ql=202,$l=203,_a=204,ya=205,Yl=206,Zl=207,Kl=208,jl=209,Jl=210,Ql=211,th=212,eh=213,nh=214,Ma=0,Sa=1,ba=2,Hi=3,wa=4,Ea=5,Ta=6,Aa=7,qc=0,ih=1,sh=2,In=0,rh=1,ah=2,oh=3,ch=4,lh=5,hh=6,uh=7,$c=300,Wi=301,Xi=302,Ca=303,Ra=304,Er=306,ws=1e3,ri=1001,Pa=1002,$e=1003,dh=1004,Is=1005,Te=1006,Ur=1007,ai=1008,_n=1009,Yc=1010,Zc=1011,Es=1012,co=1013,$n=1014,vn=1015,Un=1016,lo=1017,ho=1018,qi=1020,Kc=35902,jc=1021,Jc=1022,Ze=1023,Qc=1024,tl=1025,Gi=1026,$i=1027,uo=1028,fo=1029,el=1030,po=1031,mo=1033,ur=33776,dr=33777,fr=33778,pr=33779,La=35840,Da=35841,Ia=35842,Ua=35843,Na=36196,Fa=37492,Oa=37496,ka=37808,Ba=37809,za=37810,Ga=37811,Va=37812,Ha=37813,Wa=37814,Xa=37815,qa=37816,$a=37817,Ya=37818,Za=37819,Ka=37820,ja=37821,mr=36492,Ja=36494,Qa=36495,nl=36283,to=36284,eo=36285,no=36286,fh=3200,ph=3201,il=0,mh=1,Ln="",Ae="srgb",Yi="srgb-linear",vr="linear",fe="srgb",yi=7680,Do=519,gh=512,vh=513,xh=514,sl=515,_h=516,yh=517,Mh=518,Sh=519,Io=35044,Uo="300 es",Dn=2e3,xr=2001;class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let No=1234567;const xs=Math.PI/180,Zi=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function go(i,t){return(i%t+t)%t}function bh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wh(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function Eh(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function Th(i,t=1){return t-Math.abs(go(i,t*2)-t)}function Ah(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ch(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ph(i,t){return i+Math.random()*(t-i)}function Lh(i){return i*(.5-Math.random())}function Dh(i){i!==void 0&&(No=i);let t=No+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ih(i){return i*xs}function Uh(i){return i*Zi}function Nh(i){return(i&i-1)===0&&i!==0}function Fh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),p=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*f,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const tn={DEG2RAD:xs,RAD2DEG:Zi,generateUUID:ui,clamp:ee,euclideanModulo:go,mapLinear:bh,inverseLerp:wh,lerp:_s,damp:Eh,pingpong:Th,smoothstep:Ah,smootherstep:Ch,randInt:Rh,randFloat:Ph,randFloatSpread:Lh,seededRandom:Dh,degToRad:Ih,radToDeg:Uh,isPowerOfTwo:Nh,ceilPowerOfTwo:Fh,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:kh,normalize:Xe,denormalize:Fi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,s,r,a,o,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],m=n[8],v=s[0],g=s[3],u=s[6],E=s[1],x=s[4],_=s[7],N=s[2],A=s[5],S=s[8];return r[0]=a*v+o*E+c*N,r[3]=a*g+o*x+c*A,r[6]=a*u+o*_+c*S,r[1]=l*v+h*E+f*N,r[4]=l*g+h*x+f*A,r[7]=l*u+h*_+f*S,r[2]=p*v+d*E+m*N,r[5]=p*g+d*x+m*A,r[8]=p*u+d*_+m*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,p=o*c-h*r,d=l*r-a*c,m=e*f+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nr.makeScale(t,e)),this}rotate(t){return this.premultiply(Nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nr=new Qt;function rl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){const i=_r("canvas");return i.style.display="block",i}const Fo={};function Oi(i){i in Fo||(Fo[i]=!0,console.warn(i))}function zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oo=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ko=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hh(){const i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?vr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:Oo,fromXYZ:ko,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Oo,fromXYZ:ko,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}const ce=Hh();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class Wh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=_r("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xh=0;class al{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fr(s[a].image)):r.push(Fr(s[a]))}else r=Fr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qh=0;class He extends Qi{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=ri,s=ri,r=Te,a=ai,o=Ze,c=_n,l=He.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ui(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=$c;He.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],m=c[9],v=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,N=(u+1)/2,A=(h+p)/4,S=(f+v)/4,D=(m+g)/4;return x>_&&x>N?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=S/n):_>N?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=S/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-v)/E,this.z=(p-h)/E,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new al(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ol extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const p=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||c!==p||l!==d||h!==m){let g=1-o;const u=c*p+l*d+h*m+f*v,E=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const N=Math.sqrt(x),A=Math.atan2(N,u*E);g=Math.sin(g*A)/N,o=Math.sin(o*A)/N}const _=o*E;if(c=c*g+p*_,l=l*g+d*_,h=h*g+m*_,f=f*g+v*_,g===1-o){const N=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=N,l*=N,h*=N,f*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*d-l*p,t[e+1]=c*m+h*p+l*f-o*d,t[e+2]=l*m+h*d+o*p-c*f,t[e+3]=h*m-o*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),p=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=p*h*f+l*d*m,this._y=l*d*f-p*h*m,this._z=l*h*m+p*d*f,this._w=l*h*f-p*d*m;break;case"YXZ":this._x=p*h*f+l*d*m,this._y=l*d*f-p*h*m,this._z=l*h*m-p*d*f,this._w=l*h*f+p*d*m;break;case"ZXY":this._x=p*h*f-l*d*m,this._y=l*d*f+p*h*m,this._z=l*h*m+p*d*f,this._w=l*h*f-p*d*m;break;case"ZYX":this._x=p*h*f-l*d*m,this._y=l*d*f+p*h*m,this._z=l*h*m-p*d*f,this._w=l*h*f+p*d*m;break;case"YZX":this._x=p*h*f+l*d*m,this._y=l*d*f+p*h*m,this._z=l*h*m-p*d*f,this._w=l*h*f-p*d*m;break;case"XZY":this._x=p*h*f-l*d*m,this._y=l*d*f-p*h*m,this._z=l*h*m+p*d*f,this._w=l*h*f+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new y,Bo=new ts;class di{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ns.subVectors(this.max,os),Si.subVectors(t.a,os),bi.subVectors(t.b,os),wi.subVectors(t.c,os),kn.subVectors(bi,Si),Bn.subVectors(wi,bi),Kn.subVectors(Si,wi);let e=[0,-kn.z,kn.y,0,-Bn.z,Bn.y,0,-Kn.z,Kn.y,kn.z,0,-kn.x,Bn.z,0,-Bn.x,Kn.z,0,-Kn.x,-kn.y,kn.x,0,-Bn.y,Bn.x,0,-Kn.y,Kn.x,0];return!kr(e,Si,bi,wi,Ns)||(e=[1,0,0,0,1,0,0,0,1],!kr(e,Si,bi,wi,Ns))?!1:(Fs.crossVectors(kn,Bn),e=[Fs.x,Fs.y,Fs.z],kr(e,Si,bi,wi,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new y,new y,new y,new y,new y,new y,new y,new y],cn=new y,Us=new di,Si=new y,bi=new y,wi=new y,kn=new y,Bn=new y,Kn=new y,os=new y,Ns=new y,Fs=new y,jn=new y;function kr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Zh=new di,cs=new y,Br=new y;class fi{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Br)),this.expandByPoint(cs.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new y,zr=new y,Os=new y,zn=new y,Gr=new y,ks=new y,Vr=new y;class vo{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zr.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(zr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=zn.dot(this.direction),c=-zn.dot(Os),l=zn.lengthSq(),h=Math.abs(1-a*a);let f,p,d,m;if(h>0)if(f=a*c-o,p=a*o-c,m=r*h,f>=0)if(p>=-m)if(p<=m){const v=1/h;f*=v,p*=v,d=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;else p<=-m?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=m?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zr).addScaledVector(Os,p),d}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){Gr.subVectors(e,t),ks.subVectors(n,t),Vr.crossVectors(Gr,ks);let a=this.direction.dot(Vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,t);const c=o*this.direction.dot(ks.crossVectors(zn,ks));if(c<0)return null;const l=o*this.direction.dot(Gr.cross(zn));if(l<0||c+l>a)return null;const h=-o*zn.dot(Vr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,s,r,a,o,c,l,h,f,p,d,m,v,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,p,d,m,v,g)}set(t,e,n,s,r,a,o,c,l,h,f,p,d,m,v,g){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=m,u[11]=v,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=a*h,d=a*f,m=o*h,v=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=p-v*l,e[9]=-o*c,e[2]=v-p*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*h,d=c*f,m=l*h,v=l*f;e[0]=p+v*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*h,d=c*f,m=l*h,v=l*f;e[0]=p-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*h,d=a*f,m=o*h,v=o*f;e[0]=c*h,e[4]=m*l-d,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-p*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+m,e[10]=p-v*f}else if(t.order==="XZY"){const p=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kh,t,jh)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Gn.crossVectors(n,je),Gn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Gn.crossVectors(n,je)),Gn.normalize(),Bs.crossVectors(je,Gn),s[0]=Gn.x,s[4]=Bs.x,s[8]=je.x,s[1]=Gn.y,s[5]=Bs.y,s[9]=je.y,s[2]=Gn.z,s[6]=Bs.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],m=n[2],v=n[6],g=n[10],u=n[14],E=n[3],x=n[7],_=n[11],N=n[15],A=s[0],S=s[4],D=s[8],w=s[12],M=s[1],P=s[5],V=s[9],k=s[13],X=s[2],Y=s[6],H=s[10],J=s[14],q=s[3],pt=s[7],ut=s[11],wt=s[15];return r[0]=a*A+o*M+c*X+l*q,r[4]=a*S+o*P+c*Y+l*pt,r[8]=a*D+o*V+c*H+l*ut,r[12]=a*w+o*k+c*J+l*wt,r[1]=h*A+f*M+p*X+d*q,r[5]=h*S+f*P+p*Y+d*pt,r[9]=h*D+f*V+p*H+d*ut,r[13]=h*w+f*k+p*J+d*wt,r[2]=m*A+v*M+g*X+u*q,r[6]=m*S+v*P+g*Y+u*pt,r[10]=m*D+v*V+g*H+u*ut,r[14]=m*w+v*k+g*J+u*wt,r[3]=E*A+x*M+_*X+N*q,r[7]=E*S+x*P+_*Y+N*pt,r[11]=E*D+x*V+_*H+N*ut,r[15]=E*w+x*k+_*J+N*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],m=t[3],v=t[7],g=t[11],u=t[15];return m*(+r*c*f-s*l*f-r*o*p+n*l*p+s*o*d-n*c*d)+v*(+e*c*d-e*l*p+r*a*p-s*a*d+s*l*h-r*c*h)+g*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+u*(-s*o*h-e*c*f+e*o*p+s*a*f-n*a*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],m=t[12],v=t[13],g=t[14],u=t[15],E=f*g*l-v*p*l+v*c*d-o*g*d-f*c*u+o*p*u,x=m*p*l-h*g*l-m*c*d+a*g*d+h*c*u-a*p*u,_=h*v*l-m*f*l+m*o*d-a*v*d-h*o*u+a*f*u,N=m*f*c-h*v*c-m*o*p+a*v*p+h*o*g-a*f*g,A=e*E+n*x+s*_+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/A;return t[0]=E*S,t[1]=(v*p*r-f*g*r-v*s*d+n*g*d+f*s*u-n*p*u)*S,t[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*u+n*c*u)*S,t[3]=(f*c*r-o*p*r-f*s*l+n*p*l+o*s*d-n*c*d)*S,t[4]=x*S,t[5]=(h*g*r-m*p*r+m*s*d-e*g*d-h*s*u+e*p*u)*S,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*u-e*c*u)*S,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*d+e*c*d)*S,t[8]=_*S,t[9]=(m*f*r-h*v*r-m*n*d+e*v*d+h*n*u-e*f*u)*S,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*u+e*o*u)*S,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*S,t[12]=N*S,t[13]=(h*v*s-m*f*s+m*n*p-e*v*p-h*n*g+e*f*g)*S,t[14]=(m*o*s-a*v*s-m*n*c+e*v*c+a*n*g-e*o*g)*S,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*p+e*o*p)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,p=r*l,d=r*h,m=r*f,v=a*h,g=a*f,u=o*f,E=c*l,x=c*h,_=c*f,N=n.x,A=n.y,S=n.z;return s[0]=(1-(v+u))*N,s[1]=(d+_)*N,s[2]=(m-x)*N,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(p+u))*A,s[6]=(g+E)*A,s[7]=0,s[8]=(m+x)*S,s[9]=(g-E)*S,s[10]=(1-(p+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ei.set(s[0],s[1],s[2]).length();const a=Ei.set(s[4],s[5],s[6]).length(),o=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const l=1/r,h=1/a,f=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,e.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Dn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s);let d,m;if(o===Dn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),p=(e+t)*l,d=(n+s)*h;let m,v;if(o===Dn)m=(a+r)*f,v=-2*f;else if(o===xr)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new y,ln=new ae,Kh=new y(0,0,0),jh=new y(1,1,1),Gn=new y,Bs=new y,je=new y,zo=new ae,Go=new ts;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Go.setFromEuler(this),this.setFromQuaternion(Go,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jh=0;const Vo=new y,Ti=new ts,Tn=new ae,zs=new y,ls=new y,Qh=new y,tu=new ts,Ho=new y(1,0,0),Wo=new y(0,1,0),Xo=new y(0,0,1),qo={type:"added"},eu={type:"removed"},Ai={type:"childadded",child:null},Hr={type:"childremoved",child:null};class ye extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new y,e=new fn,n=new ts,s=new y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Ho,t)}rotateY(t){return this.rotateOnAxis(Wo,t)}rotateZ(t){return this.rotateOnAxis(Xo,t)}translateOnAxis(t,e){return Vo.copy(t).applyQuaternion(this.quaternion),this.position.add(Vo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ho,t)}translateY(t){return this.translateOnAxis(Wo,t)}translateZ(t){return this.translateOnAxis(Xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zs.copy(t):zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ls,zs,this.up):Tn.lookAt(zs,ls,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qo),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eu),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qo),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new y(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new y,An=new y,Wr=new y,Cn=new y,Ci=new y,Ri=new y,$o=new y,Xr=new y,qr=new y,$r=new y,Yr=new ue,Zr=new ue,Kr=new ue;class dn{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),An.subVectors(n,e),Wr.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(An),c=hn.dot(Wr),l=An.dot(An),h=An.dot(Wr),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(l*c-o*h)*p,m=(a*h-o*c)*p;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(a,Cn.y),c.addScaledVector(o,Cn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yr.setScalar(0),Zr.setScalar(0),Kr.setScalar(0),Yr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Kr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yr,r.x),a.addScaledVector(Zr,r.y),a.addScaledVector(Kr,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),An.subVectors(t,e),hn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ci.subVectors(s,n),Ri.subVectors(r,n),Xr.subVectors(t,n);const c=Ci.dot(Xr),l=Ri.dot(Xr);if(c<=0&&l<=0)return e.copy(n);qr.subVectors(t,s);const h=Ci.dot(qr),f=Ri.dot(qr);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ci,a);$r.subVectors(t,r);const d=Ci.dot($r),m=Ri.dot($r);if(m>=0&&d<=m)return e.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ri,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return $o.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector($o,o);const u=1/(g+v+p);return a=v*u,o=p*u,e.copy(n).addScaledVector(Ci,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=go(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jr(a,r,t+1/3),this.g=jr(a,r,t),this.b=jr(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=ll[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ce.fromWorkingColorSpace(ke.copy(this),t),Math.round(ee(ke.r*255,0,255))*65536+Math.round(ee(ke.g*255,0,255))*256+Math.round(ee(ke.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ae){ce.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Gs);const n=_s(Vn.h,Gs.h,e),s=_s(Vn.s,Gs.s,e),r=_s(Vn.l,Gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Rt;Rt.NAMES=ll;let nu=0;class pi extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Do,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Do&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pn extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new y,Vs=new at;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Io&&(t.usage=this.usage),t}}class hl extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ul extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let iu=0;const nn=new ae,Jr=new ye,Pi=new y,Je=new di,hs=new di,De=new y;class ve extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rl(t)?ul:hl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Je.min,hs.min),Je.expandByPoint(De),De.addVectors(Je.max,hs.max),Je.expandByPoint(De)):(Je.expandByPoint(hs.min),Je.expandByPoint(hs.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(Pi.fromBufferAttribute(t,l),De.add(Pi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new y,c[D]=new y;const l=new y,h=new y,f=new y,p=new at,d=new at,m=new at,v=new y,g=new y;function u(D,w,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),p.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(p),m.sub(p);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),o[D].add(v),o[w].add(v),o[M].add(v),c[D].add(g),c[w].add(g),c[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,w=E.length;D<w;++D){const M=E[D],P=M.start,V=M.count;for(let k=P,X=P+V;k<X;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new y,_=new y,N=new y,A=new y;function S(D){N.fromBufferAttribute(s,D),A.copy(N);const w=o[D];x.copy(w),x.sub(N.multiplyScalar(N.dot(w))).normalize(),_.crossVectors(A,w);const P=_.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,P)}for(let D=0,w=E.length;D<w;++D){const M=E[D],P=M.start,V=M.count;for(let k=P,X=P+V;k<X;k+=3)S(t.getX(k+0)),S(t.getX(k+1)),S(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new y,r=new y,a=new y,o=new y,c=new y,l=new y,h=new y,f=new y;if(t)for(let p=0,d=t.count;p<d;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,p=new l.constructor(c.length*h);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let u=0;u<h;u++)p[m++]=l[d++]}return new Ge(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yo=new ae,Jn=new vo,Hs=new fi,Zo=new y,Ws=new y,Xs=new y,qs=new y,Qr=new y,$s=new y,Ko=new y,Ys=new y;class Nt extends ye{constructor(t=new ve,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(Qr.fromBufferAttribute(f,t),a?$s.addScaledVector(Qr,h):$s.addScaledVector(Qr.sub(e),h))}e.add($s)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(Hs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Hs,Zo)===null||Jn.origin.distanceToSquared(Zo)>(t.far-t.near)**2))&&(Yo.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(Yo),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){const g=p[m],u=a[g.materialIndex],E=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=E,N=x;_<N;_+=3){const A=o.getX(_),S=o.getX(_+1),D=o.getX(_+2);s=Zs(this,u,t,n,l,h,f,A,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,u=v;g<u;g+=3){const E=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=Zs(this,a,t,n,l,h,f,E,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){const g=p[m],u=a[g.materialIndex],E=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=E,N=x;_<N;_+=3){const A=_,S=_+1,D=_+2;s=Zs(this,u,t,n,l,h,f,A,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,u=v;g<u;g+=3){const E=g,x=g+1,_=g+2;s=Zs(this,a,t,n,l,h,f,E,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function su(i,t,e,n,s,r,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===qn,o),c===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:i}}function Zs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ws),i.getVertexPosition(c,Xs),i.getVertexPosition(l,qs);const h=su(i,t,e,n,Ws,Xs,qs,Ko);if(h){const f=new y;dn.getBarycoord(Ko,Ws,Xs,qs,f),s&&(h.uv=dn.getInterpolatedAttribute(s,o,c,l,f,new at)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,c,l,f,new at)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,c,l,f,new y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new y,materialIndex:0};dn.getNormal(Ws,Xs,qs,p.normal),h.face=p,h.barycoord=f}return h}class ge extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let p=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function m(v,g,u,E,x,_,N,A,S,D,w){const M=_/S,P=N/D,V=_/2,k=N/2,X=A/2,Y=S+1,H=D+1;let J=0,q=0;const pt=new y;for(let ut=0;ut<H;ut++){const wt=ut*P-k;for(let Xt=0;Xt<Y;Xt++){const ne=Xt*M-V;pt[v]=ne*E,pt[g]=wt*x,pt[u]=X,l.push(pt.x,pt.y,pt.z),pt[v]=0,pt[g]=0,pt[u]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),f.push(Xt/S),f.push(1-ut/D),J+=1}}for(let ut=0;ut<D;ut++)for(let wt=0;wt<S;wt++){const Xt=p+wt+Y*ut,ne=p+wt+Y*(ut+1),j=p+(wt+1)+Y*(ut+1),ht=p+(wt+1)+Y*ut;c.push(Xt,ne,ht),c.push(ne,j,ht),q+=6}o.addGroup(d,q,w),d+=q,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function ru(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const au={clone:Ki,merge:qe};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fl extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new y,jo=new at,Jo=new at;class Ne extends fl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,jo,Jo),e.subVectors(Jo,jo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class lu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ne(Li,Di,t,e);s.layers=this.layers,this.add(s);const r=new Ne(Li,Di,t,e);r.layers=this.layers,this.add(r);const a=new Ne(Li,Di,t,e);a.layers=this.layers,this.add(a);const o=new Ne(Li,Di,t,e);o.layers=this.layers,this.add(o);const c=new Ne(Li,Di,t,e);c.layers=this.layers,this.add(c);const l=new Ne(Li,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class pl extends He{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hu extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Te}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Xn});r.uniforms.tEquirect.value=e;const a=new Nt(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Te),new lu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Tr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new Tr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rs extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu extends He{constructor(t=null,e=1,n=1,s,r,a,o,c,l=$e,h=$e,f,p){super(null,a,o,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qo extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new ae,tc=new ae,Ks=[],ec=new di,du=new ae,us=new Nt,ds=new fi;class ta extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,du)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),ec.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),ds.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ii),tc.multiplyMatrices(n,Ii),us.matrixWorld=tc,us.raycast(t,Ks);for(let a=0,o=Ks.length;a<o;a++){const c=Ks[a];c.instanceId=r,c.object=this,e.push(c)}Ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(s*this.count),s,this.count,uo,vn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ea=new y,fu=new y,pu=new Qt;class Wn{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ea.subVectors(n,e).cross(fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pu.getNormalMatrix(t),s=this.coplanarPoint(ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new fi,js=new y;class xo{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],p=s[7],d=s[8],m=s[9],v=s[10],g=s[11],u=s[12],E=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,p-l,g-d,_-u).normalize(),n[1].setComponents(c+r,p+l,g+d,_+u).normalize(),n[2].setComponents(c+a,p+h,g+m,_+E).normalize(),n[3].setComponents(c-a,p-h,g-m,_-E).normalize(),n[4].setComponents(c-o,p-f,g-v,_-x).normalize(),e===Dn)n[5].setComponents(c+o,p+f,g+v,_+x).normalize();else if(e===xr)n[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ml extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yr=new y,Mr=new y,nc=new ae,fs=new vo,Js=new fi,na=new y,ic=new y;class mu extends ye{constructor(t=new ve,e=new ml){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yr.fromBufferAttribute(e,s-1),Mr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yr.distanceTo(Mr);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;nc.copy(s).invert(),fs.copy(t.ray).applyMatrix4(nc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const u=h.getX(v),E=h.getX(v+1),x=Qs(this,t,fs,c,u,E);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),u=Qs(this,t,fs,c,v,g);u&&e.push(u)}}else{const d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const u=Qs(this,t,fs,c,v,v+1);u&&e.push(u)}if(this.isLineLoop){const v=Qs(this,t,fs,c,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qs(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,s),Mr.fromBufferAttribute(a,r),e.distanceSqToSegment(yr,Mr,na,ic)>n)return;na.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(na);if(!(c<t.near||c>t.far))return{distance:c,point:ic.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const sc=new y,rc=new y;class gu extends mu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)sc.fromBufferAttribute(e,s),rc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sc.distanceTo(rc);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gl extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ac=new ae,io=new vo,tr=new fi,er=new y;class vl extends ye{constructor(t=new ve,e=new gl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;ac.copy(s).invert(),io.copy(t.ray).applyMatrix4(ac);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=p,v=d;m<v;m++){const g=l.getX(m);er.fromBufferAttribute(f,g),oc(er,g,c,s,t,e,this)}}else{const p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=p,v=d;m<v;m++)er.fromBufferAttribute(f,m),oc(er,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oc(i,t,e,n,s,r,a){const o=io.distanceSqToPoint(i);if(o<e){const c=new y;io.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ze extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}class xn extends He{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _o extends He{constructor(t,e,n,s,r,a,o,c,l,h=Gi){if(h!==Gi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=$n),n===void 0&&h===$i&&(n=qi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new at:new y);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new y,s=[],r=[],a=[],o=new y,c=new ae;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new y)}r[0]=new y,a[0]=new y;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yo extends yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vu extends yo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Mo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;p*=h,d*=h,s(a,o,p,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const nr=new y,ia=new Mo,sa=new Mo,ra=new Mo;class un extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),l=nr);const f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ia.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,m,v,g),sa.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,m,v,g),ra.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),sa.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),ra.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(ia.calc(c),sa.calc(c),ra.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function xu(i,t){const e=1-i;return e*e*t}function _u(i,t){return 2*(1-i)*i*t}function yu(i,t){return i*i*t}function ys(i,t,e,n){return xu(i,t)+_u(i,e)+yu(i,n)}function Mu(i,t){const e=1-i;return e*e*e*t}function Su(i,t){const e=1-i;return 3*e*e*i*t}function bu(i,t){return 3*(1-i)*i*i*t}function wu(i,t){return i*i*i*t}function Ms(i,t,e,n,s){return Mu(i,t)+Su(i,e)+bu(i,n)+wu(i,s)}class xl extends yn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ms(t,s.x,r.x,a.x,o.x),Ms(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends yn{constructor(t=new y,e=new y,n=new y,s=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new y){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ms(t,s.x,r.x,a.x,o.x),Ms(t,s.y,r.y,a.y,o.y),Ms(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _l extends yn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yl extends yn{constructor(t=new y,e=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ml extends yn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ys(t,s.x,r.x,a.x),ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sl extends yn{constructor(t=new y,e=new y,n=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new y){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ys(t,s.x,r.x,a.x),ys(t,s.y,r.y,a.y),ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bl extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(cc(o,c.x,l.x,h.x,f.x),cc(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Sr=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:un,CubicBezierCurve:xl,CubicBezierCurve3:Eu,EllipseCurve:yo,LineCurve:_l,LineCurve3:yl,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:Sl,SplineCurve:bl});class Tu extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Sr[s.type]().fromJSON(s))}return this}}class lc extends Tu{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _l(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ml(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new xl(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new yo(t,e,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class br extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,f=new y,p=new at,d=new y,m=new y,v=new y;let g=0,u=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,d.x=u*1,d.y=-g,d.z=u*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,d.x=u*1,d.y=-g,d.z=u*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let E=0;E<=e;E++){const x=n+E*h*s,_=Math.sin(x),N=Math.cos(x);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*N,a.push(f.x,f.y,f.z),p.x=E/e,p.y=A/(t.length-1),o.push(p.x,p.y);const S=c[3*A+0]*_,D=c[3*A+1],w=c[3*A+0]*N;l.push(S,D,w)}}for(let E=0;E<e;E++)for(let x=0;x<t.length-1;x++){const _=x+E*t.length,N=_,A=_+t.length,S=_+t.length+1,D=_+1;r.push(N,A,D),r.push(S,D,A)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.points,t.segments,t.phiStart,t.phiLength)}}class ji extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new y,h=new at;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],d=[];let m=0;const v=[],g=n/2;let u=0;E(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(d,2));function E(){const _=new y,N=new y;let A=0;const S=(e-t)/n;for(let D=0;D<=r;D++){const w=[],M=D/r,P=M*(e-t)+t;for(let V=0;V<=s;V++){const k=V/s,X=k*c+o,Y=Math.sin(X),H=Math.cos(X);N.x=P*Y,N.y=-M*n+g,N.z=P*H,f.push(N.x,N.y,N.z),_.set(Y,S,H).normalize(),p.push(_.x,_.y,_.z),d.push(k,1-M),w.push(m++)}v.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const M=v[w][D],P=v[w+1][D],V=v[w+1][D+1],k=v[w][D+1];(t>0||w!==0)&&(h.push(M,P,k),A+=3),(e>0||w!==r-1)&&(h.push(P,V,k),A+=3)}l.addGroup(u,A,0),u+=A}function x(_){const N=m,A=new at,S=new y;let D=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),m++;const P=m;for(let V=0;V<=s;V++){const X=V/s*c+o,Y=Math.cos(X),H=Math.sin(X);S.x=w*H,S.y=g*M,S.z=w*Y,f.push(S.x,S.y,S.z),p.push(0,M,0),A.x=Y*.5+.5,A.y=H*.5*M+.5,d.push(A.x,A.y),m++}for(let V=0;V<s;V++){const k=N+V,X=P+V;_===!0?h.push(X,X+1,k):h.push(X+1,X,k),D+=3}l.addGroup(u,D,_===!0?1:2),u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ps extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ps(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gs extends lc{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new lc().fromJSON(s))}return this}}const Au={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=wl(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,p,d;if(n&&(r=Du(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)f=i[m],p=i[m+1],f<o&&(o=f),p<c&&(c=p),f>l&&(l=f),p>h&&(h=p);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Ts(r,a,e,o,c,d,0),a}};function wl(i,t,e,n,s){let r,a;if(s===Hu(i,t,e,n)>0)for(r=t;r<e;r+=n)a=hc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=hc(r,i[r],i[r+1],a);return a&&Ar(a,a.next)&&(Cs(a),a=a.next),a}function hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||_e(e.prev,e,e.next)===0)){if(Cs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ts(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ou(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ru(i,n,s,r):Cu(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Cs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Pu(hi(i),t,e),Ts(i,t,e,n,s,r,2)):a===2&&Lu(i,t,e,n,s,r):Ts(hi(i),t,e,n,s,r,1);break}}}function Cu(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,p=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=f&&m.y<=d&&ki(s,o,r,c,a,l,m.x,m.y)&&_e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ru(i,t,e,n){const s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,p=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<f?h<p?h:p:f<p?f:p,v=o>c?o>l?o:l:c>l?c:l,g=h>f?h>p?h:p:f>p?f:p,u=so(d,m,t,e,n),E=so(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=u&&_&&_.z<=E;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ki(o,h,c,f,l,p,x.x,x.y)&&_e(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ki(o,h,c,f,l,p,_.x,_.y)&&_e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=u;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ki(o,h,c,f,l,p,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=E;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ki(o,h,c,f,l,p,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pu(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ar(s,r)&&El(s,n,n.next,r)&&As(s,r)&&As(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cs(n),Cs(n.next),n=i=r),n=n.next}while(n!==i);return hi(n)}function Lu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zu(a,o)){let c=Tl(a,o);a=hi(a,a.next),c=hi(c,c.next),Ts(a,t,e,n,s,r,0),Ts(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Du(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=wl(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Bu(l));for(s.sort(Iu),r=0;r<s.length;r++)e=Uu(s[r],e);return e}function Iu(i,t){return i.x-t.x}function Uu(i,t){const e=Nu(i,t);if(!e)return t;const n=Tl(e,i);return hi(n,n.next),hi(e,e.next)}function Nu(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ki(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),As(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Fu(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Fu(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Ou(i,t,e,n){let s=i;do s.z===0&&(s.z=so(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ku(s)}function ku(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function so(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function zu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gu(i,t)&&(As(i,t)&&As(t,i)&&Vu(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Ar(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function El(i,t,e,n){const s=sr(_e(i,t,e)),r=sr(_e(i,t,n)),a=sr(_e(e,n,i)),o=sr(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&ir(i,e,t)||r===0&&ir(i,n,t)||a===0&&ir(e,i,n)||o===0&&ir(e,t,n))}function ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sr(i){return i>0?1:i<0?-1:0}function Gu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&El(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function As(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Vu(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tl(i,t){const e=new ro(i.i,i.x,i.y),n=new ro(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hc(i,t,e,n){const s=new ro(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ro(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ss{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ss.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];uc(t),dc(n,t);let a=t.length;e.forEach(uc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,dc(n,e[c]);const o=Au.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function uc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Bi extends ve{constructor(t=new gs([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Wu;let x,_=!1,N,A,S,D;u&&(x=u.getSpacedPoints(h),_=!0,p=!1,N=u.computeFrenetFrames(h,!1),A=new y,S=new y,D=new y),p||(g=0,d=0,m=0,v=0);const w=o.extractPoints(l);let M=w.shape;const P=w.holes;if(!Ss.isClockWise(M)){M=M.reverse();for(let et=0,lt=P.length;et<lt;et++){const R=P[et];Ss.isClockWise(R)&&(P[et]=R.reverse())}}const k=Ss.triangulateShape(M,P),X=M;for(let et=0,lt=P.length;et<lt;et++){const R=P[et];M=M.concat(R)}function Y(et,lt,R){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(lt,R)}const H=M.length,J=k.length;function q(et,lt,R){let St,ot,Tt;const dt=et.x-lt.x,Gt=et.y-lt.y,_t=R.x-et.x,C=R.y-et.y,b=dt*dt+Gt*Gt,I=dt*C-Gt*_t;if(Math.abs(I)>Number.EPSILON){const G=Math.sqrt(b),K=Math.sqrt(_t*_t+C*C),Z=lt.x-Gt/G,vt=lt.y+dt/G,nt=R.x-C/K,Mt=R.y+_t/K,Yt=((nt-Z)*C-(Mt-vt)*_t)/(dt*C-Gt*_t);St=Z+dt*Yt-et.x,ot=vt+Gt*Yt-et.y;const Q=St*St+ot*ot;if(Q<=2)return new at(St,ot);Tt=Math.sqrt(Q/2)}else{let G=!1;dt>Number.EPSILON?_t>Number.EPSILON&&(G=!0):dt<-Number.EPSILON?_t<-Number.EPSILON&&(G=!0):Math.sign(Gt)===Math.sign(C)&&(G=!0),G?(St=-Gt,ot=dt,Tt=Math.sqrt(b)):(St=dt,ot=Gt,Tt=Math.sqrt(b/2))}return new at(St/Tt,ot/Tt)}const pt=[];for(let et=0,lt=X.length,R=lt-1,St=et+1;et<lt;et++,R++,St++)R===lt&&(R=0),St===lt&&(St=0),pt[et]=q(X[et],X[R],X[St]);const ut=[];let wt,Xt=pt.concat();for(let et=0,lt=P.length;et<lt;et++){const R=P[et];wt=[];for(let St=0,ot=R.length,Tt=ot-1,dt=St+1;St<ot;St++,Tt++,dt++)Tt===ot&&(Tt=0),dt===ot&&(dt=0),wt[St]=q(R[St],R[Tt],R[dt]);ut.push(wt),Xt=Xt.concat(wt)}for(let et=0;et<g;et++){const lt=et/g,R=d*Math.cos(lt*Math.PI/2),St=m*Math.sin(lt*Math.PI/2)+v;for(let ot=0,Tt=X.length;ot<Tt;ot++){const dt=Y(X[ot],pt[ot],St);mt(dt.x,dt.y,-R)}for(let ot=0,Tt=P.length;ot<Tt;ot++){const dt=P[ot];wt=ut[ot];for(let Gt=0,_t=dt.length;Gt<_t;Gt++){const C=Y(dt[Gt],wt[Gt],St);mt(C.x,C.y,-R)}}}const ne=m+v;for(let et=0;et<H;et++){const lt=p?Y(M[et],Xt[et],ne):M[et];_?(S.copy(N.normals[0]).multiplyScalar(lt.x),A.copy(N.binormals[0]).multiplyScalar(lt.y),D.copy(x[0]).add(S).add(A),mt(D.x,D.y,D.z)):mt(lt.x,lt.y,0)}for(let et=1;et<=h;et++)for(let lt=0;lt<H;lt++){const R=p?Y(M[lt],Xt[lt],ne):M[lt];_?(S.copy(N.normals[et]).multiplyScalar(R.x),A.copy(N.binormals[et]).multiplyScalar(R.y),D.copy(x[et]).add(S).add(A),mt(D.x,D.y,D.z)):mt(R.x,R.y,f/h*et)}for(let et=g-1;et>=0;et--){const lt=et/g,R=d*Math.cos(lt*Math.PI/2),St=m*Math.sin(lt*Math.PI/2)+v;for(let ot=0,Tt=X.length;ot<Tt;ot++){const dt=Y(X[ot],pt[ot],St);mt(dt.x,dt.y,f+R)}for(let ot=0,Tt=P.length;ot<Tt;ot++){const dt=P[ot];wt=ut[ot];for(let Gt=0,_t=dt.length;Gt<_t;Gt++){const C=Y(dt[Gt],wt[Gt],St);_?mt(C.x,C.y+x[h-1].y,x[h-1].x+R):mt(C.x,C.y,f+R)}}}j(),ht();function j(){const et=s.length/3;if(p){let lt=0,R=H*lt;for(let St=0;St<J;St++){const ot=k[St];Ut(ot[2]+R,ot[1]+R,ot[0]+R)}lt=h+g*2,R=H*lt;for(let St=0;St<J;St++){const ot=k[St];Ut(ot[0]+R,ot[1]+R,ot[2]+R)}}else{for(let lt=0;lt<J;lt++){const R=k[lt];Ut(R[2],R[1],R[0])}for(let lt=0;lt<J;lt++){const R=k[lt];Ut(R[0]+H*h,R[1]+H*h,R[2]+H*h)}}n.addGroup(et,s.length/3-et,0)}function ht(){const et=s.length/3;let lt=0;Et(X,lt),lt+=X.length;for(let R=0,St=P.length;R<St;R++){const ot=P[R];Et(ot,lt),lt+=ot.length}n.addGroup(et,s.length/3-et,1)}function Et(et,lt){let R=et.length;for(;--R>=0;){const St=R;let ot=R-1;ot<0&&(ot=et.length-1);for(let Tt=0,dt=h+g*2;Tt<dt;Tt++){const Gt=H*Tt,_t=H*(Tt+1),C=lt+St+Gt,b=lt+ot+Gt,I=lt+ot+_t,G=lt+St+_t;zt(C,b,I,G)}}}function mt(et,lt,R){c.push(et),c.push(lt),c.push(R)}function Ut(et,lt,R){Ot(et),Ot(lt),Ot(R);const St=s.length/3,ot=E.generateTopUV(n,s,St-3,St-2,St-1);Jt(ot[0]),Jt(ot[1]),Jt(ot[2])}function zt(et,lt,R,St){Ot(et),Ot(lt),Ot(St),Ot(lt),Ot(R),Ot(St);const ot=s.length/3,Tt=E.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Jt(Tt[0]),Jt(Tt[1]),Jt(Tt[3]),Jt(Tt[1]),Jt(Tt[2]),Jt(Tt[3])}function Ot(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Jt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sr[s.type]().fromJSON(s)),new Bi(n,t.options)}}const Wu={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new at(a,1-c),new at(l,1-f),new at(p,1-m),new at(v,1-u)]:[new at(o,1-c),new at(h,1-f),new at(d,1-m),new at(g,1-u)]}};function Xu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qe extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,p=e/c,d=[],m=[],v=[],g=[];for(let u=0;u<h;u++){const E=u*p-a;for(let x=0;x<l;x++){const _=x*f-r;m.push(_,-E,0),v.push(0,0,1),g.push(x/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let E=0;E<o;E++){const x=E+l*u,_=E+l*(u+1),N=E+1+l*(u+1),A=E+1+l*u;d.push(x,_,A),d.push(_,N,A)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ji extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new y,p=new y,d=[],m=[],v=[],g=[];for(let u=0;u<=n;u++){const E=[],x=u/n;let _=0;u===0&&a===0?_=.5/e:u===n&&c===Math.PI&&(_=-.5/e);for(let N=0;N<=e;N++){const A=N/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),g.push(A+_,1-x),E.push(l++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){const x=h[u][E+1],_=h[u][E],N=h[u+1][E],A=h[u+1][E+1];(u!==0||a>0)&&d.push(x,_,A),(u!==n-1||c<Math.PI)&&d.push(_,N,A)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oi extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new y,f=new y,p=new y;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,u=(s+1)*(d-1)+m,E=(s+1)*d+m;a.push(v,g,E),a.push(g,u,E)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sn extends ve{constructor(t=new Sl(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new y,c=new y,l=new at;let h=new y;const f=[],p=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),E(),u()}function g(x){h=t.getPointAt(x/e,h);const _=a.normals[x],N=a.binormals[x];for(let A=0;A<=s;A++){const S=A/s*Math.PI*2,D=Math.sin(S),w=-Math.cos(S);c.x=w*_.x+D*N.x,c.y=w*_.y+D*N.y,c.z=w*_.z+D*N.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function u(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const N=(s+1)*(x-1)+(_-1),A=(s+1)*x+(_-1),S=(s+1)*x+_,D=(s+1)*(x-1)+_;m.push(N,A,D),m.push(A,S,D)}}function E(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sn(new Sr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class re extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qu extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $u extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cr extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Al extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const aa=new ae,fc=new y,pc=new y;class So{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yu extends So{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Zi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class mc extends Cr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const gc=new ae,ps=new y,oa=new y;class Zu extends So{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),oa.copy(n.position),oa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oa),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc)}}class Cl extends Cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bo extends fl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ku extends So{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ju extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ju extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function vc(i,t,e,n){const s=Qu(n);switch(e){case jc:return i*t;case Qc:return i*t;case tl:return i*t*2;case uo:return i*t/s.components*s.byteLength;case fo:return i*t/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case Ze:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case La:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mr:case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nl:case to:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eo:case no:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qu(i){switch(i){case _n:case Yc:return{byteLength:1,components:1};case Es:case Zc:case Un:return{byteLength:2,components:1};case lo:case ho:return{byteLength:2,components:4};case $n:case co:case vn:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function td(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<f.length;d++){const m=f[p],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,f[p]=v)}f.length=p+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Td=`vec3 transformedNormal = objectNormal;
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
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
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
#endif`,Qd=`struct PhysicalMaterial {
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
}`,tf=`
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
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
#endif`,xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,If=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`,xp=`#define LAMBERT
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
}`,_p=`#define MATCAP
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:ad,aomap_fragment:od,aomap_pars_fragment:cd,batching_pars_vertex:ld,batching_vertex:hd,begin_vertex:ud,beginnormal_vertex:dd,bsdfs:fd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:xd,clipping_planes_vertex:_d,color_fragment:yd,color_pars_fragment:Md,color_pars_vertex:Sd,color_vertex:bd,common:wd,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:Td,displacementmap_pars_vertex:Ad,displacementmap_vertex:Cd,emissivemap_fragment:Rd,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Id,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:$d,envmap_vertex:Od,fog_vertex:kd,fog_pars_vertex:Bd,fog_fragment:zd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Yd,lights_toon_pars_fragment:Zd,lights_phong_fragment:Kd,lights_phong_pars_fragment:jd,lights_physical_fragment:Jd,lights_physical_pars_fragment:Qd,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:of,map_fragment:cf,map_pars_fragment:lf,map_particle_fragment:hf,map_particle_pars_fragment:uf,metalnessmap_fragment:df,metalnessmap_pars_fragment:ff,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:vf,morphtarget_vertex:xf,normal_fragment_begin:_f,normal_fragment_maps:yf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:bf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Tf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Cf,opaque_fragment:Rf,packing:Pf,premultiplied_alpha_fragment:Lf,project_vertex:Df,dithering_fragment:If,dithering_pars_fragment:Uf,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:kf,shadowmap_vertex:Bf,shadowmask_pars_fragment:zf,skinbase_vertex:Gf,skinning_pars_vertex:Vf,skinning_vertex:Hf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:$f,tonemapping_pars_fragment:Yf,transmission_fragment:Zf,transmission_pars_fragment:Kf,uv_pars_fragment:jf,uv_pars_vertex:Jf,uv_vertex:Qf,worldpos_vertex:tp,background_vert:ep,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:sp,cube_vert:rp,cube_frag:ap,depth_vert:op,depth_frag:cp,distanceRGBA_vert:lp,distanceRGBA_frag:hp,equirect_vert:up,equirect_frag:dp,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:vp,meshlambert_frag:xp,meshmatcap_vert:_p,meshmatcap_frag:yp,meshnormal_vert:Mp,meshnormal_frag:Sp,meshphong_vert:bp,meshphong_frag:wp,meshphysical_vert:Ep,meshphysical_frag:Tp,meshtoon_vert:Ap,meshtoon_frag:Cp,points_vert:Rp,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Ip,sprite_frag:Up},At={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},gn={basic:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:qe([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:qe([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:qe([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:qe([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:qe([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:qe([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:qe([At.common,At.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:qe([At.lights,At.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};gn.physical={uniforms:qe([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const rr={r:0,b:0,g:0},ti=new fn,Np=new ae;function Fp(i,t,e,n,s,r,a){const o=new Rt(0);let c=r===!0?0:1,l,h,f=null,p=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const N=m(x);N===null?u(o,c):N&&N.isColor&&(u(N,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){const N=m(_);N&&(N.isCubeTexture||N.mapping===Er)?(h===void 0&&(h=new Nt(new ge(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ki(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ti.copy(_.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(ti)),h.material.toneMapped=ce.getTransfer(N.colorSpace)!==fe,(f!==N||p!==N.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=N,p=N.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(l===void 0&&(l=new Nt(new Qe(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ki(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=N,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(N.colorSpace)!==fe,N.matrixAutoUpdate===!0&&N.updateMatrix(),l.material.uniforms.uvTransform.value.copy(N.matrix),(f!==N||p!==N.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=N,p=N.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,_){x.getRGB(rr,dl(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,_,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(o,c)},render:v,addToRenderList:g,dispose:E}}function Op(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(M,P,V,k,X){let Y=!1;const H=f(k,V,P);r!==H&&(r=H,l(r.object)),Y=d(M,k,V,X),Y&&m(M,k,V,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(M,P,V,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,V){const k=V.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let Y=X[P.id];Y===void 0&&(Y={},X[P.id]=Y);let H=Y[k];return H===void 0&&(H=p(c()),Y[k]=H),H}function p(M){const P=[],V=[],k=[];for(let X=0;X<e;X++)P[X]=0,V[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,P,V,k){const X=r.attributes,Y=P.attributes;let H=0;const J=V.getAttributes();for(const q in J)if(J[q].location>=0){const ut=X[q];let wt=Y[q];if(wt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(M,P,V,k){const X={},Y=P.attributes;let H=0;const J=V.getAttributes();for(const q in J)if(J[q].location>=0){let ut=Y[q];ut===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));const wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),X[q]=wt,H++}r.attributes=X,r.attributesNum=H,r.index=k}function v(){const M=r.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function g(M){u(M,0)}function u(M,P){const V=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;V[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),X[M]!==P&&(i.vertexAttribDivisor(M,P),X[M]=P)}function E(){const M=r.newAttributes,P=r.enabledAttributes;for(let V=0,k=P.length;V<k;V++)P[V]!==M[V]&&(i.disableVertexAttribArray(V),P[V]=0)}function x(M,P,V,k,X,Y,H){H===!0?i.vertexAttribIPointer(M,P,V,X,Y):i.vertexAttribPointer(M,P,V,k,X,Y)}function _(M,P,V,k){v();const X=k.attributes,Y=V.getAttributes(),H=P.defaultAttributeValues;for(const J in Y){const q=Y[J];if(q.location>=0){let pt=X[J];if(pt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){const ut=pt.normalized,wt=pt.itemSize,Xt=t.get(pt);if(Xt===void 0)continue;const ne=Xt.buffer,j=Xt.type,ht=Xt.bytesPerElement,Et=j===i.INT||j===i.UNSIGNED_INT||pt.gpuType===co;if(pt.isInterleavedBufferAttribute){const mt=pt.data,Ut=mt.stride,zt=pt.offset;if(mt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)u(q.location+Ot,mt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ot=0;Ot<q.locationSize;Ot++)x(q.location+Ot,wt/q.locationSize,j,ut,Ut*ht,(zt+wt/q.locationSize*Ot)*ht,Et)}else{if(pt.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)u(q.location+mt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let mt=0;mt<q.locationSize;mt++)g(q.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let mt=0;mt<q.locationSize;mt++)x(q.location+mt,wt/q.locationSize,j,ut,wt*ht,wt/q.locationSize*mt*ht,Et)}}else if(H!==void 0){const ut=H[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(q.location,ut);break;case 3:i.vertexAttrib3fv(q.location,ut);break;case 4:i.vertexAttrib4fv(q.location,ut);break;default:i.vertexAttrib1fv(q.location,ut)}}}}E()}function N(){D();for(const M in n){const P=n[M];for(const V in P){const k=P[V];for(const X in k)h(k[X].object),delete k[X];delete P[V]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const V in P){const k=P[V];for(const X in k)h(k[X].object),delete k[X];delete P[V]}delete n[M.id]}function S(M){for(const P in n){const V=n[P];if(V[M.id]===void 0)continue;const k=V[M.id];for(const X in k)h(k[X].object),delete k[X];delete V[M.id]}}function D(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function kp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function c(l,h,f,p){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*p[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Ze&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const D=S===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==_n&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==vn&&!D)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:N,maxSamples:A}}function zp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Wn,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const E=r?0:n,x=E*4;let _=u.clippingState||null;c.value=_,_=h(m,p,x,d);for(let N=0;N!==x;++N)_[N]=e[N];u.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const u=d+v*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<u)&&(g=new Float32Array(u));for(let x=0,_=d;x!==v;++x,_+=4)a.copy(f[x]).applyMatrix4(E,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Gp(i){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=Wi:o===Ra&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ca||o===Ra)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new hu(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const zi=4,xc=[.125,.215,.35,.446,.526,.582],si=20,ca=new bo,_c=new Rt;let la=null,ha=0,ua=0,da=!1;const ni=(1+Math.sqrt(5))/2,Ui=1/ni,yc=[new y(-ni,Ui,0),new y(ni,Ui,0),new y(-Ui,0,ni),new y(Ui,0,ni),new y(0,ni,-Ui),new y(0,ni,Ui),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)];class wr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ha,ua),this._renderer.xr.enabled=da,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Te,minFilter:Te,generateMipmaps:!1,type:Un,format:Ze,colorSpace:Yi,depthBuffer:!1},s=Mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(r)),this._blurMaterial=Hp(r,t,e)}return s}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){const o=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(_c),h.toneMapping=In,h.autoClear=!1;const d=new Pn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new Nt(new ge,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(_c),v=!0);for(let u=0;u<6;u++){const E=u%3;E===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):E===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));const x=this._cubeSize;ar(s,E*x,u>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Wi||t.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ar(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yc[(s-r-1)%yc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Nt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*si-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):si;g>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${si}`);const u=[];let E=0;for(let S=0;S<si;++S){const D=S/v,w=Math.exp(-D*D/2);u.push(w),S===0?E+=w:S<g&&(E+=2*w)}for(let S=0;S<u.length;S++)u[S]=u[S]/E;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=m,p.mipInt.value=x-n;const _=this._sizeLods[s],N=3*_*(s>x-zi?s-x+zi:0),A=4*(this._cubeSize-_);ar(e,N,A,3*_,2*_),c.setRenderTarget(e),c.render(f,ca)}}function Vp(i){const t=[],e=[],n=[];let s=i;const r=i-zi+1+xc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-zi?c=xc[a-i+zi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,u=1,E=new Float32Array(v*m*d),x=new Float32Array(g*m*d),_=new Float32Array(u*m*d);for(let A=0;A<d;A++){const S=A%3*2/3-1,D=A>2?0:-1,w=[S,D,0,S+2/3,D,0,S+2/3,D+1,0,S,D,0,S+2/3,D+1,0,S,D+1,0];E.set(w,v*m*A),x.set(p,g*m*A);const M=[A,A,A,A,A,A];_.set(M,u*m*A)}const N=new ve;N.setAttribute("position",new Ge(E,v)),N.setAttribute("uv",new Ge(x,g)),N.setAttribute("faceIndex",new Ge(_,u)),t.push(N),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mc(i,t,e){const n=new rn(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hp(i,t,e){const n=new Float32Array(si),s=new y(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Sc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function bc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function wo(){return`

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
	`}function Wp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ca||c===Ra,h=c===Wi||c===Xi;if(l||h){let f=t.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new wr(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new wr(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Xp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qp(i,t,e,n){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(f){const p=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const E=d.array;v=d.version;for(let x=0,_=E.length;x<_;x+=3){const N=E[x+0],A=E[x+1],S=E[x+2];p.push(N,A,A,S,S,N)}}else if(m!==void 0){const E=m.array;v=m.version;for(let x=0,_=E.length/3-1;x<_;x+=3){const N=x+0,A=x+1,S=x+2;p.push(N,A,A,S,S,N)}}else return;const g=new(rl(p)?ul:hl)(p,1);g.version=v;const u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function $p(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function l(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),e.update(d,n,m))}function h(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let g=0;for(let u=0;u<m;u++)g+=d[u];e.update(g,n,1)}function f(p,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/a,d[u],v[u]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,m);let u=0;for(let E=0;E<m;E++)u+=d[E]*v[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Yp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zp(i,t,e){const n=new WeakMap,s=new ue;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let M=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let N=o.attributes.position.count*_,A=1;N>t.maxTextureSize&&(A=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);const S=new Float32Array(N*A*4*f),D=new ol(S,N,A,f);D.type=vn,D.needsUpdate=!0;const w=_*4;for(let P=0;P<f;P++){const V=u[P],k=E[P],X=x[P],Y=N*A*4*P;for(let H=0;H<V.count;H++){const J=H*w;m===!0&&(s.fromBufferAttribute(V,H),S[Y+J+0]=s.x,S[Y+J+1]=s.y,S[Y+J+2]=s.z,S[Y+J+3]=0),v===!0&&(s.fromBufferAttribute(k,H),S[Y+J+4]=s.x,S[Y+J+5]=s.y,S[Y+J+6]=s.z,S[Y+J+7]=0),g===!0&&(s.fromBufferAttribute(X,H),S[Y+J+8]=s.x,S[Y+J+9]=s.y,S[Y+J+10]=s.z,S[Y+J+11]=X.itemSize===4?s.w:1)}}p={count:f,texture:D,size:new at(N,A)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Kp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Pl=new He,wc=new _o(1,1),Ll=new ol,Dl=new Yh,Il=new pl,Ec=[],Tc=[],Ac=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ec[s];if(r===void 0&&(r=new Float32Array(s),Ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rr(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Rc.set(n),i.uniformMatrix2fv(this.addr,!1,Rc),Le(e,n)}}function nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),Le(e,n)}}function im(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),Le(e,n)}}function sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wc.compareFunction=sl,r=wc):r=Pl,e.setTexture2D(t||r,s)}function fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dl,s)}function pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Il,s)}function mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ll,s)}function gm(i){switch(i){case 5126:return jp;case 35664:return Jp;case 35665:return Qp;case 35666:return tm;case 35674:return em;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return cm;case 36294:return lm;case 36295:return hm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}function vm(i,t){i.uniform1fv(this.addr,t)}function xm(i,t){const e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function _m(i,t){const e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function ym(i,t){const e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function Mm(i,t){const e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sm(i,t){const e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bm(i,t){const e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wm(i,t){i.uniform1iv(this.addr,t)}function Em(i,t){i.uniform2iv(this.addr,t)}function Tm(i,t){i.uniform3iv(this.addr,t)}function Am(i,t){i.uniform4iv(this.addr,t)}function Cm(i,t){i.uniform1uiv(this.addr,t)}function Rm(i,t){i.uniform2uiv(this.addr,t)}function Pm(i,t){i.uniform3uiv(this.addr,t)}function Lm(i,t){i.uniform4uiv(this.addr,t)}function Dm(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pl,r[a])}function Im(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dl,r[a])}function Um(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Il,r[a])}function Nm(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ll,r[a])}function Fm(i){switch(i){case 5126:return vm;case 35664:return xm;case 35665:return _m;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Cm;case 36294:return Rm;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gm(e.type)}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fm(e.type)}}class Bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function zm(i,t,e){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),a=fa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pc(e,l===void 0?new Om(o,i,t):new km(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Bm(o),Pc(e,f)),e=f}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);zm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Gm=37297;let Vm=0;function Hm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Dc=new Qt;function Wm(i){ce._getMatrix(Dc,ce.workingColorSpace,i);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ic(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hm(i.getShaderSource(t),a)}else return s}function Xm(i,t){const e=Wm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qm(i,t){let e;switch(t){case rh:e="Linear";break;case ah:e="Reinhard";break;case oh:e="Cineon";break;case ch:e="ACESFilmic";break;case hh:e="AgX";break;case uh:e="Neutral";break;case lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new y;function $m(){ce.getLuminanceCoefficients(or);const i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Zm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Km(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vs(i){return i!==""}function Uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(i){return i.replace(jm,Qm)}const Jm=new Map;function Qm(i,t){let e=te[t];if(e===void 0){const n=Jm.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ao(e)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(i){return i.replace(t0,e0)}function e0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function r0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qc:t="ENVMAP_BLENDING_MULTIPLY";break;case ih:t="ENVMAP_BLENDING_MIX";break;case sh:t="ENVMAP_BLENDING_ADD";break}return t}function a0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=n0(e),l=i0(e),h=s0(e),f=r0(e),p=a0(e),d=Ym(e),m=Zm(r),v=s.createProgram();let g,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vs).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vs).join(`
`),u.length>0&&(u+=`
`)):(g=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),u=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?te.tonemapping_pars_fragment:"",e.toneMapping!==In?qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Xm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),a=ao(a),a=Uc(a,e),a=Nc(a,e),o=ao(o),o=Uc(o,e),o=Nc(o,e),a=Fc(a),o=Fc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Uo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=E+g+a,_=E+u+o,N=Lc(s,s.VERTEX_SHADER,x),A=Lc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,N),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(P){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(N).trim(),X=s.getShaderInfoLog(A).trim();let Y=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,A);else{const J=Ic(s,N,"vertex"),q=Ic(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+J+`
`+q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||X==="")&&(H=!1);H&&(P.diagnostics={runnable:Y,programLog:V,vertexShader:{log:k,prefix:g},fragmentShader:{log:X,prefix:u}})}s.deleteShader(N),s.deleteShader(A),D=new gr(s,v),w=Km(s,v)}let D;this.getUniforms=function(){return D===void 0&&S(this),D};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Gm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=A,this}let c0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new h0(t),e.set(t,n)),n}}class h0{constructor(t){this.id=c0++,this.code=t,this.usedTimes=0}}function u0(i,t,e,n,s,r,a){const o=new cl,c=new l0,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,M,P,V,k){const X=V.fog,Y=k.geometry,H=w.isMeshStandardMaterial?V.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),q=J&&J.mapping===Er?J.image.height:null,pt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=ut!==void 0?ut.length:0;let Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let ne,j,ht,Et;if(pt){const oe=gn[pt];ne=oe.vertexShader,j=oe.fragmentShader}else ne=w.vertexShader,j=w.fragmentShader,c.update(w),ht=c.getVertexShaderID(w),Et=c.getFragmentShaderID(w);const mt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),zt=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,Jt=!!w.map,et=!!w.matcap,lt=!!J,R=!!w.aoMap,St=!!w.lightMap,ot=!!w.bumpMap,Tt=!!w.normalMap,dt=!!w.displacementMap,Gt=!!w.emissiveMap,_t=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,I=w.clearcoat>0,G=w.dispersion>0,K=w.iridescence>0,Z=w.sheen>0,vt=w.transmission>0,nt=b&&!!w.anisotropyMap,Mt=I&&!!w.clearcoatMap,Yt=I&&!!w.clearcoatNormalMap,Q=I&&!!w.clearcoatRoughnessMap,ct=K&&!!w.iridescenceMap,Ft=K&&!!w.iridescenceThicknessMap,Ct=Z&&!!w.sheenColorMap,Pt=Z&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,kt=!!w.specularColorMap,Zt=!!w.specularIntensityMap,O=vt&&!!w.transmissionMap,ft=vt&&!!w.thicknessMap,$=!!w.gradientMap,tt=!!w.alphaMap,bt=w.alphaTest>0,yt=!!w.alphaHash,qt=!!w.extensions;let se=In;w.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(se=i.toneMapping);const Me={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:ne,fragmentShader:j,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:zt,instancingColor:zt&&k.instanceColor!==null,instancingMorph:zt&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Yi,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:et,envMap:lt,envMapMode:lt&&J.mapping,envMapCubeUVHeight:q,aoMap:R,lightMap:St,bumpMap:ot,normalMap:Tt,displacementMap:p&&dt,emissiveMap:Gt,normalMapObjectSpace:Tt&&w.normalMapType===mh,normalMapTangentSpace:Tt&&w.normalMapType===il,metalnessMap:_t,roughnessMap:C,anisotropy:b,anisotropyMap:nt,clearcoat:I,clearcoatMap:Mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:Q,dispersion:G,iridescence:K,iridescenceMap:ct,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Ct,sheenRoughnessMap:Pt,specularMap:Wt,specularColorMap:kt,specularIntensityMap:Zt,transmission:vt,transmissionMap:O,thicknessMap:ft,gradientMap:$,opaque:w.transparent===!1&&w.blending===ci&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:bt,alphaHash:yt,combine:w.combine,mapUv:Jt&&v(w.map.channel),aoMapUv:R&&v(w.aoMap.channel),lightMapUv:St&&v(w.lightMap.channel),bumpMapUv:ot&&v(w.bumpMap.channel),normalMapUv:Tt&&v(w.normalMap.channel),displacementMapUv:dt&&v(w.displacementMap.channel),emissiveMapUv:Gt&&v(w.emissiveMap.channel),metalnessMapUv:_t&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:nt&&v(w.anisotropyMap.channel),clearcoatMapUv:Mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(w.sheenRoughnessMap.channel),specularMapUv:Wt&&v(w.specularMap.channel),specularColorMapUv:kt&&v(w.specularColorMap.channel),specularIntensityMapUv:Zt&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:ft&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Tt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Jt||tt),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Se,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function u(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(E(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const M=m[w.type];let P;if(M){const V=gn[M];P=au.clone(V.uniforms)}else P=w.uniforms;return P}function N(w,M){let P;for(let V=0,k=h.length;V<k;V++){const X=h[V];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new o0(i,M,w,r),h.push(P)),P}function A(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:_,acquireProgram:N,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:D}}function d0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,p,d,m,v,g){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=v,u.group=g),t++,u}function o(f,p,d,m,v,g){const u=a(f,p,d,m,v,g);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,m,v,g){const u=a(f,p,d,m,v,g);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||f0),n.length>1&&n.sort(p||kc),s.length>1&&s.sort(p||kc)}function h(){for(let f=t,p=i.length;f<p;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function p0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Bc,i.set(n,[a])):s>=r.length?(a=new Bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function m0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new Rt};break;case"SpotLight":e={position:new y,direction:new y,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function g0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let v0=0;function x0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _0(i){const t=new m0,e=g0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new y);const s=new y,r=new ae,a=new ae;function o(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,u=0,E=0,x=0,_=0,N=0,A=0,S=0;l.sort(x0);for(let w=0,M=l.length;w<M;w++){const P=l[w],V=P.color,k=P.intensity,X=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*k,f+=V.g*k,p+=V.b*k;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],k);S++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,q=e.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=P.shadow.matrix,E++}n.directional[d]=H,d++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(V).multiplyScalar(k),H.distance=X,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[v]=H;const J=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,J.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=J.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Y,_++}v++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(V).multiplyScalar(k),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=H,g++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const J=P.shadow,q=e.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=H,m++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(k),H.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[u]=H,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==u||D.numDirectionalShadows!==E||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==N||D.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,D.directionalLength=d,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=u,D.numDirectionalShadows=E,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=N,D.numLightProbes=S,n.version=v0++)}function c(l,h){let f=0,p=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let u=0,E=l.length;u<E;u++){const x=l[u];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function zc(i){const t=new _0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function y0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new zc(i),t.set(s,[o])):r>=a.length?(o=new zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function b0(i,t,e){let n=new xo;const s=new at,r=new at,a=new ue,o=new qu({depthPacking:ph}),c=new $u,l={},h=e.maxTextureSize,f={[qn]:Ve,[Ve]:qn,[Se]:Se},p=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const m=new ve;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let u=this.type;this.render=function(A,S,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Xn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=u!==Rn&&this.type===Rn,X=u===Rn&&this.type!==Rn;for(let Y=0,H=A.length;Y<H;Y++){const J=A[Y],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const pt=q.getFrameExtents();if(s.multiply(pt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,q.mapSize.y=r.y)),q.map===null||k===!0||X===!0){const wt=this.type!==Rn?{minFilter:$e,magFilter:$e}:{};q.map!==null&&q.map.dispose(),q.map=new rn(s.x,s.y,wt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const ut=q.getViewportCount();for(let wt=0;wt<ut;wt++){const Xt=q.getViewport(wt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),V.viewport(a),q.updateMatrices(J,wt),n=q.getFrustum(),_(S,D,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Rn&&E(q,D),q.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,P)};function E(A,S){const D=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,D,p,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,D,d,v,null)}function x(A,S,D,w){let M=null;const P=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=D.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const V=M.uuid,k=S.uuid;let X=l[V];X===void 0&&(X={},l[V]=X);let Y=X[k];Y===void 0&&(Y=M.clone(),X[k]=Y,S.addEventListener("dispose",N)),M=Y}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Rn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=i.properties.get(M);V.light=D}return M}function _(A,S,D,w,M){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Rn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const k=t.update(A),X=A.material;if(Array.isArray(X)){const Y=k.groups;for(let H=0,J=Y.length;H<J;H++){const q=Y[H],pt=X[q.materialIndex];if(pt&&pt.visible){const ut=x(A,pt,w,M);A.onBeforeShadow(i,A,S,D,k,ut,q),i.renderBufferDirect(D,null,k,ut,A,q),A.onAfterShadow(i,A,S,D,k,ut,q)}}}else if(X.visible){const Y=x(A,X,w,M);A.onBeforeShadow(i,A,S,D,k,Y,null),i.renderBufferDirect(D,null,k,Y,A,null),A.onAfterShadow(i,A,S,D,k,Y,null)}}const V=A.children;for(let k=0,X=V.length;k<X;k++)_(V[k],S,D,w,M)}function N(A){A.target.removeEventListener("dispose",N);for(const D in l){const w=l[D],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const w0={[Ma]:Sa,[ba]:Ta,[wa]:Aa,[Hi]:Ea,[Sa]:Ma,[Ta]:ba,[Aa]:wa,[Ea]:Hi};function E0(i,t){function e(){let O=!1;const ft=new ue;let $=null;const tt=new ue(0,0,0,0);return{setMask:function(bt){$!==bt&&!O&&(i.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){O=bt},setClear:function(bt,yt,qt,se,Me){Me===!0&&(bt*=se,yt*=se,qt*=se),ft.set(bt,yt,qt,se),tt.equals(ft)===!1&&(i.clearColor(bt,yt,qt,se),tt.copy(ft))},reset:function(){O=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,$=null,tt=null,bt=null;return{setReversed:function(yt){if(ft!==yt){const qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const se=bt;bt=null,this.setClear(se)}ft=yt},getReversed:function(){return ft},setTest:function(yt){yt?mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!O&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(ft&&(yt=w0[yt]),tt!==yt){switch(yt){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=yt}},setLocked:function(yt){O=yt},setClear:function(yt){bt!==yt&&(ft&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){O=!1,$=null,tt=null,bt=null,ft=!1}}}function s(){let O=!1,ft=null,$=null,tt=null,bt=null,yt=null,qt=null,se=null,Me=null;return{setTest:function(oe){O||(oe?mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(oe){ft!==oe&&!O&&(i.stencilMask(oe),ft=oe)},setFunc:function(oe,Ye,Ke){($!==oe||tt!==Ye||bt!==Ke)&&(i.stencilFunc(oe,Ye,Ke),$=oe,tt=Ye,bt=Ke)},setOp:function(oe,Ye,Ke){(yt!==oe||qt!==Ye||se!==Ke)&&(i.stencilOp(oe,Ye,Ke),yt=oe,qt=Ye,se=Ke)},setLocked:function(oe){O=oe},setClear:function(oe){Me!==oe&&(i.clearStencil(oe),Me=oe)},reset:function(){O=!1,ft=null,$=null,tt=null,bt=null,yt=null,qt=null,se=null,Me=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,d=[],m=null,v=!1,g=null,u=null,E=null,x=null,_=null,N=null,A=null,S=new Rt(0,0,0),D=0,w=!1,M=null,P=null,V=null,k=null,X=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=J>=2);let pt=null,ut={};const wt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ne=new ue().fromArray(wt),j=new ue().fromArray(Xt);function ht(O,ft,$,tt){const bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<$;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ft+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}const Et={};Et[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Hi),ot(!1),Tt(Ro),mt(i.CULL_FACE),R(Xn);function mt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function zt(O,ft){return f[O]!==ft?(i.bindFramebuffer(O,ft),f[O]=ft,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ot(O,ft){let $=d,tt=!1;if(O){$=p.get(ft),$===void 0&&($=[],p.set(ft,$));const bt=O.textures;if($.length!==bt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,qt=bt.length;yt<qt;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=bt.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function Jt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const et={[ii]:i.FUNC_ADD,[zl]:i.FUNC_SUBTRACT,[Gl]:i.FUNC_REVERSE_SUBTRACT};et[Vl]=i.MIN,et[Hl]=i.MAX;const lt={[Wl]:i.ZERO,[Xl]:i.ONE,[ql]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Kl]:i.DST_COLOR,[Yl]:i.DST_ALPHA,[$l]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[jl]:i.ONE_MINUS_DST_COLOR,[Zl]:i.ONE_MINUS_DST_ALPHA,[Ql]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function R(O,ft,$,tt,bt,yt,qt,se,Me,oe){if(O===Xn){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(mt(i.BLEND),v=!0),O!==Bl){if(O!==g||oe!==w){if((u!==ii||_!==ii)&&(i.blendEquation(i.FUNC_ADD),u=ii,_=ii),oe)switch(O){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Po:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Po:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,x=null,N=null,A=null,S.set(0,0,0),D=0,g=O,w=oe}return}bt=bt||ft,yt=yt||$,qt=qt||tt,(ft!==u||bt!==_)&&(i.blendEquationSeparate(et[ft],et[bt]),u=ft,_=bt),($!==E||tt!==x||yt!==N||qt!==A)&&(i.blendFuncSeparate(lt[$],lt[tt],lt[yt],lt[qt]),E=$,x=tt,N=yt,A=qt),(se.equals(S)===!1||Me!==D)&&(i.blendColor(se.r,se.g,se.b,Me),S.copy(se),D=Me),g=O,w=!1}function St(O,ft){O.side===Se?Ut(i.CULL_FACE):mt(i.CULL_FACE);let $=O.side===Ve;ft&&($=!$),ot($),O.blending===ci&&O.transparent===!1?R(Xn):R(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const tt=O.stencilWrite;o.setTest(tt),tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Tt(O){O!==Ol?(mt(i.CULL_FACE),O!==P&&(O===Ro?i.cullFace(i.BACK):O===kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),P=O}function dt(O){O!==V&&(H&&i.lineWidth(O),V=O)}function Gt(O,ft,$){O?(mt(i.POLYGON_OFFSET_FILL),(k!==ft||X!==$)&&(i.polygonOffset(ft,$),k=ft,X=$)):Ut(i.POLYGON_OFFSET_FILL)}function _t(O){O?mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+Y-1),pt!==O&&(i.activeTexture(O),pt=O)}function b(O,ft,$){$===void 0&&(pt===null?$=i.TEXTURE0+Y-1:$=pt);let tt=ut[$];tt===void 0&&(tt={type:void 0,texture:void 0},ut[$]=tt),(tt.type!==O||tt.texture!==ft)&&(pt!==$&&(i.activeTexture($),pt=$),i.bindTexture(O,ft||Et[O]),tt.type=O,tt.texture=ft)}function I(){const O=ut[pt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function G(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(O){ne.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ne.copy(O))}function Pt(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function Wt(O,ft){let $=l.get(ft);$===void 0&&($=new WeakMap,l.set(ft,$));let tt=$.get(O);tt===void 0&&(tt=i.getUniformBlockIndex(ft,O.name),$.set(O,tt))}function kt(O,ft){const tt=l.get(ft).get(O);c.get(ft)!==tt&&(i.uniformBlockBinding(ft,tt,O.__bindingPointIndex),c.set(ft,tt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,ut={},f={},p=new WeakMap,d=[],m=null,v=!1,g=null,u=null,E=null,x=null,_=null,N=null,A=null,S=new Rt(0,0,0),D=0,w=!1,M=null,P=null,V=null,k=null,X=null,ne.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:zt,drawBuffers:Ot,useProgram:Jt,setBlending:R,setMaterial:St,setFlipSided:ot,setCullFace:Tt,setLineWidth:dt,setPolygonOffset:Gt,setScissorTest:_t,activeTexture:C,bindTexture:b,unbindTexture:I,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:ct,texImage3D:Ft,updateUBOMapping:Wt,uniformBlockBinding:kt,texStorage2D:Yt,texStorage3D:Q,texSubImage2D:Z,texSubImage3D:vt,compressedTexSubImage2D:nt,compressedTexSubImage3D:Mt,scissor:Ct,viewport:Pt,reset:Zt}}function T0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):_r("canvas")}function v(C,b,I){let G=1;const K=_t(C);if((K.width>I||K.height>I)&&(G=I/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(G*K.width),vt=Math.floor(G*K.height);f===void 0&&(f=m(Z,vt));const nt=b?m(Z,vt):f;return nt.width=Z,nt.height=vt,nt.getContext("2d").drawImage(C,0,0,Z,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+vt+")."),nt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,b,I,G,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===i.RED&&(I===i.FLOAT&&(Z=i.R32F),I===i.HALF_FLOAT&&(Z=i.R16F),I===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(Z=i.R8UI),I===i.UNSIGNED_SHORT&&(Z=i.R16UI),I===i.UNSIGNED_INT&&(Z=i.R32UI),I===i.BYTE&&(Z=i.R8I),I===i.SHORT&&(Z=i.R16I),I===i.INT&&(Z=i.R32I)),b===i.RG&&(I===i.FLOAT&&(Z=i.RG32F),I===i.HALF_FLOAT&&(Z=i.RG16F),I===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(Z=i.RG8UI),I===i.UNSIGNED_SHORT&&(Z=i.RG16UI),I===i.UNSIGNED_INT&&(Z=i.RG32UI),I===i.BYTE&&(Z=i.RG8I),I===i.SHORT&&(Z=i.RG16I),I===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),I===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),I===i.UNSIGNED_INT&&(Z=i.RGB32UI),I===i.BYTE&&(Z=i.RGB8I),I===i.SHORT&&(Z=i.RGB16I),I===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),I===i.UNSIGNED_INT&&(Z=i.RGBA32UI),I===i.BYTE&&(Z=i.RGBA8I),I===i.SHORT&&(Z=i.RGBA16I),I===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){const vt=K?vr:ce.getTransfer(G);I===i.FLOAT&&(Z=i.RGBA32F),I===i.HALF_FLOAT&&(Z=i.RGBA16F),I===i.UNSIGNED_BYTE&&(Z=vt===fe?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,b){let I;return C?b===null||b===$n||b===qi?I=i.DEPTH24_STENCIL8:b===vn?I=i.DEPTH32F_STENCIL8:b===Es&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===qi?I=i.DEPTH_COMPONENT24:b===vn?I=i.DEPTH_COMPONENT32F:b===Es&&(I=i.DEPTH_COMPONENT16),I}function N(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==Te?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),D(b),b.isVideoTexture&&h.delete(b)}function S(C){const b=C.target;b.removeEventListener("dispose",S),M(b)}function D(C){const b=n.get(C);if(b.__webglInit===void 0)return;const I=C.source,G=p.get(I);if(G){const K=G[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(C),Object.keys(G).length===0&&p.delete(I)}n.remove(C)}function w(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const I=C.source,G=p.get(I);delete G[b.__cacheKey],a.memory.textures--}function M(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let K=0;K<b.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[G][K]);else i.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)i.deleteFramebuffer(b.__webglFramebuffer[G]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const I=C.textures;for(let G=0,K=I.length;G<K;G++){const Z=n.get(I[G]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(I[G])}n.remove(C)}let P=0;function V(){P=0}function k(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function X(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){const I=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&I.__version!==C.version){const G=C.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,C,b);return}}e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+b)}function H(C,b){const I=n.get(C);if(C.version>0&&I.__version!==C.version){j(I,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+b)}function J(C,b){const I=n.get(C);if(C.version>0&&I.__version!==C.version){j(I,C,b);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+b)}function q(C,b){const I=n.get(C);if(C.version>0&&I.__version!==C.version){ht(I,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+b)}const pt={[ws]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},ut={[$e]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Ur]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},wt={[gh]:i.NEVER,[Sh]:i.ALWAYS,[vh]:i.LESS,[sl]:i.LEQUAL,[xh]:i.EQUAL,[Mh]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function Xt(C,b){if(b.type===vn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Te||b.magFilter===Ur||b.magFilter===Is||b.magFilter===ai||b.minFilter===Te||b.minFilter===Ur||b.minFilter===Is||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,pt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==Is&&b.minFilter!==ai||b.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(C,b){let I=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const G=b.source;let K=p.get(G);K===void 0&&(K={},p.set(G,K));const Z=X(b);if(Z!==C.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),K[Z].usedTimes++;const vt=K[C.__cacheKey];vt!==void 0&&(K[C.__cacheKey].usedTimes--,vt.usedTimes===0&&w(b)),C.__cacheKey=Z,C.__webglTexture=K[Z].texture}return I}function j(C,b,I){let G=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=i.TEXTURE_3D);const K=ne(C,b),Z=b.source;e.bindTexture(G,C.__webglTexture,i.TEXTURE0+I);const vt=n.get(Z);if(Z.version!==vt.__version||K===!0){e.activeTexture(i.TEXTURE0+I);const nt=ce.getPrimaries(ce.workingColorSpace),Mt=b.colorSpace===Ln?null:ce.getPrimaries(b.colorSpace),Yt=b.colorSpace===Ln||nt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Q=v(b.image,!1,s.maxTextureSize);Q=Gt(b,Q);const ct=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type);let Ct=x(b.internalFormat,ct,Ft,b.colorSpace,b.isVideoTexture);Xt(G,b);let Pt;const Wt=b.mipmaps,kt=b.isVideoTexture!==!0,Zt=vt.__version===void 0||K===!0,O=Z.dataReady,ft=N(b,Q);if(b.isDepthTexture)Ct=_(b.format===$i,b.type),Zt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ct,Ft,null));else if(b.isDataTexture)if(Wt.length>0){kt&&Zt&&e.texStorage2D(i.TEXTURE_2D,ft,Ct,Wt[0].width,Wt[0].height);for(let $=0,tt=Wt.length;$<tt;$++)Pt=Wt[$],kt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,ct,Ft,Pt.data):e.texImage2D(i.TEXTURE_2D,$,Ct,Pt.width,Pt.height,0,ct,Ft,Pt.data);b.generateMipmaps=!1}else kt?(Zt&&e.texStorage2D(i.TEXTURE_2D,ft,Ct,Q.width,Q.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ct,Ft,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ct,Ft,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ct,Wt[0].width,Wt[0].height,Q.depth);for(let $=0,tt=Wt.length;$<tt;$++)if(Pt=Wt[$],b.format!==Ze)if(ct!==null)if(kt){if(O)if(b.layerUpdates.size>0){const bt=vc(Pt.width,Pt.height,b.format,b.type);for(const yt of b.layerUpdates){const qt=Pt.data.subarray(yt*bt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,yt,Pt.width,Pt.height,1,ct,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Pt.width,Pt.height,Q.depth,ct,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ct,Pt.width,Pt.height,Q.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Pt.width,Pt.height,Q.depth,ct,Ft,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ct,Pt.width,Pt.height,Q.depth,0,ct,Ft,Pt.data)}else{kt&&Zt&&e.texStorage2D(i.TEXTURE_2D,ft,Ct,Wt[0].width,Wt[0].height);for(let $=0,tt=Wt.length;$<tt;$++)Pt=Wt[$],b.format!==Ze?ct!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ct,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,ct,Ft,Pt.data):e.texImage2D(i.TEXTURE_2D,$,Ct,Pt.width,Pt.height,0,ct,Ft,Pt.data)}else if(b.isDataArrayTexture)if(kt){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ct,Q.width,Q.height,Q.depth),O)if(b.layerUpdates.size>0){const $=vc(Q.width,Q.height,b.format,b.type);for(const tt of b.layerUpdates){const bt=Q.data.subarray(tt*$/Q.data.BYTES_PER_ELEMENT,(tt+1)*$/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,Q.width,Q.height,1,ct,Ft,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,Ft,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,ct,Ft,Q.data);else if(b.isData3DTexture)kt?(Zt&&e.texStorage3D(i.TEXTURE_3D,ft,Ct,Q.width,Q.height,Q.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,Ft,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,ct,Ft,Q.data);else if(b.isFramebufferTexture){if(Zt)if(kt)e.texStorage2D(i.TEXTURE_2D,ft,Ct,Q.width,Q.height);else{let $=Q.width,tt=Q.height;for(let bt=0;bt<ft;bt++)e.texImage2D(i.TEXTURE_2D,bt,Ct,$,tt,0,ct,Ft,null),$>>=1,tt>>=1}}else if(Wt.length>0){if(kt&&Zt){const $=_t(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Ct,$.width,$.height)}for(let $=0,tt=Wt.length;$<tt;$++)Pt=Wt[$],kt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ct,Ft,Pt):e.texImage2D(i.TEXTURE_2D,$,Ct,ct,Ft,Pt);b.generateMipmaps=!1}else if(kt){if(Zt){const $=_t(Q);e.texStorage2D(i.TEXTURE_2D,ft,Ct,$.width,$.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Ft,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ct,ct,Ft,Q);g(b)&&u(G),vt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ht(C,b,I){if(b.image.length!==6)return;const G=ne(C,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+I);const Z=n.get(K);if(K.version!==Z.__version||G===!0){e.activeTexture(i.TEXTURE0+I);const vt=ce.getPrimaries(ce.workingColorSpace),nt=b.colorSpace===Ln?null:ce.getPrimaries(b.colorSpace),Mt=b.colorSpace===Ln||vt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ct=[];for(let tt=0;tt<6;tt++)!Yt&&!Q?ct[tt]=v(b.image[tt],!0,s.maxCubemapSize):ct[tt]=Q?b.image[tt].image:b.image[tt],ct[tt]=Gt(b,ct[tt]);const Ft=ct[0],Ct=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),Wt=x(b.internalFormat,Ct,Pt,b.colorSpace),kt=b.isVideoTexture!==!0,Zt=Z.__version===void 0||G===!0,O=K.dataReady;let ft=N(b,Ft);Xt(i.TEXTURE_CUBE_MAP,b);let $;if(Yt){kt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Wt,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){$=ct[tt].mipmaps;for(let bt=0;bt<$.length;bt++){const yt=$[bt];b.format!==Ze?Ct!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,yt.width,yt.height,Ct,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Wt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,yt.width,yt.height,Ct,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Wt,yt.width,yt.height,0,Ct,Pt,yt.data)}}}else{if($=b.mipmaps,kt&&Zt){$.length>0&&ft++;const tt=_t(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Q){kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ct[tt].width,ct[tt].height,Ct,Pt,ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,ct[tt].width,ct[tt].height,0,Ct,Pt,ct[tt].data);for(let bt=0;bt<$.length;bt++){const qt=$[bt].image[tt].image;kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,qt.width,qt.height,Ct,Pt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Wt,qt.width,qt.height,0,Ct,Pt,qt.data)}}else{kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct,Pt,ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,Ct,Pt,ct[tt]);for(let bt=0;bt<$.length;bt++){const yt=$[bt];kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Ct,Pt,yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Wt,Ct,Pt,yt.image[tt])}}}g(b)&&u(i.TEXTURE_CUBE_MAP),Z.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Et(C,b,I,G,K,Z){const vt=r.convert(I.format,I.colorSpace),nt=r.convert(I.type),Mt=x(I.internalFormat,vt,nt,I.colorSpace),Yt=n.get(b),Q=n.get(I);if(Q.__renderTarget=b,!Yt.__hasExternalTextures){const ct=Math.max(1,b.width>>Z),Ft=Math.max(1,b.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,Mt,ct,Ft,b.depth,0,vt,nt,null):e.texImage2D(K,Z,Mt,ct,Ft,0,vt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,Q.__webglTexture,0,ot(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,Q.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,b,I){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const G=b.depthTexture,K=G&&G.isDepthTexture?G.type:null,Z=_(b.stencilBuffer,K),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=ot(b);Tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,Z,b.width,b.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{const G=b.textures;for(let K=0;K<G.length;K++){const Z=G[K],vt=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),Mt=x(Z.internalFormat,vt,nt,Z.colorSpace),Yt=ot(b);I&&Tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Mt,b.width,b.height):Tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const K=G.__webglTexture,Z=ot(b);if(b.depthTexture.format===Gi)Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===$i)Tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function zt(C){const b=n.get(C),I=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const G=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=G}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,C)}else if(I){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=i.createRenderbuffer(),mt(b.__webglDepthbuffer[G],C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),mt(b.__webglDepthbuffer,C,!1);else{const G=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(C,b,I){const G=n.get(C);b!==void 0&&Et(G.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&zt(C)}function Jt(C){const b=C.texture,I=n.get(C),G=n.get(b);C.addEventListener("dispose",S);const K=C.textures,Z=C.isWebGLCubeRenderTarget===!0,vt=K.length>1;if(vt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=b.version,a.memory.textures++),Z){I.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer[nt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)I.__webglFramebuffer[nt][Mt]=i.createFramebuffer()}else I.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)I.__webglFramebuffer[nt]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(vt)for(let nt=0,Mt=K.length;nt<Mt;nt++){const Yt=n.get(K[nt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Tt(C)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let nt=0;nt<K.length;nt++){const Mt=K[nt];I.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[nt]);const Yt=r.convert(Mt.format,Mt.colorSpace),Q=r.convert(Mt.type),ct=x(Mt.internalFormat,Yt,Q,Mt.colorSpace,C.isXRRenderTarget===!0),Ft=ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,I.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(I.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Et(I.__webglFramebuffer[nt][Mt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt);else Et(I.__webglFramebuffer[nt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(b)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let nt=0,Mt=K.length;nt<Mt;nt++){const Yt=K[nt],Q=n.get(Yt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Xt(i.TEXTURE_2D,Yt),Et(I.__webglFramebuffer,C,Yt,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,0),g(Yt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,G.__webglTexture),Xt(nt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Et(I.__webglFramebuffer[Mt],C,b,i.COLOR_ATTACHMENT0,nt,Mt);else Et(I.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,nt,0);g(b)&&u(nt),e.unbindTexture()}C.depthBuffer&&zt(C)}function et(C){const b=C.textures;for(let I=0,G=b.length;I<G;I++){const K=b[I];if(g(K)){const Z=E(C),vt=n.get(K).__webglTexture;e.bindTexture(Z,vt),u(Z),e.unbindTexture()}}}const lt=[],R=[];function St(C){if(C.samples>0){if(Tt(C)===!1){const b=C.textures,I=C.width,G=C.height;let K=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),nt=b.length>1;if(nt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);const Yt=n.get(b[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,I,G,0,0,I,G,K,i.NEAREST),c===!0&&(lt.length=0,R.length=0,lt.push(i.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(lt.push(Z),R.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);const Yt=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ot(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Gt(C,b){const I=C.colorSpace,G=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||I!==Yi&&I!==Ln&&(ce.getTransfer(I)===fe?(G!==Ze||K!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),b}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=Ot,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Tt}function A0(i,t){function e(n,s=Ln){let r;const a=ce.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Ze)return i.RGBA;if(n===Qc)return i.LUMINANCE;if(n===tl)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===el)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===ur||n===dr||n===fr||n===pr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Ia||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Fa)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Ba||n===za||n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Za||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mr||n===Ja||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===to||n===eo||n===no)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C0={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),u=this._getHandJoint(l,v);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&p>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`;class L0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:R0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D0 extends Qi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,m=null;const v=new L0,g=e.getContextAttributes();let u=null,E=null;const x=[],_=[],N=new at;let A=null;const S=new Ne;S.viewport=new ue;const D=new Ne;D.viewport=new ue;const w=[S,D],M=new Ju;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=x[j];return ht===void 0&&(ht=new pa,x[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=x[j];return ht===void 0&&(ht=new pa,x[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=x[j];return ht===void 0&&(ht=new pa,x[j]=ht),ht.getHandSpace()};function k(j){const ht=_.indexOf(j.inputSource);if(ht===-1)return;const Et=x[ht];Et!==void 0&&(Et.update(j.inputSource,j.frame,l||a),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<x.length;j++){const ht=_[j];ht!==null&&(_[j]=null,x[j].disconnect(ht))}P=null,V=null,v.reset(),t.setRenderTarget(u),d=null,p=null,f=null,s=null,E=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Et=null,mt=null,Ut=null;g.depth&&(Ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=g.stencil?$i:Gi,mt=g.stencil?qi:$n);const zt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(zt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new rn(p.textureWidth,p.textureHeight,{format:Ze,type:_n,depthTexture:new _o(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const Et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new rn(d.framebufferWidth,d.framebufferHeight,{format:Ze,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(j){for(let ht=0;ht<j.removed.length;ht++){const Et=j.removed[ht],mt=_.indexOf(Et);mt>=0&&(_[mt]=null,x[mt].disconnect(Et))}for(let ht=0;ht<j.added.length;ht++){const Et=j.added[ht];let mt=_.indexOf(Et);if(mt===-1){for(let zt=0;zt<x.length;zt++)if(zt>=_.length){_.push(Et),mt=zt;break}else if(_[zt]===null){_[zt]=Et,mt=zt;break}if(mt===-1)break}const Ut=x[mt];Ut&&Ut.connect(Et)}}const H=new y,J=new y;function q(j,ht,Et){H.setFromMatrixPosition(ht.matrixWorld),J.setFromMatrixPosition(Et.matrixWorld);const mt=H.distanceTo(J),Ut=ht.projectionMatrix.elements,zt=Et.projectionMatrix.elements,Ot=Ut[14]/(Ut[10]-1),Jt=Ut[14]/(Ut[10]+1),et=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],R=(Ut[8]-1)/Ut[0],St=(zt[8]+1)/zt[0],ot=Ot*R,Tt=Ot*St,dt=mt/(-R+St),Gt=dt*-R;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Gt),j.translateZ(dt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ut[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const _t=Ot+dt,C=Jt+dt,b=ot-Gt,I=Tt+(mt-Gt),G=et*Jt/C*_t,K=lt*Jt/C*_t;j.projectionMatrix.makePerspective(b,I,G,K,_t,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,Et=j.far;v.texture!==null&&(v.depthNear>0&&(ht=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=D.near=S.near=ht,M.far=D.far=S.far=Et,(P!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),S.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,M.layers.mask=S.layers.mask|D.layers.mask;const mt=j.parent,Ut=M.cameras;pt(M,mt);for(let zt=0;zt<Ut.length;zt++)pt(Ut[zt],mt);Ut.length===2?q(M,S,D):M.projectionMatrix.copy(S.projectionMatrix),ut(j,M,mt)};function ut(j,ht,Et){Et===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function Xt(j,ht){if(h=ht.getViewerPose(l||a),m=ht,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let mt=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let zt=0;zt<Et.length;zt++){const Ot=Et[zt];let Jt=null;if(d!==null)Jt=d.getViewport(Ot);else{const lt=f.getViewSubImage(p,Ot);Jt=lt.viewport,zt===0&&(t.setRenderTargetTextures(E,lt.colorTexture,p.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(E))}let et=w[zt];et===void 0&&(et=new Ne,et.layers.enable(zt),et.viewport=new ue,w[zt]=et),et.matrix.fromArray(Ot.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ot.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),zt===0&&(M.matrix.copy(et.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(et)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const zt=f.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&v.init(t,zt,s.renderState)}}for(let Et=0;Et<x.length;Et++){const mt=_[Et],Ut=x[Et];mt!==null&&Ut!==void 0&&Ut.update(mt,ht,l||a)}wt&&wt(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const ne=new Rl;ne.setAnimationLoop(Xt),this.setAnimationLoop=function(j){wt=j},this.dispose=function(){}}}const ei=new fn,I0=new ae;function U0(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,dl(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,E,x,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,_)):u.isMeshMatcapMaterial?(r(g,u),m(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),v(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,E,x):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Ve&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Ve&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const E=t.get(u),x=E.envMap,_=E.envMapRotation;x&&(g.envMap.value=x,ei.copy(_),ei.x*=-1,ei.y*=-1,ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),g.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(ei)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,E,x){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*E,g.scale.value=x*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,E){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ve&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function v(g,u){const E=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){const _=x.program;n.uniformBlockBinding(E,_)}function l(E,x){let _=s[E.id];_===void 0&&(m(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",g));const N=x.program;n.updateUBOMapping(E,N);const A=t.render.frame;r[E.id]!==A&&(p(E),r[E.id]=A)}function h(E){const x=f();E.__bindingPointIndex=x;const _=i.createBuffer(),N=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const x=s[E.id],_=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,S=_.length;A<S;A++){const D=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,M=D.length;w<M;w++){const P=D[w];if(d(P,A,w,N)===!0){const V=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let Y=0;Y<k.length;Y++){const H=k[Y],J=v(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,V+X,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,x,_,N){const A=E.value,S=x+"_"+_;if(N[S]===void 0)return typeof A=="number"||typeof A=="boolean"?N[S]=A:N[S]=A.clone(),!0;{const D=N[S];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return N[S]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(E){const x=E.uniforms;let _=0;const N=16;for(let S=0,D=x.length;S<D;S++){const w=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,P=w.length;M<P;M++){const V=w[M],k=Array.isArray(V.value)?V.value:[V.value];for(let X=0,Y=k.length;X<Y;X++){const H=k[X],J=v(H),q=_%N,pt=q%J.boundary,ut=q+pt;_+=pt,ut!==0&&N-ut<J.storage&&(_+=N-ut),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=J.storage}}}const A=_%N;return A>0&&(_+=N-A),E.__size=_,E.__cache={},this}function v(E){const x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function g(E){const x=E.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(const E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}class F0{constructor(t={}){const{canvas:e=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,u=null;const E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=In,this.toneMappingExposure=1;const _=this;let N=!1,A=0,S=0,D=null,w=-1,M=null;const P=new ue,V=new ue;let k=null;const X=new Rt(0);let Y=0,H=e.width,J=e.height,q=1,pt=null,ut=null;const wt=new ue(0,0,H,J),Xt=new ue(0,0,H,J);let ne=!1;const j=new xo;let ht=!1,Et=!1;this.transmissionResolutionScale=1;const mt=new ae,Ut=new ae,zt=new y,Ot=new ue,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function lt(){return D===null?q:1}let R=n;function St(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),R===null){const B="webgl2";if(R=St(B,T),R===null)throw St(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,Tt,dt,Gt,_t,C,b,I,G,K,Z,vt,nt,Mt,Yt,Q,ct,Ft,Ct,Pt,Wt,kt,Zt,O;function ft(){ot=new Xp(R),ot.init(),kt=new A0(R,ot),Tt=new Bp(R,ot,t,kt),dt=new E0(R,ot),Tt.reverseDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),Gt=new Yp(R),_t=new d0,C=new T0(R,ot,dt,_t,Tt,kt,Gt),b=new Gp(_),I=new Wp(_),G=new td(R),Zt=new Op(R,G),K=new qp(R,G,Gt,Zt),Z=new Kp(R,K,G,Gt),Ct=new Zp(R,Tt,C),Q=new zp(_t),vt=new u0(_,b,I,ot,Tt,Zt,Q),nt=new U0(_,_t),Mt=new p0,Yt=new y0(ot),Ft=new Fp(_,b,I,dt,Z,d,c),ct=new b0(_,Z,Tt),O=new N0(R,Gt,Tt,dt),Pt=new kp(R,ot,Gt),Wt=new $p(R,ot,Gt),Gt.programs=vt.programs,_.capabilities=Tt,_.extensions=ot,_.properties=_t,_.renderLists=Mt,_.shadowMap=ct,_.state=dt,_.info=Gt}ft();const $=new D0(_,R);this.xr=$,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(H,J,!1))},this.getSize=function(T){return T.set(H,J)},this.setSize=function(T,B,L=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,J=B,e.width=Math.floor(T*q),e.height=Math.floor(B*q),L===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*q,J*q).floor()},this.setDrawingBufferSize=function(T,B,L){H=T,J=B,q=L,e.width=Math.floor(T*L),e.height=Math.floor(B*L),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(wt)},this.setViewport=function(T,B,L,F){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,B,L,F),dt.viewport(P.copy(wt).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(Xt)},this.setScissor=function(T,B,L,F){T.isVector4?Xt.set(T.x,T.y,T.z,T.w):Xt.set(T,B,L,F),dt.scissor(V.copy(Xt).multiplyScalar(q).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(T){dt.setScissorTest(ne=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(T=!0,B=!0,L=!0){let F=0;if(T){let U=!1;if(D!==null){const z=D.texture.format;U=z===mo||z===po||z===fo}if(U){const z=D.texture.type,W=z===_n||z===$n||z===Es||z===qi||z===lo||z===ho,st=Ft.getClearColor(),rt=Ft.getClearAlpha(),it=st.r,xt=st.g,gt=st.b;W?(m[0]=it,m[1]=xt,m[2]=gt,m[3]=rt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=it,v[1]=xt,v[2]=gt,v[3]=rt,R.clearBufferiv(R.COLOR,0,v))}else F|=R.COLOR_BUFFER_BIT}B&&(F|=R.DEPTH_BUFFER_BIT),L&&(F|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft.dispose(),Mt.dispose(),Yt.dispose(),_t.dispose(),b.dispose(),I.dispose(),Z.dispose(),Zt.dispose(),O.dispose(),vt.dispose(),$.dispose(),$.removeEventListener("sessionstart",mi),$.removeEventListener("sessionend",gi),an.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const T=Gt.autoReset,B=ct.enabled,L=ct.autoUpdate,F=ct.needsUpdate,U=ct.type;ft(),Gt.autoReset=T,ct.enabled=B,ct.autoUpdate=L,ct.needsUpdate=F,ct.type=U}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){const B=T.target;B.removeEventListener("dispose",qt),se(B)}function se(T){Me(T),_t.remove(T)}function Me(T){const B=_t.get(T).programs;B!==void 0&&(B.forEach(function(L){vt.releaseProgram(L)}),T.isShaderMaterial&&vt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,L,F,U,z){B===null&&(B=Jt);const W=U.isMesh&&U.matrixWorld.determinant()<0,st=rs(T,B,L,F,U);dt.setMaterial(F,W);let rt=L.index,it=1;if(F.wireframe===!0){if(rt=K.getWireframeAttribute(L),rt===void 0)return;it=2}const xt=L.drawRange,gt=L.attributes.position;let Vt=xt.start*it,Dt=(xt.start+xt.count)*it;z!==null&&(Vt=Math.max(Vt,z.start*it),Dt=Math.min(Dt,(z.start+z.count)*it)),rt!==null?(Vt=Math.max(Vt,0),Dt=Math.min(Dt,rt.count)):gt!=null&&(Vt=Math.max(Vt,0),Dt=Math.min(Dt,gt.count));const Bt=Dt-Vt;if(Bt<0||Bt===1/0)return;Zt.setup(U,F,st,L,rt);let Ht,Kt=Pt;if(rt!==null&&(Ht=G.get(rt),Kt=Wt,Kt.setIndex(Ht)),U.isMesh)F.wireframe===!0?(dt.setLineWidth(F.wireframeLinewidth*lt()),Kt.setMode(R.LINES)):Kt.setMode(R.TRIANGLES);else if(U.isLine){let Lt=F.linewidth;Lt===void 0&&(Lt=1),dt.setLineWidth(Lt*lt()),U.isLineSegments?Kt.setMode(R.LINES):U.isLineLoop?Kt.setMode(R.LINE_LOOP):Kt.setMode(R.LINE_STRIP)}else U.isPoints?Kt.setMode(R.POINTS):U.isSprite&&Kt.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Kt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Kt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Lt=U._multiDrawStarts,pe=U._multiDrawCounts,jt=U._multiDrawCount,xe=rt?G.get(rt).bytesPerElement:1,We=_t.get(F).currentProgram.getUniforms();for(let be=0;be<jt;be++)We.setValue(R,"_gl_DrawID",be),Kt.render(Lt[be]/xe,pe[be])}else if(U.isInstancedMesh)Kt.renderInstances(Vt,Bt,U.count);else if(L.isInstancedBufferGeometry){const Lt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,pe=Math.min(L.instanceCount,Lt);Kt.renderInstances(Vt,Bt,pe)}else Kt.render(Vt,Bt)};function oe(T,B,L){T.transparent===!0&&T.side===Se&&T.forceSinglePass===!1?(T.side=Ve,T.needsUpdate=!0,Yn(T,B,L),T.side=qn,T.needsUpdate=!0,Yn(T,B,L),T.side=Se):Yn(T,B,L)}this.compile=function(T,B,L=null){L===null&&(L=T),u=Yt.get(L),u.init(B),x.push(u),L.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),T!==L&&T.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const F=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const z=U.material;if(z)if(Array.isArray(z))for(let W=0;W<z.length;W++){const st=z[W];oe(st,L,U),F.add(st)}else oe(z,L,U),F.add(z)}),x.pop(),u=null,F},this.compileAsync=function(T,B,L=null){const F=this.compile(T,B,L);return new Promise(U=>{function z(){if(F.forEach(function(W){_t.get(W).currentProgram.isReady()&&F.delete(W)}),F.size===0){U(T);return}setTimeout(z,10)}ot.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Ye=null;function Ke(T){Ye&&Ye(T)}function mi(){an.stop()}function gi(){an.start()}const an=new Rl;an.setAnimationLoop(Ke),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(T){Ye=T,$.setAnimationLoop(T),T===null?an.stop():an.start()},$.addEventListener("sessionstart",mi),$.addEventListener("sessionend",gi),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,D),u=Yt.get(T,x.length),u.init(B),x.push(u),Ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(Ut),Et=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,Et),g=Mt.get(T,E.length),g.init(),E.push(g),$.enabled===!0&&$.isPresenting===!0){const z=_.xr.getDepthSensingMesh();z!==null&&vi(z,B,-1/0,_.sortObjects)}vi(T,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(pt,ut),et=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,et&&Ft.addToRenderList(g,T),this.info.render.frame++,ht===!0&&Q.beginShadows();const L=u.state.shadowsArray;ct.render(L,T,B),ht===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=g.opaque,U=g.transmissive;if(u.setupLights(),B.isArrayCamera){const z=B.cameras;if(U.length>0)for(let W=0,st=z.length;W<st;W++){const rt=z[W];xi(F,U,T,rt)}et&&Ft.render(T);for(let W=0,st=z.length;W<st;W++){const rt=z[W];is(g,T,rt,rt.viewport)}}else U.length>0&&xi(F,U,T,B),et&&Ft.render(T),is(g,T,B);D!==null&&S===0&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,B),Zt.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(u=x[x.length-1],ht===!0&&Q.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function vi(T,B,L,F){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)L=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){F&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);const W=Z.update(T),st=T.material;st.visible&&g.push(T,W,st,L,Ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const W=Z.update(T),st=T.material;if(F&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),Ot.copy(W.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(st)){const rt=W.groups;for(let it=0,xt=rt.length;it<xt;it++){const gt=rt[it],Vt=st[gt.materialIndex];Vt&&Vt.visible&&g.push(T,W,Vt,L,Ot.z,gt)}}else st.visible&&g.push(T,W,st,L,Ot.z,null)}}const z=T.children;for(let W=0,st=z.length;W<st;W++)vi(z[W],B,L,F)}function is(T,B,L,F){const U=T.opaque,z=T.transmissive,W=T.transparent;u.setupLightsView(L),ht===!0&&Q.setGlobalState(_.clippingPlanes,L),F&&dt.viewport(P.copy(F)),U.length>0&&Mn(U,B,L),z.length>0&&Mn(z,B,L),W.length>0&&Mn(W,B,L),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function xi(T,B,L,F){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[F.id]===void 0&&(u.state.transmissionRenderTarget[F.id]=new rn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Un:_n,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const z=u.state.transmissionRenderTarget[F.id],W=F.viewport||P;z.setSize(W.z*_.transmissionResolutionScale,W.w*_.transmissionResolutionScale);const st=_.getRenderTarget();_.setRenderTarget(z),_.getClearColor(X),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),et&&Ft.render(L);const rt=_.toneMapping;_.toneMapping=In;const it=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),u.setupLightsView(F),ht===!0&&Q.setGlobalState(_.clippingPlanes,F),Mn(T,L,F),C.updateMultisampleRenderTarget(z),C.updateRenderTargetMipmap(z),ot.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let gt=0,Vt=B.length;gt<Vt;gt++){const Dt=B[gt],Bt=Dt.object,Ht=Dt.geometry,Kt=Dt.material,Lt=Dt.group;if(Kt.side===Se&&Bt.layers.test(F.layers)){const pe=Kt.side;Kt.side=Ve,Kt.needsUpdate=!0,_i(Bt,L,F,Ht,Kt,Lt),Kt.side=pe,Kt.needsUpdate=!0,xt=!0}}xt===!0&&(C.updateMultisampleRenderTarget(z),C.updateRenderTargetMipmap(z))}_.setRenderTarget(st),_.setClearColor(X,Y),it!==void 0&&(F.viewport=it),_.toneMapping=rt}function Mn(T,B,L){const F=B.isScene===!0?B.overrideMaterial:null;for(let U=0,z=T.length;U<z;U++){const W=T[U],st=W.object,rt=W.geometry,it=F===null?W.material:F,xt=W.group;st.layers.test(L.layers)&&_i(st,B,L,rt,it,xt)}}function _i(T,B,L,F,U,z){T.onBeforeRender(_,B,L,F,U,z),T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(_,B,L,F,T,z),U.transparent===!0&&U.side===Se&&U.forceSinglePass===!1?(U.side=Ve,U.needsUpdate=!0,_.renderBufferDirect(L,B,F,U,T,z),U.side=qn,U.needsUpdate=!0,_.renderBufferDirect(L,B,F,U,T,z),U.side=Se):_.renderBufferDirect(L,B,F,U,T,z),T.onAfterRender(_,B,L,F,U,z)}function Yn(T,B,L){B.isScene!==!0&&(B=Jt);const F=_t.get(T),U=u.state.lights,z=u.state.shadowsArray,W=U.state.version,st=vt.getParameters(T,U.state,z,B,L),rt=vt.getProgramCacheKey(st);let it=F.programs;F.environment=T.isMeshStandardMaterial?B.environment:null,F.fog=B.fog,F.envMap=(T.isMeshStandardMaterial?I:b).get(T.envMap||F.environment),F.envMapRotation=F.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,it===void 0&&(T.addEventListener("dispose",qt),it=new Map,F.programs=it);let xt=it.get(rt);if(xt!==void 0){if(F.currentProgram===xt&&F.lightsStateVersion===W)return ss(T,st),xt}else st.uniforms=vt.getUniforms(T),T.onBeforeCompile(st,_),xt=vt.acquireProgram(st,rt),it.set(rt,xt),F.uniforms=st.uniforms;const gt=F.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(gt.clippingPlanes=Q.uniform),ss(T,st),F.needsLights=on(T),F.lightsStateVersion=W,F.needsLights&&(gt.ambientLightColor.value=U.state.ambient,gt.lightProbe.value=U.state.probe,gt.directionalLights.value=U.state.directional,gt.directionalLightShadows.value=U.state.directionalShadow,gt.spotLights.value=U.state.spot,gt.spotLightShadows.value=U.state.spotShadow,gt.rectAreaLights.value=U.state.rectArea,gt.ltc_1.value=U.state.rectAreaLTC1,gt.ltc_2.value=U.state.rectAreaLTC2,gt.pointLights.value=U.state.point,gt.pointLightShadows.value=U.state.pointShadow,gt.hemisphereLights.value=U.state.hemi,gt.directionalShadowMap.value=U.state.directionalShadowMap,gt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,gt.spotShadowMap.value=U.state.spotShadowMap,gt.spotLightMatrix.value=U.state.spotLightMatrix,gt.spotLightMap.value=U.state.spotLightMap,gt.pointShadowMap.value=U.state.pointShadowMap,gt.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=xt,F.uniformsList=null,xt}function Pr(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=gr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ss(T,B){const L=_t.get(T);L.outputColorSpace=B.outputColorSpace,L.batching=B.batching,L.batchingColor=B.batchingColor,L.instancing=B.instancing,L.instancingColor=B.instancingColor,L.instancingMorph=B.instancingMorph,L.skinning=B.skinning,L.morphTargets=B.morphTargets,L.morphNormals=B.morphNormals,L.morphColors=B.morphColors,L.morphTargetsCount=B.morphTargetsCount,L.numClippingPlanes=B.numClippingPlanes,L.numIntersection=B.numClipIntersection,L.vertexAlphas=B.vertexAlphas,L.vertexTangents=B.vertexTangents,L.toneMapping=B.toneMapping}function rs(T,B,L,F,U){B.isScene!==!0&&(B=Jt),C.resetTextureUnits();const z=B.fog,W=F.isMeshStandardMaterial?B.environment:null,st=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Yi,rt=(F.isMeshStandardMaterial?I:b).get(F.envMap||W),it=F.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,xt=!!L.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),gt=!!L.morphAttributes.position,Vt=!!L.morphAttributes.normal,Dt=!!L.morphAttributes.color;let Bt=In;F.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Bt=_.toneMapping);const Ht=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Kt=Ht!==void 0?Ht.length:0,Lt=_t.get(F),pe=u.state.lights;if(ht===!0&&(Et===!0||T!==M)){const Re=T===M&&F.id===w;Q.setState(F,T,Re)}let jt=!1;F.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==pe.state.version||Lt.outputColorSpace!==st||U.isBatchedMesh&&Lt.batching===!1||!U.isBatchedMesh&&Lt.batching===!0||U.isBatchedMesh&&Lt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Lt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Lt.instancing===!1||!U.isInstancedMesh&&Lt.instancing===!0||U.isSkinnedMesh&&Lt.skinning===!1||!U.isSkinnedMesh&&Lt.skinning===!0||U.isInstancedMesh&&Lt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Lt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Lt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Lt.instancingMorph===!1&&U.morphTexture!==null||Lt.envMap!==rt||F.fog===!0&&Lt.fog!==z||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Q.numPlanes||Lt.numIntersection!==Q.numIntersection)||Lt.vertexAlphas!==it||Lt.vertexTangents!==xt||Lt.morphTargets!==gt||Lt.morphNormals!==Vt||Lt.morphColors!==Dt||Lt.toneMapping!==Bt||Lt.morphTargetsCount!==Kt)&&(jt=!0):(jt=!0,Lt.__version=F.version);let xe=Lt.currentProgram;jt===!0&&(xe=Yn(F,B,U));let We=!1,be=!1,en=!1;const he=xe.getUniforms(),Ie=Lt.uniforms;if(dt.useProgram(xe.program)&&(We=!0,be=!0,en=!0),F.id!==w&&(w=F.id,be=!0),We||M!==T){dt.buffers.depth.getReversed()?(mt.copy(T.projectionMatrix),Gh(mt),Vh(mt),he.setValue(R,"projectionMatrix",mt)):he.setValue(R,"projectionMatrix",T.projectionMatrix),he.setValue(R,"viewMatrix",T.matrixWorldInverse);const we=he.map.cameraPosition;we!==void 0&&we.setValue(R,zt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&he.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&he.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,be=!0,en=!0)}if(U.isSkinnedMesh){he.setOptional(R,U,"bindMatrix"),he.setOptional(R,U,"bindMatrixInverse");const Re=U.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(R,"boneTexture",Re.boneTexture,C))}U.isBatchedMesh&&(he.setOptional(R,U,"batchingTexture"),he.setValue(R,"batchingTexture",U._matricesTexture,C),he.setOptional(R,U,"batchingIdTexture"),he.setValue(R,"batchingIdTexture",U._indirectTexture,C),he.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&he.setValue(R,"batchingColorTexture",U._colorsTexture,C));const Ce=L.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&Ct.update(U,L,xe),(be||Lt.receiveShadow!==U.receiveShadow)&&(Lt.receiveShadow=U.receiveShadow,he.setValue(R,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Ie.envMap.value=rt,Ie.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&B.environment!==null&&(Ie.envMapIntensity.value=B.environmentIntensity),be&&(he.setValue(R,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Zn(Ie,en),z&&F.fog===!0&&nt.refreshFogUniforms(Ie,z),nt.refreshMaterialUniforms(Ie,F,q,J,u.state.transmissionRenderTarget[T.id]),gr.upload(R,Pr(Lt),Ie,C)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(gr.upload(R,Pr(Lt),Ie,C),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&he.setValue(R,"center",U.center),he.setValue(R,"modelViewMatrix",U.modelViewMatrix),he.setValue(R,"normalMatrix",U.normalMatrix),he.setValue(R,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Re=F.uniformsGroups;for(let we=0,On=Re.length;we<On;we++){const bn=Re[we];O.update(bn,xe),O.bind(bn,xe)}}return xe}function Zn(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function on(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,L){_t.get(T.texture).__webglTexture=B,_t.get(T.depthTexture).__webglTexture=L;const F=_t.get(T);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=L===void 0,F.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const L=_t.get(T);L.__webglFramebuffer=B,L.__useDefaultFramebuffer=B===void 0};const Fn=R.createFramebuffer();this.setRenderTarget=function(T,B=0,L=0){D=T,A=B,S=L;let F=!0,U=null,z=!1,W=!1;if(T){const rt=_t.get(T);if(rt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),F=!1;else if(rt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(rt.__hasExternalTextures)C.rebindTextures(T,_t.get(T.texture).__webglTexture,_t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const gt=T.depthTexture;if(rt.__boundDepthTexture!==gt){if(gt!==null&&_t.has(gt)&&(T.width!==gt.image.width||T.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const it=T.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(W=!0);const xt=_t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(xt[B])?U=xt[B][L]:U=xt[B],z=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?U=_t.get(T).__webglMultisampledFramebuffer:Array.isArray(xt)?U=xt[L]:U=xt,P.copy(T.viewport),V.copy(T.scissor),k=T.scissorTest}else P.copy(wt).multiplyScalar(q).floor(),V.copy(Xt).multiplyScalar(q).floor(),k=ne;if(L!==0&&(U=Fn),dt.bindFramebuffer(R.FRAMEBUFFER,U)&&F&&dt.drawBuffers(T,U),dt.viewport(P),dt.scissor(V),dt.setScissorTest(k),z){const rt=_t.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,rt.__webglTexture,L)}else if(W){const rt=_t.get(T.texture),it=B;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,rt.__webglTexture,L,it)}else if(T!==null&&L!==0){const rt=_t.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rt.__webglTexture,L)}w=-1},this.readRenderTargetPixels=function(T,B,L,F,U,z,W){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&W!==void 0&&(st=st[W]),st){dt.bindFramebuffer(R.FRAMEBUFFER,st);try{const rt=T.texture,it=rt.format,xt=rt.type;if(!Tt.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-F&&L>=0&&L<=T.height-U&&R.readPixels(B,L,F,U,kt.convert(it),kt.convert(xt),z)}finally{const rt=D!==null?_t.get(D).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(T,B,L,F,U,z,W){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=_t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&W!==void 0&&(st=st[W]),st){const rt=T.texture,it=rt.format,xt=rt.type;if(!Tt.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-F&&L>=0&&L<=T.height-U){dt.bindFramebuffer(R.FRAMEBUFFER,st);const gt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,gt),R.bufferData(R.PIXEL_PACK_BUFFER,z.byteLength,R.STREAM_READ),R.readPixels(B,L,F,U,kt.convert(it),kt.convert(xt),0);const Vt=D!==null?_t.get(D).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,Vt);const Dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await zh(R,Dt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,gt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,z),R.deleteBuffer(gt),R.deleteSync(Dt),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,L=0){T.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const F=Math.pow(2,-L),U=Math.floor(T.image.width*F),z=Math.floor(T.image.height*F),W=B!==null?B.x:0,st=B!==null?B.y:0;C.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,L,0,0,W,st,U,z),dt.unbindTexture()};const as=R.createFramebuffer(),Sn=R.createFramebuffer();this.copyTextureToTexture=function(T,B,L=null,F=null,U=0,z=null){T.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1],B=arguments[2],z=arguments[3]||0,L=null),z===null&&(U!==0?(Oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),z=U,U=0):z=0);let W,st,rt,it,xt,gt,Vt,Dt,Bt;const Ht=T.isCompressedTexture?T.mipmaps[z]:T.image;if(L!==null)W=L.max.x-L.min.x,st=L.max.y-L.min.y,rt=L.isBox3?L.max.z-L.min.z:1,it=L.min.x,xt=L.min.y,gt=L.isBox3?L.min.z:0;else{const Ce=Math.pow(2,-U);W=Math.floor(Ht.width*Ce),st=Math.floor(Ht.height*Ce),T.isDataArrayTexture?rt=Ht.depth:T.isData3DTexture?rt=Math.floor(Ht.depth*Ce):rt=1,it=0,xt=0,gt=0}F!==null?(Vt=F.x,Dt=F.y,Bt=F.z):(Vt=0,Dt=0,Bt=0);const Kt=kt.convert(B.format),Lt=kt.convert(B.type);let pe;B.isData3DTexture?(C.setTexture3D(B,0),pe=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),pe=R.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),pe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);const jt=R.getParameter(R.UNPACK_ROW_LENGTH),xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),We=R.getParameter(R.UNPACK_SKIP_PIXELS),be=R.getParameter(R.UNPACK_SKIP_ROWS),en=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ht.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ht.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,it),R.pixelStorei(R.UNPACK_SKIP_ROWS,xt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,gt);const he=T.isDataArrayTexture||T.isData3DTexture,Ie=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Ce=_t.get(T),Re=_t.get(B),we=_t.get(Ce.__renderTarget),On=_t.get(Re.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,we.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let bn=0;bn<rt;bn++)he&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_t.get(T).__webglTexture,U,gt+bn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,z,Bt+bn)),R.blitFramebuffer(it,xt,W,st,Vt,Dt,W,st,R.DEPTH_BUFFER_BIT,R.NEAREST);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||T.isRenderTargetTexture||_t.has(T)){const Ce=_t.get(T),Re=_t.get(B);dt.bindFramebuffer(R.READ_FRAMEBUFFER,as),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sn);for(let we=0;we<rt;we++)he?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ce.__webglTexture,U,gt+we):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ce.__webglTexture,U),Ie?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.__webglTexture,z,Bt+we):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Re.__webglTexture,z),U!==0?R.blitFramebuffer(it,xt,W,st,Vt,Dt,W,st,R.COLOR_BUFFER_BIT,R.NEAREST):Ie?R.copyTexSubImage3D(pe,z,Vt,Dt,Bt+we,it,xt,W,st):R.copyTexSubImage2D(pe,z,Vt,Dt,it,xt,W,st);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ie?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(pe,z,Vt,Dt,Bt,W,st,rt,Kt,Lt,Ht.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(pe,z,Vt,Dt,Bt,W,st,rt,Kt,Ht.data):R.texSubImage3D(pe,z,Vt,Dt,Bt,W,st,rt,Kt,Lt,Ht):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,z,Vt,Dt,W,st,Kt,Lt,Ht.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,z,Vt,Dt,Ht.width,Ht.height,Kt,Ht.data):R.texSubImage2D(R.TEXTURE_2D,z,Vt,Dt,W,st,Kt,Lt,Ht);R.pixelStorei(R.UNPACK_ROW_LENGTH,jt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,be),R.pixelStorei(R.UNPACK_SKIP_IMAGES,en),z===0&&B.generateMipmaps&&R.generateMipmap(pe),dt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,L=null,F=null,U=0){return T.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),L=arguments[0]||null,F=arguments[1]||null,T=arguments[2],B=arguments[3],U=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,L,F,U)},this.initRenderTarget=function(T){_t.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){A=0,S=0,D=null,dt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const ma=[{id:"monza",name:"MONZA",country:"ITALY",lengthKm:5.79,turns:11,record:"1:19.119",description:"Temple of Speed — long straights, heavy braking chicanes, sweeping Parabolica.",accent:"#ef4444",defaultTime:"golden",defaultWeather:"clear"},{id:"spa",name:"SPA-FRANCORCHAMPS",country:"BELGIUM",lengthKm:7,turns:19,record:"1:44.701",description:"Ardennes rollercoaster — Eau Rouge elevation surge, Kemmel tow, changeable rain.",accent:"#06b6d4",defaultTime:"noon",defaultWeather:"dynamic"},{id:"suzuka",name:"SUZUKA",country:"JAPAN",lengthKm:5.81,turns:18,record:"1:27.064",description:"Figure-8 icon — rhythmic Esses, overpass crossover, 130R, Casio Triangle.",accent:"#f59e0b",defaultTime:"dusk",defaultWeather:"overcast"}],bs=[{id:"rossa",name:"SCUDERIA CORSA",team:"Corsa GP",primary:"#c8102e",secondary:"#121316",accent:"#f6c90e",rim:"#181a1f",caliper:"#f6c90e",helmet:"#c8102e",visor:"#ffbe0b",carbon:"gloss"},{id:"veloce",name:"SILVER ARROW",team:"Silberwerk",primary:"#161b22",secondary:"#c7d2dd",accent:"#00d2be",rim:"#0f1419",caliper:"#00d2be",helmet:"#00d2be",visor:"#111827",carbon:"satin"},{id:"papaya",name:"PAPAYA WORKS",team:"Woking Aero",primary:"#ff7a00",secondary:"#14171c",accent:"#00b4ff",rim:"#161920",caliper:"#ff7a00",helmet:"#00b4ff",visor:"#ff7a00",carbon:"matte"},{id:"taurus",name:"MIDNIGHT BULL",team:"Taurus Racing",primary:"#0f1a3c",secondary:"#d90429",accent:"#ffd60a",rim:"#13161f",caliper:"#d90429",helmet:"#ffd60a",visor:"#d90429",carbon:"matte"},{id:"british",name:"RACING EMERALD",team:"Verdant AMR",primary:"#00594f",secondary:"#0b1414",accent:"#cedc00",rim:"#141a1a",caliper:"#cedc00",helmet:"#cedc00",visor:"#00594f",carbon:"gloss"},{id:"alpine_carbon",name:"FORGED STEALTH",team:"Apex Factory",primary:"#17191d",secondary:"#2b303a",accent:"#ff2e63",rim:"#d0d5dd",caliper:"#ff2e63",helmet:"#f8fafc",visor:"#ff2e63",carbon:"forged"}],cr={id:"player1",driverName:"DRIVER 01",number:7,teamName:"Corsa GP",liveryPreset:"rossa",primaryColor:"#c8102e",secondaryColor:"#121316",accentColor:"#f6c90e",carbonFinish:"gloss",frontWingStyle:"balanced",rearWingStyle:"balanced",aeroStyle:"sculpted",rimStyle:"y_spoke",rimColor:"#181a1f",caliperColor:"#f6c90e",tireCompound:"soft",helmetColor:"#c8102e",visorColor:"#ffbe0b",setup:{frontWing:6,rearWing:6,suspension:6,brakeBias:57,diffLock:65,rideHeight:4}},Gc={quality:"ultra",planarReflection:!0,ssao:!0,volumetricLight:!0,motionBlur:!0,motionBlurStrength:.78,bloom:!0,sss:!0,colorGrade:!0,particles:!0,shadows:!0,steeringSensitivity:1,steeringResponse:1,manualGears:!1};function O0(){try{const i=localStorage.getItem("apex_gp_car_config_v1");if(i){const t=JSON.parse(i);return{...cr,...t,setup:{...cr.setup,...t.setup||{}}}}}catch{}return{...cr,setup:{...cr.setup}}}function k0(i){try{localStorage.setItem("apex_gp_car_config_v1",JSON.stringify(i))}catch{}}function B0(){try{const i=localStorage.getItem("apex_gp_graphics_v1");if(i)return{...Gc,...JSON.parse(i)}}catch{}return{...Gc}}function z0(i){try{localStorage.setItem("apex_gp_graphics_v1",JSON.stringify(i))}catch{}}class G0{renderer;width=1280;height=720;sceneRT;bloomRT1;bloomRT2;gradeRT;quadScene=new Rs;quadCam=new bo(-1,1,1,-1,0,1);quadMesh;bloomExtractMat;bloomBlurMat;gradeMat;fxaaMat;constructor(t,e,n){this.renderer=t,this.width=Math.max(1,e),this.height=Math.max(1,n);const s=new _o(this.width,this.height);s.type=$n,s.minFilter=$e,s.magFilter=$e,this.sceneRT=new rn(this.width,this.height,{minFilter:Te,magFilter:Te,format:Ze,type:Un,depthBuffer:!0,depthTexture:s});const r=Math.max(2,Math.floor(this.width/2)),a=Math.max(2,Math.floor(this.height/2));this.bloomRT1=new rn(r,a,{minFilter:Te,magFilter:Te,type:Un}),this.bloomRT2=new rn(r,a,{minFilter:Te,magFilter:Te,type:Un}),this.gradeRT=new rn(this.width,this.height,{minFilter:Te,magFilter:Te,format:Ze,type:_n});const o=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.bloomExtractMat=new Fe({vertexShader:o,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:this.sceneRT.texture},uThreshold:{value:1.08}},fragmentShader:`
        uniform sampler2D tInput;
        uniform float uThreshold;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(tInput, vUv).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float soft = smoothstep(uThreshold - 0.25, uThreshold + 0.55, lum);
          gl_FragColor = vec4(col * soft * 0.85, 1.0);
        }
      `}),this.bloomBlurMat=new Fe({vertexShader:o,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDir:{value:new at(1,0)},uTexel:{value:new at(1/r,1/a)}},fragmentShader:`
        uniform sampler2D tInput;
        uniform vec2 uDir;
        uniform vec2 uTexel;
        varying vec2 vUv;
        void main() {
          vec2 step = uDir * uTexel * 2.1;
          vec3 sum = texture2D(tInput, vUv).rgb * 0.227027;
          sum += texture2D(tInput, vUv + step * 1.3846).rgb * 0.316216;
          sum += texture2D(tInput, vUv - step * 1.3846).rgb * 0.316216;
          sum += texture2D(tInput, vUv + step * 3.2307).rgb * 0.070270;
          sum += texture2D(tInput, vUv - step * 3.2307).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `}),this.gradeMat=new Fe({vertexShader:o,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},tBloom:{value:this.bloomRT1.texture},uResolution:{value:new at(this.width,this.height)},uNear:{value:.2},uFar:{value:3e3},uSunScreen:{value:new at(.5,.72)},uSunVisible:{value:0},uSunColor:{value:new Rt("#ffd699")},uEnableSSAO:{value:1},uEnableVolumetric:{value:1},uEnableBloom:{value:1},uEnableMotionBlur:{value:1},uEnableColorGrade:{value:1},uMotionStrength:{value:0},uYawBlur:{value:0},uRainIntensity:{value:0},uTime:{value:0},uExposure:{value:1.08},uLift:{value:new y(0,0,0)},uGamma:{value:new y(1,1,1)},uGain:{value:new y(1,1,1)},uSaturation:{value:1.12},uContrast:{value:1.08}},fragmentShader:`
        uniform sampler2D tScene;
        uniform sampler2D tDepth;
        uniform sampler2D tBloom;
        uniform vec2 uResolution;
        uniform float uNear;
        uniform float uFar;
        uniform vec2 uSunScreen;
        uniform float uSunVisible;
        uniform vec3 uSunColor;
        uniform float uEnableSSAO;
        uniform float uEnableVolumetric;
        uniform float uEnableBloom;
        uniform float uEnableMotionBlur;
        uniform float uEnableColorGrade;
        uniform float uMotionStrength;
        uniform float uYawBlur;
        uniform float uRainIntensity;
        uniform float uTime;
        uniform float uExposure;
        uniform vec3 uLift;
        uniform vec3 uGamma;
        uniform vec3 uGain;
        uniform float uSaturation;
        uniform float uContrast;
        varying vec2 vUv;

        float linearizeDepth(float d) {
          float z = d * 2.0 - 1.0;
          return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
        }

        // Smooth noise-free Horizon-style Contact AO (zero speckle!)
        float computeCleanSSAO(vec2 uv, float centerZ) {
          if (centerZ > 120.0 || centerZ < 0.25) return 1.0;
          vec2 texel = 1.0 / uResolution;
          float radius = clamp(12.0 / (centerZ * 0.28 + 1.0), 2.0, 11.0);
          float occ = 0.0;
          // Symmetrical 8-direction fixed-angle ring eliminates stochastic speckle completely!
          const int DIRS = 8;
          for (int i = 0; i < DIRS; i++) {
            float ang = float(i) * 0.78539816;
            vec2 dir = vec2(cos(ang), sin(ang)) * texel;
            float sz1 = linearizeDepth(texture2D(tDepth, clamp(uv + dir * radius * 0.55, 0.001, 0.999)).r);
            float sz2 = linearizeDepth(texture2D(tDepth, clamp(uv + dir * radius, 0.001, 0.999)).r);
            float d1 = centerZ - sz1;
            float d2 = centerZ - sz2;
            occ += smoothstep(0.06, 0.55, d1) * (1.0 - smoothstep(0.55, 2.8, d1));
            occ += smoothstep(0.10, 0.85, d2) * (1.0 - smoothstep(0.85, 3.8, d2)) * 0.65;
          }
          float ao = 1.0 - clamp((occ / float(DIRS)) * 0.34, 0.0, 0.42);
          return mix(ao, 1.0, smoothstep(42.0, 115.0, centerZ));
        }

        vec3 acesFilm(vec3 x) {
          float a = 2.51;
          float b = 0.03;
          float c = 2.43;
          float d = 0.59;
          float e = 0.14;
          return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
        }

        void main() {
          vec2 toCenter = vUv - vec2(0.5, 0.46);
          float radialDist = length(toCenter);

          // 1. Velocity-aware Radial + Cornering Motion Blur (focal car stays razor crisp!)
          vec3 col;
          if (uEnableMotionBlur > 0.5 && (uMotionStrength > 0.015 || abs(uYawBlur) > 0.01)) {
            float edgeMask = smoothstep(0.16, 0.62, radialDist);
            vec2 blurVec = toCenter * uMotionStrength * 0.044 * edgeMask + vec2(uYawBlur * 0.016, 0.0) * edgeMask;
            col = vec3(0.0);
            const int TAPS = 9;
            float wSum = 0.0;
            for (int i = 0; i < TAPS; i++) {
              float t = (float(i) / float(TAPS - 1)) - 0.5;
              float w = 1.0 - abs(t) * 1.1;
              vec2 suv = clamp(vUv + blurVec * t, 0.001, 0.999);
              col += texture2D(tScene, suv).rgb * w;
              wSum += w;
            }
            col /= wSum;

            float ca = uMotionStrength * 0.002 * edgeMask;
            if (ca > 0.0002) {
              col.r = mix(col.r, texture2D(tScene, clamp(vUv + toCenter * ca, 0.001, 0.999)).r, 0.55);
              col.b = mix(col.b, texture2D(tScene, clamp(vUv - toCenter * ca, 0.001, 0.999)).b, 0.55);
            }
          } else {
            col = texture2D(tScene, vUv).rgb;
          }

          // 2. Smooth Noise-Free Screen-Space Ambient Occlusion (SSAO)
          if (uEnableSSAO > 0.5) {
            float centerZ = linearizeDepth(texture2D(tDepth, vUv).r);
            col *= computeCleanSSAO(vUv, centerZ);
          }

          // 3. Crepuscular Volumetric God-Ray Shafts
          if (uEnableVolumetric > 0.5 && uSunVisible > 0.01) {
            vec2 delta = (vUv - uSunScreen) * (1.0 / 24.0) * 0.88;
            vec2 suv = vUv;
            float illum = 1.0;
            float rays = 0.0;
            for (int i = 0; i < 24; i++) {
              suv -= delta;
              if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) break;
              float d = texture2D(tDepth, suv).r;
              float skyMask = smoothstep(0.9965, 0.9996, d);
              rays += skyMask * illum;
              illum *= 0.945;
            }
            float distSun = length(vUv - uSunScreen);
            float falloff = exp(-distSun * 1.45);
            col += uSunColor * (rays / 24.0) * uSunVisible * falloff * (0.42 + uRainIntensity * 0.14);
          }

          // 4. HDR Bloom composite
          if (uEnableBloom > 0.5) {
            col += texture2D(tBloom, vUv).rgb * 0.36;
          }

          // 5. ACES Filmic Tone Mapping
          col *= uExposure;
          col = acesFilm(col);

          // 6. Cinema Color Grade (subtle calibrated film grain — silky clean shadows!)
          if (uEnableColorGrade > 0.5) {
            col = max(col + uLift * (1.0 - col), 0.0);
            col = pow(max(col, 0.0001), 1.0 / uGamma) * uGain;
            float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
            col = mix(vec3(luma), col, uSaturation);
            col = (col - 0.5) * uContrast + 0.5;
            col = clamp(col, 0.0, 1.0);

            float vig = 1.0 - smoothstep(0.42, 0.96, radialDist) * (0.22 + uMotionStrength * 0.12);
            col *= vig;

            float grain = (fract(sin(dot(vUv * uResolution + fract(uTime * 11.3) * 70.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.006;
            col = clamp(col + grain, 0.0, 1.0);
          }

          // sRGB encoding + luma in alpha for FXAA pass!
          col = pow(max(col, 0.0), vec3(1.0 / 2.2));
          float outLuma = dot(col, vec3(0.299, 0.587, 0.114));
          gl_FragColor = vec4(col, outLuma);
        }
      `}),this.fxaaMat=new Fe({vertexShader:o,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:this.gradeRT.texture},uTexel:{value:new at(1/this.width,1/this.height)}},fragmentShader:`
        uniform sampler2D tInput;
        uniform vec2 uTexel;
        varying vec2 vUv;

        void main() {
          vec4 rgbaM = texture2D(tInput, vUv);
          float lumaM = rgbaM.a;
          float lumaN = texture2D(tInput, vUv + vec2(0.0, uTexel.y)).a;
          float lumaS = texture2D(tInput, vUv - vec2(0.0, uTexel.y)).a;
          float lumaE = texture2D(tInput, vUv + vec2(uTexel.x, 0.0)).a;
          float lumaW = texture2D(tInput, vUv - vec2(uTexel.x, 0.0)).a;

          float lumaMin = min(lumaM, min(min(lumaN, lumaS), min(lumaE, lumaW)));
          float lumaMax = max(lumaM, max(max(lumaN, lumaS), max(lumaE, lumaW)));
          float range = lumaMax - lumaMin;

          if (range < max(0.0312, lumaMax * 0.125)) {
            gl_FragColor = vec4(rgbaM.rgb, 1.0);
            return;
          }

          float lumaNW = texture2D(tInput, vUv + vec2(-uTexel.x, uTexel.y)).a;
          float lumaNE = texture2D(tInput, vUv + vec2(uTexel.x, uTexel.y)).a;
          float lumaSW = texture2D(tInput, vUv + vec2(-uTexel.x, -uTexel.y)).a;
          float lumaSE = texture2D(tInput, vUv + vec2(uTexel.x, -uTexel.y)).a;

          vec2 dir;
          dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
          dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));
          float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) * 0.03125, 0.0078125);
          float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
          dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;

          vec3 rgbA = 0.5 * (
            texture2D(tInput, vUv + dir * (1.0/3.0 - 0.5)).rgb +
            texture2D(tInput, vUv + dir * (2.0/3.0 - 0.5)).rgb
          );
          vec3 rgbB = rgbA * 0.5 + 0.25 * (
            texture2D(tInput, vUv + dir * -0.5).rgb +
            texture2D(tInput, vUv + dir * 0.5).rgb
          );
          float lumaB = dot(rgbB, vec3(0.299, 0.587, 0.114));
          vec3 finalCol = (lumaB < lumaMin || lumaB > lumaMax) ? rgbA : rgbB;
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `}),this.quadMesh=new Nt(new Qe(2,2),this.gradeMat),this.quadScene.add(this.quadMesh)}setSize(t,e){const n=Math.max(1,Math.floor(t)),s=Math.max(1,Math.floor(e));if(n===this.width&&s===this.height)return;this.width=n,this.height=s,this.sceneRT.setSize(n,s),this.gradeRT.setSize(n,s);const r=Math.max(2,Math.floor(n/2)),a=Math.max(2,Math.floor(s/2));this.bloomRT1.setSize(r,a),this.bloomRT2.setSize(r,a),this.gradeMat.uniforms.uResolution.value.set(n,s),this.bloomBlurMat.uniforms.uTexel.value.set(1/r,1/a),this.fxaaMat.uniforms.uTexel.value.set(1/n,1/s)}render(t,e,n,s,r,a,o,c,l,h){const f=this.renderer.getRenderTarget();if(this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(),this.renderer.render(t,e),n.bloom){this.quadMesh.material=this.bloomExtractMat,this.bloomExtractMat.uniforms.tInput.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCam),this.quadMesh.material=this.bloomBlurMat;for(let E=0;E<2;E++)this.bloomBlurMat.uniforms.tInput.value=this.bloomRT1.texture,this.bloomBlurMat.uniforms.uDir.value.set(1,0),this.renderer.setRenderTarget(this.bloomRT2),this.renderer.render(this.quadScene,this.quadCam),this.bloomBlurMat.uniforms.tInput.value=this.bloomRT2.texture,this.bloomBlurMat.uniforms.uDir.value.set(0,1),this.renderer.setRenderTarget(this.bloomRT1),this.renderer.render(this.quadScene,this.quadCam)}const d=e.position.clone().addScaledVector(s,1e3).project(e),m=s.dot(e.getWorldDirection(new y)),v=a?a.sunElevation:.35,g=m>.1&&v>-.05&&a?tn.clamp(m*1.4,0,1)*(1-a.cloudCover*.72)*tn.smoothstep(v,-.04,.12):0,u=this.gradeMat.uniforms;u.uNear.value=e.near,u.uFar.value=e.far,u.uSunScreen.value.set(d.x*.5+.5,d.y*.5+.5),u.uSunVisible.value=n.volumetricLight?g:0,u.uSunColor.value.copy(r),u.uEnableSSAO.value=n.ssao?1:0,u.uEnableVolumetric.value=n.volumetricLight?1:0,u.uEnableBloom.value=n.bloom?1:0,u.uEnableMotionBlur.value=n.motionBlur?1:0,u.uEnableColorGrade.value=n.colorGrade?1:0,u.uMotionStrength.value=n.motionBlur?tn.clamp(o*n.motionBlurStrength,0,1.5):0,u.uYawBlur.value=n.motionBlur?tn.clamp(c*.35*n.motionBlurStrength,-1,1):0,u.uRainIntensity.value=a?a.rainIntensity:0,u.uTime.value=l,a?a.sunElevation<.02?(u.uExposure.value=1.28,u.uLift.value.set(-.006,.004,.018),u.uGamma.value.set(1.02,1.03,1.05),u.uGain.value.set(1.06,1.02,.98),u.uSaturation.value=1.14,u.uContrast.value=1.11):a.rainIntensity>.25?(u.uExposure.value=1.14,u.uLift.value.set(-.005,0,.014),u.uGamma.value.set(1,1.01,1.04),u.uGain.value.set(.98,1,1.06),u.uSaturation.value=.96,u.uContrast.value=1.1):a.sunElevation<.26?(u.uExposure.value=1.08,u.uLift.value.set(.01,.002,-.008),u.uGamma.value.set(1.04,1.01,.96),u.uGain.value.set(1.09,1.02,.93),u.uSaturation.value=1.16,u.uContrast.value=1.09):(u.uExposure.value=.98,u.uLift.value.set(0,0,.004),u.uGamma.value.set(1.01,1.01,1),u.uGain.value.set(1.02,1.01,1),u.uSaturation.value=1.1,u.uContrast.value=1.06):(u.uExposure.value=1.18,u.uLift.value.set(-.004,0,.008),u.uGamma.value.set(1.02,1.02,1.03),u.uGain.value.set(1.04,1.03,1.05),u.uSaturation.value=1.12,u.uContrast.value=1.1),this.quadMesh.material=this.gradeMat,this.renderer.setRenderTarget(this.gradeRT),this.renderer.render(this.quadScene,this.quadCam),this.quadMesh.material=this.fxaaMat,this.fxaaMat.uniforms.tInput.value=this.gradeRT.texture,this.renderer.setRenderTarget(f),h?(this.renderer.setScissorTest(!0),this.renderer.setViewport(h.x,h.y,h.w,h.h),this.renderer.setScissor(h.x,h.y,h.w,h.h),this.renderer.render(this.quadScene,this.quadCam),this.renderer.setScissorTest(!1)):this.renderer.render(this.quadScene,this.quadCam)}dispose(){this.sceneRT.dispose(),this.bloomRT1.dispose(),this.bloomRT2.dispose(),this.gradeRT.dispose(),this.bloomExtractMat.dispose(),this.bloomBlurMat.dispose(),this.gradeMat.dispose(),this.fxaaMat.dispose(),this.quadMesh.geometry.dispose()}}class V0{ctx=null;masterGain=null;engOsc1=null;engOsc2=null;engOsc3=null;engGain=null;engFilter=null;turboOsc=null;turboGain=null;tireNoiseGain=null;tireFilter=null;rainNoiseGain=null;windNoiseGain=null;muted=!1;started=!1;unlock(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.34,this.masterGain.connect(this.ctx.destination),this.engFilter=this.ctx.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=1400,this.engFilter.Q.value=2.4,this.engGain=this.ctx.createGain(),this.engGain.gain.value=0,this.engFilter.connect(this.engGain),this.engGain.connect(this.masterGain),this.engOsc1=this.ctx.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc1.frequency.value=120,this.engOsc1.connect(this.engFilter),this.engOsc2=this.ctx.createOscillator(),this.engOsc2.type="triangle",this.engOsc2.frequency.value=240,this.engOsc2.connect(this.engFilter),this.engOsc3=this.ctx.createOscillator(),this.engOsc3.type="sawtooth",this.engOsc3.frequency.value=360;const e=this.ctx.createGain();e.gain.value=.4,this.engOsc3.connect(e),e.connect(this.engFilter),this.turboOsc=this.ctx.createOscillator(),this.turboOsc.type="sine",this.turboOsc.frequency.value=900,this.turboGain=this.ctx.createGain(),this.turboGain.gain.value=0,this.turboOsc.connect(this.turboGain),this.turboGain.connect(this.masterGain);const n=this.ctx.sampleRate*2,s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let f=0;f<n;f++)r[f]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=s,a.loop=!0,this.tireFilter=this.ctx.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=1650,this.tireFilter.Q.value=5.5,this.tireNoiseGain=this.ctx.createGain(),this.tireNoiseGain.gain.value=0,a.connect(this.tireFilter),this.tireFilter.connect(this.tireNoiseGain),this.tireNoiseGain.connect(this.masterGain);const o=this.ctx.createBufferSource();o.buffer=s,o.loop=!0;const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=1400,this.rainNoiseGain=this.ctx.createGain(),this.rainNoiseGain.gain.value=0,o.connect(c),c.connect(this.rainNoiseGain),this.rainNoiseGain.connect(this.masterGain);const l=this.ctx.createBufferSource();l.buffer=s,l.loop=!0;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=420,h.Q.value=.8,this.windNoiseGain=this.ctx.createGain(),this.windNoiseGain.gain.value=0,l.connect(h),h.connect(this.windNoiseGain),this.windNoiseGain.connect(this.masterGain),this.engOsc1.start(),this.engOsc2.start(),this.engOsc3.start(),this.turboOsc.start(),a.start(),o.start(),l.start(),this.started=!0}catch{}}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.34,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceEngine(){if(!this.ctx||!this.engGain||!this.turboGain||!this.tireNoiseGain||!this.windNoiseGain)return;const t=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(0,t,.08),this.turboGain.gain.setTargetAtTime(0,t,.08),this.tireNoiseGain.gain.setTargetAtTime(0,t,.08),this.windNoiseGain.gain.setTargetAtTime(0,t,.08)}update(t,e,n,s,r,a,o){if(!this.ctx||!this.started)return;const c=this.ctx.currentTime,l=Math.max(.18,Math.min(1.05,t/Math.max(1e3,e))),h=78+l*275;this.engOsc1?.frequency.setTargetAtTime(h,c,.03),this.engOsc2?.frequency.setTargetAtTime(h*2.01,c,.03),this.engOsc3?.frequency.setTargetAtTime(h*3,c,.03),this.engFilter?.frequency.setTargetAtTime(600+l*2400+n*1600,c,.04),this.engGain?.gain.setTargetAtTime(.08+n*.14+l*.08,c,.04),this.turboOsc?.frequency.setTargetAtTime(950+l*2600+(o?650:0),c,.05),this.turboGain?.gain.setTargetAtTime(.008+l*.018+(o?.025:0),c,.06);const f=Math.min(.18,Math.max(0,r-.12)*.25);this.tireNoiseGain?.gain.setTargetAtTime(f,c,.04),this.tireFilter?.frequency.setTargetAtTime(1400+r*850,c,.04),this.rainNoiseGain?.gain.setTargetAtTime(a*.14,c,.15),this.windNoiseGain?.gain.setTargetAtTime(Math.min(.16,s/340*.14),c,.08)}playShiftPop(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(145,t),e.frequency.exponentialRampToValueAtTime(38,t+.085),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.1)}playCountdownBeep(t=!1){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t?880:440,e),s.gain.setValueAtTime(t?.35:.22,e),s.gain.exponentialRampToValueAtTime(.001,e+(t?.42:.18)),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+(t?.45:.2))}playThunder(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=2.6,n=this.ctx.createBuffer(1,this.ctx.sampleRate*e,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(this.ctx.sampleRate*.9));const r=this.ctx.createBufferSource();r.buffer=n;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(220,t),a.frequency.exponentialRampToValueAtTime(55,t+e);const o=this.ctx.createGain();o.gain.setValueAtTime(.55,t),o.gain.exponentialRampToValueAtTime(.001,t+e),r.connect(a),a.connect(o),o.connect(this.masterGain),r.start(t)}}class de{perm;constructor(t=1337){this.perm=new Uint8Array(512);const e=new Uint8Array(256);for(let r=0;r<256;r++)e[r]=r;let n=t>>>0;const s=()=>(n=n*1664525+1013904223>>>0,n/4294967296);for(let r=255;r>0;r--){const a=Math.floor(s()*(r+1)),o=e[r];e[r]=e[a],e[a]=o}for(let r=0;r<512;r++)this.perm[r]=e[r&255]}static fade(t){return t*t*t*(t*(t*6-15)+10)}static lerp(t,e,n){return t+(e-t)*n}static grad2(t,e,n){switch(t&7){case 0:return e+n;case 1:return-e+n;case 2:return e-n;case 3:return-e-n;case 4:return e;case 5:return-e;case 6:return n;default:return-n}}perlin2(t,e){const n=Math.floor(t)&255,s=Math.floor(e)&255,r=t-Math.floor(t),a=e-Math.floor(e),o=de.fade(r),c=de.fade(a),l=this.perm[this.perm[n]+s],h=this.perm[this.perm[n]+s+1],f=this.perm[this.perm[n+1]+s],p=this.perm[this.perm[n+1]+s+1],d=de.lerp(de.grad2(l,r,a),de.grad2(f,r-1,a),o),m=de.lerp(de.grad2(h,r,a-1),de.grad2(p,r-1,a-1),o);return de.lerp(d,m,c)*.7071}tileablePerlin2(t,e,n,s){const r=Math.floor(t),a=Math.floor(e),o=t-r,c=e-a,l=de.fade(o),h=de.fade(c),f=(A,S)=>(A%S+S)%S,p=f(r,n)&255,d=f(r+1,n)&255,m=f(a,s)&255,v=f(a+1,s)&255,g=this.perm[this.perm[p]+m],u=this.perm[this.perm[p]+v],E=this.perm[this.perm[d]+m],x=this.perm[this.perm[d]+v],_=de.lerp(de.grad2(g,o,c),de.grad2(E,o-1,c),l),N=de.lerp(de.grad2(u,o,c-1),de.grad2(x,o-1,c-1),l);return de.lerp(_,N,h)*.7071}fbm2(t,e,n=5,s=2,r=.5){let a=0,o=.5,c=1,l=0;for(let h=0;h<n;h++)a+=o*this.perlin2(t*c,e*c),l+=o,c*=s,o*=r;return a/l}tileableFbm2(t,e,n=4,s=5){let r=0,a=.5,o=n,c=0;for(let l=0;l<s;l++)r+=a*this.tileablePerlin2(t*o,e*o,o,o),c+=a,o*=2,a*=.5;return r/c*.5+.5}tileableWorley2(t,e,n=8){const s=t*n,r=e*n,a=Math.floor(s),o=Math.floor(r);let c=999;for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){const f=((a+h)%n+n)%n,p=((o+l)%n+n)%n,d=this.perm[this.perm[f&255]+(p&255)&255]/255,m=this.perm[this.perm[f+37&255]+(p+91&255)&255]/255,v=a+h+.1+d*.8,g=o+l+.1+m*.8,u=Math.hypot(s-v,r-g);u<c&&(c=u)}return Math.min(1,c)}hash2(t,e){const n=Math.sin(t*127.1+e*311.7)*43758.5453123;return n-Math.floor(n)}}function It(i,t,e){return i<t?t:i>e?e:i}function ie(i,t,e){return i+(t-i)*e}function me(i){const t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");return[t,e]}function le(i,t=1,e=1,n=!1){const s=new xn(i);return s.wrapS=ws,s.wrapT=ws,s.repeat.set(t,e),s.anisotropy=8,s.colorSpace=n?Ae:Ln,s.needsUpdate=!0,s}function ns(i,t,e=2.8){const[n,s]=me(t),r=s.createImageData(t,t),a=r.data,o=(c,l)=>i[(l+t)%t*t+(c+t)%t];for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=(o(l+1,c)-o(l-1,c))*e,f=(o(l,c+1)-o(l,c-1))*e,p=-h,d=-f,m=1,v=1/Math.hypot(p,d,m),g=(c*t+l)*4;a[g]=It(Math.round((p*v*.5+.5)*255),0,255),a[g+1]=It(Math.round((d*v*.5+.5)*255),0,255),a[g+2]=It(Math.round((m*v*.5+.5)*255),0,255),a[g+3]=255}return s.putImageData(r,0,0),n}function H0(i=512){const t=new de(2026),[e,n]=me(i),[s,r]=me(i),[a,o]=me(i),c=n.createImageData(i,i),l=r.createImageData(i,i),h=o.createImageData(i,i),f=new Float32Array(i*i);for(let d=0;d<i;d++){const m=d/i;for(let v=0;v<i;v++){const g=v/i,u=t.tileableFbm2(g,m,4,4),E=t.tileableWorley2(g,m,36),x=t.hash2(v*1.13,d*1.71),_=1-E,N=u*.35+_*.42+x*.23;f[d*i+v]=N;const A=x>.965?36:0,S=It(Math.round(42+u*22+_*26+x*14+A),22,165),D=x>.85?4:0,w=(d*i+v)*4;c.data[w]=It(S+D,0,255),c.data[w+1]=S,c.data[w+2]=It(S+3,0,255),c.data[w+3]=255;const M=It(Math.round((.88-_*.24-(A>0?.2:0)+(u-.5)*.16)*255),80,245);l.data[w]=M,l.data[w+1]=M,l.data[w+2]=M,l.data[w+3]=255;const P=It(Math.round((.68+N*.36)*255),115,255);h.data[w]=P,h.data[w+1]=P,h.data[w+2]=P,h.data[w+3]=255}}n.putImageData(c,0,0),r.putImageData(l,0,0),o.putImageData(h,0,0);const p=ns(f,i,3.6);return{map:le(e,1,1,!0),normalMap:le(p,1,1,!1),roughnessMap:le(s,1,1,!1),aoMap:le(a,1,1,!1)}}function W0(i=256){const[t,e]=me(i),[n,s]=me(i),[r,a]=me(i),o=e.createImageData(i,i),c=s.createImageData(i,i),l=a.createImageData(i,i),h=new Float32Array(i*i),f=16;for(let p=0;p<i;p++)for(let d=0;d<i;d++){const m=Math.floor(d/f),v=Math.floor(p/f),g=d%f/f,u=p%f/f,E=(m+v)%4<2,x=E?Math.sin(g*Math.PI)*(.8+.2*Math.sin(u*Math.PI)):Math.sin(u*Math.PI)*(.8+.2*Math.sin(g*Math.PI)),_=E?Math.sin(u*Math.PI*6)*.08:Math.sin(g*Math.PI*6)*.08,N=It(x+_,0,1);h[p*i+d]=N;const A=E?26+N*46:16+N*28,S=(p*i+d)*4;o.data[S]=A,o.data[S+1]=A+1,o.data[S+2]=A+4,o.data[S+3]=255;const D=It(Math.round((E?.24:.42)*255+(1-N)*45),40,200);c.data[S]=D,c.data[S+1]=D,c.data[S+2]=D,c.data[S+3]=255;const w=It(Math.round((.55+N*.45)*255),110,255);l.data[S]=w,l.data[S+1]=w,l.data[S+2]=w,l.data[S+3]=255}return e.putImageData(o,0,0),s.putImageData(c,0,0),a.putImageData(l,0,0),{map:le(t,4,4,!0),normalMap:le(ns(h,i,2.4),4,4,!1),roughnessMap:le(n,4,4,!1),aoMap:le(r,4,4,!1)}}function X0(i=256){const t=new de(777),[e,n]=me(i),[s,r]=me(i),[a,o]=me(i),c=new Float32Array(i*i);n.fillStyle="#14161a",n.fillRect(0,0,i,i),r.fillStyle="#484848",r.fillRect(0,0,i,i),o.fillStyle="#d0d0d0",o.fillRect(0,0,i,i);for(let h=0;h<420;h++){const f=t.hash2(h,1.2)*i,p=t.hash2(h,3.7)*i,d=10+t.hash2(h,5.1)*26,m=5+t.hash2(h,7.9)*14,v=t.hash2(h,9.4)*Math.PI*2,g=Math.round(14+t.hash2(h,11.3)*58),u=Math.round(32+t.hash2(h,13.7)*120);for(const E of[-i,0,i])for(const x of[-i,0,i])Math.abs(f+E-i/2)>i*.72||Math.abs(p+x-i/2)>i*.72||(n.save(),n.translate(f+E,p+x),n.rotate(v),n.fillStyle=`rgb(${g},${g+2},${g+6})`,n.fillRect(-d/2,-m/2,d,m),n.restore(),r.save(),r.translate(f+E,p+x),r.rotate(v),r.fillStyle=`rgb(${u},${u},${u})`,r.fillRect(-d/2,-m/2,d,m),r.restore())}const l=n.getImageData(0,0,i,i).data;for(let h=0;h<i*i;h++)c[h]=l[h*4]/255;return{map:le(e,3,3,!0),normalMap:le(ns(c,i,1.8),3,3,!1),roughnessMap:le(s,3,3,!1),aoMap:le(a,3,3,!1)}}function q0(i=512){const t=new de(4242),[e,n]=me(i),[s,r]=me(i),[a,o]=me(i),c=n.createImageData(i,i),l=r.createImageData(i,i),h=o.createImageData(i,i),f=new Float32Array(i*i);for(let p=0;p<i;p++)for(let d=0;d<i;d++){const m=d/i,v=p/i,g=t.tileableFbm2(m,v,4,4),u=t.tileableFbm2(m*2,v*2,16,2),E=t.hash2(d*.7,p*1.9),x=(p*i+d)*4;f[p*i+d]=g*.4+u*.4+E*.2;const _=It(Math.round(34+g*34+E*14),18,96),N=It(Math.round(68+g*48+u*26+E*12),40,145),A=It(Math.round(24+g*20+E*8),14,62);c.data[x]=_,c.data[x+1]=N,c.data[x+2]=A,c.data[x+3]=255;const S=It(Math.round((.76+(1-u)*.2)*255),160,250);l.data[x]=S,l.data[x+1]=S,l.data[x+2]=S,l.data[x+3]=255;const D=It(Math.round((.62+u*.38)*255),115,255);h.data[x]=D,h.data[x+1]=D,h.data[x+2]=D,h.data[x+3]=255}return n.putImageData(c,0,0),r.putImageData(l,0,0),o.putImageData(h,0,0),{map:le(e,42,42,!0),normalMap:le(ns(f,i,2.2),42,42,!1),roughnessMap:le(s,42,42,!1),aoMap:le(a,42,42,!1)}}function $0(i=256){const t=new de(9001),[e,n]=me(i),[s,r]=me(i),[a,o]=me(i),c=n.createImageData(i,i),l=r.createImageData(i,i),h=o.createImageData(i,i),f=new Float32Array(i*i);for(let p=0;p<i;p++)for(let d=0;d<i;d++){const m=d/i,v=p/i,g=1-t.tileableWorley2(m,v,24),u=t.tileableFbm2(m,v,6,3),E=t.hash2(d,p);f[p*i+d]=g*.65+u*.25+E*.1;const x=(p*i+d)*4,_=115+u*46+g*38+(E-.5)*26;c.data[x]=It(Math.round(_*1.05),0,255),c.data[x+1]=It(Math.round(_*.96),0,255),c.data[x+2]=It(Math.round(_*.8),0,255),c.data[x+3]=255;const N=It(Math.round((.8+(1-g)*.18)*255),180,255);l.data[x]=N,l.data[x+1]=N,l.data[x+2]=N,l.data[x+3]=255;const A=It(Math.round((.52+g*.48)*255),100,255);h.data[x]=A,h.data[x+1]=A,h.data[x+2]=A,h.data[x+3]=255}return n.putImageData(c,0,0),r.putImageData(l,0,0),o.putImageData(h,0,0),{map:le(e,1,1,!0),normalMap:le(ns(f,i,3.8),1,1,!1),roughnessMap:le(s,1,1,!1),aoMap:le(a,1,1,!1)}}function Y0(i=256){const t=new de(555),[e,n]=me(i),[s,r]=me(i),[a,o]=me(i),c=n.createImageData(i,i),l=r.createImageData(i,i),h=o.createImageData(i,i),f=new Float32Array(i*i);for(let p=0;p<i;p++)for(let d=0;d<i;d++){const m=t.tileableFbm2(d/i,p/i,4,4),v=t.hash2(d,p),g=d%64<2||p%128<2?.5:1;f[p*i+d]=(m*.6+v*.4)*g;const u=It(Math.round((130+m*42+v*14)*(.65+.35*g)),45,220),E=(p*i+d)*4;c.data[E]=u,c.data[E+1]=u,c.data[E+2]=It(u+3,0,255),c.data[E+3]=255;const x=It(Math.round((.72+m*.22)*255),140,250);l.data[E]=x,l.data[E+1]=x,l.data[E+2]=x,l.data[E+3]=255;const _=It(Math.round(g*240+15),100,255);h.data[E]=_,h.data[E+1]=_,h.data[E+2]=_,h.data[E+3]=255}return n.putImageData(c,0,0),r.putImageData(l,0,0),o.putImageData(h,0,0),{map:le(e,1,1,!0),normalMap:le(ns(f,i,2.1),1,1,!1),roughnessMap:le(s,1,1,!1),aoMap:le(a,1,1,!1)}}function Z0(){const i=new de(321),[t,e]=me(256);for(let n=0;n<256;n++){const s=Math.floor(n/64)%2===0;for(let r=0;r<256;r++){const a=.72+.28*i.fbm2(r*.05,n*.05,3),o=Math.sin(n%16/16*Math.PI)*16,c=r>30&&r<160?i.fbm2(r*.1,n*.04,2)*.25:0,l=s?It(Math.round((215+o)*a-c*85),40,255):It(Math.round((228+o)*a-c*90),50,255),h=s?It(Math.round((30+o*.4)*a),10,120):It(Math.round((230+o)*a-c*90),50,255),f=s?It(Math.round((34+o*.4)*a),10,120):It(Math.round((224+o)*a-c*90),50,255);e.fillStyle=`rgb(${l},${h},${f})`,e.fillRect(r,n,1,1)}}return le(t,1,1,!0)}function K0(){const[i,t]=me(512);t.fillStyle="#e6e8ec",t.fillRect(0,0,512,512);const e=["#dc2626","#f8fafc","#18181b","#f8fafc"];for(let n=0;n<4;n++)t.fillStyle=e[n],t.fillRect(n*128,0,128,512);return t.fillStyle="#facc15",t.fillRect(0,468,512,44),t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,0,512,32),t.fillRect(0,240,512,24),t.fillStyle="rgba(255,255,255,0.9)",t.font="bold 54px sans-serif",t.textAlign="center",t.fillText("APEX",64,200),t.fillText("GP",320,200),le(i,1,1,!0)}function j0(){const i=new de(1111),[t,e]=me(256),n=e.createImageData(256,256);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const a=i.tileableFbm2(r/256,s/256,4,4),o=It(Math.round((.08+a*.24)*255),10,120),c=(s*256+r)*4;n.data[c]=o,n.data[c+1]=o,n.data[c+2]=o,n.data[c+3]=255}return e.putImageData(n,0,0),le(t,1,1,!1)}function J0(){const[i,t]=me(256),e=t.createImageData(256,256);for(let n=0;n<256;n++){const s=Math.sin(n/256*Math.PI*4)*.72+Math.sin(n/256*Math.PI*8)*.2,r=It(Math.round((s*.5+.5)*255),0,255);for(let a=0;a<256;a++){const o=a%64>29&&a%64<35&&n%64>29&&n%64<35?210:128,c=(n*256+a)*4;e.data[c]=o,e.data[c+1]=r,e.data[c+2]=240,e.data[c+3]=255}}return t.putImageData(e,0,0),le(i,1,1,!1)}function Q0(){const[i,t]=me(256);t.clearRect(0,0,256,256),t.strokeStyle="rgba(205,214,224,0.82)",t.lineWidth=2.4;const e=16;for(let n=-256;n<512;n+=e)t.beginPath(),t.moveTo(n,0),t.lineTo(n+256,256),t.stroke(),t.beginPath(),t.moveTo(n,256),t.lineTo(n+256,0),t.stroke();t.strokeStyle="rgba(180,190,202,0.9)",t.lineWidth=4;for(const n of[32,96,160,224])t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();return le(i,1,1,!0)}function tg(){const i=new de(808),[t,e]=me(512);e.clearRect(0,0,512,512),e.strokeStyle="#382a1e",e.lineWidth=6,e.beginPath(),e.moveTo(256,490),e.quadraticCurveTo(240,310,260,110),e.stroke();for(let s=0;s<6;s++){const r=s%2===0?-1:1,a=410-s*54;e.lineWidth=3.5,e.beginPath(),e.moveTo(252,a),e.quadraticCurveTo(252+r*65,a-35,252+r*130,a-70),e.stroke()}for(let s=0;s<190;s++){const r=i.hash2(s,1.3)*Math.PI*2,a=Math.sqrt(i.hash2(s,3.7))*205,o=256+Math.cos(r)*a*.96,c=248+Math.sin(r)*a*.88,l=24+i.hash2(s,5.9)*26,h=l*(.44+i.hash2(s,7.1)*.24),f=r+(i.hash2(s,9.2)-.5)*1.4,p=i.hash2(s,11.4),d=Math.round(28+p*48),m=Math.round(72+p*82),v=Math.round(22+p*28);e.save(),e.translate(o,c),e.rotate(f),e.fillStyle=`rgb(${d},${m},${v})`,e.beginPath(),e.moveTo(-l*.5,0),e.quadraticCurveTo(0,-h,l*.5,0),e.quadraticCurveTo(0,h,-l*.5,0),e.fill(),e.strokeStyle=`rgba(${d+36},${m+38},${v+20},0.48)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(-l*.4,0),e.lineTo(l*.42,0),e.stroke(),e.restore()}const n=new xn(t);return n.colorSpace=Ae,n.anisotropy=4,n.needsUpdate=!0,n}function eg(){const i=new de(3030),[t,e]=me(512);e.fillStyle="#181d26",e.fillRect(0,0,512,512);const n=["#dc2626","#f8fafc","#1e40af","#f59e0b","#0f766e","#111827","#e5e7eb","#ff7a00"];for(let s=0;s<28;s++){const r=s*18;e.fillStyle="rgba(0,0,0,0.52)",e.fillRect(0,r+14,512,4);for(let a=0;a<64;a++){const o=i.hash2(a*3.1,s*7.7);if(o<.14)continue;const c=a*8+4;e.fillStyle=n[Math.floor(i.hash2(a,s)*n.length)],e.fillRect(c-2.6,r+6,5.2,8),e.fillStyle=o>.6?"#e2c0a3":o>.35?"#b88b68":"#7c553b",e.beginPath(),e.arc(c,r+4,2.2,0,Math.PI*2),e.fill()}}return le(t,3,1,!0)}function ng(){const[i,t]=me(256),e=t.createImageData(256,256);for(let n=0;n<256;n++)for(let s=0;s<256;s++){const r=Math.abs(s-64)<6||Math.abs(s-128)<7||Math.abs(s-192)<6?-.65:0,a=Math.sin(s*.14+(s<128?n:-n)*.18)*.28,o=It(Math.round(((r+a)*.5+.5)*255),0,255),c=(n*256+s)*4;e.data[c]=It(128+Math.round(a*55),0,255),e.data[c+1]=o,e.data[c+2]=240,e.data[c+3]=255}return t.putImageData(e,0,0),le(i,1,6,!1)}let lr=null;function Eo(){return lr||(lr={asphalt:H0(512),carbon:W0(256),forgedCarbon:X0(256),grass:q0(512),gravel:$0(256),kerbRedWhite:Z0(),barrierTecpro:K0(),armcoNormal:J0(),catchFence:Q0(),leafCluster:tg(),crowdBleachers:eg(),tireTreadNormal:ng(),concrete:Y0(256),showroomRoughness:j0()},lr)}const Ls=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.02 + vec2(3.1, 4.7);
    a *= 0.5;
  }
  return v;
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i + vec3(0,0,0)), hash13(i + vec3(1,0,0)), f.x),
        mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x),
        mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

// Animated expanding raindrop concentric ripple normal perturbation
vec2 rainRipple(vec2 uv, float t, float scale) {
  vec2 p = uv * scale;
  vec2 id = floor(p);
  vec2 gv = fract(p) - 0.5;
  vec2 h = hash22(id);
  float phase = fract(t * (0.75 + h.x * 0.55) + h.y);
  vec2 offset = (h - 0.5) * 0.35;
  vec2 d = gv - offset;
  float dist = length(d) + 1e-4;
  float ring = sin((dist - phase * 0.52) * 52.0);
  float env = smoothstep(0.0, 0.04, dist) * (1.0 - smoothstep(phase * 0.52 - 0.08, phase * 0.52 + 0.04, dist));
  float fade = (1.0 - phase) * (1.0 - phase);
  return normalize(d) * ring * env * fade;
}
`;function ig(){return{uTime:{value:0},uRain:{value:0},uWetness:{value:0},uSpeed:{value:0},uFlakeStrength:{value:.42}}}function Vc(i,t,e=new Rt("#ffffff"),n="paint"){i.customProgramCacheKey=()=>`car_paint_v2_${n}`,i.onBeforeCompile=s=>{s.uniforms.uCpTime=t.uTime,s.uniforms.uCpRain=t.uRain,s.uniforms.uCpWetness=t.uWetness,s.uniforms.uCpSpeed=t.uSpeed,s.uniforms.uCpFlake=t.uFlakeStrength,s.uniforms.uCpFlakeTint={value:e},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vCpLocalPos;
         varying vec3 vCpWorldPos;
         varying vec3 vCpWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vCpLocalPos = position;
         vec4 cpWp = modelMatrix * vec4(transformed, 1.0);
         vCpWorldPos = cpWp.xyz;
         vCpWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uCpTime;
         uniform float uCpRain;
         uniform float uCpWetness;
         uniform float uCpSpeed;
         uniform float uCpFlake;
         uniform vec3 uCpFlakeTint;
         varying vec3 vCpLocalPos;
         varying vec3 vCpWorldPos;
         varying vec3 vCpWorldNormal;
         ${Ls}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         // Dynamic wet lacquer glaze makes car bodywork slicker in rain
         float cpWetUp = smoothstep(0.05, 0.9, max(uCpWetness, uCpRain));
         roughnessFactor = mix(roughnessFactor, max(0.035, roughnessFactor * 0.28), cpWetUp * 0.78);`).replace("#include <dithering_fragment>",`
         vec3 cpV = normalize(cameraPosition - vCpWorldPos);
         vec3 cpN = normalize(vCpWorldNormal);
         float cpNdotV = max(dot(cpN, cpV), 0.0);
         float cpFresnel = pow(1.0 - cpNdotV, 3.8);

         // Micro-metallic pearl flake sparkle (visible on close-up curves in garage & sun!)
         if (uCpFlake > 0.01) {
           vec2 flUv = vCpLocalPos.xz * 260.0 + vCpLocalPos.y * 190.0;
           float h1 = hash12(floor(flUv));
           float h2 = hash12(floor(flUv) + 17.3);
           vec3 flakeN = normalize(cpN + vec3(h1 - 0.5, (h1 + h2 - 1.0) * 0.4, h2 - 0.5) * 0.24);
           float spark = pow(max(dot(flakeN, normalize(cpV + vec3(0.3, 0.7, 0.2))), 0.0), 42.0);
           gl_FragColor.rgb += uCpFlakeTint * spark * uCpFlake * 0.22 * (0.35 + 0.65 * (1.0 - cpFresnel));
         }

         // Pearlescent edge coat sheen accentuating curved body silhouettes
         gl_FragColor.rgb += mix(vec3(0.85, 0.92, 1.0), uCpFlakeTint, 0.4) * cpFresnel * 0.085;

         // Live animated rain droplets & high-speed airflow streaks on upward bodywork
         float cpWetSurface = clamp(max(uCpRain * 1.15, uCpWetness * 0.65), 0.0, 1.0);
         if (cpWetSurface > 0.08 && cpN.y > 0.15) {
           float streakScale = 1.0 + clamp(uCpSpeed / 30.0, 0.0, 4.5);
           vec2 beadUv = vCpLocalPos.xz * vec2(22.0, 22.0 / streakScale) - vec2(0.0, uCpTime * (0.45 + uCpSpeed * 0.08));
           vec2 cell = floor(beadUv);
           vec2 gv = fract(beadUv) - 0.5;
           vec2 rnd = hash22(cell);
           float dropDist = length(gv - (rnd - 0.5) * 0.42);
           float dropMask = smoothstep(0.18, 0.06, dropDist) * step(0.42, rnd.x) * cpWetSurface * smoothstep(0.15, 0.6, cpN.y);
           // Crisp sky-glint highlight on each bead rim
           float beadSpec = smoothstep(0.15, 0.04, length((gv - (rnd - 0.5) * 0.42) - vec2(-0.04, 0.04)));
           gl_FragColor.rgb += vec3(0.82, 0.92, 1.0) * (dropMask * 0.14 + beadSpec * 0.28 * step(0.42, rnd.x) * cpWetSurface);
         }
         #include <dithering_fragment>`)}}const sg={soft:"#ff2b3a",medium:"#facc15",hard:"#f1f5f9",inter:"#22c55e",wet:"#3b82f6"};function hr(i,t=42,e=28,n=!0){const s=i.length,r=(A,S)=>{const D=S*(s-1),w=Math.min(s-2,Math.max(0,Math.floor(D))),M=D-w,P=A[Math.max(0,w-1)],V=A[w],k=A[w+1],X=A[Math.min(s-1,w+2)],Y=M*M,H=Y*M;return .5*(2*V+(-P+k)*M+(2*P-5*V+4*k-X)*Y+(-P+3*V-3*k+X)*H)},a=i.map(A=>A.z),o=i.map(A=>A.cy),c=i.map(A=>A.cx??0),l=i.map(A=>A.rx),h=i.map(A=>A.ryTop),f=i.map(A=>A.ryBot),p=i.map(A=>A.expTop??1),d=i.map(A=>A.expBot??1),m=Math.min(...a),v=Math.max(...a),g=Math.max(.01,v-m),u=[],E=[],x=[];for(let A=0;A<=t;A++){const S=A/t,D=r(a,S),w=r(o,S),M=r(c,S),P=Math.max(.008,r(l,S)),V=Math.max(.008,r(h,S)),k=Math.max(.008,r(f,S)),X=Math.max(.35,Math.min(2.6,r(p,S))),Y=Math.max(.35,Math.min(2.6,r(d,S))),H=(D-m)/g;for(let J=0;J<=e;J++){const q=J/e*Math.PI*2,pt=Math.cos(q),ut=Math.sin(q),wt=ut>=0?X:Y,Xt=M+Math.sign(pt)*Math.pow(Math.abs(pt),wt)*P,ne=w+Math.sign(ut)*Math.pow(Math.abs(ut),wt)*(ut>=0?V:k);u.push(Xt,ne,D),E.push(H,ut*.5+.5)}}const _=e+1;for(let A=0;A<t;A++)for(let S=0;S<e;S++){const D=A*_+S,w=D+1,M=(A+1)*_+S,P=M+1;x.push(D,w,M,w,P,M)}if(n){const A=u.length/3,S=i[0];u.push(S.cx??0,S.cy,S.z),E.push(0,.5);for(let P=0;P<e;P++)x.push(A,P+1,P);const D=u.length/3,w=i[s-1],M=t*_;u.push(w.cx??0,w.cy,w.z),E.push(1,.5);for(let P=0;P<e;P++)x.push(D,M+P,M+P+1)}const N=new ve;return N.setAttribute("position",new $t(u,3)),N.setAttribute("uv",new $t(E,2)),N.setIndex(x),N.computeVertexNormals(),N}function pn(i,t,e,n,s,r,a,o=24){const l=[];for(let g=0;g<=14;g++){const u=g/14,E=u-.5,x=5*e*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u*u*u-.1015*u*u*u*u),_=n*Math.sin(u*Math.PI);l.push([E*t,_+x])}for(let g=13;g>=1;g--){const u=g/14,E=u-.5,x=5*e*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u*u*u-.1015*u*u*u*u),_=n*Math.sin(u*Math.PI);l.push([E*t,_-x*.72])}const h=l.length,f=[],p=[],d=[];for(let g=0;g<=o;g++){const u=g/o,E=u*2-1,x=Math.abs(E),_=E*(i*.5),N=Math.pow(x,1.8)*s,A=Math.sin(x*Math.PI*.85)*r,S=1-x*.14,D=a*(.65+.35*x),w=Math.cos(D),M=Math.sin(D);for(let P=0;P<=h;P++){const[V,k]=l[P%h],X=V*S,Y=k*S,H=X*w-Y*M,J=X*M+Y*w;f.push(_,A+J,N+H),p.push(u,P/h)}}const m=h+1;for(let g=0;g<o;g++)for(let u=0;u<h;u++){const E=g*m+u,x=E+1,_=(g+1)*m+u,N=_+1;d.push(E,x,_,x,N,_)}const v=new ve;return v.setAttribute("position",new $t(f,3)),v.setAttribute("uv",new $t(p,2)),v.setIndex(d),v.computeVertexNormals(),v}function rg(i){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,1024);n.addColorStop(0,i.primaryColor),n.addColorStop(.62,i.primaryColor),n.addColorStop(1,i.secondaryColor),e.fillStyle=n,e.fillRect(0,0,1024,1024);const s=e.createLinearGradient(0,0,0,320);s.addColorStop(0,"rgba(12,14,18,0.95)"),s.addColorStop(.7,"rgba(16,18,22,0.82)"),s.addColorStop(1,"rgba(16,18,22,0)"),e.fillStyle=s,e.fillRect(0,740,1024,284),e.fillStyle=i.secondaryColor,e.beginPath(),e.moveTo(0,560),e.bezierCurveTo(260,420,580,680,1024,260),e.lineTo(1024,1024),e.lineTo(0,1024),e.closePath(),e.fill(),e.strokeStyle=i.accentColor,e.lineWidth=22,e.beginPath(),e.moveTo(0,535),e.bezierCurveTo(260,395,580,655,1024,235),e.stroke(),e.lineWidth=6,e.strokeStyle="rgba(255,255,255,0.82)",e.beginPath(),e.moveTo(0,505),e.bezierCurveTo(260,365,580,625,1024,205),e.stroke(),e.fillStyle="rgba(5,6,8,0.85)";for(let a=0;a<8;a++)e.save(),e.translate(490+a*32,340),e.rotate(-.38),e.fillRect(0,0,12,86),e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(12,0,3,86),e.fillStyle="rgba(5,6,8,0.85)",e.restore();e.strokeStyle="rgba(0,0,0,0.45)",e.lineWidth=3,e.beginPath(),e.moveTo(310,0),e.lineTo(310,1024),e.moveTo(640,0),e.lineTo(640,1024),e.moveTo(0,290),e.lineTo(1024,290),e.stroke(),e.fillStyle="rgba(220,225,235,0.48)";for(let a=120;a<900;a+=90)e.beginPath(),e.arc(322,a,2.5,0,Math.PI*2),e.arc(628,a,2.5,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,255,255,0.95)",e.font="italic 900 72px sans-serif",e.textAlign="center",e.fillText((i.teamName||"APEX").toUpperCase().slice(0,9),500,520),e.fillStyle="rgba(255,255,255,0.75)",e.font="700 24px monospace",e.fillText("V6 TURBO HYBRID  •  AERO LABS",500,560),e.fillStyle=i.accentColor,e.font="italic 900 132px sans-serif",e.fillText(String(i.number??7),205,320),e.fillStyle="#ffffff",e.font="italic 900 120px sans-serif",e.fillText(String(i.number??7),780,240);const r=new xn(t);return r.colorSpace=Ae,r.anisotropy=8,r.needsUpdate=!0,r}function ag(i){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#141518",e.fillRect(0,0,512,512),e.strokeStyle="rgba(255,255,255,0.06)",e.lineWidth=3,e.beginPath(),e.arc(256,256,232,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(256,256,178,0,Math.PI*2),e.stroke();const n=sg[i];e.strokeStyle=n,e.lineWidth=18,e.setLineDash([150,52]),e.beginPath(),e.arc(256,256,206,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle=n,e.font="italic 800 28px sans-serif",e.textAlign="center",e.fillText("P ZERO",256,56),e.fillText('F1 18"',256,474);const s=new xn(t);return s.colorSpace=Ae,s.anisotropy=8,s.needsUpdate=!0,s}function og(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2d3036",t.fillRect(0,0,256,256),t.strokeStyle="#16181c",t.lineWidth=2;for(let n=0;n<16;n++)t.beginPath(),t.arc(128,128,52+n*4.5,0,Math.PI*2),t.stroke();t.fillStyle="#0c0d10";for(let n=0;n<24;n++){const s=n/24*Math.PI*2;for(const r of[74,92,108])t.beginPath(),t.arc(128+Math.cos(s+r*.01)*r,128+Math.sin(s+r*.01)*r,3.2,0,Math.PI*2),t.fill()}const e=new xn(i);return e.colorSpace=Ae,e.needsUpdate=!0,e}function cg(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d");t.clearRect(0,0,256,512),t.save(),t.translate(128,256),t.scale(.84,1.72);const e=t.createRadialGradient(0,0,12,0,0,132);e.addColorStop(0,"rgba(0,0,0,0.88)"),e.addColorStop(.45,"rgba(0,0,0,0.52)"),e.addColorStop(.82,"rgba(0,0,0,0.14)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.restore();const n=new xn(i);return n.needsUpdate=!0,n}const lg=cg(),hg=og();function Ul(i,t=!0){const e=Eo(),n=[],s=ig(),r=new ze,a=new ze;r.add(a);const o=rg(i);n.push(o);const c={gloss:{rough:.14,clearcoat:1,ccRough:.04,metal:.42,flake:.55},satin:{rough:.34,clearcoat:.48,ccRough:.24,metal:.32,flake:.32},matte:{rough:.62,clearcoat:.06,ccRough:.52,metal:.22,flake:.14},forged:{rough:.2,clearcoat:.92,ccRough:.08,metal:.36,flake:.72}}[i.carbonFinish];s.uFlakeStrength.value=c.flake;const l=new mn({map:o,roughness:c.rough,metalness:c.metal,clearcoat:c.clearcoat,clearcoatRoughness:c.ccRough,envMapIntensity:1.65});Vc(l,s,new Rt(i.accentColor).lerp(new Rt("#ffffff"),.65),`body_${i.carbonFinish}`);const h=new mn({color:new Rt(i.secondaryColor),roughness:c.rough+.05,metalness:c.metal,clearcoat:c.clearcoat*.9,clearcoatRoughness:c.ccRough,envMapIntensity:1.5});Vc(h,s,new Rt("#cbd5e1"),`sec_${i.carbonFinish}`);const f=new mn({color:new Rt(i.accentColor),roughness:.16,metalness:.5,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.7}),p=i.carbonFinish==="forged"?e.forgedCarbon:e.carbon,d=new mn({map:p.map,normalMap:p.normalMap,normalScale:new at(.75,.75),roughnessMap:p.roughnessMap,aoMap:p.aoMap,aoMapIntensity:.8,roughness:i.carbonFinish==="matte"?.62:.34,metalness:.32,clearcoat:i.carbonFinish==="matte"?.1:.78,clearcoatRoughness:.12,envMapIntensity:1.45}),m=new re({color:13686752,roughness:.22,metalness:.94,envMapIntensity:1.6}),v=new re({color:1447706,normalMap:e.tireTreadNormal,normalScale:new at(i.tireCompound==="wet"||i.tireCompound==="inter"?1.15:.14,1),roughness:i.tireCompound==="wet"||i.tireCompound==="inter"?.62:.78,metalness:.06}),g=ag(i.tireCompound);n.push(g);const u=new re({map:g,roughness:.64,metalness:.08,side:Se}),E=new mn({color:new Rt(i.rimColor),roughness:.2,metalness:.92,clearcoat:.65,envMapIntensity:1.75}),x=new re({color:new Rt(i.caliperColor),roughness:.22,metalness:.68}),_=new mn({color:new Rt(i.helmetColor),roughness:.12,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9}),N=new mn({color:new Rt(i.visorColor),roughness:.03,metalness:.96,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:2.2}),A=new re({color:16716049,emissive:16711680,emissiveIntensity:.85,roughness:.1}),S=(I,G,K=a,Z=0,vt=0,nt=0,Mt=0,Yt=0,Q=0)=>{const ct=new Nt(I,G);return ct.position.set(Z,vt,nt),ct.rotation.set(Mt,Yt,Q),ct.castShadow=t,ct.receiveShadow=!0,K.add(ct),n.push(I),ct},D=new Qe(2.65,5.95),w=new Pn({map:lg,transparent:!0,opacity:.78,depthWrite:!1}),M=new Nt(D,w);M.rotation.x=-Math.PI/2,M.position.y=.02,r.add(M),n.push(D,w);const P=new gs;P.moveTo(-.32,-.95),P.quadraticCurveTo(-.62,-.82,-.88,-.58),P.lineTo(-.92,.92),P.quadraticCurveTo(-.88,1.32,-.56,1.65),P.lineTo(-.48,2.02),P.lineTo(.48,2.02),P.lineTo(.56,1.65),P.quadraticCurveTo(.88,1.32,.92,.92),P.lineTo(.88,-.58),P.quadraticCurveTo(.62,-.82,.32,-.95),P.closePath();const V=new Bi(P,{depth:.04,bevelEnabled:!0,bevelThickness:.012,bevelSize:.014,bevelSegments:3});V.rotateX(Math.PI/2),S(V,d,a,0,.125,0);for(const I of[-1,1]){const G=new un([new y(I*.89,.12,-.5),new y(I*.93,.15,.2),new y(I*.9,.17,.86),new y(I*.72,.12,1.28)]);S(new sn(G,18,.022,8,!1),f)}const k=hr([{z:1.45,cy:.14,rx:.56,ryTop:.08,ryBot:.04,expTop:.85,expBot:1.6},{z:1.78,cy:.21,rx:.58,ryTop:.15,ryBot:.06,expTop:.75,expBot:1.6},{z:2.12,cy:.28,rx:.56,ryTop:.19,ryBot:.08,expTop:.7,expBot:1.6}],12,16);S(k,d);for(const I of[-.42,-.21,0,.21,.42]){const G=new un([new y(I,.1,1.45),new y(I,.17,1.8),new y(I,.27,2.12)]);S(new sn(G,8,.015,6,!1),d)}S(hr([{z:-2.62,cy:.19,rx:.08,ryTop:.045,ryBot:.032,expTop:.9,expBot:1.1},{z:-2.28,cy:.25,rx:.15,ryTop:.075,ryBot:.06,expTop:.85,expBot:1.05},{z:-1.68,cy:.36,rx:.22,ryTop:.11,ryBot:.12,expTop:.8,expBot:1},{z:-1.05,cy:.41,rx:.3,ryTop:.17,ryBot:.2,expTop:.78,expBot:.95},{z:-.58,cy:.42,rx:.34,ryTop:.21,ryBot:.26,expTop:.75,expBot:.9},{z:-.15,cy:.42,rx:.36,ryTop:.2,ryBot:.28,expTop:.75,expBot:.9},{z:.18,cy:.49,rx:.34,ryTop:.41,ryBot:.31,expTop:.65,expBot:.95},{z:.68,cy:.46,rx:.31,ryTop:.37,ryBot:.3,expTop:.62,expBot:1},{z:1.24,cy:.39,rx:.24,ryTop:.28,ryBot:.24,expTop:.6,expBot:1.1},{z:1.72,cy:.36,rx:.17,ryTop:.2,ryBot:.16,expTop:.75,expBot:1.1},{z:2.1,cy:.35,rx:.12,ryTop:.11,ryBot:.09,expTop:.9,expBot:1}],46,32,!0),l);const Y=new gs,H=i.aeroStyle==="shark"?1.62:1.25,J=i.aeroStyle==="shark"?.34:.25;Y.moveTo(0,.28),Y.quadraticCurveTo(H*.45,.32+J*.5,H,.2+J*.65),Y.lineTo(H*.92,-.02),Y.lineTo(0,-.06),Y.closePath();const q=new Bi(Y,{depth:.018,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:2});q.rotateY(-Math.PI/2),S(q,h,a,.009,.6,.22),S(new Be(.115,.135,.22,20),d,a,0,.85,.14,Math.PI/2,0,0),S(new Be(.088,.088,.16,18),new Pn({color:329224}),a,0,.85,.08,Math.PI/2,0,0);const pt=pn(.36,.09,.24,.02,0,0,0,8);S(pt,f,a,0,1.03,.08),S(new Be(.018,.026,.13,10),d,a,0,.97,.08);const ut=i.aeroStyle==="slim"?.84:i.aeroStyle==="shark"?1.12:1;for(const I of[-1,1]){const G=[{z:-.78,cx:I*.6,cy:.43,rx:.25*ut,ryTop:.15,ryBot:.09,expTop:.72,expBot:1.1},{z:-.5,cx:I*.67,cy:.41,rx:.31*ut,ryTop:.18,ryBot:.18,expTop:.7,expBot:1.05},{z:.02,cx:I*.69,cy:.37,rx:.32*ut,ryTop:.2,ryBot:.22,expTop:.68,expBot:1.15},{z:.58,cx:I*.6,cy:.31,rx:.28*ut,ryTop:.16,ryBot:.18,expTop:.78,expBot:1.2},{z:1.16,cx:I*.42,cy:.24,rx:.19*ut,ryTop:.12,ryBot:.12,expTop:.9,expBot:1.1},{z:1.56,cx:I*.24,cy:.22,rx:.09*ut,ryTop:.08,ryBot:.07,expTop:1,expBot:1}];S(hr(G,28,22,!0),l);const K=new oi(.145*ut,.025,10,20);S(K,d,a,I*.6,.43,-.78,.15,I*.12,0).scale.set(1.42,.72,1),S(new ji(.138*ut,18),new Pn({color:329224}),a,I*.6,.43,-.77,.15,I*.12+Math.PI,0).scale.set(1.38,.68,1);const nt=hr([{z:-.68,cx:I*.59,cy:.63,rx:.075,ryTop:.032,ryBot:.028},{z:-.56,cx:I*.59,cy:.63,rx:.088,ryTop:.036,ryBot:.032},{z:-.49,cx:I*.59,cy:.63,rx:.05,ryTop:.025,ryBot:.022}],8,14);S(nt,h);const Mt=new un([new y(I*.34,.58,-.58),new y(I*.47,.61,-.58),new y(I*.56,.62,-.58)]);S(new sn(Mt,8,.012,6,!1),d)}S(new Be(.058,.068,.32,18),m,a,0,.36,2.08,Math.PI/2,0,0),S(new Be(.05,.05,.12,16),new Pn({color:328966}),a,0,.36,2.21,Math.PI/2,0,0),S(new ge(.085,.18,.08),A,a,0,.34,2.18);const wt=new oi(.24,.045,12,24);S(wt,d,a,0,.615,-.22,Math.PI/2+.06,0,0).scale.set(.95,1.55,.72),S(new Be(.215,.195,.08,22),new Pn({color:329224}),a,0,.605,-.22,.06,0,0).scale.set(.92,1,1.48);const j=new Ji(.155,24,18);j.scale(.94,.96,1.12),S(j,_,a,0,.725,-.17);const ht=new Ji(.16,20,14,-Math.PI*.36,Math.PI*.72,Math.PI*.3,Math.PI*.24);ht.rotateY(Math.PI/2),ht.scale(.95,.96,1.13),S(ht,N,a,0,.725,-.17);const Et=new un([new y(-.27,.64,-.02),new y(-.27,.74,-.25),new y(-.19,.76,-.49),new y(0,.77,-.57),new y(.19,.76,-.49),new y(.27,.74,-.25),new y(.27,.64,-.02)]);S(new sn(Et,32,.027,12,!1),h);const mt=new un([new y(0,.56,-.78),new y(0,.67,-.66),new y(0,.77,-.57)]);S(new sn(mt,12,.026,10,!1),h),S(new ge(.24,.12,.028),d,a,0,.62,-.62,-.28,0,0);const Ut=[];for(let I=0;I<5;I++){const G=I<2?2278750:I<4?15680580:3900150,K=new re({color:2236962,emissive:G,emissiveIntensity:0,roughness:.2});Ut.push(K),S(new ge(.03,.013,.012),K,a,-.068+I*.034,.672,-.635)}const zt=i.frontWingStyle==="high"?2.04:i.frontWingStyle==="low"?1.9:1.98,Ot=i.frontWingStyle==="high"?.23:i.frontWingStyle==="low"?.16:.2,Jt=i.frontWingStyle==="high"?.26:i.frontWingStyle==="low"?.09:.17;S(pn(zt,Ot*1.1,.14,.06,.24,.045,Jt*.4),d,a,0,.125,-2.6),S(pn(zt*.99,Ot*.78,.12,.07,.24,.055,Jt*.75),l,a,0,.165,-2.47),S(pn(zt*.96,Ot*.66,.11,.08,.22,.06,Jt),l,a,0,.215,-2.35),S(pn(zt*.92,Ot*.52,.1,.08,.2,.062,Jt*1.25),f,a,0,.265,-2.25);for(const I of[-1,1]){const G=new gs;G.moveTo(-.32,0),G.lineTo(.28,.02),G.quadraticCurveTo(.32,.24,.14,.34),G.quadraticCurveTo(-.18,.32,-.32,.09),G.closePath();const K=new Bi(G,{depth:.022,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:2});K.rotateY(-Math.PI/2),S(K,l,a,I*(zt*.49),.125,-2.36,0,I*-.06,I*-.14),S(pn(.14,.24,.1,.04,.05,.01,.18,6),f,a,I*(zt*.52),.22,-2.3,0,0,I*.12)}const et=i.rearWingStyle==="high"?1.06:i.rearWingStyle==="low"?.96:1.01,lt=i.rearWingStyle==="high"?.32:i.rearWingStyle==="low"?.21:.26,R=i.rearWingStyle==="high"?.28:i.rearWingStyle==="low"?.1:.19;for(const I of[-1,1]){const G=new un([new y(I*.11,.36,1.88),new y(I*.11,.72,1.92),new y(I*.11,.91,2),new y(I*.11,.87,2.11)]);S(new sn(G,16,.02,8,!1),d);const K=new gs;K.moveTo(-.24,0),K.quadraticCurveTo(-.28,.54,-.1,.66),K.lineTo(.24,.66),K.quadraticCurveTo(.28,.24,.12,.02),K.closePath();const Z=new Bi(K,{depth:.022,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2});Z.rotateY(-Math.PI/2),S(Z,l,a,I*(et*.5)+.011,.39,2.08)}S(pn(et*.82,.17,.14,.07,.04,.02,.2,14),d,a,0,.48,2.06),S(pn(et,lt,.16,.11,.06,-.028,R,18),d,a,0,.81,2.05);const St=new ze;St.position.set(0,.95,2.2),a.add(St),S(pn(et*.97,lt*.72,.14,.09,.05,-.01,R+.24,16),l,St,0,0,-.06),S(pn(et*.97,.06,.12,.02,.04,-.01,R+.24,12),f,St,0,.025,.04);const ot=[{x:-.92,z:-1.72,radius:.365,width:.32,isFront:!0},{x:.92,z:-1.72,radius:.365,width:.32,isFront:!0},{x:-.96,z:1.54,radius:.37,width:.42,isFront:!1},{x:.96,z:1.54,radius:.37,width:.42,isFront:!1}],Tt=[],dt=[],Gt=[];for(const I of ot){const G=Math.sign(I.x),K=G*(Math.abs(I.x)-I.width*.44),Z=G*(I.isFront?.22:.18),vt=(O,ft,$=.019)=>{const tt=new yl(O,ft),bt=new sn(tt,2,$,8,!1),yt=new y().addVectors(O,ft).multiplyScalar(.5),qt=bt.attributes.position;for(let se=0;se<qt.count;se++)qt.setY(se,yt.y+(qt.getY(se)-yt.y)*.62);bt.computeVertexNormals(),S(bt,d)};vt(new y(Z,.47,I.z-.16),new y(K,.47,I.z-.02),.02),vt(new y(Z,.45,I.z+.16),new y(K,.47,I.z+.02),.02),vt(new y(Z,.24,I.z-.12),new y(K,.24,I.z),.019),vt(new y(Z,.24,I.z+.14),new y(K,.24,I.z),.019),vt(new y(Z,.49,I.z+.04),new y(K,.28,I.z+.02),.015);const nt=new ze;if(nt.position.set(I.x,I.radius,I.z),r.add(nt),I.isFront&&dt.push(nt),I.isFront){const O=new un([new y(-G*.22,.24,-.26),new y(-G*.08,.41,-.02),new y(-G*.12,.36,.28)]);S(new sn(O,12,.022,8,!1),d,nt)}const Mt=new re({map:hg,emissive:16729344,emissiveIntensity:0,roughness:.38,metalness:.78});Gt.push(Mt),S(new Be(.185,.185,.048,24),Mt,nt,-G*.08,0,0,0,0,Math.PI/2);const Yt=new oi(.175,.042,8,12,Math.PI*.55);S(Yt,x,nt,-G*.05,0,0,0,Math.PI/2,.3);const Q=new ze;nt.add(Q),Tt.push(Q);const ct=I.width*.5,Ft=I.radius,Ct=.232,Pt=[new at(Ct,-ct*.86),new at(Ct+.032,-ct*.96),new at(Ct+.072,-ct*1.02),new at(Ft-.032,-ct*.97),new at(Ft,-ct*.76),new at(Ft,ct*.76),new at(Ft-.032,ct*.97),new at(Ct+.072,ct*1.02),new at(Ct+.032,ct*.96),new at(Ct,ct*.86)],Wt=new br(Pt,44);Wt.rotateZ(Math.PI/2),Wt.computeVertexNormals(),S(Wt,v,Q);const kt=O=>{const ft=[new at(Ct+.002,O*(ct*.875)),new at(Ct+.032,O*(ct*.97)),new at(Ct+.072,O*(ct*1.032)),new at(Ft-.032,O*(ct*.98))],$=new br(ft,44);$.rotateZ(Math.PI/2);const tt=$.attributes.position,bt=$.attributes.uv;for(let yt=0;yt<tt.count;yt++){const qt=tt.getY(yt),se=tt.getZ(yt);bt.setXY(yt,.5+se/Ft*.48,.5+qt/Ft*.48)}return $.computeVertexNormals(),$};S(kt(1),u,Q),S(kt(-1),u,Q);const Zt=G*(ct*.84);if(S(new oi(Ct,.017,12,36),E,Q,Zt+G*.01,0,0,0,Math.PI/2,0),S(new Be(Ct*.94,Ct*.88,.08,32,1,!0),E,Q,Zt-G*.025,0,0,0,0,Math.PI/2),i.rimStyle==="aero_disc"){const O=new Be(Ct*.88,Ct*.92,.045,28);S(O,d,Q,Zt+G*.01,0,0,0,0,Math.PI/2)}else if(i.rimStyle==="five_spoke")for(let O=0;O<5;O++){const ft=O/5*Math.PI*2;S(new ge(.032,Ct*1.72,.038),E,Q,Zt-G*.005,0,0,ft,0,0)}else if(i.rimStyle==="y_spoke")for(let O=0;O<5;O++){const ft=O/5*Math.PI*2;S(new ge(.028,Ct*.92,.022),E,Q,Zt-G*.004,Math.cos(ft+.14)*Ct*.44,Math.sin(ft+.14)*Ct*.44,ft+.25,0,0),S(new ge(.028,Ct*.92,.022),E,Q,Zt-G*.004,Math.cos(ft-.14)*Ct*.44,Math.sin(ft-.14)*Ct*.44,ft-.25,0,0)}else for(let O=0;O<10;O++){const ft=O/10*Math.PI*2;S(new ge(.024,Ct*1.74,.016),m,Q,Zt-G*.005,0,0,ft,0,0)}S(new Be(.048,.062,.08,12),f,Q,Zt+G*.022,0,0,0,0,Math.PI/2)}const _t=new Ps(2.4,14,18,1,!0);_t.translate(0,-7,0),_t.rotateX(Math.PI/2);const C=new Pn({color:14412542,transparent:!0,opacity:0,depthWrite:!1,blending:li,side:Se}),b=new Nt(_t,C);return b.position.set(0,.32,-2.55),a.add(b),n.push(_t,C),{root:r,chassis:a,wheels:Tt,frontSteerPivots:dt,brakeDiscMats:Gt,drsFlap:St,rainLightMat:A,shiftLedMats:Ut,headlightCone:b,paintRefs:s,exhaustPos:new y(0,.38,2.2),plankPos:new y(0,.08,.6),updateVisuals:I=>{a.rotation.x=I.pitch,a.rotation.z=I.roll,a.position.y=I.heave,s.uTime.value=I.elapsed,s.uRain.value=I.rainIntensity??(I.rainMode?.75:0),s.uWetness.value=I.wetness??(I.rainMode?.8:0),s.uSpeed.value=I.speed??0;for(const vt of dt)vt.rotation.y=I.steer;for(const vt of Tt)vt.rotation.x=I.wheelSpin;const G=I.drsOpen?-.62:0;St.rotation.x+=(G-St.rotation.x)*.25;const K=Math.min(2.8,I.brakeHeat*2.5);for(const vt of Gt)vt.emissiveIntensity=K;const Z=I.rainMode||I.braking?Math.sin(I.elapsed*22)>-.2?3.4:.45:.65;A.emissiveIntensity=I.braking?3.8:Z;for(let vt=0;vt<Ut.length;vt++){const nt=.62+vt*.085;Ut[vt].emissiveIntensity=I.rpmRatio>=nt?3.2:.08}C.opacity=I.rainMode?.04:0},dispose:()=>{for(const I of n)I.dispose();l.dispose(),h.dispose(),f.dispose(),d.dispose(),m.dispose(),v.dispose(),u.dispose(),E.dispose(),x.dispose(),_.dispose(),N.dispose(),A.dispose()}}}class Nl{renderTarget;textureMatrix;virtualCamera;clipPlane=new Wn;normal=new y(0,1,0);targetPos=new y;camPos=new y;lookAtPos=new y;rotationMatrix=new ae;viewDir=new y;clipVec=new ue;q=new ue;constructor(t=512,e=512){this.renderTarget=new rn(t,e,{minFilter:Te,magFilter:Te,format:Ze,type:Un,depthBuffer:!0}),this.textureMatrix=new ae,this.virtualCamera=new Ne}get texture(){return this.renderTarget.texture}setSize(t,e){const n=Math.max(128,Math.floor(t)),s=Math.max(128,Math.floor(e));(this.renderTarget.width!==n||this.renderTarget.height!==s)&&this.renderTarget.setSize(n,s)}render(t,e,n,s,r=[]){const a=r.map(d=>d.visible);r.forEach(d=>{d.visible=!1}),this.targetPos.set(0,s,0),this.normal.set(0,1,0),n.getWorldPosition(this.camPos);const o=new y().subVectors(this.targetPos,this.camPos);if(o.dot(this.normal)>0){r.forEach((d,m)=>{d.visible=a[m]});return}o.reflect(this.normal).negate().add(this.targetPos),this.rotationMatrix.extractRotation(n.matrixWorld),this.lookAtPos.set(0,0,-1).applyMatrix4(this.rotationMatrix).add(this.camPos);const c=new y().subVectors(this.targetPos,this.lookAtPos);c.reflect(this.normal).negate().add(this.targetPos),this.virtualCamera.position.copy(o),this.virtualCamera.up.set(0,1,0).applyMatrix4(this.rotationMatrix).reflect(this.normal),this.virtualCamera.lookAt(c),this.virtualCamera.fov=n.fov,this.virtualCamera.aspect=n.aspect,this.virtualCamera.near=n.near,this.virtualCamera.far=n.far,this.virtualCamera.updateMatrixWorld(),this.virtualCamera.projectionMatrix.copy(n.projectionMatrix),this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.clipPlane.setFromNormalAndCoplanarPoint(this.normal,this.targetPos),this.clipPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse),this.clipVec.set(this.clipPlane.normal.x,this.clipPlane.normal.y,this.clipPlane.normal.z,this.clipPlane.constant+.02);const l=this.virtualCamera.projectionMatrix;this.q.x=(Math.sign(this.clipVec.x)+l.elements[8])/l.elements[0],this.q.y=(Math.sign(this.clipVec.y)+l.elements[9])/l.elements[5],this.q.z=-1,this.q.w=(1+l.elements[10])/l.elements[14],this.clipVec.multiplyScalar(2/this.clipVec.dot(this.q)),l.elements[2]=this.clipVec.x,l.elements[6]=this.clipVec.y,l.elements[10]=this.clipVec.z+1-.003,l.elements[14]=this.clipVec.w;const h=t.getRenderTarget(),f=t.shadowMap.autoUpdate,p=t.xr.enabled;t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.renderTarget),t.clear(),t.render(e,this.virtualCamera),t.setRenderTarget(h),t.shadowMap.autoUpdate=f,t.xr.enabled=p,r.forEach((d,m)=>{d.visible=a[m]}),this.viewDir}dispose(){this.renderTarget.dispose()}}function ug(i,t,e){return new Fe({uniforms:{uReflectionMap:{value:i},uReflectionMatrix:{value:t},uRoughnessMap:{value:e},uUsePlanar:{value:1},uAccent:{value:new Rt("#ff2e4c")},uTime:{value:0}},vertexShader:`
      uniform mat4 uReflectionMatrix;
      varying vec3 vWorldPos;
      varying vec4 vReflCoord;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vReflCoord = uReflectionMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uReflectionMap;
      uniform sampler2D uRoughnessMap;
      uniform float uUsePlanar;
      uniform vec3 uAccent;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec4 vReflCoord;
      ${Ls}

      void main() {
        float dist = length(vWorldPos.xz);
        vec2 uv = vWorldPos.xz * 0.25;
        float texR = texture2D(uRoughnessMap, uv).r;
        float n = fbm2(vWorldPos.xz * 0.14);

        // Polished obsidian epoxy concrete with subtle studio panel seams
        vec3 base = mix(vec3(0.025, 0.028, 0.036), vec3(0.055, 0.06, 0.072), n);
        vec2 grid = abs(fract(vWorldPos.xz * 0.35 - 0.5) - 0.5) / 0.012;
        float seam = 1.0 - min(min(grid.x, grid.y), 1.0);
        base *= (1.0 - seam * 0.55);

        // Illuminated turntable ring accents
        float ring1 = smoothstep(0.06, 0.015, abs(dist - 3.65));
        float ring2 = smoothstep(0.03, 0.008, abs(dist - 4.15));
        float sweep = 0.6 + 0.4 * sin(atan(vWorldPos.z, vWorldPos.x) * 2.0 - uTime * 1.1);
        vec3 ringGlow = uAccent * (ring1 * 0.95 * sweep + ring2 * 0.28);

        // Center studio spotlight pool
        float pool = exp(-dist * dist * 0.028);
        base += vec3(0.06, 0.068, 0.088) * pool;

        // Soft contact AO near center under car chassis
        float contactAO = smoothstep(0.8, 3.2, length(vWorldPos.xz * vec2(0.8, 0.35)));
        base *= (0.45 + 0.55 * contactAO);

        vec3 color = base + ringGlow;

        if (uUsePlanar > 0.5) {
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fresnel = 0.28 + 0.64 * pow(1.0 - max(V.y, 0.0), 3.2);
          vec2 projUv = vReflCoord.xy / max(vReflCoord.w, 0.0001);
          float b = (0.0018 + texR * 0.0022) * (1.0 + smoothstep(4.0, 14.0, dist) * 0.7);
          vec3 refl = (
            texture2D(uReflectionMap, clamp(projUv, 0.002, 0.998)).rgb * 0.38 +
            texture2D(uReflectionMap, clamp(projUv + vec2(b, 0.0), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(-b, 0.0), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(0.0, b), 0.002, 0.998)).rgb * 0.155 +
            texture2D(uReflectionMap, clamp(projUv + vec2(0.0, -b), 0.002, 0.998)).rgb * 0.155
          );
          // Fade reflection gracefully far away into studio void
          float fade = smoothstep(26.0, 6.0, dist);
          color = mix(color, refl * 0.92, fresnel * fade * 0.78);
        }

        // Outer void fade
        float edgeFade = smoothstep(30.0, 9.0, dist);
        color = mix(vec3(0.012, 0.014, 0.02), color, edgeFade);
        gl_FragColor = vec4(color, 1.0);
      }
    `})}function Fl(i,t=.35){return new Fe({transparent:!0,depthWrite:!1,blending:li,side:Se,uniforms:{uColor:{value:new Rt(i)},uIntensity:{value:t},uTime:{value:0},uEnabled:{value:1},uFogBoost:{value:1}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      uniform float uEnabled;
      uniform float uFogBoost;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      ${Ls}
      void main() {
        if (uEnabled < 0.5 || uIntensity <= 0.001) discard;
        vec3 V = normalize(cameraPosition - vWorldPos);
        // Soft edge fade using view-normal Fresnel so cone never looks hard-edged
        float edge = pow(abs(dot(normalize(vNormalW), V)), 2.85);
        // Fade from apex (top = 1.0) down toward floor (bottom = 0.0)
        float along = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.12, 1.0 - vUv.y);
        float tip = smoothstep(1.0, 0.72, vUv.y);
        // Procedural scrolling dust / mist wisps inside beam
        float mist = fbm3(vec2(vWorldPos.x * 0.08 + uTime * 0.14, vWorldPos.y * 0.09 - uTime * 0.07 + vWorldPos.z * 0.05));
        float density = 0.58 + 0.65 * mist;
        float alpha = edge * pow(vUv.y, 1.15) * (0.45 + 0.55 * (1.0 - tip * 0.6)) * along * density * uIntensity * uFogBoost;
        gl_FragColor = vec4(uColor * (1.1 + mist * 0.4), clamp(alpha, 0.0, 0.85));
      }
    `})}class dg extends Rs{constructor(){super();const t=new ge;t.deleteAttribute("uv");const e=new re({side:Ve}),n=new re,s=new Cl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Nt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Nt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Nt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new Nt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Nt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Nt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new Nt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const p=new Nt(t,Ni(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const d=new Nt(t,Ni(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Nt(t,Ni(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const v=new Nt(t,Ni(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new Nt(t,Ni(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const u=new Nt(t,Ni(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ni(i){const t=new Pn;return t.color.setScalar(i),t}class fg{scene=new Rs;camera;sunDir=new y(.4,.8,.4).normalize();sunColor=new Rt("#fff2dc");car=null;floorMesh;floorMat;planar;volumetricMats=[];dustPoints;envRT;orbitYaw=.62;orbitPitch=.22;orbitDist=7.4;targetYaw=.62;targetPitch=.22;targetDist=7.4;isDragging=!1;lastX=0;lastY=0;autoRotate=!0;rimLight;constructor(t,e){this.scene.background=new Rt("#090b10"),this.scene.fog=new Tr("#090b10",.036);const n=new wr(t);this.envRT=n.fromScene(new dg,.04),this.scene.environment=this.envRT.texture,n.dispose(),this.camera=new Ne(42,e,.15,100),this.planar=new Nl(640,360);const s=Eo();this.floorMat=ug(this.planar.texture,this.planar.textureMatrix,s.showroomRoughness),this.floorMesh=new Nt(new ji(34,64),this.floorMat),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.receiveShadow=!0,this.scene.add(this.floorMesh);const r=new re({color:1119517,roughness:.62,metalness:.42}),a=new mn({color:791325,roughness:.08,metalness:.85,clearcoat:1,transparent:!0,opacity:.45}),o=new re({color:16777215,emissive:16054527,emissiveIntensity:3.4});for(const u of[-2.4,0,2.4]){const E=new Nt(new ge(.42,.08,9.8),o);E.position.set(u,4.35,0),this.scene.add(E);const x=new Nt(new ge(.62,.16,10.1),r);x.position.set(u,4.44,0),this.scene.add(x)}for(const u of[-6.2,-3.1,0,3.1,6.2]){const E=new un([new y(-9.2,0,u),new y(-8.4,3.6,u),new y(-4.2,5.1,u),new y(0,5.3,u),new y(4.2,5.1,u),new y(8.4,3.6,u),new y(9.2,0,u)]),x=new Nt(new sn(E,28,.14,10,!1),r);this.scene.add(x)}for(let u=0;u<16;u++){const E=u/16*Math.PI*2,x=new Nt(new ge(.16,6.8,1.35),r);if(x.position.set(Math.sin(E)*14.5,3.4,Math.cos(E)*14.5),x.rotation.y=E,this.scene.add(x),u%2===0){const _=new Nt(new ge(.06,5.6,4.2),a);_.position.set(Math.sin(E)*12.2,2.8,Math.cos(E)*12.2),_.rotation.y=E,this.scene.add(_)}}const c=new Nt(new oi(5.1,.055,12,72),o);c.rotation.x=Math.PI/2,c.position.y=4.68,this.scene.add(c);const l=new Al(11454192,1053208,.52);this.scene.add(l);const h=new mc(16774888,120,32,Math.PI*.28,.65,1.3);h.position.set(5.5,7.5,5.2),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-5e-4,this.scene.add(h),this.rimLight=new mc(16723532,85,28,Math.PI*.3,.7,1.4),this.rimLight.position.set(-6.5,4.2,-5.8),this.scene.add(this.rimLight);const f=new Cl(8960255,18,22);f.position.set(-5,2.6,5),this.scene.add(f);const p=[{pos:[0,5.2,0],color:"#e2efff",intensity:.14,r:4.2,h:5.5,rx:0,rz:0},{pos:[4.2,5,3.8],color:"#fff2d6",intensity:.12,r:2.8,h:5.8,rx:-.35,rz:.35},{pos:[-4.6,4.6,-4.2],color:"#ff3b5c",intensity:.11,r:2.6,h:5.4,rx:.35,rz:-.35}];for(const u of p){const E=Fl(u.color,u.intensity);this.volumetricMats.push(E);const x=new Ps(u.r,u.h,24,1,!0);x.translate(0,-u.h/2,0);const _=new Nt(x,E);_.position.set(u.pos[0],u.pos[1],u.pos[2]),_.rotation.set(u.rx,0,u.rz),this.scene.add(_)}const d=260,m=new Float32Array(d*3);for(let u=0;u<d;u++){const E=Math.random()*Math.PI*2,x=.8+Math.random()*7.5;m[u*3]=Math.cos(E)*x,m[u*3+1]=.35+Math.random()*4.5,m[u*3+2]=Math.sin(E)*x}const v=new ve;v.setAttribute("position",new Ge(m,3));const g=new gl({color:14412542,size:.04,transparent:!0,opacity:.45,blending:li,depthWrite:!1});this.dustPoints=new vl(v,g),this.scene.add(this.dustPoints)}setCar(t){this.car&&(this.scene.remove(this.car.root),this.car.dispose()),this.car=Ul(t,!0),this.car.root.position.set(0,0,0),this.scene.add(this.car.root),this.floorMat.uniforms.uAccent.value.set(t.accentColor),this.rimLight.color.set(t.accentColor)}attachPointerControls(t){const e=a=>{a.target!==t&&a.target?.closest?.(".ui-interactive")||(this.isDragging=!0,this.autoRotate=!1,this.lastX=a.clientX,this.lastY=a.clientY)},n=a=>{if(!this.isDragging)return;const o=a.clientX-this.lastX,c=a.clientY-this.lastY;this.lastX=a.clientX,this.lastY=a.clientY,this.targetYaw-=o*.008,this.targetPitch=tn.clamp(this.targetPitch+c*.005,.06,.92)},s=()=>{this.isDragging=!1},r=a=>{a.target?.closest?.(".ui-interactive")||(this.targetDist=tn.clamp(this.targetDist+a.deltaY*.004,4.1,10.5))};return t.addEventListener("pointerdown",e),window.addEventListener("pointermove",n),window.addEventListener("pointerup",s),t.addEventListener("wheel",r,{passive:!0}),()=>{t.removeEventListener("pointerdown",e),window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",s),t.removeEventListener("wheel",r)}}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setFraming(t){this.autoRotate=!0,this.targetDist=t?7.8:6.2,this.targetPitch=t?.22:.24}updateAndRender(t,e,n,s,r){this.autoRotate&&(this.targetYaw+=e*.22),this.orbitYaw+=(this.targetYaw-this.orbitYaw)*Math.min(1,e*6),this.orbitPitch+=(this.targetPitch-this.orbitPitch)*Math.min(1,e*6),this.orbitDist+=(this.targetDist-this.orbitDist)*Math.min(1,e*6);const a=Math.sin(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDist,o=.55+Math.sin(this.orbitPitch)*this.orbitDist,c=Math.cos(this.orbitYaw)*Math.cos(this.orbitPitch)*this.orbitDist;this.camera.position.set(a,o,c),this.camera.lookAt(0,.52,-.1),this.car&&this.car.updateVisuals({steer:Math.sin(n*.55)*.14,wheelSpin:0,pitch:0,roll:0,heave:0,brakeHeat:.15+.1*Math.sin(n*1.4),braking:!1,drsOpen:Math.sin(n*.7)>.35,rpmRatio:.55+.45*(.5+.5*Math.sin(n*2.1)),rainMode:!1,elapsed:n}),this.dustPoints.rotation.y=n*.03,this.floorMat.uniforms.uTime.value=n,this.floorMat.uniforms.uUsePlanar.value=s.planarReflection?1:0;for(const l of this.volumetricMats)l.uniforms.uTime.value=n,l.uniforms.uEnabled.value=s.volumetricLight?1:0;s.planarReflection&&this.planar.render(t,this.scene,this.camera,0,[this.floorMesh]),r(this.scene,this.camera)}dispose(){this.car?.dispose(),this.planar.dispose(),this.envRT.dispose(),this.floorMat.dispose(),this.floorMesh.geometry.dispose();for(const t of this.volumetricMats)t.dispose()}}class pg{mesh;material;sunDirection=new y(.4,.5,-.7).normalize();sunColor=new Rt("#fff2d6");skyColor=new Rt("#7aaee8");groundColor=new Rt("#2a3028");fogColor=new Rt("#9ab2cc");pmrem;envScene;envDome;currentEnvRT=null;lastBakeElev=-999;lastBakeCloud=-999;lastBakeTime=-999;constructor(t){this.pmrem=new wr(t),this.pmrem.compileEquirectangularShader(),this.material=new Fe({side:Ve,depthWrite:!1,uniforms:{uSunDir:{value:this.sunDirection.clone()},uCloudCover:{value:.25},uRain:{value:0},uTime:{value:0},uLightning:{value:0}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform float uCloudCover;
        uniform float uRain;
        uniform float uTime;
        uniform float uLightning;
        varying vec3 vWorldDir;
        ${Ls}

        void main() {
          vec3 dir = normalize(vWorldDir);
          vec3 sun = normalize(uSunDir);
          float elev = sun.y;
          float dayFactor = smoothstep(-0.14, 0.28, elev);
          float sunsetFactor = exp(-pow((elev - 0.06) * 5.2, 2.0)) * smoothstep(-0.18, 0.02, elev);

          // Atmospheric Rayleigh gradient (zenith -> horizon)
          float y = max(dir.y, 0.0);
          vec3 zenithDay = mix(vec3(0.11, 0.28, 0.68), vec3(0.16, 0.2, 0.26), uCloudCover * 0.78);
          vec3 horizonDay = mix(vec3(0.62, 0.76, 0.94), vec3(0.36, 0.41, 0.48), uCloudCover * 0.85);
          vec3 zenithNight = vec3(0.012, 0.018, 0.042);
          vec3 horizonNight = vec3(0.032, 0.042, 0.075);

          vec3 zenith = mix(zenithNight, zenithDay, dayFactor);
          vec3 horizon = mix(horizonNight, horizonDay, dayFactor);

          // Golden hour / dusk warm scattering band
          vec3 sunsetCol = vec3(1.18, 0.42, 0.14);
          float horizonBand = pow(1.0 - y, 3.6);
          horizon = mix(horizon, horizon * 0.6 + sunsetCol * 0.82, sunsetFactor * (1.0 - uCloudCover * 0.55));

          vec3 sky = mix(horizon, zenith, pow(y, 0.52));

          // Mie forward solar scattering halo + crisp HDR solar disc
          float sunDot = max(dot(dir, sun), 0.0);
          float mieHalo = pow(sunDot, 12.0) * 0.42 * (1.0 - uCloudCover * 0.7) * smoothstep(-0.08, 0.06, elev);
          float mieTight = pow(sunDot, 120.0) * 1.45 * (1.0 - uCloudCover * 0.85) * smoothstep(-0.04, 0.04, elev);
          float sunDisc = smoothstep(0.9988, 0.9996, sunDot) * 12.0 * (1.0 - uCloudCover * 0.92) * smoothstep(-0.02, 0.02, elev);
          vec3 sunTint = mix(vec3(1.0, 0.46, 0.18), vec3(1.0, 0.96, 0.86), smoothstep(0.02, 0.32, elev));
          sky += sunTint * (mieHalo + mieTight + sunDisc) * (0.45 + 0.55 * dayFactor);

          // Twinkling starfield at night when sky is clear
          float nightMask = smoothstep(0.08, -0.1, elev) * (1.0 - uCloudCover * 0.85) * smoothstep(0.05, 0.35, dir.y);
          if (nightMask > 0.01) {
            vec2 suv = dir.xz / (dir.y + 0.25) * 110.0;
            float star = pow(hash12(floor(suv)), 24.0);
            float twinkle = 0.75 + 0.25 * sin(uTime * 2.5 + hash12(floor(suv) + 4.1) * 20.0);
            sky += vec3(0.8, 0.88, 1.0) * star * twinkle * nightMask * 2.2;
          }

          // Volumetric FBM Cloud Deck
          if (dir.y > 0.015) {
            vec2 cuv = dir.xz / (dir.y + 0.18) * 1.35 + vec2(uTime * 0.012, uTime * 0.006);
            float c1 = fbm2(cuv);
            float c2 = fbm2(cuv * 2.3 - vec2(uTime * 0.02, 0.0));
            float coverage = mix(0.68, 0.24, uCloudCover);
            float density = smoothstep(coverage, coverage + 0.38, c1 * 0.72 + c2 * 0.28);
            density *= smoothstep(0.015, 0.22, dir.y);

            vec3 cloudDark = mix(vec3(0.03, 0.04, 0.07), vec3(0.22, 0.25, 0.32), dayFactor);
            cloudDark = mix(cloudDark, vec3(0.08, 0.1, 0.14), uRain * 0.7);
            vec3 cloudLit = mix(vec3(0.14, 0.16, 0.24), vec3(1.12, 1.08, 1.02), dayFactor);
            cloudLit = mix(cloudLit, vec3(1.35, 0.64, 0.34), sunsetFactor * 0.85);
            // Silver-lining forward scattering near sun
            float silver = pow(sunDot, 5.0) * (1.0 - density * 0.65) * 0.9 * dayFactor;
            vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.18, 0.85, c2)) + sunTint * silver * 0.45;
            sky = mix(sky, cloudCol, density * (0.55 + uCloudCover * 0.42));
          }

          // Ground hemisphere bounce below horizon for clean HDRI reflections
          if (dir.y < 0.0) {
            vec3 groundBounce = mix(vec3(0.015, 0.018, 0.024), vec3(0.12, 0.14, 0.11), dayFactor);
            sky = mix(horizon * 0.65, groundBounce, smoothstep(0.0, -0.35, dir.y));
          }

          // Storm lightning flash illumination
          sky += vec3(0.75, 0.86, 1.15) * uLightning * (0.35 + 0.65 * max(dir.y, 0.0));

          gl_FragColor = vec4(sky, 1.0);
        }
      `});const e=new Ji(2200,48,28);this.mesh=new Nt(e,this.material),this.mesh.frustumCulled=!1,this.envScene=new Rs,this.envDome=new Nt(new Ji(120,32,20),this.material),this.envScene.add(this.envDome)}update(t,e,n,s){const r=t.sunElevation,a=t.sunAzimuth;this.sunDirection.set(Math.cos(r)*Math.sin(a),Math.sin(r),Math.cos(r)*Math.cos(a)).normalize(),this.material.uniforms.uSunDir.value.copy(this.sunDirection),this.material.uniforms.uCloudCover.value=t.cloudCover,this.material.uniforms.uRain.value=t.rainIntensity,this.material.uniforms.uTime.value=e,this.material.uniforms.uLightning.value=t.lightningFlash,s&&this.mesh.position.copy(s);const o=tn.smoothstep(r,-.14,.28),c=Math.exp(-Math.pow((r-.06)*5.2,2))*tn.smoothstep(r,-.18,.02);if(this.sunColor.setRGB(tn.lerp(.28,1,o),tn.lerp(.36,.94,o),tn.lerp(.62,.86,o)),c>.01&&this.sunColor.lerp(new Rt("#ff8e47"),c*.78),t.rainIntensity>.05&&this.sunColor.lerp(new Rt("#9fb3c9"),t.rainIntensity*.55),t.lightningFlash>.01&&this.sunColor.lerp(new Rt("#dceeff"),Math.min(1,t.lightningFlash*.85)),this.skyColor.set("#7fb2eb").lerp(new Rt("#5a6b7f"),t.cloudCover*.78),this.skyColor.lerp(new Rt("#131b31"),1-o),c>.01&&this.skyColor.lerp(new Rt("#d47b5c"),c*.45),this.groundColor.set("#353c30").lerp(new Rt("#0c1018"),1-o),this.fogColor.copy(this.skyColor).lerp(new Rt("#c8d5e3"),.28*o*(1-t.rainIntensity*.5)),c>.01&&this.fogColor.lerp(new Rt("#d9885b"),c*.45),t.rainIntensity>.05&&this.fogColor.lerp(new Rt("#6b7785"),t.rainIntensity*.5),t.lightningFlash>.02&&this.fogColor.lerp(new Rt("#c7dcf5"),t.lightningFlash*.6),!this.currentEnvRT||Math.abs(r-this.lastBakeElev)>.04||Math.abs(t.cloudCover-this.lastBakeCloud)>.08||e-this.lastBakeTime>6.5){const h=this.pmrem.fromScene(this.envScene,.02,.1,200);this.currentEnvRT&&this.currentEnvRT.dispose(),this.currentEnvRT=h,n.environment=h.texture,this.lastBakeElev=r,this.lastBakeCloud=t.cloudCover,this.lastBakeTime=e}}dispose(){this.currentEnvRT&&this.currentEnvRT.dispose(),this.pmrem.dispose(),this.mesh.geometry.dispose(),this.envDome.geometry.dispose(),this.material.dispose()}}class mg{state;mode="clear";timeOfDay="golden";lightningCooldown=6;justStruckLightning=!1;constructor(t="clear",e="golden"){this.mode=t,this.timeOfDay=e,this.state={mode:t,rainIntensity:0,wetness:0,cloudCover:.22,fogDensity:55e-5,windSpeed:3.2,windAngle:.6,sunElevation:.34,sunAzimuth:1.15,lightningFlash:0,floodlights:0,trackTemp:34,airTemp:24,phaseLabel:"DRY",cycleTime:0},this.applyImmediate(t,e)}targetSunForTime(t){switch(t){case"dawn":return{elev:.14,azim:.62};case"noon":return{elev:.96,azim:1.95};case"golden":return{elev:.23,azim:2.38};case"dusk":return{elev:.04,azim:2.68};case"night":return{elev:-.22,azim:2.9}}}setConfig(t,e,n=!1){this.mode=t,this.timeOfDay=e,this.state.mode=t,n&&this.applyImmediate(t,e)}applyImmediate(t,e){const n=this.targetSunForTime(e);this.state.sunElevation=n.elev,this.state.sunAzimuth=n.azim,this.state.cycleTime=0,t==="clear"?(this.state.rainIntensity=0,this.state.wetness=0,this.state.cloudCover=.2,this.state.fogDensity=45e-5,this.state.windSpeed=3,this.state.phaseLabel="DRY"):t==="overcast"?(this.state.rainIntensity=0,this.state.wetness=.08,this.state.cloudCover=.78,this.state.fogDensity=.0012,this.state.windSpeed=6,this.state.phaseLabel="OVERCAST"):t==="light_rain"?(this.state.rainIntensity=.42,this.state.wetness=.58,this.state.cloudCover=.88,this.state.fogDensity=.0021,this.state.windSpeed=8.5,this.state.phaseLabel="DRIZZLE"):t==="heavy_storm"?(this.state.rainIntensity=1,this.state.wetness=1,this.state.cloudCover=1,this.state.fogDensity=.0034,this.state.windSpeed=16,this.state.phaseLabel="STORM"):(this.state.rainIntensity=0,this.state.wetness=.05,this.state.cloudCover=.36,this.state.fogDensity=75e-5,this.state.windSpeed=5,this.state.phaseLabel="CHANGEABLE"),this.state.floodlights=It((.18-this.state.sunElevation)*4.5+this.state.rainIntensity*.65,0,1)}update(t){this.justStruckLightning=!1,this.state.cycleTime+=t;const e=this.targetSunForTime(this.timeOfDay);let n=0,s=.2,r=45e-5,a=3;if(this.mode==="clear")n=0,s=.2,r=45e-5,a=3.2,this.state.phaseLabel="DRY";else if(this.mode==="overcast")n=0,s=.78,r=.0012,a=6,this.state.phaseLabel="OVERCAST";else if(this.mode==="light_rain")n=.44,s=.88,r=.0021,a=8.5,this.state.phaseLabel="DRIZZLE";else if(this.mode==="heavy_storm")n=1,s=1,r=.0033,a=16.5,this.state.phaseLabel="STORM";else{const f=this.state.cycleTime%110/110;if(f<.22)n=0,s=ie(.32,.72,f/.22),r=ie(7e-4,.0014,f/.22),a=ie(4,7,f/.22),this.state.phaseLabel=this.state.wetness>.16?"DRYING":"DRY";else if(f<.44){const p=(f-.22)/.22;n=ie(0,.52,p),s=ie(.72,.94,p),r=ie(.0014,.0024,p),a=ie(7,11,p),this.state.phaseLabel="DRIZZLE"}else if(f<.72){const p=Math.sin((f-.44)/.28*Math.PI);n=ie(.55,1,p),s=1,r=ie(.0024,.0035,p),a=ie(11,17,p),this.state.phaseLabel=n>.72?"STORM":"HEAVY RAIN"}else{const p=(f-.72)/.28;n=ie(.5,0,Math.min(1,p*1.4)),s=ie(.95,.34,p),r=ie(.0022,7e-4,p),a=ie(10,4,p),this.state.phaseLabel=this.state.wetness>.15?"DRYING":"CLEARING"}this.state.sunAzimuth=e.azim+Math.sin(this.state.cycleTime*.008)*.25}const o=Math.min(1,t*.45);if(this.state.rainIntensity=ie(this.state.rainIntensity,n,o),this.state.cloudCover=ie(this.state.cloudCover,s,o*.7),this.state.fogDensity=ie(this.state.fogDensity,r,o*.7),this.state.windSpeed=ie(this.state.windSpeed,a,o*.6),this.state.sunElevation=ie(this.state.sunElevation,e.elev,Math.min(1,t*1.6)),this.mode!=="dynamic"&&(this.state.sunAzimuth=ie(this.state.sunAzimuth,e.azim,Math.min(1,t*1.6))),this.state.rainIntensity>.05)this.state.wetness=It(this.state.wetness+this.state.rainIntensity*t*.09,0,1);else{const f=this.state.sunElevation>.2?.025:.009;this.state.wetness=It(this.state.wetness-f*t,0,1)}const c=15+It(this.state.sunElevation*18,0,14)-this.state.rainIntensity*7;this.state.airTemp=ie(this.state.airTemp,c,t*.25);const l=this.state.airTemp+(1-this.state.cloudCover)*16-this.state.wetness*10;this.state.trackTemp=ie(this.state.trackTemp,l,t*.2);const h=It((.18-this.state.sunElevation)*4.5+this.state.rainIntensity*.72,0,1);this.state.floodlights=ie(this.state.floodlights,h,Math.min(1,t*1.8)),this.state.lightningFlash=Math.max(0,this.state.lightningFlash-t*4.2),this.state.rainIntensity>.68&&(this.lightningCooldown-=t,this.lightningCooldown<=0&&(this.state.lightningFlash=.9+Math.random()*.45,this.justStruckLightning=!0,this.lightningCooldown=5.5+Math.random()*11))}}function ga(i,t){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,i),s.addColorStop(.45,t),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const r=new xn(e);return r.needsUpdate=!0,r}class gg{group=new ze;sparks;smoke;spray;rainLines;rainPos;rainVel;rainCount=1800;constructor(){this.sparks=this.createPool(900,14,ga("rgba(255,245,190,1)","rgba(255,140,30,0.85)"),!0,-19.5,.96,-.35),this.smoke=this.createPool(700,18,ga("rgba(235,238,242,0.75)","rgba(180,188,198,0.28)"),!1,1.4,.92,2.2),this.spray=this.createPool(1100,16,ga("rgba(220,235,250,0.68)","rgba(165,190,215,0.2)"),!1,-5.2,.9,2.8),this.group.add(this.sparks.points,this.smoke.points,this.spray.points),this.rainPos=new Float32Array(this.rainCount*6),this.rainVel=new Float32Array(this.rainCount);for(let n=0;n<this.rainCount;n++){const s=(Math.random()-.5)*85,r=Math.random()*34,a=(Math.random()-.5)*85;this.rainPos[n*6]=s,this.rainPos[n*6+1]=r,this.rainPos[n*6+2]=a,this.rainPos[n*6+3]=s,this.rainPos[n*6+4]=r-1.4,this.rainPos[n*6+5]=a,this.rainVel[n]=28+Math.random()*14}const t=new ve;t.setAttribute("position",new Ge(this.rainPos,3));const e=new ml({color:13624063,transparent:!0,opacity:0,depthWrite:!1,blending:li});this.rainLines=new gu(t,e),this.rainLines.frustumCulled=!1,this.group.add(this.rainLines)}createPool(t,e,n,s,r,a,o){const c=new Float32Array(t*3),l=new Float32Array(t*3),h=new Float32Array(t),f=new Float32Array(t),p=new Float32Array(t),d=new Float32Array(t*3);for(let u=0;u<t;u++)c[u*3+1]=-9999,h[u]=0,f[u]=1,p[u]=e,d[u*3]=1,d[u*3+1]=1,d[u*3+2]=1;const m=new ve;m.setAttribute("position",new Ge(c,3)),m.setAttribute("color",new Ge(d,3)),m.setAttribute("aSize",new Ge(p,1));const v=new Fe({transparent:!0,depthWrite:!1,vertexColors:!0,blending:s?li:ci,uniforms:{uMap:{value:n},uScale:{value:420}},vertexShader:`
        attribute float aSize;
        varying vec3 vColor;
        uniform float uScale;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 1.0), 1.0, 96.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          if (tex.a < 0.02) discard;
          gl_FragColor = vec4(vColor * tex.rgb, tex.a);
        }
      `}),g=new vl(m,v);return g.frustumCulled=!1,{max:t,cursor:0,pos:c,vel:l,life:h,maxLife:f,size:p,col:d,geo:m,points:g,gravity:r,drag:a,grow:o}}emit(t,e,n,s,r,a,o,c,l,h,f,p){const d=t.cursor;t.cursor=(t.cursor+1)%t.max,t.pos[d*3]=e,t.pos[d*3+1]=n,t.pos[d*3+2]=s,t.vel[d*3]=r,t.vel[d*3+1]=a,t.vel[d*3+2]=o,t.life[d]=c,t.maxLife[d]=c,t.size[d]=l,t.col[d*3]=h,t.col[d*3+1]=f,t.col[d*3+2]=p}emitSparks(t,e,n){for(let s=0;s<n;s++)this.emit(this.sparks,t.x+(Math.random()-.5)*.5,t.y+.08,t.z+(Math.random()-.5)*.5,e.x*.45+(Math.random()-.5)*5.5,1.8+Math.random()*4.4,e.z*.45+(Math.random()-.5)*5.5,.18+Math.random()*.34,.22+Math.random()*.24,1.4+Math.random()*.5,.85+Math.random()*.35,.2+Math.random()*.15)}emitBackfire(t,e){for(let n=0;n<6;n++)this.emit(this.sparks,t.x,t.y,t.z,e.x*(6+Math.random()*8)+(Math.random()-.5)*1.6,e.y*2+Math.random()*1.2,e.z*(6+Math.random()*8)+(Math.random()-.5)*1.6,.09+Math.random()*.07,.38,1.4,.65,.18)}emitSmoke(t,e,n=.88){const s=Math.min(4,Math.ceil(e*2.5));for(let r=0;r<s;r++)this.emit(this.smoke,t.x+(Math.random()-.5)*.4,t.y+.12,t.z+(Math.random()-.5)*.4,(Math.random()-.5)*1.8,.8+Math.random()*1.2,(Math.random()-.5)*1.8,.55+Math.random()*.55,.75+Math.random()*.55,n,n,n+.03)}emitGravel(t,e){this.emit(this.smoke,t.x+(Math.random()-.5)*.5,t.y+.15,t.z+(Math.random()-.5)*.5,e.x*.25+(Math.random()-.5)*3,1.6+Math.random()*2.5,e.z*.25+(Math.random()-.5)*3,.5+Math.random()*.45,.95+Math.random()*.65,.74,.64,.48)}emitSpray(t,e,n){const s=n>.55?2:1;for(let r=0;r<s;r++)this.emit(this.spray,t.x+(Math.random()-.5)*.65,t.y+.22+Math.random()*.18,t.z+(Math.random()-.5)*.65,e.x*.35+(Math.random()-.5)*2.4,1.8+Math.random()*3.8*n,e.z*.35+(Math.random()-.5)*2.4,.38+Math.random()*.32,.95+n*.85,.78,.84,.92)}stepPool(t,e){const n=Math.pow(t.drag,e*60);for(let s=0;s<t.max;s++){if(t.life[s]<=0)continue;if(t.life[s]-=e,t.life[s]<=0){t.pos[s*3+1]=-9999;continue}t.vel[s*3]*=n,t.vel[s*3+1]=t.vel[s*3+1]*n+t.gravity*e,t.vel[s*3+2]*=n,t.pos[s*3]+=t.vel[s*3]*e,t.pos[s*3+1]+=t.vel[s*3+1]*e,t.pos[s*3+2]+=t.vel[s*3+2]*e,t.size[s]=Math.max(.05,t.size[s]+t.grow*e);const r=Math.max(0,t.life[s]/t.maxLife[s]);t===this.sparks?(t.col[s*3]=Math.min(2,1.8*r),t.col[s*3+1]=Math.min(1.4,1.05*r*r),t.col[s*3+2]=.25*r*r):(t.col[s*3]*=1-e*1.1,t.col[s*3+1]*=1-e*1.1,t.col[s*3+2]*=1-e*1.1)}t.geo.attributes.position.needsUpdate=!0,t.geo.attributes.color.needsUpdate=!0,t.geo.attributes.aSize.needsUpdate=!0}update(t,e,n,s,r,a){if(this.group.visible=e,!e)return;this.stepPool(this.sparks,t),this.stepPool(this.smoke,t),this.stepPool(this.spray,t);const o=this.rainLines.material;if(o.opacity=Math.min(.55,s*.58),this.rainLines.visible=s>.03,this.rainLines.visible){const c=Math.cos(a)*r*.45,l=Math.sin(a)*r*.45,h=Math.floor(this.rainCount*Math.min(1,s*1.15));for(let f=0;f<this.rainCount;f++){const p=f*6;if(f>=h){this.rainPos[p+1]=-9999,this.rainPos[p+4]=-9999;continue}let d=this.rainPos[p]+c*t,m=this.rainPos[p+1]-this.rainVel[f]*t,v=this.rainPos[p+2]+l*t;(m<n.y-6||Math.abs(d-n.x)>45||Math.abs(v-n.z)>45)&&(d=n.x+(Math.random()-.5)*84,m=n.y+18+Math.random()*20,v=n.z+(Math.random()-.5)*84);const g=1.15+s*1.25;this.rainPos[p]=d,this.rainPos[p+1]=m,this.rainPos[p+2]=v,this.rainPos[p+3]=d-c*.045,this.rainPos[p+4]=m-g,this.rainPos[p+5]=v-l*.045}this.rainLines.geometry.attributes.position.needsUpdate=!0}}dispose(){this.sparks.geo.dispose(),this.smoke.geo.dispose(),this.spray.geo.dispose(),this.rainLines.geometry.dispose()}}function vg(i){return new Fe({side:Se,uniforms:i,vertexShader:`
      attribute float aTrackEdge;
      attribute float aRubber;
      attribute float aBakedAO;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vReflCoord;
      varying float vEdge;
      varying float vRubber;
      varying float vBakedAO;
      varying float vFogDist;
      uniform mat4 uReflectionMatrix;

      void main() {
        vUv = uv;
        vEdge = aTrackEdge;
        vRubber = aRubber;
        vBakedAO = aBakedAO;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vReflCoord = uReflectionMatrix * wp;
        vec4 mv = viewMatrix * wp;
        vFogDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform sampler2D uAlbedoMap;
      uniform sampler2D uNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform sampler2D uAoMap;
      uniform sampler2D uReflectionMap;
      uniform float uUsePlanarReflection;
      uniform float uPlanarStrength;
      uniform float uWetness;
      uniform float uRainIntensity;
      uniform float uDryLine;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uGroundColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uFloodlights;
      uniform float uAoEnabled;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec4 vReflCoord;
      varying float vEdge;
      varying float vRubber;
      varying float vBakedAO;
      varying float vFogDist;

      ${Ls}

      void main() {
        // Multi-scale procedural UV tiling for zero visible repetition
        vec2 uvDetail = vWorldPos.xz * 0.16;
        vec2 uvMacro = vWorldPos.xz * 0.022;
        vec3 baseTex = texture2D(uAlbedoMap, uvDetail).rgb;
        float texRough = texture2D(uRoughnessMap, uvDetail).r;
        float texAO = texture2D(uAoMap, uvDetail).r;
        vec3 nMap = texture2D(uNormalMap, uvDetail).rgb * 2.0 - 1.0;

        // Procedural FBM macro variation & rubberized racing line
        float macroNoise = fbm2(uvMacro * 1.4);
        float microNoise = vnoise(vWorldPos.xz * 1.7);
        float crackLine = 1.0 - smoothstep(0.0, 0.018, abs(fbm2(vWorldPos.xz * 0.13) - 0.51));
        crackLine *= smoothstep(0.45, 0.72, macroNoise);

        // Darken asphalt along rubbered racing line and aggregate joints
        vec3 albedo = baseTex * (0.86 + macroNoise * 0.24);
        albedo = mix(albedo, albedo * vec3(0.44, 0.44, 0.48), vRubber * 0.68);
        albedo = mix(albedo, albedo * 0.52, crackLine * 0.42);

        // Subtle painted white track boundary lines along outer edges
        float lineOuter = smoothstep(0.895, 0.91, abs(vEdge)) * (1.0 - smoothstep(0.955, 0.97, abs(vEdge)));
        float paintWear = 0.76 + 0.24 * vnoise(vWorldPos.xz * 0.65);
        albedo = mix(albedo, vec3(0.88, 0.89, 0.86) * paintWear, lineOuter * 0.92);

        // Puddle mask from procedural noise (collects off-line and in macro depressions)
        float puddleNoise = fbm2(vWorldPos.xz * 0.055 + vec2(3.4, 7.1));
        float offLineBias = smoothstep(0.2, 0.95, abs(vEdge)) * 0.22;
        float dryLineCut = vRubber * uDryLine * 0.58;
        float localWet = clamp(uWetness * (1.12 - dryLineCut * 0.7) + (puddleNoise - 0.45) * 0.68 * uWetness + offLineBias * uWetness, 0.0, 1.0);
        float puddle = smoothstep(0.46, 0.76, localWet) * smoothstep(0.08, 0.3, uWetness);

        // Wet darkening of porous asphalt
        albedo *= mix(1.0, 0.36, clamp(localWet * 0.85, 0.0, 1.0));

        // Perturbed surface normal + animated raindrop concentric ripples inside puddles
        vec3 N = normalize(vWorldNormal + vec3(nMap.x * 0.24, 0.0, nMap.y * 0.24) * (1.0 - puddle * 0.9));
        if (uRainIntensity > 0.02 && localWet > 0.15) {
          vec2 rip = rainRipple(vWorldPos.xz, uTime, 1.35) + rainRipple(vWorldPos.xz + vec2(4.7, 2.3), uTime * 1.15, 2.15);
          float ripAmp = uRainIntensity * (0.12 + 0.42 * puddle);
          N = normalize(N + vec3(rip.x * ripAmp, 0.0, rip.y * ripAmp));
        }

        // Dynamic roughness map: coarse aggregate -> polished rubber -> mirror puddle (0.03)
        float rough = mix(texRough * 0.96, 0.34, vRubber * 0.55);
        rough = mix(rough, 0.16, localWet * 0.7);
        rough = mix(rough, 0.03, puddle);
        rough = mix(rough, 0.45, lineOuter * (1.0 - localWet * 0.65));

        // Ambient Occlusion combining texture AO + track edge/gantry/underpass baked AO
        float ao = mix(1.0, mix(0.65, 1.0, texAO) * vBakedAO, uAoEnabled);

        // Direct PBR GGX lighting from sun/moon key light
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);
        float NdotL = max(dot(N, L), 0.0);
        float NdotV = max(dot(N, V), 0.001);
        float NdotH = max(dot(N, H), 0.0);
        float VdotH = max(dot(V, H), 0.0);

        float a = rough * rough;
        float a2 = max(a * a, 0.0005);
        float denom = (NdotH * NdotH * (a2 - 1.0) + 1.0);
        float D = a2 / (3.14159265 * denom * denom + 1e-5);
        float k = (rough + 1.0) * (rough + 1.0) / 8.0;
        float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
        float F0 = mix(0.04, 0.06, puddle);
        float F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
        vec3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 0.001) * uSunColor * NdotL;

        // Hemisphere ambient IBL approximation
        vec3 hemi = mix(uGroundColor, uSkyColor, N.y * 0.5 + 0.5);
        vec3 ambient = albedo * hemi * (0.48 + 0.14 * (1.0 - microNoise)) * ao;

        // Night / storm floodlight soft pool sheen
        float floodSheen = uFloodlights * (0.14 + 0.18 * (0.5 + 0.5 * sin(vWorldPos.x * 0.05) * cos(vWorldPos.z * 0.05)));
        vec3 color = ambient + albedo * uSunColor * NdotL * 0.85 * ao + spec * (1.0 + puddle * 0.8) + albedo * vec3(1.0, 0.96, 0.88) * floodSheen * ao;

        // Real planar reflection blend (Fresnel Schlick * wetness/puddle + subtle specular track grazing!)
        float fresnelView = pow(1.0 - NdotV, 4.0);
        float reflWeight = uUsePlanarReflection * uPlanarStrength * mix(
          fresnelView * 0.1 + vRubber * 0.05 * fresnelView,
          0.18 + 0.56 * fresnelView,
          clamp(puddle * 0.85 + localWet * 0.4, 0.0, 1.0)
        );
        if (reflWeight > 0.005) {
          vec2 projUv = vReflCoord.xy / max(vReflCoord.w, 0.0001);
          // Normal ripple distortion for realistic wet mirror surface
          vec2 distUv = projUv + N.xz * (0.012 + 0.025 * (1.0 - puddle) + uRainIntensity * 0.008);
          distUv = clamp(distUv, vec2(0.002), vec2(0.998));
          // Slight roughness blur taps
          float b = rough * 0.006;
          vec3 reflCol = (
            texture2D(uReflectionMap, distUv).rgb * 0.4 +
            texture2D(uReflectionMap, clamp(distUv + vec2(b, b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(-b, b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(b, -b), 0.002, 0.998)).rgb * 0.15 +
            texture2D(uReflectionMap, clamp(distUv + vec2(-b, -b), 0.002, 0.998)).rgb * 0.15
          );
          color = mix(color, reflCol * (0.95 + uFloodlights * 0.18), clamp(reflWeight, 0.0, 0.88));
        }

        // Exponential squared atmospheric fog
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDist * vFogDist);
        color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(color, 1.0);
      }
    `})}function va(i,t){const e=new Rt(t.color);i.customProgramCacheKey=()=>`sss_${t.strength.toFixed(2)}_${t.power??3.5}`,i.onBeforeCompile=n=>{n.uniforms.uSssColor={value:e},n.uniforms.uSssStrength={value:t.strength},n.uniforms.uSssPower={value:t.power??3.2},n.uniforms.uSssDistortion={value:t.distortion??.25},n.uniforms.uSssAmbient={value:t.ambient??.14},n.uniforms.uSssScale={value:t.scale??1},n.uniforms.uSssSunDir=t.sunDirRef,n.uniforms.uSssSunColor=t.sunColorRef,n.uniforms.uSssEnabled=t.enabledRef,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vSssWorldPos;
         varying vec3 vSssWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vec4 sssWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           sssWp = instanceMatrix * sssWp;
         #endif
         sssWp = modelMatrix * sssWp;
         vSssWorldPos = sssWp.xyz;
         vec3 sssN = objectNormal;
         #ifdef USE_INSTANCING
           sssN = mat3(instanceMatrix) * sssN;
         #endif
         vSssWorldNormal = normalize(mat3(modelMatrix) * sssN);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
         uniform vec3 uSssColor;
         uniform float uSssStrength;
         uniform float uSssPower;
         uniform float uSssDistortion;
         uniform float uSssAmbient;
         uniform float uSssScale;
         uniform vec3 uSssSunDir;
         uniform vec3 uSssSunColor;
         uniform float uSssEnabled;
         varying vec3 vSssWorldPos;
         varying vec3 vSssWorldNormal;`).replace("#include <dithering_fragment>",`
        if (uSssEnabled > 0.5) {
          vec3 sssV = normalize(cameraPosition - vSssWorldPos);
          vec3 sssL = normalize(uSssSunDir);
          vec3 sssN = normalize(vSssWorldNormal);
          // Wrapped diffuse + Beer-Lambert backlit translucency approximation
          vec3 transLight = sssL + sssN * uSssDistortion;
          float transDot = pow(clamp(dot(sssV, -transLight), 0.0, 1.0), uSssPower) * uSssScale;
          float wrapDiff = max(0.0, (dot(sssN, sssL) + 0.45) / 1.45);
          float rimThickness = 0.55 + 0.45 * (1.0 - abs(dot(sssN, sssV)));
          vec3 sssGlow = uSssColor * uSssSunColor * (transDot + uSssAmbient * wrapDiff) * uSssStrength * rimThickness;
          gl_FragColor.rgb += sssGlow;
        }
        #include <dithering_fragment>`)}}function xg(i){return i==="monza"?{width:15.5,treeDensity:460,drs:[[.03,.17],[.56,.72]],points:[new y(0,0,0),new y(0,0,-280),new y(0,0,-490),new y(24,0,-525),new y(58,0,-518),new y(120,.5,-565),new y(215,1.5,-575),new y(285,2,-505),new y(310,2,-460),new y(375,2.5,-455),new y(410,3,-370),new y(395,2.5,-265),new y(450,1.8,-165),new y(475,1,-20),new y(435,.4,95),new y(385,.2,130),new y(365,0,240),new y(315,0,375),new y(205,0,420),new y(75,0,375),new y(15,0,235)]}:i==="spa"?{width:15,treeDensity:650,drs:[[.14,.3],[.81,.94]],points:[new y(0,0,0),new y(0,-1,-170),new y(42,-5,-245),new y(115,-14,-225),new y(195,-22,-265),new y(245,-2,-335),new y(260,18,-445),new y(245,22,-620),new y(235,20,-760),new y(315,16,-790),new y(365,10,-700),new y(345,4,-565),new y(435,1,-505),new y(485,-3,-385),new y(435,-5,-265),new y(465,-2,-135),new y(420,2,-25),new y(315,4,80),new y(165,3,145),new y(55,1,135),new y(12,.5,95)]}:{width:14.6,treeDensity:560,drs:[[.01,.14],[.82,.94]],points:[new y(0,0,0),new y(0,0,-230),new y(65,0,-330),new y(145,1.5,-295),new y(195,3,-360),new y(270,5,-325),new y(335,7,-395),new y(415,9,-370),new y(420,8.5,-250),new y(350,5.5,-185),new y(240,.5,-145),new y(140,0,-85),new y(105,.5,25),new y(175,2,95),new y(295,5,65),new y(410,9.5,115),new y(430,12.5,20),new y(325,14.5,-60),new y(240,13.5,-145),new y(145,9,-205),new y(75,3.5,-100),new y(48,1.2,65),new y(20,.5,145)]}}function _g(i){const t=xg(i),e=Eo(),n=new de(i==="monza"?101:i==="spa"?202:303),s=new ze,r=[],a=new un(t.points,!0,"catmullrom",.45),o=640,c=a.getLength(),l=[],h=[];for(let L=0;L<o;L++){const F=L/o,U=a.getPointAt(F),z=a.getTangentAt(F).normalize(),W=new y().crossVectors(z,new y(0,1,0)).normalize(),st=new y().crossVectors(W,z).normalize(),rt=a.getTangentAt((F-1/o+1)%1).normalize(),xt=z.clone().sub(rt).dot(W)*o,gt=t.drs.some(([Kt,Lt])=>F>=Kt&&F<=Lt),Vt=xt>2.2,Dt=xt<-2.2,Bt=It(xt*.008,-.06,.06),Ht=It(-xt*.55,-t.width*.32,t.width*.32);l.push({s:F,dist:F*c,pos:U,tangent:z,right:W,normal:st,halfWidth:t.width*.5,curvature:xt,racingLineOffset:Ht,hasKerbL:Vt,hasKerbR:Dt,drsZone:gt,bank:Bt}),L%4===0&&h.push({x:U.x,z:U.z})}const f={value:new y(.4,.5,-.7).normalize()},p={value:new Rt("#fff2d6")},d={value:1},m=[],v=[],g=[],u=[],E=[],x=[],_=[],N=10;for(let L=0;L<=o;L++){const F=l[L%o],U=F.bank,z=new y(0,1,0);for(let W=0;W<=N;W++){const st=W/N,rt=st*2-1,it=rt*F.halfWidth,xt=Math.sin(U)*it,gt=F.pos.clone().addScaledVector(F.right,it).addScaledVector(z,xt);m.push(gt.x,gt.y,gt.z);const Vt=F.normal.clone().addScaledVector(F.right,-Math.sin(U)).normalize();v.push(Vt.x,Vt.y,Vt.z),g.push(st,L/o*80),u.push(rt);const Dt=Math.abs(it-F.racingLineOffset)/(F.halfWidth*.45);E.push(Math.exp(-Dt*Dt*1.4)),x.push(.76+.24*(1-Math.pow(Math.abs(rt),3)))}}const A=N+1;for(let L=0;L<o;L++)for(let F=0;F<N;F++){const U=L*A+F,z=U+1,W=(L+1)*A+F,st=W+1;_.push(U,z,W,z,st,W)}const S=new ve;S.setAttribute("position",new $t(m,3)),S.setAttribute("normal",new $t(v,3)),S.setAttribute("uv",new $t(g,2)),S.setAttribute("aTrackEdge",new $t(u,1)),S.setAttribute("aRubber",new $t(E,1)),S.setAttribute("aBakedAO",new $t(x,1)),S.setIndex(_);const D={uAlbedoMap:{value:e.asphalt.map},uNormalMap:{value:e.asphalt.normalMap},uRoughnessMap:{value:e.asphalt.roughnessMap},uAoMap:{value:e.asphalt.aoMap},uReflectionMap:{value:e.asphalt.map},uReflectionMatrix:{value:new ae},uUsePlanarReflection:{value:1},uPlanarStrength:{value:.92},uWetness:{value:0},uRainIntensity:{value:0},uDryLine:{value:.65},uTime:{value:0},uSunDir:{value:f.value.clone()},uSunColor:{value:p.value.clone()},uSkyColor:{value:new Rt("#7fb2eb")},uGroundColor:{value:new Rt("#353c30")},uFogColor:{value:new Rt("#9ab2cc")},uFogDensity:{value:5e-4},uFloodlights:{value:0},uAoEnabled:{value:1}},w=vg(D),M=new Nt(S,w);M.receiveShadow=!0,s.add(M),r.push(S,w);const P=(L,F,U,z,W,st,rt,it=1)=>{const xt=[],gt=[],Vt=[],Dt=[];let Bt=0;for(let Lt=0;Lt<o;Lt++){const pe=l[Lt],jt=l[(Lt+1)%o];if(rt&&!rt(pe))continue;const xe=pe.pos.clone().addScaledVector(pe.right,it*L);xe.y+=U;const We=pe.pos.clone().addScaledVector(pe.right,it*F);We.y+=z;const be=jt.pos.clone().addScaledVector(jt.right,it*L);be.y+=U;const en=jt.pos.clone().addScaledVector(jt.right,it*F);en.y+=z,xt.push(xe.x,xe.y,xe.z,We.x,We.y,We.z,be.x,be.y,be.z,en.x,en.y,en.z);for(let Ce=0;Ce<4;Ce++)gt.push(0,1,0);const he=Lt/o*st,Ie=(Lt+1)/o*st;Vt.push(0,he,1,he,0,Ie,1,Ie),it>0?Dt.push(Bt,Bt+1,Bt+2,Bt+1,Bt+3,Bt+2):Dt.push(Bt,Bt+2,Bt+1,Bt+1,Bt+2,Bt+3),Bt+=4}if(Bt===0)return;const Ht=new ve;Ht.setAttribute("position",new $t(xt,3)),Ht.setAttribute("normal",new $t(gt,3)),Ht.setAttribute("uv",new $t(Vt,2)),Ht.setIndex(Dt);const Kt=new Nt(Ht,W);Kt.receiveShadow=!0,s.add(Kt),r.push(Ht)},V=new re({map:e.kerbRedWhite,roughness:.62,metalness:.05,side:Se});va(V,{color:"#ff6666",strength:.14,sunDirRef:f,sunColorRef:p,enabledRef:d}),r.push(V);const k=t.width*.5;P(k-.15,k+1.45,.05,.08,V,220,L=>L.hasKerbL,-1),P(k-.15,k+1.45,.05,.08,V,220,L=>L.hasKerbR,1);const X=new re({color:i==="monza"?1396023:i==="spa"?1917023:3883596,normalMap:e.asphalt.normalMap,normalScale:new at(.45,.45),roughness:.72,side:Se});r.push(X),P(k+.05,k+2.4,0,-.02,X,140,void 0,-1),P(k+.05,k+2.4,0,-.02,X,140,void 0,1);const Y=new re({map:e.gravel.map,normalMap:e.gravel.normalMap,roughnessMap:e.gravel.roughnessMap,aoMap:e.gravel.aoMap,roughness:.94,side:Se}),H=new re({map:e.concrete.map,normalMap:e.concrete.normalMap,roughnessMap:e.concrete.roughnessMap,aoMap:e.concrete.aoMap,roughness:.78});r.push(Y,H),P(k+2.35,k+6,-.02,-.1,Y,140,void 0,-1),P(k+2.35,k+6,-.02,-.1,Y,140,void 0,1);const J=new re({map:e.barrierTecpro,normalMap:e.armcoNormal,normalScale:new at(.85,.85),roughness:.42,metalness:.48,side:Se}),q=new re({map:e.catchFence,transparent:!0,alphaTest:.25,roughness:.48,metalness:.72,side:Se});r.push(J,q);for(const L of[-1,1]){const F=[],U=[],z=[],W=[],st=[],rt=[];for(let Dt=0;Dt<=o;Dt++){const Bt=l[Dt%o],Ht=Bt.pos.clone().addScaledVector(Bt.right,L*(k+6));F.push(Ht.x,Ht.y-.15,Ht.z,Ht.x,Ht.y+1.15,Ht.z);const Kt=Dt/o*140;U.push(Kt,0,Kt,1),W.push(Ht.x,Ht.y+1.15,Ht.z,Ht.x,Ht.y+3.45,Ht.z);const Lt=Dt/o*280;st.push(Lt,0,Lt,1)}for(let Dt=0;Dt<o;Dt++){const Bt=Dt*2;z.push(Bt,Bt+2,Bt+1,Bt+1,Bt+2,Bt+3),rt.push(Bt,Bt+2,Bt+1,Bt+1,Bt+2,Bt+3)}const it=new ve;it.setAttribute("position",new $t(F,3)),it.setAttribute("uv",new $t(U,2)),it.setIndex(z),it.computeVertexNormals();const xt=new Nt(it,J);xt.castShadow=!0,xt.receiveShadow=!0,s.add(xt);const gt=new ve;gt.setAttribute("position",new $t(W,3)),gt.setAttribute("uv",new $t(st,2)),gt.setIndex(rt),gt.computeVertexNormals();const Vt=new Nt(gt,q);s.add(Vt),r.push(it,gt)}const pt=new re({color:15857145,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2}),ut=new Qe(2.5,.22),wt=new Qe(.22,3.6);for(let L=0;L<8;L++){const F=l[(o-4-L*2)%o],U=L%2===0?-2.9:2.9,z=F.pos.clone().addScaledVector(F.right,U),W=new ze;W.position.set(z.x,z.y+.045,z.z),W.lookAt(z.x+F.tangent.x,z.y+.045,z.z+F.tangent.z);const st=new Nt(ut,pt);st.rotation.x=-Math.PI/2,st.position.z=2.6;const rt=new Nt(wt,pt);rt.rotation.x=-Math.PI/2,rt.position.set(-1.14,0,.9);const it=new Nt(wt,pt);it.rotation.x=-Math.PI/2,it.position.set(1.14,0,.9),W.add(st,rt,it),s.add(W)}r.push(pt,ut,wt);const Xt=new Be(.075,.095,3.7,6),ne=new re({color:6583435,roughness:.45,metalness:.8}),j=Math.floor(o/4)*2,ht=new ta(Xt,ne,j),Et=new ye;let mt=0;for(let L=0;L<o;L+=4){const F=l[L];for(const U of[-1,1]){if(mt>=j)break;const z=F.pos.clone().addScaledVector(F.right,U*(k+6.12));Et.position.set(z.x,z.y+1.85,z.z),Et.rotation.set(0,0,U*-.06),Et.scale.set(1,1,1),Et.updateMatrix(),ht.setMatrixAt(mt++,Et.matrix)}}ht.count=mt,ht.instanceMatrix.needsUpdate=!0,s.add(ht),r.push(Xt,ne);const Ut=(L,F,U)=>{const z=document.createElement("canvas");z.width=256,z.height=128;const W=z.getContext("2d");W.fillStyle=F,W.fillRect(0,0,256,128),W.strokeStyle=U,W.lineWidth=8,W.strokeRect(6,6,244,116),W.fillStyle=U,W.font="bold 74px monospace",W.textAlign="center",W.fillText(L,128,92);const st=new xn(z);return st.colorSpace=Ae,st},zt=Ut("DRS","#065f46","#6ee7b7"),Ot=new re({map:zt,roughness:.4,emissive:366185,emissiveIntensity:.35}),Jt=Ut("100","#111827","#f8fafc"),et=Ut("50","#991b1b","#f8fafc"),lt=new re({map:Jt,roughness:.42}),R=new re({map:et,roughness:.42}),St=new ge(2.6,1.3,.14),ot=new ge(1.75,1.05,.12);for(let L=1;L<o;L++){if(l[L].drsZone&&!l[L-1].drsZone){const F=l[L],U=new Nt(St,Ot),z=F.pos.clone().addScaledVector(F.right,-(k+6.9));U.position.set(z.x,z.y+2.2,z.z),U.lookAt(z.x+F.tangent.x,z.y+2.2,z.z+F.tangent.z),s.add(U)}if(L%14===0&&Math.abs(l[(L+12)%o].curvature)>4.2&&Math.abs(l[L].curvature)<2.2){const F=l[(L+12)%o].curvature>0?1:-1;for(const[U,z]of[[6,R],[12,lt]]){const W=l[(L-U+o)%o],st=new Nt(ot,z),rt=W.pos.clone().addScaledVector(W.right,F*(k+6.5));st.position.set(rt.x,rt.y+1.55,rt.z),st.lookAt(W.pos.x-W.tangent.x*18,rt.y+1.55,W.pos.z-W.tangent.z*18),s.add(st)}}}r.push(zt,Ot,Jt,et,lt,R,St,ot);let Tt=0;for(const L of l)Tt=Math.min(Tt,L.pos.y);const dt=(L,F)=>{const U=Math.hypot(L-200,F+200),z=tn.smoothstep(U,620,1180),W=n.fbm2(L*.0022,F*.0022,4)*115*z;return Tt-1.4+Math.max(0,W)},Gt=2600,_t=new Qe(Gt,Gt,96,96);_t.rotateX(-Math.PI/2);const C=_t.attributes.position;for(let L=0;L<C.count;L++)C.setY(L,dt(C.getX(L),C.getZ(L)));_t.computeVertexNormals();const b=new re({map:e.grass.map,normalMap:e.grass.normalMap,roughnessMap:e.grass.roughnessMap,aoMap:e.grass.aoMap,roughness:.9}),I=new Nt(_t,b);I.receiveShadow=!0,s.add(I),r.push(_t,b);const G=document.createElement("canvas");G.width=256,G.height=64;const K=G.getContext("2d");for(let L=0;L<4;L++)for(let F=0;F<16;F++)K.fillStyle=(L+F)%2===0?"#f8fafc":"#111827",K.fillRect(F*16,L*16,16,16);const Z=new xn(G);Z.colorSpace=Ae;const vt=new re({map:Z,roughness:.5}),nt=l[0],Mt=new ze;Mt.position.set(nt.pos.x,nt.pos.y+.04,nt.pos.z),Mt.lookAt(nt.pos.x+nt.tangent.x,nt.pos.y+.04,nt.pos.z+nt.tangent.z);const Yt=new Nt(new Qe(t.width,2.8),vt);Yt.rotation.x=-Math.PI/2,Mt.add(Yt),s.add(Mt),r.push(Z,vt);const Q=new ze;Q.position.copy(nt.pos),Q.lookAt(nt.pos.clone().add(nt.tangent));const ct=new re({color:1975342,roughness:.42,metalness:.78}),Ft=t.width+6.4;for(const L of[-1,1]){const F=new Nt(new ge(1.1,9.2,1.1),ct);F.position.set(L*(Ft*.5),4.6,0),F.castShadow=!0,Q.add(F)}const Ct=new Nt(new ge(Ft+1.2,1.65,1.8),ct);Ct.position.set(0,8.6,0),Ct.castShadow=!0,Q.add(Ct);const Pt=document.createElement("canvas");Pt.width=1024,Pt.height=160;const Wt=Pt.getContext("2d");Wt.fillStyle="#0c0f15",Wt.fillRect(0,0,1024,160),Wt.fillStyle="#ef4444",Wt.fillRect(0,0,1024,14),Wt.fillRect(0,146,1024,14),Wt.fillStyle="#f8fafc",Wt.font="italic 900 78px sans-serif",Wt.textAlign="center",Wt.fillText(`APEX // GP  •  ${i.toUpperCase()}`,512,106);const kt=new xn(Pt);kt.colorSpace=Ae;const Zt=new re({map:kt,emissiveMap:kt,emissive:16777215,emissiveIntensity:.35,roughness:.35}),O=new Nt(new Qe(Ft-1.2,1.45),Zt);O.position.set(0,8.6,.92),Q.add(O);const ft=O.clone();ft.position.z=-.92,ft.rotation.y=Math.PI,Q.add(ft);const $=[];for(let L=0;L<5;L++){const F=new Nt(new ge(.95,1.25,.55),ct);F.position.set(-2.6+L*1.3,7.2,0),Q.add(F);const U=new re({color:2228224,emissive:16716049,emissiveIntensity:0,roughness:.15});$.push(U);const z=new Nt(new ji(.32,16),U);z.position.set(0,0,-.29),z.rotation.y=Math.PI,F.add(z);const W=new Nt(new ji(.32,16),U);W.position.set(0,0,.29),F.add(W)}s.add(Q),r.push(ct,kt,Zt);const tt=new mn({color:16054267,roughness:.34,metalness:.08,side:Se});va(tt,{color:"#ffe8c8",strength:.78,power:2.2,ambient:.25,sunDirRef:f,sunColorRef:p,enabledRef:d});const bt=new re({map:e.crowdBleachers,roughness:.85,side:Se}),yt=new mn({color:990510,roughness:.06,metalness:.82,clearcoat:1,envMapIntensity:1.9}),qt=new re({color:13160666,roughness:.32,metalness:.85});r.push(tt,bt,yt,qt);const se=new Qe(48,14.5,24,8);se.rotateX(-Math.PI/2);const Me=se.attributes.position;for(let L=0;L<Me.count;L++){const F=Me.getX(L),U=Me.getZ(L),z=Math.cos(F/24*Math.PI*.5)*1.1,W=Math.sin(F/48*Math.PI*6)*.55;Me.setY(L,z+W+U*.12)}se.computeVertexNormals(),r.push(se);const oe=new Qe(47,11.2);r.push(oe);const Ye=[8,22,580,310,445];for(let L=0;L<Ye.length;L++){const F=l[Ye[L]%o],U=L%2===0?1:-1,z=new ze,W=F.pos.clone().addScaledVector(F.right,U*(k+20.5));z.position.copy(W),z.lookAt(F.pos.x,W.y,F.pos.z);const st=new Nt(new ge(48,2.6,2.2),H);st.position.set(0,1.3,4.5),st.castShadow=!0,st.receiveShadow=!0,z.add(st);const rt=new Nt(oe,bt);rt.position.set(0,5.2,-.4),rt.rotation.x=-.82,rt.receiveShadow=!0,z.add(rt);const it=new Nt(new ge(46,3.2,4.2),yt);it.position.set(0,9.2,-5.2),z.add(it);for(let gt=-20;gt<=20;gt+=8){const Vt=new un([new y(gt,0,-7.6),new y(gt,11.4,-7.2),new y(gt,12.6,-1),new y(gt,13,6.5)]),Dt=new Nt(new sn(Vt,14,.24,6,!1),qt);Dt.castShadow=!0,z.add(Dt)}const xt=new Nt(se,tt);xt.position.set(0,11.7,-.4),xt.castShadow=!0,z.add(xt),s.add(z)}const Ke=[],mi=[],gi=new re({color:16777215,emissive:16774100,emissiveIntensity:0,roughness:.2});mi.push(gi);const an=Fl("#fff2cc",.26);Ke.push(an);const vi=new Be(.22,.34,19,8),is=new ge(4.2,1.4,.6),xi=new Ps(11.5,25,20,1,!0);xi.translate(0,-12.5,0),r.push(vi,is,xi,gi,an);for(let L=0;L<o;L+=24){const F=l[L],U=L/24%2===0?1:-1,z=F.pos.clone().addScaledVector(F.right,U*(k+9.2)),W=new ze;W.position.copy(z);const st=new Nt(vi,ct);st.position.y=9.5,st.castShadow=!0,W.add(st);const rt=new Nt(is,gi);rt.position.set(-U*.8,18.8,0),rt.lookAt(F.pos.x,F.pos.y+1,F.pos.z),W.add(rt);const it=new Nt(xi,an);it.position.set(-U*1.1,18.5,0),it.rotation.z=U*-.45,W.add(it),s.add(W)}if(i==="suzuka"){const L=new ge(3.2,15,2.2);for(const F of[490,515]){const U=l[F%o];for(const z of[-1,1]){const W=new Nt(L,H);W.position.set(U.pos.x+U.right.x*z*(k+2.5),U.pos.y-7.5,U.pos.z+U.right.z*z*(k+2.5)),W.castShadow=!0,W.receiveShadow=!0,s.add(W)}}r.push(L)}const Mn=t.treeDensity,_i=new Be(.18,.44,5.8,8);_i.translate(0,2.9,0);const Yn=new re({color:3877920,roughness:.94}),ss=(()=>{const L=[{rx:.12,ry:0,rz:.08,y:7.4,s:7.2},{rx:-.1,ry:1.05,rz:-.08,y:7.8,s:6.8},{rx:.15,ry:2.1,rz:.1,y:7.2,s:6.9},{rx:.55,ry:.4,rz:0,y:9.1,s:5.6},{rx:-.52,ry:1.9,rz:.05,y:8.8,s:5.4},{rx:.35,ry:3.1,rz:-.2,y:6.1,s:5.8}],F=[],U=[],z=[],W=[],st=new ts,rt=new fn,it=new y;let xt=0;for(const Vt of L){rt.set(Vt.rx,Vt.ry,Vt.rz),st.setFromEuler(rt);const Dt=Vt.s*.5,Bt=[[-Dt,-Dt*.85,0,0,0],[Dt,-Dt*.85,0,1,0],[Dt,Dt*.85,0,1,1],[-Dt,Dt*.85,0,0,1]];for(const[Ht,Kt,Lt,pe,jt]of Bt){it.set(Ht,Kt,Lt).applyQuaternion(st),F.push(it.x,it.y+Vt.y,it.z);const xe=new y(it.x,it.y+1.8,it.z).normalize();U.push(xe.x,xe.y,xe.z),z.push(pe,jt)}W.push(xt,xt+1,xt+2,xt,xt+2,xt+3),xt+=4}const gt=new ve;return gt.setAttribute("position",new $t(F,3)),gt.setAttribute("normal",new $t(U,3)),gt.setAttribute("uv",new $t(z,2)),gt.setIndex(W),gt})(),rs=new re({map:e.leafCluster,alphaTest:.36,roughness:.72,metalness:.02,side:Se});va(rs,{color:i==="suzuka"?"#b8da5a":"#80da4c",strength:.72,power:2.6,ambient:.24,sunDirRef:f,sunColorRef:p,enabledRef:d});const Zn=new ta(_i,Yn,Mn),on=new ta(ss,rs,Mn);Zn.castShadow=!0,on.castShadow=!0,on.receiveShadow=!0;const Fn=new ye,as=new Rt;let Sn=0,T=0;for(;Sn<Mn&&T<Mn*8;){T++;const L=l[Math.floor(n.hash2(T,1.7)*o)],F=n.hash2(T,4.3)>.5?1:-1,U=k+18+Math.pow(n.hash2(T,7.9),1.4)*140,z=L.pos.x+L.right.x*F*U,W=L.pos.z+L.right.z*F*U;let st=!0;for(let gt=0;gt<o;gt+=6){const Vt=l[gt],Dt=z-Vt.pos.x,Bt=W-Vt.pos.z;if(Dt*Dt+Bt*Bt<(k+14)*(k+14)){st=!1;break}}if(!st)continue;const rt=.8+n.hash2(T,11.1)*1.15,it=dt(z,W);Fn.position.set(z,it-.15,W),Fn.rotation.set(0,n.hash2(T,13.4)*Math.PI*2,0),Fn.scale.set(rt,rt*(.9+n.hash2(T,17.2)*.45),rt),Fn.updateMatrix(),Zn.setMatrixAt(Sn,Fn.matrix),on.setMatrixAt(Sn,Fn.matrix);const xt=n.hash2(T,19.7);i==="suzuka"&&xt>.72?as.setHSL(.08+xt*.04,.74,.56):as.setHSL(.28+xt*.06,.25,.78+xt*.22),on.setColorAt(Sn,as),Sn++}return Zn.count=Sn,on.count=Sn,Zn.instanceMatrix.needsUpdate=!0,on.instanceMatrix.needsUpdate=!0,on.instanceColor&&(on.instanceColor.needsUpdate=!0),s.add(Zn,on),r.push(_i,Yn,ss,rs),{id:i,group:s,trackMesh:M,samples:l,totalLength:c,minimapPoints:h,startLights:$,wetUniforms:D,volumetricMats:Ke,floodlightBulbs:mi,sunDirRef:f,sunColorRef:p,sssEnabledRef:d,queryClosest:(L,F,U=-1,z)=>{let W=0,st=1/0;const rt=Ue=>{const To=(Ue%o+o)%o,Lr=l[To],Ao=L-Lr.pos.x,Co=F-Lr.pos.z;let Dr=Ao*Ao+Co*Co;if(z!==void 0){const Ir=Math.abs(z-Lr.pos.y);Ir>4.5&&(Dr+=Ir*Ir*18)}Dr<st&&(st=Dr,W=To)};if(U>=0){for(let Ue=-18;Ue<=18;Ue++)rt(U+Ue);if(st>900)for(let Ue=0;Ue<o;Ue+=2)rt(Ue)}else{for(let Ue=0;Ue<o;Ue+=2)rt(Ue);for(let Ue=-3;Ue<=3;Ue++)rt(W+Ue)}const it=l[W],xt=(W-1+o)%o,gt=(W+1)%o,Vt=L-it.pos.x,Dt=F-it.pos.z,Bt=Vt*it.tangent.x+Dt*it.tangent.z,Ht=Bt>=0?l[gt]:l[xt],Kt=Ht.pos.x-it.pos.x,Lt=Ht.pos.z-it.pos.z,pe=Math.max(.001,Kt*Kt+Lt*Lt),jt=It((Vt*Kt+Dt*Lt)/pe,0,1),xe=new y().lerpVectors(it.pos,Ht.pos,jt),We=new y().lerpVectors(it.right,Ht.right,jt).normalize(),be=new y().lerpVectors(it.tangent,Ht.tangent,jt).normalize(),en=new y().lerpVectors(it.normal,Ht.normal,jt).normalize(),he=it.bank+(Ht.bank-it.bank)*jt,Ie=Bt>=0?(it.s+(Ht.s-it.s+1)%1*jt)%1:(Ht.s+(it.s-Ht.s+1)%1*(1-jt))%1,Ce=L-xe.x,Re=F-xe.z,we=Ce*We.x+Re*We.z,On=Math.abs(we),bn=On>=it.halfWidth-.15&&On<=it.halfWidth+1.55&&(we<0&&it.hasKerbL||we>0&&it.hasKerbR);let Ds="asphalt";return bn?Ds="kerb":On>it.halfWidth+4.5?Ds="grass":On>it.halfWidth+.15&&(Ds="gravel"),{sample:{...it,s:Ie,pos:xe,right:We,tangent:be,normal:en,bank:he},index:W,lateral:we,surface:Ds,height:xe.y+Math.sin(he)*we,distSq:Ce*Ce+Re*Re}},setStartLights:(L,F)=>{for(let U=0;U<5;U++)F?($[U].emissive.setHex(2278750),$[U].emissiveIntensity=3.2):($[U].emissive.setHex(16716049),$[U].emissiveIntensity=U<L?3.5:.05)},updateVisuals:(L,F,U,z,W,st,rt,it)=>{f.value.copy(F),p.value.copy(U),d.value=it.sss?1:0,D.uSunDir.value.copy(F),D.uSunColor.value.copy(U),D.uSkyColor.value.copy(z),D.uGroundColor.value.copy(W),D.uFogColor.value.copy(st),D.uFogDensity.value=L.fogDensity,D.uWetness.value=L.wetness,D.uRainIntensity.value=L.rainIntensity,D.uTime.value=rt,D.uFloodlights.value=L.floodlights,D.uAoEnabled.value=it.ao?1:0,D.uUsePlanarReflection.value=it.planarRefl?1:0,D.uReflectionMap.value=it.reflMap,D.uReflectionMatrix.value.copy(it.reflMatrix);for(const xt of mi)xt.emissiveIntensity=L.floodlights*3.8;for(const xt of Ke)xt.uniforms.uTime.value=rt,xt.uniforms.uEnabled.value=it.volumetric?1:0,xt.uniforms.uIntensity.value=L.floodlights*(.22+L.rainIntensity*.16),xt.uniforms.uFogBoost.value=1+L.fogDensity*180},dispose:()=>{for(const L of r)L.dispose()}}}const yg={soft:{grip:1.24,wearRate:.0046,wetGrip:.56,optTemp:96},medium:{grip:1.16,wearRate:.0028,wetGrip:.58,optTemp:92},hard:{grip:1.09,wearRate:.0017,wetGrip:.54,optTemp:98},inter:{grip:.96,wearRate:.0032,wetGrip:.98,optTemp:76},wet:{grip:.88,wearRate:.0038,wetGrip:1.12,optTemp:62}},ms=[0,34,48,60,72,83,92,99,108];function Mg(i,t,e,n){return{pos:i.clone(),vel:new y,yaw:t,yawRate:0,pitch:0,roll:0,heave:0,trackNormal:new y(0,1,0),steerAngle:0,wheelSpin:0,speed:0,speedAbs:0,rpm:4800,maxRpm:15e3,gear:1,shiftTimer:0,justShifted:!1,drsActive:!1,drsAvailable:!1,ersCharge:1,ersDeploying:!1,brakeHeat:0,tireTemp:[84,84,86,86],tireWear:[1,1,1,1],slipTotal:0,lockingUp:!1,sparking:!1,onGravel:!1,gForceLat:0,gForceLon:0,trackIdx:e,s:n,lastS:n,lap:1,sector:0,lapStartMs:0,currentLapMs:0,bestLapMs:0,lastLapMs:0,totalTimeMs:0,finished:!1,wrongWay:!1,surface:"asphalt",draftFactor:0}}function Sg(i,t=9,e=1.45){const n=t,s=e,r=1,a=-.35,o=n*i;return r*Math.sin(s*Math.atan(o-a*(o-Math.atan(o))))}function bg(i,t,e,n,s,r,a,o,c,l=!1,h=1,f=1){const d=Math.min(.05,r)/4;i.justShifted=!1,i.sparking=!1,i.lockingUp=!1,i.onGravel=!1;const m=yg[t.tireCompound],v=798,g=9.81,u=t.setup.frontWing/11,E=t.setup.rearWing/11,x=(11-t.setup.rideHeight)/10,_=(1.65+(u*.9+E*1.1)+x*.45)*.85,N=.72+(u*.14+E*.24),A=n.queryClosest(i.pos.x,i.pos.z,i.trackIdx,i.pos.y);i.trackIdx=A.index,i.surface=A.surface,i.drsAvailable=A.sample.drsZone&&s.rainIntensity<.35&&c,i.drsAvailable?e.drsToggle&&(i.drsActive=!0):i.drsActive=!1,e.brake>.22&&(i.drsActive=!1);for(let D=0;D<4;D++){const w=-Math.sin(i.yaw),M=-Math.cos(i.yaw),P=Math.cos(i.yaw),V=-Math.sin(i.yaw),k=i.vel.x*w+i.vel.z*M,X=i.vel.x*P+i.vel.z*V;i.speed=k,i.speedAbs=Math.hypot(i.vel.x,i.vel.z);const Y=It(1-i.speedAbs/105*.62,.36,1),H=It(e.steer*.52*Y*h,-.78,.78);if(i.steerAngle=ie(i.steerAngle,H,Math.min(1,d*15*f)),!c){i.vel.multiplyScalar(.88),i.rpm=ie(i.rpm,4800+e.throttle*7800,Math.min(1,d*10));continue}const J=Math.abs(A.lateral-A.sample.racingLineOffset)/(A.sample.halfWidth*.48),q=Math.exp(-J*J*1.3),pt=It(s.wetness*(1-q*.32*(1-s.rainIntensity*.6)),0,1);let ut=ie(m.grip,m.wetGrip,pt*.92),wt=.015;A.surface==="kerb"?(ut*=.9,wt=.025):A.surface==="gravel"?(ut*=.54,wt=.24,i.onGravel=i.speedAbs>8):A.surface==="grass"&&(ut*=.6,wt=.14);const Xt=(i.tireWear[0]+i.tireWear[1]+i.tireWear[2]+i.tireWear[3])*.25,ne=(i.tireTemp[0]+i.tireTemp[1]+i.tireTemp[2]+i.tireTemp[3])*.25,j=1-It(Math.abs(ne-m.optTemp)/75,0,.22);ut*=(.74+.26*Xt)*j;const ht=.5*1.225*i.speedAbs*i.speedAbs,Et=ht*_*(i.drsActive?.78:1),mt=N*(i.drsActive?.74:1)*(1-i.draftFactor*.18),Ut=ht*mt,zt=v*g+Et,Ot=zt*ut*1.48;i.ersDeploying=e.ersHold&&i.ersCharge>.02&&e.throttle>.2,i.ersDeploying&&(i.ersCharge=Math.max(0,i.ersCharge-d*.16)),e.brake>.15&&i.speedAbs>10&&(i.ersCharge=Math.min(1,i.ersCharge+d*.085*e.brake)),i.shiftTimer=Math.max(0,i.shiftTimer-d);const Jt=ms[Math.max(1,i.gear)]||34;l?(e.shiftUp&&i.gear<8&&(i.gear++,i.justShifted=!0,i.shiftTimer=.055),e.shiftDown&&i.gear>-1&&(i.gear--,i.justShifted=!0,i.shiftTimer=.05)):(i.speed>=-2&&i.gear<8&&k>Jt*.91&&i.shiftTimer<=0?(i.gear++,i.shiftTimer=.055,i.justShifted=!0):i.gear>1&&k<(ms[i.gear-1]||30)*.74&&i.shiftTimer<=0&&(i.gear--,i.shiftTimer=.045,i.justShifted=!0),e.brake>.2&&k<1.5&&e.throttle<.05?i.gear=-1:e.throttle>.1&&i.gear<=0&&k>-2&&(i.gear=1));const et=Math.max(10,ms[Math.max(1,i.gear)]-(i.gear>1?ms[i.gear-1]*.55:0)),lt=i.gear>0?It((Math.max(0,k)-(i.gear>1?ms[i.gear-1]*.45:0))/et,.24,1.02):.45;i.rpm=ie(i.rpm,4200+lt*10600,Math.min(1,d*18));const R=(76e4+(i.ersDeploying?16e4:0)+(i.drsActive?15e3:0))*(i.shiftTimer>0?.2:1);let St=0;if(i.gear===-1)St=-e.brake*12e3,k<-18&&(St=0);else{const kt=Math.min(18500,R/Math.max(11,Math.abs(k)+5));St+=e.throttle*kt;const Zt=e.brake*Math.min(zt*1.42,42e3);k>.2?St-=Zt:k<-.2&&(St+=Zt),e.brake>.85&&pt>.4&&k>25&&(i.lockingUp=!0),e.brake>.78&&i.speedAbs>32&&Et<4500&&(i.lockingUp=!0)}const ot=A.sample.tangent.y,Tt=-v*g*ot*.75;St+=Tt;const dt=Math.sign(k);St-=dt*(Ut+v*g*wt),St=It(St,-Ot*.96,Ot*.92);const Gt=Math.atan2(X,Math.abs(k)+2.8),_t=-Sg(Gt,8.8+(u-E)*1.4,1.45)*Ot*(.94+t.setup.diffLock/100*.08),C=i.speedAbs>1.5?It(k/12,-1,1)*(1+Math.min(.65,Et/16e3)):0,b=i.steerAngle*4.15*C*(.85+u*.26);i.yawRate=ie(i.yawRate,b,Math.min(1,d*(11+t.setup.suspension*.6)));const I=It(_t-X*v*2.2,-Ot*1.15,Ot*1.15),G=St/v,K=I/v;i.gForceLon=ie(i.gForceLon,G/g,Math.min(1,d*12)),i.gForceLat=ie(i.gForceLat,(K+i.yawRate*k)/g,Math.min(1,d*12));const Z=k+G*d,vt=(X+K*d)*Math.pow(.92,d*60);i.vel.x=Z*w+vt*P,i.vel.z=Z*M+vt*V,i.yaw+=i.yawRate*d,i.pos.x+=i.vel.x*d,i.pos.z+=i.vel.z*d;const nt=D===0?A:n.queryClosest(i.pos.x,i.pos.z,i.trackIdx,i.pos.y);i.trackIdx=nt.index;const Mt=nt.surface==="kerb"?Math.sin(i.pos.x*3.1+i.pos.z*3.1)*.025:0,Yt=nt.height+.025+Math.max(0,Mt);i.pos.y<Yt?i.pos.y=Yt:i.pos.y=ie(i.pos.y,Yt,Math.min(1,d*36)),i.trackNormal.lerp(nt.sample.normal,Math.min(1,d*18)).normalize();const Q=nt.sample.halfWidth+4.9;if(Math.abs(nt.lateral)>Q){const kt=Math.sign(nt.lateral),Zt=Math.abs(nt.lateral)-Q;i.pos.x-=nt.sample.right.x*kt*Zt,i.pos.z-=nt.sample.right.z*kt*Zt;const O=i.vel.x*nt.sample.right.x+i.vel.z*nt.sample.right.z;O*kt>0&&(i.vel.x-=nt.sample.right.x*O*1.32,i.vel.z-=nt.sample.right.z*O*1.32,i.vel.multiplyScalar(.84),i.sparking=!0)}const ct=.65+t.setup.suspension/10*.65,Ft=It(-i.gForceLon*.016/ct,-.045,.045),Ct=It(i.gForceLat*.018/ct,-.055,.055),Pt=-It(Et/24e3,0,.024)*(.45+x*.55);i.pitch=ie(i.pitch,Ft,Math.min(1,d*11)),i.roll=ie(i.roll,Ct,Math.min(1,d*11)),i.heave=ie(i.heave,Pt+(A.surface==="kerb"?Mt*.9:0),Math.min(1,d*16)),i.wheelSpin-=k/.36*d,i.speedAbs>58&&(x>.45||A.surface==="kerb")&&Math.random()<x*.32+(A.surface==="kerb"?.25:0)&&(i.sparking=!0),i.slipTotal=It(Math.abs(Gt)*2.2+(i.lockingUp?.7:0),0,1.5);const Wt=i.slipTotal*i.speedAbs*.012;for(let kt=0;kt<4;kt++){i.tireWear[kt]=Math.max(.18,i.tireWear[kt]-m.wearRate*(.45+Wt)*d);const Zt=It(42+s.trackTemp*.55+Wt*45+e.brake*28,32,138);i.tireTemp[kt]=ie(i.tireTemp[kt],Zt,d*.22)}i.brakeHeat=It(i.brakeHeat+(e.brake*(i.speedAbs/55)*2.6-.55)*d,0,1.2)}const S=-Math.sin(i.yaw)*A.sample.tangent.x+-Math.cos(i.yaw)*A.sample.tangent.z;i.wrongWay=i.speedAbs>6&&S<-.35,i.lastS=i.s,i.s=A.sample.s,i.sector=i.s<.333?0:i.s<.666?1:2,c&&!i.finished&&(i.currentLapMs=Math.max(0,a-i.lapStartMs),i.lastS>.88&&i.s<.12&&i.currentLapMs>15e3&&(i.lastLapMs=i.currentLapMs,(i.bestLapMs===0||i.lastLapMs<i.bestLapMs)&&(i.bestLapMs=i.lastLapMs),i.lapStartMs=a,i.lap>=o?(i.finished=!0,i.totalTimeMs=a):i.lap++))}function wg(i,t,e,n,s,r){const a=t.samples.length,o=(i.trackIdx+Math.max(8,Math.floor(i.speedAbs*.28)))%a,c=t.samples[o],l=(i.trackIdx+16)%a,h=(i.trackIdx+28)%a;let f=0;for(const w of r){if(w===i)continue;const M=w.pos.x-i.pos.x,P=w.pos.z-i.pos.z,V=Math.hypot(M,P);if(V>2&&V<24){const k=-Math.sin(i.yaw),X=-Math.cos(i.yaw);if(M*k+P*X>2){const H=Math.cos(i.yaw),J=-Math.sin(i.yaw),q=M*H+P*J;Math.abs(q)<3.6&&(f=q>=0?-4.2:4.2)}}}const p=It(c.racingLineOffset+s+f,-c.halfWidth*.72,c.halfWidth*.72),d=c.pos.x+c.right.x*p,m=c.pos.z+c.right.z*p,v=d-i.pos.x,g=m-i.pos.z;let E=Math.atan2(-v,-g)-i.yaw;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;const x=It(E*2.15,-1,1),_=Math.max(Math.abs(c.curvature),Math.abs(t.samples[l].curvature),Math.abs(t.samples[h].curvature)*.8),N=1-e.wetness*.24,A=It((98-_*6.8)*n*N,26,98*n*N);let S=0,D=0;return i.speedAbs>A+4?(D=It((i.speedAbs-A)/14,.15,.95),S=0):i.speedAbs>A?S=.25:S=It(.65+(A-i.speedAbs)/18,.5,1),{throttle:S,brake:D,steer:x,drsToggle:i.drsAvailable&&Math.abs(x)<.15&&S>.8,ersHold:i.drsAvailable&&i.ersCharge>.55&&S>.9}}const Hc=["VERSTAPPEN","LECLERC","NORRIS","HAMILTON","PIASTRI","ALONSO","RUSSELL","SAINZ"];class Eg{scene=new Rs;camera;camera2;track=null;sky;weather;planar;particles;audio;renderer;postfx;sunLight;hemiLight;racers=[];cameraMode="chase";gameMode="solo";totalLaps=3;raceClockMs=0;countdownTimer=0;countdownStage=0;racingActive=!1;finishReported=!1;keys=new Set;drsQueuedP1=!1;drsQueuedP2=!1;shiftUpQueued=!1;shiftDownQueued=!1;manualGears=!1;hudAccum=0;screenShake=0;camPosSmooth=new y(0,4,10);camLookSmooth=new y;camPosSmooth2=new y(0,4,10);camLookSmooth2=new y;mp;callbacks;boundKeyDown;boundKeyUp;constructor(t,e,n,s,r){this.renderer=t,this.postfx=e,this.audio=n,this.mp=s,this.callbacks=r,this.camera=new Ne(64,window.innerWidth/window.innerHeight,.25,3200),this.camera2=new Ne(64,window.innerWidth/(window.innerHeight*.5),.25,3200),this.sky=new pg(t),this.scene.add(this.sky.mesh),this.weather=new mg("dynamic","golden"),this.planar=new Nl(512,512),this.particles=new gg,this.scene.add(this.particles.group),this.hemiLight=new Al(8958696,2896424,.65),this.scene.add(this.hemiLight),this.sunLight=new ju(16774365,2.8),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=1,this.sunLight.shadow.camera.far=260;const a=58;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.scene.fog=new Tr("#9ab2cc",55e-5),this.boundKeyDown=o=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(o.code)&&o.preventDefault(),this.keys.add(o.code),o.code==="KeyF"&&(this.drsQueuedP1=!0),o.code==="KeyL"&&(this.drsQueuedP2=!0),o.code==="KeyE"&&(this.shiftUpQueued=!0),o.code==="KeyQ"&&(this.shiftDownQueued=!0),o.code==="KeyC"&&this.cycleCamera(),o.code==="KeyR"&&this.resetPlayerToTrack(),o.code==="KeyG"&&(this.manualGears=!this.manualGears)},this.boundKeyUp=o=>{this.keys.delete(o.code)},window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp)}cycleCamera(){const t=["chase","tcam","cockpit","orbit"],e=t[(t.indexOf(this.cameraMode)+1)%t.length];return this.cameraMode=e,e}setCameraMode(t){this.cameraMode=t}getCameraMode(){return this.cameraMode}resetPlayerToTrack(){const t=this.racers.find(n=>n.kind==="player1");if(!t||!this.track)return;const e=this.track.samples[t.phys.trackIdx];t.phys.pos.copy(e.pos),t.phys.vel.set(0,0,0),t.phys.yaw=Math.atan2(-e.tangent.x,-e.tangent.z),t.phys.yawRate=0}startSession(t){this.clearRacers(),this.track&&(this.scene.remove(this.track.group),this.track.dispose()),this.track=_g(t.trackId),this.scene.add(this.track.group),this.gameMode=t.gameMode,this.totalLaps=t.laps,this.weather.setConfig(t.weatherMode,t.timeOfDay,!0),this.raceClockMs=0,this.countdownTimer=0,this.countdownStage=0,this.racingActive=!1,this.finishReported=!1,this.track.setStartLights(0,!1);const e=[];if(e.push({id:this.mp.myId,kind:"player1",config:{...t.playerCar,id:this.mp.myId},skill:1,lane:0}),t.gameMode==="splitscreen"){const a=bs[2];e.push({id:"player2",kind:"player2",config:{...t.playerCar,id:"player2",driverName:"DRIVER 02",number:t.playerCar.number===4?14:4,liveryPreset:a.id,teamName:a.team,primaryColor:a.primary,secondaryColor:a.secondary,accentColor:a.accent,rimColor:a.rim,caliperColor:a.caliper,helmetColor:a.helmet,visorColor:a.visor},skill:1,lane:0})}if(t.gameMode==="multiplayer"&&t.room)for(const a of t.room.players)a.id!==this.mp.myId&&e.push({id:a.id,kind:"remote",config:{...a.car,id:a.id,driverName:a.name},skill:1,lane:0});const n=t.gameMode==="multiplayer"?t.room?.aiCount??t.aiCount:t.aiCount;for(let a=0;a<n;a++){const o=bs[(a+1)%bs.length];e.push({id:`ai_${a}`,kind:"ai",config:{...t.playerCar,id:`ai_${a}`,driverName:Hc[a%Hc.length],number:[1,16,4,44,81,14,63,55][a%8],teamName:o.team,liveryPreset:o.id,primaryColor:o.primary,secondaryColor:o.secondary,accentColor:o.accent,rimColor:o.rim,caliperColor:o.caliper,helmetColor:o.helmet,visorColor:o.visor,tireCompound:t.weatherMode==="heavy_storm"?"wet":t.weatherMode==="light_rain"?"inter":a%2===0?"soft":"medium"},skill:.85+a%4*.048,lane:(a%3-1)*1.4})}const s=this.track.samples.length;e.forEach((a,o)=>{const c=(s-4-o*2)%s,l=this.track.samples[c],h=o%2===0?-2.9:2.9,f=l.pos.clone().addScaledVector(l.right,h);f.y+=.03;const p=Math.atan2(-l.tangent.x,-l.tangent.z),d=Ul(a.config,!0);d.root.position.copy(f),d.root.rotation.y=p,this.scene.add(d.root);const m=Mg(f,p,c,l.s);m.trackNormal.copy(l.normal),this.racers.push({id:a.id,config:a.config,car:d,phys:m,kind:a.kind,aiSkill:a.skill,aiLane:a.lane})});const r=this.racers[0];this.camPosSmooth.copy(r.phys.pos).add(new y(0,4.2,8.8)),this.camLookSmooth.copy(r.phys.pos),this.camPosSmooth2.copy(this.camPosSmooth),this.camLookSmooth2.copy(this.camLookSmooth),this.audio.unlock(),this.callbacks.onCountdown?.(5,"FORMATION")}applyRemoteState(t){const e=this.racers.find(n=>n.kind==="remote"&&n.id===t.id);e&&(e.targetRemote=t)}applySyncedWeather(t){Object.assign(this.weather.state,t)}clearRacers(){for(const t of this.racers)this.scene.remove(t.car.root),t.car.dispose();this.racers=[]}readPlayer1Input(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,n=this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0,s=this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0,r=this.drsQueuedP1;this.drsQueuedP1=!1;const a=this.shiftUpQueued,o=this.shiftDownQueued;return this.shiftUpQueued=!1,this.shiftDownQueued=!1,{throttle:t,brake:e,steer:n-s,drsToggle:r,ersHold:this.keys.has("ShiftLeft")||this.keys.has("Space"),shiftUp:a,shiftDown:o}}readPlayer2Input(){const t=this.keys.has("ArrowUp")?1:0,e=this.keys.has("ArrowDown")?1:0,n=this.keys.has("ArrowLeft")?1:0,s=this.keys.has("ArrowRight")?1:0,r=this.drsQueuedP2;return this.drsQueuedP2=!1,{throttle:t,brake:e,steer:n-s,drsToggle:r,ersHold:this.keys.has("ShiftRight")||this.keys.has("KeyM")}}readPlayer1SplitInput(){const t=this.keys.has("KeyW")?1:0,e=this.keys.has("KeyS")?1:0,n=this.keys.has("KeyA")?1:0,s=this.keys.has("KeyD")?1:0,r=this.drsQueuedP1;return this.drsQueuedP1=!1,{throttle:t,brake:e,steer:n-s,drsToggle:r,ersHold:this.keys.has("ShiftLeft")||this.keys.has("Space")}}handleCollisions(){for(let t=0;t<this.racers.length;t++)for(let e=t+1;e<this.racers.length;e++){const n=this.racers[t].phys,s=this.racers[e].phys,r=s.pos.x-n.pos.x,a=s.pos.z-n.pos.z,o=Math.hypot(r,a),c=2.65;if(o>.01&&o<c){const l=r/o,h=a/o,f=(c-o)*.52;n.pos.x-=l*f,n.pos.z-=h*f,s.pos.x+=l*f,s.pos.z+=h*f;const p=s.vel.x-n.vel.x,d=s.vel.z-n.vel.z,m=p*l+d*h;if(m<0){const v=-m*.65;n.vel.x-=l*v,n.vel.z-=h*v,s.vel.x+=l*v,s.vel.z+=h*v,n.sparking=!0,s.sparking=!0,(this.racers[t].kind==="player1"||this.racers[e].kind==="player1")&&(this.screenShake=Math.min(.45,this.screenShake+.25))}}}}computeSlipstream(){for(const t of this.racers){let e=0;const n=-Math.sin(t.phys.yaw),s=-Math.cos(t.phys.yaw);for(const r of this.racers){if(r===t)continue;const a=r.phys.pos.x-t.phys.pos.x,o=r.phys.pos.z-t.phys.pos.z,c=a*n+o*s;if(c>5&&c<42){const l=Math.cos(t.phys.yaw),h=-Math.sin(t.phys.yaw),f=Math.abs(a*l+o*h);f<3.4&&(e=Math.max(e,(1-c/42)*(1-f/3.4)))}}t.phys.draftFactor=e}}updateCamera(t,e,n,s,r,a,o){t.aspect=o;const c=e.phys,l=new y(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),h=new y(Math.cos(c.yaw),0,-Math.sin(c.yaw)),f=It(c.speedAbs/96,0,1.1),p=this.cameraMode==="cockpit"?70+f*10:60+f*18;t.fov=ie(t.fov,p,Math.min(1,r*6)),t.updateProjectionMatrix();let d=new y,m=new y;if(this.cameraMode==="chase")d.copy(c.pos).addScaledVector(l,-7.2-f*.9).add(new y(0,2.75+f*.25,0)),m.copy(c.pos).addScaledVector(l,9.5).add(new y(0,1.1,0)),n.lerp(d,Math.min(1,r*8.8)),s.lerp(m,Math.min(1,r*12));else if(this.cameraMode==="tcam")d.copy(c.pos).addScaledVector(l,-.35).add(new y(0,1.28,0)).addScaledVector(h,.04),m.copy(c.pos).addScaledVector(l,24).add(new y(0,.85,0)),n.copy(d),s.copy(m);else if(this.cameraMode==="cockpit")d.copy(c.pos).addScaledVector(l,-.1).add(new y(0,.84,0)),m.copy(c.pos).addScaledVector(l,26).add(new y(0,.68,0)),n.copy(d),s.copy(m);else{const v=a*.45+c.yaw;d.copy(c.pos).add(new y(Math.sin(v)*9.5,4.2,Math.cos(v)*9.5)),m.copy(c.pos).add(new y(0,.8,0)),n.lerp(d,Math.min(1,r*5)),s.lerp(m,Math.min(1,r*7))}if(t.position.copy(n),this.track){const v=this.track.queryClosest(t.position.x,t.position.z,c.trackIdx,t.position.y),g=this.cameraMode==="chase"?v.height+1.55:v.height+.65;t.position.y<g&&(t.position.y=g)}this.screenShake>.005&&e.kind==="player1"&&(t.position.x+=(Math.random()-.5)*this.screenShake,t.position.y+=(Math.random()-.5)*this.screenShake*.7),t.lookAt(s)}getStandings(){const t=[...this.racers].sort((n,s)=>n.phys.finished&&s.phys.finished?n.phys.totalTimeMs-s.phys.totalTimeMs:n.phys.finished?-1:s.phys.finished?1:s.phys.lap+s.phys.s-(n.phys.lap+n.phys.s)),e=t[0]?t[0].phys.lap+t[0].phys.s:1;return t.map((n,s)=>{const r=n.phys.lap+n.phys.s,o=(e-r)*(this.track?.totalLength??5800)/Math.max(25,n.phys.speedAbs||65);return{id:n.id,name:n.config.driverName,number:n.config.number,color:n.config.primaryColor,position:s+1,lap:n.phys.lap,progress:r,bestLapMs:n.phys.bestLapMs,totalTimeMs:n.phys.totalTimeMs,finished:n.phys.finished,isPlayer:n.kind==="player1"||n.kind==="player2",isRemote:n.kind==="remote",isAI:n.kind==="ai",gapText:s===0?"LEADER":n.phys.finished?"FINISHED":`+${Math.max(.01,o).toFixed(2)}s`}})}makeTelemetry(t,e,n){const s=t.phys,r=n.find(a=>a.id===t.id);return{speedKmh:Math.round(s.speedAbs*3.6),rpm:Math.round(s.rpm),maxRpm:s.maxRpm,gear:s.gear,throttle:e.throttle,brake:e.brake,steer:s.steerAngle,drsAvailable:s.drsAvailable,drsActive:s.drsActive,ersCharge:s.ersCharge,ersDeploying:s.ersDeploying,tireTemp:[...s.tireTemp],tireWear:[...s.tireWear],tireCompound:t.config.tireCompound,lap:s.lap,totalLaps:this.totalLaps,position:r?.position??1,totalCars:this.racers.length,currentLapMs:s.currentLapMs,bestLapMs:s.bestLapMs,lastLapMs:s.lastLapMs,sector:s.sector,gapMs:0,wrongWay:s.wrongWay,surface:s.surface.toUpperCase(),gForceLat:s.gForceLat,gForceLon:s.gForceLon}}updateAndRender(t,e,n){if(!this.track)return;if(this.weather.update(t),this.weather.justStruckLightning&&this.audio.playThunder(),this.gameMode==="multiplayer"&&this.mp.isHost&&this.mp.sendWeatherSync(this.weather.state),this.racingActive)this.raceClockMs+=t*1e3,this.raceClockMs>2800&&this.raceClockMs<3200&&this.track.setStartLights(0,!1);else{this.countdownTimer+=t;const m=Math.min(5,Math.floor(this.countdownTimer/.85));if(m>this.countdownStage&&m<=5&&(this.countdownStage=m,this.track.setStartLights(m,!1),this.audio.playCountdownBeep(!1),this.callbacks.onCountdown?.(5-m+1,"LIGHTS ON")),this.countdownTimer>=5.1){this.racingActive=!0,this.track.setStartLights(5,!0),this.audio.playCountdownBeep(!0),this.callbacks.onCountdown?.(0,"LIGHTS OUT!");for(const v of this.racers)v.phys.lapStartMs=0}}const s=this.racers.map(m=>m.phys);let r={throttle:0,brake:0,steer:0,drsToggle:!1,ersHold:!1},a={throttle:0,brake:0,steer:0,drsToggle:!1,ersHold:!1};this.computeSlipstream();for(const m of this.racers){if(m.kind==="remote"){if(m.targetRemote){const A=m.targetRemote;m.phys.pos.lerp(new y(A.x,A.y,A.z),Math.min(1,t*14)),m.phys.yaw=ie(m.phys.yaw,A.yaw,Math.min(1,t*14)),m.phys.pitch=A.pitch,m.phys.roll=A.roll,m.phys.steerAngle=A.steer,m.phys.speedAbs=A.speed,m.phys.wheelSpin-=A.speed/.36*t,m.phys.drsActive=A.drs,m.phys.lap=A.lap,m.phys.s=A.s,m.phys.bestLapMs=A.bestLapMs,m.phys.finished=A.finished,m.phys.totalTimeMs=A.finishTimeMs,m.phys.sparking=A.sparks}m.car.root.position.copy(m.phys.pos),m.car.root.rotation.y=m.phys.yaw,m.car.updateVisuals({steer:m.phys.steerAngle,wheelSpin:m.phys.wheelSpin,pitch:m.phys.pitch,roll:m.phys.roll,heave:0,brakeHeat:m.targetRemote?.braking?.9:.05,braking:!!m.targetRemote?.braking,drsOpen:m.phys.drsActive,rpmRatio:(m.targetRemote?.rpm??7e3)/15e3,rainMode:this.weather.state.rainIntensity>.15,elapsed:e});continue}let v;m.kind==="player1"?(v=this.gameMode==="splitscreen"?this.readPlayer1SplitInput():this.readPlayer1Input(),r=v):m.kind==="player2"?(v=this.readPlayer2Input(),a=v):v=wg(m.phys,this.track,this.weather.state,m.aiSkill,m.aiLane,s);const g=m.kind==="player1"||m.kind==="player2";if(bg(m.phys,m.config,v,this.track,this.weather.state,t,this.raceClockMs,this.totalLaps,this.racingActive,m.kind==="player1"&&(this.manualGears||n.manualGears),g?n.steeringSensitivity??1:1,g?n.steeringResponse??1:1),m.kind==="player1"&&m.phys.justShifted){this.audio.playShiftPop();const A=new y(Math.sin(m.phys.yaw),.1,Math.cos(m.phys.yaw)),S=m.phys.pos.clone().addScaledVector(A,2.2);S.y+=.4,n.particles&&this.particles.emitBackfire(S,A)}if(this.track){const A=this.track.queryClosest(m.phys.pos.x,m.phys.pos.z,m.phys.trackIdx,m.phys.pos.y);m.phys.pos.y<A.height+.025&&(m.phys.pos.y=A.height+.025),m.phys.trackNormal.copy(A.sample.normal)}m.car.root.position.copy(m.phys.pos);const u=m.phys.trackNormal.clone().normalize(),E=new y(-Math.sin(m.phys.yaw),0,-Math.cos(m.phys.yaw)),x=new y().crossVectors(E,u).normalize(),_=new y().crossVectors(u,x).normalize(),N=new ae().makeBasis(x,u,_.clone().negate());if(m.car.root.quaternion.setFromRotationMatrix(N),m.car.updateVisuals({steer:m.phys.steerAngle,wheelSpin:m.phys.wheelSpin,pitch:m.phys.pitch,roll:m.phys.roll,heave:m.phys.heave,brakeHeat:m.phys.brakeHeat,braking:v.brake>.15,drsOpen:m.phys.drsActive,rpmRatio:m.phys.rpm/m.phys.maxRpm,rainMode:this.weather.state.rainIntensity>.15||this.weather.state.floodlights>.35,elapsed:e,rainIntensity:this.weather.state.rainIntensity,wetness:this.weather.state.wetness,speed:m.phys.speedAbs}),n.particles){const A=new y(Math.sin(m.phys.yaw),0,Math.cos(m.phys.yaw));if(m.phys.sparking){const S=m.phys.pos.clone().addScaledVector(A,.9);this.particles.emitSparks(S,m.phys.vel,m.kind==="player1"?5:2)}if((m.phys.lockingUp||m.phys.slipTotal>.72)&&m.phys.speedAbs>18){const S=m.phys.pos.clone().addScaledVector(A,1.3);this.particles.emitSmoke(S,m.phys.slipTotal)}if(m.phys.onGravel&&this.particles.emitGravel(m.phys.pos,m.phys.vel),this.weather.state.wetness>.18&&m.phys.speedAbs>20){const S=m.phys.pos.clone().addScaledVector(A,2);this.particles.emitSpray(S,m.phys.vel,this.weather.state.wetness)}}m.kind==="player1"&&this.gameMode==="multiplayer"&&this.mp.sendCarState({id:this.mp.myId,x:m.phys.pos.x,y:m.phys.pos.y,z:m.phys.pos.z,yaw:m.phys.yaw,pitch:m.phys.pitch,roll:m.phys.roll,vx:m.phys.vel.x,vy:m.phys.vel.y,vz:m.phys.vel.z,steer:m.phys.steerAngle,speed:m.phys.speedAbs,rpm:m.phys.rpm,gear:m.phys.gear,braking:v.brake>.15,drs:m.phys.drsActive,lap:m.phys.lap,s:m.phys.s,finished:m.phys.finished,finishTimeMs:m.phys.totalTimeMs,bestLapMs:m.phys.bestLapMs,sparks:m.phys.sparking,t:Date.now()})}this.handleCollisions(),this.screenShake=Math.max(0,this.screenShake-t*1.4);const o=this.racers[0];this.sky.update(this.weather.state,e,this.scene,this.camera.position),this.scene.fog.color.copy(this.sky.fogColor),this.scene.fog.density=this.weather.state.fogDensity;const c=this.weather.state.sunElevation,l=tn.smoothstep(c,-.14,.28);this.sunLight.castShadow=n.shadows,this.sunLight.color.copy(this.sky.sunColor),this.sunLight.intensity=(.35+l*2.8)*(1-this.weather.state.rainIntensity*.42)+this.weather.state.lightningFlash*3.8,this.sunLight.target.position.copy(o.phys.pos),this.sunLight.position.copy(o.phys.pos).addScaledVector(this.sky.sunDirection,95),this.sunLight.target.updateMatrixWorld(),this.hemiLight.color.copy(this.sky.skyColor),this.hemiLight.groundColor.copy(this.sky.groundColor),this.hemiLight.intensity=.35+l*.55+this.weather.state.floodlights*.4;const h=this.renderer.domElement.clientWidth||window.innerWidth,f=this.renderer.domElement.clientHeight||window.innerHeight,p=this.racers.find(m=>m.kind==="player2");this.audio.update(o.phys.rpm,o.phys.maxRpm,r.throttle,o.phys.speedAbs*3.6,o.phys.slipTotal,this.weather.state.rainIntensity,o.phys.ersDeploying);const d=It((o.phys.speedAbs-22)/72,0,1);if(this.gameMode==="splitscreen"&&p){this.updateCamera(this.camera,o,this.camPosSmooth,this.camLookSmooth,t,e,h/(f*.5)),this.particles.update(t,n.particles,this.camera.position,this.weather.state.rainIntensity,this.weather.state.windSpeed,this.weather.state.windAngle),this.track.updateVisuals(this.weather.state,this.sky.sunDirection,this.sky.sunColor,this.sky.skyColor,this.sky.groundColor,this.sky.fogColor,e,{planarRefl:n.planarReflection&&this.weather.state.wetness>.08,ao:n.ssao,sss:n.sss,volumetric:n.volumetricLight,reflMap:this.planar.texture,reflMatrix:this.planar.textureMatrix}),n.planarReflection&&this.weather.state.wetness>.08&&this.planar.render(this.renderer,this.scene,this.camera,o.phys.pos.y,[this.track.trackMesh,this.particles.group]),this.postfx.render(this.scene,this.camera,n,this.sky.sunDirection,this.sky.sunColor,this.weather.state,d,o.phys.yawRate,e,{x:0,y:Math.floor(f/2),w:h,h:Math.floor(f/2)}),this.updateCamera(this.camera2,p,this.camPosSmooth2,this.camLookSmooth2,t,e,h/(f*.5));const m=It((p.phys.speedAbs-22)/72,0,1);this.postfx.render(this.scene,this.camera2,n,this.sky.sunDirection,this.sky.sunColor,this.weather.state,m,p.phys.yawRate,e,{x:0,y:0,w:h,h:Math.floor(f/2)})}else{this.updateCamera(this.camera,o,this.camPosSmooth,this.camLookSmooth,t,e,h/Math.max(1,f)),this.particles.update(t,n.particles,this.camera.position,this.weather.state.rainIntensity,this.weather.state.windSpeed,this.weather.state.windAngle);const m=n.planarReflection&&this.weather.state.wetness>.08;m&&this.planar.render(this.renderer,this.scene,this.camera,o.phys.pos.y,[this.track.trackMesh,this.particles.group]),this.track.updateVisuals(this.weather.state,this.sky.sunDirection,this.sky.sunColor,this.sky.skyColor,this.sky.groundColor,this.sky.fogColor,e,{planarRefl:m,ao:n.ssao,sss:n.sss,volumetric:n.volumetricLight,reflMap:this.planar.texture,reflMatrix:this.planar.textureMatrix}),this.postfx.render(this.scene,this.camera,n,this.sky.sunDirection,this.sky.sunColor,this.weather.state,d,o.phys.yawRate,e)}if(this.hudAccum+=t,this.hudAccum>=.05){this.hudAccum=0;const m=this.getStandings(),v=this.makeTelemetry(o,r,m),g=p?this.makeTelemetry(p,a,m):null;this.callbacks.onHUD?.(v,g,m,this.weather.state,{points:this.track.minimapPoints,cars:this.racers.map(u=>({x:u.phys.pos.x,z:u.phys.pos.z,color:u.kind==="player1"?"#ffffff":u.config.primaryColor,isPlayer:u.kind==="player1"}))}),o.phys.finished&&!this.finishReported&&(this.finishReported=!0,this.callbacks.onFinish?.(m))}}dispose(){window.removeEventListener("keydown",this.boundKeyDown),window.removeEventListener("keyup",this.boundKeyUp),this.clearRacers(),this.track?.dispose(),this.sky.dispose(),this.planar.dispose(),this.particles.dispose()}}class Tg{myId="local_"+Math.random().toString(36).slice(2,9);room=null;transport="offline";remoteStates=new Map;ws=null;bc=null;events;lastSend=0;constructor(t){this.events=t,this.tryConnectWS()}get isHost(){return this.room?!!this.room.players.find(e=>e.id===this.myId)?.isHost:!0}tryConnectWS(){const e=`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws`;try{const n=new WebSocket(e),s=setTimeout(()=>{n.readyState!==WebSocket.OPEN&&(n.close(),this.fallbackToBroadcast())},1500);n.onopen=()=>{clearTimeout(s),this.ws=n,this.transport="ws",this.events.onStatus?.(!0,"ws","Online WS server connected")},n.onmessage=r=>{try{const a=JSON.parse(String(r.data));this.handleMessage(a)}catch{}},n.onerror=()=>{clearTimeout(s),this.transport!=="ws"&&this.fallbackToBroadcast()},n.onclose=()=>{this.transport==="ws"&&(this.transport="offline",this.ws=null,this.events.onStatus?.(!1,"offline","Disconnected"))}}catch{this.fallbackToBroadcast()}}fallbackToBroadcast(){if(!this.bc){if(typeof BroadcastChannel>"u"){this.transport="offline",this.events.onStatus?.(!1,"offline","Multiplayer unavailable");return}this.bc=new BroadcastChannel("apex_gp_multiplayer_v1"),this.transport="local",this.events.onStatus?.(!0,"local","Multi-Tab Sync Ready (open a 2nd tab to join!)"),this.bc.onmessage=t=>{const e=t.data;!e||e._sender===this.myId||this.handleLocalMessage(e)}}}handleMessage(t){switch(t.type){case"welcome":this.myId=t.id;break;case"room_state":this.room=t.room,this.events.onRoomState?.(t.room);break;case"race_start":this.room=t.room,this.remoteStates.clear(),this.events.onRaceStart?.(t.room,t.seed);break;case"car_state":t.state&&t.state.id!==this.myId&&(this.remoteStates.set(t.state.id,t.state),this.events.onRemoteCarState?.(t.state));break;case"weather_sync":t.weather&&this.events.onWeatherSync?.(t.weather);break;case"error":this.events.onError?.(t.message||"Multiplayer error");break}}handleLocalMessage(t){if(t.type==="local_join_req"&&this.room&&this.isHost&&this.room.code===t.code)this.room.players.some(e=>e.id===t.player.id)||this.room.players.push(t.player),this.events.onRoomState?.(this.room),this.bc?.postMessage({type:"room_state",room:this.room,_sender:this.myId});else if(t.type==="local_update_player"&&this.room&&this.isHost&&this.room.code===t.code){const e=this.room.players.find(n=>n.id===t.player.id);e&&Object.assign(e,t.player),this.events.onRoomState?.(this.room),this.bc?.postMessage({type:"room_state",room:this.room,_sender:this.myId})}else t.type==="room_state"&&this.room&&t.room?.code===this.room.code?(this.room=t.room,this.events.onRoomState?.(t.room)):t.type==="room_state"&&!this.room&&t.room?t.room.players.some(e=>e.id===this.myId)&&(this.room=t.room,this.events.onRoomState?.(t.room)):t.type==="race_start"&&this.room&&t.room?.code===this.room.code?(this.room=t.room,this.remoteStates.clear(),this.events.onRaceStart?.(t.room,t.seed)):t.type==="car_state"&&t.state&&this.room?.code===t.code?(this.remoteStates.set(t.state.id,t.state),this.events.onRemoteCarState?.(t.state)):t.type==="weather_sync"&&t.weather&&this.room?.code===t.code&&this.events.onWeatherSync?.(t.weather)}sendWS(t){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(t))}createRoom(t,e,n,s,r,a){if(this.transport==="ws"){this.sendWS({type:"create_room",name:t.driverName,car:t,trackId:e,weatherMode:n,timeOfDay:s,laps:r,aiCount:a});return}const o="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let c="";for(let l=0;l<4;l++)c+=o[Math.floor(Math.random()*o.length)];this.room={code:c,trackId:e,weatherMode:n,timeOfDay:s,laps:r,aiCount:a,phase:"lobby",players:[{id:this.myId,name:t.driverName,ready:!0,isHost:!0,car:t}]},this.events.onRoomState?.(this.room),this.bc?.postMessage({type:"room_state",room:this.room,_sender:this.myId})}joinRoom(t,e){const n=t.trim().toUpperCase();if(!n){this.events.onError?.("Enter a 4-letter room code.");return}if(this.transport==="ws"){this.sendWS({type:"join_room",code:n,name:e.driverName,car:e});return}this.bc?.postMessage({type:"local_join_req",code:n,player:{id:this.myId,name:e.driverName,ready:!1,isHost:!1,car:e},_sender:this.myId})}updatePlayer(t,e){if(this.transport==="ws"){this.sendWS({type:"update_player",name:t.driverName,car:t,ready:e});return}if(!this.room)return;const n=this.room.players.find(s=>s.id===this.myId);n&&(n.car=t,n.name=t.driverName,n.ready=e),this.events.onRoomState?.(this.room),this.isHost?this.bc?.postMessage({type:"room_state",room:this.room,_sender:this.myId}):this.bc?.postMessage({type:"local_update_player",code:this.room.code,player:n,_sender:this.myId})}updateSettings(t){if(this.transport==="ws"){this.sendWS({type:"update_settings",...t});return}!this.room||!this.isHost||(Object.assign(this.room,t),this.events.onRoomState?.(this.room),this.bc?.postMessage({type:"room_state",room:this.room,_sender:this.myId}))}startRace(){if(this.transport==="ws"){this.sendWS({type:"start_race"});return}if(!this.room||!this.isHost)return;this.room.phase="racing";const t=Math.floor(Math.random()*1e9);this.remoteStates.clear(),this.events.onRaceStart?.(this.room,t),this.bc?.postMessage({type:"race_start",room:this.room,seed:t,_sender:this.myId})}leaveRoom(){this.transport==="ws"&&this.sendWS({type:"leave_room"}),this.room=null,this.remoteStates.clear(),this.events.onRoomState?.(null)}sendCarState(t){if(!this.room)return;const e=performance.now();e-this.lastSend<38||(this.lastSend=e,this.transport==="ws"?this.sendWS({type:"car_state",state:t}):this.bc&&this.bc.postMessage({type:"car_state",code:this.room.code,state:{...t,id:this.myId},_sender:this.myId}))}sendWeatherSync(t){!this.room||!this.isHost||(this.transport==="ws"?this.sendWS({type:"weather_sync",weather:t}):this.bc&&this.bc.postMessage({type:"weather_sync",code:this.room.code,weather:t,_sender:this.myId}))}dispose(){this.ws?.close(),this.bc?.close()}}function xa(i){if(!i||i<=0)return"--:--.---";const t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}class Ag{root;actions;screen="menu";trackId="spa";weatherMode="dynamic";timeOfDay="golden";laps=3;aiCount=5;car;graphics;room=null;mpConnected=!1;mpModeLabel="CONNECTING...";mpError="";isReady=!1;myId="";garageTab="livery";settingsOpen=!1;settingsTab="race";lastCountdown={value:-1,label:""};lastStandings=[];constructor(t,e,n,s){this.root=t,this.car=e,this.graphics=n,this.actions=s,window.addEventListener("keydown",r=>{r.code==="Escape"&&this.settingsOpen&&(this.settingsOpen=!1,this.render())}),this.render()}setScreen(t){this.screen=t,this.settingsOpen=!1,t!=="racing"&&(this.lastCountdown={value:-1,label:""}),this.render()}setRoom(t){this.room=t,this.screen==="lobby"&&this.render()}setMpStatus(t,e,n){this.mpConnected=t,this.mpModeLabel=e==="ws"?"ONLINE WS SERVER":e==="local"?"MULTI-TAB SYNC READY":n||"OFFLINE",this.screen==="lobby"&&this.render()}setMpError(t){this.mpError=t,this.screen==="lobby"&&this.render(),setTimeout(()=>{this.mpError===t&&(this.mpError="",this.screen==="lobby"&&this.render())},3500)}showResults(t){this.lastStandings=t,this.screen="results",this.render()}setCountdown(t,e){this.lastCountdown={value:t,label:e};const n=this.root.querySelector("#cd-wrap");if(n){if(t===0)n.innerHTML=`<div class="countdown-lights">${Array(5).fill('<div class="cd-light green"></div>').join("")}</div><div class="cd-label" style="color:#22c55e">${e}</div>`,setTimeout(()=>{const s=this.root.querySelector("#cd-wrap");s&&(s.innerHTML="")},1100);else if(t>0&&t<=5){const s=6-t;n.innerHTML=`<div class="countdown-lights">${Array.from({length:5},(r,a)=>`<div class="cd-light ${a<s?"red":""}"></div>`).join("")}</div><div class="cd-label">READY</div>`}}}updateHUD(t,e,n,s,r){if(this.screen!=="racing")return;const a=this.root.querySelector("#tower-rows");a&&(a.innerHTML=n.slice(0,8).map(S=>`<div class="tower-row ${S.isPlayer?"me":""}">
            <span>${S.position}</span>
            <span class="tower-color" style="background:${S.color}"></span>
            <span>${S.name.slice(0,10)}</span>
            <span style="color:#8b95a7">${S.gapText}</span>
          </div>`).join(""));const o=this.root.querySelector("#hud-lap");o&&(o.textContent=`LAP ${t.lap}/${t.totalLaps}`);const c=this.root.querySelector("#hud-time");c&&(c.textContent=xa(t.currentLapMs));const l=this.root.querySelector("#hud-best");l&&(l.textContent=`BEST ${xa(t.bestLapMs)}`);const h=this.root.querySelector("#hud-wx");h&&(h.textContent=`${s.phaseLabel} • ${Math.round(s.wetness*100)}% WET • ${Math.round(s.trackTemp)}°C`);const f=this.root.querySelector("#tele-gear");f&&(f.textContent=t.gear===-1?"R":t.gear===0?"N":String(t.gear));const p=this.root.querySelector("#tele-speed");p&&(p.textContent=String(t.speedKmh));const d=this.root.querySelector("#bar-thr");d&&(d.style.width=`${Math.round(t.throttle*100)}%`);const m=this.root.querySelector("#bar-brk");m&&(m.style.width=`${Math.round(t.brake*100)}%`);const v=this.root.querySelector("#rpm-leds");if(v){const S=t.rpm/t.maxRpm;v.innerHTML=Array.from({length:12},(D,w)=>{const M=.48+w/12*.48;return`<div class="rpm-led ${S>=M?w<4?"g":w<8?"r":"b":""}"></div>`}).join("")}const g=this.root.querySelector("#flag-drs");g&&(g.className=`flag-pill ${t.drsActive?"drs-on":t.drsAvailable?"drs-avail":""}`,g.textContent=t.drsActive?"DRS OPEN":t.drsAvailable?"DRS [F]":"DRS");const u=this.root.querySelector("#flag-ers");u&&(u.className=`flag-pill ${t.ersDeploying?"ers-on":""}`,u.textContent=`ERS ${Math.round(t.ersCharge*100)}%`);const E=this.root.querySelector("#flag-surf");E&&(E.textContent=t.surface);const x=this.root.querySelector("#tire-grid");if(x){const S=["FL","FR","RL","RR"];x.innerHTML=S.map((D,w)=>{const M=Math.round(t.tireTemp[w]),P=Math.round(t.tireWear[w]*100);return`<div class="tire-cell" style="border-bottom:2px solid ${M>108?"#ef4444":M>75?"#22c55e":"#38bdf8"}"><div>${D} ${M}°</div><div style="color:#8b95a7">${P}%</div></div>`}).join("")}const _=this.root.querySelector("#wrong-way");_&&_.classList.toggle("hidden",!t.wrongWay);const N=this.root.querySelector("#p2-hud");N&&(e?(N.classList.remove("hidden"),N.innerHTML=`P2 • <strong>${e.speedKmh}</strong> KM/H • G${e.gear===-1?"R":e.gear} • POS P${e.position}`):N.classList.add("hidden"));const A=this.root.querySelector("#minimap-svg");if(A&&r.points.length>0){let S=1/0,D=-1/0,w=1/0,M=-1/0;for(const H of r.points)S=Math.min(S,H.x),D=Math.max(D,H.x),w=Math.min(w,H.z),M=Math.max(M,H.z);const P=28,V=D-S+P*2,k=M-w+P*2,X=r.points.map((H,J)=>`${J===0?"M":"L"}${H.x.toFixed(0)},${H.z.toFixed(0)}`).join(" ")+" Z",Y=r.cars.map(H=>`<circle cx="${H.x.toFixed(0)}" cy="${H.z.toFixed(0)}" r="${H.isPlayer?22:14}" fill="${H.color}" stroke="#000" stroke-width="4" />`).join("");A.setAttribute("viewBox",`${S-P} ${w-P} ${V} ${k}`),A.innerHTML=`<path d="${X}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="18" stroke-linejoin="round" />${Y}`}}renderSettingsModal(){if(!this.settingsOpen)return"";const t=this.graphics,e=[["planarReflection","Planar Reflections"],["ssao","Ambient Occlusion"],["volumetricLight","Volumetric Light"],["motionBlur","Motion Blur"],["sss","Subsurface Scattering"],["bloom","HDR Bloom"],["colorGrade","ACES Color Grade"],["particles","Particles & Spray"],["shadows","Soft PCF Shadows"]],n=`
      ${this.screen!=="racing"?`<div class="field-group">
               <div class="chip-label">Select Circuit</div>
               <div class="track-cards">
                 ${ma.map(a=>`
                   <button class="track-card ${this.trackId===a.id?"selected":""}" data-track="${a.id}">
                     <div class="t-name">${a.name}</div>
                     <div class="t-meta">${a.country} &bull; ${a.lengthKm}km &bull; ${a.turns}T</div>
                   </button>`).join("")}
               </div>
             </div>`:""}

      <div class="field-group">
        <div class="chip-label">Weather Condition</div>
        <div class="chip-row">
          ${["clear","overcast","light_rain","heavy_storm","dynamic"].map(a=>`<button class="chip ${this.weatherMode===a?"active":""}" data-wx="${a}">${a.replace("_"," ")}</button>`).join("")}
        </div>
      </div>

      <div class="field-group">
        <div class="chip-label">Time of Day</div>
        <div class="chip-row">
          ${["dawn","noon","golden","dusk","night"].map(a=>`<button class="chip ${this.timeOfDay===a?"active":""}" data-tod="${a}">${a}</button>`).join("")}
        </div>
      </div>

      ${this.screen!=="racing"?`<div style="display:flex; gap:24px; flex-wrap:wrap">
               <div class="field-group">
                 <div class="chip-label">Race Laps</div>
                 <div class="chip-row">
                   ${[2,3,5,10].map(a=>`<button class="chip ${this.laps===a?"active":""}" data-laps="${a}">${a}</button>`).join("")}
                 </div>
               </div>
               <div class="field-group">
                 <div class="chip-label">AI Grid Opponents</div>
                 <div class="chip-row">
                   ${[0,3,5,7].map(a=>`<button class="chip ${this.aiCount===a?"active":""}" data-ai="${a}">${a}</button>`).join("")}
                 </div>
               </div>
             </div>`:""}
    `,s=`
      <div class="field-group">
        <div class="field-row">
          <span>Steering Sensitivity</span>
          <strong id="val-steer-sens">${Math.round((t.steeringSensitivity??1)*100)}%</strong>
        </div>
        <input type="range" id="ctrl-steer-sens" min="0.25" max="2.0" step="0.05" value="${t.steeringSensitivity??1}" />
        <span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--muted)">Lower = smoother on straights &bull; Higher = sharper turn-in</span>
      </div>

      <div class="field-group">
        <div class="field-row">
          <span>Steering Response Speed</span>
          <strong id="val-steer-resp">${Math.round((t.steeringResponse??1)*100)}%</strong>
        </div>
        <input type="range" id="ctrl-steer-resp" min="0.5" max="2.0" step="0.05" value="${t.steeringResponse??1}" />
        <span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--muted)">Controls how quickly front wheels snap to steering input</span>
      </div>

      <label class="fx-toggle" style="margin-top:4px">
        <span>Manual Gearbox (Q / E to Shift)</span>
        <input type="checkbox" id="ctrl-manual-gears" ${t.manualGears?"checked":""} />
      </label>

      <div style="display:flex;justify-content:flex-start;margin-top:4px">
        <button class="icon-btn" id="btn-reset-sens">Reset Controls to Default</button>
      </div>
    `,r=`
      <div class="settings-grid-fx">
        ${e.map(([a,o])=>`
            <label class="fx-toggle">
              <span>${o}</span>
              <input type="checkbox" data-fx="${a}" ${t[a]?"checked":""} />
            </label>`).join("")}
      </div>
      <div class="field-group" style="margin-top:8px">
        <div class="field-row"><span>Motion Blur Strength</span><strong id="val-mb-str">${Math.round(t.motionBlurStrength*100)}%</strong></div>
        <input type="range" id="fx-mb-str" min="0" max="1.5" step="0.05" value="${t.motionBlurStrength}" />
      </div>
    `;return`
      <div class="settings-overlay ui-interactive" id="settings-backdrop">
        <div class="settings-modal">
          <div class="settings-header">
            <h3>SETTINGS</h3>
            <button class="icon-btn" id="btn-close-settings">Close &times;</button>
          </div>
          <div class="settings-tabs">
            <button class="tab-btn ${this.settingsTab==="race"?"active":""}" data-stab="race">${this.screen==="racing"?"Weather & Sun":"Race & Weather"}</button>
            <button class="tab-btn ${this.settingsTab==="controls"?"active":""}" data-stab="controls">Controls</button>
            <button class="tab-btn ${this.settingsTab==="graphics"?"active":""}" data-stab="graphics">Graphics &amp; FX</button>
          </div>
          <div class="settings-body">
            ${this.settingsTab==="race"?n:this.settingsTab==="controls"?s:r}
          </div>
          <div class="settings-footer">
            <button class="btn-secondary" id="btn-done-settings" style="height:40px;padding:0 24px">Done</button>
          </div>
        </div>
      </div>
    `}renderMenu(){const t=ma.find(n=>n.id===this.trackId),e=this.weatherMode.replace("_"," ").toUpperCase();return`
      <div class="menu-screen">
        <div class="brand-top">
          <div class="brand-logo">
            <h1>APEX<span class="slash"> // </span>GP</h1>
          </div>
          <div class="top-actions ui-interactive">
            <button class="icon-btn ${this.settingsOpen?"active":""}" id="btn-fx">Settings</button>
            <button class="icon-btn" id="btn-mute">Audio</button>
          </div>
        </div>

        <div class="menu-dock ui-interactive">
          <button class="session-pill" id="btn-open-race-settings" title="Change circuit, weather, laps or AI">
            <strong>${t?.name||this.trackId.toUpperCase()}</strong> &nbsp;&bull;&nbsp; ${e} &nbsp;&bull;&nbsp; ${this.timeOfDay.toUpperCase()} &nbsp;&bull;&nbsp; ${this.laps} LAPS &nbsp;&bull;&nbsp; ${this.aiCount} AI
          </button>

          <div class="menu-cta-row">
            <button class="btn-primary" id="btn-race">Race Now</button>
            <button class="btn-secondary" id="btn-garage">Garage</button>
            <button class="btn-secondary" id="btn-mp">Online</button>
            <button class="btn-secondary" id="btn-split">2P Split</button>
          </div>
        </div>
        ${this.renderSettingsModal()}
      </div>
    `}renderGarage(){const t=this.car,e=t.setup,n=Math.round((e.frontWing+e.rearWing)/22*65+(11-e.rideHeight)/10*35),s=Math.round(366-(e.frontWing*1.1+e.rearWing*2.1)),r=Math.round({soft:98,medium:88,hard:78,inter:72,wet:66}[t.tireCompound]*(.85+n*.002));let a="";return this.garageTab==="livery"?a=`
        <div class="field-group">
          <div class="chip-label">Driver Identity</div>
          <div style="display:grid; grid-template-columns: 1fr 78px; gap:8px">
            <input type="text" id="inp-driver" value="${t.driverName}" maxlength="16" placeholder="DRIVER" />
            <input type="number" id="inp-num" value="${t.number}" min="1" max="99" />
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Livery Presets</div>
          <div class="preset-grid">
            ${bs.map(o=>`
              <button class="preset-btn ${t.liveryPreset===o.id?"active":""}" data-preset="${o.id}">
                <span class="swatch" style="background:linear-gradient(135deg,${o.primary} 55%,${o.accent} 55%)"></span>
                <span>${o.name}</span>
              </button>`).join("")}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Custom Paint</div>
          <div class="color-grid">
            <div><span class="chip-label">Primary</span><input type="color" id="col-pri" value="${t.primaryColor}" /></div>
            <div><span class="chip-label">Secondary</span><input type="color" id="col-sec" value="${t.secondaryColor}" /></div>
            <div><span class="chip-label">Accent</span><input type="color" id="col-acc" value="${t.accentColor}" /></div>
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Carbon Material Finish</div>
          <div class="chip-row">
            ${["gloss","satin","matte","forged"].map(o=>`<button class="chip ${t.carbonFinish===o?"active":""}" data-carbon="${o}">${o}</button>`).join("")}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Helmet &amp; Visor</div>
          <div class="color-grid" style="grid-template-columns:1fr 1fr">
            <div><span class="chip-label">Helmet</span><input type="color" id="col-helm" value="${t.helmetColor}" /></div>
            <div><span class="chip-label">Visor Tint</span><input type="color" id="col-visor" value="${t.visorColor}" /></div>
          </div>
        </div>
      `:this.garageTab==="aero"?a=`
        <div class="field-group">
          <div class="chip-label">Front Wing Profile</div>
          <div class="chip-row">
            ${["low","balanced","high"].map(o=>`<button class="chip ${t.frontWingStyle===o?"active":""}" data-fw="${o}">${o}</button>`).join("")}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Rear Wing Profile</div>
          <div class="chip-row">
            ${["low","balanced","high"].map(o=>`<button class="chip ${t.rearWingStyle===o?"active":""}" data-rw="${o}">${o}</button>`).join("")}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Sidepod &amp; Engine Cover</div>
          <div class="chip-row">
            ${["slim","sculpted","shark"].map(o=>`<button class="chip ${t.aeroStyle===o?"active":""}" data-aero="${o}">${o}</button>`).join("")}
          </div>
        </div>
        <div class="field-group">
          <div class="chip-label">Wheel Rim Design</div>
          <div class="chip-row">
            ${["aero_disc","five_spoke","y_spoke","bbs_mesh"].map(o=>`<button class="chip ${t.rimStyle===o?"active":""}" data-rim="${o}">${o.replace("_"," ")}</button>`).join("")}
          </div>
        </div>
        <div class="color-grid" style="grid-template-columns:1fr 1fr">
          <div><span class="chip-label">Rim Color</span><input type="color" id="col-rim" value="${t.rimColor}" /></div>
          <div><span class="chip-label">Brake Caliper</span><input type="color" id="col-cal" value="${t.caliperColor}" /></div>
        </div>
        <div class="field-group">
          <div class="chip-label">Pirelli Tire Compound (Affects Physics!)</div>
          <div class="chip-row">
            ${["soft","medium","hard","inter","wet"].map(o=>`<button class="chip ${t.tireCompound===o?"active":""}" data-tire="${o}">${o}</button>`).join("")}
          </div>
        </div>
      `:a=`
        <div class="setup-stats">
          <div class="stat-box"><span>DOWNFORCE</span><strong>${n}</strong></div>
          <div class="stat-box"><span>TOP SPEED</span><strong>${s}</strong></div>
          <div class="stat-box"><span>GRIP INDEX</span><strong>${r}</strong></div>
        </div>
        ${[["frontWing","Front Wing Angle",1,11,""],["rearWing","Rear Wing Angle",1,11,""],["suspension","Suspension Stiffness",1,10,""],["brakeBias","Brake Bias (Front)",50,65,"%"],["diffLock","Differential Lock",30,100,"%"],["rideHeight","Ride Height (Low = Sparks)",1,10,""]].map(([c,l,h,f,p])=>`
            <div class="field-group">
              <div class="field-row"><span>${l}</span><strong>${e[c]}${p}</strong></div>
              <input type="range" data-setup="${c}" min="${h}" max="${f}" step="1" value="${e[c]}" />
            </div>`).join("")}
      `,`
      <div class="garage-screen">
        <div class="garage-left">
          <div class="garage-title">
            <h2>SHOWROOM GARAGE</h2>
            <div class="garage-hint">DRAG TO ORBIT &bull; SCROLL TO ZOOM &bull; LIVE PLANAR REFLECTION FLOOR</div>
          </div>
          <div class="ui-interactive">
            <button class="icon-btn" id="btn-back">&larr; Main Menu</button>
          </div>
        </div>
        <div class="garage-panel ui-interactive">
          <div class="panel-tabs">
            <button class="tab-btn ${this.garageTab==="livery"?"active":""}" data-tab="livery">Livery</button>
            <button class="tab-btn ${this.garageTab==="aero"?"active":""}" data-tab="aero">Aero &amp; Rims</button>
            <button class="tab-btn ${this.garageTab==="setup"?"active":""}" data-tab="setup">Setup</button>
          </div>
          <div class="panel-body">${a}</div>
          <div class="panel-footer">
            <button class="btn-secondary" id="btn-garage-mp">Online Lobby</button>
            <button class="btn-primary" id="btn-garage-race">Track Test</button>
          </div>
        </div>
      </div>
    `}renderLobby(){const t=this.room,e=t?t.players.find(n=>n.id===this.myId)?.isHost:!1;return`
      <div class="lobby-screen">
        <div class="lobby-card ui-interactive">
          <div class="lobby-header">
            <div>
              <h2>MULTIPLAYER PADDOCK</h2>
              <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--muted);margin-top:4px">
                <span class="status-dot" style="background:${this.mpConnected?"#22c55e":"#f59e0b"}"></span>${this.mpModeLabel}
              </div>
            </div>
            <button class="icon-btn" id="btn-back">&larr; Back</button>
          </div>

          ${this.mpError?`<div style="padding:8px 12px;background:rgba(255,42,60,0.2);border:1px solid var(--accent);font-family:var(--font-mono);font-size:0.72rem">${this.mpError}</div>`:""}

          ${t?`
                <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
                  <div>
                    <div class="chip-label">Room Code</div>
                    <div class="lobby-code-box">${t.code}</div>
                  </div>
                  <div style="flex:1;display:flex;flex-direction:column;gap:8px">
                    <div class="chip-row">
                      ${ma.map(n=>`<button class="chip ${t.trackId===n.id?"active":""}" data-rm-track="${n.id}" ${e?"":"disabled"}>${n.name}</button>`).join("")}
                    </div>
                    <div class="chip-row">
                      ${["clear","overcast","light_rain","heavy_storm","dynamic"].map(n=>`<button class="chip ${t.weatherMode===n?"active":""}" data-rm-wx="${n}" ${e?"":"disabled"}>${n.replace("_"," ")}</button>`).join("")}
                    </div>
                  </div>
                </div>

                <div class="lobby-player-list">
                  ${t.players.map(n=>`
                      <div class="lobby-player">
                        <span style="display:flex;align-items:center;gap:10px">
                          <span class="swatch" style="background:${n.car?.primaryColor||"#ef4444"}"></span>
                          <strong>${n.name}</strong>
                          ${n.isHost?'<span style="color:#facc15;font-size:0.62rem">[HOST]</span>':""}
                        </span>
                        <span style="color:${n.ready?"#22c55e":"#8b95a7"}">${n.ready?"READY":"WAITING"}</span>
                      </div>`).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;gap:10px">
                  <button class="btn-secondary" id="btn-leave-room" style="padding:0 18px">Leave</button>
                  <div style="display:flex;gap:10px">
                    <button class="btn-secondary" id="btn-ready" style="padding:0 20px">${this.isReady?"Unready":"Ready Up"}</button>
                    ${e?'<button class="btn-primary" id="btn-mp-start" style="padding:0 26px">Start Race</button>':""}
                  </div>
                </div>
              `:`
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px">
                  <div style="padding:18px;border:1px solid var(--line);display:flex;flex-direction:column;gap:10px">
                    <div class="chip-label">Host a Grand Prix</div>
                    <p style="font-size:0.8rem;color:var(--muted)">Create a room with your track, weather &amp; custom AI grid. Share the 4-letter code with friends or open another browser tab.</p>
                    <button class="btn-primary" id="btn-create-room" style="margin-top:auto">Create Room</button>
                  </div>
                  <div style="padding:18px;border:1px solid var(--line);display:flex;flex-direction:column;gap:10px">
                    <div class="chip-label">Join with Code</div>
                    <input type="text" id="inp-room-code" maxlength="4" placeholder="ABCD" style="text-transform:uppercase;font-size:1.3rem;text-align:center;letter-spacing:0.3em" />
                    <button class="btn-secondary" id="btn-join-room" style="margin-top:auto">Join Room</button>
                  </div>
                </div>
              `}
        </div>
      </div>
    `}renderRacing(){return`
      <div class="hud-screen">
        <div class="timing-tower">
          <div class="tower-header"><span>APEX // GP</span><span>${this.trackId.toUpperCase()}</span></div>
          <div id="tower-rows"></div>
        </div>

        <div class="hud-top-center">
          <span class="weather-badge" id="hud-wx">DRY</span>
          <span id="hud-lap">LAP 1/${this.laps}</span>
          <span id="hud-time">0:00.000</span>
          <span id="hud-best" style="color:#8b95a7">BEST --:--.---</span>
        </div>

        <div class="hud-top-right ui-interactive">
          <button class="icon-btn" id="btn-cam">Cam [C]</button>
          <button class="icon-btn" id="btn-reset">Reset [R]</button>
          <button class="icon-btn ${this.settingsOpen?"active":""}" id="btn-fx">Settings</button>
          <button class="icon-btn" id="btn-mute">Audio</button>
          <button class="icon-btn" id="btn-back">Exit</button>
        </div>

        <div class="countdown-banner" id="cd-wrap"></div>
        <div class="wrong-way hidden" id="wrong-way">WRONG WAY</div>

        <div class="minimap-box">
          <svg id="minimap-svg" width="100%" height="100%"></svg>
        </div>

        <div class="controls-hint">
          WASD DRIVE &bull; F DRS &bull; SHIFT ERS &bull; C CAM &bull; R RESET
        </div>

        <div class="p2-hud-badge hidden" id="p2-hud"></div>

        <div class="telemetry-pod">
          <div class="rpm-strip" id="rpm-leds"></div>
          <div class="tele-main">
            <div class="tele-gear" id="tele-gear">1</div>
            <div class="tele-speed">
              <div class="val" id="tele-speed">0</div>
              <div class="unit">KM/H</div>
            </div>
          </div>
          <div class="tele-bars">
            <div>
              <div class="mini-bar"><div id="bar-brk" style="width:0%;background:#ff2a3c"></div></div>
            </div>
            <div>
              <div class="mini-bar"><div id="bar-thr" style="width:0%;background:#22c55e"></div></div>
            </div>
          </div>
          <div class="tele-flags">
            <span class="flag-pill" id="flag-drs">DRS</span>
            <span class="flag-pill" id="flag-ers">ERS 100%</span>
            <span class="flag-pill" id="flag-surf">ASPHALT</span>
          </div>
          <div class="tire-grid" id="tire-grid"></div>
        </div>
        ${this.renderSettingsModal()}
      </div>
    `}renderResults(){return`
      <div class="lobby-screen">
        <div class="results-card ui-interactive">
          <div class="lobby-header">
            <div>
              <div class="chip-label">Chequered Flag</div>
              <h2 style="font-family:var(--font-display);font-size:2rem">FINAL CLASSIFICATION</h2>
            </div>
          </div>
          <div class="lobby-player-list" style="max-height:300px">
            ${this.lastStandings.map(t=>`
                <div class="lobby-player" style="${t.isPlayer?"border-color:var(--accent);background:rgba(255,42,60,0.12)":""}">
                  <span style="display:flex;align-items:center;gap:12px">
                    <strong style="width:22px">P${t.position}</strong>
                    <span class="swatch" style="background:${t.color}"></span>
                    <strong>#${t.number} ${t.name}</strong>
                  </span>
                  <span style="color:#8b95a7">${xa(t.bestLapMs)} &bull; ${t.gapText}</span>
                </div>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:10px">
            <button class="btn-secondary" id="btn-back">Menu</button>
            <button class="btn-secondary" id="btn-garage">Garage</button>
            <button class="btn-primary" id="btn-race">Race Again</button>
          </div>
        </div>
      </div>
    `}render(){this.screen==="menu"?this.root.innerHTML=this.renderMenu():this.screen==="garage"?this.root.innerHTML=this.renderGarage():this.screen==="lobby"?this.root.innerHTML=this.renderLobby():this.screen==="racing"?this.root.innerHTML=this.renderRacing():this.root.innerHTML=this.renderResults(),this.bindEvents()}bindEvents(){const t=s=>this.root.querySelector(s),e=s=>this.root.querySelectorAll(s);t("#btn-fx")?.addEventListener("click",()=>{this.settingsOpen=!this.settingsOpen,this.render()}),t("#btn-open-race-settings")?.addEventListener("click",()=>{this.settingsTab="race",this.settingsOpen=!0,this.render()}),t("#btn-close-settings")?.addEventListener("click",()=>{this.settingsOpen=!1,this.render()}),t("#btn-done-settings")?.addEventListener("click",()=>{this.settingsOpen=!1,this.render()}),t("#settings-backdrop")?.addEventListener("click",s=>{s.target===s.currentTarget&&(this.settingsOpen=!1,this.render())}),e("[data-stab]").forEach(s=>s.addEventListener("click",()=>{this.settingsTab=s.dataset.stab,this.render()})),t("#ctrl-steer-sens")?.addEventListener("input",s=>{const r=Number(s.target.value);this.graphics.steeringSensitivity=r;const a=t("#val-steer-sens");a&&(a.textContent=`${Math.round(r*100)}%`),this.actions.onGraphicsChange(this.graphics)}),t("#ctrl-steer-resp")?.addEventListener("input",s=>{const r=Number(s.target.value);this.graphics.steeringResponse=r;const a=t("#val-steer-resp");a&&(a.textContent=`${Math.round(r*100)}%`),this.actions.onGraphicsChange(this.graphics)}),t("#ctrl-manual-gears")?.addEventListener("change",s=>{this.graphics.manualGears=s.target.checked,this.actions.onGraphicsChange(this.graphics)}),t("#btn-reset-sens")?.addEventListener("click",()=>{this.graphics.steeringSensitivity=1,this.graphics.steeringResponse=1,this.graphics.manualGears=!1,this.actions.onGraphicsChange(this.graphics),this.render()}),t("#btn-mute")?.addEventListener("click",s=>{const r=this.actions.onToggleMute();s.currentTarget.textContent=r?"Muted":"Audio"}),t("#btn-race")?.addEventListener("click",()=>this.actions.onStartRace("solo")),t("#btn-split")?.addEventListener("click",()=>this.actions.onStartRace("splitscreen")),t("#btn-garage")?.addEventListener("click",()=>this.actions.onOpenGarage()),t("#btn-mp")?.addEventListener("click",()=>this.actions.onOpenLobby()),t("#btn-garage-mp")?.addEventListener("click",()=>this.actions.onOpenLobby()),t("#btn-garage-race")?.addEventListener("click",()=>this.actions.onStartRace("solo")),t("#btn-back")?.addEventListener("click",()=>this.actions.onBackMenu()),t("#btn-cam")?.addEventListener("click",()=>this.actions.onCycleCamera()),t("#btn-reset")?.addEventListener("click",()=>this.actions.onResetCar()),e("[data-track]").forEach(s=>s.addEventListener("click",()=>{const r=s.dataset.track;this.trackId=r,this.actions.onSelectTrack(r),this.render()})),e("[data-wx]").forEach(s=>s.addEventListener("click",()=>{const r=s.dataset.wx;this.weatherMode=r,this.actions.onSelectWeather(r),this.render()})),e("[data-tod]").forEach(s=>s.addEventListener("click",()=>{const r=s.dataset.tod;this.timeOfDay=r,this.actions.onSelectTime(r),this.render()})),e("[data-laps]").forEach(s=>s.addEventListener("click",()=>{this.laps=Number(s.dataset.laps),this.actions.onSelectLaps(this.laps),this.render()})),e("[data-ai]").forEach(s=>s.addEventListener("click",()=>{this.aiCount=Number(s.dataset.ai),this.actions.onSelectAI(this.aiCount),this.render()})),e("[data-fx]").forEach(s=>s.addEventListener("change",()=>{const r=s.dataset.fx;this.graphics[r]=s.checked,this.actions.onGraphicsChange(this.graphics)})),t("#fx-mb-str")?.addEventListener("input",s=>{const r=Number(s.target.value);this.graphics.motionBlurStrength=r;const a=t("#val-mb-str");a&&(a.textContent=`${Math.round(r*100)}%`),this.actions.onGraphicsChange(this.graphics)}),e("[data-tab]").forEach(s=>s.addEventListener("click",()=>{this.garageTab=s.dataset.tab,this.render()})),e("[data-preset]").forEach(s=>s.addEventListener("click",()=>{const r=s.dataset.preset,a=bs.find(o=>o.id===r);a&&(Object.assign(this.car,{liveryPreset:a.id,teamName:a.team,primaryColor:a.primary,secondaryColor:a.secondary,accentColor:a.accent,rimColor:a.rim,caliperColor:a.caliper,helmetColor:a.helmet,visorColor:a.visor,carbonFinish:a.carbon}),this.actions.onCarChange(this.car),this.render())})),t("#inp-driver")?.addEventListener("input",s=>{this.car.driverName=s.target.value.toUpperCase(),this.actions.onCarChange(this.car)}),t("#inp-num")?.addEventListener("change",s=>{this.car.number=Math.max(1,Math.min(99,Number(s.target.value||7))),this.actions.onCarChange(this.car)});const n=(s,r)=>{t(s)?.addEventListener("input",a=>{this.car[r]=a.target.value,this.actions.onCarChange(this.car)})};n("#col-pri","primaryColor"),n("#col-sec","secondaryColor"),n("#col-acc","accentColor"),n("#col-helm","helmetColor"),n("#col-visor","visorColor"),n("#col-rim","rimColor"),n("#col-cal","caliperColor"),e("[data-carbon]").forEach(s=>s.addEventListener("click",()=>{this.car.carbonFinish=s.dataset.carbon,this.actions.onCarChange(this.car),this.render()})),e("[data-fw]").forEach(s=>s.addEventListener("click",()=>{this.car.frontWingStyle=s.dataset.fw,this.actions.onCarChange(this.car),this.render()})),e("[data-rw]").forEach(s=>s.addEventListener("click",()=>{this.car.rearWingStyle=s.dataset.rw,this.actions.onCarChange(this.car),this.render()})),e("[data-aero]").forEach(s=>s.addEventListener("click",()=>{this.car.aeroStyle=s.dataset.aero,this.actions.onCarChange(this.car),this.render()})),e("[data-rim]").forEach(s=>s.addEventListener("click",()=>{this.car.rimStyle=s.dataset.rim,this.actions.onCarChange(this.car),this.render()})),e("[data-tire]").forEach(s=>s.addEventListener("click",()=>{this.car.tireCompound=s.dataset.tire,this.actions.onCarChange(this.car),this.render()})),e("[data-setup]").forEach(s=>s.addEventListener("input",r=>{const a=r.target.dataset.setup;this.car.setup[a]=Number(r.target.value),this.actions.onCarChange(this.car);const o=r.target.parentElement?.querySelector(".field-row strong");o&&(o.textContent=`${this.car.setup[a]}${a==="brakeBias"||a==="diffLock"?"%":""}`)})),t("#btn-create-room")?.addEventListener("click",()=>this.actions.onCreateRoom()),t("#btn-join-room")?.addEventListener("click",()=>{const s=t("#inp-room-code")?.value||"";this.actions.onJoinRoom(s)}),t("#btn-leave-room")?.addEventListener("click",()=>this.actions.onLeaveRoom()),t("#btn-ready")?.addEventListener("click",()=>this.actions.onToggleReady()),t("#btn-mp-start")?.addEventListener("click",()=>this.actions.onStartMPRace()),e("[data-rm-track]").forEach(s=>s.addEventListener("click",()=>{this.actions.onRoomSettings({trackId:s.dataset.rmTrack})})),e("[data-rm-wx]").forEach(s=>s.addEventListener("click",()=>{this.actions.onRoomSettings({weatherMode:s.dataset.rmWx})}))}}function Cg(){const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=new F0({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Xc,e.toneMapping=In;const n=O0(),s=B0(),r=new G0(e,window.innerWidth*e.getPixelRatio(),window.innerHeight*e.getPixelRatio()),a=new V0;let o=new fg(e,window.innerWidth/window.innerHeight);o.setCar(n),o.attachPointerControls(i);let c,l;const h=new Tg({onStatus:(v,g,u)=>c?.setMpStatus(v,g,u),onRoomState:v=>{c&&(c.myId=h.myId,c.setRoom(v))},onRaceStart:v=>{c.trackId=v.trackId,c.weatherMode=v.weatherMode,c.timeOfDay=v.timeOfDay,c.laps=v.laps,c.setScreen("racing"),l.startSession({trackId:v.trackId,weatherMode:v.weatherMode,timeOfDay:v.timeOfDay,laps:v.laps,aiCount:v.aiCount,gameMode:"multiplayer",playerCar:c.car,room:v})},onRemoteCarState:v=>l?.applyRemoteState(v),onWeatherSync:v=>l?.applySyncedWeather(v),onError:v=>c?.setMpError(v)});l=new Eg(e,r,a,h,{onCountdown:(v,g)=>c?.setCountdown(v,g),onHUD:(v,g,u,E,x)=>c?.updateHUD(v,g,u,E,x),onFinish:v=>{a.silenceEngine(),c?.showResults(v)}}),c=new Ag(t,n,s,{onStartRace:v=>{a.unlock(),c.setScreen("racing"),l.startSession({trackId:c.trackId,weatherMode:c.weatherMode,timeOfDay:c.timeOfDay,laps:c.laps,aiCount:v==="splitscreen"?Math.max(0,Math.min(4,c.aiCount)):c.aiCount,gameMode:v,playerCar:c.car})},onOpenGarage:()=>{a.silenceEngine(),o.setFraming(!1),o.setCar(c.car),c.setScreen("garage")},onOpenLobby:()=>{a.silenceEngine(),c.myId=h.myId,c.setScreen("lobby")},onBackMenu:()=>{a.silenceEngine(),o.setFraming(!0),o.setCar(c.car),c.setScreen("menu")},onCarChange:v=>{k0(v),o.setCar(v),h.room&&h.updatePlayer(v,c.isReady)},onGraphicsChange:v=>{z0(v)},onSelectTrack:v=>{c.trackId=v},onSelectWeather:v=>{c.weatherMode=v,l.weather.setConfig(v,c.timeOfDay,c.screen==="racing")},onSelectTime:v=>{c.timeOfDay=v,l.weather.setConfig(c.weatherMode,v,c.screen==="racing")},onSelectLaps:v=>{c.laps=v},onSelectAI:v=>{c.aiCount=v},onToggleMute:()=>{a.unlock();const v=!a.isMuted();return a.setMuted(v),v},onCycleCamera:()=>{l.cycleCamera()},onResetCar:()=>{l.resetPlayerToTrack()},onCreateRoom:()=>{c.isReady=!0,h.createRoom(c.car,c.trackId,c.weatherMode,c.timeOfDay,c.laps,c.aiCount)},onJoinRoom:v=>{h.joinRoom(v,c.car)},onLeaveRoom:()=>{c.isReady=!1,h.leaveRoom()},onToggleReady:()=>{c.isReady=!c.isReady,h.updatePlayer(c.car,c.isReady)},onStartMPRace:()=>{h.startRace()},onRoomSettings:v=>{h.updateSettings(v)}});const f=()=>{const v=window.innerWidth,g=window.innerHeight,u=Math.min(window.devicePixelRatio||1,2);e.setPixelRatio(u),e.setSize(v,g),r.setSize(v*u,g*u),o.setAspect(v/Math.max(1,g)),l.camera.aspect=v/Math.max(1,g),l.camera.updateProjectionMatrix()};window.addEventListener("resize",f);let p=performance.now(),d=0;const m=v=>{requestAnimationFrame(m);const g=Math.min(.05,Math.max(.001,(v-p)/1e3));p=v,d+=g,c.screen==="racing"||c.screen==="results"?l.updateAndRender(g,d,c.graphics):o.updateAndRender(e,g,d,c.graphics,(u,E)=>{r.render(u,E,c.graphics,o.sunDir,o.sunColor,null,0,0,d)})};requestAnimationFrame(m)}Cg();
