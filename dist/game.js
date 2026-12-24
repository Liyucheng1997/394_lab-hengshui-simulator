(()=>{var ku=0,Jc=1,zu=2;var Qc=1,Vo=2,ri=3,vi=0,an=1,Ne=2,Ei=0,rs=1,jc=2,th=3,eh=4,Ou=5,ki=100,Bu=101,Hu=102,Vu=103,Wu=104,Gu=200,qu=201,Xu=202,$u=203,fo=204,po=205,Yu=206,Zu=207,Ku=208,Ju=209,Qu=210,ju=211,tf=212,ef=213,nf=214,Wo=0,Go=1,qo=2,as=3,Xo=4,$o=5,Yo=6,Zo=7,nh=0,sf=1,rf=2,Kn=0,af=1,of=2,lf=3,cf=4,hf=5,uf=6,ff=7;var ih=300,ys=301,vs=302,Ko=303,Jo=304,xa=306,nr=1e3,Fi=1001,mo=1002,Mn=1003,df=1004;var ya=1005;var Sn=1006,Qo=1007;var Hi=1008;var Jn=1009,sh=1010,rh=1011,mr=1012,jo=1013,ai=1014,Fn=1015,Vi=1016,tl=1017,el=1018,gr=1020,ah=35902,oh=35899,lh=1021,ch=1022,Tn=1023,ir=1026,xr=1027,nl=1028,il=1029,hh=1030,sl=1031;var rl=1033,va=33776,_a=33777,ba=33778,Ma=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,yl=37813,vl=37814,_l=37815,bl=37816,Ml=37817,Sl=37818,wl=37819,El=37820,Tl=37821,Al=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,Ll=36285,Dl=36286;var Hr=2300,go=2301,uo=2302,Bc=2400,Hc=2401,Vc=2402;var pf=3200,Ul=3201;var uh=0,mf=1,Qn="",en="srgb",os="srgb-linear",Vr="linear",_e="srgb";var ss=7680;var Wc=519,gf=512,xf=513,yf=514,fh=515,vf=516,_f=517,bf=518,Mf=519,xo=35044,Nl=35048;var dh="300 es",Zn=2e3,Wr=2001;var _i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Gr=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Xd(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==p||h!==g){let m=1-o,d=c*u+l*p+h*g+f*x,M=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let E=Math.sqrt(b),I=Math.atan2(E,d*M);m=Math.sin(m*I)/E,o=Math.sin(o*I)/E}let _=o*M;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,f=f*m+x*_,m===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*p-l*u,t[e+1]=c*g+h*u+l*f-o*p,t[e+2]=l*g+h*p+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new H,lu=new vn,Xt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],M=s[1],b=s[4],_=s[7],E=s[2],I=s[5],D=s[8];return r[0]=a*x+o*M+c*E,r[3]=a*m+o*b+c*I,r[6]=a*d+o*_+c*D,r[1]=l*x+h*M+f*E,r[4]=l*m+h*b+f*I,r[7]=l*d+h*_+f*D,r[2]=u*x+p*M+g*E,r[5]=u*m+p*b+g*I,r[8]=u*d+p*_+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Xt;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=qr("canvas");return i.style.display="block",i}var cu={};function sr(i){i in cu||(cu[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var me=$d();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=qr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mc(s[a].image)):r.push(mc(s[a]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,gc=new H,_n=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Sn,a=Hi,o=Tn,c=Jn,l=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=xi(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ih;_n.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(p+1)/2,E=(d+1)/2,I=(h+u)/4,D=(f+x)/4,A=(g+m)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=D/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=I/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=D/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new _n(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Ha.subVectors(this.max,Rr),zs.subVectors(t.a,Rr),Os.subVectors(t.b,Rr),Bs.subVectors(t.c,Rr),Ii.subVectors(Os,zs),Pi.subVectors(Bs,Os),ts.subVectors(zs,Bs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return!xc(e,zs,Os,Bs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,zs,Os,Bs,Ha))?!1:(Va.crossVectors(Ii,Pi),e=[Va.x,Va.y,Va.z],xc(e,zs,Os,Bs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,Ba=new si,zs=new H,Os=new H,Bs=new H,Ii=new H,Pi=new H,ts=new H,Rr=new H,Ha=new H,Va=new H,es=new H;function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Kd=new si,Cr=new H,yc=new H,zi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(yc)),this.expandByPoint(Cr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fi=new H,vc=new H,Wa=new H,Li=new H,_c=new H,Ga=new H,bc=new H,bo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Li.dot(this.direction),c=-Li.dot(Wa),l=Li.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vc).addScaledVector(Wa,u),p}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){_c.subVectors(e,t),Ga.subVectors(n,t),bc.crossVectors(_c,Ga);let a=this.direction.dot(bc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,t);let c=o*this.direction.dot(Ga.crossVectors(Li,Ga));if(c<0)return null;let l=o*this.direction.dot(_c.cross(Li));if(l<0||c+l>a)return null;let h=-o*Li.dot(bc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,g=l*h,x=l*f;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,g=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Qd)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Di.crossVectors(n,Ln),Di.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Di.crossVectors(n,Ln)),Di.normalize(),qa.crossVectors(Ln,Di),s[0]=Di.x,s[4]=qa.x,s[8]=Ln.x,s[1]=Di.y,s[5]=qa.y,s[9]=Ln.y,s[2]=Di.z,s[6]=qa.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],M=n[3],b=n[7],_=n[11],E=n[15],I=s[0],D=s[4],A=s[8],y=s[12],v=s[1],w=s[5],U=s[9],O=s[13],T=s[2],L=s[6],N=s[10],W=s[14],V=s[3],Y=s[7],S=s[11],R=s[15];return r[0]=a*I+o*v+c*T+l*V,r[4]=a*D+o*w+c*L+l*Y,r[8]=a*A+o*U+c*N+l*S,r[12]=a*y+o*O+c*W+l*R,r[1]=h*I+f*v+u*T+p*V,r[5]=h*D+f*w+u*L+p*Y,r[9]=h*A+f*U+u*N+p*S,r[13]=h*y+f*O+u*W+p*R,r[2]=g*I+x*v+m*T+d*V,r[6]=g*D+x*w+m*L+d*Y,r[10]=g*A+x*U+m*N+d*S,r[14]=g*y+x*O+m*W+d*R,r[3]=M*I+b*v+_*T+E*V,r[7]=M*D+b*w+_*L+E*Y,r[11]=M*A+b*U+_*N+E*S,r[15]=M*y+b*O+_*W+E*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*p-n*c*p)+x*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*f-e*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],M=f*m*l-x*u*l+x*c*p-o*m*p-f*c*d+o*u*d,b=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,_=h*x*l-g*f*l+g*o*p-a*x*p-h*o*d+a*f*d,E=g*f*c-h*x*c-g*o*u+a*x*u+h*o*m-a*f*m,I=e*M+n*b+s*_+r*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=M*D,t[1]=(x*u*r-f*m*r-x*s*p+n*m*p+f*s*d-n*u*d)*D,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*d+n*c*d)*D,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*p-n*c*p)*D,t[4]=b*D,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*D,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*D,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*D,t[8]=_*D,t[9]=(g*f*r-h*x*r-g*n*p+e*x*p+h*n*d-e*f*d)*D,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*d+e*o*d)*D,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*p-e*o*p)*D,t[12]=E*D,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*D,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*D,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,g=r*f,x=a*h,m=a*f,d=o*f,M=c*l,b=c*h,_=c*f,E=n.x,I=n.y,D=n.z;return s[0]=(1-(x+d))*E,s[1]=(p+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(p-_)*I,s[5]=(1-(u+d))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(g+b)*D,s[9]=(m-M)*D,s[10]=(1-(u+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let l=1/r,h=1/a,f=1/o;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Wr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Zn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Wr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new H,$n=new le,Jd=new H(0,0,0),Qd=new H(1,1,1),Di=new H,qa=new H,Ln=new H,fu=new le,du=new vn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,pu=new H,Vs=new vn,di=new le,Xa=new H,Ir=new H,tp=new H,ep=new vn,mu=new H(1,0,0),gu=new H(0,1,0),xu=new H(0,0,1),yu={type:"added"},np={type:"removed"},Ws={type:"childadded",child:null},Mc={type:"childremoved",child:null},Be=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new sn,n=new vn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ir,Xa,this.up):di.lookAt(Xa,Ir,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(di),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new H(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new H,pi=new H,Sc=new H,mi=new H,Gs=new H,qs=new H,vu=new H,wc=new H,Ec=new H,Tc=new H,Ac=new xe,Rc=new xe,Cc=new xe,gi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),pi.subVectors(n,e),Sc.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(pi),c=Yn.dot(Sc),l=pi.dot(pi),h=pi.dot(Sc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ac,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),pi.subVectors(t,e),Yn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),qs.subVectors(r,n),wc.subVectors(t,n);let c=Gs.dot(wc),l=qs.dot(wc);if(c<=0&&l<=0)return e.copy(n);Ec.subVectors(t,s);let h=Gs.dot(Ec),f=qs.dot(Ec);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Gs,a);Tc.subVectors(t,r);let p=Gs.dot(Tc),g=qs.dot(Tc);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(qs,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return vu.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(vu,o);let d=1/(m+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Gs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Xd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return me.workingToColorSpace(cn.copy(this),t),Math.round(ae(cn.r*255,0,255))*65536+Math.round(ae(cn.g*255,0,255))*256+Math.round(ae(cn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=en){me.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL($a);let n=fc(Ui.h,$a.h,e),s=fc(Ui.s,$a.s,e),r=fc(Ui.l,$a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new qt;qt.NAMES=Ef;var ip=0,bi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=rs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},We=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new H,Ya=new ut,sp=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}};var Yr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=0,Vn=new le,Pc=new Be,Xs=new H,Dn=new si,Pr=new si,Ke=new H,Ie=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(Dn.min,Pr.min),Dn.expandByPoint(Ke),Ke.addVectors(Dn.max,Pr.max),Dn.expandByPoint(Ke)):(Dn.expandByPoint(Pr.min),Dn.expandByPoint(Pr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ke.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(t,l),Ke.add(Xs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new H,c[A]=new H;let l=new H,h=new H,f=new H,u=new ut,p=new ut,g=new ut,x=new H,m=new H;function d(A,y,v){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(w),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(w),o[A].add(x),o[y].add(x),o[v].add(x),c[A].add(m),c[y].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,y=M.length;A<y;++A){let v=M[A],w=v.start,U=v.count;for(let O=w,T=w+U;O<T;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new H,_=new H,E=new H,I=new H;function D(A){E.fromBufferAttribute(s,A),I.copy(E);let y=o[A];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(I,y);let w=_.dot(c[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,w)}for(let A=0,y=M.length;A<y;++A){let v=M[A],w=v.start,U=v.count;for(let O=w,T=w+U;O<T;O+=3)D(t.getX(O+0)),D(t.getX(O+1)),D(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new le,ns=new bo,Za=new zi,bu=new H,Ka=new H,Ja=new H,Qa=new H,Lc=new H,ja=new H,Mu=new H,to=new H,Zt=class extends Be{constructor(t=new Ie,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Lc.fromBufferAttribute(f,t),a?ja.addScaledVector(Lc,h):ja.addScaledVector(Lc.sub(e),h))}e.add(ja)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Za.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Za,bu)===null||ns.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),ns.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,E=b;_<E;_+=3){let I=o.getX(_),D=o.getX(_+1),A=o.getX(_+2);s=eo(this,d,t,n,l,h,f,I,D,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=eo(this,a,t,n,l,h,f,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,E=b;_<E;_+=3){let I=_,D=_+1,A=_+2;s=eo(this,d,t,n,l,h,f,I,D,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let M=m,b=m+1,_=m+2;s=eo(this,a,t,n,l,h,f,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ap(i,t,e,n,s,r,a,o){let c;if(t.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===vi,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(to);return l<e.near||l>e.far?null:{distance:l,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ka),i.getVertexPosition(c,Ja),i.getVertexPosition(l,Qa);let h=ap(i,t,e,n,Ka,Ja,Qa,Mu);if(h){let f=new H;gi.getBarycoord(Mu,Ka,Ja,Qa,f),s&&(h.uv=gi.getInterpolatedAttribute(s,o,c,l,f,new ut)),r&&(h.uv1=gi.getInterpolatedAttribute(r,o,c,l,f,new ut)),a&&(h.normal=gi.getInterpolatedAttribute(a,o,c,l,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};gi.getNormal(Ka,Ja,Qa,u.normal),h.face=u,h.barycoord=f}return h}var Qe=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(x,m,d,M,b,_,E,I,D,A,y){let v=_/D,w=E/A,U=_/2,O=E/2,T=I/2,L=D+1,N=A+1,W=0,V=0,Y=new H;for(let S=0;S<N;S++){let R=S*w-O;for(let F=0;F<L;F++){let X=F*v-U;Y[x]=X*M,Y[m]=R*b,Y[d]=T,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[d]=I>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(F/D),f.push(1-S/A),W+=1}}for(let S=0;S<A;S++)for(let R=0;R<D;R++){let F=u+R+L*S,X=u+R+L*(S+1),K=u+(R+1)+L*(S+1),Q=u+(R+1)+L*S;c.push(F,X,Q),c.push(X,K,Q),V+=6}o.addGroup(p,V,y),p+=V,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Tf={clone:_s,merge:fn},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Kr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new H,Su=new ut,wu=new ut,Je=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=-90,Ys=1,Mo=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je($s,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Je($s,Ys,t,e);r.layers=this.layers,this.add(r);let a=new Je($s,Ys,t,e);a.layers=this.layers,this.add(a);let o=new Je($s,Ys,t,e);o.layers=this.layers,this.add(o);let c=new Je($s,Ys,t,e);c.layers=this.layers,this.add(c);let l=new Je($s,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jr=class extends _n{constructor(t=[],e=ys,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},So=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ei});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Sn),new Mo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},we=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ls=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new H,jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},or=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Lr=new H,Ks=new H,Js=new H,Qs=new ut,Dr=new ut,Af=new le,no=new H,Ur=new H,io=new H,Eu=new ut,Dc=new ut,Tu=new ut,ta=class extends Be{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new jr(n,3,0,!1)),Zs.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;so(no.set(-.5,-.5,0),Js,a,Ks,s,r),so(Ur.set(.5,-.5,0),Js,a,Ks,s,r),so(io.set(.5,.5,0),Js,a,Ks,s,r),Eu.set(0,0),Dc.set(1,0),Tu.set(1,1);let o=t.ray.intersectTriangle(no,Ur,io,!1,Lr);if(o===null&&(so(Ur.set(-.5,.5,0),Js,a,Ks,s,r),Dc.set(0,1),o=t.ray.intersectTriangle(no,io,Ur,!1,Lr),o===null))return;let c=t.ray.origin.distanceTo(Lr);c<t.near||c>t.far||e.push({distance:c,point:Lr.clone(),uv:gi.getInterpolation(Lr,no,Ur,io,Eu,Dc,Tu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function so(i,t,e,n,s,r){Qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*Qs.x-s*Qs.y,Dr.y=s*Qs.x+r*Qs.y):Dr.copy(Qs),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(Af)}var lr=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Mn,h=Mn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new le,Au=new le,ro=[],Ru=new si,up=new le,Nr=new Zt,Fr=new zi,cs=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Ru.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Fr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Au.multiplyMatrices(n,js),Nr.matrixWorld=Au,Nr.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let c=ro[a];c.instanceId=r,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,nl,Fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new H,fp=new H,dp=new Xt,ni=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new zi,pp=new ut(.5,.5),ao=new H,cr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],M=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,d-g,E-M).normalize(),s[1].setComponents(l+a,p+h,d+g,E+M).normalize(),s[2].setComponents(l+o,p+f,d+x,E+b).normalize(),s[3].setComponents(l-o,p-f,d-x,E-b).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,p-u,d-m,E-_).normalize();else if(s[4].setComponents(l-c,p-u,d-m,E-_).normalize(),e===Zn)s[5].setComponents(l+c,p+u,d+m,E+_).normalize();else if(e===Wr)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=pp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends _n{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hs=class extends _n{constructor(t,e,n=ai,s,r,a,o=Mn,c=Mn,l,h=ir,f=1){if(h!==ir&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ea=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,x=[],m=n/2,d=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(p,2));function M(){let _=new H,E=new H,I=0,D=(e-t)/n;for(let A=0;A<=r;A++){let y=[],v=A/r,w=v*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,T=O*c+o,L=Math.sin(T),N=Math.cos(T);E.x=w*L,E.y=-v*n+m,E.z=w*N,f.push(E.x,E.y,E.z),_.set(L,D,N).normalize(),u.push(_.x,_.y,_.z),p.push(O,1-v),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let v=x[y][A],w=x[y+1][A],U=x[y+1][A+1],O=x[y][A+1];(t>0||y!==0)&&(h.push(v,w,O),I+=3),(e>0||y!==r-1)&&(h.push(w,U,O),I+=3)}l.addGroup(d,I,0),d+=I}function b(_){let E=g,I=new ut,D=new H,A=0,y=_===!0?t:e,v=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;let w=g;for(let U=0;U<=s;U++){let T=U/s*c+o,L=Math.cos(T),N=Math.sin(T);D.x=y*N,D.y=m*v,D.z=y*L,f.push(D.x,D.y,D.z),u.push(0,v,0),I.x=L*.5+.5,I.y=N*.5*v+.5,p.push(I.x,I.y),g++}for(let U=0;U<s;U++){let O=E+U,T=w+U;_===!0?h.push(T,T+1,O):h.push(T+1,T,O),A+=3}l.addGroup(d,A,_===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},us=class i extends wn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,c=new le;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends hr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var oo=new H,Nc=new gh,Fc=new gh,kc=new gh,To=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),l=oo);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Nc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),Fc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),kc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Fc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),kc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Nc.calc(c),Fc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function mp(i,t){let e=1-i;return e*e*t}function gp(i,t){return 2*(1-i)*i*t}function xp(i,t){return i*i*t}function Or(i,t,e,n){return mp(i,t)+gp(i,e)+xp(i,n)}function yp(i,t){let e=1-i;return e*e*e*t}function vp(i,t){let e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function bp(i,t){return i*i*i*t}function Br(i,t,e,n,s){return yp(i,t)+vp(i,e)+_p(i,n)+bp(i,s)}var na=class extends Un{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Un{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Un{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Un{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Un{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Un{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cu(o,c.x,l.x,h.x,f.x),Cu(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:To,CubicBezierCurve:na,CubicBezierCurve3:Ao,EllipseCurve:hr,LineCurve:ia,LineCurve3:Ro,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Co,SplineCurve:ra}),Io=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Iu[s.type]().fromJSON(s))}return this}},fs=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new hr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ur=class extends fs{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fs().fromJSON(s))}return this}};function Mp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ap(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return aa(r,a,e,o,c,l,0),a}function Rf(i,t,e,n,s){let r;if(s===zp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(la(r),r=r.next),r}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?wp(i,n,s,r):Sp(i)){t.push(c.i,i.i,l.i),la(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ep(ds(i),t),aa(i,t,e,n,s,r,2)):a===2&&Tp(i,t,e,n,s,r):aa(ds(i),t,e,n,s,r,1);break}}}function Sp(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&zr(s,o,r,c,a,l,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),g=Math.min(h,f,u),x=Math.max(o,c,l),m=Math.max(h,f,u),d=Gc(p,g,t,e,n),M=Gc(x,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=d&&_&&_.z<=M;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&zr(o,h,c,f,l,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&zr(o,h,c,f,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&zr(o,h,c,f,l,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&zr(o,h,c,f,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ep(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fr(n,s)&&If(n,e,e.next,s)&&oa(n,s)&&oa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return ds(e)}function Tp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Np(a,o)){let c=Pf(a,o);a=ds(a,a.next),c=ds(c,c.next),aa(a,t,e,n,s,r,0),aa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ap(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Rf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Up(l))}s.sort(Rp);for(let r=0;r<s.length;r++)e=Cp(s[r],e);return e}function Rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Cp(i,t){let e=Ip(i,t);if(!e)return t;let n=Pf(e,i);return ds(n,n.next),ds(e,e.next)}function Ip(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(fr(i,e))return e;do{if(fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Cf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);oa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Pp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Pp(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Lp(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function Np(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fp(i,t)&&(oa(i,t)&&oa(t,i)&&kp(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||fr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=co(Ue(i,t,e)),r=co(Ue(i,t,n)),a=co(Ue(e,n,i)),o=co(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function Fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=qc(i.i,i.x,i.y),n=qc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=qc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xc=class{static triangulate(t,e,n=2){return Mp(t,e,n)}},er=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Du(n,t);let a=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Du(n,e[c]);let o=Xc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ca=class i extends Ie{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new H,u=new ut,p=new H,g=new H,x=new H,m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let M=0;M<=e;M++){let b=n+M*h*s,_=Math.sin(b),E=Math.cos(b);for(let I=0;I<=t.length-1;I++){f.x=t[I].x*_,f.y=t[I].y,f.z=t[I].x*E,a.push(f.x,f.y,f.z),u.x=M/e,u.y=I/(t.length-1),o.push(u.x,u.y);let D=c[3*I+0]*_,A=c[3*I+1],y=c[3*I+0]*E;l.push(D,A,y)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,E=_,I=_+t.length,D=_+t.length+1,A=_+1;r.push(E,I,A),r.push(D,A,I)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let M=d*u-a;for(let b=0;b<l;b++){let _=b*f-r;g.push(_,-M,0),x.push(0,0,1),m.push(b/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){let b=M+l*d,_=M+l*(d+1),E=M+1+l*(d+1),I=M+1+l*d;p.push(b,_,I),p.push(_,E,I)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ha=class i extends Ie{constructor(t=new ur([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function l(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;er.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let M=g[m];er.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=er.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,d=x.length;m<d;m++){let M=x[m],b=M[0]+f,_=M[1]+f,E=M[2]+f;n.push(b,_,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Op(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Op(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var En=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new H,u=new H,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let M=[],b=d/n,_=0;d===0&&a===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let I=E/e;f.x=-t*Math.cos(s+I*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+I*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(I+_,1-b),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let b=h[d][M+1],_=h[d][M],E=h[d+1][M],I=h[d+1][M+1];(d!==0||a>0)&&p.push(b,_,I),(d!==n-1||c<Math.PI)&&p.push(_,E,I)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ps=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new H,f=new H,u=new H;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(x,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pe=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dr=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,o=2*e-n;break;case Vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:a=t,c=2*n-e;break;case Vc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+M*a[l+E]+b*a[c+E]+_*a[f+E];return r}},Do=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Uo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case go:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Bp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=go;var Oi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Hr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="color";var Fo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="number";var ko=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ua=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Hr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="vector";var Oo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lf=new Oo,Bo=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fa=class extends gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new le,Uu=new H,Nu=new H,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$c=class extends da{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Gr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},pr=class extends gs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $c}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Fu=new le,kr=new H,Oc=new H,Yc=class extends da{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(kr),Oc.copy(n.position),Oc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oc),n.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,n.coordinateSystem,n.reversedDepth)}},pa=class extends gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xs=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends da{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ga=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ho=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xh="\\[\\]\\.:\\/",Hp=new RegExp("["+xh+"]","g"),yh="[^"+xh+"]",Vp="[^"+xh.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",yh),Gp=/(WCOD+)?/.source.replace("WCOD",Vp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),$p=new RegExp("^"+Wp+Gp+qp+Xp+"$"),Yp=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Kc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);function vh(i,t,e,n){let s=Zp(n);switch(e){case lh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case al:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case Jn:case sh:return{byteLength:1,components:1};case mr:case rh:case Vi:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case ai:case jo:case Fn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:om,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:xm,color_pars_fragment:ym,color_pars_vertex:vm,color_vertex:_m,common:bm,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Em,emissivemap_fragment:Tm,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Im,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Gm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:km,fog_pars_fragment:zm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Xm,lights_phong_fragment:$m,lights_phong_pars_fragment:Ym,lights_physical_fragment:Zm,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:jm,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:y0,normal_vertex:v0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:I0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:k0,skinning_pars_vertex:z0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:W0,tonemapping_pars_fragment:G0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:$0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:K0,background_vert:J0,background_frag:Q0,backgroundCube_vert:j0,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:ag,equirect_vert:og,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:yg,meshphong_vert:vg,meshphong_frag:_g,meshphysical_vert:bg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:wg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Ig},yt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},oi={basic:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:fn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:fn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:fn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:fn([yt.points,yt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:fn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:fn([yt.common,yt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:fn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:fn([yt.sprite,yt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:fn([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:fn([yt.lights,yt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};oi.physical={uniforms:fn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Fl={r:0,b:0,g:0},bs=new sn,Pg=new le;function Lg(i,t,e,n,s,r,a){let o=new qt(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,E=g(b);E===null?d(o,c):E&&E.isColor&&(d(E,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===xa)?(h===void 0&&(h=new Zt(new Qe(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:_s(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(_.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(bs)),h.material.toneMapped=me.getTransfer(E.colorSpace)!==_e,(f!==E||u!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Zt(new rn(2,2),new un({name:"BackgroundMaterial",uniforms:_s(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(E.colorSpace)!==_e,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,u=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,_){b.getRGB(Fl,mh(i)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(o,c)},render:x,addToRenderList:m,dispose:M}}function Dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,w,U,O,T){let L=!1,N=f(O,U,w);r!==N&&(r=N,l(r.object)),L=p(v,O,U,T),L&&g(v,O,U,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,_(v,w,U,O),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,w,U){let O=U.wireframe===!0,T=n[v.id];T===void 0&&(T={},n[v.id]=T);let L=T[w.id];L===void 0&&(L={},T[w.id]=L);let N=L[O];return N===void 0&&(N=u(c()),L[O]=N),N}function u(v){let w=[],U=[],O=[];for(let T=0;T<e;T++)w[T]=0,U[T]=0,O[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,w,U,O){let T=r.attributes,L=w.attributes,N=0,W=U.getAttributes();for(let V in W)if(W[V].location>=0){let S=T[V],R=L[V];if(R===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(R=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(R=v.instanceColor)),S===void 0||S.attribute!==R||R&&S.data!==R.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(v,w,U,O){let T={},L=w.attributes,N=0,W=U.getAttributes();for(let V in W)if(W[V].location>=0){let S=L[V];S===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(S=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(S=v.instanceColor));let R={};R.attribute=S,S&&S.data&&(R.data=S.data),T[V]=R,N++}r.attributes=T,r.attributesNum=N,r.index=O}function x(){let v=r.newAttributes;for(let w=0,U=v.length;w<U;w++)v[w]=0}function m(v){d(v,0)}function d(v,w){let U=r.newAttributes,O=r.enabledAttributes,T=r.attributeDivisors;U[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),T[v]!==w&&(i.vertexAttribDivisor(v,w),T[v]=w)}function M(){let v=r.newAttributes,w=r.enabledAttributes;for(let U=0,O=w.length;U<O;U++)w[U]!==v[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function b(v,w,U,O,T,L,N){N===!0?i.vertexAttribIPointer(v,w,U,T,L):i.vertexAttribPointer(v,w,U,O,T,L)}function _(v,w,U,O){x();let T=O.attributes,L=U.getAttributes(),N=w.defaultAttributeValues;for(let W in L){let V=L[W];if(V.location>=0){let Y=T[W];if(Y===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let S=Y.normalized,R=Y.itemSize,F=t.get(Y);if(F===void 0)continue;let X=F.buffer,K=F.type,Q=F.bytesPerElement,G=K===i.INT||K===i.UNSIGNED_INT||Y.gpuType===jo;if(Y.isInterleavedBufferAttribute){let k=Y.data,st=k.stride,ft=Y.offset;if(k.isInstancedInterleavedBuffer){for(let lt=0;lt<V.locationSize;lt++)d(V.location+lt,k.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let lt=0;lt<V.locationSize;lt++)b(V.location+lt,R/V.locationSize,K,S,st*Q,(ft+R/V.locationSize*lt)*Q,G)}else{if(Y.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)d(V.location+k,Y.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let k=0;k<V.locationSize;k++)m(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,X);for(let k=0;k<V.locationSize;k++)b(V.location+k,R/V.locationSize,K,S,R*Q,R/V.locationSize*k*Q,G)}}else if(N!==void 0){let S=N[W];if(S!==void 0)switch(S.length){case 2:i.vertexAttrib2fv(V.location,S);break;case 3:i.vertexAttrib3fv(V.location,S);break;case 4:i.vertexAttrib4fv(V.location,S);break;default:i.vertexAttrib1fv(V.location,S)}}}}M()}function E(){A();for(let v in n){let w=n[v];for(let U in w){let O=w[U];for(let T in O)h(O[T].object),delete O[T];delete w[U]}delete n[v]}}function I(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let U in w){let O=w[U];for(let T in O)h(O[T].object),delete O[T];delete w[U]}delete n[v.id]}function D(v){for(let w in n){let U=n[w];if(U[v.id]===void 0)continue;let O=U[v.id];for(let T in O)h(O[T].object),delete O[T];delete U[v.id]}}function A(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Tn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let A=D===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Jn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Fn&&!A)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:I}}function Fg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,b=M*4,_=d.clippingState||null;c.value=_,_=h(g,u,b,p);for(let E=0;E!==b;++E)_[E]=e[E];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=p;b!==x;++b,_+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(i){let t=new WeakMap;function e(a,o){return o===Ko?a.mapping=ys:o===Jo&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ko||o===Jo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new So(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vr=4,Df=[.125,.215,.35,.446,.526,.582],ws=20,_h=new xs,Uf=new qt,bh=null,Mh=0,Sh=0,wh=!1,Ss=(1+Math.sqrt(5))/2,yr=1/Ss,Nf=[new H(-Ss,yr,0),new H(Ss,yr,0),new H(-yr,0,Ss),new H(yr,0,Ss),new H(0,Ss,-yr),new H(0,Ss,yr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],zg=new H,br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zg}=r;bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bh,Mh,Sh),this._renderer.xr.enabled=wh,t.scissorTest=!1,kl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Vi,format:Tn,colorSpace:os,depthBuffer:!1},s=Ff(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,_h)}_sceneToCubeUV(t,e,n,s,r){let c=new Je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Uf),f.toneMapping=Kn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new We({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new Zt(new Qe,x),d=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,d=!0):(x.color.copy(Uf),d=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;kl(s,_*E,b>2?E:0,E,E),f.setRenderTarget(s),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ys||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;kl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_h)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nf[(s-r-1)%Nf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Zt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ws-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ws;m>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let d=[],M=0;for(let D=0;D<ws;++D){let A=D/x,y=Math.exp(-A*A/2);d.push(y),D===0?M+=y:D<m&&(M+=2*y)}for(let D=0;D<d.length;D++)d[D]=d[D]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let _=this._sizeLods[s],E=3*_*(s>b-vr?s-b+vr:0),I=4*(this._cubeSize-_);kl(e,E,I,3*_,2*_),c.setRenderTarget(e),c.render(f,_h)}};function Og(i){let t=[],e=[],n=[],s=i,r=i-vr+1+Df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-vr?c=Df[a-i+vr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,M=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let I=0;I<p;I++){let D=I%3*2/3-1,A=I>2?0:-1,y=[D,A,0,D+2/3,A,0,D+2/3,A+1,0,D,A,0,D+2/3,A+1,0,D,A+1,0];M.set(y,x*g*I),b.set(u,m*g*I);let v=[I,I,I,I,I,I];_.set(v,d*g*I)}let E=new Ie;E.setAttribute("position",new nn(M,x)),E.setAttribute("uv",new nn(b,m)),E.setAttribute("faceIndex",new nn(_,d)),t.push(E),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ff(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){let n=new Float32Array(ws),s=new H(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function kf(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function zf(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function Hg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ko||c===Jo,h=c===ys||c===vs;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new br(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new br(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let b=0,_=M.length;b<_;b+=3){let E=M[b+0],I=M[b+1],D=M[b+2];u.push(E,I,I,D,D,E)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let E=b+0,I=b+1,D=b+2;u.push(E,I,I,D,D,E)}}else return;let m=new(ph(u)?Zr:Yr)(u,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Gg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function f(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*x[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let y=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let I=new Float32Array(_*E*4*f),D=new Xr(I,_,E,f);D.type=Fn,D.needsUpdate=!0;let A=b*4;for(let v=0;v<f;v++){let w=m[v],U=d[v],O=M[v],T=_*E*4*v;for(let L=0;L<w.count;L++){let N=L*A;p===!0&&(s.fromBufferAttribute(w,L),I[T+N+0]=s.x,I[T+N+1]=s.y,I[T+N+2]=s.z,I[T+N+3]=0),g===!0&&(s.fromBufferAttribute(U,L),I[T+N+4]=s.x,I[T+N+5]=s.y,I[T+N+6]=s.z,I[T+N+7]=0),x===!0&&(s.fromBufferAttribute(O,L),I[T+N+8]=s.x,I[T+N+9]=s.y,I[T+N+10]=s.z,I[T+N+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:D,size:new ut(_,E)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var id=new _n,Of=new hs(1,1),sd=new Xr,rd=new _o,ad=new Jr,Bf=[],Hf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),Gf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),$e(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),$e(e,n)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),$e(e,n)}}function e1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function r1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Of.compareFunction=fh,r=Of):r=id,e.setTexture2D(t||r,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ad,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function d1(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Kg;case 35666:return Jg;case 35674:return Qg;case 35675:return jg;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,t){i.uniform1fv(this.addr,t)}function m1(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function g1(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function x1(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function y1(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _1(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b1(i,t){i.uniform1iv(this.addr,t)}function M1(i,t){i.uniform2iv(this.addr,t)}function S1(i,t){i.uniform3iv(this.addr,t)}function w1(i,t){i.uniform4iv(this.addr,t)}function E1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function A1(i,t){i.uniform3uiv(this.addr,t)}function R1(i,t){i.uniform4uiv(this.addr,t)}function C1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||id,r[a])}function I1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rd,r[a])}function P1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ad,r[a])}function L1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sd,r[a])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return y1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return b1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D1(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function U1(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qf(e,l===void 0?new Th(o,i,t):new Ah(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rh(o),qf(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);U1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N1=37297,F1=0;function k1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $f=new Xt;function z1(i){me._getMatrix($f,me.workingColorSpace,i);let t=`mat3( ${$f.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k1(i.getShaderSource(t),o)}else return r}function O1(i,t){let e=z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B1(i,t){let e;switch(t){case af:e="Linear";break;case of:e="Reinhard";break;case lf:e="Cineon";break;case cf:e="ACESFilmic";break;case uf:e="AgX";break;case ff:e="Neutral";break;case hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new H;function H1(){me.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function W1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sa(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(q1,$1)}var X1=new Map;function $1(i,t){let e=Kt[t];if(e===void 0){let n=X1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ch(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(Y1,Z1)}function Z1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function K1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function J1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case vs:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function j1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:t="ENVMAP_BLENDING_MULTIPLY";break;case sf:t="ENVMAP_BLENDING_MIX";break;case rf:t="ENVMAP_BLENDING_ADD";break}return t}function tx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=K1(e),l=J1(e),h=Q1(e),f=j1(e),u=tx(e),p=V1(e),g=W1(r),x=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sa).join(`
`),d.length>0&&(d+=`
`)):(m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),d=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,O1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Ch(a),a=Zf(a,e),a=Kf(a,e),o=Ch(o),o=Zf(o,e),o=Kf(o,e),a=Jf(a),o=Jf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=M+m+a,_=M+d+o,E=Xf(s,s.VERTEX_SHADER,b),I=Xf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",T=s.getShaderInfoLog(I)||"",L=U.trim(),N=O.trim(),W=T.trim(),V=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,I);else{let S=Yf(s,E,"vertex"),R=Yf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+S+`
`+R)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||W==="")&&(Y=!1);Y&&(w.diagnostics={runnable:V,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(E),s.deleteShader(I),A=new _r(s,x),y=G1(s,x)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,N1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=I,this}var nx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};function ix(i,t,e,n,s,r,a){let o=new $r,c=new Ih,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,v,w,U,O){let T=U.fog,L=O.geometry,N=y.isMeshStandardMaterial?U.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),V=W&&W.mapping===xa?W.image.height:null,Y=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let S=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,R=S!==void 0?S.length:0,F=0;L.morphAttributes.position!==void 0&&(F=1),L.morphAttributes.normal!==void 0&&(F=2),L.morphAttributes.color!==void 0&&(F=3);let X,K,Q,G;if(Y){let ye=oi[Y];X=ye.vertexShader,K=ye.fragmentShader}else X=y.vertexShader,K=y.fragmentShader,c.update(y),Q=c.getVertexShaderID(y),G=c.getFragmentShaderID(y);let k=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ft=O.isInstancedMesh===!0,lt=O.isBatchedMesh===!0,Mt=!!y.map,ie=!!y.matcap,B=!!W,Bt=!!y.aoMap,gt=!!y.lightMap,Et=!!y.bumpMap,xt=!!y.normalMap,re=!!y.displacementMap,It=!!y.emissiveMap,ee=!!y.metalnessMap,Ze=!!y.roughnessMap,Oe=y.anisotropy>0,z=y.clearcoat>0,C=y.dispersion>0,J=y.iridescence>0,nt=y.sheen>0,rt=y.transmission>0,et=Oe&&!!y.anisotropyMap,Nt=z&&!!y.clearcoatMap,pt=z&&!!y.clearcoatNormalMap,Pt=z&&!!y.clearcoatRoughnessMap,Lt=J&&!!y.iridescenceMap,ct=J&&!!y.iridescenceThicknessMap,bt=nt&&!!y.sheenColorMap,Vt=nt&&!!y.sheenRoughnessMap,Dt=!!y.specularMap,vt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,q=rt&&!!y.transmissionMap,ht=rt&&!!y.thicknessMap,mt=!!y.gradientMap,At=!!y.alphaMap,at=y.alphaTest>0,it=!!y.alphaHash,Ct=!!y.extensions,Yt=Kn;y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let Te={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:K,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:lt,batchingColor:lt&&O._colorsTexture!==null,instancing:ft,instancingColor:ft&&O.instanceColor!==null,instancingMorph:ft&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:os,alphaToCoverage:!!y.alphaToCoverage,map:Mt,matcap:ie,envMap:B,envMapMode:B&&W.mapping,envMapCubeUVHeight:V,aoMap:Bt,lightMap:gt,bumpMap:Et,normalMap:xt,displacementMap:u&&re,emissiveMap:It,normalMapObjectSpace:xt&&y.normalMapType===mf,normalMapTangentSpace:xt&&y.normalMapType===uh,metalnessMap:ee,roughnessMap:Ze,anisotropy:Oe,anisotropyMap:et,clearcoat:z,clearcoatMap:Nt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Pt,dispersion:C,iridescence:J,iridescenceMap:Lt,iridescenceThicknessMap:ct,sheen:nt,sheenColorMap:bt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:vt,specularIntensityMap:Jt,transmission:rt,transmissionMap:q,thicknessMap:ht,gradientMap:mt,opaque:y.transparent===!1&&y.blending===rs&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:at,alphaHash:it,combine:y.combine,mapUv:Mt&&x(y.map.channel),aoMapUv:Bt&&x(y.aoMap.channel),lightMapUv:gt&&x(y.lightMap.channel),bumpMapUv:Et&&x(y.bumpMap.channel),normalMapUv:xt&&x(y.normalMap.channel),displacementMapUv:re&&x(y.displacementMap.channel),emissiveMapUv:It&&x(y.emissiveMap.channel),metalnessMapUv:ee&&x(y.metalnessMap.channel),roughnessMapUv:Ze&&x(y.roughnessMap.channel),anisotropyMapUv:et&&x(y.anisotropyMap.channel),clearcoatMapUv:Nt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(y.sheenRoughnessMap.channel),specularMapUv:Dt&&x(y.specularMap.channel),specularColorMapUv:vt&&x(y.specularColorMap.channel),specularIntensityMapUv:Jt&&x(y.specularIntensityMap.channel),transmissionMapUv:q&&x(y.transmissionMap.channel),thicknessMapUv:ht&&x(y.thicknessMap.channel),alphaMapUv:At&&x(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||Oe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(Mt||At),fog:!!T,useFog:y.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:O.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:F,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Mt&&y.map.isVideoTexture===!0&&me.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:It&&y.emissiveMap.isVideoTexture===!0&&me.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ne,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function d(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)v.push(w),v.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let v=g[y.type],w;if(v){let U=oi[v];w=Tf.clone(U.uniforms)}else w=y.uniforms;return w}function E(y,v){let w;for(let U=0,O=h.length;U<O;U++){let T=h[U];if(T.cacheKey===v){w=T,++w.usedTimes;break}}return w===void 0&&(w=new ex(i,v,y,r),h.push(w)),w}function I(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function D(y){c.remove(y)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:A}}function sx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,g,x,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||rx),n.length>1&&n.sort(u||jf),s.length>1&&s.sort(u||jf)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new qt};break;case"SpotLight":e={position:new H,direction:new H,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cx=0;function hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ux(i){let t=new ox,e=lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new le,a=new le;function o(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,M=0,b=0,_=0,E=0,I=0,D=0;l.sort(hx);for(let y=0,v=l.length;y<v;y++){let w=l[y],U=w.color,O=w.intensity,T=w.distance,L=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*O,f+=U.g*O,u+=U.b*O;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],O);D++}else if(w.isDirectionalLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let W=w.shadow,V=e.get(w);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=w.shadow.matrix,M++}n.directional[p]=N,p++}else if(w.isSpotLight){let N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=T,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[x]=N;let W=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,W.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[x]=W.matrix,w.castShadow){let V=e.get(w);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=L,_++}x++}else if(w.isRectAreaLight){let N=t.get(w);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=N,m++}else if(w.isPointLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let W=w.shadow,V=e.get(w);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=N,g++}else if(w.isHemisphereLight){let N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(O),N.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[d]=N,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==M||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=M,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=D,n.version=cx++)}function c(l,h){let f=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let b=l[d];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function ed(i){let t=new ux(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function fx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(i,t,e){let n=new cr,s=new ut,r=new ut,a=new xe,o=new dr({depthPacking:Ul}),c=new Po,l={},h=e.maxTextureSize,f={[vi]:an,[an]:vi,[Ne]:Ne},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:dx,fragmentShader:px}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let d=this.type;this.render=function(I,D,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==ri&&this.type===ri,T=d===ri&&this.type!==ri;for(let L=0,N=I.length;L<N;L++){let W=I[L],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Y=V.getFrameExtents();if(s.multiply(Y),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y)),V.map===null||O===!0||T===!0){let R=this.type!==ri?{minFilter:Mn,magFilter:Mn}:{};V.map!==null&&V.map.dispose(),V.map=new hn(s.x,s.y,R),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let S=V.getViewportCount();for(let R=0;R<S;R++){let F=V.getViewport(R);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),U.viewport(a),V.updateMatrices(W,R),n=V.getFrustum(),_(D,A,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===ri&&M(V,A),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,w)};function M(I,D){let A=t.update(x);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,A,u,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,A,p,x,null)}function b(I,D,A,y){let v=null,w=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(w!==void 0)v=w;else if(v=A.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let U=v.uuid,O=D.uuid,T=l[U];T===void 0&&(T={},l[U]=T);let L=T[O];L===void 0&&(L=v.clone(),T[O]=L,D.addEventListener("dispose",E)),v=L}if(v.visible=D.visible,v.wireframe=D.wireframe,y===ri?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:f[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=A}return v}function _(I,D,A,y,v){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&v===ri)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let O=t.update(I),T=I.material;if(Array.isArray(T)){let L=O.groups;for(let N=0,W=L.length;N<W;N++){let V=L[N],Y=T[V.materialIndex];if(Y&&Y.visible){let S=b(I,Y,y,v);I.onBeforeShadow(i,I,D,A,O,S,V),i.renderBufferDirect(A,null,O,S,I,V),I.onAfterShadow(i,I,D,A,O,S,V)}}}else if(T.visible){let L=b(I,T,y,v);I.onBeforeShadow(i,I,D,A,O,L,null),i.renderBufferDirect(A,null,O,L,I,null),I.onAfterShadow(i,I,D,A,O,L,null)}}let U=I.children;for(let O=0,T=U.length;O<T;O++)_(U[O],D,A,y,v)}function E(I){I.target.removeEventListener("dispose",E);for(let A in l){let y=l[A],v=I.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var gx={[Wo]:Go,[qo]:Yo,[Xo]:Zo,[as]:$o,[Go]:Wo,[Yo]:qo,[Zo]:Xo,[$o]:as};function xx(i,t){function e(){let q=!1,ht=new xe,mt=null,At=new xe(0,0,0,0);return{setMask:function(at){mt!==at&&!q&&(i.colorMask(at,at,at,at),mt=at)},setLocked:function(at){q=at},setClear:function(at,it,Ct,Yt,Te){Te===!0&&(at*=Yt,it*=Yt,Ct*=Yt),ht.set(at,it,Ct,Yt),At.equals(ht)===!1&&(i.clearColor(at,it,Ct,Yt),At.copy(ht))},reset:function(){q=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let q=!1,ht=!1,mt=null,At=null,at=null;return{setReversed:function(it){if(ht!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ht=it;let Yt=at;at=null,this.setClear(Yt)}},getReversed:function(){return ht},setTest:function(it){it?k(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(it){mt!==it&&!q&&(i.depthMask(it),mt=it)},setFunc:function(it){if(ht&&(it=gx[it]),At!==it){switch(it){case Wo:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=it}},setLocked:function(it){q=it},setClear:function(it){at!==it&&(ht&&(it=1-it),i.clearDepth(it),at=it)},reset:function(){q=!1,mt=null,At=null,at=null,ht=!1}}}function s(){let q=!1,ht=null,mt=null,At=null,at=null,it=null,Ct=null,Yt=null,Te=null;return{setTest:function(ye){q||(ye?k(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ye){ht!==ye&&!q&&(i.stencilMask(ye),ht=ye)},setFunc:function(ye,hi,ei){(mt!==ye||At!==hi||at!==ei)&&(i.stencilFunc(ye,hi,ei),mt=ye,At=hi,at=ei)},setOp:function(ye,hi,ei){(it!==ye||Ct!==hi||Yt!==ei)&&(i.stencilOp(ye,hi,ei),it=ye,Ct=hi,Yt=ei)},setLocked:function(ye){q=ye},setClear:function(ye){Te!==ye&&(i.clearStencil(ye),Te=ye)},reset:function(){q=!1,ht=null,mt=null,At=null,at=null,it=null,Ct=null,Yt=null,Te=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,M=null,b=null,_=null,E=null,I=null,D=new qt(0,0,0),A=0,y=!1,v=null,w=null,U=null,O=null,T=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=W>=2);let Y=null,S={},R=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),X=new xe().fromArray(R),K=new xe().fromArray(F);function Q(q,ht,mt,At){let at=new Uint8Array(4),it=i.createTexture();i.bindTexture(q,it),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<mt;Ct++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(ht+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return it}let G={};G[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(as),Et(!1),xt(Jc),k(i.CULL_FACE),Bt(Ei);function k(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function st(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function ft(q,ht){return f[q]!==ht?(i.bindFramebuffer(q,ht),f[q]=ht,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function lt(q,ht){let mt=p,At=!1;if(q){mt=u.get(ht),mt===void 0&&(mt=[],u.set(ht,mt));let at=q.textures;if(mt.length!==at.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Ct=at.length;it<Ct;it++)mt[it]=i.COLOR_ATTACHMENT0+it;mt.length=at.length,At=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,At=!0);At&&i.drawBuffers(mt)}function Mt(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let ie={[ki]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};ie[Vu]=i.MIN,ie[Wu]=i.MAX;let B={[Gu]:i.ZERO,[qu]:i.ONE,[Xu]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(q,ht,mt,At,at,it,Ct,Yt,Te,ye){if(q===Ei){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),q!==Ou){if(q!==m||ye!==y){if((d!==ki||_!==ki)&&(i.blendEquation(i.FUNC_ADD),d=ki,_=ki),ye)switch(q){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,b=null,E=null,I=null,D.set(0,0,0),A=0,m=q,y=ye}return}at=at||ht,it=it||mt,Ct=Ct||At,(ht!==d||at!==_)&&(i.blendEquationSeparate(ie[ht],ie[at]),d=ht,_=at),(mt!==M||At!==b||it!==E||Ct!==I)&&(i.blendFuncSeparate(B[mt],B[At],B[it],B[Ct]),M=mt,b=At,E=it,I=Ct),(Yt.equals(D)===!1||Te!==A)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Te),D.copy(Yt),A=Te),m=q,y=!1}function gt(q,ht){q.side===Ne?st(i.CULL_FACE):k(i.CULL_FACE);let mt=q.side===an;ht&&(mt=!mt),Et(mt),q.blending===rs&&q.transparent===!1?Bt(Ei):Bt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let At=q.stencilWrite;o.setTest(At),At&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),It(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(q){v!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),v=q)}function xt(q){q!==ku?(k(i.CULL_FACE),q!==w&&(q===Jc?i.cullFace(i.BACK):q===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),w=q}function re(q){q!==U&&(N&&i.lineWidth(q),U=q)}function It(q,ht,mt){q?(k(i.POLYGON_OFFSET_FILL),(O!==ht||T!==mt)&&(i.polygonOffset(ht,mt),O=ht,T=mt)):st(i.POLYGON_OFFSET_FILL)}function ee(q){q?k(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Ze(q){q===void 0&&(q=i.TEXTURE0+L-1),Y!==q&&(i.activeTexture(q),Y=q)}function Oe(q,ht,mt){mt===void 0&&(Y===null?mt=i.TEXTURE0+L-1:mt=Y);let At=S[mt];At===void 0&&(At={type:void 0,texture:void 0},S[mt]=At),(At.type!==q||At.texture!==ht)&&(Y!==mt&&(i.activeTexture(mt),Y=mt),i.bindTexture(q,ht||G[q]),At.type=q,At.texture=ht)}function z(){let q=S[Y];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function rt(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ct(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(q){X.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),X.copy(q))}function Vt(q){K.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function Dt(q,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let At=mt.get(q);At===void 0&&(At=i.getUniformBlockIndex(ht,q.name),mt.set(q,At))}function vt(q,ht){let At=l.get(ht).get(q);c.get(ht)!==At&&(i.uniformBlockBinding(ht,At,q.__bindingPointIndex),c.set(ht,At))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,S={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,M=null,b=null,_=null,E=null,I=null,D=new qt(0,0,0),A=0,y=!1,v=null,w=null,U=null,O=null,T=null,X.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:st,bindFramebuffer:ft,drawBuffers:lt,useProgram:Mt,setBlending:Bt,setMaterial:gt,setFlipSided:Et,setCullFace:xt,setLineWidth:re,setPolygonOffset:It,setScissorTest:ee,activeTexture:Ze,bindTexture:Oe,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:Lt,texImage3D:ct,updateUBOMapping:Dt,uniformBlockBinding:vt,texStorage2D:pt,texStorage3D:Pt,texSubImage2D:nt,texSubImage3D:rt,compressedTexSubImage2D:et,compressedTexSubImage3D:Nt,scissor:bt,viewport:Vt,reset:Jt}}function yx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,C){return p?new OffscreenCanvas(z,C):qr("canvas")}function x(z,C,J){let nt=1,rt=Oe(z);if((rt.width>J||rt.height>J)&&(nt=J/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let et=Math.floor(nt*rt.width),Nt=Math.floor(nt*rt.height);f===void 0&&(f=g(et,Nt));let pt=C?g(et,Nt):f;return pt.width=et,pt.height=Nt,pt.getContext("2d").drawImage(z,0,0,et,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Nt+")."),pt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),z;return z}function m(z){return z.generateMipmaps}function d(z){i.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,C,J,nt,rt=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let et=C;if(C===i.RED&&(J===i.FLOAT&&(et=i.R32F),J===i.HALF_FLOAT&&(et=i.R16F),J===i.UNSIGNED_BYTE&&(et=i.R8)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(et=i.R8UI),J===i.UNSIGNED_SHORT&&(et=i.R16UI),J===i.UNSIGNED_INT&&(et=i.R32UI),J===i.BYTE&&(et=i.R8I),J===i.SHORT&&(et=i.R16I),J===i.INT&&(et=i.R32I)),C===i.RG&&(J===i.FLOAT&&(et=i.RG32F),J===i.HALF_FLOAT&&(et=i.RG16F),J===i.UNSIGNED_BYTE&&(et=i.RG8)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(et=i.RG8UI),J===i.UNSIGNED_SHORT&&(et=i.RG16UI),J===i.UNSIGNED_INT&&(et=i.RG32UI),J===i.BYTE&&(et=i.RG8I),J===i.SHORT&&(et=i.RG16I),J===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(et=i.RGB8UI),J===i.UNSIGNED_SHORT&&(et=i.RGB16UI),J===i.UNSIGNED_INT&&(et=i.RGB32UI),J===i.BYTE&&(et=i.RGB8I),J===i.SHORT&&(et=i.RGB16I),J===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),J===i.UNSIGNED_INT&&(et=i.RGBA32UI),J===i.BYTE&&(et=i.RGBA8I),J===i.SHORT&&(et=i.RGBA16I),J===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){let Nt=rt?Vr:me.getTransfer(nt);J===i.FLOAT&&(et=i.RGBA32F),J===i.HALF_FLOAT&&(et=i.RGBA16F),J===i.UNSIGNED_BYTE&&(et=Nt===_e?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(z,C){let J;return z?C===null||C===ai||C===gr?J=i.DEPTH24_STENCIL8:C===Fn?J=i.DEPTH32F_STENCIL8:C===mr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ai||C===gr?J=i.DEPTH_COMPONENT24:C===Fn?J=i.DEPTH_COMPONENT32F:C===mr&&(J=i.DEPTH_COMPONENT16),J}function E(z,C){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Mn&&z.minFilter!==Sn?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function I(z){let C=z.target;C.removeEventListener("dispose",I),A(C),C.isVideoTexture&&h.delete(C)}function D(z){let C=z.target;C.removeEventListener("dispose",D),v(C)}function A(z){let C=n.get(z);if(C.__webglInit===void 0)return;let J=z.source,nt=u.get(J);if(nt){let rt=nt[C.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(z),Object.keys(nt).length===0&&u.delete(J)}n.remove(z)}function y(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let J=z.source,nt=u.get(J);delete nt[C.__cacheKey],a.memory.textures--}function v(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let rt=0;rt<C.__webglFramebuffer[nt].length;rt++)i.deleteFramebuffer(C.__webglFramebuffer[nt][rt]);else i.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)i.deleteFramebuffer(C.__webglFramebuffer[nt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=z.textures;for(let nt=0,rt=J.length;nt<rt;nt++){let et=n.get(J[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(J[nt])}n.remove(z)}let w=0;function U(){w=0}function O(){let z=w;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),w+=1,z}function T(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function L(z,C){let J=n.get(z);if(z.isVideoTexture&&ee(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&J.__version!==z.version){let nt=z.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(J,z,C);return}}else z.isExternalTexture&&(J.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function N(z,C){let J=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){G(J,z,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function W(z,C){let J=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){G(J,z,C);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function V(z,C){let J=n.get(z);if(z.version>0&&J.__version!==z.version){k(J,z,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}let Y={[nr]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},S={[Mn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},R={[gf]:i.NEVER,[Mf]:i.ALWAYS,[xf]:i.LESS,[fh]:i.LEQUAL,[yf]:i.EQUAL,[bf]:i.GEQUAL,[vf]:i.GREATER,[_f]:i.NOTEQUAL};function F(z,C){if(C.type===Fn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Sn||C.magFilter===Qo||C.magFilter===ya||C.magFilter===Hi||C.minFilter===Sn||C.minFilter===Qo||C.minFilter===ya||C.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Y[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Y[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Y[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,S[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,S[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,R[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Mn||C.minFilter!==ya&&C.minFilter!==Hi||C.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function X(z,C){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",I));let nt=C.source,rt=u.get(nt);rt===void 0&&(rt={},u.set(nt,rt));let et=T(C);if(et!==z.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),rt[et].usedTimes++;let Nt=rt[z.__cacheKey];Nt!==void 0&&(rt[z.__cacheKey].usedTimes--,Nt.usedTimes===0&&y(C)),z.__cacheKey=et,z.__webglTexture=rt[et].texture}return J}function K(z,C,J){return Math.floor(Math.floor(z/J)/C)}function Q(z,C,J,nt){let et=z.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,J,nt,C.data);else{et.sort((ct,bt)=>ct.start-bt.start);let Nt=0;for(let ct=1;ct<et.length;ct++){let bt=et[Nt],Vt=et[ct],Dt=bt.start+bt.count,vt=K(Vt.start,C.width,4),Jt=K(bt.start,C.width,4);Vt.start<=Dt+1&&vt===Jt&&K(Vt.start+Vt.count-1,C.width,4)===vt?bt.count=Math.max(bt.count,Vt.start+Vt.count-bt.start):(++Nt,et[Nt]=Vt)}et.length=Nt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ct=0,bt=et.length;ct<bt;ct++){let Vt=et[ct],Dt=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),Jt=Dt%C.width,q=Math.floor(Dt/C.width),ht=vt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,Jt,q,ht,mt,J,nt,C.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function G(z,C,J){let nt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=i.TEXTURE_3D);let rt=X(z,C),et=C.source;e.bindTexture(nt,z.__webglTexture,i.TEXTURE0+J);let Nt=n.get(et);if(et.version!==Nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+J);let pt=me.getPrimaries(me.workingColorSpace),Pt=C.colorSpace===Qn?null:me.getPrimaries(C.colorSpace),Lt=C.colorSpace===Qn||pt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ct=x(C.image,!1,s.maxTextureSize);ct=Ze(C,ct);let bt=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),Dt=b(C.internalFormat,bt,Vt,C.colorSpace,C.isVideoTexture);F(nt,C);let vt,Jt=C.mipmaps,q=C.isVideoTexture!==!0,ht=Nt.__version===void 0||rt===!0,mt=et.dataReady,At=E(C,ct);if(C.isDepthTexture)Dt=_(C.format===xr,C.type),ht&&(q?e.texStorage2D(i.TEXTURE_2D,1,Dt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,bt,Vt,null));else if(C.isDataTexture)if(Jt.length>0){q&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Dt,Jt[0].width,Jt[0].height);for(let at=0,it=Jt.length;at<it;at++)vt=Jt[at],q?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,at,Dt,vt.width,vt.height,0,bt,Vt,vt.data);C.generateMipmaps=!1}else q?(ht&&e.texStorage2D(i.TEXTURE_2D,At,Dt,ct.width,ct.height),mt&&Q(C,ct,bt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Dt,ct.width,ct.height,0,bt,Vt,ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){q&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Dt,Jt[0].width,Jt[0].height,ct.depth);for(let at=0,it=Jt.length;at<it;at++)if(vt=Jt[at],C.format!==Tn)if(bt!==null)if(q){if(mt)if(C.layerUpdates.size>0){let Ct=vh(vt.width,vt.height,C.format,C.type);for(let Yt of C.layerUpdates){let Te=vt.data.subarray(Yt*Ct/vt.data.BYTES_PER_ELEMENT,(Yt+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Yt,vt.width,vt.height,1,bt,Te)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ct.depth,bt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Dt,vt.width,vt.height,ct.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ct.depth,bt,Vt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Dt,vt.width,vt.height,ct.depth,0,bt,Vt,vt.data)}else{q&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Dt,Jt[0].width,Jt[0].height);for(let at=0,it=Jt.length;at<it;at++)vt=Jt[at],C.format!==Tn?bt!==null?q?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,bt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,at,Dt,vt.width,vt.height,0,bt,Vt,vt.data)}else if(C.isDataArrayTexture)if(q){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Dt,ct.width,ct.height,ct.depth),mt)if(C.layerUpdates.size>0){let at=vh(ct.width,ct.height,C.format,C.type);for(let it of C.layerUpdates){let Ct=ct.data.subarray(it*at/ct.data.BYTES_PER_ELEMENT,(it+1)*at/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,bt,Vt,Ct)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,bt,Vt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ct.width,ct.height,ct.depth,0,bt,Vt,ct.data);else if(C.isData3DTexture)q?(ht&&e.texStorage3D(i.TEXTURE_3D,At,Dt,ct.width,ct.height,ct.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,bt,Vt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ct.width,ct.height,ct.depth,0,bt,Vt,ct.data);else if(C.isFramebufferTexture){if(ht)if(q)e.texStorage2D(i.TEXTURE_2D,At,Dt,ct.width,ct.height);else{let at=ct.width,it=ct.height;for(let Ct=0;Ct<At;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Dt,at,it,0,bt,Vt,null),at>>=1,it>>=1}}else if(Jt.length>0){if(q&&ht){let at=Oe(Jt[0]);e.texStorage2D(i.TEXTURE_2D,At,Dt,at.width,at.height)}for(let at=0,it=Jt.length;at<it;at++)vt=Jt[at],q?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,bt,Vt,vt):e.texImage2D(i.TEXTURE_2D,at,Dt,bt,Vt,vt);C.generateMipmaps=!1}else if(q){if(ht){let at=Oe(ct);e.texStorage2D(i.TEXTURE_2D,At,Dt,at.width,at.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Vt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Dt,bt,Vt,ct);m(C)&&d(nt),Nt.__version=et.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function k(z,C,J){if(C.image.length!==6)return;let nt=X(z,C),rt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+J);let et=n.get(rt);if(rt.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+J);let Nt=me.getPrimaries(me.workingColorSpace),pt=C.colorSpace===Qn?null:me.getPrimaries(C.colorSpace),Pt=C.colorSpace===Qn||Nt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,bt=[];for(let it=0;it<6;it++)!Lt&&!ct?bt[it]=x(C.image[it],!0,s.maxCubemapSize):bt[it]=ct?C.image[it].image:C.image[it],bt[it]=Ze(C,bt[it]);let Vt=bt[0],Dt=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),Jt=b(C.internalFormat,Dt,vt,C.colorSpace),q=C.isVideoTexture!==!0,ht=et.__version===void 0||nt===!0,mt=rt.dataReady,At=E(C,Vt);F(i.TEXTURE_CUBE_MAP,C);let at;if(Lt){q&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Jt,Vt.width,Vt.height);for(let it=0;it<6;it++){at=bt[it].mipmaps;for(let Ct=0;Ct<at.length;Ct++){let Yt=at[Ct];C.format!==Tn?Dt!==null?q?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Yt.width,Yt.height,Dt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Yt.width,Yt.height,Dt,vt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Jt,Yt.width,Yt.height,0,Dt,vt,Yt.data)}}}else{if(at=C.mipmaps,q&&ht){at.length>0&&At++;let it=Oe(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Jt,it.width,it.height)}for(let it=0;it<6;it++)if(ct){q?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,bt[it].width,bt[it].height,Dt,vt,bt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,bt[it].width,bt[it].height,0,Dt,vt,bt[it].data);for(let Ct=0;Ct<at.length;Ct++){let Te=at[Ct].image[it].image;q?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,Te.width,Te.height,Dt,vt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Jt,Te.width,Te.height,0,Dt,vt,Te.data)}}else{q?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,vt,bt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,Dt,vt,bt[it]);for(let Ct=0;Ct<at.length;Ct++){let Yt=at[Ct];q?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,Dt,vt,Yt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Jt,Dt,vt,Yt.image[it])}}}m(C)&&d(i.TEXTURE_CUBE_MAP),et.__version=rt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function st(z,C,J,nt,rt,et){let Nt=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),Pt=b(J.internalFormat,Nt,pt,J.colorSpace),Lt=n.get(C),ct=n.get(J);if(ct.__renderTarget=C,!Lt.__hasExternalTextures){let bt=Math.max(1,C.width>>et),Vt=Math.max(1,C.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Pt,bt,Vt,C.depth,0,Nt,pt,null):e.texImage2D(rt,et,Pt,bt,Vt,0,Nt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),It(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,rt,ct.__webglTexture,0,re(C)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,rt,ct.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(z,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let nt=C.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,et=_(C.stencilBuffer,rt),Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=re(C);It(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,et,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,z)}else{let nt=C.textures;for(let rt=0;rt<nt.length;rt++){let et=nt[rt],Nt=r.convert(et.format,et.colorSpace),pt=r.convert(et.type),Pt=b(et.internalFormat,Nt,pt,et.colorSpace),Lt=re(C);J&&It(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Pt,C.width,C.height):It(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),L(C.depthTexture,0);let rt=nt.__webglTexture,et=re(C);if(C.depthTexture.format===ir)It(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(C.depthTexture.format===xr)It(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Mt(z){let C=n.get(z),J=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let nt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){let rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),C.__depthDisposeCallback=rt}C.__boundDepthTexture=nt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let nt=z.texture.mipmaps;nt&&nt.length>0?lt(C.__webglFramebuffer[0],z):lt(C.__webglFramebuffer,z)}else if(J){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=i.createRenderbuffer(),ft(C.__webglDepthbuffer[nt],z,!1);else{let rt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else{let nt=z.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ft(C.__webglDepthbuffer,z,!1);else{let rt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(z,C,J){let nt=n.get(z);C!==void 0&&st(nt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Mt(z)}function B(z){let C=z.texture,J=n.get(z),nt=n.get(C);z.addEventListener("dispose",D);let rt=z.textures,et=z.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=C.version,a.memory.textures++),et){J.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[pt]=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)J.__webglFramebuffer[pt][Pt]=i.createFramebuffer()}else J.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let pt=0;pt<C.mipmaps.length;pt++)J.__webglFramebuffer[pt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let pt=0,Pt=rt.length;pt<Pt;pt++){let Lt=n.get(rt[pt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&It(z)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Pt=rt[pt];J.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let Lt=r.convert(Pt.format,Pt.colorSpace),ct=r.convert(Pt.type),bt=b(Pt.internalFormat,Lt,ct,Pt.colorSpace,z.isXRRenderTarget===!0),Vt=re(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,bt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,J.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(J.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),F(i.TEXTURE_CUBE_MAP,C);for(let pt=0;pt<6;pt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)st(J.__webglFramebuffer[pt][Pt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt);else st(J.__webglFramebuffer[pt],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(C)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let pt=0,Pt=rt.length;pt<Pt;pt++){let Lt=rt[pt],ct=n.get(Lt),bt=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(bt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ct.__webglTexture),F(bt,Lt),st(J.__webglFramebuffer,z,Lt,i.COLOR_ATTACHMENT0+pt,bt,0),m(Lt)&&d(bt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),F(pt,C),C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)st(J.__webglFramebuffer[Pt],z,C,i.COLOR_ATTACHMENT0,pt,Pt);else st(J.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,pt,0);m(C)&&d(pt),e.unbindTexture()}z.depthBuffer&&Mt(z)}function Bt(z){let C=z.textures;for(let J=0,nt=C.length;J<nt;J++){let rt=C[J];if(m(rt)){let et=M(z),Nt=n.get(rt).__webglTexture;e.bindTexture(et,Nt),d(et),e.unbindTexture()}}}let gt=[],Et=[];function xt(z){if(z.samples>0){if(It(z)===!1){let C=z.textures,J=z.width,nt=z.height,rt=i.COLOR_BUFFER_BIT,et=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(z),pt=C.length>1;if(pt)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Pt=z.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let ct=n.get(C[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,J,nt,0,0,J,nt,rt,i.NEAREST),c===!0&&(gt.length=0,Et.length=0,gt.push(i.COLOR_ATTACHMENT0+Lt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(gt.push(et),Et.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let ct=n.get(C[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function re(z){return Math.min(s.maxSamples,z.samples)}function It(z){let C=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ee(z){let C=a.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function Ze(z,C){let J=z.colorSpace,nt=z.format,rt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==os&&J!==Qn&&(me.getTransfer(J)===_e?(nt!==Tn||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Oe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=ie,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=It}function vx(i,t){function e(n,s=Qn){let r,a=me.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Tn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===va||n===_a||n===ba||n===Ma)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===_l||n===bl||n===Ml||n===Sl||n===wl||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:_x,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Lh,d={},M=e.getContextAttributes(),b=null,_=null,E=[],I=[],D=new ut,A=null,y=new Je;y.viewport=new xe;let v=new Je;v.viewport=new xe;let w=[y,v],U=new Ho,O=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let k=E[G];return k===void 0&&(k=new ar,E[G]=k),k.getTargetRaySpace()},this.getControllerGrip=function(G){let k=E[G];return k===void 0&&(k=new ar,E[G]=k),k.getGripSpace()},this.getHand=function(G){let k=E[G];return k===void 0&&(k=new ar,E[G]=k),k.getHandSpace()};function L(G){let k=I.indexOf(G.inputSource);if(k===-1)return;let st=E[k];st!==void 0&&(st.update(G.inputSource,G.frame,l||a),st.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let G=0;G<E.length;G++){let k=I[G];k!==null&&(I[G]=null,E[G].disconnect(k))}O=null,T=null,m.reset();for(let G in d)delete d[G];t.setRenderTarget(b),p=null,u=null,f=null,s=null,_=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ft=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=M.stencil?xr:ir,ft=M.stencil?gr:ai);let Mt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new hn(u.textureWidth,u.textureHeight,{format:Tn,type:Jn,depthTexture:new hs(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let st={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new hn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(G){for(let k=0;k<G.removed.length;k++){let st=G.removed[k],ft=I.indexOf(st);ft>=0&&(I[ft]=null,E[ft].disconnect(st))}for(let k=0;k<G.added.length;k++){let st=G.added[k],ft=I.indexOf(st);if(ft===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=I.length){I.push(st),ft=Mt;break}else if(I[Mt]===null){I[Mt]=st,ft=Mt;break}if(ft===-1)break}let lt=E[ft];lt&&lt.connect(st)}}let V=new H,Y=new H;function S(G,k,st){V.setFromMatrixPosition(k.matrixWorld),Y.setFromMatrixPosition(st.matrixWorld);let ft=V.distanceTo(Y),lt=k.projectionMatrix.elements,Mt=st.projectionMatrix.elements,ie=lt[14]/(lt[10]-1),B=lt[14]/(lt[10]+1),Bt=(lt[9]+1)/lt[5],gt=(lt[9]-1)/lt[5],Et=(lt[8]-1)/lt[0],xt=(Mt[8]+1)/Mt[0],re=ie*Et,It=ie*xt,ee=ft/(-Et+xt),Ze=ee*-Et;if(k.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ze),G.translateZ(ee),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),lt[10]===-1)G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Oe=ie+ee,z=B+ee,C=re-Ze,J=It+(ft-Ze),nt=Bt*B/z*Oe,rt=gt*B/z*Oe;G.projectionMatrix.makePerspective(C,J,nt,rt,Oe,z),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function R(G,k){k===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(k.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let k=G.near,st=G.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(st=m.depthFar)),U.near=v.near=y.near=k,U.far=v.far=y.far=st,(O!==U.near||T!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,T=U.far),U.layers.mask=G.layers.mask|6,y.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let ft=G.parent,lt=U.cameras;R(U,ft);for(let Mt=0;Mt<lt.length;Mt++)R(lt[Mt],ft);lt.length===2?S(U,y,v):U.projectionMatrix.copy(y.projectionMatrix),F(G,U,ft)};function F(G,k,st){st===null?G.matrix.copy(k.matrixWorld):(G.matrix.copy(st.matrixWorld),G.matrix.invert(),G.matrix.multiply(k.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Gr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(G){return d[G]};let X=null;function K(G,k){if(h=k.getViewerPose(l||a),g=k,h!==null){let st=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ft=!1;st.length!==U.cameras.length&&(U.cameras.length=0,ft=!0);for(let B=0;B<st.length;B++){let Bt=st[B],gt=null;if(p!==null)gt=p.getViewport(Bt);else{let xt=f.getViewSubImage(u,Bt);gt=xt.viewport,B===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let Et=w[B];Et===void 0&&(Et=new Je,Et.layers.enable(B),Et.viewport=new xe,w[B]=Et),Et.matrix.fromArray(Bt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Bt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(gt.x,gt.y,gt.width,gt.height),B===0&&(U.matrix.copy(Et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ft===!0&&U.cameras.push(Et)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let B=f.getDepthInformation(st[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let B=0;B<st.length;B++){let Bt=st[B].camera;if(Bt){let gt=d[Bt];gt||(gt=new ea,d[Bt]=gt);let Et=f.getCameraImage(Bt);gt.sourceTexture=Et}}}}for(let st=0;st<E.length;st++){let ft=I[st],lt=E[st];ft!==null&&lt!==void 0&&lt.update(ft,k,l||a)}X&&X(G,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let Q=new nd;Q.setAnimationLoop(K),this.setAnimationLoop=function(G){X=G},this.dispose=function(){}}},Ms=new sn,Mx=new le;function Sx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,mh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,M,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===an&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===an&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,Ms.copy(_),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Ms)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function l(M,b){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(M,E);let I=t.render.frame;r[M.id]!==I&&(u(M),r[M.id]=I)}function h(M){let b=f();M.__bindingPointIndex=b;let _=i.createBuffer(),E=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let b=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,D=_.length;I<D;I++){let A=Array.isArray(_[I])?_[I]:[_[I]];for(let y=0,v=A.length;y<v;y++){let w=A[y];if(p(w,I,y,E)===!0){let U=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],T=0;for(let L=0;L<O.length;L++){let N=O[L],W=x(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,U+T,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,T),T+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,b,_,E){let I=M.value,D=b+"_"+_;if(E[D]===void 0)return typeof I=="number"||typeof I=="boolean"?E[D]=I:E[D]=I.clone(),!0;{let A=E[D];if(typeof I=="number"||typeof I=="boolean"){if(A!==I)return E[D]=I,!0}else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function g(M){let b=M.uniforms,_=0,E=16;for(let D=0,A=b.length;D<A;D++){let y=Array.isArray(b[D])?b[D]:[b[D]];for(let v=0,w=y.length;v<w;v++){let U=y[v],O=Array.isArray(U.value)?U.value:[U.value];for(let T=0,L=O.length;T<L;T++){let N=O[T],W=x(N),V=_%E,Y=V%W.boundary,S=V+Y;_+=Y,S!==0&&E-S<W.storage&&(_+=E-S),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=W.storage}}}let I=_%E;return I>0&&(_+=E-I),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ol=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=en;let I=0,D=0,A=null,y=-1,v=null,w=new xe,U=new xe,O=null,T=new qt(0),L=0,N=e.width,W=e.height,V=1,Y=null,S=null,R=new xe(0,0,N,W),F=new xe(0,0,N,W),X=!1,K=new cr,Q=!1,G=!1,k=new le,st=new H,ft=new xe,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function ie(){return A===null?V:1}let B=n;function Bt(P,$){return e.getContext(P,$)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",at,!1),B===null){let $="webgl2";if(B=Bt($,P),B===null)throw Bt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let gt,Et,xt,re,It,ee,Ze,Oe,z,C,J,nt,rt,et,Nt,pt,Pt,Lt,ct,bt,Vt,Dt,vt,Jt;function q(){gt=new Vg(B),gt.init(),Dt=new vx(B,gt),Et=new Ng(B,gt,t,Dt),xt=new xx(B,gt),Et.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),re=new qg(B),It=new sx,ee=new yx(B,gt,xt,It,Et,Dt,re),Ze=new kg(_),Oe=new Hg(_),z=new Jp(B),vt=new Dg(B,z),C=new Wg(B,z,re,vt),J=new $g(B,C,z,re),ct=new Xg(B,Et,ee),pt=new Fg(It),nt=new ix(_,Ze,Oe,gt,Et,vt,pt),rt=new Sx(_,It),et=new ax,Nt=new fx(gt),Lt=new Lg(_,Ze,Oe,xt,J,p,c),Pt=new mx(_,J,Et),Jt=new wx(B,re,Et,xt),bt=new Ug(B,gt,re),Vt=new Gg(B,gt,re),re.programs=nt.programs,_.capabilities=Et,_.extensions=gt,_.properties=It,_.renderLists=et,_.shadowMap=Pt,_.state=xt,_.info=re}q();let ht=new Dh(_,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(N,W,!1))},this.getSize=function(P){return P.set(N,W)},this.setSize=function(P,$,j=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,W=$,e.width=Math.floor(P*V),e.height=Math.floor($*V),j===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(N*V,W*V).floor()},this.setDrawingBufferSize=function(P,$,j){N=P,W=$,V=j,e.width=Math.floor(P*j),e.height=Math.floor($*j),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(R)},this.setViewport=function(P,$,j,tt){P.isVector4?R.set(P.x,P.y,P.z,P.w):R.set(P,$,j,tt),xt.viewport(w.copy(R).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(F)},this.setScissor=function(P,$,j,tt){P.isVector4?F.set(P.x,P.y,P.z,P.w):F.set(P,$,j,tt),xt.scissor(U.copy(F).multiplyScalar(V).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(P){xt.setScissorTest(X=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){S=P},this.getClearColor=function(P){return P.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,j=!0){let tt=0;if(P){let Z=!1;if(A!==null){let ot=A.texture.format;Z=ot===rl||ot===sl||ot===il}if(Z){let ot=A.texture.type,_t=ot===Jn||ot===ai||ot===mr||ot===gr||ot===tl||ot===el,Rt=Lt.getClearColor(),Tt=Lt.getClearAlpha(),Ht=Rt.r,Gt=Rt.g,kt=Rt.b;_t?(g[0]=Ht,g[1]=Gt,g[2]=kt,g[3]=Tt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Ht,x[1]=Gt,x[2]=kt,x[3]=Tt,B.clearBufferiv(B.COLOR,0,x))}else tt|=B.COLOR_BUFFER_BIT}$&&(tt|=B.DEPTH_BUFFER_BIT),j&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Lt.dispose(),et.dispose(),Nt.dispose(),It.dispose(),Ze.dispose(),Oe.dispose(),J.dispose(),vt.dispose(),Jt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ei),ht.removeEventListener("sessionend",nu),Qi.stop()};function mt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=re.autoReset,$=Pt.enabled,j=Pt.autoUpdate,tt=Pt.needsUpdate,Z=Pt.type;q(),re.autoReset=P,Pt.enabled=$,Pt.autoUpdate=j,Pt.needsUpdate=tt,Pt.type=Z}function at(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function it(P){let $=P.target;$.removeEventListener("dispose",it),Ct($)}function Ct(P){Yt(P),It.remove(P)}function Yt(P){let $=It.get(P).programs;$!==void 0&&($.forEach(function(j){nt.releaseProgram(j)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,j,tt,Z,ot){$===null&&($=lt);let _t=Z.isMesh&&Z.matrixWorld.determinant()<0,Rt=Bd(P,$,j,tt,Z);xt.setMaterial(tt,_t);let Tt=j.index,Ht=1;if(tt.wireframe===!0){if(Tt=C.getWireframeAttribute(j),Tt===void 0)return;Ht=2}let Gt=j.drawRange,kt=j.attributes.position,fe=Gt.start*Ht,be=(Gt.start+Gt.count)*Ht;ot!==null&&(fe=Math.max(fe,ot.start*Ht),be=Math.min(be,(ot.start+ot.count)*Ht)),Tt!==null?(fe=Math.max(fe,0),be=Math.min(be,Tt.count)):kt!=null&&(fe=Math.max(fe,0),be=Math.min(be,kt.count));let ze=be-fe;if(ze<0||ze===1/0)return;vt.setup(Z,tt,Rt,j,Tt);let Re,Se=bt;if(Tt!==null&&(Re=z.get(Tt),Se=Vt,Se.setIndex(Re)),Z.isMesh)tt.wireframe===!0?(xt.setLineWidth(tt.wireframeLinewidth*ie()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if(Z.isLine){let Ot=tt.linewidth;Ot===void 0&&(Ot=1),xt.setLineWidth(Ot*ie()),Z.isLineSegments?Se.setMode(B.LINES):Z.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else Z.isPoints?Se.setMode(B.POINTS):Z.isSprite&&Se.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Se.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ot=Z._multiDrawStarts,Le=Z._multiDrawCounts,ge=Z._multiDrawCount,In=Tt?z.get(Tt).bytesPerElement:1,Fs=It.get(tt).currentProgram.getUniforms();for(let Pn=0;Pn<ge;Pn++)Fs.setValue(B,"_gl_DrawID",Pn),Se.render(Ot[Pn]/In,Le[Pn])}else if(Z.isInstancedMesh)Se.renderInstances(fe,ze,Z.count);else if(j.isInstancedBufferGeometry){let Ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,Ot);Se.renderInstances(fe,ze,Le)}else Se.render(fe,ze)};function Te(P,$,j){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,Oa(P,$,j),P.side=vi,P.needsUpdate=!0,Oa(P,$,j),P.side=Ne):Oa(P,$,j)}this.compile=function(P,$,j=null){j===null&&(j=P),d=Nt.get(j),d.init($),b.push(d),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),P!==j&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let tt=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ot=Z.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){let Rt=ot[_t];Te(Rt,j,Z),tt.add(Rt)}else Te(ot,j,Z),tt.add(ot)}),d=b.pop(),tt},this.compileAsync=function(P,$,j=null){let tt=this.compile(P,$,j);return new Promise(Z=>{function ot(){if(tt.forEach(function(_t){It.get(_t).currentProgram.isReady()&&tt.delete(_t)}),tt.size===0){Z(P);return}setTimeout(ot,10)}gt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ye=null;function hi(P){ye&&ye(P)}function ei(){Qi.stop()}function nu(){Qi.start()}let Qi=new nd;Qi.setAnimationLoop(hi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(P){ye=P,ht.setAnimationLoop(P),P===null?Qi.stop():Qi.start()},ht.addEventListener("sessionstart",ei),ht.addEventListener("sessionend",nu),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera($),$=ht.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,A),d=Nt.get(P,b.length),d.init($),b.push(d),k.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(k,Zn,$.reversedDepth),G=this.localClippingEnabled,Q=pt.init(this.clippingPlanes,G),m=et.get(P,M.length),m.init(),M.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&cc(ot,$,-1/0,_.sortObjects)}cc(P,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,S),Mt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Mt&&Lt.addToRenderList(m,P),this.info.render.frame++,Q===!0&&pt.beginShadows();let j=d.state.shadowsArray;Pt.render(j,P,$),Q===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,Z=m.transmissive;if(d.setupLights(),$.isArrayCamera){let ot=$.cameras;if(Z.length>0)for(let _t=0,Rt=ot.length;_t<Rt;_t++){let Tt=ot[_t];su(tt,Z,P,Tt)}Mt&&Lt.render(P);for(let _t=0,Rt=ot.length;_t<Rt;_t++){let Tt=ot[_t];iu(m,P,Tt,Tt.viewport)}}else Z.length>0&&su(tt,Z,P,$),Mt&&Lt.render(P),iu(m,P,$);A!==null&&D===0&&(ee.updateMultisampleRenderTarget(A),ee.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,$),vt.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(d=b[b.length-1],Q===!0&&pt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function cc(P,$,j,tt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){tt&&ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(k);let _t=J.update(P),Rt=P.material;Rt.visible&&m.push(P,_t,Rt,j,ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){let _t=J.update(P),Rt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ft.copy(P.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ft.copy(_t.boundingSphere.center)),ft.applyMatrix4(P.matrixWorld).applyMatrix4(k)),Array.isArray(Rt)){let Tt=_t.groups;for(let Ht=0,Gt=Tt.length;Ht<Gt;Ht++){let kt=Tt[Ht],fe=Rt[kt.materialIndex];fe&&fe.visible&&m.push(P,_t,fe,j,ft.z,kt)}}else Rt.visible&&m.push(P,_t,Rt,j,ft.z,null)}}let ot=P.children;for(let _t=0,Rt=ot.length;_t<Rt;_t++)cc(ot[_t],$,j,tt)}function iu(P,$,j,tt){let Z=P.opaque,ot=P.transmissive,_t=P.transparent;d.setupLightsView(j),Q===!0&&pt.setGlobalState(_.clippingPlanes,j),tt&&xt.viewport(w.copy(tt)),Z.length>0&&za(Z,$,j),ot.length>0&&za(ot,$,j),_t.length>0&&za(_t,$,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function su(P,$,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new hn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Vi:Jn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let ot=d.state.transmissionRenderTarget[tt.id],_t=tt.viewport||w;ot.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);let Rt=_.getRenderTarget(),Tt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(ot),_.getClearColor(T),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Mt&&Lt.render(j);let Gt=_.toneMapping;_.toneMapping=Kn;let kt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Q===!0&&pt.setGlobalState(_.clippingPlanes,tt),za(P,j,tt),ee.updateMultisampleRenderTarget(ot),ee.updateRenderTargetMipmap(ot),gt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let be=0,ze=$.length;be<ze;be++){let Re=$[be],Se=Re.object,Ot=Re.geometry,Le=Re.material,ge=Re.group;if(Le.side===Ne&&Se.layers.test(tt.layers)){let In=Le.side;Le.side=an,Le.needsUpdate=!0,ru(Se,j,tt,Ot,Le,ge),Le.side=In,Le.needsUpdate=!0,fe=!0}}fe===!0&&(ee.updateMultisampleRenderTarget(ot),ee.updateRenderTargetMipmap(ot))}_.setRenderTarget(Rt,Tt,Ht),_.setClearColor(T,L),kt!==void 0&&(tt.viewport=kt),_.toneMapping=Gt}function za(P,$,j){let tt=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,ot=P.length;Z<ot;Z++){let _t=P[Z],Rt=_t.object,Tt=_t.geometry,Ht=_t.group,Gt=_t.material;Gt.allowOverride===!0&&tt!==null&&(Gt=tt),Rt.layers.test(j.layers)&&ru(Rt,$,j,Tt,Gt,Ht)}}function ru(P,$,j,tt,Z,ot){P.onBeforeRender(_,$,j,tt,Z,ot),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(_,$,j,tt,P,ot),Z.transparent===!0&&Z.side===Ne&&Z.forceSinglePass===!1?(Z.side=an,Z.needsUpdate=!0,_.renderBufferDirect(j,$,tt,Z,P,ot),Z.side=vi,Z.needsUpdate=!0,_.renderBufferDirect(j,$,tt,Z,P,ot),Z.side=Ne):_.renderBufferDirect(j,$,tt,Z,P,ot),P.onAfterRender(_,$,j,tt,Z,ot)}function Oa(P,$,j){$.isScene!==!0&&($=lt);let tt=It.get(P),Z=d.state.lights,ot=d.state.shadowsArray,_t=Z.state.version,Rt=nt.getParameters(P,Z.state,ot,$,j),Tt=nt.getProgramCacheKey(Rt),Ht=tt.programs;tt.environment=P.isMeshStandardMaterial?$.environment:null,tt.fog=$.fog,tt.envMap=(P.isMeshStandardMaterial?Oe:Ze).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",it),Ht=new Map,tt.programs=Ht);let Gt=Ht.get(Tt);if(Gt!==void 0){if(tt.currentProgram===Gt&&tt.lightsStateVersion===_t)return ou(P,Rt),Gt}else Rt.uniforms=nt.getUniforms(P),P.onBeforeCompile(Rt,_),Gt=nt.acquireProgram(Rt,Tt),Ht.set(Tt,Gt),tt.uniforms=Rt.uniforms;let kt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=pt.uniform),ou(P,Rt),tt.needsLights=Vd(P),tt.lightsStateVersion=_t,tt.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.directionalShadowMap.value=Z.state.directionalShadowMap,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotShadowMap.value=Z.state.spotShadowMap,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMap.value=Z.state.pointShadowMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=Gt,tt.uniformsList=null,Gt}function au(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=_r.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function ou(P,$){let j=It.get(P);j.outputColorSpace=$.outputColorSpace,j.batching=$.batching,j.batchingColor=$.batchingColor,j.instancing=$.instancing,j.instancingColor=$.instancingColor,j.instancingMorph=$.instancingMorph,j.skinning=$.skinning,j.morphTargets=$.morphTargets,j.morphNormals=$.morphNormals,j.morphColors=$.morphColors,j.morphTargetsCount=$.morphTargetsCount,j.numClippingPlanes=$.numClippingPlanes,j.numIntersection=$.numClipIntersection,j.vertexAlphas=$.vertexAlphas,j.vertexTangents=$.vertexTangents,j.toneMapping=$.toneMapping}function Bd(P,$,j,tt,Z){$.isScene!==!0&&($=lt),ee.resetTextureUnits();let ot=$.fog,_t=tt.isMeshStandardMaterial?$.environment:null,Rt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:os,Tt=(tt.isMeshStandardMaterial?Oe:Ze).get(tt.envMap||_t),Ht=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Gt=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,be=!!j.morphAttributes.color,ze=Kn;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ze=_.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Se=Re!==void 0?Re.length:0,Ot=It.get(tt),Le=d.state.lights;if(Q===!0&&(G===!0||P!==v)){let xn=P===v&&tt.id===y;pt.setState(tt,P,xn)}let ge=!1;tt.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Le.state.version||Ot.outputColorSpace!==Rt||Z.isBatchedMesh&&Ot.batching===!1||!Z.isBatchedMesh&&Ot.batching===!0||Z.isBatchedMesh&&Ot.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ot.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ot.instancing===!1||!Z.isInstancedMesh&&Ot.instancing===!0||Z.isSkinnedMesh&&Ot.skinning===!1||!Z.isSkinnedMesh&&Ot.skinning===!0||Z.isInstancedMesh&&Ot.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ot.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ot.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ot.instancingMorph===!1&&Z.morphTexture!==null||Ot.envMap!==Tt||tt.fog===!0&&Ot.fog!==ot||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==pt.numPlanes||Ot.numIntersection!==pt.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Gt||Ot.morphTargets!==kt||Ot.morphNormals!==fe||Ot.morphColors!==be||Ot.toneMapping!==ze||Ot.morphTargetsCount!==Se)&&(ge=!0):(ge=!0,Ot.__version=tt.version);let In=Ot.currentProgram;ge===!0&&(In=Oa(tt,$,Z));let Fs=!1,Pn=!1,Ar=!1,De=In.getUniforms(),Bn=Ot.uniforms;if(xt.useProgram(In.program)&&(Fs=!0,Pn=!0,Ar=!0),tt.id!==y&&(y=tt.id,Pn=!0),Fs||v!==P){xt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),De.setValue(B,"projectionMatrix",P.projectionMatrix),De.setValue(B,"viewMatrix",P.matrixWorldInverse);let bn=De.map.cameraPosition;bn!==void 0&&bn.setValue(B,st.setFromMatrixPosition(P.matrixWorld)),Et.logarithmicDepthBuffer&&De.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&De.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Pn=!0,Ar=!0)}if(Z.isSkinnedMesh){De.setOptional(B,Z,"bindMatrix"),De.setOptional(B,Z,"bindMatrixInverse");let xn=Z.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),De.setValue(B,"boneTexture",xn.boneTexture,ee))}Z.isBatchedMesh&&(De.setOptional(B,Z,"batchingTexture"),De.setValue(B,"batchingTexture",Z._matricesTexture,ee),De.setOptional(B,Z,"batchingIdTexture"),De.setValue(B,"batchingIdTexture",Z._indirectTexture,ee),De.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&De.setValue(B,"batchingColorTexture",Z._colorsTexture,ee));let Hn=j.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ct.update(Z,j,In),(Pn||Ot.receiveShadow!==Z.receiveShadow)&&(Ot.receiveShadow=Z.receiveShadow,De.setValue(B,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Bn.envMap.value=Tt,Bn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&$.environment!==null&&(Bn.envMapIntensity.value=$.environmentIntensity),Pn&&(De.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Hd(Bn,Ar),ot&&tt.fog===!0&&rt.refreshFogUniforms(Bn,ot),rt.refreshMaterialUniforms(Bn,tt,V,W,d.state.transmissionRenderTarget[P.id]),_r.upload(B,au(Ot),Bn,ee)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(_r.upload(B,au(Ot),Bn,ee),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&De.setValue(B,"center",Z.center),De.setValue(B,"modelViewMatrix",Z.modelViewMatrix),De.setValue(B,"normalMatrix",Z.normalMatrix),De.setValue(B,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let xn=tt.uniformsGroups;for(let bn=0,hc=xn.length;bn<hc;bn++){let ji=xn[bn];Jt.update(ji,In),Jt.bind(ji,In)}}return In}function Hd(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Vd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,$,j){let tt=It.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),It.get(P.texture).__webglTexture=$,It.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:j,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let j=It.get(P);j.__webglFramebuffer=$,j.__useDefaultFramebuffer=$===void 0};let Wd=B.createFramebuffer();this.setRenderTarget=function(P,$=0,j=0){A=P,I=$,D=j;let tt=!0,Z=null,ot=!1,_t=!1;if(P){let Tt=It.get(P);if(Tt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(B.FRAMEBUFFER,null),tt=!1;else if(Tt.__webglFramebuffer===void 0)ee.setupRenderTarget(P);else if(Tt.__hasExternalTextures)ee.rebindTextures(P,It.get(P.texture).__webglTexture,It.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let kt=P.depthTexture;if(Tt.__boundDepthTexture!==kt){if(kt!==null&&It.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(P)}}let Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Gt=It.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[$])?Z=Gt[$][j]:Z=Gt[$],ot=!0):P.samples>0&&ee.useMultisampledRTT(P)===!1?Z=It.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?Z=Gt[j]:Z=Gt,w.copy(P.viewport),U.copy(P.scissor),O=P.scissorTest}else w.copy(R).multiplyScalar(V).floor(),U.copy(F).multiplyScalar(V).floor(),O=X;if(j!==0&&(Z=Wd),xt.bindFramebuffer(B.FRAMEBUFFER,Z)&&tt&&xt.drawBuffers(P,Z),xt.viewport(w),xt.scissor(U),xt.setScissorTest(O),ot){let Tt=It.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt.__webglTexture,j)}else if(_t){let Tt=$;for(let Ht=0;Ht<P.textures.length;Ht++){let Gt=It.get(P.textures[Ht]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,j,Tt)}}else if(P!==null&&j!==0){let Tt=It.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(P,$,j,tt,Z,ot,_t,Rt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=It.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){xt.bindFramebuffer(B.FRAMEBUFFER,Tt);try{let Ht=P.textures[Rt],Gt=Ht.format,kt=Ht.type;if(!Et.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-tt&&j>=0&&j<=P.height-Z&&(P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Rt),B.readPixels($,j,tt,Z,Dt.convert(Gt),Dt.convert(kt),ot))}finally{let Ht=A!==null?It.get(A).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,$,j,tt,Z,ot,_t,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=It.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt)if($>=0&&$<=P.width-tt&&j>=0&&j<=P.height-Z){xt.bindFramebuffer(B.FRAMEBUFFER,Tt);let Ht=P.textures[Rt],Gt=Ht.format,kt=Ht.type;if(!Et.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.bufferData(B.PIXEL_PACK_BUFFER,ot.byteLength,B.STREAM_READ),P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Rt),B.readPixels($,j,tt,Z,Dt.convert(Gt),Dt.convert(kt),0);let be=A!==null?It.get(A).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,be);let ze=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wf(B,ze,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ot),B.deleteBuffer(fe),B.deleteSync(ze),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,j=0){let tt=Math.pow(2,-j),Z=Math.floor(P.image.width*tt),ot=Math.floor(P.image.height*tt),_t=$!==null?$.x:0,Rt=$!==null?$.y:0;ee.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,_t,Rt,Z,ot),xt.unbindTexture()};let Gd=B.createFramebuffer(),qd=B.createFramebuffer();this.copyTextureToTexture=function(P,$,j=null,tt=null,Z=0,ot=null){ot===null&&(Z!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=Z,Z=0):ot=0);let _t,Rt,Tt,Ht,Gt,kt,fe,be,ze,Re=P.isCompressedTexture?P.mipmaps[ot]:P.image;if(j!==null)_t=j.max.x-j.min.x,Rt=j.max.y-j.min.y,Tt=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,Gt=j.min.y,kt=j.isBox3?j.min.z:0;else{let Hn=Math.pow(2,-Z);_t=Math.floor(Re.width*Hn),Rt=Math.floor(Re.height*Hn),P.isDataArrayTexture?Tt=Re.depth:P.isData3DTexture?Tt=Math.floor(Re.depth*Hn):Tt=1,Ht=0,Gt=0,kt=0}tt!==null?(fe=tt.x,be=tt.y,ze=tt.z):(fe=0,be=0,ze=0);let Se=Dt.convert($.format),Ot=Dt.convert($.type),Le;$.isData3DTexture?(ee.setTexture3D($,0),Le=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ee.setTexture2DArray($,0),Le=B.TEXTURE_2D_ARRAY):(ee.setTexture2D($,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let ge=B.getParameter(B.UNPACK_ROW_LENGTH),In=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Fs=B.getParameter(B.UNPACK_SKIP_PIXELS),Pn=B.getParameter(B.UNPACK_SKIP_ROWS),Ar=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),B.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,kt);let De=P.isDataArrayTexture||P.isData3DTexture,Bn=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let Hn=It.get(P),xn=It.get($),bn=It.get(Hn.__renderTarget),hc=It.get(xn.__renderTarget);xt.bindFramebuffer(B.READ_FRAMEBUFFER,bn.__webglFramebuffer),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,hc.__webglFramebuffer);for(let ji=0;ji<Tt;ji++)De&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(P).__webglTexture,Z,kt+ji),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get($).__webglTexture,ot,ze+ji)),B.blitFramebuffer(Ht,Gt,_t,Rt,fe,be,_t,Rt,B.DEPTH_BUFFER_BIT,B.NEAREST);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||It.has(P)){let Hn=It.get(P),xn=It.get($);xt.bindFramebuffer(B.READ_FRAMEBUFFER,Gd),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,qd);for(let bn=0;bn<Tt;bn++)De?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Hn.__webglTexture,Z,kt+bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Hn.__webglTexture,Z),Bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,ot,ze+bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,ot),Z!==0?B.blitFramebuffer(Ht,Gt,_t,Rt,fe,be,_t,Rt,B.COLOR_BUFFER_BIT,B.NEAREST):Bn?B.copyTexSubImage3D(Le,ot,fe,be,ze+bn,Ht,Gt,_t,Rt):B.copyTexSubImage2D(Le,ot,fe,be,Ht,Gt,_t,Rt);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Le,ot,fe,be,ze,_t,Rt,Tt,Se,Ot,Re.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,ot,fe,be,ze,_t,Rt,Tt,Se,Re.data):B.texSubImage3D(Le,ot,fe,be,ze,_t,Rt,Tt,Se,Ot,Re):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ot,fe,be,_t,Rt,Se,Ot,Re.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ot,fe,be,Re.width,Re.height,Se,Re.data):B.texSubImage2D(B.TEXTURE_2D,ot,fe,be,_t,Rt,Se,Ot,Re);B.pixelStorei(B.UNPACK_ROW_LENGTH,ge),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,In),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Fs),B.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ar),ot===0&&$.generateMipmaps&&B.generateMipmap(Le),xt.unbindTexture()},this.initRenderTarget=function(P){It.get(P).__webglFramebuffer===void 0&&ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ee.setTextureCube(P,0):P.isData3DTexture?ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ee.setTexture2DArray(P,0):ee.setTexture2D(P,0),xt.unbindTexture()},this.resetState=function(){I=0,D=0,A=null,xt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Ex=new xs(-1,1,1,-1,0,1),Nh=class extends Ie{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},Tx=new Nh,Hl=class{constructor(t){this._mesh=new Zt(Tx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ex)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ti=7,Es={uZMin:{value:Array.from({length:Ti},()=>new H(1,1,1))},uZMax:{value:Array.from({length:Ti},()=>new H(-1,-1,-1))},uZLamp:{value:Array.from({length:Ti},()=>new xe(0,0,0,1))},uZWin:{value:Array.from({length:Ti},()=>new xe(0,0,0,0))},uLampZone:{value:-1}},Ax=`
uniform vec3 uZMin[${Ti}]; uniform vec3 uZMax[${Ti}]; uniform vec4 uZLamp[${Ti}]; uniform vec4 uZWin[${Ti}]; uniform float uLampZone;
float gLampMask=1.;
vec3 zoneIrr(vec3 wp, vec3 wn, vec3 irr){
  float hit=0.;
  for(int i=0;i<${Ti};i++){ vec3 a=uZMin[i],b=uZMax[i]; if(a.x>b.x) continue;
    vec3 q=wp+wn*.06; vec3 d=max(a-q,q-b); float o=max(d.x,max(d.y,d.z)); float k=1.-smoothstep(-.02,.04,o); if(k<=0.) continue;
    vec4 L=uZLamp[i],W=uZWin[i]; float win=1.; if(W.w>0.){ vec3 e=mix(a,b,step(0.,W.xyz)); float dist=dot((e-q)*W.xyz,vec3(1.)); win=exp(-max(dist,0.)/W.w)*(.55+.45*dot(wn,W.xyz)*.9+.1)+.16; }
    vec3 lamp=L.rgb*(.62+.38*wn.y)*(wn.y<-.5?1.25:1.); irr=mix(irr,irr*L.a*win+lamp,k); if(abs(float(i)-uLampZone)<.5) hit=max(hit,k); }
  if(uLampZone>-.5) gLampMask=hit; return irr; }
`;function Rx(i){Object.assign(i.uniforms,Es),i.fragmentShader=i.fragmentShader.replace("#include <lights_pars_begin>",`#include <lights_pars_begin>
`+Ax).replace("#include <lights_fragment_begin>",Kt.lights_fragment_begin.replace("IncidentLight directLight;","IncidentLight directLight; vec3 zW=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition; vec3 zN=normalize((vec4(geometryNormal,0.)*viewMatrix).xyz); zoneIrr(zW,zN,vec3(0.));").replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gLampMask;").replace("#if defined( RE_IndirectSpecular )",`irradiance=zoneIrr(zW,zN,irradiance);
#if defined( RE_IndirectSpecular )`))}function Wn(i){let t=i.onBeforeCompile;i.onBeforeCompile=(n,s)=>{t&&t.call(i,n,s),Rx(n)};let e=i.customProgramCacheKey?.bind(i);return i.customProgramCacheKey=()=>"z"+(e?e():""),i}var Cx="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",wa=(i,t)=>new Hl(new un({vertexShader:Cx,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1})),Vl=class{constructor(t){let e=this.r=new Ol({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.toneMapping=Kn,e.outputColorSpace=en,e.info.autoReset=!1,this.fx={exposure:1,sat:1,lids:1,blur:0,vig:.35,grain:.035,fade:0,flash:0,aber:0,tint:new qt(1,1,1),red:0,ao:1,bloom:.5,contrast:1.04},this.quality=2,this.setQuality(2),this.t=0,this._make()}setQuality(t){this.quality=t,this.pr=Math.min(window.devicePixelRatio||1,[.7,1,1.5,2][t]),this.samples=[0,2,4,4][t],this.scene&&this.resize()}_make(){this.aoQ=wa(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 uIP; uniform vec2 uR; uniform float uP1,uNear,uFar;
      vec3 P(vec2 u){ float d=texture2D(tD,u).x; vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float d0=texture2D(tD,vUv).x; if(d0>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=P(vUv); vec2 e=1./uR;
       vec3 r=P(vUv+vec2(e.x,0.))-p,l=p-P(vUv-vec2(e.x,0.)),t=P(vUv+vec2(0.,e.y))-p,b=p-P(vUv-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
       float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float R=.42, sr=clamp(R*uP1/-p.z,.004,.14), oc=0.; p+=n*.004*(-p.z)*.4;
       for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.,a=ph+float(i)*2.39996; vec2 o=vec2(cos(a),sin(a))*sr*f; o.x*=uR.y/uR.x; vec3 v=P(vUv+o)-p; float vv=dot(v,v),vn=dot(v,n); oc+=max(0.,vn/sqrt(vv+1e-5)-.08)*max(0.,1.-vv/(R*R)); }
       float ao=1.-oc/12.*2.3; gl_FragColor=vec4(clamp(ao,0.,1.),-p.z,0.,1.); }`,{tD:{value:null},uIP:{value:new le},uR:{value:new ut},uP1:{value:1},uNear:{value:.1},uFar:{value:100}}),this.blurQ=wa("varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture2D(t,vUv); float s=c.x,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture2D(t,vUv+d*float(i)); float k=exp(-float(i*i)*.14)*max(0.,1.-abs(q.y-c.y)/(.02*c.y+.03)); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.,1.); }",{t:{value:null},d:{value:new ut}}),this.downQ=wa(`varying vec2 vUv; uniform sampler2D t; uniform vec2 e; uniform float first; vec3 S(vec2 o){ vec3 c=texture2D(t,vUv+o*e).rgb; if(first>.5){ c=min(c,vec3(30.)); } return c; }
      void main(){ vec3 c=S(vec2(0.))*4.+S(vec2(1.,1.))+S(vec2(-1.,1.))+S(vec2(1.,-1.))+S(vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},e:{value:new ut},first:{value:0}}),this.upQ=wa("varying vec2 vUv; uniform sampler2D t,b; uniform vec2 e; uniform float k; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) c+=texture2D(t,vUv+vec2(float(x),float(y))*e).rgb*(x==0?2.:1.)*(y==0?2.:1.); gl_FragColor=vec4(mix(texture2D(b,vUv).rgb,c/16.,k),1.); }",{t:{value:null},b:{value:null},e:{value:new ut},k:{value:.6}}),this.finQ=wa(`varying vec2 vUv; uniform sampler2D tS,tAO,tB,tB2; uniform float exposure,sat,lids,blur,vig,grain,fade,flash,aber,time,aspect,red,ao,bloom,contrast; uniform vec3 tint;
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 u=vUv,c=u-.5; vec3 s; if(aber>.001){ vec2 o=c*aber*.011; s=vec3(texture2D(tS,u+o).r,texture2D(tS,u).g,texture2D(tS,u-o).b); } else s=texture2D(tS,u).rgb;
        float a=mix(1.,texture2D(tAO,u).x,ao); s*=mix(vec3(a),vec3(a*a*.6+a*.4),.5)*vec3(1.)+vec3(.010,.004,.0)*(1.-a);
        vec3 b=texture2D(tB,u).rgb, b2=texture2D(tB2,u).rgb; s=mix(s,b2,clamp(blur,0.,1.)); s+=max(b-.75,0.)*bloom+b*bloom*.055;
        s*=exposure*tint; s=aces(s*1.45); float l=dot(s,vec3(.2126,.7152,.0722)); s=mix(vec3(l)*mix(vec3(.93,.98,1.06),vec3(1.),sat),s,sat*1.08);
        float v=length(c*vec2(aspect*.72,1.)); s*=1.-vig*smoothstep(.28,.95,v); s=mix(s,s*vec3(1.2,.42,.38),red*smoothstep(.15,.75,v));
        s=pow(max(s,0.),vec3(1./2.2)); s=mix(vec3(.46),s,contrast); s+=(h(u*vec2(1371.,991.)+fract(time))-.5)*grain;
        if(lids<.999){ float y=abs(c.y)*2., op=lids*1.28*(1.-c.x*c.x*1.25); float k=smoothstep(op-.16-.2*(1.-lids),op+.04,y); s=mix(s,vec3(.018,.008,.008),k); }
        s=mix(s,vec3(1.),flash); s*=1.-fade; gl_FragColor=vec4(s,1.); }`,Object.fromEntries(["tS","tAO","tB","tB2","exposure","sat","lids","blur","vig","grain","fade","flash","aber","time","aspect","red","ao","bloom","contrast","tint"].map(t=>[t,{value:null}])))}attach(t,e){this.scene=t,this.cam=e,this.resize()}resize(){let t=innerWidth||1280,e=innerHeight||720,n=this.r;n.setPixelRatio(this.pr),n.setSize(t,e,!1);let s=Math.max(2,Math.floor(t*this.pr)),r=Math.max(2,Math.floor(e*this.pr));this.W=s,this.H=r,this.cam&&(this.cam.aspect=t/e,this.cam.updateProjectionMatrix());for(let u of this.rts||[])u.dispose();let a={type:Vi,depthBuffer:!1,minFilter:Sn,magFilter:Sn},o=new hs(s,r,ai);this.main=new hn(s,r,{...a,depthBuffer:!0,samples:this.samples,depthTexture:o});let c=s>>1,l=r>>1;this.ao1=new hn(c,l,a),this.ao2=new hn(c,l,a),this.mips=[];let h=s,f=r;for(let u=0;u<6;u++)h=Math.max(2,h>>1),f=Math.max(2,f>>1),this.mips.push([new hn(h,f,a),new hn(h,f,a)]);this.rts=[this.main,this.ao1,this.ao2,...this.mips.flat()]}render(t){let e=this.r,n=this.fx,s=this.cam;this.t+=t,e.info.reset(),e.setRenderTarget(this.main),e.render(this.scene,s);let r=(h,f,u)=>{for(let p in f)h.material.uniforms[p].value=f[p];e.setRenderTarget(u),h.render(e)},a=(h,f)=>new ut(h,f);this.quality>0&&(r(this.aoQ,{tD:this.main.depthTexture,uIP:s.projectionMatrixInverse,uR:a(this.ao1.width,this.ao1.height),uP1:s.projectionMatrix.elements[5]*.5},this.ao1),r(this.blurQ,{t:this.ao1.texture,d:a(1/this.ao1.width,0)},this.ao2),r(this.blurQ,{t:this.ao2.texture,d:a(0,1/this.ao1.height)},this.ao1));let o=this.main;this.mips.forEach(([h],f)=>{r(this.downQ,{t:o.texture,e:a(1/o.width,1/o.height),first:f?0:1},h),o=h});let c=this.mips[5][0];for(let h=4;h>=0;h--){let[f,u]=this.mips[h];r(this.upQ,{t:c.texture,b:f.texture,e:a(1/c.width,1/c.height),k:.62},u),c=u}let l=n.blur;r(this.finQ,{tS:this.main.texture,tAO:this.ao1.texture,tB:this.mips[0][1].texture,tB2:l>.5?this.mips[2][1].texture:this.mips[1][1].texture,...n,ao:this.quality>0?n.ao:0,time:this.t,aspect:this.W/this.H},null)}};var zt=(i,t=0,e=1)=>i<t?t:i>e?e:i,$t=(i,t,e)=>i+(t-i)*e,ve=(i,t,e)=>{let n=zt((e-i)/(t-i));return n*n*(3-2*n)},jt=(i,t,e,n)=>$t(i,t,1-Math.exp(-e*n)),se=Math.PI*2;function kn(i,t,e,n){let s=(t-i)%se;return s>Math.PI&&(s-=se),s<-Math.PI&&(s+=se),i+s*(1-Math.exp(-e*n))}function ce(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var St=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),he=(i,t=Math.random)=>i[Math.floor(t()*i.length)];function Ai(i,t=Math.random){let e=i.slice();for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}var Wl=i=>String(Math.floor(i)).padStart(2,"0"),Gl=i=>Wl((i/60|0)%24)+":"+Wl(i%60);function Wi(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function on(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,c=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=$t;return l(l(l(Wi(n,s,r),Wi(n+1,s,r),a),l(Wi(n,s+1,r),Wi(n+1,s+1,r),a),o),l(l(Wi(n,s,r+1),Wi(n+1,s,r+1),a),l(Wi(n,s+1,r+1),Wi(n+1,s+1,r+1),a),o),c)*2-1}var qi='"Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC",sans-serif',Ea='"Noto Serif SC","Source Han Serif SC","STZhongsong","SimSun",serif',Ye='"STKaiti","KaiTi","Kaiti SC",serif',An='"SimHei","Microsoft YaHei",sans-serif',ue=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n};function Ae(i,{srgb:t=!0,rep:e=1,wrap:n=!0,aniso:s=8}={}){let r=new Si(i);return t&&(r.colorSpace=en),n&&(r.wrapS=r.wrapT=nr),r.repeat.set(e,e),r.anisotropy=s,r}function ql(i,t,e){let n=ce(e),s=new Float32Array(i*i),r=1,a=0;for(let o=t[0],c=0;c<t[1];c++,o*=2){let l=new Float32Array(o*o).map(n);for(let h=0;h<i;h++)for(let f=0;f<i;f++){let u=f/i*o,p=h/i*o,g=u|0,x=p|0,m=u-g,d=p-x;m=m*m*(3-2*m),d=d*d*(3-2*d);let M=(g+1)%o,b=(x+1)%o;s[h*i+f]+=r*$t($t(l[x*o+g],l[x*o+M],m),$t(l[b*o+g],l[b*o+M],m),d)}a+=r,r*=.55}return s.map(o=>o/a)}function Gi(i,t,e,n){let s=i.getImageData(0,0,t,t),r=s.data;for(let a=0;a<t*t;a++){let o=1+(e[a]-.5)*n;r[a*4]*=o,r[a*4+1]*=o,r[a*4+2]*=o}i.putImageData(s,0,0)}function li(i,t,e){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,a=(o,c)=>{let l=((c+s)%s*n+(o+n)%n)*4;return(r[l]+r[l+1]+r[l+2])/765};return Ae(ue(n,s,o=>{let c=o.createImageData(n,s);for(let l=0;l<s;l++)for(let h=0;h<n;h++){let f=(a(h-1,l)-a(h+1,l))*t,u=(a(h,l+1)-a(h,l-1))*t,p=Math.hypot(f,u,1),g=(l*n+h)*4;c.data[g]=(f/p*.5+.5)*255,c.data[g+1]=(u/p*.5+.5)*255,c.data[g+2]=(1/p*.5+.5)*255,c.data[g+3]=255}o.putImageData(c,0,0)}),{srgb:!1,rep:e})}var oe={};function od(){let i=(b,_)=>{let E=Wn(new Pe({vertexColors:!0,roughness:.8,..._}));return E.name=b,oe[b]=E},e=ql(512,[4,6],1),n=ql(512,[32,4],2),s=ql(512,[8,5],9),r=(b,_,E,I)=>ue(512,512,D=>{D.fillStyle=b,D.fillRect(0,0,512,512),I&&I(D),Gi(D,512,E,_)}),a=r("#fff",.1,e),o=r("#888",.5,n);i("wall",{map:Ae(a,{rep:.4}),normalMap:li(o,1.1,.9),normalScale:new ut(.35,.35),roughness:.92}),i("gloss",{map:Ae(a,{rep:.4}),roughness:.34}),i("plain",{roughness:.62}),i("matte",{roughness:.95}),i("metal",{roughness:.38,metalness:.75}),i("paint",{roughness:.42,metalness:.1}),i("plastic",{roughness:.32});let c=ue(512,512,b=>{let _=ce(4);b.fillStyle="#c9c6bd",b.fillRect(0,0,512,512);for(let E=0;E<5200;E++){b.fillStyle=["#a7a397","#e6e3da","#8b8a84","#b69c84","#6e7370"][_()*5|0],b.globalAlpha=.75;let I=_()*512,D=_()*512,A=1+_()*3.4;b.beginPath();for(let y=0;y<5;y++)b.lineTo(I+Math.cos(y*1.26+_())*A,D+Math.sin(y*1.26+_())*A);b.fill()}b.globalAlpha=1,b.strokeStyle="#9b8a55",b.lineWidth=2,b.strokeRect(0,0,512,512),Gi(b,512,e,.16)});i("terrazzo",{map:Ae(c,{rep:.62}),roughness:.3,roughnessMap:Ae(ue(512,512,b=>{b.fillStyle="#0c0",b.fillRect(0,0,512,512),Gi(b,512,e,1.1)}),{srgb:!1,rep:.37})}),oe.terrazzo.roughness=.62;let l=ue(512,512,b=>{let _=ce(6);b.fillStyle="#8f8d86",b.fillRect(0,0,512,512);for(let E=0;E<4;E++)for(let I=0;I<4;I++){let D=226+_()*16|0;b.fillStyle=`rgb(${D},${D},${D-5})`,b.fillRect(E*128+2,I*128+2,124,124)}Gi(b,512,e,.1)});i("tile",{map:Ae(l,{rep:.5}),normalMap:li(l,1.4,.5),roughness:.28});let h=r("#b9b7b1",.34,e,b=>{b.globalAlpha=.1;let _=ce(8);for(let E=0;E<900;E++)b.fillStyle=_()>.5?"#000":"#fff",b.fillRect(_()*512,_()*512,2,2);b.globalAlpha=1});i("concrete",{map:Ae(h,{rep:.25}),normalMap:li(h,1.6,.25),roughness:.93});let u=((b,_,E,I)=>ue(512,512,D=>{let A=ce(I);D.fillStyle=E,D.fillRect(0,0,512,512);let y=16,v=512/y,w=512/4;for(let U=0;U<y;U++)for(let O=-1;O<5;O++){let T=A();D.fillStyle=`rgb(${b.map((L,N)=>$t(L,_[N],T)|0)})`,D.fillRect(O*w+U%2*w/2+1.5,U*v+1.5,w-3,v-3)}Gi(D,512,n,.2)}))([142,66,50],[172,90,68],"#b3a89a",3);i("brick",{map:Ae(u,{rep:.9}),normalMap:li(u,2.2,.9),roughness:.85});let p=ue(512,512,b=>{let _=ce(12);b.fillStyle="#77736b",b.fillRect(0,0,512,512);for(let E=0;E<8;E++)for(let I=0;I<8;I++){let D=150+_()*34|0,A=(E+I)%4===0;b.fillStyle=A?`rgb(${D},${D-38},${D-52})`:`rgb(${D},${D-3},${D-10})`,b.fillRect(I*64+1.5,E*64+1.5,61,61)}Gi(b,512,e,.28)});i("paving",{map:Ae(p,{rep:.31}),normalMap:li(p,1.8,.31),roughness:.88});let g=r("#6b6b6c",.5,e,b=>{let _=ce(5);for(let E=0;E<16e3;E++){let I=60+_()*120|0;b.fillStyle=`rgba(${I},${I},${I},.5)`,b.fillRect(_()*512,_()*512,1.6,1.6)}});i("asphalt",{map:Ae(g,{rep:.3}),normalMap:li(g,1.8,.3),roughness:.94});let x=r("#fff",.22,e,b=>{let _=ce(15);for(let E=0;E<22e3;E++)b.fillStyle=_()>.5?"rgba(0,0,0,.12)":"rgba(255,255,255,.35)",b.fillRect(_()*512,_()*512,2,2)});i("rubber",{map:Ae(x,{rep:.5}),normalMap:li(x,1.6,.5),roughness:.96});let m=ue(512,512,b=>{let _=ce(21);b.fillStyle="#4c6b34",b.fillRect(0,0,512,512);for(let E=0;E<15e3;E++){let I=78+_()*34,D=18+_()*26;b.strokeStyle=`hsl(${I},${34+_()*18}%,${D}%)`,b.lineWidth=1.3;let A=_()*512,y=_()*512;b.beginPath(),b.moveTo(A,y),b.lineTo(A+(_()-.5)*8,y-4-_()*9),b.stroke()}Gi(b,512,s,.5)});i("grass",{map:Ae(m,{rep:.33}),normalMap:li(m,1.6,.33),roughness:1});let d=ue(512,512,b=>{let _=b.createImageData(512,512),E=ql(512,[2,6],31);for(let I=0;I<512;I++)for(let D=0;D<512;D++){let A=E[I*512+(D/7|0)%512]*26+I/512*6.283*3,y=.5+.5*Math.sin(A),v=.8+.2*y-.12*Math.pow(E[I*3%512*512+D],3),w=(I*512+D)*4;_.data[w]=255*v,_.data[w+1]=250*v,_.data[w+2]=240*v,_.data[w+3]=255}b.putImageData(_,0,0),Gi(b,512,n,.08)});i("wood",{map:Ae(d,{rep:.9}),roughness:.48,normalMap:li(d,.7,.9)});let M=ue(256,256,b=>{b.fillStyle="#eee",b.fillRect(0,0,256,256);for(let _=0;_<256;_+=4)for(let E=0;E<256;E+=4)b.fillStyle=(E+_)/4%2?"#fff":"#d8d8d8",b.fillRect(E,_,3,3)});return i("fabric",{map:Ae(M,{rep:6}),normalMap:li(M,.8,6),roughness:.98}),i("paper",{roughness:.9}),i("glow",{emissive:"#ffffff",emissiveIntensity:1,roughness:1}),oe.glass=Wn(new Pe({color:"#a8c4cf",roughness:.06,metalness:0,transparent:!0,opacity:.13,envMapIntensity:1.6,depthWrite:!1,side:Ne})),oe.lamp=new We({color:"#ffffff"}),oe.lampOff=new Pe({color:"#cfd4d6",roughness:.4}),oe}function de(i,t={}){let e=i.isTexture?i:Ae(i,{wrap:!1});return Wn(new Pe({map:e,roughness:.8,...t}))}function pn(i,t,e,{bg:n="#b3161b",fg:s="#ffe9a8",font:r=An,size:a=.72,ls:o=.12,border:c}={}){return ue(t,e,l=>{l.fillStyle=n,l.fillRect(0,0,t,e);let h=l.createLinearGradient(0,0,0,e);h.addColorStop(0,"rgba(255,255,255,.10)"),h.addColorStop(1,"rgba(0,0,0,.14)"),l.fillStyle=h,l.fillRect(0,0,t,e),c&&(l.strokeStyle=c,l.lineWidth=e*.035,l.strokeRect(e*.05,e*.05,t-e*.1,e*.9));let f=e*a;l.textBaseline="middle",l.textAlign="center",l.fillStyle=s;let u=[...i].length;u*f*(1+o)>t*.95&&(f=t*.95/(u*(1+o))),l.font=`bold ${f}px ${r}`;let p=f*(1+o);[...i].forEach((g,x)=>l.fillText(g,t/2+(x-(u-1)/2)*p,e/2+f*.04))})}var Ri=i=>new qt(i),Xl=[[0,"#070d1c","#141f38","#8fa8d8",.34,.34,1.25,38,150],[300,"#081022","#1a2748","#8fa8d8",.34,.34,1.25,30,150],[335,"#0d1a38","#4a4a66","#9fb2dc",.2,.3,1.2,25,150],[350,"#1c3568","#c9795a","#ff9a5a",.5,.5,1.1,5,100],[372,"#3a62a0","#f0ae7c","#ffb072",2.1,.85,1,9,102],[420,"#3f78c0","#dfd3c0","#ffd9a8",3.2,1.05,.95,20,112],[540,"#3b7ccb","#c4d8e6","#fff0d6",3.8,1.15,.9,42,135],[735,"#3676c9","#bcd5e8","#fff6e6",4.1,1.2,.88,62,185],[960,"#3f7ac4","#cddbe2","#ffeac6",3.7,1.1,.92,36,238],[1050,"#4a6fae","#f2c48e","#ffb866",2.8,.9,.98,13,256],[1092,"#3a4f8e","#f08a5c","#ff7a42",1.5,.62,1.05,4,262],[1118,"#1b2a58","#8c5a72","#b98aa8",.3,.36,1.15,14,150],[1150,"#0c1630","#2a3658","#8fa8d8",.34,.36,1.25,30,150],[1440,"#070d1c","#141f38","#8fa8d8",.34,.34,1.25,38,150]],$l=class{constructor(t,e){this.scene=t,this.R=e,this.min=720,this.weather="clear",this.season="summer",this.sun=new ma("#fff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.normalBias=.035,this.sun.shadow.bias=-2e-4,this.sun.shadow.radius=2.2,t.add(this.sun,this.sun.target),this.hemi=new fa("#fff","#888",1),t.add(this.hemi),t.fog=new Qr("#ccd",.003),this.U={zen:{value:Ri("#000")},hor:{value:Ri("#000")},sunC:{value:Ri("#fff")},sunD:{value:new H(0,1,0)},stars:{value:0},t:{value:0},cloud:{value:.45},glow:{value:1}},this.dome=new Zt(new En(900,48,24),new un({side:an,depthWrite:!1,fog:!1,uniforms:this.U,vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sunD; uniform float stars,t,cloud,glow; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+17.; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); float k=pow(1.-y,3.2); vec3 c=mix(zen,hor,k); float s=max(dot(v,sunD),0.); c+=sunC*(pow(s,6.)*.10*k+pow(s,60.)*.22+smoothstep(.99955,.9998,s)*9.)*glow;
       if(v.y>.0){ vec2 q=v.xz/(v.y+.12); float f=fb(q*1.05+t*.006); float m=smoothstep(1.-cloud,1.35-cloud*.55,f+.18); float li=fb(q*1.05+t*.006+sunD.xz*.10); vec3 cc=mix(hor*1.05+sunC*.12*glow,zen*1.25+hor*.35,clamp((li-f)*3.+.45,0.,1.)); c=mix(c,cc,m*smoothstep(0.,.22,v.y)*.85);
        if(stars>.01){ vec2 g=vec2(atan(v.x,v.z)*90.,v.y*130.); vec2 i=floor(g); float r=h(i); vec2 o=vec2(h(i+3.),h(i+7.))*.6+.2; float st=step(.972,r)*smoothstep(.22,.0,length(fract(g)-o)); c+=st*stars*(1.-m)*(.6+.4*sin(t*2.+r*90.))*vec3(.9,.95,1.1)*(r-.968)*22.*smoothstep(.02,.3,v.y);} }
       gl_FragColor=vec4(c,1.); }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.envScene=new ls,this.pm=new br(e.r),this.lamp=null,this.focus=new H,this.range=40,this.fallN=0,this._weather(t)}_weather(t){let n=new ga,s=new rn(1,1);n.index=s.index,n.attributes.position=s.attributes.position,n.attributes.uv=s.attributes.uv;let r=new Float32Array(5200*4);for(let a=0;a<r.length;a++)r[a]=Math.random();n.setAttribute("s",new Mi(r,4)),n.instanceCount=0,this.pU={t:{value:0},c:{value:new H},mode:{value:0},light:{value:Ri("#fff")},lo:{value:new H(1,1,1)},hi:{value:new H(-1,-1,-1)}},this.fall=new Zt(n,new un({transparent:!0,depthWrite:!1,side:Ne,uniforms:this.pU,vertexShader:`attribute vec4 s; uniform float t,mode; uniform vec3 c,lo,hi; varying vec2 u; varying float a; void main(){ u=uv; vec3 B=vec3(44.,22.,44.); float sp=mode<.5?1.3+s.w:mode<1.5?17.+4.*s.w:.75+.5*s.w; vec3 p=s.xyz*B; p.y-=t*sp; p.x+=mode<1.5?t*.5:t*1.1; if(mode<.5||mode>1.5){ p.x+=sin(t*(.6+s.w)+s.x*40.)*.5; p.z+=cos(t*(.5+s.y)+s.w*40.)*.5; } p=mod(p-c,B)-B*.5+c; float z=mode<.5?.03+.05*s.w:mode<1.5?.006:.034+.02*s.w; vec4 v=viewMatrix*vec4(p,1.);
      if(mode<1.5) v.xy+=position.xy*(mode<.5?vec2(z):vec2(z,.55)); else { float r=t*(1.5+s.w*2.)+s.x*20.; vec2 q=position.xy*z*vec2(1.,.75); q=mat2(cos(r),sin(r),-sin(r),cos(r))*q; v.xy+=q*vec2(1.,abs(cos(r*.7))*.8+.2); } a=smoothstep(22.,10.,length(p-c)); if(p.y<.02||(all(greaterThan(p,lo))&&all(lessThan(p,hi)))) a=0.; gl_Position=projectionMatrix*v; if(a<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"uniform float mode; uniform vec3 light; varying vec2 u; varying float a; void main(){ float r=length(u-.5)*2.; float k=mode<.5?smoothstep(1.,.1,r)*.9:mode<1.5?.20*smoothstep(1.,.0,abs(u.y-.5)*2.):smoothstep(1.,.85,r+.25*u.y); vec3 c=mode<1.5?vec3(1.):mix(vec3(1.,.72,.80),vec3(1.,.90,.93),u.y); gl_FragColor=vec4(c*light,k*a); }"})),this.fall.frustumCulled=!1,this.fall.renderOrder=5,t.add(this.fall)}set(t,{weather:e,season:n,lamp:s}={}){this.min=t,e&&(this.weather=e),n&&(this.season=n),s!==void 0&&(this.lamp=s),this.apply(),this.bakeEnv()}apply(){let t=this.min%1440,e=0;for(;e<Xl.length-2&&Xl[e+1][0]<=t;)e++;let n=Xl[e],s=Xl[e+1],r=zt((t-n[0])/(s[0]-n[0])),a=D=>$t(n[D],s[D],r),o=D=>Ri(n[D]).lerp(Ri(s[D]),r),c=o(1),l=o(2),h=o(3),f=a(4),u=a(5),p=a(6),g=ve(.38,.9,u),x=this.weather,m=(D,A,y=1)=>{let v=(D.r+D.g+D.b)/3*y;D.lerp(new qt(v*.96,v,v*1.05),A)},d=.45,M=.0032,b=1;(x==="overcast"||x==="snow")&&(m(c,.85,1.25),m(l,.8,.95),c.lerp(l,.5),f*=.12,u*=1.15,d=.85,M=x==="snow"?.013:.006,b=.12),x==="haze"&&(c.lerp(l,.55),m(c,.25),f*=.6,M=.009,d=.3),x==="rain"&&(m(c,.85,.8),m(l,.85,.75),c.lerp(l,.4),f*=.06,u*=.8,M=.011,d=.95,b=.05),this.day=g,this.expo=p,this.U.zen.value.copy(c),this.U.hor.value.copy(l),this.U.sunC.value.copy(h).multiplyScalar(f>.35?1:.25),this.U.cloud.value=d,this.U.glow.value=b,this.U.stars.value=x==="clear"?1-ve(.36,.6,u):0;let _=a(7)*Math.PI/180,E=a(8)*Math.PI/180,I=this.dir=new H(Math.sin(E)*Math.cos(_),Math.sin(_),-Math.cos(E)*Math.cos(_));this.U.sunD.value.copy(I),this.scene.fog.color.copy(l).lerp(c,.25),this.scene.fog.density=M,this.hemi.color.copy(c).lerp(l,.45).lerp(Ri("#fff"),.25),this.hemi.groundColor.copy(l).lerp(Ri(this.season==="winter"&&x==="snow"?"#dfe6ee":"#6d6455"),.7).multiplyScalar(.75),this.hemi.intensity=u*1.5,this.sunColor=h,this.sunI=f,this.pU.light.value.copy(l).lerp(Ri("#fff"),.5).multiplyScalar($t(1.5,1,g))}bakeEnv(){let t=this.envScene,e=this.dome.clone();e.frustumCulled=!1,t.clear(),t.add(e);let n=this.envG||=new Zt(new wi(400,24).rotateX(-Math.PI/2),new We);n.material.color.copy(this.hemi.groundColor).multiplyScalar(.6),n.position.y=-3,t.add(n);let s=this.env;this.env=this.pm.fromScene(t,.02,.1,1e3),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.3,s&&s.dispose()}setFall(t,e=5200){this.pU.mode.value={snow:0,rain:1,petal:2}[t]||0,this.fall.geometry.instanceCount=t?e:0}update(t,e){this.U.t.value+=t,this.pU.t.value+=t,this.pU.c.value.copy(e.position);let n=this.sun,s=this.lamp,r=this.range;if(s){n.position.set(s.x+.6,s.y,s.z+.4),n.target.position.set(s.x,s.y-4,s.z),n.color.set(s.color||"#eef4ff"),n.intensity=s.I;let a=n.shadow.camera;a.top!==s.d&&(a.left=-s.w,a.right=s.w,a.top=s.d,a.bottom=-s.d,a.near=.01,a.far=s.y-(s.floor||0)+.6,a.updateProjectionMatrix()),n.shadow.radius=5}else{let a=this.focus.copy(e.position),o=e.matrixWorld.elements;a.x-=o[8]*r*.55,a.z-=o[10]*r*.55;let c=r*2/2048*4;a.x=Math.round(a.x/c)*c,a.z=Math.round(a.z/c)*c,a.y=0,n.position.copy(a).addScaledVector(this.dir,140),n.target.position.copy(a),n.color.copy(this.sunColor),n.intensity=this.sunI;let l=n.shadow.camera;(l.right!==r||l.far!==320)&&(l.left=l.bottom=-r,l.right=l.top=r,l.near=1,l.far=320,l.updateProjectionMatrix()),n.shadow.radius=2}n.target.updateMatrixWorld()}};var Ta=new H;function Gn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ta.copy(t),Ta[n]=0,Ta.normalize();let l=.5*a/(a+o),h=1-Ta.angleTo(i)/c;return Math.sign(Ta[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Yl=class i extends Qe{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new H,l=new H,h=new H(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,x=new H,m=.5/a;for(let d=0,M=0;d<f.length;d+=3,M+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[d+0]=h.x*Math.sign(c.x)+l.x*r,f[d+1]=h.y*Math.sign(c.y)+l.y*r,f[d+2]=h.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/g)){case 0:x.set(1,0,0),p[M+0]=Gn(x,l,"z","y",r,n),p[M+1]=1-Gn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[M+0]=1-Gn(x,l,"z","y",r,n),p[M+1]=1-Gn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[M+0]=1-Gn(x,l,"x","z",r,t),p[M+1]=Gn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[M+0]=1-Gn(x,l,"x","z",r,t),p[M+1]=1-Gn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[M+0]=1-Gn(x,l,"x","y",r,t),p[M+1]=1-Gn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[M+0]=Gn(x,l,"x","y",r,t),p[M+1]=1-Gn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Xi=new qt,$i=new le,ld=new vn,cd=new sn,je=new H,Ix=new H(1,1,1),Zl=new Xt,Fh={},Px=[[1,0,0,0,0,-1,0,1,0],[-1,0,0,0,0,1,0,1,0],[0,1,0,1,0,0,0,0,-1],[0,-1,0,1,0,0,0,0,1],[0,0,1,1,0,0,0,1,0],[0,0,-1,-1,0,0,0,1,0]],tn=class{constructor(t,e={}){this.p=t,this.b={},this.T=null,this.o=e}at(t=0,e=0,n=0,s=0,r){let a=this.T,o=new le().compose(new H(t,e,n),new vn().setFromEuler(new sn(0,s,0)),new H(1,1,1));return this.T=a?a.clone().multiply(o):o,r(this),this.T=a,this}buf(t){return this.b[t]||={p:[],n:[],u:[],c:[],i:[]}}box(t,e,n,s,r,a,o,c="#fff",l=0){let h=typeof l=="number"?{ry:l}:l;if(h.r)return this.geo(t,new Yl(e,n,s,h.seg||1,h.r),r,a,o,c,h.rx||0,h.ry||0,h.rz||0,1,!0);let f=this.buf(t);Xi.set(c),$i.compose(je.set(r,a,o),ld.setFromEuler(cd.set(h.rx||0,h.ry||0,h.rz||0)),Ix),this.T&&$i.premultiply(this.T),Zl.getNormalMatrix($i);let u=h.skip||"",p=["X","x","Y","y","Z","z"],g=h.uv||1;return Px.forEach((x,m)=>{if(u.includes(p[m]))return;let d=f.p.length/3,M=x[3]?e:x[4]?n:s,b=x[6]?e:x[7]?n:s;for(let[_,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])je.set((x[0]+x[3]*_+x[6]*E)*e/2,(x[1]+x[4]*_+x[7]*E)*n/2,(x[2]+x[5]*_+x[8]*E)*s/2).applyMatrix4($i),f.p.push(je.x,je.y,je.z),je.set(x[0],x[1],x[2]).applyMatrix3(Zl).normalize(),f.n.push(je.x,je.y,je.z),h.fit?f.u.push((_+1)/2,(E+1)/2):f.u.push((_+1)/2*M*g+(m<2?o:r)*g,(E+1)/2*b*g+(m===2||m===3?o:a)*g),f.c.push(Xi.r,Xi.g,Xi.b);f.i.push(d,d+1,d+2,d,d+2,d+3)}),this}geo(t,e,n=0,s=0,r=0,a="#fff",o=0,c=0,l=0,h=1,f){let u=this.buf(t),p=e.attributes.position,g=e.attributes.normal,x=e.attributes.uv,m=u.p.length/3;Xi.set(a),$i.compose(je.set(n,s,r),ld.setFromEuler(cd.set(o,c,l)),typeof h=="number"?new H(h,h,h):new H(...h)),this.T&&$i.premultiply(this.T),Zl.getNormalMatrix($i);for(let d=0;d<p.count;d++)je.fromBufferAttribute(p,d).applyMatrix4($i),u.p.push(je.x,je.y,je.z),je.fromBufferAttribute(g,d).applyMatrix3(Zl).normalize(),u.n.push(je.x,je.y,je.z),x?u.u.push(x.getX(d),x.getY(d)):u.u.push(0,0),u.c.push(Xi.r,Xi.g,Xi.b);if(e.index)for(let d=0;d<e.index.count;d++)u.i.push(m+e.index.getX(d));else for(let d=0;d<p.count;d++)u.i.push(m+d);return this}cyl(t,e,n,s,r,a,o,c="#fff",l={}){let h=l.n||14,f=[e,n,s,h,!!l.open].join(),u=Fh[f]||=new wn(e,n,s,h,1,!!l.open);return this.geo(t,u,r,a,o,c,l.rx||0,l.ry||0,l.rz||0)}tube(t,e,n,s,r,a=8){let o=new H(s[0]-n[0],s[1]-n[1],s[2]-n[2]),c=o.length(),l=new sn().setFromQuaternion(new vn().setFromUnitVectors(new H(0,1,0),o.normalize()));return this.geo(t,Fh["t"+e+c+a]||=new wn(e,e,c,a),(n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2,r,l.x,l.y,l.z)}sph(t,e,n,s,r,a,o=1){return this.geo(t,Fh["s"+e]||=new En(e,16,12),n,s,r,a,0,0,0,o)}flush(t={}){let e=[];for(let n in this.b){let s=this.b[n];if(!s.p.length)continue;let r=new Ie;if(r.setAttribute("position",new Qt(s.p,3)),r.setAttribute("normal",new Qt(s.n,3)),r.setAttribute("uv",new Qt(s.u,2)),r.setAttribute("color",new Qt(s.c,3)),r.setIndex(s.i),!oe[n])throw new Error("缺材质 "+n);let a=new Zt(r,oe[n]);a.name=n,a.castShadow=t.cast??n!=="glass",a.receiveShadow=!0,this.p.add(a),e.push(a)}return this.b={},e}};function te(i,t,e,n,s,r,a,o=0,c=0){let l=new Zt(new rn(e,n),t);return l.position.set(s,r,a),l.rotation.set(c,o,0,"YXZ"),l.receiveShadow=!0,i.add(l),l}var Ee={y:3.6,x0:0,x1:11.6,z0:0,z1:8.4,h:3.3},ci=(i,t)=>({x:3+i*1.02,z:7.55-t*.64-(t>>1)*.62,y:Ee.y}),Lx=8,Dx=8;function hd(i,t){let e=new we;i.add(e);let n=t.books=new we;e.add(n);let s=new tn(n),r=new tn(e),a=Ee.y,{x0:o,x1:c,z0:l,z1:h,h:f}=Ee,u=ce(77),p="#ecebe4",g="#8fb8a6";r.box("terrazzo",c,.1,h,c/2,a-.05,h/2,"#d9d6cd"),r.box("wall",c+.4,.12,h+.4,c/2,a+f+.06,h/2,"#f1f0ea");let x=(T,L,N,W,V,Y)=>{let S=L-T;if(!(S<=.001))if(N<1.15){let R=Math.min(W,1.15);r.box("gloss",S,R-N,Y,(T+L)/2,a+(N+R)/2,V,g),W>1.15&&r.box("wall",S,W-1.15,Y,(T+L)/2,a+(W+1.15)/2,V,p)}else r.box("wall",S,W-N,Y,(T+L)/2,a+(N+W)/2,V,p)},m=[[.9,3.1],[3.7,5.9],[6.5,8.7],[9.3,11.1]];x(0,c,0,.95,h+.1,.2),x(0,c,2.85,f,h+.1,.2);let d=0;for(let[T,L]of[...m,[c,c]])x(d,T,.95,2.85,h+.1,.2),d=L;for(let[T,L]of m){let N=L-T,W=(T+L)/2;for(let[Y,S,R,F]of[[N,.06,W,.98],[N,.06,W,2.82],[N,.05,W,2.3],[.06,1.9,T+.03,1.9],[.06,1.9,L-.03,1.9],[.05,1.35,W,1.64]])r.box("paint",Y,S,.07,R,a+F,h+.1,"#d5dadd");r.box("wood",N+.16,.04,.34,W,a+.955,h-.02,"#e9e6dd",{r:.012});let V=te(e,oe.glass,N,1.88,W,a+1.9,h+.11);V.receiveShadow=!1,V.renderOrder=3;for(let Y of[-1,1])for(let S=0;S<7;S++)r.cyl("fabric",.035+.012*(S%2),.045,2.2,W+Y*(N/2+.04-S*.048),a+1.92,h-.13-S%2*.035,"#6c93b8",{n:8});r.tube("metal",.012,[T-.2,a+3.04,h-.14],[L+.2,a+3.04,h-.14],"#aaa");for(let Y=0;Y<14;Y++)r.box("paint",.055,.56,.11,W-.5+Y*.075,a+.42,h-.1,"#e4e4de",{r:.02});r.tube("paint",.018,[W-.8,a+.16,h-.1],[W+.8,a+.16,h-.1],"#e4e4de")}let M=[[.5,1.45],[10.15,11.1]],b=[[2.2,4.4],[5,7.2],[7.7,9.7]];{let T=[M[0],...b,M[1]],L=0;for(let N of[...T,[c,c]])x(L,N[0],0,f,l,.2),L=N[1];for(let N of M)x(N[0],N[1],2.15,f,l,.2);for(let[N,W]of b){x(N,W,0,1.45,l,.2),x(N,W,2.65,f,l,.2);let V=W-N,Y=(N+W)/2;for(let[S,R,F,X]of[[V,.05,Y,1.47],[V,.05,Y,2.63],[.05,1.2,N+.03,2.05],[.05,1.2,W-.03,2.05],[.05,1.2,Y,2.05]])r.box("paint",S,R,.07,F,a+X,l,"#d5dadd");te(e,oe.glass,V,1.18,Y,a+2.05,l)}}t.doors={},M.forEach((T,L)=>{let N=T[1]-T[0];for(let K of[0,1])r.box("wood",.06,2.15,.26,K?T[1]-.03:T[0]+.03,a+1.075,l,"#7d4d2c");r.box("wood",N,.06,.26,(T[0]+T[1])/2,a+2.12,l,"#7d4d2c");let W=new we;W.position.set(L?T[1]-.06:T[0]+.06,a,l);let V=new tn(W),Y=L?-1:1,S="#9a6236",R=N-.12,F=Y*R/2;V.box("wood",R,1.32,.045,F,.67,0,S),V.box("wood",R,.33,.045,F,1.925,0,S),V.box("wood",R*.5-.11,.43,.045,Y*(R*.25-.055),1.545,0,S),V.box("wood",R*.5-.11,.43,.045,Y*(R*.75+.055),1.545,0,S),V.box("wood",R*.7,.42,.06,F,.35,0,"#8b5730",{r:.01}),V.box("wood",R*.7,.35,.06,F,.95,0,"#8b5730",{r:.01});for(let K of[1.325,1.765])V.box("wood",.27,.025,.06,F,K,0,"#6e4322");V.cyl("metal",.022,.022,.13,Y*(R-.07),1.02,0,"#c9c5b8",{rx:Math.PI/2}),V.flush();let X=new Zt(new rn(.22,.42),oe.glass);X.position.set(F,1.545,0),W.add(X),W.userData={open:0,dir:L?1:-1,max:1.75},e.add(W),t.doors[L?"back":"front"]=W});for(let[T,L]of[[c+.1,1],[-.1,-1]])r.box("gloss",.2,1.15,h+.4,T,a+.575,h/2,g),r.box("wall",.2,f-1.15,h+.4,T,a+1.15+(f-1.15)/2,h/2,p);r.box("plain",.02,.03,h,.012,a+1.15,h/2,"#5e8a78"),r.box("plain",.02,.03,h,c-.012,a+1.15,h/2,"#5e8a78");for(let T of[.01,c-.01])r.box("plain",.025,.12,h,T,a+.06,h/2,"#7b3f34");let _=4.25;r.box("metal",.06,1.48,4.5,.05,a+1.72,_,"#c9cdd0",{r:.01}),r.box("metal",.13,.03,4.4,.1,a+.98,_,"#c9cdd0");for(let T=0;T<9;T++)r.cyl("matte",.0055,.0055,.05+u()*.03,.1,a+1,_-1.7+u()*3.2,he(["#fff","#fff","#ffe08a","#ff9d9d"],u),{rx:Math.PI/2+u()*.3,ry:u()});r.box("fabric",.05,.035,.13,.1,a+1.013,_+1.4,"#33507a");let E=ue(2048,640,()=>{}),I=Ae(E,{wrap:!1});t.board={c:E,g:E.getContext("2d"),t:I,clear(){let T=this.g;T.fillStyle="#17382e",T.fillRect(0,0,2048,640);let L=ce(3);for(let N=0;N<70;N++)T.fillStyle=`rgba(220,235,225,${.008+L()*.025})`,T.save(),T.translate(L()*2048,L()*640),T.rotate(-.5+L()),T.fillRect(-200,-26,300+L()*300,30+L()*40),T.restore();I.needsUpdate=!0}},t.board.clear(),te(e,de(I,{roughness:.7}),4.38,1.37,.085,a+1.72,_,Math.PI/2);for(let[T,L,N]of[["静",7,1],["净",5.75,1],["竞",2.75,1],["敬",1.5,1]])te(e,de(ue(256,256,W=>{W.fillStyle="#b3161b",W.fillRect(0,0,256,256),W.strokeStyle="#ffdf9a",W.lineWidth=6,W.strokeRect(12,12,232,232),W.fillStyle="#ffe7b0",W.font=`bold 176px ${Ye}`,W.textAlign="center",W.textBaseline="middle",W.fillText(T,128,138)})),.42,.42,.02,a+2.88,L,Math.PI/2);let D=new we;D.position.set(.05,a+2.88,4.25),D.rotation.y=Math.PI/2,e.add(D);let A=new tn(D);A.cyl("plastic",.19,.19,.05,0,0,0,"#23272c",{rx:Math.PI/2,n:36}),A.flush();let y=new Zt(new wi(.175,36),de(ue(256,256,T=>{T.fillStyle="#fbfaf5",T.fillRect(0,0,256,256),T.translate(128,128),T.fillStyle="#111",T.textAlign="center",T.textBaseline="middle",T.font="bold 26px Arial";for(let L=1;L<=12;L++)T.fillText(L,Math.sin(L*Math.PI/6)*96,-Math.cos(L*Math.PI/6)*96);for(let L=0;L<60;L++)T.save(),T.rotate(L*Math.PI/30),T.fillRect(-1,-122,L%5?1.5:4,9),T.restore()})));y.position.z=.03,D.add(y);let v=(T,L,N,W)=>{let V=new Zt(new Qe(L,T,.004).translate(0,T*.4,0),new Pe({color:N}));return V.position.z=W,D.add(V),V};t.clock={h:v(.095,.012,"#111",.036),m:v(.14,.008,"#111",.041),s:v(.15,.004,"#c21",.046)},r.box("wood",1.35,.16,4.6,.68,a+.08,_,"#b98d5d",{r:.01}),r.box("wood",.55,.95,1.05,1.02,a+.16+.475,5.45,"#a87848",{r:.02}),r.box("wood",.62,.04,1.12,1.02,a+1.13,5.45,"#c29663",{r:.015});for(let T=0;T<6;T++)r.box("paper",.21,.02,.29,1.02,a+1.16+T*.021,5.28+u()*.02,he(["#f4f2ea","#e8e4d8","#dfe6ee"],u),{ry:u()*.1});r.box("plastic",.32,.012,.24,1.05,a+1.157,5.72,"#1b1d20"),r.box("plastic",.36,1.8,.52,.34,a+.9,7.98,"#eef0ef",{r:.03}),r.box("plastic",.01,.5,.42,.525,a+1.4,7.98,"#c4c9cb");for(let T=0;T<9;T++)r.box("plain",.012,.012,.4,.532,a+1.2+T*.05,7.98,"#8b9396");r.box("plastic",.2,.34,.24,.16,a+2.9,.45,"#24262a",{r:.02}),r.cyl("matte",.07,.07,.02,.265,a+2.85,.45,"#111",{rz:Math.PI/2}),r.box("paint",.1,.1,.1,c-.1,a+3,.5,"#eee"),r.cyl("plastic",.045,.045,.2,c-.26,a+2.92,.55,"#e8eaec",{rz:Math.PI/2+.3}),t.camLed=new Zt(new En(.009,8,6),new We({color:"#ff2a1a"})),t.camLed.position.set(c-.365,a+2.92,.575),e.add(t.camLed),t.lamps=[];for(let T of[2.4,5.4,8.4,10.6])for(let L of[2.1,6.2]){r.box("paint",.13,.05,1.3,T,a+2.92,L,"#eef0f0",{r:.01});for(let N of[-.03,.03]){let W=new Zt(new wn(.014,.014,1.2,8).rotateX(Math.PI/2),oe.lamp);W.position.set(T+N,a+2.885,L),e.add(W),t.lamps.push(W)}for(let N of[-.5,.5])r.tube("plain",.005,[T,a+2.94,L+N],[T,a+f,L+N],"#999")}t.fans=[];for(let[T,L]of[[3.9,4.2],[7,4.2],[9.8,4.2]]){let N=new we;N.position.set(T,a+2.78,L),e.add(N);let W=new tn(N);W.cyl("paint",.1,.08,.12,0,0,0,"#e6e8e6",{n:18});for(let V=0;V<3;V++)W.at(0,0,0,V*2.094,Y=>Y.box("paint",.56,.008,.13,.36,0,0,"#dfe3e2",{rx:.22}));W.flush(),r.tube("paint",.012,[T,a+2.84,L],[T,a+f,L],"#ddd"),t.fans.push(N)}let w=c-.015;te(e,de(pn("只要学不死 就往死里学",1536,160)),5.6,.52,w,a+2.85,4.4,-Math.PI/2),te(e,de(ue(1400,640,T=>{T.fillStyle="#17382e",T.fillRect(0,0,1400,640),T.strokeStyle="#c58f58",T.lineWidth=18,T.strokeRect(9,9,1382,622),T.fillStyle="#ffd76b",T.font=`bold 92px ${Ye}`,T.fillText("天道酬勤",70,130),T.fillStyle="#ff9d9d",T.fillRect(70,152,400,6),T.fillStyle="#eef3ee",T.font=`36px ${Ye}`,["高考是一场一个人的战争，","也是一群人的长跑。","","提高一分，干掉千人。","今天多做一道题，","明天少一个遗憾。"].forEach((L,N)=>T.fillText(L,70,220+N*56)),T.fillStyle="#9ed3ff",T.font=`bold 48px ${Ye}`,T.fillText("本周量化扣分",800,100),T.font=`34px ${Ye}`,T.fillStyle="#fff",["自习抬头        3 人  −3","内务不达标    1 人  −1","跑操间距过大  2 人  −2","吃饭超时        4 人  −4","课间打闹        0 人","早读声音小    全体  警告"].forEach((L,N)=>T.fillText(L,760,180+N*66))})),2.9,1.3,w,a+1.85,5.9,-Math.PI/2),te(e,de(ue(640,900,T=>{T.fillStyle="#fdf6e4",T.fillRect(0,0,640,900),T.fillStyle="#b3161b",T.fillRect(0,0,640,110),T.fillStyle="#fff",T.font=`bold 60px ${An}`,T.textAlign="center",T.fillText("班级排名",320,78),T.fillStyle="#222",T.font=`22px ${qi}`,T.textAlign="left";let L="王李张刘陈杨赵黄周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧";for(let N=0;N<64;N++){let W=N>>5,V=150+N%32*23;T.fillStyle=N<3?"#b3161b":"#333",T.fillText(`${N+1}  ${L[u()*30|0]}${"一伟浩然静怡子涵宇轩梓萱博文思雨佳琪"[u()*20|0]}${"明华强丽洋雪鑫宇婷杰"[u()*10|0]}   ${690-N*3-(u()*3|0)}`,40+W*300,V)}})),.8,1.12,w,a+1.86,3.7,-Math.PI/2);{let T=["#ffe27a","#ffb3b8","#b7e3a8","#a9d5f5","#ffd0a0"];for(let L=0;L<46;L++){let N=te(e,oe.note||=de(ue(512,128,Y=>{["清华","北大","浙大","复旦","650","回家","妈妈","加油","680","南开","睡觉","中科大","一本","不后悔","天津","海"].forEach((S,R)=>{let F=R%8*64,X=(R>>3)*64;Y.fillStyle=T[R%5],Y.fillRect(F,X,64,64),Y.fillStyle="#333",Y.font=`bold ${S.length>2?17:23}px ${Ye}`,Y.textAlign="center",Y.textBaseline="middle",Y.fillText(S,F+32,X+33)})})),.115,.115,w-.004-L*1e-4,a+1.38+u()*1,1.35+u()*1.5,-Math.PI/2),W=u()*16|0,V=N.geometry.attributes.uv;for(let Y=0;Y<4;Y++)V.setXY(Y,(W%8+V.getX(Y))/8,(1-(W>>3)+V.getY(Y))/2);N.rotation.z=(u()-.5)*.25}}r.box("paint",.4,1,1.3,c-.22,a+.5,2.4,"#8aa3a8",{r:.015}),r.box("plastic",.34,.62,.34,c-.24,a+1.31,2.1,"#e9ecec",{r:.03}),r.cyl("plastic",.14,.14,.36,c-.24,a+1.8,2.1,"#9cc7dd");for(let T=0;T<3;T++)r.tube("wood",.013,[c-.1-T*.03,a,.28+T*.1],[c-.03,a+1.25,.25+T*.1],"#c9a36a");t.countCv=ue(512,320,()=>{}),t.countTex=Ae(t.countCv,{wrap:!1}),te(e,de(t.countTex,{emissive:"#fff",emissiveMap:t.countTex,emissiveIntensity:.22}),.95,.6,.02,a+1.95,.95+.62,Math.PI/2),t.spine||=de(ue(1024,256,T=>{["五年高考三年模拟","数学必刷题","英语词汇3500","理综卷 · 48套","错题本","古诗文背诵","物理 · 一本涂书","化学方程式","高考必刷卷","语文作文素材","生物必修","衡中同卷","周测卷汇编","天利38套","新华字典","草稿纸"].forEach((N,W)=>{let V=W%4*256,Y=(W>>2)*64,S=["#c8332c","#2c62b0","#e9a227","#3a8f57","#f2efe6","#7a4a9c","#dd6a2f","#2a8e9c","#1f3a5f","#d9486c","#6aa84f","#b5a06a","#e8e4da","#a02c2c","#444","#f5f3ec"][W];T.fillStyle=S,T.fillRect(V,Y,256,64),T.fillStyle="rgba(255,255,255,.18)",T.fillRect(V,Y,256,8),T.fillStyle=["#f2efe6","#e8e4da","#f5f3ec","#e9a227"].includes(S)?"#333":"#fff",T.font=`bold 27px ${An}`,T.textBaseline="middle",T.textAlign="center",T.fillText(N,V+128,Y+35,236)})}),{vertexColors:!0}),oe.spine=t.spine;let U=(T,L,N,W,V,Y,S)=>{let R=u()*16|0;s.box("paper",W-.006,V-.004,Y-.004,T,L,N,"#efeadd",{ry:S}),s.box("spine",W,.0025,Y,T,L+V/2,N,"#ffffff",{ry:S});let F=s.buf("spine"),X=K=>{let Q=F.u.length;for(let G=0;G<K;G++){let k=Q-K*2+G*2;F.u[k]=(R%4+F.u[k])/4,F.u[k+1]=(3-(R>>2)+F.u[k+1])/4}};F.u.splice(-48);for(let K=0;K<6;K++)F.u.push(.02,.05,.1,.05,.1,.12,.02,.12);X(24),s.box("spine",.003,V,Y,T+Math.cos(S)*W/2,L,N-Math.sin(S)*W/2,"#ffffff",{ry:S,fit:1,skip:"xyYzZ"}),X(4),s.box("spine",W,V,.003,T+Math.sin(S)*Y/2,L,N+Math.cos(S)*Y/2,"#ffffff",{ry:S,skip:"xXyYzZ"})};t.seats=[];for(let T=0;T<Lx;T++)for(let L=0;L<Dx;L++){let N=ci(T,L),W=T===5&&L===1;t.seats.push({...N,r:T,c:L});let V=N.x-.43,Y=N.z;r.box("wood",.42,.026,.6,V,a+.747,Y,"#c9a06c",{r:.008}),r.box("paint",.36,.012,.54,V,a+.61,Y,"#5b7f8c"),r.box("paint",.012,.13,.54,V-.18,a+.67,Y,"#5b7f8c");for(let R of[-.27,.27]){r.box("paint",.34,.13,.012,V,a+.67,Y+R,"#5b7f8c");for(let F of[-.16,.16])r.box("paint",.028,.73,.028,V+F,a+.365,Y+R,"#4f6f7c");r.box("paint",.32,.025,.025,V,a+.12,Y+R,"#4f6f7c")}r.box("wood",.32,.025,.34,N.x+.03,a+.437,Y,"#b98d58",{r:.008});for(let R of[-.14,.14])for(let F of[-.12,.12])r.box("paint",.025,.43,.025,N.x+.03+F,a+.215,Y+R,"#4f6f7c");let S=W?[.2,.13]:[.16+u()*.2,.12+u()*.22];[-1,1].forEach((R,F)=>{let X=a+.76,K=0;for(;X<a+.76+S[F]&&K<18;){let Q=.014+u()*.024,G=(u()-.5)*.14;U(V-.105+(u()-.5)*.012,X+Q/2,Y+R*(.165+u()*.012),.185,Q,.258,G),X+=Q,K++}u()<.25&&!W&&s.cyl("plastic",.032,.03,.2,V-.1,X+.1,Y+R*.16,he(["#4f8fc0","#d96a7a","#e8e4d6","#3a3f46"],u))}),W||(s.box("paper",.21,.003,.29,V+.1,a+.763,Y+(u()-.5)*.04,"#fbfaf5",{ry:(u()-.5)*.2}),u()>.4&&s.box("paper",.19,.012,.26,V+.1,a+.768,Y+.15*(u()>.5?1:-1),he(["#d7e3ee","#f2e3c4","#e7efe0"],u),{ry:(u()-.5)*.3}),u()>.5&&s.box("fabric",.05,.045,.19,V+.03,a+.785,Y+.22*(u()>.5?1:-1),he(["#3a4d7a","#a44a55","#5a7a4c","#222"],u),{r:.015})),u()>.35&&r.box("fabric",.13,.36,.3,V-.02,a+.38,Y+(u()>.5?.34:-.34)*0+0,he(["#23324f","#5a2430","#2c2f33","#43607a","#6b5a3a"],u),{r:.04}),t.col(V-.22,V+.22,Y-.3,Y+.3,a,a+1.1),t.col(N.x-.1,N.x+.18,Y-.16,Y+.16,a,a+.5,"stool")}let O=ci(5,1);t.sheetCv=ue(720,1e3,()=>{}),t.sheetTex=Ae(t.sheetCv,{wrap:!1}),t.sheet=te(e,de(t.sheetTex,{roughness:.95}),.225,.312,O.x-.335,a+.7635,O.z-.02,Math.PI/2,-Math.PI/2),Aa(t,"数 学 · 晚自习限时训练 (47)"),te(e,de(ue(256,360,T=>{T.fillStyle="#f7e7b8",T.fillRect(0,0,256,360),T.fillStyle="#a33",T.font=`bold 40px ${Ye}`,T.textAlign="center",T.fillText("错题本",128,90),T.fillStyle="#555",T.font=`20px ${Ye}`,T.fillText("高三(7)班",128,300)})),.13,.185,O.x-.34,a+.764,O.z-.215,Math.PI/2+.15,-Math.PI/2),t.col(-.2,0,-.1,h,a,a+3),t.col(c,c+.2,-.1,h,a,a+3),t.col(0,c,h-.12,h+.2,a,a+3);{let T=0;for(let L of[...M,[c,c]])t.col(T,L[0],-.12,.12,a,a+3),T=L[1]}return t.col(.7,1.3,4.9,6,a,a+1.2),t.col(0,.55,7.7,8.4,a,a+1.8),t.col(c-.45,c,1.7,3.1,a,a+1),r.flush(),s.flush(),e}function Aa(i,t,e=0){let n=i.sheetCv.getContext("2d");n.fillStyle="#fbfaf6",n.fillRect(0,0,720,1e3),n.fillStyle="#111",n.textAlign="center",n.font=`bold 34px ${Ea}`,n.fillText(t,360,62),n.font=`18px ${Ea}`,n.fillText("班级 ________  姓名 ________  得分 ________",360,98),n.textAlign="left";let s=ce(t.length*7+1),r=140,a=1;for(;r<960;){n.font=`19px ${Ea}`,n.fillStyle="#1a1a1a";let o=1+(s()*2|0);n.fillText(`${a}.`,40,r);for(let c=0;c<o;c++){let l=70;for(;l<620-(c===o-1?s()*260:0);){let h=8+s()*30;n.fillRect(l,r-12,h,1.4),n.fillRect(l+2,r-6,h*.8,1.4),n.fillRect(l,r-1,h,1.4),l+=h+5}r+=27}n.font=`18px ${Ea}`,["A","B","C","D"].forEach((c,l)=>{n.fillText(c+".",80+l*145,r),n.fillRect(104+l*145,r-7,50,1.4)}),a<=e&&(n.strokeStyle="#1b3fa8",n.lineWidth=3,n.beginPath(),n.arc(86+a*7%4*145,r-6,14,0,7),n.stroke(),n.font=`italic 22px ${Ye}`,n.fillStyle="#1b3fa8",n.fillText(["∴ x=2","S=½ab·sinC","f′(x)>0","v²=2gh","取最大"][a%5],540,r-30)),r+=40,a++}i.sheetTex.needsUpdate=!0}function kh(i,t){let e=i.countCv.getContext("2d");e.fillStyle="#7d1014",e.fillRect(0,0,512,320),e.strokeStyle="#ffd98a",e.lineWidth=8,e.strokeRect(10,10,492,300),e.fillStyle="#ffe7b0",e.textAlign="center",e.font=`bold 46px ${An}`,e.fillText("距离高考还有",256,72),e.fillStyle="#fff",e.font="900 168px Arial",e.fillText(t,236,236),e.fillStyle="#ffe7b0",e.font=`bold 44px ${An}`,e.fillText("天",452,232),e.font=`24px ${An}`,e.fillText("你在玩的时候，别人在学。",256,286),i.countTex.needsUpdate=!0}function Ux(){let i=ue(1024,512,e=>{let n=ce(9);for(let s=0;s<8;s++){let r=s%4*256,a=(s>>2)*256,o=e.createLinearGradient(0,a,0,a+256);o.addColorStop(0,"#f6fbff"),o.addColorStop(.5,"#cfdce0"),o.addColorStop(1,"#7f9488"),e.fillStyle=o,e.fillRect(r,a,256,256),e.fillStyle="#fff";for(let c=0;c<3;c++)e.fillRect(r+20+c*80,a+22,56,7);(s===3||s===6)&&(e.fillStyle="#6c93b8cc",e.fillRect(r,a,80,256),e.fillRect(r+190,a,66,256));for(let c=0;c<6;c++){let l=r+12+c*42+n()*12,h=60+n()*22;e.fillStyle=["#24355c","#2a3d68","#1f2c4c"][c%3],e.beginPath(),e.roundRect(l,a+256-h,36,h,14),e.fill(),e.fillStyle="#1c1615",e.beginPath(),e.arc(l+18,a+256-h-8,13,0,7),e.fill(),n()>.4&&(e.fillStyle=he(["#c8332c","#e9a227","#2c62b0","#eee"],n),e.fillRect(l+4,a+226-n()*16,26,40))}}}),t=Ae(i,{wrap:!1});return Wn(new Pe({vertexColors:!0,color:"#59656d",roughness:.12,metalness:.1,emissiveMap:t,map:t,emissive:"#ffffff",emissiveIntensity:0,envMapIntensity:2.2}))}function ud(i,t){let e=new we;i.add(e);let n=new tn(e),s=ce(2026);oe.win=Ux(),t.winMat=oe.win;let r=(S,R,F,X,K,Q)=>{let G=n.buf("win"),k=G.u.length,st=s()*8|0,ft={n:["z",0,0,-1],s:["z",0,0,1],e:["x",1],w:["x",-1]},lt={n:"xXyYZ",s:"xXyYz",e:"xyYzZ",w:"XyYzZ"}[Q];n.box("win",Q==="e"||Q==="w"?.04:X,K,Q==="e"||Q==="w"?X:.04,S,R,F,s()<.9?"#ffffff":"#30363a",{fit:1,skip:lt});for(let Mt=0;Mt<4;Mt++)G.u[k+Mt*2]=(st%4+G.u[k+Mt*2])/4,G.u[k+Mt*2+1]=(1-(st>>2)+G.u[k+Mt*2+1])/2},a=(S,R,F,X,K,Q,G)=>n.box(S,F-R,.1,K-X,(R+F)/2,Q-.05,(X+K)/2,G,{skip:"yxXzZ"});a("grass",-330,330,-330,330,-.06,"#a9b58a"),a("paving",-98,98,-88,-2.6,0,"#e9e5dd"),a("asphalt",-8,8,-132,-88,.004,"#c9c9c9"),a("asphalt",-110,110,14,24,0,"#c9c9c9"),a("paving",-44,44,8.6,14,0,"#ddd8cc"),a("asphalt",-330,330,-160,-136,0,"#aaa");let o=-40,c=40,l=3.6,h=5;for(let S=0;S<=h;S++){let R=S*l;S<h&&n.box("terrazzo",c-o,.16,2.6,0,R-.08,-1.3,"#cfcbc0",{skip:S?"":"y"}),n.box("concrete",c-o+.5,.28,.3,0,R-.1,-2.62,"#efe9dc"),S>0&&S<h&&(n.box("wall",c-o,1.05,.16,0,R+.55,-2.55,"#f3efe4"),n.box("gloss",c-o,.1,.26,0,R+1.12,-2.55,"#a4483c",{r:.02}),n.box("tile",c-o,.42,.02,0,R+.42,-2.64,"#b4604c"))}for(let S=o;S<=c;S+=8)n.box("concrete",.42,h*l,.42,S,h*l/2,-2.5,"#f3efe4",{r:.03});n.box("concrete",c-o+1.4,.35,12.6,0,h*l+.1,2.9,"#e4dccb"),n.box("wall",c-o+1.4,.9,.22,0,h*l+.7,-3.3,"#f3efe4"),n.box("wall",c-o+1.4,.9,.22,0,h*l+.7,9.1,"#f3efe4");let f=(S,R,F)=>{n.box("wood",1,2.1,.06,S,R+1.05,F-.04,"#8f5a31"),n.box("metal",.04,.16,.05,S+.38,R+1.05,F-.09,"#ccc"),n.box("plain",.3,.12,.02,S,R+2.32,F-.05,"#2c62b0")};for(let S=0;S<h;S++){let R=S*l;for(let F=0;F<7;F++){let X=[-40,-28,-16,-4,0,16,28][F],K=[-28,-16,-4,0,12,28,40][F];if(F===4&&S===1)continue;let Q=K-X,G=(X+K)/2;if(n.box("wall",Q,l,.2,G,R+l/2,0,"#eeeae0"),n.box("gloss",Q,1.1,.02,G,R+.55,-.11,"#8fb8a6"),Q>6){f(X+1.1,R,0),f(K-1.1,R,0);for(let k=0;k<3;k++)r(X+3.2+k*2.8,R+2.05,-.12,2.3,1.2,"n")}if(n.box("brick",Q,l,.2,G,R+l/2,8.6,"#fff"),Q>6)for(let k=0;k<4;k++)r(X+1.7+k*2.85,R+1.9,8.71,2.2,1.9,"s"),n.box("concrete",2.4,.1,.24,X+1.7+k*2.85,R+.9,8.78,"#f0ebdf")}S!==1&&n.box("concrete",c-o+.3,.2,.26,0,R+3.55,8.72,"#f0ebdf")}for(let S=2;S<h;S++)n.box("wall",4,l,.2,14,S*l+l/2,0,"#eeeae0"),n.box("gloss",4,1.1,.02,14,S*l+.55,-.11,"#8fb8a6"),f(14,S*l,0),n.box("brick",4,l,.2,14,S*l+l/2,8.6,"#fff");n.box("brick",12.4,.36,.2,5.8,3.42,8.62,"#fff"),n.box("brick",12.4,.3,.22,5.8,7.05,8.62,"#fff");{let S=[[0,.8],[3.2,3.6],[6,6.4],[8.8,9.2],[11.2,12]];for(let[R,F]of S)n.box("brick",F-R,3.3,.1,(R+F)/2,5.25,8.64,"#fff");for(let[R,F]of[[.8,3.2],[3.6,6],[6.4,8.8],[9.2,11.2]])n.box("brick",F-R,.95,.1,(R+F)/2,4.07,8.64,"#fff"),n.box("brick",F-R,.45,.1,(R+F)/2,6.68,8.64,"#fff"),n.box("concrete",F-R+.2,.1,.24,(R+F)/2,4.52,8.78,"#f0ebdf")}for(let S of[-1,1]){n.box("brick",.3,h*l,11.2,S*40.2,h*l/2,3.1,"#fff");for(let R=0;R<h;R++)r(S*40.38,R*l+1.9,4.4,2,1.7,S>0?"e":"w")}t.corr=Wn(new Pe({color:"#fff",emissive:"#f2f7ff",emissiveIntensity:0})),oe.corr=t.corr;for(let S=0;S<h;S++)for(let R=-36;R<40;R+=8)n.box("corr",1.2,.05,.1,R,S*l+l-.22,-1.3,"#fff");for(let[S,R]of[["不苦不累 高三无味",3.3],["追求卓越",6.1],["血狼精神 永不言败",8.7]])te(e,de(pn(S,512,96,{bg:"#f7f2e2",fg:"#a01818",font:Ye,size:.62,border:"#a01818"})),1.7,.32,R,3.6+2.93,-.115,Math.PI);te(e,de(ue(256,128,S=>{S.fillStyle="#1f4fa8",S.fillRect(0,0,256,128),S.fillStyle="#fff",S.textAlign="center",S.font=`bold 64px ${An}`,S.fillText("高三(7)班",128,88,236)})),.56,.28,1,3.6+2.42,-.13,Math.PI);{let R="#c9c5ba";for(let X of[12,15.7])n.box("gloss",.2,1.15,8.6,X,3.6+.57,4.3,"#8fb8a6"),n.box("wall",.2,2.4,8.6,X,3.6+2.35,4.3,"#ecebe4"),n.box("gloss",.2,1.15,8.6,X,.57,4.3,"#8fb8a6"),n.box("wall",.2,2.4,8.6,X,2.35,4.3,"#ecebe4");n.box("terrazzo",3.6,.14,1.35,13.85,3.6-.07,.6,R),n.box("terrazzo",3.6,.14,2.1,13.85,1.73,6.25,R),n.box("terrazzo",3.6,.1,8.4,13.85,-.05,4.2,R);let F=12;for(let X=0;X<F;X++){let K=1.2+(X+.5)*4/F;n.box("terrazzo",1.7,.15,4/F+.02,12.95,3.6-(X+1)*1.8/F+.075,K,R,{r:.01}),n.box("terrazzo",1.7,.15,4/F+.02,14.75,(X+1)*1.8/F-.075,K,R,{r:.01}),n.box("plain",1.6,.012,.03,12.95,3.6-(X+1)*1.8/F+.152,K+.13,"#8a3a2e"),n.box("plain",1.6,.012,.03,14.75,(X+1)*1.8/F+.002,K-.13,"#8a3a2e")}for(let[X,K,Q]of[[13.82,3.6,1.8],[13.92,0,1.8]]){n.tube("wood",.035,[X,K+.95,1.2],[X,Q+.95,5.2],"#7d3a24",10);for(let G=0;G<=12;G++){let k=G/12;n.tube("metal",.011,[X,K+(Q-K)*k,1.2+4*k],[X,K+(Q-K)*k+.95,1.2+4*k],"#666",6)}}n.box("wall",1.7,3.4,.15,14.75,3.6+1.7,1.25,"#ecebe4"),n.box("wall",3.7,3.7,.2,13.85,3.6+1.75,8.5,"#ecebe4"),n.box("wall",3.7,.9,.2,13.85,2.2,7.3,"#ecebe4"),n.box("wall",3.7,3.6,.1,13.85,1.8,8.5,"#ecebe4"),te(e,de(pn("上下楼梯 靠右快走 不许交谈",1024,128,{bg:"#1f4fa8",fg:"#fff"})),3,.36,13.85,4.55,7.18,Math.PI),te(e,de(ue(512,700,X=>{X.fillStyle="#f8f3e4",X.fillRect(0,0,512,700),X.fillStyle="#a01818",X.font=`bold 60px ${Ye}`,X.textAlign="center",X.fillText("时间表",256,86),X.fillStyle="#222",X.font=`29px ${qi}`,["05:30  起床","05:45  跑操","06:00  早读","06:30  早饭","07:45  上课","12:05  午饭","12:45  午休","14:20  上课","18:15  晚饭","18:50  晚自习","21:50  放学","22:10  熄灯"].forEach((K,Q)=>X.fillText(K,256,150+Q*45))})),.95,1.3,14.75,5.5,1.165,Math.PI),t.col(11.9,12.1,0,8.6,0,7),t.col(15.6,15.8,0,8.6,0,7),t.col(13.8,13.94,1.2,5.2,0,7),t.col(13.8,15.7,1.15,1.4,3,7),t.col(12,15.7,7.25,7.5,0,7)}t.col(-40,40,-2.7,-2.45,2.6,6),t.col(15.7,40,-.12,.12,2.6,6),t.col(-40,0,-.12,.12,2.6,6),t.col(11.6,12.1,-.12,.12,2.6,6),t.col(-40,12.05,-.12,8.6,-1,2.5),t.col(15.7,40,-.12,8.6,-1,2.5);for(let S=o;S<=c;S+=8)t.col(S-.24,S+.24,-2.75,-2.25,0,2.5);t.col(-30,-29.7,-2.6,0,3,7),t.col(29.7,30,-2.6,0,3,7),n.box("metal",.06,1.9,2.4,29.8,4.6,-1.3,"#889"),n.box("metal",.06,1.9,2.4,-29.8,4.6,-1.3,"#889");for(let[S,R,F,X]of[["今天你以母校为荣  明天母校以你为荣",14,44,-2.75]])te(e,de(pn(S,2048,96,{size:.74})),F,1.35,0,R+.3,X,Math.PI);for(let[S,R]of[["两眼一睁 开始竞争",-27],["两眼一闭 提高效率",27]])te(e,de(ue(128,1024,F=>{F.fillStyle="#b3161b",F.fillRect(0,0,128,1024),F.fillStyle="#ffe9a8",F.font=`bold 92px ${An}`,F.textAlign="center",[...S].forEach((X,K)=>F.fillText(X,64,104+K*110))})),1.35,9.8,R+1,11.3,-2.78,Math.PI);let u=(S,R,F,X,K,Q,G,k={})=>{let st=R-S,ft=X-F,lt=(S+R)/2,Mt=(F+X)/2,ie=K*3.4;k.hollow||n.box(Q,st,ie,ft,lt,ie/2,Mt,G,{skip:"yY"}),n.box("concrete",st+.8,.4,ft+.8,lt,ie+.2,Mt,"#e4dccb");for(let B=0;B<K;B++){let Bt=B*3.4+1.9;if(B)for(let gt of[F,X])n.box("concrete",st+.1,.16,.16,lt,B*3.4,gt,"#eee8db");for(let gt=S+2;gt<R-1;gt+=3.4)for(let[Et,xt,re]of[[F-.03,"n",-1],[X+.03,"s",1]])k.skip&&k.skip(gt,B,xt)||(r(gt,Bt,Et,1.8,1.6,xt),n.box("concrete",2,.08,.2,gt,Bt-.84,Et+re*.06,"#efe9dc"));for(let gt=F+2.4;gt<X-1;gt+=4)for(let[Et,xt]of[[S-.03,"w"],[R+.03,"e"]])k.skip&&k.skip(gt,B,xt)||r(Et,Bt,gt,1.6,1.6,xt)}t.far,k.nocol||t.col(S,R,F,X,-1,30)};u(18,62,-118,-100,5,"brick","#f2ddd0"),u(-62,-18,-118,-100,6,"wall","#e8dcc4"),u(-60,-22,-22,-10,4,"wall","#e9dfca"),u(-92,-52,-75,-45,6,"wall","#dfe4e2",{hollow:1,nocol:1,skip:(S,R,F)=>R===0&&(F==="s"&&S>-62||F==="e")}),n.box("tile",40,17,.2,-72,11.9,-45,"#e8ece8"),n.box("tile",40,20.4,.2,-72,10.2,-75,"#e8ece8"),n.box("tile",.2,20.4,30,-92,10.2,-60,"#e8ece8"),n.box("tile",.2,17,30,-52,11.9,-60,"#e8ece8"),n.box("tile",.2,3.4,13.8,-52,1.7,-68.1,"#e8ece8"),n.box("tile",.2,3.4,13.9,-52,1.7,-51.95,"#e8ece8"),n.box("tile",31.9,3.4,.2,-76.05,1.7,-45,"#e8ece8"),te(e,de(pn("学生公寓 3 号楼",1024,128,{bg:"#1f4fa8",fg:"#fff"})),7,.9,-51.85,4.4,-60,Math.PI/2),n.box("concrete",2,.2,5,-50.9,3.2,-60,"#ddd");for(let S of[-62.2,-57.8])n.cyl("concrete",.14,.14,3.2,-50.1,1.6,S,"#eee");t.col(-92,-52,-75,-61.2,-1,9),t.col(-60.2,-52,-58.9,-58.7,-1,9),t.col(-92,-60.2,-58.9,-45,-1,9),t.col(-56.5,-52,-59,-45,-1,9);let p=52,g=92,x=-75,m=-45;for(let[S,R]of[[x,-1],[m,1]]){n.box("brick",40,8.6,.25,72,4.3,S,"#f0d8c8");for(let F=55;F<91;F+=4.5)n.box("win",3.2,2.2,.05,F,2.4,S+R*.13,"#fff",{fit:1}),r(F,6.6,S+R*.14,3.2,1.6,R>0?"s":"n")}n.box("brick",.25,8.6,30,g,4.3,-60,"#f0d8c8");for(let[S,R]of[[-75,-63],[-57,-45]])n.box("brick",.25,8.6,R-S,p,4.3,(S+R)/2,"#f0d8c8");n.box("brick",.25,5.6,6,p,5.8,-60,"#f0d8c8"),n.box("concrete",41.5,.4,31.5,72,8.7,-60,"#e4dccb"),n.box("concrete",3,.25,8,50.6,3.3,-60,"#e9e2d2");for(let S of[-63.6,-56.4])n.cyl("concrete",.18,.18,3.2,49.5,1.6,S,"#eee");let d=te(e,de(pn("第一食堂",768,160,{bg:"#7d1014"}),{emissive:"#fff",emissiveIntensity:0}),5.4,1.1,51.85,5,-60,-Math.PI/2);t.col(p-.1,g,x-.1,x+.2,-1,9),t.col(p-.1,g,m-.2,m+.1,-1,9),t.col(g-.2,g+.1,x,m,-1,9),t.col(p-.15,p+.15,x,-63,-1,9),t.col(p-.15,p+.15,-57,m,-1,9);for(let S=0;S<3;S++){let R=20+S*8;for(let F of[-3.4,3.4])n.cyl("metal",.06,.06,2.9,R+F,1.45,-36,"#c4c8cc");n.box("metal",7.2,2,.1,R,1.65,-36,"#c4c8cc",{r:.02}),n.box("paint",7.6,.1,.9,R,2.92,-35.8,"#a01818",{r:.03}),t.col(R-3.6,R+3.6,-36.2,-35.8,0,3)}t.rankCv=ue(2048,580,()=>{}),t.rankTex=Ae(t.rankCv,{wrap:!1}),t.rankPlane=te(e,de(t.rankTex),7,1.9,28,1.65,-35.94,0);let M=(S,R)=>de(ue(2048,580,F=>{let X=ce(R);F.fillStyle="#a5171b",F.fillRect(0,0,2048,580),F.fillStyle="#ffe3a0",F.font=`bold 70px ${Ye}`,F.textAlign="center",F.fillText(S,1024,86);for(let K=0;K<20;K++){let Q=60+K%10*196,G=120+(K/10|0)*225;F.fillStyle="#fff8ea",F.fillRect(Q,G,164,200),F.fillStyle="#cfe0ee",F.fillRect(Q+18,G+10,128,130),F.fillStyle=["#d9b08c","#e2bd9b","#cda27c"][X()*3|0],F.beginPath(),F.ellipse(Q+82,G+70,28,36,0,0,7),F.fill(),F.fillStyle="#16110f",F.beginPath(),F.ellipse(Q+82,G+48,31,24,0,Math.PI,0),F.fill(),F.fillStyle="#24355c",F.beginPath(),F.ellipse(Q+82,G+140,50,34,0,Math.PI,0),F.fill(),F.fillStyle="#a01818",F.font=`bold 24px ${An}`,F.fillText(["清华大学","北京大学","复旦大学","浙江大学","上海交大"][X()*5|0],Q+82,G+166),F.fillStyle="#333",F.font=`20px ${qi}`,F.fillText(735-K*2-(X()*2|0)+" 分",Q+82,G+190)}}));te(e,M("光 荣 榜",3),7,1.9,20,1.65,-35.94),te(e,M("昨日雄鹰 · 今日翱翔",8),7,1.9,36,1.65,-35.94),t.phones=[];for(let S=0;S<5;S++){let R=-34+S*1.5,F=-40;n.cyl("metal",.04,.04,2.2,R,1.1,F,"#8a9298"),n.box("plastic",.75,.9,.08,R,1.75,F,"#e0761f",{r:.03});for(let X of[-.36,.36])n.box("plastic",.05,.9,.5,R+X,1.75,F+.22,"#e0761f",{r:.02});n.box("plastic",.8,.06,.58,R,2.22,F+.24,"#c9601a",{r:.02}),n.box("metal",.3,.42,.1,R+.06,1.62,F+.08,"#3b4147",{r:.015});for(let X=0;X<12;X++)n.box("metal",.035,.025,.01,R+.1+X%3*.045-.02,1.68-(X/3|0)*.04,F+.135,"#cfd4d8");n.box("plastic",.05,.22,.06,R-.06,1.66,F+.15,"#111",{r:.02}),t.phones.push({x:R,z:F+.55}),t.col(R-.4,R+.4,F-.1,F+.3,0,3)}te(e,de(pn("201 / IC 卡电话  每人限时 3 分钟",1024,100,{bg:"#f7f2e2",fg:"#333"})),5.4,.5,-31,2.62,-39.8),n.box("terrazzo",6,.5,4,0,.25,-34,"#d8d2c6",{r:.04}),n.cyl("metal",.055,.09,15,0,7.9,-34,"#dfe3e6"),n.sph("metal",.13,0,15.5,-34,"#e6c25a"),t.col(-3,3,-36,-32,0,3);let b=new Zt(new rn(2.88,1.92,24,12),Wn(new Pe({side:Ne,roughness:.8,map:Ae(ue(600,400,S=>{S.fillStyle="#de2910",S.fillRect(0,0,600,400);let R=(F,X,K,Q)=>{S.fillStyle="#ffde00",S.beginPath();for(let G=0;G<10;G++){let k=G%2?K*.382:K,st=Q+G*Math.PI/5;S.lineTo(F+Math.sin(st)*k,X-Math.cos(st)*k)}S.fill()};R(100,100,60,0);for(let[F,X]of[[200,40],[240,80],[240,140],[200,180]])R(F,X,20,Math.atan2(100-F,-(100-X))+0)}),{wrap:!1})})));b.position.set(1.5,14.2,-34),b.castShadow=!0,e.add(b),t.flag=b,t.flag.userData.p=b.geometry.attributes.position.array.slice();for(let S of[-1,1]){n.box("concrete",2.2,7,2.2,S*11,3.5,-132,"#d8c8b4",{r:.05}),n.box("concrete",2.6,.5,2.6,S*11,7.2,-132,"#c5b49e"),t.col(S*11-1.1,S*11+1.1,-133.1,-130.9,0,9);for(let R=12.5;R<150;R+=.22)(R*10|0)%1===0&&n.box("metal",.035,2.4,.035,S*R,1.2,-132,"#2b3138",{skip:"yY"});n.box("metal",138,.06,.06,S*81,2.2,-132,"#2b3138"),n.box("metal",138,.06,.06,S*81,.35,-132,"#2b3138"),t.col(Math.min(S*12,S*150),Math.max(S*12,S*150),-132.2,-131.8,0,9)}n.box("concrete",24,1.5,1.4,0,7.9,-132,"#d8c8b4",{r:.04});for(let[S,R]of[[-132.73,Math.PI],[-131.27,0]])te(e,de(pn("衡 水 中 学",1536,160,{bg:"#d8c8b4",fg:"#a5171b",font:Ye,size:.82})),13,1.35,0,7.9,S,R);t.gate=new we,e.add(t.gate);{let S=new tn(t.gate);for(let R=0;R<22;R++){let F=-9.6+R*.9;S.tube("metal",.03,[F,.1,-132],[F+.45,1.5,-132],"#d6dade"),S.tube("metal",.03,[F+.45,.1,-132],[F,1.5,-132],"#d6dade"),S.cyl("metal",.07,.07,.04,F,.07,-132,"#333",{rx:Math.PI/2}),S.box("plastic",.5,.08,.12,F+.2,1.52,-132,R%2?"#d8302a":"#f1f3f4",{r:.02})}S.flush()}t.gateCol=t.col(-10,10,-132.3,-131.7,0,3),n.box("tile",4,3,3.6,15.5,1.5,-128,"#e6e2d6"),n.box("concrete",5,.3,4.6,15.5,3.1,-128,"#a5171b"),r(13.45,1.7,-128,2,1.2,"w");let _=95,E=42.2,I=27,D=1.22;t.track={cz:_,hs:E,r0:I,LW:D};{let S=(R,F,X,K,Q,G=48)=>{let k=new ur,st=[],ft=Mt=>{let ie=[];for(let B=0;B<=G;B++){let Bt=-Math.PI/2+B/G*Math.PI;ie.push(new ut(E+Math.cos(Bt)*Mt,Math.sin(Bt)*Mt))}for(let B=0;B<=G;B++){let Bt=Math.PI/2+B/G*Math.PI;ie.push(new ut(-E+Math.cos(Bt)*Mt,Math.sin(Bt)*Mt))}return ie};k.setFromPoints(ft(F)),R&&k.holes.push(new fs(ft(R)));let lt=new ha(k,1);lt.rotateX(-Math.PI/2),n.geo(K,lt,0,X,_,Q)};S(0,I,.012,"grass","#cfe0ac"),S(I,I+D*8,.015,"rubber","#b5493a");for(let R=0;R<=8;R++)S(I+R*D-.025,I+R*D+.025,.024,"matte","#f2efe8");S(I+D*8,I+D*8+4,.008,"paving","#d9d5cc")}for(let[S,R,F,X]of[[0,54,.1,0],[0,.1,40,0],[-42,.1,40,0],[42,.1,40,0]])n.box("matte",S||R===.1?.1:.001,.004,F,S,.02,_,"#fff");for(let S of[-1,1]){for(let R of[-3.6,3.6])n.tube("paint",.06,[S*42,0,_+R],[S*42,2.4,_+R],"#fff");n.tube("paint",.06,[S*42,2.4,_-3.6],[S*42,2.4,_+3.6],"#fff"),n.box("matte",84,.004,.1,0,.02,_+S*20,"#fff")}let A=_+I+D*8+5;for(let S=0;S<9;S++)n.box("concrete",90,.45,.85,0,.22+S*.45,A+2+S*.85,"#d6d2c8"),n.box("plastic",88,.06,.4,0,.48+S*.45,A+2.1+S*.85,S%3?"#2c62b0":"#c94a3a");n.box("terrazzo",16,1.4,5,0,.7,A-.2,"#d8d2c6"),n.box("paint",20,.25,10,0,8.4,A+3.5,"#e8ecee");for(let S of[-9,9])n.cyl("metal",.16,.16,8.4,S,4.2,A+7,"#dfe3e6"),n.cyl("metal",.16,.16,8.4,S,4.2,A-.5,"#dfe3e6");n.box("wood",1.1,1.15,.55,0,1.97,A-1.6,"#8b4a2a",{r:.02}),t.stage={x:0,y:1.4,z:A-1.1},t.stageCv=ue(2048,160,()=>{}),t.stageTex=Ae(t.stageCv,{wrap:!1}),te(e,de(t.stageTex),18,1.4,0,7.5,A-1.4,Math.PI),t.setStage=S=>{t.stageCv.getContext("2d").drawImage(pn(S,2048,160),0,0),t.stageTex.needsUpdate=!0},t.setStage("全员跑操 · 展现风采 · 拼出未来");for(let S of[-1,1])for(let R of[_-44,_+44]){let F=S*74;n.tube("metal",.22,[F,0,R],[F,19,R],"#9aa2a8",10),n.box("metal",3.6,1.9,.3,F,19.4,R,"#666",{ry:S*(R<_?.7:-.7)});for(let X=0;X<8;X++){let K=new Zt(new wi(.36,16),t.flood||=new We({color:"#000"})),Q=Math.atan2(-F,_-R);K.position.set(F+Math.sin(Q)*.22+Math.cos(Q)*(X%4-1.5)*.82,19+(X>>2)*.85,R+Math.cos(Q)*.22-Math.sin(Q)*(X%4-1.5)*.82),K.rotation.y=Q,e.add(K)}}for(let[S,R]of[["无声胜有声 步伐见精神",-46],["一二三四 永争第一",46]])te(e,de(pn(S,1024,110)),22,2,R,1.7,_-47,0),n.box("metal",22.2,.06,.06,R,2.75,_-47.04,"#777");for(let S=-100;S<=100;S+=4)n.tube("metal",.035,[S,0,_-49.5],[S,2.6,_-49.5],"#3f7a5a",5);n.box("metal",200,.04,.04,0,2.6,_-49.5,"#3f7a5a"),t.fence=Wn(new Pe({color:"#3f7a5a",transparent:!0,alphaTest:.3,side:Ne,map:Ae(ue(64,64,S=>{S.strokeStyle="#fff",S.lineWidth=5,S.strokeRect(0,0,64,64)}),{rep:1})}));{let S=te(e,t.fence,200,2.6,0,1.3,_-49.5),R=S.geometry.attributes.uv;for(let F=0;F<4;F++)R.setXY(F,R.getX(F)*1200,R.getY(F)*16);S.castShadow=!1}for(let S=0;S<90;S++){let R=s()*6.283,F=235+s()*260,X=Math.cos(R)*F,K=Math.sin(R)*F*.9+20,Q=14+s()*s()*75,G=14+s()*18;if(Math.abs(X)<105&&K>-155&&K<175)continue;let k=he(["#b9b2a6","#c9c1b2","#a3a8ac","#b59f8e","#c4c8ca"],s);n.box("matte",G,Q,12+s()*10,X,Q/2,K,k,{ry:(s()*4|0)*.4});for(let st=0;st<Q/3.4-1;st++)if(s()>.35){let ft=n.buf("win");n.box("win",G*(.2+s()*.6),1.3,12.2+s()*10,X,st*3.4+2,K,s()>.5?"#ffffff":"#30363a",{skip:"yY"})}}t.bulb=new We({color:"#222"});for(let[S,R]of[[-14,-14],[14,-22],[34,-28],[44,-44],[-30,-30],[-44,-46],[-14,-60],[14,-60],[-14,-90],[14,-90],[-24,19],[24,19]]){n.tube("metal",.06,[S,0,R],[S,4.2,R],"#39424a");let F=new Zt(new En(.2,14,10),t.bulb);F.position.set(S,4.3,R),e.add(F),n.cyl("metal",.24,.3,.06,S,4.5,R,"#39424a"),t.col(S-.1,S+.1,R-.1,R+.1,0,5)}for(let[S,R,F]of[[8,-28,0],[-8,-28,0],[24,-52,1.57],[-24,-52,1.57]])n.at(S,0,R,F,X=>{for(let K=0;K<4;K++)X.box("wood",1.7,.035,.09,0,.44,-.16+K*.11,"#a5713f",{r:.01});for(let K of[-.7,.7])X.box("metal",.06,.44,.4,K,.22,0,"#444");for(let K=0;K<3;K++)X.box("wood",1.7,.08,.03,0,.6+K*.12,.24,"#a5713f",{r:.01})});for(let[S,R]of[[17,-9],[46,-52],[-46,-52]])n.box("plastic",.5,.85,.45,S,.43,R,"#3c8f5a",{r:.04}),n.box("plastic",.5,.85,.45,S+.6,.43,R,"#4a5a68",{r:.04}),t.col(S-.3,S+.9,R-.3,R+.3,0,1);n.flush();{let S=t.cat=new we;S.position.set(66,0,-43.9),S.rotation.y=.5;let R=new tn(S),F="#d98a3a",X="#f3dcb8",K="#b5661f";R.sph("matte",.1,0,.11,-.03,F,[1,1.05,1.15]),R.sph("matte",.085,0,.19,.035,F,[.92,1.25,.85]),R.sph("matte",.055,0,.17,.085,X,[.85,1.35,.6]),R.sph("matte",.066,0,.325,.075,F,[1.08,.95,1]),R.sph("matte",.028,0,.308,.13,X,[1.25,.8,.8]),R.sph("plastic",.007,0,.318,.152,"#c46a6a");for(let Q of[-1,1])R.geo("matte",new us(.026,.055,5),Q*.04,.392,.065,F,0,0,-Q*.25),R.sph("plastic",.0125,Q*.027,.336,.13,"#2b2a1a",[1,1.2,.6]),R.tube("matte",.02,[Q*.035,.17,.1],[Q*.035,.012,.115],X,8),R.sph("matte",.024,Q*.035,.014,.13,X,[1,.6,1.3]),R.sph("matte",.055,Q*.075,.06,.02,F,[.7,1,1.3]);for(let Q=0;Q<30;Q++){let G=-2.3+Q*.095;R.sph("matte",.021-Q*2e-4,Math.sin(G)*.15,.024,Math.cos(G)*.15-.02,Q>25?X:Q%6<2?K:F)}for(let Q=0;Q<4;Q++)R.geo("matte",new ps(.088-Q*.004,.008,5,14,2.4),0,.13+Q*.035,-.045+Q*.017,K,0,Math.PI,0);R.flush(),e.add(S)}let y=[],v=(S,R,F,X=1)=>y.push({x:S,z:R,k:F,s:X*(.85+s()*.3),r:s()*6});for(let S=-38;S<=38;S+=9.5)Math.abs(S-14)>3&&v(S,-11,1);for(let S=-28;S>-86;S-=9)v(-10.5,S,0),v(10.5,S,0);for(let S=-96;S<=96;S+=8)v(S,27,0,1.05),v(S,150+s()*4,0,1.2);for(let S=36;S<150;S+=9)v(-96,S,0,1.1),v(96,S,0,1.1);for(let[S,R]of[[-20,-30],[-24,-34],[40,-25],[48,-30],[-44,-36],[44,-66],[40,-72],[-42,-70],[30,-44],[-38,-58],[16,-42],[-16,-44]])v(S,R,1,1.1);for(let S=-140;S<=140;S+=12)Math.abs(S)>14&&v(S,-126,0,1.1);t.trees=y;let w=new tn(e),U=[];for(let S of y){let R=S.k===0,F=(R?11:6.2)*S.s,X=R?.17:.16;w.cyl("matte",X*.45,X,F*.62,S.x,F*.31,S.z,R?"#8d8a7c":"#5c4a3c",{n:8}),Math.hypot(S.x,S.z+30)<75&&t.col(S.x-.15,S.x+.15,S.z-.15,S.z+.15,0,4);let K=R?11:9;for(let G=0;G<K;G++){let k=s()*6.28,st=F*(R?.22+.4*G/K:.34+.2*G/K),ft=(R?1.3:2)*(.6+s()*.7),lt=R?2.4:1.2,Mt=[S.x+Math.cos(k)*ft*.7,st+ft*lt*.8,S.z+Math.sin(k)*ft*.7];w.tube("matte",.03,[S.x,st,S.z],Mt,R?"#8d8a7c":"#5c4a3c",5);for(let ie=0;ie<2;ie++){let B=k+(s()-.5)*1.8;w.tube("matte",.012,Mt,[Mt[0]+Math.cos(B)*.8,Mt[1]+.8+s()*.5,Mt[2]+Math.sin(B)*.8],R?"#8d8a7c":"#5c4a3c",4)}}S.k&&(w.box("concrete",1.5,.3,1.5,S.x,.15,S.z,"#cfc8ba",{r:.03}),w.box("grass",1.25,.02,1.25,S.x,.31,S.z,"#987"));let Q=R?84:120;for(let G=0;G<Q;G++){let k=s(),st=s()*6.283,ft=Math.sqrt(s());if(R){let lt=F*(.24+.76*k),Mt=1.5*S.s*Math.sin(Math.PI*Math.pow(zt(k*.92+.06),.7))+.15;U.push([S.x+Math.cos(st)*Mt*ft,lt,S.z+Math.sin(st)*Mt*ft,.9+s()*.5,s(),0])}else{let lt=Math.acos(2*s()-1),Mt=2.35*S.s*(.5+.5*Math.sqrt(s()));U.push([S.x+Math.sin(lt)*Math.cos(st)*Mt,F*.78+Math.cos(lt)*Mt*.72,S.z+Math.sin(lt)*Math.sin(st)*Mt,1.15+s()*.5,s(),1])}}}w.flush();let O=Ae(ue(256,256,S=>{let R=ce(5);for(let F=0;F<95;F++){let X=R()*6.28,K=Math.sqrt(R())*104,Q=128+Math.cos(X)*K,G=128+Math.sin(X)*K;S.save(),S.translate(Q,G),S.rotate(R()*6.28);let k=150+R()*105|0;S.fillStyle=`rgb(${k},${k},${k})`,S.beginPath(),S.moveTo(-13,0),S.quadraticCurveTo(0,-11,13,0),S.quadraticCurveTo(0,11,-13,0),S.fill(),S.restore()}}),{wrap:!1}),T=Wn(new Pe({map:O,alphaTest:.42,side:Ne,roughness:.85})),L={value:0};t.sway=L;let N=T.onBeforeCompile;T.onBeforeCompile=(S,R)=>{N(S,R),S.uniforms.uSw=L,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
uniform float uSw;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(instanceMatrix[3].xyz*0.)+normal+vec3(0.,1.2,0.));").replace("#include <begin_vertex>","vec3 transformed=position; { vec3 q=instanceMatrix[3].xyz; float a=sin(uSw*1.3+q.x*.7+q.z*.5)*.10+sin(uSw*2.9+q.y*2.+q.x)*.045; transformed.x+=a; transformed.y+=a*.5; }")},T.customProgramCacheKey=()=>"leaf";let W=new cs(new rn(1.5,1.5),T,U.length),V=new Be;U.forEach((S,R)=>{V.position.set(S[0],S[1],S[2]),V.rotation.set((S[4]-.5)*1.6,S[4]*40,S[4]*13%1*6),V.scale.setScalar(S[3]),V.updateMatrix(),W.setMatrixAt(R,V.matrix)}),W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,e.add(W),t.leaves=W,t.setSeason=S=>{let R=new qt;W.visible=!0;let F={summer:[["#4f7a2e","#7ba046"],["#3f6e2c","#6c9440"]],spring:[["#86ab4a","#b2cc66"],["#f2b8cb","#ffe3ea"]],autumn:[["#c99a2c","#e2c04a"],["#b86a26","#d99a38"]],winter:[["#6b5a40","#7d6a4a"],["#6b5a40","#7d6a4a"]]}[S];U.forEach((K,Q)=>{R.set(F[K[5]][0]).lerp(new qt(F[K[5]][1]),K[4]),W.setColorAt(Q,R)}),W.instanceColor.needsUpdate=!0,W.count=U.length,S==="winter"&&(W.visible=!1);let X=S==="winter";oe.grass.color.set(X?"#c8b893":S==="autumn"?"#d9cf9a":"#ffffff")},t.setSnow=S=>{for(let R of[oe.grass,oe.paving,oe.asphalt,oe.rubber])R.color.set(S?"#ffffff":R.color),R.userData.snow=S;Y.value=S};let Y={value:0};for(let S of["grass","paving","asphalt","rubber","concrete","matte"]){let R=oe[S],F=R.onBeforeCompile;R.onBeforeCompile=(X,K)=>{F.call(R,X,K),X.uniforms.uSnow=Y,X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 wp=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition; float n=sin(wp.x*1.7+sin(wp.z*2.1))*sin(wp.z*1.3+sin(wp.x*.9)); float k=uSnow*smoothstep(.55,.8,wn.y)*smoothstep(-.9+.0,.1,n+uSnow*.9); bool ind=false; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.94),k); }`)},R.customProgramCacheKey=()=>"zsnow"}return e}function Ra(i,t,e,n){let s=i.rankCv.getContext("2d");s.fillStyle="#a5171b",s.fillRect(0,0,2048,580),s.fillStyle="#ffe3a0",s.font=`bold 58px ${Ye}`,s.textAlign="center",s.fillText(e,1024,66),s.fillStyle="#fff6e6",s.fillRect(24,88,2e3,476),s.font=`21px ${qi}`,s.textAlign="left";let r=18;t.forEach((a,o)=>{let c=o/r|0,l=40+c*284,h=114+o%r*26;c>6||(a.me&&(s.fillStyle="#ffe14d",s.fillRect(l-6,h-20,272,25)),s.fillStyle=a.me?"#b3161b":"#222",s.fillText(a.rank,l,h),s.fillText(a.name,l+76,h),s.fillText(a.score,l+190,h),a.me&&(i.myRankPos={x:28+(l+130-1024)/2048*7,y:1.65+(290-h)/580*1.9}))}),i.rankTex.needsUpdate=!0}var pe={x0:-60,x1:-56.5,z0:-58.8,z1:-45.2+-6.9,h:3.3},jn=i=>({x:i<2?pe.x0+.55:pe.x1-.55,z:pe.z1-1.25-i%2*2.15,side:i<2?-1:1}),Yi=1;function fd(i,t){let e=new we;i.add(e);let n=new tn(e),s=ce(12),{x0:r,x1:a,z0:o,z1:c,h:l}=pe,h=(r+a)/2,f=(o+c)/2,u=a-r,p=c-o;n.box("tile",u,.1,p,h,-.05,f,"#dcd8cc"),n.box("wall",u,.1,p,h,l+.05,f,"#f1f0ea");for(let[A,y]of[[r-.06,1],[a+.06,1]])n.box("gloss",.12,1.2,p,A,.6,f,"#9cc0c8"),n.box("wall",.12,l-1.2,p,A,1.2+(l-1.2)/2,f,"#ecebe4");n.box("gloss",u,1,.14,h,.5,c+.07,"#9cc0c8"),n.box("wall",u,.5,.14,h,3.05,c+.07,"#ecebe4");for(let A of[-1,1])n.box("wall",.55,1.9,.14,h+A*(u/2-.27),1.9,c+.07,"#ecebe4");for(let[A,y,v,w]of[[2.4,.06,0,1.03],[2.4,.06,0,2.77],[.06,1.8,-1.17,1.9],[.06,1.8,1.17,1.9],[.05,1.8,0,1.9]])n.box("paint",A,y,.08,h+v,w,c+.07,"#d5dadd");te(e,oe.glass,2.35,1.75,h,1.9,c+.07);for(let A=0;A<12;A++)n.tube("metal",.008,[h-1.1+A*.2,1.03,c+.16],[h-1.1+A*.2,2.77,c+.16],"#99a");t.dormView=te(e,new We({color:"#0b1430"}),3.6,3.4,h,1.7,c+6.6,Math.PI);for(let A of[-1,1])for(let y=0;y<6;y++)n.cyl("fabric",.035,.045,1.95,h+A*(1.28-y*.05),1.95,c-.1-y%2*.035,"#4a74a0",{n:8});let g=h-.45,x=h+.45;for(let[A,y]of[[r,g],[x,a]])n.box("gloss",y-A,1.2,.14,(A+y)/2,.6,o-.07,"#9cc0c8"),n.box("wall",y-A,l-1.2,.14,(A+y)/2,1.2+(l-1.2)/2,o-.07,"#ecebe4");n.box("wall",.9,l-2.1,.14,h,2.1+(l-2.1)/2,o-.07,"#ecebe4");let m=new we;m.position.set(g+.02,0,o-.07);{let A=new tn(m);A.box("wood",.86,1.35,.045,.43,.675,0,"#8a5a34"),A.box("wood",.86,.3,.045,.43,1.95,0,"#8a5a34");for(let v of[.13,.73])A.box("wood",.26,.45,.045,v,1.575,0,"#8a5a34");A.cyl("metal",.02,.02,.12,.79,1,0,"#ccc",{rx:Math.PI/2}),A.flush();let y=new Zt(new rn(.36,.45),oe.glass);y.position.set(.43,1.575,0),m.add(y)}m.userData={open:0,dir:-1,max:1.7},e.add(m),t.doors.dorm=m,n.box("paint",.13,.05,1.3,h,l-.12,f+.3,"#eee",{r:.01});let d=new Zt(new wn(.015,.015,1.2,8).rotateX(Math.PI/2),t.dormLamp=new We({color:"#fff"}));d.position.set(h,l-.16,f+.3),e.add(d),t.quilts=[];for(let A=0;A<4;A++){let y=jn(A),v=.92,w=2,U="#4d7ba6";for(let[T,L]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box("paint",.045,1.98,.045,y.x+T*v/2,.99,y.z+L*w/2,U,{r:.008});for(let T of[.42,1.48]){for(let L of[-1,1])n.box("paint",.035,.07,w,y.x+L*v/2,T,y.z,U),n.box("paint",v,.07,.035,y.x,T,y.z+L*w/2,U);n.box("wood",v-.04,.02,w-.04,y.x,T+.01,y.z,"#c9a87a"),n.box("fabric",v-.06,.09,w-.06,y.x,T+.065,y.z,"#dfe6ee",{r:.03,seg:2}),n.box("fabric",v-.05,.012,w-.5,y.x,T+.113,y.z,he(["#a9c3dd","#b8cbe0"],s),{r:.005})}for(let T of[-1,1])n.box("paint",v,.03,.03,y.x,1.8,y.z+T*w/2,U),n.box("paint",v,.03,.03,y.x,.85,y.z+T*w/2,U);n.box("paint",.025,.025,w*.6,y.x-y.side*v/2,1.78,y.z+.35,U);let O=y.x-y.side*(v/2+.02);for(let T=0;T<4;T++)n.box("paint",.03,.03,.34,O,.55+T*.28,y.z-w/2+.22,U);n.box("paint",.03,1.35,.03,O,.85,y.z-w/2+.39,U);for(let T of[0,1]){let L=(T?1.48:.42)+.115,N=A===Yi&&!T,W=y.z+.72;n.box("fabric",.56,.09,.34,y.x,L+.045,W,"#e6e2d4",{r:.04,seg:2});let V=Nx(["#5d7f57","#5a78a8","#5d7f57","#7a6aa0"][(A+T)%4]);V.position.set(y.x,L,y.z-.62),V.userData.set(N?0:1),e.add(V),t.quilts.push(V),N&&(t.myQuilt=V)}for(let T=0;T<2;T++)for(let L of[-.05,.05])n.geo("plastic",dd,y.x-y.side*.3,.04,y.z-.4+T*.5+L,T?"#dfe3e6":"#2f3c55",0,y.side*Math.PI/2,0);t.col(y.x-.5,y.x+.5,y.z-1.03,y.z+1.03,0,2)}for(let A=0;A<4;A++)for(let y=0;y<2;y++)n.box("paint",.5,.88,.42,r+.26,.46+y*.9,o+.26+A*.44,"#b9c6cc",{r:.01}),n.box("metal",.012,.12,.02,r+.515,.5+y*.9,o+.38+A*.44,"#666"),n.box("plain",.005,.05,.09,r+.513,.74+y*.9,o+.2+A*.44,"#f4f4ef");t.col(r,r+.54,o,o+1.85,0,2),n.box("terrazzo",.5,.08,1.7,a-.27,.82,o+1,"#d9d4c8",{r:.015}),n.box("tile",.44,.78,1.6,a-.25,.39,o+1,"#e8ece8"),n.box("metal",.3,.01,1.3,a-.28,.866,o+1,"#aab2b6");for(let A of[.6,1.4])n.tube("metal",.012,[a-.04,1.06,o+A],[a-.26,1.06,o+A],"#ccd"),n.tube("metal",.012,[a-.26,1.06,o+A],[a-.26,.98,o+A],"#ccd"),n.cyl("metal",.025,.025,.03,a-.1,1.09,o+A,"#2c62b0");let M=te(e,new Pe({color:"#c8d4d8",roughness:.04,metalness:1}),1.5,.62,a-.012,1.85,o+1,-Math.PI/2);n.box("wood",.14,.025,1.6,a-.08,1.36,o+1,"#c9a87a"),t.brushes=[];for(let A=0;A<8;A++){let y=o+.32+A*.195,v=["#e76f6f","#6fa8e7","#7cc68d","#f0c25a","#b28ae0","#f39a5a","#7fd0d0","#e58ab8"][A];n.cyl("plastic",.034,.029,.09,a-.085,1.42,y,v);let w=new we;w.position.set(a-.085,1.4,y);let U=new tn(w);U.box("plastic",.008,.17,.008,0,.075,0,v,{r:.003}),U.box("matte",.012,.026,.022,0,.15,.01,"#fff"),U.flush(),w.rotation.set(.35,0,0),A===3&&(w.rotation.set(-.6,.9,0),t.myBrush=w),e.add(w),t.brushes.push(w)}for(let A=0;A<8;A++){let y=f-.35+A*0}let b=new ca([[0,0],[.13,0],[.15,.02],[.19,.11],[.2,.115],[.185,.108],[.14,.02],[0,.012]].map(A=>new ut(...A)),26);for(let A=0;A<4;A++)for(let y of[0]){let v=jn(A);for(let w of[-.22,.2])n.geo("plastic",b,v.x+.05*v.side,.01,v.z+.55+w,["#e0564f","#3d7fc4","#4aa36a","#e6a93a"][(A+(w>0?1:0))%4])}t.dormWin={x:h,z:c},te(e,de(ue(512,700,A=>{A.fillStyle="#fbf8ee",A.fillRect(0,0,512,700),A.fillStyle="#a01818",A.font=`bold 48px ${Ye}`,A.textAlign="center",A.fillText("宿舍内务标准",256,74),A.fillStyle="#222",A.font=`24px ${qi}`,A.textAlign="left",["1. 被子叠成方块，棱角分明","2. 牙刷头朝右前方 45°","3. 脸盆置床下，间距一拳","4. 毛巾三折，边线对齐","5. 鞋跟朝外，一条直线","6. 5:40 后不得有人滞留","7. 熄灯后不得交谈、走动、","    使用手电","","不达标：每项扣 1 分","（计入班级量化）"].forEach((y,v)=>A.fillText(y,46,146+v*48))})),.62,.85,r+.012,1.75,o+2.2+.15,Math.PI/2),n.box("tile",40,.1,2.2,-72,-.05,-60,"#d3cfc4"),n.box("wall",40,.1,2.4,-72,l+.05,-60,"#eee");for(let[A,y,v]of[[-61.15,-92,-52],[-58.87,-92,r-.1],[-58.87,a+.1,-52]])n.box("gloss",v-y,1.2,.1,(y+v)/2,.6,A,"#9cc0c8"),n.box("wall",v-y,l-1.2,.1,(y+v)/2,1.2+(l-1.2)/2,A,"#ecebe4");for(let A=-90;A<-54;A+=3.6)Math.abs(A-h)>2&&n.box("wood",.9,2.1,.05,A,1.05,-58.95,"#8a5a34"),n.box("wood",.9,2.1,.05,A,1.05,-61.08,"#8a5a34"),n.box("plain",.26,.13,.01,A,2.3,-61.09,"#1f4fa8");for(let A=-88;A<-53;A+=7){let y=new Zt(new wn(.015,.015,1.2,6).rotateZ(Math.PI/2),t.dormCorr||=new We({color:"#fff"}));y.position.set(A,l-.1,-60),e.add(y)}te(e,de(pn("入室即静 入寝即眠",1024,128,{bg:"#1f4fa8",fg:"#fff"})),3.2,.4,-56.2,2.6,-61.09,0),t.col(-92,-52,-61.3,-61.05,0,3),t.col(-92,g,o-.2,o,0,3),t.col(x,-52,o-.2,o,0,3),t.col(r-.2,r,o,c,0,3),t.col(a,a+.2,o,c,0,3),t.col(r,a,c,c+.2,0,3),t.col(a-.52,a,o+.1,o+1.85,0,1.2),t.col(-92,-91.8,-61,-59,0,3),t.tent=new we;let _=new En(.62,48,32,0,6.3,0,2),E=_.attributes.position;for(let A=0;A<E.count;A++){let y=E.getX(A),v=E.getY(A),w=E.getZ(A),U=1+on(y*3,v*3,w*3)*.12+on(y*9,v*7,w*9)*.035;E.setXYZ(A,y*U*.85,v*U*.78,w*U*1.25)}_.computeVertexNormals();let I=new Zt(_,oe.tentM=new Pe({color:"#5a78a8",side:Ne,roughness:1,normalMap:oe.fabric.normalMap}));t.tent.add(I);let D=jn(Yi);return t.tent.position.set(D.x,.5,D.z+.35),t.tent.visible=!1,e.add(t.tent),t.tentBook=te(t.tent,de(t.sheetTex,{roughness:.95}),.24,.32,0,.1,-.25,0,-1.15),n.flush(),e}var dd=new En(.05,12,8);dd.scale(1,.75,2.5);function Nx(i){let t=new Qe(1,1,1,26,14,22),e=t.attributes.position,n=e.array.slice(),s=new Zt(t,oe.fabric.clone());return s.material.onBeforeCompile=oe.fabric.onBeforeCompile,s.material.customProgramCacheKey=oe.fabric.customProgramCacheKey,s.material.vertexColors=!1,s.material.color.set(i),s.castShadow=s.receiveShadow=!0,s.userData.set=r=>{s.userData.k=r;for(let a=0;a<e.count;a++){let o=n[a*3],c=n[a*3+1]+.5,l=n[a*3+2],h=Math.max(Math.abs(o),Math.abs(l))*2,f=(.07+.13*Math.max(0,on(o*3.1+5,0,l*3.1))+.05*on(o*8,1,l*8))*(1-h**6*.8),u=o*.95+on(l*3,2,o)*.1,p=l*1.25+.42+on(o*3,7,l)*.12,g=c*Math.max(.02,f)*1.6,x=.5-Math.max(Math.abs(o),Math.abs(l)),m=Math.abs(l)>.47||Math.abs(o)>.47?-.012*Math.pow(Math.abs(Math.sin(c*Math.PI*4)),.4)+.012:0,d=o*.5-Math.sign(o)*(.012-m)*(Math.abs(o)>.45?1:0),M=l*.42-Math.sign(l)*(.012-m)*(Math.abs(l)>.45?1:0),b=c*.23-(c>.9&&x<.03?.008:0),_=r*r*(3-2*r);e.setXYZ(a,$t(u,d,_),$t(g,b,_),$t(p,M,_))}e.needsUpdate=!0,t.computeVertexNormals()},s.userData.set(1),s}function pd(i,t){let e=new we;i.add(e);let n=new tn(e),s=ce(31),r=5.4;n.box("tile",40,.1,30,72,-.04,-60,"#e2ddcf"),n.box("wall",40,.1,30,72,r,-60,"#f4f2ea");for(let[o,c,l,h]of[[72,-74.82,40,.08],[72,-45.18,40,.08],[91.82,-60,.08,30]])n.box("wall",l,4,h,o,3.4,c,"#f0ede2");for(let[o,c,l,h]of[[72,-74.8,40,.1],[72,-45.2,40,.1],[91.8,-60,.1,30],[52.2,-69,.1,12],[52.2,-51,.1,12]])n.box("tile",l,1.4,h,o,.7,c,"#cfe0dc");for(let o=60;o<=84;o+=8)for(let c of[-67,-53])n.box("tile",.6,r,.6,o,r/2,c,"#e6e2d6",{r:.02}),t.col(o-.32,o+.32,c-.32,c+.32,0,5),te(e,de(ue(128,512,l=>{l.fillStyle="#fff",l.fillRect(0,0,128,512),l.fillStyle="#c8332c",l.font=`bold 74px ${Ye}`,l.textAlign="center",[...c<-60?"珍惜粮食":"食不言语"].forEach((h,f)=>l.fillText(h,64,96+f*112))})),.44,1.7,o-.306,2.2,c,-Math.PI/2);t.eat=[];for(let o=0;o<6;o++)for(let c=0;c<7;c++){let l=58+o*4.1,h=-72+c*4;if(c!==3){n.box("plastic",2,.04,.75,l,.75,h,"#e6e8ea",{r:.015}),n.box("metal",1.9,.05,.06,l,.7,h,"#8a9298");for(let f of[-.75,.75])n.box("metal",.06,.72,.06,l+f,.36,h,"#8a9298"),n.box("metal",.06,.05,1.5,l+f*.8,.3,h,"#8a9298");for(let f=0;f<4;f++)for(let u of[-1,1]){let p=l-.72+f*.48,g=h+u*.66;if(n.cyl("plastic",.155,.14,.035,p,.45,g,["#e8843a","#3d9ac4","#e8843a","#3d9ac4"][(o+c)%4],{n:14}),n.cyl("metal",.025,.025,.42,p,.22,g,"#8a9298",{n:6}),t.eat.push({x:p,z:g,ry:u>0?Math.PI:0,tz:h+u*.2}),s()<.5){let x=h+u*.2;Fx(n,p,.775,x,s),t.eat[t.eat.length-1].tray=!0}}t.col(l-1,l+1,h-.42,h+.42,0,1)}}t.serve=[];let a=[["红烧肉","一号窗口"],["西红柿鸡蛋","二号窗口"],["板面 · 炒饼","三号窗口"],["包子 · 粥","四号窗口"],["土豆丝","五号窗口"],["驴肉火烧","六号窗口"]];n.box("tile",.3,1.05,30,88.2,.52,-60,"#dfe8e6"),n.box("tile",.3,2.9,30,88.2,3.95,-60,"#dfe8e6");for(let o=0;o<=6;o++){let c=-74.4+o*4.8,l=o%6?1.2:1.8;n.box("tile",.3,1.5,l,88.2,1.75,c,"#dfe8e6")}n.box("metal",.5,.05,28,90.6,1.1,-60,"#9aa3a8");for(let o=0;o<26;o++)n.cyl("metal",.16,.15,.26,90.6,1.26,-73+o*1.04,o%3?"#b9c1c6":"#8d5a3a");for(let o=0;o<9;o++)n.box("paint",.4,.9,1.4,91.5,2,-73+o*3.2,"#c9d2d6",{r:.02});a.forEach((o,c)=>{let l=-72+c*4.8;n.box("metal",.9,.06,3.8,87.7,1.02,l,"#c8ced2",{r:.015}),n.box("metal",.6,1,3.8,87.75,.5,l,"#aab2b6");let h=te(e,t.cantLit||=new We({color:"#fff6de"}),3.6,.1,88.04,2.46,l,-Math.PI/2);for(let f=0;f<4;f++){n.box("metal",.36,.05,.6,87.72,1.07,l-1.2+f*.8,"#8d969b");let u=he(["#a5482a","#d8a83a","#6f9a3c","#c8b48a","#c4422e","#e8dcb8"],s);for(let p=0;p<26;p++)n.sph("plastic",.035,87.6+s()*.25,1.1+s()*.02,l-1.42+f*.8+s()*.45,u,[1,.6,1.2])}te(e,de(ue(768,190,f=>{f.fillStyle="#c8332c",f.fillRect(0,0,768,190),f.fillStyle="#ffe14d",f.font=`bold 92px ${An}`,f.textAlign="center",f.fillText(o[0],384,112),f.fillStyle="#fff",f.font=`40px ${An}`,f.fillText(o[1],384,170)}),{emissive:"#fff",emissiveIntensity:0}),3.6,.9,88.03,2.98,l,-Math.PI/2);for(let f of[-1,1])n.tube("metal",.025,[83.6,.95,l+f*.75],[86.8,.95,l+f*.75],"#c8ced2");for(let f of[-1,1])for(let u of[83.6,85.2,86.8])n.tube("metal",.025,[u,0,l+f*.75],[u,.95,l+f*.75],"#c8ced2");t.col(87.2,92,l-2.4,l+2.4,0,5);for(let f of[-1,1])t.col(83.6,86.8,l+f*.75-.04,l+f*.75+.04,0,1);t.serve.push({x:86.9,z:l,dish:o[0]})});for(let o=56;o<88;o+=6)for(let c=-72;c<-46;c+=6){n.box("paint",1.3,.05,.14,o,r-.1,c,"#eee");let l=new Zt(new Qe(1.2,.03,.08),t.cantLamp||=new We({color:"#fff"}));l.position.set(o,r-.14,c),e.add(l)}te(e,de(pn("进餐时间 15 分钟   吃完即走   不得交谈",2048,160)),15,1.15,72,4.3,-74.7),te(e,de(pn("粒粒皆辛苦  分分皆血汗",2048,160)),15,1.15,72,4.3,-45.3,Math.PI);for(let o=0;o<20;o++){let c=new Zt(new rn(.28,2.7),t.strip||=new Pe({color:"#cfe4ea",transparent:!0,opacity:.32,roughness:.1,side:Ne,depthWrite:!1}));c.position.set(52,1.4,-62.8+o*.29),c.rotation.y=Math.PI/2+.12,e.add(c)}return n.flush(),e}function Fx(i,t,e,n,s){i.box("metal",.32,.018,.24,t,e,n,"#c2c9cd",{r:.008});let r=[["#f5f1e4",0,.05],["#b5532c",-.09,-.06],["#7fa348",.01,-.06],["#e0b040",.1,-.06]];for(let[a,o,c]of r)for(let l=0;l<6;l++)i.sph("plastic",.035,t+o+(s()-.5)*.06,e+.014,n+c+(s()-.5)*.05,a,[1,.4,1])}var Kl=class{constructor(t,e){this.scene=t,this.R=e,this.cols=[],this.lampOn=!0,this.flicker=1}col(t,e,n,s,r=-1,a=9,o){let c={x0:t,x1:e,z0:n,z1:s,y0:r,y1:a,tag:o,on:!0};return this.cols.push(c),c}async build(t){od(),await t(.15),this.sky=new $l(this.scene,this.R),this.gClass=hd(this.scene,this),await t(.4),this.gCampus=ud(this.scene,this),await t(.75),this.gDorm=fd(this.scene,this),this.gCant=pd(this.scene,this),await t(1);{let n="王李张刘陈杨赵黄周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧",s=["伟","静怡","浩然","子涵","宇轩","梓萱","博文","思雨","佳琪","婷","志强","明远","欣怡","雪"];Ra(this,Array.from({length:126},(r,a)=>({rank:a+1,name:a?n[a*7%30]+s[a*5%14]:"林知远",score:728-Math.round(a*.62)})),"上次月考 年级前 126 名")}this.zones=["class","dorm","dcorr","cant","stair","field"];let e=(n,s,r,a)=>{Es.uZMin.value[n].set(...s),Es.uZMax.value[n].set(...r),Es.uZWin.value[n].set(...a||[0,0,0,0])};e(0,[0,Ee.y-.02,0],[Ee.x1,Ee.y+Ee.h+.02,Ee.z1+.02],[0,0,1,4.2]),e(1,[pe.x0,-.02,pe.z0-.1],[pe.x1,pe.h+.02,pe.z1+.02],[0,0,1,2.5]),e(2,[-92,-.02,-61.2],[-52,pe.h+.1,pe.z0-.1],[1,0,0,4]),e(3,[52.1,-.02,-74.9],[91.9,5.45,-45.1],[-1,0,0,9]),e(4,[12.05,-.02,0],[15.65,7.1,8.5],[0,0,-1,3]),e(5,[-92,-.3,44],[92,25,160]),e(6,[-40,-.1,-2.75],[40,18,-.11],[0,0,-1,3]),this.spot=new pr("#ffe9c0",0,9,.42,.55,1.4),this.spot.castShadow=!0,this.spot.shadow.mapSize.set(512,512),this.spot.shadow.autoUpdate=!1,this.spot.shadow.camera.near=.05,this.scene.add(this.spot,this.spot.target),this.pt=new pa("#fff",0,14,1.5),this.scene.add(this.pt),this.spot2=new pr("#fff",0,14,.3,.5,1.2),this.scene.add(this.spot2,this.spot2.target),this.lm={class:1,dorm:1,dcorr:1,cant:1,stair:1,field:0},this.apply()}setLamps(t){Object.assign(this.lm,t),this.apply()}apply(){let t=this.sky,e=t.day??1,n=this.lm,s=this.flicker,r=(o,c,l,h=[1,1.02,1.06])=>Es.uZLamp.value[o].set(h[0]*c,h[1]*c,h[2]*c,l);r(0,n.class*s*(1.05-.22*e)+.015,1.05),r(1,n.dorm*(.78-.2*e)+.045,.6,[1,1,.98]),r(2,n.dcorr*.55+.012,.4),r(3,n.cant*(1-.2*e)+.02,.7,[1.05,1,.9]),r(4,n.stair*(.6-.2*e)+.02,.5),r(5,n.field*.8,1,[1,1.02,1.05]),r(6,(n.win??1)*zt(1.1-e)*1.25,.8,[1,1.02,1.06]);let a=zt(1.15-e)*1;oe.win.emissiveIntensity=(this.lm.win??1)*a*1.25,oe.corr.emissiveIntensity=(this.lm.win??1)*a*2.2,oe.lamp.color.setScalar(n.class*s>.05?2.4*s:.28),this.dormLamp.color.setScalar(n.dorm>.05?2.4:.12),this.dormCorr.color.setScalar(n.dcorr>.05?2:.12),this.cantLamp.color.setScalar(n.cant>.05?2.2:.3),this.cantLit.color.set("#fff1d2").multiplyScalar(n.cant>.05?.9:.05),this.flood.color.setScalar(n.field>.05?6:.12),this.bulb.color.set("#ffdca8").multiplyScalar(e<.5?2.6:.5),this.dormView.material.color.copy(t.U.hor.value).lerp(t.U.zen.value,.3).multiplyScalar(.9)}lampMode(t){let e={class:{x:5.8,y:Ee.y+2.86,z:4.2,w:6.4,d:5.2,floor:Ee.y,I:1.15,color:"#f3f7ff",zone:0},dorm:{x:(pe.x0+pe.x1)/2,y:3.1,z:(pe.z0+pe.z1)/2,w:2.2,d:3.8,floor:0,I:1,color:"#fff6e6",zone:1},cant:{x:72,y:5.2,z:-60,w:20.5,d:15.5,floor:0,I:1,color:"#fff2dc",zone:3},field:{x:0,y:40,z:95,w:95,d:62,floor:0,I:1.2,color:"#eaf2ff",zone:5}}[t]||null;this.sky.lamp=e,Es.uLampZone.value=e?e.zone:-1}setTime(t,e={}){this.sky.set(t,e),this.apply()}show(t){for(let e in t)this["g"+e[0].toUpperCase()+e.slice(1)].visible=t[e]}groundY(t,e,n){if(t>12&&t<15.65&&e>0&&e<8.5){if(e>=5.2)return 1.8;if(e<1.2)return n>1.9?3.6:0;let s=(e-1.2)/4;return t<13.85?3.6-1.8*s:1.8*s}return e>-2.65&&e<8.6&&t>-40&&t<40&&n>2.2?e>Ee.z0&&t>0&&t<1.36&&e>1.95&&e<6.55?3.76:3.6:0}collide(t,e,n){for(let s=0;s<2;s++)for(let r of this.cols){if(!r.on||n+1.6<r.y0||n+.35>r.y1)continue;let a=zt(t.x,r.x0,r.x1),o=zt(t.z,r.z0,r.z1),c=t.x-a,l=t.z-o,h=c*c+l*l;if(!(h>=e*e))if(h>1e-8){let f=Math.sqrt(h),u=(e-f)/f;t.x+=c*u,t.z+=l*u}else{let f=t.x-r.x0,u=r.x1-t.x,p=t.z-r.z0,g=r.z1-t.z,x=Math.min(f,u,p,g);x===f?t.x=r.x0-e:x===u?t.x=r.x1+e:x===p?t.z=r.z0-e:t.z=r.z1+e}}}setDoor(t,e){let n=this.doors[t];n&&(n.userData.to=e)}update(t,e,n,s){this.sky.update(t,n),this.sway.value+=t;for(let c in this.doors){let l=this.doors[c],h=l.userData;h.open=jt(h.open,h.to||0,6,t),l.rotation.y=h.dir*h.max*h.open}if(this.fansOn&&this.fans.forEach((c,l)=>c.rotation.y+=t*(7+l)),this.clock){let c=s*60;this.clock.s.rotation.z=-(Math.floor(c)%60)/60*6.2832,this.clock.m.rotation.z=-(s%60)/60*6.2832,this.clock.h.rotation.z=-(s%720)/720*6.2832}this.camLed.visible=Math.floor(e*1.4)%2===0;let r=this.flag,a=r.geometry.attributes.position,o=r.userData.p;if(n.position.y<3||n.position.z<0){for(let c=0;c<a.count;c++){let l=o[c*3]+1.44;a.array[c*3+2]=Math.sin(l*2.6-e*5)*.1*l+Math.sin(l*4.1-e*7+o[c*3+1])*.04*l,a.array[c*3+1]=o[c*3+1]-l*l*.03}a.needsUpdate=!0}}};var Bh=["hips","spine","chest","neck","head","uaL","faL","hdL","uaR","faR","hdR","thL","shL","ftL","thR","shR","ftR"],md=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],kx=[[0,.93,0],[0,.1,0],[0,.17,0],[0,.25,-.005],[0,.09,.012],[.163,.188,-.005],[0,-.268,0],[0,-.245,0],[-.163,.188,-.005],[0,-.268,0],[0,-.245,0],[.086,-.02,0],[0,-.42,0],[0,-.41,0],[-.086,-.02,0],[0,-.42,0],[0,-.41,0]],Ia=Bh.length,Rs=40*Math.PI/180;function Pa(i){let t=[],e=new sn,n=new vn,s=new H(1,1,1),r=new H;for(let a=0;a<Ia;a++){let o=i[Bh[a]]||[0,0,0],c=kx[a];r.set(c[0],c[1],c[2]),a===0&&i.root&&r.add(new H(...i.root));let l=new le().compose(r,n.setFromEuler(e.set(o[0],o[1],o[2],"XYZ")),s);t.push(md[a]<0?l:new le().multiplyMatrices(t[md[a]],l))}return t}var zx={uaL:[0,0,Rs],uaR:[0,0,-Rs]},gd=Pa(zx),Ox=gd.map(i=>i.clone().invert()),Ts=gd.map(i=>{let t=new H().setFromMatrixPosition(i);return[t.x,t.y,t.z]}),ne=Object.fromEntries(Bh.map((i,t)=>[i,t]));function xd(i,t,e){let n=Pa(i),s=new le;for(let r=0;r<Ia;r++){let a=s.multiplyMatrices(n[r],Ox[r]).elements;for(let o=0;o<3;o++)for(let c=0;c<4;c++)t[e+r*12+o*4+c]=a[c*4+o]}}var Ca=(i,t,e)=>Math.sqrt(i*i+t*t+e*e),As=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Zi=(i,t,e)=>-As(-i,-t,e),He=(i,t,e,n,s=1,r=1)=>{let a=i[0]*r,o=i[1],c=i[2]*s,l=t[0]*r-a,h=t[1]-o,f=t[2]*s-c,u=l*l+h*h+f*f,p=1/Math.max(s,r,1);return(g,x,m)=>{let d=g*r-a,M=x-o,b=m*s-c,_=zt((d*l+M*h+b*f)/u);return(Ca(d-l*_,M-h*_,b-f*_)-(e+(n-e)*_))*p}},mn=(i,t)=>(e,n,s)=>{let r=e-i[0],a=n-i[1],o=s-i[2],c=Ca(r/t[0],a/t[1],o/t[2]),l=Ca(r/t[0]**2,a/t[1]**2,o/t[2]**2);return l<1e-6?-Math.min(...t):c*(c-1)/l},Bx=(i,t,e)=>(n,s,r)=>{let a=Math.abs(n-i[0])-t[0]+e,o=Math.abs(s-i[1])-t[1]+e,c=Math.abs(r-i[2])-t[2]+e;return Ca(Math.max(a,0),Math.max(o,0),Math.max(c,0))+Math.min(Math.max(a,o,c),0)-e};var zh=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Hx(i,t,e){let[n,s,r,a,o,c]=t,l=Math.ceil((a-n)/e)+1,h=Math.ceil((o-s)/e)+1,f=Math.ceil((c-r)/e)+1,u=new Float32Array(l*h*f),p=0;for(let A=0;A<f;A++)for(let y=0;y<h;y++)for(let v=0;v<l;v++)u[p++]=i(n+v*e,s+y*e,r+A*e);let g=new Int32Array(l*h*f).fill(-1),x=[],m=[],d=1,M=l,b=l*h,_=[0,d,M,d+M,b,b+d,b+M,b+d+M],E=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],I=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let A=0;A<f-1;A++)for(let y=0;y<h-1;y++)for(let v=0;v<l-1;v++){let w=v+y*M+A*b,U=0;for(let W=0;W<8;W++)u[w+_[W]]<0&&(U|=1<<W);if(U===0||U===255)continue;let O=0,T=0,L=0,N=0;for(let[W,V]of I){let Y=u[w+_[W]],S=u[w+_[V]];if(Y<0==S<0)continue;let R=Y/(Y-S);T+=E[W][0]+(E[V][0]-E[W][0])*R,L+=E[W][1]+(E[V][1]-E[W][1])*R,N+=E[W][2]+(E[V][2]-E[W][2])*R,O++}g[w]=x.length/3,x.push(n+(v+T/O)*e,s+(y+L/O)*e,r+(A+N/O)*e)}let D=(A,y,v,w,U)=>{A<0||y<0||v<0||w<0||(U?m.push(A,y,v,A,v,w):m.push(A,v,y,A,w,v))};for(let A=1;A<f-1;A++)for(let y=1;y<h-1;y++)for(let v=1;v<l-1;v++){let w=v+y*M+A*b,U=u[w]<0;U!==u[w+d]<0&&D(g[w],g[w-M],g[w-M-b],g[w-b],U),U!==u[w+M]<0&&D(g[w],g[w-b],g[w-b-d],g[w-d],U),U!==u[w+b]<0&&D(g[w],g[w-d],g[w-d-M],g[w-M],U)}return{pos:x,idx:m}}var Ge={JACKET:0,PANTS:1,SHOE:2,SKIN:3,HEAD:4,HAIR:5,GLASS:6,BOOK:7,PEN:8,HAT:9},gn={GLASSES:1,BOOKLET:2,PEN:4,HAT:8,NOHEAD:16},Vx={boy:{sh:1,belly:0,hip:1,arm:1,leg:1,hair:"crop",jaw:1},girl:{sh:.9,belly:0,hip:1.03,arm:.88,leg:.92,hair:"bob",jaw:.88},man:{sh:1.06,belly:.055,hip:1.05,arm:1.05,leg:1.04,hair:"thin",jaw:1.1,adult:1},woman:{sh:.97,belly:.03,hip:1.12,arm:1.02,leg:1.05,hair:"curl",jaw:.95,adult:1}};function Wx(i){let t=[],e=i.sh,n=Ts[ne.uaL],s=Ts[ne.faL],r=Ts[ne.hdL],a=Ts[ne.thL],o=Ts[ne.shL],c=Ts[ne.ftL],l=y=>[-y[0],y[1],y[2]],h=(y,v,w,U,O)=>O*Math.sin((v*95+y*28+on(y*14,v*9,w*14)*5.5)*U),f=[{f:He([0,1,0],[0,1.33,-.005],.148*e+i.belly*.4,.162*e,1.42),b:"t"},{f:mn([0,1.03,.028+i.belly*.7],[.135+i.belly*.5,.125,.088+i.belly]),b:"t"},{f:mn([0,.945,.004],[.156*i.hip+i.belly*.4,.052,.118+i.belly*.7]),b:"t"},{f:mn([0,1.305,.012],[.142*e,.115,.106]),b:"t"},{f:He([-.115*e,1.405,-.006],[.115*e,1.405,-.006],.058,.058,1),b:"t"},{f:He([0,1.41,-.008],[0,1.452,-.006],.092,.07,1.05),b:"t"}];(i.hair==="bob"||i.hair==="curl")&&f.push({f:mn([0,1.27,.062],[.115,.062,.064]),b:"t"});for(let y of[v=>v,l]){let v=y===l,w=y([n[0]*e,n[1],n[2]]),U=y(s),O=y(r),T=i.arm;f.push({f:He(w,U,.062*T,.052*T),b:v?ne.uaR:ne.uaL},{f:He(U,zh(U,O,.9),.052*T,.045*T),b:v?ne.faR:ne.faL},{f:He(zh(U,O,.86),zh(U,O,.97),.043*T,.039*T),b:v?ne.faR:ne.faL})}t.push({mat:Ge.JACKET,prims:f,k:.045,bb:[-.62,.84,-.2,.62,1.56,.3],cell:1,post:(y,v,w,U)=>{let O=Math.abs(v),T=Math.exp(-(((O-s[0])**2+(w-s[1])**2)/.006)),L=Math.exp(-(((O-.165)**2+(w-1.27)**2)/.006)),N=Math.exp(-((w-.995)**2)/.0022)*(O<.22?1:0),W=Math.exp(-(((O-r[0])**2+(w-r[1])**2)/.0035));return y+h(v,w,U,1,.0042)*(T+W*.8)+h(v*2,w,U,.75,.0045)*L+h(v,w,U,.9,.0042)*N+on(v*9,w*9,U*9)*.0028}});let u=He([0,1.36,-.012],[0,1.52,-.01],.098,.0575,1.04),p=He([0,1.36,-.012],[0,1.54,-.01],.088,.0475,1.04);t.push({mat:Ge.JACKET,prims:[{f:(y,v,w)=>{let U=1.492-w*.16-.016*Math.exp(-((y/.014)**2))*(w>0?1:0);return Zi(Zi(u(y,v,w),-p(y,v,w),.003),Math.max(v-U,1.4-v),.006)},b:"t"}],k:.01,bb:[-.13,1.38,-.13,.13,1.53,.13],cell:.42});let g=[{f:He([0,.93,0],[0,.88,-.004],.118*i.hip+i.belly*.2,.126*i.hip,1.32),b:ne.hips}];for(let y of[v=>v,l]){let v=y===l,w=y(a),U=y(o),O=y([c[0],.075,-.004]);g.push({f:He(w,U,.087*i.leg,.063*i.leg),b:v?ne.thR:ne.thL},{f:He(U,O,.062*i.leg,.057*i.leg),b:v?ne.shR:ne.shL})}t.push({mat:Ge.PANTS,prims:g,k:.03,bb:[-.24,.02,-.17,.24,1.06,.2],cell:1,post:(y,v,w,U)=>{let O=Math.exp(-((w-.5)**2)/.008),T=Math.exp(-((w-.13)**2)/.006);return y=Math.max(y,.045-w,w-.965),y+h(v,w,U,.9,.0042)*O+h(v,w,U,.7,.0065)*T+on(v*9,w*7,U*9)*.003}});let x=[];for(let y of[1,-1]){let v=c[0]*y,w=y>0?ne.ftL:ne.ftR;x.push({f:mn([v,.048,.055],[.046,.046,.125]),b:w},{f:mn([v,.068,-.02],[.043,.055,.062]),b:w},{f:Bx([v,.016,.038],[.046,.016,.125],.014),b:w})}t.push({mat:Ge.SHOE,prims:x,k:.015,bb:[-.17,-.01,-.13,.17,.14,.21],cell:.8});for(let y of[1,-1]){let v=y>0?r:l(r),w=[Math.sin(Rs)*y,-Math.cos(Rs),0],U=[Math.cos(Rs)*y,Math.sin(Rs),0],O=(V,Y,S)=>[v[0]+w[0]*V+U[0]*S,v[1]+w[1]*V+U[1]*S,v[2]+Y],T=y>0?ne.hdL:ne.hdR,L=[{f:He(O(-.03,0,0),O(.02,0,0),.0235,.024,1),b:T},{f:He(O(.03,.016,0),O(.074,.021,-.002),.0175,.0155),b:T},{f:He(O(.03,-.014,0),O(.072,-.02,-.002),.0175,.0145),b:T}],N=[[.024,.078,.072,.0083],[.0085,.083,.08,.0086],[-.0075,.08,.074,.0083],[-.022,.073,.058,.0072]];for(let[V,Y,S,R]of N)L.push({f:He(O(Y,V,-.001),O(Y+S*.48,V*1.05,-.01),R,R*.95),b:T},{f:He(O(Y+S*.48,V*1.05,-.01),O(Y+S*.86,V*1.02,-.032),R*.95,R*.8),b:T});L.push({f:He(O(.018,.022,-.004),O(.052,.046,-.016),.0125,.0098),b:T},{f:He(O(.052,.046,-.016),O(.079,.046,-.03),.0098,.0082),b:T});let W=O(.07,.01,-.01);t.push({mat:Ge.SKIN,prims:L,k:.007,bb:[W[0]-.13,W[1]-.13,-.06,W[0]+.13,W[1]+.13,.08],cell:.34})}let m=i.jaw,d=[{f:He([0,1.4,-.016],[0,1.56,-.012],.047*Math.sqrt(m),.043*Math.sqrt(m)),b:ne.neck},{f:mn([0,1.682,-.008],[.0805,.098,.0985]),b:ne.head},{f:mn([0,1.632,.022],[.0665*m,.075,.073]),b:ne.head},{f:mn([0,1.58,.046],[.043*m,.034,.043]),b:ne.head},{f:mn([.036,1.622,.049],[.032,.032,.034]),b:ne.head},{f:mn([-.036,1.622,.049],[.032,.032,.034]),b:ne.head}],M=He([0,1.668,.087],[0,1.6365,.1035],.0065,.0105),b=mn([0,1.634,.096],[.0165,.0085,.011]),_=[mn([.083,1.648,-.008],[.0125,.029,.018]),mn([-.083,1.648,-.008],[.0125,.029,.018])];t.push({mat:Ge.HEAD,prims:d,k:.026,bb:[-.12,1.38,-.13,.12,1.8,.14],cell:.5,post:(y,v,w,U)=>{y=As(y,M(v,w,U),.012),y=As(y,b(v,w,U),.008),y=As(y,_[0](v,w,U),.007),y=As(y,_[1](v,w,U),.007);let O=Math.abs(v);return U>0&&(y+=.0052*Math.exp(-(((O-.031)/.019)**2+((w-1.662)/.012)**2)),y-=.0026*Math.exp(-(((O-.03)/.024)**2+((w-1.688)/.007)**2)),y-=.0034*Math.exp(-((v/.017)**2+((w-1.6085)/.0042)**2))+.004*Math.exp(-((v/.014)**2+((w-1.6005)/.0045)**2)),y+=.0026*Math.exp(-((v/.024)**2+((w-1.6045)/.0016)**2))),y}});let E=(y,v,w)=>As(mn([0,1.682,-.008],[.0805,.098,.0985])(y,v,w),mn([0,1.632,0],[.069,.075,.08])(y,v,w),.03),I=(y,v,w,U)=>{let O=Math.atan2(y,w+.02);return U*(Math.sin(O*34+on(y*30,v*12,w*30)*3.4)*.5+on(O*14,v*34,3)*.8)},D,A=[-.14,1.5,-.15,.14,1.84,.15];return i.hair==="crop"?D=(y,v,w)=>{let U=ve(1.66,1.76,v),O=E(y,v,w)-(.005+U*.013)+I(y,v,w,.0034+U*.003),T=1.7205+on(y*95,1,2)*.0075-Math.abs(y)*.1,L=w>.012?T-v:0,N=w<=.02&&w>-.03?1.648-v+(w+.03)*.25:w<=-.03?1.598-v:0;return Math.abs(y)>.055&&w>.012&&(L=Math.min(L,Math.max(1.668-v,w-.03))),Zi(O,w>.012?L:N,.007)}:i.hair==="bob"?D=(y,v,w)=>{let U=ve(1.68,1.58,v),O=E(y,Math.max(v,1.645),w)-(.015+U*.011),T=O+I(y,v,w,.0044),L=Math.atan2(Math.abs(y),w+.01),N=1.69+.006*Math.sin(y*85)+Math.abs(y)*.06,W=ve(.72,.86,L),V=N*(1-W)+1.572*W-v;return Zi(Zi(T,V,.007),-(E(y,v,w)+.006),.004)}:i.hair==="thin"?D=(y,v,w)=>{let U=E(y,v,w)-(.007+ve(1.7,1.76,v)*.008)+I(y,v,w,.0032),O=1.735-Math.max(0,.05-Math.abs(y))*.25,T=w>.004?O-v:w>-.03?1.65-v:1.605-v;return Zi(U,T,.006)}:D=(y,v,w)=>{let U=E(y,Math.max(v,1.64),w)-.026+on(y*46,v*46,w*46)*.0125+on(y*90,v*90,w*90)*.004,O=Math.atan2(Math.abs(y),w+.01),T=ve(.75,.95,O),L=1.708*(1-T)+1.578*T-v;return Zi(Zi(U,L,.012),-(E(y,v,w)+.006),.004)},t.push({mat:Ge.HAIR,prims:[{f:D,b:ne.head}],k:.01,bb:A,cell:.5}),t.push({mat:Ge.HAT,prims:[{f:(y,v,w)=>{let U=Math.min(He([0,1.735,-.01],[0,1.8,-.022],.108,.098,.93)(y,v,w));return Math.max(U,1.712-v+w*.12)+on(y*30,v*30,w*30)*.003},b:ne.head}],k:.01,bb:[-.14,1.66,-.17,.14,1.93,.15],cell:.9}),t}function Gx(i){let t=[],e=(r,a,o)=>{r=r.index?r.toNonIndexed():r,t.push({pos:Array.from(r.attributes.position.array),nor:Array.from(r.attributes.normal.array),mat:a,bone:o})};for(let r of[1,-1])e(new ps(.0225,.0021,5,18).scale(1.12,.86,1).translate(.0325*r,1.6595,.1005),Ge.GLASS,ne.head),e(new Qe(.0028,.0035,.112).rotateY(-.06*r).translate(.0725*r,1.664,.046),Ge.GLASS,ne.head),e(new Qe(.018,.004,.003).rotateY(.35*r).translate(.064*r,1.664,.097),Ge.GLASS,ne.head);e(new Qe(.018,.0028,.003).translate(0,1.665,.106),Ge.GLASS,ne.head);let n=Ts[ne.hdR],s=new le().makeRotationZ(-Rs).setPosition(n[0],n[1],n[2]);return e(new Qe(.006,.125,.088).translate(.03,-.092,.012).applyMatrix4(s),Ge.BOOK,ne.hdR),e(new wn(.0036,.0036,.13,8).translate(0,.035,0).rotateX(-.65).rotateZ(-.35).translate(.036,-.118,.036).applyMatrix4(s),Ge.PEN,ne.hdR),e(new us(.0036,.012,8).rotateX(Math.PI).translate(0,-.036,0).rotateX(-.65).rotateZ(-.35).translate(.036,-.118,.036).applyMatrix4(s),Ge.PEN,ne.hdR),t}var qx=[.0135,.029,.05],Oh={};function yd(i,t){let e=i+t;if(Oh[e])return Oh[e];let n=Vx[i],s=[],r=[],a=[],o=[],c=[],l=[];for(let u of Wx(n)){if(u.mat===Ge.HAT&&i!=="woman")continue;let p=qx[t]*u.cell;t===2&&(p=Math.max(p,u.mat===Ge.SKIN?.026:.03));let g=(b,_,E)=>{let I=9;for(let D of u.prims)I=As(I,D.f(b,_,E),u.k);return u.post?u.post(I,b,_,E):I},{pos:x,idx:m}=Hx(g,u.bb,p),d=s.length/3,M=.0022+p*.12;for(let b=0;b<x.length;b+=3){let _=x[b],E=x[b+1],I=x[b+2];s.push(_,E,I);let D=g(_+M,E,I)-g(_-M,E,I),A=g(_,E+M,I)-g(_,E-M,I),y=g(_,E,I+M)-g(_,E,I-M),v=Ca(D,A,y)||1;r.push(D/v,A/v,y/v);let w=new Float32Array(Ia),U=u.mat===Ge.PANTS?.028:.02;for(let L of u.prims){let N=Math.exp(-Math.max(L.f(_,E,I),0)/U)+1e-6;if(L.b==="t"){let W=1-ve(.96,1.06,E),V=ve(1.42,1.5,E),Y=ve(1.08,1.25,E);w[0]=Math.max(w[0],N*W),w[1]=Math.max(w[1],N*(1-W)*(1-Y)),w[2]=Math.max(w[2],N*Y*(1-V*.5)),w[3]=Math.max(w[3],N*V*.5)}else w[L.b]=Math.max(w[L.b],N)}if(u.mat===Ge.HEAD){let L=ve(1.5,1.575,E);w[ne.head]=L,w[ne.neck]=(1-L)*ve(1.4,1.45,E),w[ne.chest]=(1-L)*(1-ve(1.4,1.45,E))}let O=[...w.keys()].sort((L,N)=>w[N]-w[L]),T=w[O[0]]+w[O[1]];a.push(O[0],O[1]),o.push(w[O[0]]/T,w[O[1]]/T),c.push(u.mat)}for(let b of m)l.push(b+d)}if(t<2)for(let u of Gx(n)){if(t===1&&u.mat===Ge.PEN)continue;let p=s.length/3,g=u.pos.length/3;s.push(...u.pos),r.push(...u.nor);for(let x=0;x<g;x++)a.push(u.bone,u.bone),o.push(1,0),c.push(u.mat),l.push(p+x)}let h=new Ie;h.setAttribute("position",new Qt(s,3)),h.setAttribute("normal",new Qt(r,3));let f=new Float32Array(a.length*2);for(let u=0;u<a.length/2;u++)f[u*4]=a[u*2],f[u*4+1]=a[u*2+1],f[u*4+2]=o[u*2],f[u*4+3]=c[u];return h.setAttribute("aSkin",new nn(f,4)),h.setIndex(l),Oh[e]=h}var wt=Math.sin,Da=Math.cos,Is=Math.max;function Fe(i){let t={root:i.root||[0,0,0]};for(let e of["hips","spine","chest","neck","head"])i[e]&&(t[e]=i[e]);for(let e of["ua","fa","hd","th","sh","ft"]){let n=i[e]||[0,0,0];t[e+"L"]=i[e+"L"]||n,t[e+"R"]=i[e+"R"]||[n[0],-n[1],-n[2]]}return t}function La(i,t=0){let e=Pa(i),n=e[13].elements[13],s=e[16].elements[13];return i.root=[i.root[0],i.root[1]-Math.min(n,s)+.08+t,i.root[2]],i}var Jl=(i,t,e,n,s)=>r=>{let a=r,o=-i*wt(a)-n,c=e+t*Math.pow(Is(0,Da(a+.45)),1.5);return{th:o,kn:c,ft:-(o+c)*s+.25*Is(0,-wt(a))}},Xx={root:[0,-.385,0],th:[-1.5,0,.1],sh:[1.42,0,-.06],ft:[.08,0,0]},Hh={};function $x(i,t,e,n){if(!Hh[i]){let s={};for(let[r,a]of[["L",e],["R",n]]){if(!a)continue;let o=r==="L"?7:10,c=[...t["ua"+r],...t["fa"+r]],l=c.slice(),h={...t},f=()=>{h["ua"+r]=c.slice(0,3),h["fa"+r]=c.slice(3);let g=Pa(h),x=g[o].elements,m=g[o-1].elements,d=(x[12]-a[0])**2+(x[13]-a[1])**2+(x[14]-a[2])**2+.4*Is(0,(a[3]??.795)-m[13])**2;for(let M=0;M<6;M++)d+=8e-5*(c[M]-l[M])**2;return d},u=.3,p=f();for(;u>.003;){let g=!1;for(let x of[0,1,2,3,5])for(let m of[u,-u]){c[x]+=m;let d=f();d<p-1e-9?(p=d,g=!0):c[x]-=m}g||(u*=.5)}s[r]=c.map((g,x)=>g-l[x])}Hh[i]=s}for(let s of["L","R"]){let r=Hh[i][s];r&&(t["ua"+s]=t["ua"+s].map((a,o)=>a+r[o]),t["fa"+s]=t["fa"+s].map((a,o)=>a+r[o+3]))}return t}var Ci=(i,t,e,n)=>{let s=Fe({...Xx,...i});return t?$x(t,s,e,n):s},Ql={idle:{d:4,f:i=>Fe({root:[0,-.004,0],spine:[.02,0,0],chest:[.02+.012*wt(i*se),0,0],neck:[.05,0,0],head:[.02,.06*wt(i*se),0],ua:[.04,0,.11],fa:[-.18,0,0],thL:[0,0,.04],thR:[0,0,-.04]})},stand:{d:4,f:i=>Fe({chest:[-.02+.008*wt(i*se),0,0],ua:[.03,0,.08],fa:[-.06,0,0],thL:[0,0,.02],thR:[0,0,-.02]})},walk:{d:1,f:i=>{let t=i*se,e=Jl(.44,.85,.1,.02,.62),n=e(t),s=e(t+Math.PI);return La(Fe({hips:[.03,.09*wt(t),.02*wt(t)],spine:[.02,-.08*wt(t),0],chest:[.02,-.1*wt(t),0],uaL:[.42*wt(t),0,.1],uaR:[-.42*wt(t),0,-.1],faL:[-.3-.16*Is(0,-wt(t)),0,0],faR:[-.3-.16*Is(0,wt(t)),0,0],thL:[n.th,0,.02],shL:[n.kn,0,0],ftL:[n.ft,0,0],thR:[s.th,0,-.02],shR:[s.kn,0,0],ftR:[s.ft,0,0]}))}},run:{d:1,f:i=>{let t=i*se,e=Jl(.78,1.55,.28,.2,.42),n=e(t),s=e(t+Math.PI);return La(Fe({hips:[.16,.14*wt(t),0],spine:[.08,-.14*wt(t),0],chest:[.05,-.18*wt(t),0],neck:[-.12,0,0],head:[-.08,.06*wt(t),0],uaL:[.95*wt(t)+.12,0,.16],uaR:[-.95*wt(t)+.12,0,-.16],faL:[-1.55,-.25,0],faR:[-1.55,.25,0],thL:[n.th,0,.02],shL:[n.kn,0,0],ftL:[n.ft,0,0],thR:[s.th,0,-.02],shR:[s.kn,0,0],ftR:[s.ft,0,0]}),.055*(1-Math.abs(Da(t))**.8)+.01)}},jog:{d:1,f:i=>{let t=i*se,e=Jl(.4,1.05,.16,.12,.5),n=e(t),s=e(t+Math.PI);return La(Fe({hips:[.07,.07*wt(t),0],spine:[.03,-.07*wt(t),0],chest:[.02,-.09*wt(t),0],uaL:[.5*wt(t)+.12,0,.13],uaR:[-.5*wt(t)+.12,0,-.13],faL:[-1.6,-.3,0],faR:[-1.6,.3,0],thL:[n.th,0,.02],shL:[n.kn,0,0],ftL:[n.ft,0,0],thR:[s.th,0,-.02],shR:[s.kn,0,0],ftR:[s.ft,0,0]}),.035*(1-Math.abs(Da(t))**.8)+.005)}},patrol:{d:1,f:i=>{let t=i*se,e=Jl(.34,.7,.08,.02,.62),n=e(t),s=e(t+Math.PI);return La(Fe({hips:[-.02,.06*wt(t),.02*wt(t)],chest:[-.05,-.05*wt(t),0],neck:[.04,0,0],ua:[.62,0,.26],fa:[-.62,0,-1],thL:[n.th,0,.03],shL:[n.kn,0,0],ftL:[n.ft,0,0],thR:[s.th,0,-.03],shR:[s.kn,0,0],ftR:[s.ft,0,0]}))}},handsback:{d:4,f:i=>Fe({chest:[-.05+.01*wt(i*se),0,0],neck:[.06,0,0],head:[.04,.22*wt(i*se),0],ua:[.62,0,.26],fa:[-.62,0,-1],th:[0,0,.05]})},sitWrite:{d:3,f:i=>{let t=i*se;return Ci({hips:[.1,0,0],spine:[.16,0,0],chest:[.16+.008*wt(t),-.04,0],neck:[.3,0,0],head:[.3+.03*wt(t),.07+.02*wt(t*2),.05],uaL:[-.62,0,.3],faL:[-1.02,0,-.62],hdL:[.1,0,0],uaR:[-.6+.012*wt(t*3),0,-.28],faR:[-1,0,.42+.06*wt(t)],hdR:[.12+.06*wt(t*9),0,.07*wt(t*11)]},"w",[.17,.8,.36],[-.12,.8,.39])}},sitListen:{d:5,f:i=>{let t=i*se;return Ci({hips:[.02,0,0],spine:[.05,0,0],chest:[.05+.01*wt(t),0,0],neck:[0,0,0],head:[-.04,.05*wt(t),0],uaL:[-.72,0,.16],faL:[-.88,0,-1],uaR:[-.68,0,-.16],faR:[-.88,0,1]},"l",[-.03,.8,.36],[.05,.81,.42])}},sitRead:{d:2.2,f:i=>{let t=i*se;return Ci({hips:[.02+.03*wt(t),0,0],spine:[.04,0,0],chest:[.04,0,.03*wt(t)],neck:[.08,0,0],head:[.12+.05*wt(t*2),.03,0],uaL:[-.75,0,.1],faL:[-1.35,0,-.35],uaR:[-.75,0,-.1],faR:[-1.35,0,.35]})}},sitDoze:{d:5,f:i=>{let t=i*se;return Ci({root:[0,-.385,0],hips:[.27,0,0],spine:[.3,0,0],chest:[.28+.015*wt(t),0,0],neck:[.4,.3,0],head:[.3,.7,.1],uaL:[-1.45,0,.32],faL:[-.72,0,-1.25],uaR:[-1.45,0,-.32],faR:[-.72,0,1.25]},"d",[-.1,.8,.43],[.12,.81,.49])}},sitNod:{d:4,f:i=>{let t=i*se,e=Math.pow(.5-.5*Da(t),2);return Ci({hips:[.05,0,0],spine:[.1,0,0],chest:[.12,0,0],neck:[.18+.35*e,0,.04],head:[.12+.38*e,0,.08],uaL:[-.62,0,.22],faL:[-1.02,0,-.8],uaR:[-.6,0,-.22],faR:[-1,0,.6]},"n",[.14,.8,.36],[-.1,.8,.38])}},sitEat:{d:1.4,f:i=>{let t=i*se,e=.5+.5*wt(t);return Ci({hips:[.16,0,0],spine:[.2,0,0],chest:[.18,0,0],neck:[.2,0,0],head:[.25-.1*e,0,0],uaL:[-.62,0,.26],faL:[-1.05,0,-.7],uaR:[-.62-.28*e,0,-.3],faR:[-1.05-.72*e,0,.55],hdR:[-.2*e,0,0]},"e",[.15,.8,.37],[-.12,.84,.36])}},sitLookSide:{d:4,f:i=>Ci({spine:[.06,.15,0],chest:[.05,.25,0],neck:[.02,.3,0],head:[-.05,.35+.04*wt(i*se),0],uaL:[-.7,0,.16],faL:[-.88,0,-.9],uaR:[-.66,0,-.16],faR:[-.9,0,.9]},"k",[.1,.8,.36],[-.12,.8,.36])},sitCry:{d:2.4,f:i=>{let t=i*se;return Ci({hips:[.12,0,0],spine:[.2,0,0],chest:[.24+.02*wt(t*2),0,0],neck:[.4,0,0],head:[.45,0,0],ua:[-1,0,.14],fa:[-1.75,0,-.42]},"c",[.07,1.02,.3],[-.07,1.02,.3])}},standRead:{d:2,f:i=>{let t=i*se;return Fe({spine:[.01,0,0],chest:[.03,0,.025*wt(t)],neck:[.14,0,0],head:[.14+.05*wt(t*2),0,0],uaL:[-.42,0,.1],faL:[-1.5,0,-.42],uaR:[-.42,0,-.1],faR:[-1.5,0,.42],th:[0,0,.03]})}},teach:{d:6,f:i=>{let t=i*se;return Fe({spine:[.02,.08*wt(t),0],chest:[.02,.1*wt(t),0],neck:[.05,0,0],head:[.04,.18*wt(t),0],uaL:[-.35,0,.16],faL:[-1.25,0,-.35],uaR:[-.75-.32*wt(t*2),0,-.35],faR:[-1.05+.35*wt(t*3),0,.2],hdR:[0,0,.2*wt(t*2)],th:[0,0,.05]})}},board:{d:2.4,f:i=>{let t=i*se;return Fe({chest:[-.03,-.1,0],neck:[-.08,0,0],head:[-.1,.05,0],ua:[.05,0,.12],uaR:[-2+.06*wt(t*2),0,-.12+.1*wt(t)],faR:[-.62+.06*wt(t*5),0,.1],fa:[-.4,0,0],th:[0,0,.04]})}},point:{d:3,f:i=>Fe({hips:[.03,0,0],chest:[.05,.15,0],neck:[.05,0,0],ua:[.1,0,.14],fa:[-.5,0,0],uaR:[-1.48,.25,-.1],faR:[-.12+.05*wt(i*se),0,0],th:[0,0,.05]})},peek:{d:5,f:i=>Fe({hips:[.06,0,0],spine:[.05,0,0],chest:[.05,0,0],neck:[.08,0,0],head:[.05,.3*wt(i*se),0],ua:[.62,0,.26],fa:[-.62,0,-1],th:[-.05,0,.05]})},fist:{d:.8,f:i=>{let t=wt(i*se);return Fe({chest:[-.08,.05,0],neck:[-.1,0,0],head:[-.14,0,0],ua:[.05,0,.1],fa:[-.12,0,0],uaR:[-2.7-.22*t,0,-.18],faR:[-.45-.5*Is(0,-t),0,0],th:[0,0,.06]})}},oath:{d:4,f:i=>Fe({chest:[-.05+.01*wt(i*se),0,0],neck:[-.04,0,0],ua:[.03,0,.08],fa:[-.06,0,0],uaR:[-.55,0,-.95],faR:[-2.15,0,.15],th:[0,0,.03]})},cheer:{d:.9,f:i=>{let t=wt(i*se);return La(Fe({chest:[-.1,0,0],head:[-.2,0,0],uaL:[-2.75+.2*t,0,.35],uaR:[-2.75-.2*t,0,-.35],fa:[-.35,0,0],th:[-.12-.1*t,0,.06],sh:[.25+.2*t,0,0]}),.06*Is(0,-t))}},tray:{d:1,f:i=>{let t=Ql.walk.f(i);return t.uaL=[-.35,0,.12],t.uaR=[-.35,0,-.12],t.faL=[-1.22,0,-.12],t.faR=[-1.22,0,.12],t}},trayStand:{d:4,f:i=>Fe({neck:[.12,0,0],head:[.05,.1*wt(i*se),0],ua:[-.35,0,.12],fa:[-1.22,0,-.12],th:[0,0,.03]})},serve:{d:2.2,f:i=>{let t=i*se;return Fe({spine:[.14,0,0],chest:[.12,.12*wt(t),0],neck:[.15,0,0],ua:[-.45,0,.16],fa:[-.95,0,-.15],uaR:[-.75+.25*wt(t),0,-.25],faR:[-.8+.3*Da(t),0,.1],th:[0,0,.04]})}},phone:{d:5,f:i=>Fe({chest:[.05,0,0],neck:[.15,0,0],head:[.12,0,-.12],ua:[.04,0,.1],fa:[-.2,0,0],uaR:[-1,0,-.42],faR:[-2.28,0,.3],th:[0,0,.03]})},lie:{d:5,f:i=>Fe({root:[0,-.8,-.93],hips:[-Math.PI/2,0,0],chest:[.03+.015*wt(i*se),0,0],neck:[.15,0,0],ua:[-.12,0,.16],fa:[-.75,0,-.5],th:[-.02,0,.06]})},lieSide:{d:5,f:i=>Fe({root:[0,-.78,-.93],hips:[-Math.PI/2,-1.35,0],spine:[.15,0,0],chest:[.12+.015*wt(i*se),0,0],neck:[.2,0,0],ua:[-.9,0,.1],fa:[-1.5,0,0],th:[-.85,0,0],sh:[1.2,0,0]})},sitBed:{d:5,f:i=>Ci({root:[0,-.4,0],hips:[.05,0,0],spine:[.25,0,0],chest:[.22+.01*wt(i*se),0,0],neck:[.25,0,0],head:[.2,0,0],ua:[-.42,0,.1],fa:[-.7,0,-.25]})},bow:{d:4,f:i=>Fe({spine:[.12,0,0],chest:[.12,0,0],neck:[.45,0,0],head:[.35+.03*wt(i*se),0,0],ua:[-.05,0,.06],fa:[-.45,0,-.45],th:[0,0,.02]})},wash:{d:1.2,f:i=>{let t=wt(i*se);return Fe({hips:[.22,0,0],spine:[.2,0,0],chest:[.15,0,0],neck:[.1,0,0],ua:[-.4,0,.1],fa:[-1.3,0,-.3],uaR:[-.75,0,-.35],faR:[-1.9+.1*t,0,.4+.1*t],th:[-.15,0,.04],sh:[.05,0,0]})}}},Cs=32;function vd(){let i=Object.keys(Ql),t=i.length*(Cs+1),e=Ia*3,n=new Float32Array(e*t*4),s={};i.forEach((a,o)=>{s[a]={start:o*(Cs+1),n:Cs,d:Ql[a].d};for(let c=0;c<=Cs;c++)xd(Ql[a].f(c===Cs?0:c/Cs),n,(o*(Cs+1)+c)*e*4)});let r=new lr(n,e,t,Tn,Fn);return r.needsUpdate=!0,{tex:r,info:s}}var Wt={OPEN:0,CLOSED:1,TIRED:2,TALK:3,BLANK:4,SMILE:5,SAD:6,STERN:7},Ls=6,Rn=384,Ft=i=>(i+.1)/.2*Rn,Ut=i=>(1.76-i)/.22*Rn,ke=Rn/.2;function _d(){let i=document.createElement("canvas");i.width=Rn*8,i.height=Rn*Ls;let t=i.getContext("2d");t.fillStyle="rgb(128,128,128)",t.fillRect(0,0,i.width,i.height);for(let n=0;n<Ls;n++)for(let s=0;s<8;s++)t.save(),t.beginPath(),t.rect(s*Rn,n*Rn,Rn,Rn),t.clip(),t.translate(s*Rn,n*Rn),Yx(t,n,s),t.restore();let e=new Si(i);return e.anisotropy=4,e.colorSpace=Qn,e.generateMipmaps=!0,e}function Ps(i,t,e,n,s,r,a){i.save(),i.translate(Ft(t),Ut(e)),i.scale(n*ke,s*ke);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(${r},${a})`),o.addColorStop(1,`rgba(${r},0)`),i.fillStyle=o,i.beginPath(),i.arc(0,0,1,0,7),i.fill(),i.restore()}function Yx(i,t,e){let n=t===3||t===4,s=t===5,r=ce(t*77+5);if(e===Wt.BLANK){Ps(i,.031,1.662,.022,.012,"100,92,92",.35),Ps(i,-.031,1.662,.022,.012,"100,92,92",.35);return}i.lineCap="round",i.lineJoin="round",Ps(i,.044,1.632,.024,.018,"150,112,108",n?.6:.38),Ps(i,-.044,1.632,.024,.018,"150,112,108",n?.6:.38),Ps(i,0,1.6365,.016,.012,"146,112,106",.4);let a=e===Wt.TIRED||e===Wt.CLOSED||e===Wt.SAD;for(let h of[1,-1]){let f=.0315*h,u=1.6605,p=.0172+(n?.0012:0)-(s?.0012:0),g=(e===Wt.CLOSED?0:e===Wt.TIRED?.0046:e===Wt.SMILE?.0062:e===Wt.STERN?.0064:n?.0094:.0078)-(s?8e-4:0)-[0,8e-4,-3e-4,0,5e-4,0][t];if(Ps(i,f,u+.003,.022,.013,"112,98,94",.5),(a||s)&&(Ps(i,f,u-.0095,.019,.0075,"92,84,98",.75),i.strokeStyle="rgba(90,76,76,.55)",i.lineWidth=.001*ke,i.beginPath(),i.ellipse(Ft(f),Ut(u-.006),.014*ke,.0062*ke,0,.35,Math.PI-.35),i.stroke()),g>0){let M=()=>{i.beginPath(),i.moveTo(Ft(f-p*h),Ut(u-.0014)),i.bezierCurveTo(Ft(f-p*.5*h),Ut(u+g*1.15),Ft(f+p*.4*h),Ut(u+g*1.35),Ft(f+p*h),Ut(u+.0014)),i.bezierCurveTo(Ft(f+p*.5*h),Ut(u-g*.95),Ft(f-p*.4*h),Ut(u-g*.85),Ft(f-p*h),Ut(u-.0014))};i.save(),M(),i.clip(),i.fillStyle="rgb(214,214,216)",i.fillRect(0,0,Rn,Rn);let b=.0084,_=u+4e-4,E=i.createRadialGradient(Ft(f),Ut(_),0,Ft(f),Ut(_),b*ke);E.addColorStop(0,"rgb(6,5,6)"),E.addColorStop(.42,"rgb(12,9,8)"),E.addColorStop(.5,"rgb(40,24,16)"),E.addColorStop(.88,"rgb(30,18,13)"),E.addColorStop(1,"rgb(12,8,8)"),i.fillStyle=E,i.beginPath(),i.arc(Ft(f),Ut(_),b*ke,0,7),i.fill(),a||(i.fillStyle="rgba(255,255,255,.95)",i.beginPath(),i.arc(Ft(f+.0026),Ut(_+.0028),.0016*ke,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.35)",i.beginPath(),i.arc(Ft(f-.0024),Ut(_-.0028),.0011*ke,0,7),i.fill()),i.fillStyle="rgba(40,34,40,.45)",i.fillRect(0,Ut(u+g*1.4),Rn,g*.75*ke),i.restore(),i.strokeStyle="rgb(22,16,15)",i.lineWidth=(n?.0021:.0017)*ke,i.beginPath(),i.moveTo(Ft(f-p*h),Ut(u-.0014)),i.bezierCurveTo(Ft(f-p*.5*h),Ut(u+g*1.15),Ft(f+p*.4*h),Ut(u+g*1.35),Ft(f+(p+.0012)*h),Ut(u+.0016)),i.stroke(),i.strokeStyle="rgba(70,52,48,.6)",i.lineWidth=8e-4*ke,i.beginPath(),i.moveTo(Ft(f-p*.8*h),Ut(u+g*.7+.0015)),i.bezierCurveTo(Ft(f-p*.3*h),Ut(u+g*1.2+.0036),Ft(f+p*.4*h),Ut(u+g*1.25+.0036),Ft(f+p*h),Ut(u+.0056)),i.stroke(),i.strokeStyle="rgba(60,44,42,.5)",i.lineWidth=8e-4*ke,i.beginPath(),i.moveTo(Ft(f+p*.9*h),Ut(u)),i.bezierCurveTo(Ft(f+p*.5*h),Ut(u-g*.95),Ft(f-p*.2*h),Ut(u-g*.9),Ft(f-p*.6*h),Ut(u-g*.6)),i.stroke()}else i.strokeStyle="rgb(26,18,18)",i.lineWidth=.0021*ke,i.beginPath(),i.moveTo(Ft(f-p*h),Ut(u-.001)),i.quadraticCurveTo(Ft(f),Ut(u-.0065),Ft(f+p*h),Ut(u-5e-4)),i.stroke();let x=(n?.0022:s?.0042:.0036)+(r()-.5)*6e-4,m=1.6805+(e===Wt.SMILE?.002:0),d=e===Wt.STERN?-.0055:e===Wt.SAD?.0045:e===Wt.TIRED?.001:-5e-4;i.fillStyle=`rgba(34,26,24,${n?.72:.85})`,i.beginPath(),i.moveTo(Ft(f-.0165*h),Ut(m+d)),i.quadraticCurveTo(Ft(f+.003*h),Ut(m+.0062),Ft(f+.0215*h),Ut(m-.0012)),i.quadraticCurveTo(Ft(f+.003*h),Ut(m+.0062-x),Ft(f-.016*h),Ut(m+d-x)),i.closePath(),i.fill()}i.fillStyle="rgba(66,44,40,.55)";for(let h of[1,-1])i.beginPath(),i.ellipse(Ft(.0062*h),Ut(1.6275),.0028*ke,.0013*ke,.3*h,0,7),i.fill();let o=1.6048,c=n?"150,86,88":"136,94,90",l=.0205-(n?.002:0);if(e===Wt.TALK)i.fillStyle="rgb(34,14,14)",i.beginPath(),i.ellipse(Ft(0),Ut(o-.001),.0125*ke,.0078*ke,0,0,7),i.fill(),i.strokeStyle=`rgba(${c},.95)`,i.lineWidth=.0034*ke,i.stroke(),i.fillStyle="rgba(214,210,205,.9)",i.fillRect(Ft(-.0075),Ut(o+.0052),.015*ke,.0022*ke);else{let h=e===Wt.SMILE?-.0055:e===Wt.SAD?.0042:e===Wt.STERN?.0028:4e-4;i.fillStyle=`rgba(${c},.8)`,i.beginPath(),i.moveTo(Ft(-l),Ut(o-h*.9)),i.bezierCurveTo(Ft(-l*.4),Ut(o+.0062),Ft(-.002),Ut(o+.0036),Ft(0),Ut(o+.004)),i.bezierCurveTo(Ft(.002),Ut(o+.0036),Ft(l*.4),Ut(o+.0062),Ft(l),Ut(o-h*.9)),i.bezierCurveTo(Ft(l*.4),Ut(o-.0078+h*.4),Ft(-l*.4),Ut(o-.0078+h*.4),Ft(-l),Ut(o-h*.9)),i.fill(),i.strokeStyle="rgba(52,26,26,.9)",i.lineWidth=.0012*ke,i.beginPath(),i.moveTo(Ft(-l),Ut(o-h)),i.quadraticCurveTo(Ft(0),Ut(o+h+4e-4),Ft(l),Ut(o-h)),i.stroke()}if(s){i.strokeStyle="rgba(88,70,64,.5)",i.lineWidth=.0011*ke;for(let h of[1,-1])i.beginPath(),i.moveTo(Ft(.0195*h),Ut(1.63)),i.quadraticCurveTo(Ft(.029*h),Ut(1.617),Ft(.0275*h),Ut(1.602)),i.stroke();for(let h of[1.708,1.716])i.strokeStyle="rgba(96,78,72,.35)",i.beginPath(),i.moveTo(Ft(-.03),Ut(h)),i.quadraticCurveTo(Ft(0),Ut(h+.002),Ft(.03),Ut(h)),i.stroke()}}var qe={STUDENT:0,TEACHER:1,SUIT:2,FLORAL:3,COOK:4,MOM:5,DAD:6,SUMMER:7,WARM:8},Zx=`
attribute vec4 aSkin; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;
uniform sampler2D uBones; uniform float uTime;
varying vec3 vRest; varying float vMat; varying vec4 vI; varying vec4 vC;
mat4 rowM(float b,float row){ float r=floor(row),f=row-r; int x=int(b)*3; int y=int(r);
 vec4 a0=mix(texelFetch(uBones,ivec2(x,y),0),texelFetch(uBones,ivec2(x,y+1),0),f);
 vec4 a1=mix(texelFetch(uBones,ivec2(x+1,y),0),texelFetch(uBones,ivec2(x+1,y+1),0),f);
 vec4 a2=mix(texelFetch(uBones,ivec2(x+2,y),0),texelFetch(uBones,ivec2(x+2,y+1),0),f);
 return mat4(vec4(a0.x,a1.x,a2.x,0.),vec4(a0.y,a1.y,a2.y,0.),vec4(a0.z,a1.z,a2.z,0.),vec4(a0.w,a1.w,a2.w,1.)); }
mat4 skinM(float row){ return rowM(aSkin.x,row)*aSkin.z+rowM(aSkin.y,row)*(1.-aSkin.z); }
void crowdSkin(inout vec3 p, inout vec3 n){
 float m=aSkin.w, parts=iB.z;
 bool g=mod(parts,2.)>.5, bk=mod(floor(parts/2.),2.)>.5, pn=mod(floor(parts/4.),2.)>.5, ht=mod(floor(parts/8.),2.)>.5, nh=mod(floor(parts/16.),2.)>.5;
 vRest=p; vMat=m; vI=iB; vC=iC;
 bool hide=(m>5.5&&m<6.5&&(!g||nh))||(m>6.5&&m<7.5&&!bk)||(m>7.5&&m<8.5&&!pn)||(m>8.5&&!ht)||(nh&&m>3.5&&m<5.5);
 if((m>3.5&&m<6.5)||m>8.5){ float k=smoothstep(1.45,1.55,p.y); p.xz*=1.+.075*k; p.y=mix(p.y,1.545+(p.y-1.545)*1.075-.017,k); }
 float hw=(m>3.5&&m<6.5)||m>8.5?smoothstep(1.47,1.57,p.y):0.;
 if(hw>0.){ float a=iA.w*hw,b=iB.x*hw; vec3 c=vec3(0.,1.52,-.005); vec3 q=p-c; float cb=cos(b),sb=sin(b),ca=cos(a),sa=sin(a);
  q=vec3(q.x,q.y*cb-q.z*sb,q.y*sb+q.z*cb); n=vec3(n.x,n.y*cb-n.z*sb,n.y*sb+n.z*cb);
  q=vec3(q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca); n=vec3(n.x*ca+n.z*sa,n.y,-n.x*sa+n.z*ca); p=q+c; }
 if(m<.5&&iB.w>6.5&&iB.w<7.5){ vec3 o=vec3(sign(p.x)*.163,1.388,-.005),ad=vec3(sign(p.x)*.6428,-.766,0.); float t=dot(p-o,ad); vec3 ax=o+ad*t; float k=smoothstep(.168,.20,t)*step(.17+(1.40-p.y)*.10,abs(p.x)); p=mix(p,ax+(p-ax)*(.70-.10*smoothstep(.3,.5,t)),k); }
 if(nh&&m<.5&&p.y>1.34&&abs(p.x)<.17){ p=mix(p,vec3(p.x*.3,1.22,-.09),smoothstep(1.34,1.40,p.y)); }
 mat4 M=skinM(iA.x); if(iA.z>.001) M=M*(1.-iA.z)+skinM(iA.y)*iA.z;
 p=(M*vec4(p,1.)).xyz; n=mat3(M)*n;
 if(hide) p=vec3(0.,-50.,0.);
}`,Kx=`
varying vec3 vRest; varying float vMat; varying vec4 vI; varying vec4 vC; uniform sampler2D uFace; uniform float uFaceless; uniform float uTime;
float cRough=.85; float gSkin=0.;
float ln(float v,float c,float w){ float a=fwidth(v)+1e-5; return 1.-smoothstep(w-a*.5,w+a,abs(v-c)); }
float st(float e,float v){ float a=fwidth(v)+1e-5; return smoothstep(e-a,e+a,v); }
float hs(float n){ return fract(sin(n)*43758.5453); }
float hs2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
vec3 crowdColor(){
 vec3 p=vRest; float m=vMat, of=floor(vI.w+.5), ax=abs(p.x); vec3 c=vec3(.5);
 vec3 skin=mix(vec3(.80,.545,.405),vec3(.56,.34,.225),vC.x); if(of>.5&&of<6.5) skin*=.93;
 float arm=dot(p-vec3(sign(p.x)*.163,1.388,-.005),vec3(sign(p.x)*.6428,-.766,0.)); float sleeve=st(.02,ax-.158-(1.40-p.y)*.10)*step(.03,arm);
 if(m<.5){ // 上衣
  if(of<.5||of>7.5){ vec3 W=vec3(.80,.81,.80),B=vec3(.035,.105,.36),R=vec3(.60,.035,.045);
   float yoke=st(1.318+ax*.16,p.y), pip=ln(p.y-ax*.16,1.311,.0048); c=mix(W,B,yoke); c=mix(c,R,pip*(1.-sleeve));
   float d2=ln(arm,.0,3.); vec3 sl=mix(B,W,ln(p.z+.004,0.,.011)*step(arm,.47)); c=mix(c,sl,sleeve);
   c=mix(c,B*.8,st(.485,arm)*sleeve); c=mix(c,B*.85,step(p.y,.955)*(1.-sleeve)); c=mix(c,B*.7,st(1.447,p.y)*(1.-sleeve));
   if(p.z>.0&&sleeve<.5){ c=mix(c,vec3(.10),ln(p.x,0.,.0032)); c=mix(c,vec3(.55),ln(p.x,0.,.0011)); float pk=ln(ax-.095-(p.y-1.03)*.28,0.,.0018)*step(.975,p.y)*step(p.y,1.09); c=mix(c,c*.45,pk);
    vec2 bd=p.xy-vec2(.072,1.262); float bl=length(bd); c=mix(c,vec3(.85),1.-st(.0135,bl)); c=mix(c,R,ln(bl,.0118,.0014)); c=mix(c,B,1.-st(.007,bl)); }
   if(p.z<0.&&sleeve<.5) c=mix(c,c*.86,ln(p.y,1.2,.0014));
  } else if(of<1.5){ c=vec3(.10,.125,.17); float op=st(-.040-(p.y-1.2)*.10,-ax)*step(.01,p.z)*(1.-sleeve); c=mix(c,vec3(.62,.66,.70),op); c=mix(c,vec3(.3),ln(p.x,0.,.0016)*op); c=mix(c,c*.5,ln(ax-.040-(p.y-1.2)*.10,0.,.0024)*step(.0,p.z)*(1.-sleeve)); c=mix(c,vec3(.62,.66,.70),st(1.462,p.y)*(1.-sleeve)); }
  else if(of<2.5){ c=vec3(.022,.024,.032); float v=st(-.0-(p.y-1.12)*.17,-ax)*step(1.12,p.y)*step(.0,p.z)*(1.-sleeve); c=mix(c,vec3(.78),v); float tie=st(-.013-(1.44-p.y)*.03,-ax)*v; c=mix(c,vec3(.35,.02,.03),tie); c=mix(c,vec3(.06),ln(ax-(p.y-1.12)*.17,0.,.0035)*step(1.12,p.y)*step(0.,p.z)*(1.-sleeve)); c=mix(c,vec3(.78),st(1.462,p.y)*(1.-sleeve)); }
  else if(of<3.5){ c=vec3(.23,.09,.20); vec2 q=vec2(atan(p.x,p.z+.0001)*.16+arm*sleeve*.4,p.y)*26.; vec2 id=floor(q); vec2 f=fract(q)-.5; float h=hs2(id); f-=(vec2(h,hs(h*77.))-.5)*.35; float a=atan(f.y,f.x+.0001),r=length(f); float pet=1.-st(.17+.08*cos(a*5.+h*6.),r); c=mix(c,mix(vec3(.62,.30,.42),vec3(.65,.55,.3),h),pet*step(.3,h)); c=mix(c,vec3(.7,.6,.2),1.-st(.06,r)); }
  else if(of<4.5){ c=vec3(.80,.80,.78); c=mix(c,vec3(.6),ln(p.x,0.,.0016)*step(0.,p.z)); float ap=step(p.y,1.24)*step(.02,p.z)*st(-.115,-ax)*(1.-sleeve); c=mix(c,vec3(.50,.10,.08),ap); }
  else if(of<5.5){ c=vec3(.33,.055,.06); c*=.86+.14*sin(p.y*150.); c=mix(c,vec3(.05),ln(p.x,0.,.003)*step(0.,p.z)); }
  else if(of<6.5){ c=vec3(.13,.115,.09); c=mix(c,vec3(.03),ln(p.x,0.,.004)*step(0.,p.z)); }
  else { vec3 W=vec3(.82,.83,.82),B=vec3(.05,.14,.42); c=W; c=mix(c,B,st(1.447,p.y)*(1.-sleeve)); c=mix(c,B,ln(arm,.165,.010)*sleeve); if(st(.176,arm)*sleeve>.5){ c=skin; gSkin=1.; } if(p.z>0.&&sleeve<.5){ c=mix(c,vec3(.55),ln(p.x,0.,.0012)*step(1.33,p.y)); vec2 bd=p.xy-vec2(.072,1.262); c=mix(c,B,1.-st(.011,length(bd))); } c=mix(c,c*.9,ln(p.y,.99,.002)); }
  c*=.965+.05*hs2(floor(p.xy*700.)); cRough=of>1.5&&of<2.5?.72:.8;
 } else if(m<1.5){ if(of<.5||of>6.5){ c=vec3(.028,.045,.115); c=mix(c,vec3(.78),ln(p.z+.004,0.,.0085)*step(.055,ax)*step(p.y,.93)); } else c=of<2.5?vec3(.028,.03,.036):of<4.5?vec3(.05,.05,.06):vec3(.045,.045,.06); c*=.94+.08*hs2(floor(p.xy*700.)); cRough=.82; }
 else if(m<2.5){ float h=hs(vC.z*9.7); vec3 a=of>.5&&of<6.5?vec3(.02):(h<.45?vec3(.72):h<.7?vec3(.05):vec3(.16,.2,.32)); c=a; c=mix(c,of>.5&&of<6.5?vec3(.01):vec3(.70),1.-st(.026,p.y)); c=mix(c,vec3(.8),ln(p.z-.06,(p.y-.05)*.6,.004)*step(.05,p.y)*step(of,.5)); cRough=.5; }
 else if(m<3.5){ c=skin; gSkin=1.; cRough=.55; }
 else if(m<4.5){ c=skin; gSkin=1.; cRough=.52; c=mix(c,c*vec3(.93,.80,.76),smoothstep(.074,.09,ax)*.6);
  float buzz=smoothstep(1.70,1.73,p.y+.35*(-p.z))*step(p.z,.03); c=mix(c,vec3(.10,.08,.07),buzz*.8);
  if(p.z>.012){ vec2 uv=vec2((p.x+.1)/.2,(p.y-1.54)/.22); if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){ float ry=floor(vI.y+.5),row=floor(ry/8.),ex=ry-row*8.;
    float bk=fract(uTime*.21+vC.z*7.3); if(ex<.5&&bk>.975) ex=1.; if(ex>2.5&&ex<3.5&&fract(uTime*(2.6+vC.z)+vC.z*3.)>.55) ex=0.; if(row<4.5) ex=mix(ex,4.,step(vC.z+.02,uFaceless));
    vec2 cell=(vec2(ex,${(Ls-1).toFixed(1)}-row)+uv)/vec2(8.,${Ls.toFixed(1)}); vec3 t=textureGrad(uFace,cell,dFdx(uv)/vec2(8.,${Ls.toFixed(1)}),dFdy(uv)/vec2(8.,${Ls.toFixed(1)})).rgb; float fade=smoothstep(.012,.035,p.z); t=mix(vec3(.5),t,fade);
    vec3 s=sqrt(c); s=mix(2.*s*t,1.-2.*(1.-s)*(1.-t),step(.502,t)); c=s*s; if(t.r<.2) cRough=.18; } } }
 else if(m<5.5){ vec3 h=mix(vec3(.013,.011,.011),vec3(.045,.03,.022),vC.y); if(of>.5&&of<6.5) h=mix(h,vec3(.16),.22+.25*hs2(floor(p.xz*600.))); float an=atan(p.x,p.z+.02); c=h*(.75+.6*pow(.5+.5*sin(an*70.+p.y*22.),2.)); cRough=.46; }
 else if(m<6.5){ c=vec3(.018); cRough=.3; }
 else if(m<7.5){ c=vC.z<.33?vec3(.10,.22,.42):vC.z<.66?vec3(.55,.12,.10):vec3(.16,.36,.22); c=mix(c,vec3(.85),step(abs(p.x+.0),.0)); cRough=.6; }
 else if(m<8.5){ c=vec3(.03,.03,.035); cRough=.3; }
 else { c=vec3(.86); }
 return c; }`;function bd(i,t,e){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Zx),e?(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>","vec3 cp=position; vec3 objectNormal=normal; crowdSkin(cp,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=cp;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Kx).replace("#include <color_fragment>","diffuseColor.rgb=crowdColor();").replace("#include <roughnessmap_fragment>","float roughnessFactor=cRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 if(gSkin>.5){ float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.30,.10,.06)*fr*.35; reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,reflectedLight.directDiffuse*vec3(1.06,.97,.93),.7);} else { float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); reflectedLight.indirectDiffuse*=1.+fr*.6; }`)):n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 cp=position; vec3 cn=normal; crowdSkin(cp,cn); vec3 transformed=cp;")},i.customProgramCacheKey=()=>"crowd"+(e?"f":"d"),i}var Vh=["boy","girl","man","woman"],Wh={0:[40,420,2200],1:[40,420,2200],2:[6,12,40],3:[6,12,40]},jl=class{constructor(t){this.agents=[],this.time=0,this.lodScale=1,this.hidden=new Set;let{tex:e,info:n}=vd();this.info=n,this.U={uBones:{value:e},uFace:{value:_d()},uTime:{value:0},uFaceless:{value:0}},this.mat=bd(new Pe({envMapIntensity:.6}),this.U,!0),this.depth=bd(new dr({depthPacking:Ul}),this.U,!1),this.root=new we,t.add(this.root),this.meshes=[]}async build(t){for(let e=0;e<4;e++){this.meshes[e]=[];for(let n=0;n<3;n++){let s=yd(Vh[e],n).clone(),r=Wh[e][n],a=new cs(s,this.mat,r);a.customDepthMaterial=this.depth,a.frustumCulled=!1,a.castShadow=!0,a.receiveShadow=!0,a.count=0;for(let o of["iA","iB","iC"]){let c=new Mi(new Float32Array(r*4),4);c.setUsage(Nl),s.setAttribute(o,c)}a.instanceMatrix.setUsage(Nl),this.root.add(a),this.meshes[e][n]=a,t&&await t((e*3+n+1)/12)}}}add(t){let e=t.seed??Math.random(),n=t.kind==="girl",s=a=>{let o=Math.sin(e*991.7+a*37.1)*43758.5;return o-Math.floor(o)},r=Object.assign({kind:"boy",x:0,y:0,z:0,ry:0,s:.955+s(1)*.075,w:.96+s(2)*.1,clip:"idle",t:s(3),rate:1,prev:null,blend:0,yaw:0,pitch:0,tyaw:0,tpitch:0,expr:Wt.OPEN,row:n?3+(s(4)>.5?1:0):Math.floor(s(4)*3),parts:s(5)<.42?gn.GLASSES:0,outfit:qe.STUDENT,skin:s(6)*.55,hair:s(7),zone:"",lod:-1,visible:!0,seed:e},t);return r.kind==="girl"&&(r.s*=.955),(r.kind==="man"||r.kind==="woman")&&(r.row=5),r.k=Vh.indexOf(r.kind),this.agents.push(r),r}remove(t){let e=this.agents.indexOf(t);e>=0&&this.agents.splice(e,1)}clear(t){this.agents=this.agents.filter(e=>e.zone!==t)}play(t,e,n=.3,s){t.clip!==e&&(t.prev=t.clip,t.pt=t.t,t.blend=1,t.fade=n,t.clip=e,t.t=s??t.seed)}update(t,e){this.time+=t,this.U.uTime.value=this.time;let n=Vh.map(()=>[0,0,0]),s=e.position.x,r=e.position.y,a=e.position.z,o=e.matrixWorld.elements,c=-o[8],l=-o[10],h=Math.hypot(c,l)||1,f=this.lodScale*(this.agents.length>600?.72:1);for(let u of this.agents){if(!u.visible||this.hidden.has(u.zone))continue;let p=this.info[u.clip];u.t+=t*u.rate/p.d,(u.t>=1||u.t<0)&&(u.t-=Math.floor(u.t)),u.blend>0&&(u.blend=Math.max(0,u.blend-t/u.fade)),u.yaw=jt(u.yaw,u.tyaw,7,t),u.pitch=jt(u.pitch,u.tpitch,7,t);let g=u.x-s,x=u.z-a,m=g*g+x*x+(u.y-r)**2;if(m>144&&(g*c+x*l)/h<-8)continue;let d=u.lod>=0?u.lod:m<10*f*f?0:m<190*f*f?1:2,M=n[u.k];for(;d<2&&M[d]>=Wh[u.k][d];)d++;if(M[d]>=Wh[u.k][d])continue;let b=M[d]++,_=this.meshes[u.k][d],E=_.instanceMatrix.array,I=b*16,D=u.s,A=D*u.w,y=Math.cos(u.ry),v=Math.sin(u.ry),w=u.tilt||0;E[I]=y*A,E[I+1]=0,E[I+2]=-v*A,E[I+3]=0,E[I+4]=v*w*D,E[I+5]=D,E[I+6]=y*w*D,E[I+7]=0,E[I+8]=v*A,E[I+9]=0,E[I+10]=y*A,E[I+11]=0,E[I+12]=u.x,E[I+13]=u.y,E[I+14]=u.z,E[I+15]=1;let U=_.geometry.attributes,O=b*4,T=U.iA.array,L=U.iB.array,N=U.iC.array;if(T[O]=p.start+u.t*p.n,u.blend>0){let W=this.info[u.prev];T[O+1]=W.start+u.pt*W.n}T[O+2]=u.blend*u.blend*(3-2*u.blend),T[O+3]=u.yaw,L[O]=u.pitch,L[O+1]=u.row*8+u.expr,L[O+2]=u.parts,L[O+3]=u.outfit,N[O]=u.skin,N[O+1]=u.hair,N[O+2]=u.seed,N[O+3]=0}for(let u=0;u<4;u++)for(let p=0;p<3;p++){let g=this.meshes[u][p];if(g&&(g.count=n[u][p],g.visible=g.count>0,g.count))for(let x of[g.instanceMatrix,g.geometry.attributes.iA,g.geometry.attributes.iB,g.geometry.attributes.iC])x.clearUpdateRanges(),x.addUpdateRange(0,g.count*x.itemSize),x.needsUpdate=!0}}};function ti(i,t,e,n,s=1.15){let r=Math.atan2(t-i.x,n-i.z)-i.ry;r=Math.atan2(Math.sin(r),Math.cos(r)),i.tyaw=zt(r,-s,s);let a=Math.hypot(t-i.x,n-i.z);i.tpitch=zt(-Math.atan2(e-(i.y+(i.eye||1.6)),a),-.5,.6)}function Ki(i){i.tyaw=0,i.tpitch=0}var tc=class{constructor(){this.vol={master:.8,music:.6,voice:1},this.buf={},this.loops={},this.on=!1}async start(){if(this.on){this.c.resume();return}this.on=!0;let t=this.c=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=5,this.master.connect(this.comp).connect(t.destination),this.sfx=t.createGain(),this.mus=t.createGain(),this.voi=t.createGain(),this.amb=t.createGain();for(let r of[this.sfx,this.mus,this.voi,this.amb])r.connect(this.master);let e=(r,a)=>{let o=t.createBuffer(2,t.sampleRate*r,t.sampleRate);for(let h=0;h<2;h++){let f=o.getChannelData(h);for(let u=0;u<f.length;u++)f[u]=(Math.random()*2-1)*Math.pow(1-u/f.length,a)}let c=t.createConvolver();c.buffer=o;let l=t.createGain();return l.gain.value=.5,c.connect(l).connect(this.master),c};this.hall=e(2.6,2.6),this.room=e(.7,3.5);let n=this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;if(this.apply(),window.HS_VOICE)for(let r in window.HS_VOICE){let a=atob(window.HS_VOICE[r]),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);t.decodeAudioData(o.buffer).then(c=>{this.buf[r]=c}).catch(()=>{})}}apply(){if(!this.on)return;let t=this.c.currentTime;this.master.gain.setTargetAtTime(this.vol.master,t,.05),this.mus.gain.setTargetAtTime(this.vol.music*.55,t,.1),this.voi.gain.setTargetAtTime(this.vol.voice,t,.05)}suspend(t){this.on&&(t?this.c.suspend():this.c.resume())}env(t,e,n,s,r=this.c.currentTime){t.gain.setValueAtTime(1e-4,r),t.gain.linearRampToValueAtTime(e,r+n),t.gain.exponentialRampToValueAtTime(1e-4,r+n+s)}nz({f:t=1e3,q:e=1,v:n=.2,a:s=.002,d:r=.08,type:a="bandpass",t:o=0,pan:c=0,f2:l,out:h}){if(!this.on)return;let f=this.c,u=f.createBufferSource();u.buffer=this.noise;let p=f.createBiquadFilter();p.type=a,p.frequency.value=t,p.Q.value=e;let g=f.currentTime+o;l&&(p.frequency.setValueAtTime(t,g),p.frequency.exponentialRampToValueAtTime(l,g+s+r));let x=f.createGain(),m=f.createStereoPanner();m.pan.value=c,this.env(x,n,s,r,g),u.connect(p).connect(x).connect(m).connect(h||this.sfx),u.start(g,Math.random()*2,s+r+.05)}tone({f:t=440,v:e=.1,a:n=.005,d:s=.3,type:r="sine",t:a=0,f2:o,out:c,pan:l=0,rev:h}){if(!this.on)return;let f=this.c,u=f.createOscillator(),p=f.createGain(),g=f.currentTime+a,x=f.createStereoPanner();x.pan.value=l,u.type=r,u.frequency.setValueAtTime(t,g),o&&u.frequency.exponentialRampToValueAtTime(o,g+n+s),this.env(p,e,n,s,g),u.connect(p).connect(x).connect(c||this.sfx),h&&x.connect(h),u.start(g),u.stop(g+n+s+.05)}bell(t=2.6,e=.16){if(!this.on)return;let n=this.c,s=n.currentTime,r=n.createGain();r.gain.setValueAtTime(e,s),r.gain.setValueAtTime(e,s+t),r.gain.exponentialRampToValueAtTime(1e-4,s+t+.9),r.connect(this.sfx),r.connect(this.hall);let a=n.createGain();a.gain.value=.5;let o=n.createOscillator();o.type="square",o.frequency.value=23;let c=n.createGain();c.gain.value=.5,o.connect(c).connect(a.gain),a.connect(r);for(let[l,h]of[[1180,1],[1573,.7],[2410,.6],[3290,.35],[4720,.2]]){let f=n.createOscillator();f.type="triangle",f.frequency.value=l;let u=n.createGain();u.gain.value=h*.4,f.connect(u).connect(a),f.start(s),f.stop(s+t+1)}o.start(s),o.stop(s+t+1)}chime(){[659.3,523.3,587.3,392].forEach((t,e)=>this.tone({f:t,v:.16,d:1.3,t:e*.55,rev:this.hall})),[392,587.3,659.3,523.3].forEach((t,e)=>this.tone({f:t,v:.16,d:1.3,t:2.5+e*.55,rev:this.hall}))}step(t,e=0,n=1){this.nz({f:St(150,240)+e*300,v:(t?.32:.17)*n,d:.07,q:.8,type:"lowpass"}),this.nz({f:St(1700,2600),v:(t?.06:.03)*n,d:.035,q:.7})}mass(t=1){for(let e=0;e<5;e++)this.nz({f:St(110,260),v:.2*t,d:.1,q:.6,type:"lowpass",t:St(.045),pan:St(-.9,.9)});this.nz({f:1400,v:.07*t,d:.07,q:.5,t:.01})}pen(){this.nz({f:St(3800,5600),v:.035,a:.01,d:St(.05,.13),q:1.2})}chalk(){this.nz({f:St(2400,3600),v:.07,a:.005,d:St(.05,.14),q:2.2,out:this.room}),this.nz({f:900,v:.06,d:.03})}page(){this.nz({f:2600,f2:5200,v:.1,a:.04,d:.16,q:.6})}cloth(){this.nz({f:900,f2:1800,v:.12,a:.05,d:.2,q:.5})}click(){this.nz({f:3200,v:.07,d:.02})}ui(){this.tone({f:880,v:.035,d:.05,type:"triangle"})}ok(){this.tone({f:988,v:.06,d:.12,type:"triangle"}),this.tone({f:1318,v:.06,d:.2,type:"triangle",t:.07}),this.pen()}bad(){this.tone({f:220,f2:160,v:.1,d:.25,type:"sawtooth"}),this.nz({f:700,v:.06,d:.08})}stamp(){this.nz({f:140,v:.6,d:.13,type:"lowpass"}),this.nz({f:1800,v:.1,d:.04})}sting(){[110,116.5,164.8].forEach(t=>this.tone({f:t,v:.16,d:1.2,type:"sawtooth",rev:this.hall})),this.nz({f:300,v:.3,d:.4,type:"lowpass"})}heart(){this.tone({f:62,f2:40,v:.5,d:.13}),this.tone({f:56,f2:38,v:.35,d:.15,t:.2})}whistle(){this.tone({f:2850,v:.1,a:.02,d:.5,type:"square"}),this.tone({f:2910,v:.08,a:.02,d:.5})}eat(){this.nz({f:St(500,900),v:.13,d:.07,q:1.5}),this.nz({f:St(2400,4200),v:.05,d:.03,q:3})}chop(){this.nz({f:5200,v:.08,d:.03,q:6}),this.tone({f:St(2200,3400),v:.02,d:.08})}switchOff(){this.nz({f:1500,v:.25,d:.03}),this.tone({f:120,f2:30,v:.3,d:.5})}meow(){this.tone({f:620,f2:880,v:.08,a:.08,d:.22,type:"sawtooth"}),this.tone({f:860,f2:520,v:.07,a:.02,d:.3,type:"sawtooth",t:.22})}coin(){[784,988,1175,1568].forEach((t,e)=>this.tone({f:t,v:.05,d:.9,t:e*.09,rev:this.hall}))}say(t,{pa:e,v:n=1,pan:s=0,rate:r=1,far:a=0,delay:o=0}={}){let c=this.buf[t];if(!this.on||!c)return 0;let l=this.c,h=l.createBufferSource();h.buffer=c,h.playbackRate.value=r;let f=l.createGain();f.gain.value=n;let u=l.createStereoPanner();u.pan.value=s;let p=h;if(e){let g=l.createBiquadFilter();g.type="highpass",g.frequency.value=480;let x=l.createBiquadFilter();x.type="lowpass",x.frequency.value=3100;let m=l.createWaveShaper(),d=new Float32Array(257);for(let M=0;M<257;M++){let b=M/128-1;d[M]=Math.tanh(b*2.4)}m.curve=d,h.connect(g).connect(m).connect(x),p=x,f.connect(this.hall),f.gain.value=n*.7}if(a){let g=l.createBiquadFilter();g.type="lowpass",g.frequency.value=a,p.connect(g),p=g}if(p.connect(f).connect(u).connect(this.voi),!e){let g=l.createGain();g.gain.value=.25,u.connect(g).connect(this.room)}return h.start(l.currentTime+o),this.last=h,c.duration/r}chant(t,e=14,n=1,s=.05){let r=0;for(let a=0;a<e;a++)r=this.say(`${t}_${a%3}`,{v:n*St(.12,.26),pan:St(-.95,.95),rate:St(.86,1.16),far:St(1500,5200),delay:St(s)});return this.on&&this.buf[t+"_0"]&&this.nz({f:700,v:.1*n,a:.1,d:r*.9,q:.4,out:this.hall}),r}loop(t,e,{f:n=500,q:s=.5,v:r=.05,type:a="bandpass",lfo:o=0,depth:c=.4}={}){if(!this.on)return;let l=this.c,h=this.loops[t];if(!e){h&&(h.g.gain.setTargetAtTime(0,l.currentTime,.3),setTimeout(()=>{try{h.s.stop()}catch{}},1600),delete this.loops[t]);return}if(h){h.g.gain.setTargetAtTime(r,l.currentTime,.25),h.b.frequency.setTargetAtTime(n,l.currentTime,.2);return}let f=l.createBufferSource();f.buffer=this.noise,f.loop=!0;let u=l.createBiquadFilter();u.type=a,u.frequency.value=n,u.Q.value=s;let p=l.createGain();if(p.gain.value=0,p.gain.setTargetAtTime(r,l.currentTime,.5),f.connect(u),o){let g=l.createOscillator(),x=l.createGain(),m=l.createGain();m.gain.value=1-c/2,g.frequency.value=o,x.gain.value=c/2,g.connect(x).connect(m.gain),g.start(),u.connect(m).connect(p)}else u.connect(p);p.connect(this.amb),f.start(),this.loops[t]={s:f,b:u,g:p}}ambient(t={}){let e={wind:{f:420,q:.3,v:.035,lfo:.13,depth:.7},murmur:{f:620,q:.9,v:.055,lfo:3.1,depth:.5},murmur2:{f:1150,q:1.4,v:.026,lfo:4.7,depth:.7},reading:{f:800,q:.7,v:.12,lfo:4.1,depth:.6},reading2:{f:1700,q:1.1,v:.055,lfo:5.3,depth:.7},cicada:{f:5200,q:9,v:.035,lfo:11,depth:.8},hum:{f:100,q:12,v:.16},crowd:{f:720,q:.6,v:.12,lfo:2.3,depth:.4},rain:{f:2600,q:.3,v:.06},fan:{f:210,q:1.2,v:.06,lfo:2.1,depth:.3},cricket:{f:4300,q:26,v:.06,lfo:8,depth:1},breath:{f:520,q:.8,v:.05,lfo:.28,depth:1}};for(let n in e){let s=t[n];s?this.loop(n,!0,{...e[n],v:e[n].v*s}):this.loop(n,!1)}}music(t){if(this.mood===t||(this.mood=t,clearTimeout(this.mt),!t||!this.on))return;let e={calm:[[57,64,69,72],[53,60,65,69],[48,55,64,67],[55,62,67,71]],tense:[[45,52,57,60],[45,51,57,60],[44,52,56,59],[43,50,55,58]],night:[[50,57,65,69],[46,53,62,65],[53,60,64,69],[48,55,62,64]],hope:[[48,55,64,71],[55,62,67,74],[57,64,69,72],[53,60,69,76]]}[t],n={calm:1,tense:.82,night:1.35,hope:.9}[t],s=0,r=()=>{if(this.mood!==t)return;let a=e[s++%4],o=l=>440*2**((l-69)/12),c=(l,h,f)=>{for(let[u,p,g]of[[1,1,2.6],[2,.34,1.6],[3,.13,.9],[4.02,.05,.5]])this.tone({f:o(l)*u,v:f*p,a:.006,d:g*1.2,t:h,out:this.mus,rev:u===1?this.hall:null})};c(a[0]-12,0,.15),a.slice(1).forEach((l,h)=>c(l,(.45+h*.5)*n,.075)),Math.random()<.75&&c(he(a.slice(1))+12,St(1.6,2.6)*n,.065),Math.random()<.5&&c(he(a)+24,St(2.6,3.5)*n,.035),this.mt=setTimeout(r,4e3*n)};r()}};var Cn=i=>{let t=document.createElement("div");return t.innerHTML=i.trim(),t.firstChild},Md="ABCDEF",Sd=i=>String(i).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),ec=class{constructor(t){this.G=t;let e=this.r=document.getElementById("ui");this.hud=Cn('<div class="hud off"><div class="tl"><div class="clock">05:30</div><div class="phase"></div></div><div class="tr"><div class="days"></div><div class="dq"></div></div><div class="tasks"></div><div class="bl"><div class="m en"><label><span>精力</span><span class="v"></span></label><div class="bar"><i></i></div></div><div class="m sp"><label><span>心气</span><span class="v"></span></label><div class="bar"><i></i></div></div></div><div class="dot"></div><div class="alert"></div><div class="keys"></div></div>'),e.append(this.hud),this.prm=Cn('<div class="prompt hide"></div>'),this.sb=Cn('<div class="sub" style="opacity:0"></div>'),this.ts=Cn('<div class="toasts"></div>'),this.mk=Cn('<div class="wm hide"></div>'),e.append(this.prm,this.sb,this.ts,this.mk),this.cur=Cn('<div id="cur"><svg viewBox="0 0 22 22"><path d="M3 2l14 9-6.2 1.2L8 18z" fill="#fff" stroke="#111" stroke-width="1.4"/></svg></div>'),document.body.append(this.cur),this.cx=innerWidth/2,this.cy=innerHeight/2,this.modal=0,this.$=n=>this.hud.querySelector(n)}tick(t){let e=this.G.S;if(e){let s=Math.floor(this.G.min),r=Math.floor(this.G.min*60)%60,a=Gl(s);this._c!==a+r&&(this._c=a+r,this.$(".clock").innerHTML=`${a}<small>:${Wl(r)}</small>`);for(let[o,c]of[["en",".en"],["sp",".sp"]]){let l=Math.round(e[o]);if(this["_"+o]!==l){this["_"+o]=l;let h=this.$(c);h.querySelector("i").style.width=l+"%",h.querySelector(".v").textContent=l,h.classList.toggle("low",l<25)}}}let n=this.G.locked&&this.modal>0;this.cur.style.display=n?"block":"none",n&&(this.cur.style.transform=`translate(${this.cx}px,${this.cy}px)`),this.sbT>0&&(this.sbT-=t)<=0&&(this.sb.style.opacity=0)}move(t,e){this.cx=zt(this.cx+t,0,innerWidth-4),this.cy=zt(this.cy+e,0,innerHeight-4);let n=document.elementFromPoint(this.cx,this.cy)?.closest?.("button");n!==this._hv&&(this._hv?.classList.remove("hv"),this._hv=n,n?.parentNode?.classList.contains("ops")&&[...n.parentNode.children].forEach(s=>s.classList.toggle("sel",s===n)))}click(){let t=document.elementFromPoint(this.cx,this.cy)?.closest?.("button,input");t&&t.click()}show(t){this.hud.classList.toggle("off",!t)}phase(t,e=""){this.$(".phase").innerHTML=`${t}<i>${e}</i>`}days(t){this.$(".days").innerHTML=t>0?`距高考 <b>${t}</b> 天`:"<b>高考</b>"}dq(t){this.$(".dq").innerHTML="量化扣分 "+Array.from({length:10},(e,n)=>`<span class="${n<t?"x":""}"></span>`).join("")}tasks(t,e="任务"){this.$(".tasks").innerHTML=t&&t.length?`<h4>${e}</h4>`+t.map(n=>`<li class="${n.f?"f":n.d?"d":""}">${n.t}${n.n?`<em>${n.n}</em>`:""}</li>`).join(""):""}keys(t){this.$(".keys").innerHTML=(t||[]).map(([e,n])=>`<span>${e?`<kbd>${e}</kbd>`:""}${n}</span>`).join("")}dot(t){let e=this.$(".dot");e.classList.toggle("hide",t===0),e.classList.toggle("ring",t===2)}ring(t){this.$(".dot").style.setProperty("--p",t*100+"%")}alert(t,e=""){let n=this.$(".alert");t&&(n.textContent=t),n.className="alert "+e+(t?" v":"")}prompt(t,e,n){if(!t){this._p&&(this._p="",this.prm.classList.add("hide"));return}let s=t+e;this._p!==s&&(this._p=s,this.prm.innerHTML=`<kbd>${t}</kbd><span>${e}</span><div class="pb"><i></i></div>`,this.prm.classList.remove("hide"));let r=this.prm.querySelector(".pb");r.style.display=n>0?"":"none",n>0&&(r.firstChild.style.width=n*100+"%")}toast(t,e="",n=2.6){let s=Cn(`<div class="toast ${e}">${t}</div>`);for(this.ts.append(s);this.ts.children.length>4;)this.ts.firstChild.remove();setTimeout(()=>{s.style.opacity=0,setTimeout(()=>s.remove(),400)},n*1e3)}sub(t,e=3,n){this.sb.innerHTML=(n?`<b>${n}</b>`:"")+t,this.sb.style.opacity=1,this.sbT=e}marker(t,e,n,s=1.4){if(!e){this.mk.classList.add("hide");return}let r=this._v||=n.position.clone();r.set(e.x,(e.y||0)+s,e.z);let a=r.distanceTo(n.position);r.project(n);let o=r.x,c=r.y,l=r.z>1;l&&(o=-o,c=-.8);let h=Math.max(Math.abs(o)/.88,Math.abs(c)/.8);if(h>1||l){let u=Math.max(h,.01);o/=u,c/=u}this.mk.classList.remove("hide"),this.mk.style.transform=`translate(${(o*.5+.5)*innerWidth}px,${(-c*.5+.5)*innerHeight}px) translate(-50%,-100%)`;let f=t+Math.round(a);this._mk!==f&&(this._mk=f,this.mk.innerHTML=`${t}<small>${Math.round(a)}m</small><i></i>`)}async say(t,e,n={}){let s=this.G;this.modal++;let r=Cn(`<div class="sheet dlg on"><div class="who">${t||""}</div><div class="tx"></div>${n.opts?'<div class="ops hide"></div>':'<div class="go">空格 继续</div>'}</div>`);t||r.querySelector(".who").remove(),this.r.append(r),n.v&&s.A.say(n.v,n.vo||{});let a=r.querySelector(".tx"),o=e,c=0,l=-1,h=0,f=!1;r.addEventListener("click",()=>f=!0),s.input.eat();try{if(await s.loop(u=>{if(c+=u*34,s.input.hit("Space","KeyE","Enter")||f){if(f=!1,c<o.length)c=o.length;else if(!n.opts)return!0}let p=Math.min(o.length,Math.floor(c));return a._k!==p&&(a._k=p,a.innerHTML=Sd(o.slice(0,p))+`<span style="opacity:0">${Sd(o.slice(p))}</span>`),!!n.opts&&c>=o.length}),n.opts){let u=r.querySelector(".ops");u.classList.remove("hide"),n.opts.forEach((g,x)=>{let[m,d]=Array.isArray(g)?g:[g],M=Cn(`<button class="${x?"":"sel"}"><b>${Md[x]}</b><span>${m}${d?`<small>${d}</small>`:""}</span></button>`);M.onclick=b=>{b.stopPropagation(),l=x},M.onmouseenter=()=>{h=x,p()},u.append(M)});let p=()=>[...u.children].forEach((g,x)=>g.classList.toggle("sel",x===h));s.input.eat(),await s.loop(()=>{let g=n.opts.length;for(let x=0;x<g;x++)s.input.hit("Digit"+(x+1),"Numpad"+(x+1))&&(l=x);return s.input.hit("ArrowDown","KeyS")&&(h=(h+1)%g,p()),s.input.hit("ArrowUp","KeyW")&&(h=(h+g-1)%g,p()),s.input.hit("Enter","Space","KeyE")&&(l=h),l>=0}),s.A.ui()}}finally{r.remove(),this.modal=Math.max(0,this.modal-1),s.input.eat()}return l}async talk(t){for(let e of t)await this.say(e[0],e[1],{v:e[2],vo:e[3]})}slip(t){let e=Cn('<div class="slip"></div>');return e.textContent=t,this.r.append(e),this.G.A.page(),e}quiz({top:t,title:e=""}={}){let n=this.G,s=Cn(`<div class="sheet qz on ${t?"top":""}"><div class="hd"><span class="a">${e}</span><span class="b"></span></div><div class="st"></div><div class="ops"></div><div class="tm"><i style="width:100%"></i></div></div>`);this.r.append(s),this.modal++;let r=h=>s.querySelector(h),a=null,o=0,c=null,l=this;return this.qc={e:s,get cur(){return a},get lock(){return o},set(h,f=""){a=h,o=0,s.querySelector(".mark")?.remove(),r(".st").textContent=h.stem,r(".b").textContent=f;let u=r(".ops");u.innerHTML="",h.opts.forEach((p,g)=>{let x=Cn(`<button><b>${Md[g]}</b><span></span></button>`);x.lastChild.textContent=p,x.onclick=()=>this.pick(g),h.dim?.includes(g)&&x.classList.add("out"),u.append(x)})},title(h){r(".a").innerHTML=h},time(h){r(".tm i").style.width=zt(h)*100+"%"},y(h){s.style.setProperty("--dy",h)},haze(h){s.classList.toggle("haze",h>0),s.style.setProperty("--hz",h+"px")},on(h){c=h},pick(h){if(!a||o>0)return;let f=h===a.ans;o=.55;let u=r(".ops").children;u[a.ans].classList.add("yes"),f||u[h].classList.add("wrong"),s.append(Cn(`<div class="mark">${f?"✓":"✗"}</div>`)),f?n.A.ok():n.A.bad(),c&&c(f,a)},upd(h,f=!0){if(o>0)return o-=h,o<=0;if(f)for(let u=0;u<4;u++)n.input.hit("Digit"+(u+1),"Numpad"+(u+1))&&this.pick(u);return!1},close(){s.isConnected&&(s.remove(),l.modal=Math.max(0,l.modal-1))}}}async paper(t,{btn:e="继续",cls:n="",score:s,onOpen:r,btns:a}={}){let o=this.G;this.modal++;let c=a||[e],l=Cn(`<div class="full on"><div class="sheet exam ${n} ${s?"sc":""}" style="position:relative">${t}<div class="row">${c.map((f,u)=>`<button class="btn ${u?"g":""}" data-i="${u}">${f}</button>`).join("")}</div>${s?`<div class="score">${s}</div>`:""}</div></div>`);this.r.append(l);let h=-1;l.querySelectorAll(".row .btn").forEach(f=>f.onclick=()=>h=+f.dataset.i),r&&r(l,f=>h=f),o.input.eat(),s&&setTimeout(()=>o.A.stamp(),250);try{let f=0;await o.loop(u=>{if(f+=u,f>.4&&!a&&!l.querySelector("input")&&o.input.hit("Enter","Space")){let p=l.querySelector(".row .btn");p.disabled||p.click()}return h>=0})}finally{l.classList.add("bye"),l.style.opacity=0,l.style.pointerEvents="none",setTimeout(()=>l.remove(),500),this.modal=Math.max(0,this.modal-1),o.input.eat()}return o.A.page(),h}clear(){this.prompt(),this.keys(),this.tasks(),this.alert(),this.marker(),this.dot(1),this.r.querySelectorAll(".qz,.lane,.slip,.slider,.judge,.combo,.dlg").forEach(t=>t.remove()),this.modal=this.r.querySelectorAll(".full:not(.bye)").length}wipe(){this.clear(),this.r.querySelectorAll(".full,.title").forEach(t=>t.remove()),this.modal=0,this.sb.style.opacity=0,this.ts.innerHTML=""}};var zn={chi:{n:"语文",full:150,c:"#b8452f"},math:{n:"数学",full:150,c:"#23559e"},eng:{n:"英语",full:150,c:"#7a4a9c"},sci:{n:"理综",full:300,c:"#2b8055"}},On=["chi","math","eng","sci"],wd={math:[["若 f(x)=x³−3x，则 f′(1) =","0","1","3","−3"],["sin30° + cos60° =","1","√3","1/2","√2"],["log₂8 =","3","4","2","8"],["等差数列 a₁=2，d=3，则 a₅ =","14","17","11","12"],["等比数列 a₁=1，q=2，则 S₅ =","31","32","16","30"],["i 为虚数单位，i²⁰²⁹ =","i","−i","1","−1"],["a=(1,2)，b=(2,−1)，则 a·b =","0","4","5","−4"],["双曲线 x²/9 − y²/16 = 1 的离心率为","5/3","5/4","4/3","3/5"],["抛物线 y²=4x 的焦点坐标是","(1, 0)","(2, 0)","(0, 1)","(4, 0)"],["f(x)=x·eˣ，则 f′(x) =","(x+1)eˣ","eˣ","x·eˣ","(x−1)eˣ"],["从 5 人中选 2 人值日，选法有","10 种","20 种","25 种","5 种"],["集合 {1,2,3} 的真子集个数为","7","8","6","3"],["tanα=2，则 (sinα+cosα)/(sinα−cosα) =","3","1","−3","2"],["半径为 2 的球，体积是","32π/3","16π","8π","16π/3"],["掷两枚骰子，点数之和为 7 的概率是","1/6","1/12","5/36","7/36"],["y=sin2x 的最小正周期是","π","2π","π/2","4π"],["(1+x)⁶ 展开式中 x² 的系数是","15","20","6","30"],["直线 x+y−1=0 的倾斜角为","135°","45°","60°","120°"],["圆 x²+y²−2x=0 的半径是","1","2","√2","1/2"],["x>0 时，x+4/x 的最小值为","4","2","5","8"],["ln x = −1，则 x =","1/e","e","−e","10"],["(1+i)² =","2i","2","0","1+2i"],["△ABC 中 a=3，b=5，C=60°，则 c =","√19","4","√34","7"],["x²−x−2<0 的解集是","(−1, 2)","(−2, 1)","(1, 2)","(−∞, −1)"],["f(x)=x²−2x 在 [0,3] 上的最大值是","3","0","−1","4"],["椭圆 x²/25 + y²/9 = 1 的焦距是","8","4","10","6"],["棱长为 1 的正方体，体对角线长","√3","√2","3","2"],["A、B 独立，P(A)=0.5，P(B)=0.4，则 P(AB)=","0.2","0.9","0.1","0.7"]],eng:[["She suggested that we ____ early.","leave","left","leaving","to leave"],["It was in the library ____ I met him.","that","where","which","when"],["____ by the news, he couldn’t say a word.","Shocked","Shocking","To shock","Having shocked"],["The book is well worth ____.","reading","to read","read","being read"],["abandon","v. 放弃","v. 吸收","adj. 丰富的","v. 陪伴"],["I’d rather you ____ tomorrow.","came","come","will come","have come"],["Not until midnight ____ asleep.","did he fall","he fell","he did fall","fell he"],["____ hard it is, don’t give up.","However","Whatever","Whenever","Whichever"],["The number of students ____ increasing.","is","are","were","have been"],["He is used to ____ up at 5:30.","getting","get","got","have got"],["perspective","n. 视角；观点","n. 尊重","n. 期望","n. 汗水"],["This is the reason ____ he was late.","why","which","because","what"],["If I ____ you, I would take a rest.","were","am","will be","have been"],["It’s no use ____ over spilt milk.","crying","cried","to have cried","cry"],["Hardly had I arrived ____ it began to rain.","when","than","then","while"],["sophisticated","adj. 复杂的；老练的","adj. 可疑的","adj. 足够的","adj. 柔软的"],["By the end of last term, we ____ 3,000 words.","had learned","have learned","learned","would learn"],["____ is known to all, the earth is round.","As","It","What","That"],["persevere","v. 坚持不懈","v. 保存","v. 说服","v. 追赶"],["resilient","adj. 有韧性的","adj. 沉默的","adj. 居住的","adj. 抗拒的"],["The teacher had us ____ the text.","recite","recited","to recite","recitation"],["____ he said made me cry.","What","That","Which","Whether"],["exhausted","adj. 精疲力竭的","adj. 兴奋的","adj. 现存的","adj. 昂贵的"],["He left without ____ goodbye.","saying","say","said","to say"]],chi:[["《红楼梦》中，被称为“凤辣子”的是","王熙凤","贾探春","尤三姐","晴雯"],["“饿殍遍野”中“殍”的读音是","piǎo","fú","piáo","biāo"],["“学而时习之，不亦说乎”，“说”通","悦","脱","税","阅"],["“举酒属客”中“属”的读音是","zhǔ","shǔ","shù","zhù"],["“师者，所以传道受业解惑也”，“受”通","授","寿","售","守"],["下列不属于“唐宋八大家”的是","李商隐","王安石","曾巩","柳宗元"],["“作壁上观”比喻","置身事外，坐观成败","面壁思过","登高望远","欣赏壁画"],["话剧《雷雨》的作者是","曹禺","老舍","郭沫若","田汉"],["古代男子“弱冠”指","二十岁","十五岁","三十岁","十八岁"],["下列词语书写正确的一项是","川流不息","再接再励","一愁莫展","谈笑风声"],["鲁迅《祝福》的主人公是","祥林嫂","杨二嫂","单四嫂子","子君"],["“庖丁解牛”出自","《庄子》","《孟子》","《韩非子》","《列子》"],["小说《边城》的作者是","沈从文","汪曾祺","萧红","郁达夫"],["“差强人意”的意思是","大体上还能使人满意","很不令人满意","强人所难","差距很大"],["《史记》是我国第一部","纪传体通史","编年体通史","断代史","国别体史书"],["“七月流火”原指","天气转凉","天气炎热","流星坠落","山林起火"],["“望洋兴叹”中“望洋”的意思是","仰视的样子","眺望大海","看着海洋","远渡重洋"],["《离骚》的作者是","屈原","宋玉","贾谊","司马相如"],["《论语》中“三十而立”的下一句是","四十而不惑","五十而知天命","六十而耳顺","七十而从心所欲"]],sci:[["自由落体 2 s 下落的高度（g=10 m/s²）","20 m","10 m","40 m","5 m"],["6 Ω 与 3 Ω 电阻并联，总电阻为","2 Ω","9 Ω","4.5 Ω","3 Ω"],["平抛运动在水平方向上做","匀速直线运动","匀加速运动","自由落体","匀减速运动"],["第一宇宙速度约为","7.9 km/s","11.2 km/s","16.7 km/s","3.1 km/s"],["弹性碰撞中守恒的是","动量和动能","只有动量","只有动能","都不守恒"],["楞次定律用来判断","感应电流的方向","电阻大小","电荷正负","磁铁极性"],["5 kg 物体静止，受合力 10 N，3 s 末速度为","6 m/s","30 m/s","2 m/s","15 m/s"],["“220V 1100W”的电器正常工作电流为","5 A","0.2 A","10 A","50 A"],["纯碱的化学式是","Na₂CO₃","NaOH","NaHCO₃","Ca(OH)₂"],["1 mol H₂O 含有的原子数为","3Nᴀ","Nᴀ","2Nᴀ","18Nᴀ"],["铁与稀盐酸反应生成","FeCl₂","FeCl₃","Fe₂O₃","Fe₃O₄"],["能使品红溶液褪色的气体是","SO₂","CO₂","N₂","O₂"],["铝与 NaOH 溶液反应放出","H₂","O₂","Cl₂","NH₃"],["苯的分子式是","C₆H₆","C₆H₁₂","C₂H₆","C₆H₁₄"],["铜与浓硝酸反应产生的红棕色气体是","NO₂","NO","N₂O","NH₃"],["光合作用的场所是","叶绿体","线粒体","核糖体","高尔基体"],["DNA 的基本组成单位是","脱氧核苷酸","氨基酸","核糖核苷酸","葡萄糖"],["Aa × Aa，子代为隐性纯合的概率","1/4","1/2","3/4","1/8"],["胰岛素的作用是","降低血糖","升高血糖","升高体温","促进排尿"],["相邻营养级间能量传递效率约为","10%～20%","50%","1%～2%","80%"],["酶的作用机理是","降低反应的活化能","提供能量","升高温度","增加反应物"],["人体有氧呼吸的主要场所是","线粒体","叶绿体","中心体","溶酶体"],["噬菌体侵染细菌的实验证明","DNA 是遗传物质","蛋白质是遗传物质","基因在染色体上","DNA 半保留复制"]]},Jx={};function Ds(i){let t=Jx[i]||=[];t.length||t.push(...Ai(wd[i].map((s,r)=>r)));let e=wd[i][t.pop()],n=Ai([1,2,3,4]);return{s:i,stem:e[0],opts:n.map(s=>e[s]),ans:n.indexOf(1)}}var Gh=[["大江东去，浪淘尽，","千古风流人物","苏轼《念奴娇》"],["蜀道之难，","难于上青天","李白《蜀道难》"],["路漫漫其修远兮，","吾将上下而求索","屈原《离骚》"],["不积跬步，","无以至千里","《荀子·劝学》"],["锲而不舍，","金石可镂","《荀子·劝学》"],["青，取之于蓝，","而青于蓝","《荀子·劝学》"],["落霞与孤鹜齐飞，","秋水共长天一色","王勃《滕王阁序》"],["老当益壮，","宁移白首之心","王勃《滕王阁序》"],["寄蜉蝣于天地，","渺沧海之一粟","苏轼《赤壁赋》"],["纵一苇之所如，","凌万顷之茫然","苏轼《赤壁赋》"],["同是天涯沦落人，","相逢何必曾相识","白居易《琵琶行》"],["千呼万唤始出来，","犹抱琵琶半遮面","白居易《琵琶行》"],["别有幽愁暗恨生，","此时无声胜有声","白居易《琵琶行》"],["沧海月明珠有泪，","蓝田日暖玉生烟","李商隐《锦瑟》"],["此情可待成追忆，","只是当时已惘然","李商隐《锦瑟》"],["无边落木萧萧下，","不尽长江滚滚来","杜甫《登高》"],["万里悲秋常作客，","百年多病独登台","杜甫《登高》"],["安能摧眉折腰事权贵，","使我不得开心颜","李白《梦游天姥吟留别》"],["长风破浪会有时，","直挂云帆济沧海","李白《行路难》"],["故国神游，多情应笑我，","早生华发","苏轼《念奴娇》"],["问君能有几多愁？","恰似一江春水向东流","李煜《虞美人》"],["羽扇纶巾，谈笑间，","樯橹灰飞烟灭","苏轼《念奴娇》"],["凭谁问，廉颇老矣，","尚能饭否","辛弃疾《永遇乐》"],["想当年，金戈铁马，","气吞万里如虎","辛弃疾《永遇乐》"],["塞上长城空自许，","镜中衰鬓已先斑","陆游《书愤》"],["出师一表真名世，","千载谁堪伯仲间","陆游《书愤》"],["师者，","所以传道受业解惑也","韩愈《师说》"],["灭六国者六国也，","非秦也","杜牧《阿房宫赋》"],["其间旦暮闻何物？","杜鹃啼血猿哀鸣","白居易《琵琶行》"],["战士军前半死生，","美人帐下犹歌舞","高适《燕歌行》"],["映阶碧草自春色，","隔叶黄鹂空好音","杜甫《蜀相》"],["出师未捷身先死，","长使英雄泪满襟","杜甫《蜀相》"],["三十功名尘与土，","八千里路云和月","岳飞《满江红》"],["莫等闲，白了少年头，","空悲切","岳飞《满江红》"],["况属高风晚，","山山黄叶飞","王勃《山中》"],["少年不识愁滋味，","爱上层楼","辛弃疾《丑奴儿》"],["人生如梦，","一尊还酹江月","苏轼《念奴娇》"],["竹杖芒鞋轻胜马，谁怕？","一蓑烟雨任平生","苏轼《定风波》"],["回首向来萧瑟处，归去，","也无风雨也无晴","苏轼《定风波》"],["醉卧沙场君莫笑，","古来征战几人回","王翰《凉州词》"]],qh=[];function Ed(){qh.length||(qh=Ai(Gh.map((r,a)=>a)));let i=qh.pop(),t=Gh[i],e=Ai(Gh.filter((r,a)=>a!==i)).sort((r,a)=>Math.abs(r[1].length-t[1].length)-Math.abs(a[1].length-t[1].length)).slice(0,8),n=Ai(e).slice(0,3).map(r=>r[1]),s=Ai([t[1],...n]);return{s:"chi",stem:t[0]+"________",src:t[2],opts:s,ans:s.indexOf(t[1])}}var Td=[["函数与导数",["f(x)=x³−3x+1","f′(x)=3x²−3","令 f′(x)=0 → x=±1","极大 f(−1)=3","极小 f(1)=−1","三个零点 ✓"]],["圆锥曲线",["x²/4 + y²/3 = 1","a=2, b=√3, c=1","e = c/a = 1/2","设 l: y=k(x−1)","联立 → 韦达定理","x₁+x₂=8k²/(3+4k²)"]],["动量守恒",["m₁v₁+m₂v₂=(m₁+m₂)v","系统合外力为零","完全非弹性碰撞","动能损失最大","取初速度为正方向","注意矢量性！"]],["定语从句",["先行词 + 关系词","the day when…","the reason why…","the way (that/in which)","which 可指整句","逗号后不用 that"]],["概率与统计",["P(A|B)=P(AB)/P(B)","X ~ B(n, p)","E(X)=np","D(X)=np(1−p)","3σ 原则","写清“记事件 A 为…”"]]];var Sr=[{id:"brush",n:"朝反方向的牙刷",t:"七把牙刷朝右前方，只有一把朝左。你看了它一眼，走了。",sp:9,hint:"叠好一切之后，留一样东西不合格"},{id:"moon",n:"早晨五点四十六的月亮",t:"一千五百人低头看着前一个人的后脑勺。你抬头，月亮还在。",sp:10,hint:"跑操时，别只看前面的后脑勺"},{id:"cat",n:"食堂后面的橘猫",t:"它不知道今天是星期几，也不知道什么是一调。它只是饿了。",sp:14,hint:"食堂南墙外，有谁在晒太阳"},{id:"dusk",n:"六点零七分的晚霞",t:"黑板上写着“离散型随机变量”。窗外烧了整整一片天，没有人抬头。",sp:12,hint:"傍晚自习，抬头看看窗外"},{id:"petal",n:"落进领子里的花瓣",t:"你一路小跑，到教室才发现领子里有一片。你把它夹进了英语书第 47 页。",sp:12,hint:"春天，在开花的树下站一会儿"},{id:"mirror",n:"光荣榜玻璃里的人",t:"榜上二十张照片都在笑。玻璃里还有第二十一张脸，你差点没认出来。",sp:8,hint:"站到光荣榜前，看久一点"},{id:"snow",n:"第一场雪",t:"老韩说：“看题，别看雪。”他自己也看了一会儿。",sp:14,hint:"高二的冬天，晚自习"},{id:"star",n:"停电的四分钟",t:"整栋楼忽然黑下来，五千个人一起“哇”了一声。原来这里也有星星。",sp:16,hint:"高三，等一次停电"},{id:"mute",n:"没有喊出来的那一句",t:"两千只拳头举起来。你也举着，没出声。那三十秒只属于你自己。",sp:10,hint:"誓师大会上，可以不喊"},{id:"mom",n:"两分四十秒",t:"电话里她讲了一只新来的燕子，讲了隔壁装空调，最后才小声问：累不累。",sp:18,hint:"电话亭在宿舍那条路旁边"},{id:"plane",n:"数学卷子折的飞机",t:"第 112 套模拟卷，在五楼的风里飞了十一秒。这是它这辈子最好的用处。",sp:16,hint:"最后一晚"},{id:"flag",n:"旗杆底下的十秒钟",t:"你什么也没做，站了十秒钟。风把旗子吹得啪啪响。没有人来问你在干什么。",sp:8,hint:"在旗杆下，一动不动"}],Ad={1:[["desk",`你抄太慢了。只记黑板右边那半，左边书上都有。
          —— 同桌`],["room",`饿不饿？我抽屉里有半根火腿肠。
下课厕所门口交易。`]],2:[["desk",`你数学最后那道，第二问别硬算，画图。
我错过一次。`],["room",`我考了 1488。
我妈要是问，你就说我进步了。
反正她也不知道上次多少。`]],3:[["room",`外面那棵树开花了你看见没。
我数了，一共能看到七朵。`],["desk",`困就站起来。
别掐自己了，手背都青了。`]],4:[["room",`下雪了下雪了下雪了下雪了
下雪了下雪了下雪了`],["desk",`借我一块橡皮。
（其实我就是想告诉你，下雪了。）`]],5:[["desk",`我昨天梦见自己在写题。
醒了，发现题我还记得，就写完了。`],["room",`写完这张，还有四十一张。
写完四十一张，就毕业了。`]],6:[["desk",`一百天。
我算过，够做三百套理综，或者看一百次日落。`],["room","（空白。只画了一个笑脸。）"]],7:[["desk","错题本留给你。最后一页别现在看。"],["room","明天之后，谁还五点半起床谁是狗。"]]},Rd=[{id:"chi",n:"刷语文",d:"背诵 · 作文素材"},{id:"math",n:"刷数学",d:"导数 · 圆锥曲线"},{id:"eng",n:"刷英语",d:"完形 · 单词 3500"},{id:"sci",n:"刷理综",d:"一天一套卷"},{id:"sleep",n:"睡觉",d:"精力 +　每格 +9"},{id:"pal",n:"和室友说说话",d:"心气 +　关系 +"},{id:"home",n:"给家里打电话",d:"心气 ++　排队 40 分钟"},{id:"none",n:"发呆",d:"什么也不为"}],Ua={study:["笔芯换到第 {n} 根，右手中指的茧又厚了一层。","同一道题错了第三次。你把它抄进错题本，用红笔圈了两圈。","周测卷发下来，你先看的是分数，再看的是名次，最后才看错在哪。","有天做完题抬起头，发现教室里只剩值日生了。","你开始用做题的套数来记日子。"],sleep:["有一个中午你睡得很沉，醒来时脸上印着袖口的纹路。","你连着三天在熄灯后五分钟内睡着。这在宿舍里算是一种本事。"],pal:["熄灯后，{room}讲了一个很冷的笑话。八个人憋着笑，床架子抖了半分钟。","体育课只上了二十分钟，你和{room}坐在操场边，谁也没提成绩。"],home:["电话卡还剩六块三。妈妈说家里的猫又胖了。","你说“都挺好的”，说完才发现自己站在风里，声音有点抖。"],none:["有一节晚自习，你盯着灯管看了十分钟。灯管里有一只死掉的飞虫。","你在草稿纸背面画了一棵树，画得不好，但没舍得扔。"],low:["你开始记不清昨天和前天有什么区别。","早上照镜子，你愣了一下才刷牙。"],tired:["跑操时你闭着眼睛跑了半圈，脚没有乱。"]},Xh=[{n:"县城尖子生",t:"县中考状元，被提前招进来。",d:"底子厚　期望高　心气易损",k:6,sp:-6,en:0},{n:"村里的孩子",t:"村里第一个考进来的。",d:"精力足　能吃苦　底子薄",k:0,sp:0,en:12},{n:"城里择校生",t:"差了几分，家里交了钱。",d:"心气高　基础弱　扛不住困",k:-4,sp:12,en:-4}],Cd=[[692,"清华大学","清北"],[668,"复旦大学","顶尖 985"],[640,"南开大学","985"],[612,"兰州大学","985"],[582,"河北工业大学","211"],[545,"燕山大学","一本"],[470,"河北师范大学","本科"],[0,"衡水职业技术学院","专科"]];var Zh=Symbol("abort"),$h=class{constructor(t){this.G=t,this.k={},this.p={},this.dx=this.dy=0;let e=document.getElementById("view");addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){n.code==="Enter"&&n.target.blur();return}(["Space","Tab","ArrowUp","ArrowDown"].includes(n.code)||n.ctrlKey&&"SDAW".includes(n.key.toUpperCase()))&&n.preventDefault(),n.repeat||(this.p[n.code]=1),this.k[n.code]=1,(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&performance.now()-(t.pausedAt||0)>350&&t.togglePause()}),addEventListener("keyup",n=>{this.k[n.code]=0}),addEventListener("blur",()=>{this.k={}}),addEventListener("mousemove",n=>{t.locked?Math.abs(n.movementX)<400&&(this.dx+=n.movementX,this.dy+=n.movementY):this.drag&&(this.dx+=n.movementX*1.6,this.dy+=n.movementY*1.6)}),addEventListener("mousedown",n=>{if(n.button===2){this.k.Mouse2=1,this.p.Mouse2=1;return}n.button||(t.locked?t.UI.modal>0&&!t.freeLook?t.UI.click():(this.p.Mouse0=1,this.k.Mouse0=1):(this.drag=!0,n.target===e&&t.playing&&!t.paused&&(this.p.Mouse0=1,this.k.Mouse0=1,t.lock())))}),addEventListener("mouseup",n=>{this.drag=!1,this.k["Mouse"+n.button]=0}),addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("pointerlockchange",()=>{let n=t.locked;t.locked=document.pointerLockElement===e,n&&!t.locked&&t.playing&&!t.paused&&!t.noPauseOnce&&t.togglePause(!0),t.noPauseOnce=!1})}hit(...t){for(let e of t)if(this.p[e])return this.p[e]=0,!0;return!1}held(...t){return t.some(e=>this.k[e])}eat(){this.p={}}end(){this.p={},this.dx=this.dy=0}},Yh=class{constructor(t){this.G=t,this.x=0,this.y=0,this.z=0,this.yaw=0,this.pitch=0,this.mode="none",this.eye=1.62,this.sta=1,this.bob=0,this.vx=this.vz=0,this.lim=null,this.sh=0,this.roll=0,this.spd=0,this.off=new H}put(t,e,n,s,r=0){this.x=t,this.y=this.yv=e,this.z=n,this.yaw=s,this.pitch=r,this.vx=this.vz=0}walk(){this.mode="walk",this.lim=null,this.eye=1.62}fix(t){this.mode="fix",this.lim=t||null,this.vx=this.vz=this.spd=0}update(t){let e=this.G,n=e.input,s=this.mode!=="none"&&(e.UI.modal===0||e.freeLook),r=.0021*(e.opt.sens||1);if(s&&(this.yaw-=n.dx*r,this.pitch=zt(this.pitch-n.dy*r,-1.45,1.4)),this.lim){let f=this.lim;this.yaw=zt(this.yaw,f.yaw-f.yr,f.yaw+f.yr),this.pitch=zt(this.pitch,f.p0,f.p1)}if(this.mode==="walk"){let f=0,u=0;e.UI.modal===0&&(f=(n.held("KeyW","ArrowUp")?1:0)-(n.held("KeyS","ArrowDown")?1:0),u=(n.held("KeyD","ArrowRight")?1:0)-(n.held("KeyA","ArrowLeft")?1:0));let p=Math.hypot(f,u)||1,g=n.held("ShiftLeft","ShiftRight")&&f>0&&this.sta>.02&&!this.tired;this.run=g&&(f||u),this.run?(this.sta=Math.max(0,this.sta-t*(.1+.06*(1-e.S.en/100))),this.sta<=.02&&(this.tired=!0)):(this.sta=Math.min(1,this.sta+t*.16),this.sta>.3&&(this.tired=!1));let x=(this.run?5.7:2.6)*(this.slow||1)*(.86+.14*Math.min(1,e.S.en/50)),m=Math.sin(this.yaw),d=Math.cos(this.yaw),M=(-m*f+d*u)/p*x,b=(-d*f-m*u)/p*x;this.vx=jt(this.vx,M,11,t),this.vz=jt(this.vz,b,11,t);let _={x:this.x+this.vx*t,z:this.z+this.vz*t};e.W.collide(_,.24,this.y),this.spd=Math.hypot(_.x-this.x,_.z-this.z)/Math.max(t,.001),this.x=_.x,this.z=_.z,this.y=e.W.groundY(this.x,this.z,this.y),this.yv=jt(this.yv,this.y,14,t);let E=this.spd>.4?this.run?2.75:1.85:0,I=this.bob;this.bob+=E*t,Math.floor(I)!==Math.floor(this.bob)&&(e.A.step(this.run,this.y>1?.6:0),e.S&&e.S.st.steps++)}let a=e.cam,o=this.mode==="walk"?Math.min(1,this.spd/2)*(this.run?.055:.028):0,c=this.bob*Math.PI;this.sh=Math.max(0,this.sh-t*2.4);let l=this.sh*this.sh*.05;a.position.set(this.x+this.off.x+Math.cos(this.yaw)*Math.sin(c)*o*.5+St(-l,l),this.yv+this.eye+this.off.y+Math.abs(Math.sin(c))*o+St(-l,l),this.z+this.off.z-Math.sin(this.yaw)*Math.sin(c)*o*.5),a.rotation.set(this.pitch+St(-l,l)*.4,this.yaw,this.roll+Math.sin(c)*o*.09,"YXZ");let h=(e.fov||66)+(this.run&&this.spd>3?7:0);Math.abs(a.fov-h)>.05&&(a.fov=jt(a.fov,h,7,t),a.updateProjectionMatrix()),a.updateMatrixWorld()}fwd(t){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}},wr=i=>Math.round((Date.UTC(2029,5,7)-Date.UTC(...i))/864e5),nc=class{constructor(){this.opt={sens:1,q:2,master:.8,music:.6,voice:1,...JSON.parse(localStorage.getItem("hs2opt")||"{}")},this.meta={useless:[],ends:[],ch:0,...JSON.parse(localStorage.getItem("hs2meta")||"{}")},this.min=330,this.rate=0,this.loops=new Set,this.hooks=new Set,this.playing=!1,this.paused=!1,this.locked=!1,this.S=null,this.fade=1,this.fadeTo=1,this.t=0,this.fov=66,this.scale=1,this.speed=1}async init(t){let e=this.R=new Vl(document.getElementById("view"));this.scene=new ls,this.cam=new Je(66,1.7,.04,1500),e.quality=this.opt.q,e.setQuality(this.opt.q),e.attach(this.scene,this.cam),this.scene.add(this.cam),this.A=new tc,this.applyOpt(),this.UI=new ec(this),this.input=new $h(this),this.P=new Yh(this),this.W=new Kl(this.scene,e),await this.W.build(o=>t(o*.55)),this.C=new jl(this.scene),Wn(this.C.mat),await this.C.build(o=>t(.55+o*.42)),this.C.lodScale=[.6,.8,1,1.25][this.opt.q];let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,8,64,64,62);r.addColorStop(0,"rgba(255,240,205,.20)"),r.addColorStop(1,"rgba(255,240,200,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.fillStyle="rgba(255,247,226,1)",s.beginPath(),s.arc(64,64,25,.35,Math.PI+.35),s.quadraticCurveTo(58,80,64+25*Math.cos(.35),64+25*Math.sin(.35)),s.fill(),this.moon=new ta(new or({map:new Si(n),transparent:!0,fog:!1,depthWrite:!1})),this.moon.scale.setScalar(64),this.scene.add(this.moon),addEventListener("resize",()=>e.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&!this.paused&&this.togglePause(!0)}),this.last=performance.now(),this.slowT=0,this.ema=.016;let a=o=>{requestAnimationFrame(a);let c=Math.min(.2,(o-this.last)/1e3);this.playing&&!this.paused&&!this.manual&&!document.hidden&&(this.ema+=(c-this.ema)*.05,this.slowT=this.ema>.031?this.slowT+c:0,this.slowT>4&&this.opt.q>0&&(this.slowT=-4,this.opt.q--,e.setQuality(this.opt.q),this.C.lodScale=[.6,.8,1,1.25][this.opt.q],this.applyOpt(),this.UI.toast("画面有点吃力，已自动降低一档画质"))),this.manual||this.frame(Math.min(.05,(o-this.last)/1e3)),this.last=o};requestAnimationFrame(a),t(1)}applyOpt(){Object.assign(this.A.vol,{master:this.opt.master,music:this.opt.music,voice:this.opt.voice}),this.A.apply(),localStorage.setItem("hs2opt",JSON.stringify(this.opt))}lock(){let t=document.getElementById("view");if(!this.locked&&!this.touch)try{t.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){this.locked&&(this.noPauseOnce=!0,document.exitPointerLock())}loop(t){return new Promise((e,n)=>{this.loops.add({fn:t,res:e,rej:n})})}wait(t){let e=0;return this.loop(n=>(e+=n)>=t)}abort(){let t=[...this.loops];this.loops.clear(),this.hooks.clear(),t.forEach(e=>e.rej(Zh))}hook(t){return this.hooks.add(t),()=>this.hooks.delete(t)}tween(t,e){let n=0;return this.loop(s=>{n+=s;let r=zt(n/t);return e(r*r*(3-2*r),r),r>=1})}async fadeOut(t=.45){this.fadeTo=1,this.fadeS=1/t,await this.wait(t+.05)}async fadeIn(t=.6){this.fadeTo=0,this.fadeS=1/t,await this.wait(t*.6)}frame(t){if(t*=this.speed,!this.paused){this.t+=t,this.rate&&(this.min+=this.rate*t/60);for(let n of[...this.loops]){let s;try{s=n.fn(t)}catch(r){this.loops.delete(n),n.rej(r);continue}s&&(this.loops.delete(n),n.res())}for(let n of[...this.hooks])n(t);this.locked&&this.UI.modal>0&&!this.freeLook&&this.UI.move(this.input.dx,this.input.dy),this.P.update(t),this.mood(t),this.fade+=zt(this.fadeTo-this.fade,-t*(this.fadeS||2),t*(this.fadeS||2)),this.R.fx.fade=this.fade,this.W.update(t,this.t,this.cam,this.min),this.C.update(t,this.cam);let e=this.W.sky;this.moon.visible=e.weather!=="snow"&&this.min>325&&this.min<420,this.moon.visible&&(this.moon.position.set(this.cam.position.x+420,330,this.cam.position.z-60),this.moon.material.opacity=zt(1.3-e.day*1.6)),this.R.fx.exposure=jt(this.R.fx.exposure,e.expo*(this.ex||1),3,t),this.R.render(t)}this.UI.tick(t),this.input.end()}mood(t){let e=this.R.fx,n=this.S,s=n?n.sp/100:.8;e.sat=jt(e.sat,this.satO??$t(.1,1.02,ve(.02,.7,s)),1.6,t),e.vig=jt(e.vig,$t(.75,.32,ve(0,.5,s)),2,t),this.C.U.uFaceless.value=jt(this.C.U.uFaceless.value,n&&!this.faces?ve(.42,.06,s)*.96:0,1.5,t),e.red=jt(e.red,0,1.6,t),e.flash=jt(e.flash,0,5,t),e.aber=jt(e.aber,n?.25+.9*ve(.3,0,n.en/100):.2,2,t)}togglePause(t){if(!this.playing)return;let e=t??!this.paused;e!==this.paused&&(e?(this.paused=!0,this.pausedAt=performance.now(),this.A.suspend(!0),this.unlock(),this.onPause?.(!0)):(this.paused=!1,this.A.suspend(!1),this.last=performance.now(),this.onPause?.(!1),this.lock()))}newState(t){return{name:"小衡",g:"boy",org:0,ch:0,ph:0,en:82,sp:72,dq:0,k:{chi:44,math:44,eng:42,sci:42},rel:{desk:0,room:0,han:0,mom:0},fl:{},ul:[],ranks:[],st:{run:0,sleep:0,q:0,ok:0,caught:0,steps:0,shout:0,silent:0,call:0,light:0},...t}}save(){localStorage.setItem("hs2save",JSON.stringify(this.S))}saveMeta(){localStorage.setItem("hs2meta",JSON.stringify(this.meta))}en(t){this.S.en=zt(this.S.en+t,0,100)}sp(t){this.S.sp=zt(this.S.sp+t,0,100)}know(t,e){this.S.k[t]=zt(this.S.k[t]+e*(1.25-this.S.k[t]/130),0,100)}ded(t,e,n=!0){let s=this.S;s.dq=Math.min(10,s.dq+t),s.st.caught++,this.sp(-3*t),this.A.stamp(),this.R.fx.red=1,this.P.sh=.6,this.UI.toast(`量化 −${t} · ${e}`,"bad",3.4),this.UI.dq(s.dq),n&&this.A.say("dean_cut",{v:.8,delay:.5})}useless(t){let e=this.S,n=Sr.find(s=>s.id===t);return e.ul.includes(t)?!1:(e.ul.push(t),this.meta.useless.includes(t)||(this.meta.useless.push(t),this.saveMeta()),this.sp(n.sp||12),this.A.coin(),this.UI.toast(`无用的瞬间 · ${n.n}　心气 +${n.sp||12}`,"gold",5),this.UI.sub(n.t,7),!0)}get mate(){return this.S.g==="girl"?"陈静":"陈默"}get room(){return this.S.g==="girl"?"张悦":"张浩"}get ta(){return this.S.g==="girl"?"她":"他"}score(t=!0,e=1){let n=this.S,s=0,r={};for(let a of On){let o=zn[a].full,c=.36+.6*Math.pow(n.k[a]/100,.92),l=c*(.8+.2*e)*(t?1+(Math.random()-.5)*.03:1);r[a]=Math.round(zt(l,0,.985)*o),s+=r[a]}return r.total=s,r}rank(t){let e=(t-490-17*this.S.ch)/50,n=1/(1+Math.exp(1.702*e));return Math.max(1,Math.min(1632,Math.round(1+n*1640-2)))}async set(t,e=!0){e&&await this.fadeOut(.4);let n=this.W,s=this.C;this.hooks.clear(),this.freeLook=!1,this.satO=void 0,this.ex=1,this.faces=!1,this.UI.clear(),s.agents=[],this.me=null,this.R.fx.lids=1,this.R.fx.blur=0,n.tent.visible=!1,n.spot.intensity=n.spot2.intensity=n.pt.intensity=0,this.P.off.set(0,0,0),this.P.roll=0,this.fov=66,this.P.slow=1,n.flicker=1,n.fansOn=!1,this.rate=0;for(let c in n.doors)n.setDoor(c,0);this.min=t.min;let r=t.min%1440<380||t.min%1440>1090;t.season&&n.setSeason(t.season),n.setSnow(t.snow?1:0),n.sky.setFall(t.fall||null);let a=n.sky.pU;t.loc==="class"?(a.lo.value.set(-.1,3.5,-.2),a.hi.value.set(11.7,7,8.5)):t.loc==="dorm"?(a.lo.value.set(-92,-1,-75),a.hi.value.set(-52,20,-45)):t.loc==="dash"?(a.lo.value.set(-40,-1,-2.6),a.hi.value.set(92,20,8.6)):(a.lo.value.set(1,1,1),a.hi.value.set(-1,-1,-1)),n.show({class:t.loc==="class"||t.loc==="dash"||t.loc==="title",campus:!0,dorm:t.loc==="dorm",cant:t.loc==="dash"}),n.setLamps({class:1,dorm:1,dcorr:1,cant:1,stair:1,field:r?1:0,win:1,...t.lamps||{}});let o=t.lampMode??(r&&["class","dorm"].includes(t.loc)?t.loc:null);n.lampMode(o),n.sky.range={field:46,dash:34}[t.loc]||24,n.setTime(t.min,{weather:t.weather||"clear",season:t.season||"summer",lamp:n.sky.lamp}),this.R.fx.exposure=n.sky.expo,this.C.hidden.clear(),this.A.ambient(t.amb||{}),this.UI.show(!0),this.UI.phase(t.name||"",t.sub||""),this.UI.dq(this.S.dq),this.dayN!==void 0&&this.UI.days(this.dayN),kh(n,Math.max(0,this.dayN??280)),this.outfit=t.outfit??this.outfit??0,t.after&&await t.after(),e&&this.fadeIn(.7)}popClass({clip:t="sitWrite",expr:e,me:n="sitWrite",skip:s=[],stand:r}={}){let a=this.C,o=this.outfit;this.mates=[];let c=ce(99);for(let l of this.W.seats){if(l.r===5&&l.c===1)continue;let h=c()<.46?"girl":"boy",f=l.r===5&&l.c===0,u=l.r===3&&l.c===3,p=a.add({kind:f||u?this.S.g:h,x:l.x+(r?.02:0),y:l.y,z:l.z,ry:-Math.PI/2,zone:"class",clip:typeof t=="function"?t(c):t,rate:.8+c()*.45,seed:f?.62:u?.27:c(),outfit:o,parts:(c()<.45?gn.GLASSES:0)|gn.PEN,r:l.r,c:l.c,expr:e??Wt.OPEN,eye:1.2});p.base=p.clip,l.c<=2&&l.r>=1&&l.r<=4&&(p.clip==="sitListen"||p.clip==="sitNod")&&(p.clip="sitWrite"),s.includes(l.r*8+l.c)&&(p.visible=!1),f&&(this.desk=p,p.parts|=gn.GLASSES),u&&(this.roomie=p),this.mates.push(p)}if(n){let l=ci(5,1);this.me=a.add({kind:this.S.g,x:l.x,y:l.y,z:l.z,ry:-Math.PI/2,zone:"class",clip:n,outfit:o,parts:gn.NOHEAD|gn.PEN,lod:0,s:1,w:1,seed:.4,skin:.15})}}sit(t=2){let e=ci(5,1);this.P.put(e.x-.1,e.y,e.z,Math.PI/2,-.12),this.P.eye=1.19,this.P.fix({yaw:Math.PI/2,yr:t,p0:-1.25,p1:.7}),this.fov=62}han(t={}){return this.hanA=this.C.add({kind:"man",outfit:qe.TEACHER,x:.95,y:Ee.y+.16,z:3.4,ry:Math.PI/2,clip:"teach",zone:"class",parts:gn.GLASSES,seed:.31,hair:.2,skin:.3,s:1,w:1.04,expr:Wt.STERN,...t})}go(t,e,n,s,r){if(!e.length)return!0;let[a,o]=e[0],c=a-t.x,l=o-t.z,h=Math.hypot(c,l),f=n*s;return h<=f?(t.x=a,t.z=o,e.shift(),!e.length):(t.x+=c/h*f,t.z+=l/h*f,t.ry=kn(t.ry,Math.atan2(c,l),9,s),r&&(this.C.play(t,r,.2),t.rate=n/{walk:1.46,run:3.3,patrol:1.12,tray:1.46,jog:1.85}[r]||1),!1)}near(t,e){let n=this.P,s=this._v||=new H,r=n.fwd(this._f||=new H),a=null,o=.55;if(this.UI.modal>0){this.UI.prompt();return}for(let l of t){if(l.done||l.ok&&!l.ok())continue;s.set(l.x,l.y??1,l.z).sub(this.cam.position);let h=s.length();if(h>(l.r||1.7))continue;let f=s.dot(r)/h+(h<.8?.3:0);f>o&&(o=f,a=l)}if(!a){this.UI.prompt(),this.hold=0;return}a!==this.hi&&(this.hi=a,this.hold=0);let c=a.time||0;c?this.input.held("KeyE","Mouse0")?(this.hold+=e,a.tick&&a.tick(this.hold/c),this.hold>=c&&(this.hold=0,this.input.eat(),a.fn(a),this.hi=null)):this.hold=Math.max(0,this.hold-e*2):this.input.hit("KeyE","Mouse0")&&a.fn(a),this.UI.prompt("E",(c?"按住 ":"")+a.label,c?this.hold/c:0)}sleepy(t={}){return{v:t.v??zt(.45-this.S.en/200),rate:t.rate??1,t:0,out:0,upd:(function(e){return function(n){this.t+=n;let s=e.R.fx;if(this.out>0)return this.out-=n,s.lids=jt(s.lids,0,9,n),s.blur=1,this.out<=0?(this.v=.35,"wake"):"out";if(this.v=zt(this.v+n*.021*this.rate*(1.75-e.S.en/80),0,1.02),this.v>=1)return this.out=2.6,"fall";let r=ve(.42,1,this.v),a=Math.max(0,Math.sin(this.t*(1.1+r))-(1-r*.9))*r*2.2;return s.lids=jt(s.lids,zt(1-r*.56-a),7,n),s.blur=jt(s.blur,r*.85,4,n),e.P.off.y=-r*.035*(1+Math.sin(this.t*.9)),""}})(this),pinch:(function(e){return function(){this.out>0||(this.v=Math.max(0,this.v-.42),e.P.sh=.5,e.sp(-.6),e.R.fx.red=.5,e.A.nz({f:500,v:.2,d:.08}))}})(this)}}};async function ic(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o}=i,c=t.time||85,l=jn(Yi),h=.42;await i.set({...t,loc:"dorm",min:330,name:"起床",sub:"05:40 前到楼下集合",lamps:{dorm:0,dcorr:0},lampMode:"dorm",amb:{breath:1,wind:.6}}),i.R.fx.lids=0,n.sky.lamp.I=0,n.myQuilt.userData.set(0),n.myBrush.rotation.set(-.6,.9,0),e.put(l.x+.02,0,l.z+.62,0,.35),e.eye=h+.36,e.fix({yaw:0,yr:.5,p0:-.1,p1:1});let f=(pe.x0+pe.x1)/2,u=(S,R,F,X,K,Q)=>s.add({kind:i.S.g,x:S,y:0,z:R,ry:F,clip:X,seed:K,zone:"dorm",outfit:i.outfit,expr:Wt.TIRED,parts:0,...Q}),p=u(f-.32,l.z-.95,.6,"stand",.27),g=jn(2),x=jn(3),m=[p,u(pe.x1-.72,pe.z0+.72,Math.PI/2,"wash",.8),u(f+.5,g.z-.4,Math.PI/2,"bow",.55),u(f+.45,x.z+.2,Math.PI/2,"bow",.12)];m.forEach(S=>S.visible=!1),i.rate=0;let d=0,M=0;a.dot(0),await i.wait(1.1),r.bell(3.2,.2),r.say("pa_wake",{pa:1,delay:1.4,v:.8}),await i.wait(.5),n.setLamps({dorm:1,dcorr:1}),n.sky.lamp.I=1,r.click(),i.rate=600/c*.8,t.intro&&a.sub(t.intro,6);let b=zt(1.15-i.S.en/160,.5,1.2);a.keys([["空格","连按 · 睁开眼睛"],["Z","再躺一会儿"]]),await i.loop(S=>(d=Math.max(0,d-S*.24*b),o.hit("Space")&&(d+=.15/b,r.cloth()),o.hit("KeyZ")&&M<3&&(M++,i.en(5),i.min+=.9,d=0,a.toast("又睡了一分钟　精力 +5")),i.R.fx.lids=jt(i.R.fx.lids,zt(d),10,S),i.R.fx.blur=1-zt(d),d>=1)),i.R.fx.lids=1,i.R.fx.blur=0,a.keys(),r.cloth();let _=e.yaw;await i.tween(.9,S=>{e.put($t(l.x+.02,l.x+.85,S),0,$t(l.z+.62,l.z+.1,S),$t(_,Math.PI/2,S),$t(.35,-.35,S)),e.eye=$t(h+.36,1.62,S)}),e.walk(),a.dot(1),m.forEach(S=>S.visible=!0);let E={cloth:0,quilt:0,wash:0,brush:0,book:0},I=!1,D=!1,A=()=>a.tasks([{t:"穿校服",d:E.cloth},{t:"叠被子",d:E.quilt,n:"豆腐块"},{t:"洗漱",d:E.wash},{t:"摆牙刷",d:E.brush,n:"朝右前方 45°"},{t:"拿早读小本",d:E.book},{t:"下楼集合"}],"05:40 前");A();let y=n.myQuilt.position,v=new H;n.myBrush.getWorldPosition(v);let w=[{x:l.x+.1,y:h+.3,z:l.z+.7,r:1.5,label:"穿校服",time:.9,ok:()=>!E.cloth,fn:()=>{E.cloth=1,r.cloth(),A()}},{x:y.x,y:y.y+.1,z:y.z,r:1.6,label:"叠被子",ok:()=>!E.quilt&&!D,fn:async()=>{D=!0,await U(),D=!1,A()}},{x:pe.x1-.3,y:.9,z:pe.z0+1.4,r:1.5,label:"洗漱",time:1.3,ok:()=>!E.wash,tick:()=>{Math.random()<.06&&r.nz({f:2600,v:.07,d:.2,q:.5})},fn:()=>{E.wash=1,i.en(3),A()}},{x:v.x,y:1.45,z:v.z,r:1.6,label:"摆牙刷",ok:()=>!E.brush&&!D,fn:async()=>{D=!0,await O(),D=!1,A()}},{x:pe.x0+.4,y:1.4,z:pe.z0+.7,r:1.5,label:"拿早读小本",time:.5,ok:()=>!E.book,fn:()=>{E.book=1,r.page(),A()}},{x:f,y:1.1,z:pe.z0,r:1.5,label:"出门集合",ok:()=>!D,fn:()=>{if(!E.cloth){a.toast("校服还没穿");return}n.setDoor("dorm",1),r.nz({f:300,v:.2,d:.2}),I=!0}}];async function U(){let S=document.createElement("div");S.className="slider",S.innerHTML='<div class="z"></div><div class="c"></div>',a.r.append(S);let R=e.x,F=e.z;e.fix({yaw:Math.atan2(-(y.x-e.x),-(y.z-e.z)),yr:.1,p0:-.95,p1:-.75});let X=0;a.keys([["空格","折一下：停在绿色里"]]);try{for(let K=0;K<4;K++){let Q=.24-K*.03,G=St(.12,.85-Q),k=0,st=-1;S.children[0].style.left=G*100+"%",S.children[0].style.width=Q*100+"%";let ft=K/4;await i.loop(ie=>{k+=ie*(1+K*.16);let B=.5-.5*Math.cos(k*2.4);return S.children[1].style.left=B*100+"%",o.hit("Space","KeyE","Mouse0")&&(st=B>=G&&B<=G+Q?1:0),st>=0}),st?(X++,r.ok()):r.bad(),r.cloth();let lt=n.myQuilt.userData.k,Mt=(K+(st?1:.55))/4;await i.tween(.22,ie=>n.myQuilt.userData.set($t(lt,Mt,ie)))}}finally{S.remove(),a.keys(),e.walk()}E.quilt=X>=3?1:.5,X===4?a.toast("棱角分明","good"):X<3&&a.toast("被子歪了，可能扣分")}async function O(){let S=n.myBrush,R=e.x,F=e.z,X=-Math.PI/2;await i.tween(.3,Q=>{e.x=$t(R,pe.x1-.62,Q),e.z=$t(F,v.z,Q)}),e.yaw=X,e.pitch=-.18,e.fix({yaw:X,yr:.15,p0:-.3,p1:-.05}),e.eye=1.55,i.fov=34;let K=-.9;a.keys([["A / D","转动牙刷"],["空格","放下"]]),a.dot(0),await i.loop(Q=>(o.held("KeyA","ArrowLeft")&&(K-=Q*1.5),o.held("KeyD","ArrowRight")&&(K+=Q*1.5),K=zt(K,-1.2,1.2),S.rotation.set(K,0,0),o.hit("Space","KeyE"))),r.click(),i.fov=66,a.dot(1),a.keys(),e.walk(),E.brush=Math.abs(K-.35)<.16?1:K<-.55&&E.quilt?2:.5,E.brush===1&&a.toast("八把牙刷，一个方向","good"),E.brush===2&&i.useless("brush")}let T=[[4,i.room,"快快快，查寝的上来了。"],[22,i.room,"被子！你被子！"],[44,i.room,"我先下去了啊，掐点儿来。"]],L=0,N=0,W=0;await i.loop(S=>{if(L+=S,D||i.near(w,S),N<T.length&&L>T[N][0]&&(a.sub(T[N][2],2.6,T[N][1]),N++),m[W]&&L>13+W*13){let F=m[m.length-1-W];F&&(F.path=[[f,F.z],[f,pe.z0+.4],[f,pe.z0-1],[-52,-60]],n.setDoor("dorm",1),W++)}for(let F of m)F.path&&i.go(F,F.path,3.2,S,"run")&&(F.path=null,F.visible=!1);let R=340-i.min;return a.alert(R<2&&R>0?"还有 "+Math.ceil(R*60)+" 秒":R<=0?"迟到了":"",R>0?"y":""),I||i.min>341.2}),a.prompt(),a.alert();let V=i.min>340;V&&(r.whistle(),i.ded(1,"起床迟到")),E.quilt<1&&i.ded(1,E.quilt?"被子不成方块":"未叠被子",!V),(E.brush===.5||!E.brush)&&(a.toast("牙刷朝向不合格，记名一次"),i.sp(-2)),E.wash||i.en(-3),i.S.fl.book=E.book,E.quilt===1&&E.wash&&E.brush&&!V&&a.toast("内务达标","good"),await i.wait(.8)}var Ji={cz:95,hs:42.2,r:31.9},Kh=4*Ji.hs+se*Ji.r;function Id(i,t,e){i=(i%Kh+Kh)%Kh;let{cz:n,hs:s}=Ji,r=Ji.r+t,a=Math.PI*Ji.r;if(i<2*s)e.x=-s+i,e.z=n+r,e.ry=Math.PI/2;else if(i<2*s+a){let o=Math.PI/2-(i-2*s)/Ji.r;e.x=s+Math.cos(o)*r,e.z=n+Math.sin(o)*r,e.ry=Math.PI/2+(i-2*s)/Ji.r}else if(i<4*s+a){let o=i-2*s-a;e.x=s-o,e.z=n-r,e.ry=-Math.PI/2}else{let o=(i-4*s-a)/Ji.r,c=-Math.PI/2-o;e.x=-s+Math.cos(c)*r,e.z=n+Math.sin(c)*r,e.ry=-Math.PI/2+o}return e}var Qx={c1234:["一","二","三","四"],c_a:["奋战","三年","无悔","青春"],c_b:["破釜","沉舟","百炼","成钢"],c_c:["三七","班","永争","第一"],c_o1:["百日","冲刺","决战","高考"],c_o2:["不负","父母","不负","青春"],c_o3:["乘风","破浪","金榜","题名"]};function Jh(i,t,e={}){let{UI:n,A:s,input:r}=i,a=document.createElement("div");a.className="lane",a.innerHTML=`<div class="tk ${e.one?"":"a"}" style="${e.one?"top:1.7em":""}"></div>${e.one?"":'<div class="tk b"></div>'}<div class="hit"></div>`;let o=a.querySelectorAll(".tk"),c=a.querySelector(".hit");e.one&&(c.style.top="1.2em",c.style.bottom="2.2em");let l=document.createElement("div");l.className="judge";let h=document.createElement("div");h.className="combo",n.r.append(a,l,h);let f={ok:0,good:0,miss:0,combo:0,best:0,t:0,last:1,silent:!0},u=2.1;t.forEach(m=>{m.e=document.createElement("div"),m.e.className="n "+(m.k==="r"?"r":m.k==="s"?"s":""),m.e.textContent=m.k==="l"?"A":m.k==="r"?"D":m.w||"喊",m.e.style.display="none",o[m.k==="s"||e.one?o.length-1:0].append(m.e)});let p=0,g=(m,d)=>{l.textContent=m,l.style.color=d,p=.35},x=m=>{let d=null,M=.2;for(let b of t)if(!b.d&&m.includes(b.k)){let _=Math.abs(b.t-f.t);_<M&&(M=_,d=b)}c.classList.add("p"),setTimeout(()=>c.classList.remove("p"),80),d?(d.d=1,d.e.classList.add("ok"),f[M<.085?"good":"ok"]++,f.combo++,f.best=Math.max(f.best,f.combo),f.last=1,g(M<.085?"齐":"跟上",M<.085?"#ffe14d":"#fff"),d.k==="s"&&(f.silent=!1,i.S.st.shout++,s.nz({f:900,v:.12,d:.16,q:.7})),e.on&&e.on(d,M)):e.strict!==0&&(f.combo=0)};return{R:f,e:a,upd(m){f.t+=m,r.hit("KeyA","ArrowLeft")&&x("l"),r.hit("KeyD","ArrowRight")&&x("r"),r.hit("Space")&&x("s");for(let d of t){let M=d.t-f.t;M<u&&M>-.5?(d.e.style.display="",d.e.style.left=13+M/u*90+"%"):d.e.style.display="none",!d.d&&M<-.2&&(d.d=1,d.e.classList.add("miss"),f.miss++,f.combo=0,f.last=0,e.free&&d.k==="s"||g(d.k==="s"?"":"乱了","#ff8b7c"),e.miss&&e.miss(d))}p-=m,l.style.opacity=p>0?1:0,h.textContent=f.combo>4?f.combo+" 步整齐":""},close(){a.remove(),l.remove(),h.remove()}}}async function sc(i,t){let{P:e,W:n,C:s,A:r,UI:a}=i,o=t.bpm||144,c=60/o,l=t.dur||56,h=[],f=6,u;await i.set({...t,loc:"field",min:t.min||345,name:"跑操",sub:"步伐一致 · 间距一拳",amb:{wind:1},after:async()=>{n.setStage(t.banner||"全员跑操 · 展现风采 · 拼出未来");let F=ce(5),X=t.blocks||21;for(let K=0;K<X;K++)for(let Q=0;Q<9;Q++)for(let G=0;G<8;G++){if(K===3&&Q===5&&G===4)continue;let k=s.add({kind:F()<.46?"girl":"boy",clip:"jog",zone:"field",rate:0,outfit:i.outfit,parts:(F()<.4?1:0)|(F()<.5?gn.BOOKLET:0),seed:F()});k.so=-(K*14.6+Q*1.02),k.lo=(G-3.5)*.74+(F()-.5)*.05,k.sj=(F()-.5)*.07,h.push(k)}}});let p=t.spd||2.35,g=-(3*14.6+5*1.02),x=.5*.74,m={},d=s.add({kind:"man",outfit:qe.SUIT,x:n.stage.x-2,y:n.stage.y,z:n.stage.z+.3,ry:Math.PI,clip:"handsback",zone:"field",seed:.5,parts:gn.GLASSES,expr:Wt.STERN});e.mode="fix",e.lim=null,e.eye=1.6,a.dot(0);let M=0,b=-3.2,_=0,E=0,I=0,D=()=>{for(let F of h)Id(f+F.so,F.lo,m),F.x=m.x+F.sj,F.z=m.z+F.sj,F.ry=m.ry,F.y=0;return Id(f+g-M,x,m),e.x=m.x,e.z=m.z,m.ry};E=D()+Math.PI,e.yaw=E,e.pitch=0,e.y=e.yv=0;let A=["跑步——","走！"],y=[],v=[],w=0,U=t.den||1,O=t.shouts||["c1234","c_a","c1234","c_b"],T=0;for(;w*c<l-3;){let F=U>1.4?16:12;for(let K=0;K<F&&w*c<l-3;K++,w++){let Q=U>=1.4?1:(U>=1,2);K%Q===0&&y.push({t:w*c,k:(Q===1?K:K/2)%2?"r":"l"})}w+=2;let X=O[T++%O.length];if(w*c<l-4){v.push({t:w*c,w:X});for(let K=0;K<4;K++)y.push({t:(w+K*1.5)*c,k:"s",w:Qx[X][K]})}w+=8}a.keys([["A / D","左脚 / 右脚"],["空格","喊口号"],["鼠标","看四周"]]),a.sub(t.intro||"前面是一个后脑勺。再前面，还是后脑勺。",4.5),r.whistle();let L=null,N=0;a.toast(A[0]),await i.loop(F=>(b+=F,b>-.9&&N===0&&(a.toast(A[1]),r.chant("c1234",16,1),N=1),b>=0)),L=Jh(i,y,{miss:F=>{F.k!=="s"&&(M=Math.min(1.5,M+.13),e.sh=.35)},on:F=>{F.k!=="s"&&(M=Math.max(-.1,M-.06))}}),i.rate=1200/l;let W=0,V=0,Y=0;await i.loop(F=>{L.upd(F);let X=L.R.t;f+=p*F;let K=X/c;Math.floor(K)!==I&&(I=Math.floor(K),r.mass(.55),i.S.st.steps++);for(let ft of h)ft.t=((K/2+ft.sj*.25)%1+1)%1;let Q=D()+Math.PI,G=Q-E;G=Math.atan2(Math.sin(G),Math.cos(G)),e.yaw+=G,E=Q;let k=Math.atan2(Math.sin(e.yaw-Q),Math.cos(e.yaw-Q));Math.abs(k)>1.9&&(e.yaw=Q+Math.sign(k)*1.9);let st=zt(M)*.5;return e.off.y=Math.abs(Math.sin(K*Math.PI))*.045+st*.04*Math.sin(X*9),e.off.x=Math.sin(K*Math.PI)*.018,ti(d,e.x,1.5,e.z,1.2),W<v.length&&X>v[W].t-.05&&(r.chant(v[W].w,18,1.1,.07),W++),e.pitch>.42&&!_.done?(_+=F,_>2.2&&(i.moon.visible&&i.useless("moon"),_=-99)):_>0&&(_=0),M>.8&&!Y&&(Y=1,r.whistle(),a.sub("第四排那个！跟上！",2.5,"体育老师")),M>1.35&&!V&&(V=1,i.ded(1,"跑操掉队")),a.alert(M>.55?"间距过大":"","y"),X>l});let S=L.R,R=(S.good+S.ok*.7)/y.length;L.close(),a.alert(),i.S.st.run++,i.en(R>.8?2:-4),i.sp(R>.85?3:-2),S.silent&&i.S.st.silent++,a.toast(R>.9?"整齐划一 · 最长 "+S.best+" 步":R>.6?"跟上了 · 最长 "+S.best+" 步":"乱了步子，被点名",R>.6?"good":""),r.chant("c_c",18,1),R<.4&&!V&&i.ded(1,"跑操步伐混乱"),await i.wait(2)}async function Pd(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o}=i,c=t.dur||50;await i.set({...t,loc:"class",min:362,name:"早读",sub:"声音要大",amb:{reading:1,reading2:1},after:async()=>{i.popClass({clip:"standRead",expr:Wt.TALK,me:null,stand:1});for(let E of i.mates)E.parts|=gn.BOOKLET}});let l=ci(5,1);e.put(l.x+.05,l.y,l.z,Math.PI/2,-.1),e.eye=1.58,e.fix({yaw:Math.PI/2,yr:1.7,p0:-.8,p1:.5});let h=i.han({x:2,y:Ee.y,z:5.9,clip:"patrol"}),f=[[10.6,5.9],[10.8,3.2],[1.9,3.2],[1.9,5.9]];a.dot(0),t.intro&&a.sub(t.intro,5);let u=a.quiz({title:"早读 · 古诗文与单词"}),p=i.sleepy({rate:t.sleep||1.5}),g=0,x=0,m=0,d=0,M=0,b=0,_=()=>{let E=Math.random()<.72?Ed():Ds("eng");u.set(E,E.src||"英语")};_(),u.on((E,I)=>{g++,i.S.st.q++,E?(x++,m++,i.S.st.ok++,i.know(I.s,.4),p.v=Math.max(0,p.v-.13)):m=0}),i.rate=1680/c,a.keys([["1–4","接下一句"],["Q","掐自己一下"],["鼠标","选项 / 光标"]]),await i.loop(E=>{if(d+=E,M-=E,M<0){M=St(1.4,2.6);let A=he(["r_1","r_2","r_3"]);for(let y=0;y<4;y++)r.say(`${A}_${y%3}`,{v:St(.05,.13),pan:St(-.9,.9),rate:St(.85,1.2),far:St(1200,3200),delay:St(.8)})}let I=p.upd(E);o.hit("KeyQ")&&p.pinch(),I==="fall"&&a.sub("……江……月……",2),u.upd(E,I!=="out")&&_(),u.time(1-d/c),u.haze(Math.max(0,p.v-.55)*5),f.length||(f=[[10.6,5.9],[10.8,3.2],[1.9,3.2],[1.9,5.9]]),i.go(h,f,1,E,"patrol");let D=Math.hypot(h.x-e.x,h.z-e.z);return ti(h,e.x,Ee.y+1.5,e.z,1.2),a.alert(D<2.6?"老韩在你旁边":"","y"),I==="out"&&D<3.2&&!b&&(b=1,r.say("han_sleep"),a.sub("困了的，自己站到后面去。",2.6,"老韩"),i.ded(1,"早读打瞌睡",!1)),D>5&&(b=0),d>c}),u.close(),a.alert(),i.R.fx.lids=1,i.R.fx.blur=0,e.off.y=0,i.S.fl.book&&(i.know("chi",.6),i.S.fl.book=0),a.toast(`接上 ${x} / ${g} 句`,x/Math.max(1,g)>.6?"good":""),i.en(-3),await i.wait(1.4)}async function Qh(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o}=i,c=t.dur||66,l=Td[t.topic??Math.floor(St(5))],h=t.topic===3?"eng":t.topic===2?"sci":"math";await i.set({...t,loc:"class",min:t.min||585,name:"上课",sub:zn[h].n+" · "+l[0],amb:{fan:1,...t.season==="summer"?{cicada:1}:{}},after:async()=>{n.board.clear(),n.fansOn=t.season==="summer",i.popClass({clip:U=>U()<.72?"sitListen":"sitWrite"}),i.me.clip="sitListen"}}),i.sit(1.9),e.pitch=0;let f=i.han({z:5.9}),u=n.board.g,p=l[1].slice(0,6);t.before&&await t.before(i),a.keys([["鼠标","盯住刚写的字，记进笔记"],["Q","掐自己"],["F","站到后面听"]]),e.eye=1.27,t.intro&&a.sub(t.intro,6,"");let g=p.map((U,O)=>({t:U,u:O%2?.62:.06,v:.24+(O>>1)*.27,at:3+O*(c-14)/6,p:0,got:0})),x=U=>new H(.09,Ee.y+1.72+(.5-U.v)*1.37,4.25+(.5-U.u-.13)*4.38),m=i.sleepy({rate:t.sleep||1.6,v:.25}),d=0,M=0,b=!1,_=!1,E=0,I=0;a.dot(2);let D=new H,A=new H;u.fillStyle="#ffe08a",u.font='bold 74px "STKaiti","KaiTi",serif',u.textAlign="left",u.fillText(l[0],60,84),n.board.t.needsUpdate=!0,i.rate=2400/c;let y=null,v=St(se),w=g[0].at;if(await i.loop(U=>{d+=U;let O=m.upd(U);if(o.hit("KeyQ")&&m.pinch(),O==="fall"&&(I++,a.sub(he(["……你梦见自己在上课……","……爸爸骑着摩托车……","……好像有人叫你的名字……"]),2.4),I>1&&!b&&(r.say("han_up"),a.sub("把头抬起来，看黑板！",2.4,"老韩"),i.ded(1,"上课打瞌睡",!1))),o.hit("KeyF")&&!b){b=!0,m.rate*=.42,m.v=.1,i.en(-5),r.nz({f:400,v:.2,d:.15}),a.toast("你站到了教室最后面。还有四个人也站在那里。"),e.put(10.9,Ee.y,4.1,Math.PI/2,0),e.eye=1.6,e.fix({yaw:Math.PI/2,yr:1.5,p0:-1,p1:.6}),i.fov=48,i.me.visible=!1;for(let L=0;L<4;L++){let N=s.add({kind:L%2?"girl":"boy",x:10.95,y:Ee.y,z:5.1+L*.62-(L>1?3.9:0),ry:-Math.PI/2,clip:"standRead",outfit:i.outfit,zone:"class",expr:Wt.TIRED,seed:.1+L*.2})}}y=null;for(let L of g)if(!(d<L.at)){if(L.w||(L.w=.001),L.w<1){L.w=Math.min(1,L.w+U/1.8);let N=Math.ceil(L.t.length*L.w),W=60+L.u*1800,V=140+L.v*520;N!==L.n&&(L.n=N,u.fillStyle="#17382e",u.fillRect(W-6,V-62,860,92),u.fillStyle="#eef5ee",u.font='66px "STKaiti","KaiTi",serif',u.fillText(L.t.slice(0,N),W,V),n.board.t.needsUpdate=!0),E-=U,E<0&&(r.chalk(),E=St(.09,.2)),s.play(f,"board",.3),f.x=.62,f.z=jt(f.z,x(L).z-.3,5,U),f.ry=kn(f.ry,-Math.PI/2,8,U),Ki(f)}!L.got&&!L.lost&&(y=L,d>L.at+10&&(L.lost=1))}if((!y||y.w>=1)&&(g.some(L=>L.w>0&&L.w<1)||(s.play(f,"teach",.4),f.ry=kn(f.ry,Math.PI/2,6,U),f.x=jt(f.x,.95,3,U))),y){A.copy(x(y)).sub(i.cam.position).normalize(),e.fwd(D);let L=D.angleTo(A),N=L<.085&&O!=="out"&&m.v<.93;if(y.p=zt(y.p+(N?U/1.5:-U*.5)),a.ring(y.p),N&&Math.random()<U*5&&r.pen(),y.p>=1){y.got=1,M++,r.ok(),i.know(h,.55),m.v=Math.max(0,m.v-.12),a.ring(0);let W=60+y.u*1800,V=140+y.v*520;u.strokeStyle="#ffe08a",u.lineWidth=4,u.beginPath(),u.moveTo(W,V+16),u.lineTo(W+y.t.length*34,V+18),u.stroke(),n.board.t.needsUpdate=!0}}else a.ring(0);v+=U*.7;let T=ve(.35,1,m.v);return e.pitch-=U*T*.3,e.yaw+=Math.sin(v)*U*T*.14,a.tasks([{t:"记笔记",n:`${M} / ${g.length}`,d:M===g.length},{t:"别睡着",f:I>1}],"这节课"),d>c||!_&&d>c*.62&&(_=1)}),d<c){let U=e.yaw;r.say("han_call"),await a.say("老韩",`${i.S.name}，这道题，你来回答。`);let O=Ds(h),L=await a.say("老韩",O.stem,{opts:O.opts})===O.ans;i.S.st.q++,L?(i.S.st.ok++,i.know(h,1),i.sp(4),r.say("han_good"),i.S.rel.han++,await a.say("老韩","不错。坐下。")):(i.sp(-5),r.say("han_bad"),a.sub("",0),await a.say("老韩",`答案是${O.opts[O.ans]}。这道题，我讲过三遍。`)),m.v=0,a.dot(2),await i.loop(N=>(d+=N*1.6,m.upd(N),d>c))}i.R.fx.lids=1,i.R.fx.blur=0,e.off.y=0,a.dot(1),r.bell(1.6,.12),i.en(b?-4:-5),a.toast(`笔记 ${M} / ${g.length}`,M>3?"good":""),t.end&&await t.end(i),await i.wait(1.2)}var jx=[[10.75,.75],[10.62,-1.25],[12.9,-1.3],[12.95,.8],[12.95,5.5],[13.1,6.3],[14.7,6.3],[14.75,5.1],[14.75,1],[14.75,-1.2],[15,-5]],Ld=[[43,-31],[48,-57],[53,-60],[57,-60]];async function rc(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o}=i,c=t.time||170,l=[],h=Array.from({length:6},()=>[]),f=ce(t.ch*31+7),u;await i.set({...t,loc:"dash",min:724.4,name:"午饭",sub:"12:45 前回宿舍",amb:{fan:.7,crowd:.15,...t.season==="summer"?{cicada:1}:{wind:.7}},after:async()=>{n.fansOn=t.season==="summer",i.popClass({clip:"sitWrite"}),n.setDoor("back",1),n.setDoor("front",1);for(let k of i.mates){let st=[6.28,6.28,6.28,4.38,4.38,2.48,2.48,2.48][k.c];k.path=[[k.x+.05,st+St(-.1,.1)],[10.55+St(-.1,.25),st],...jx.map(ft=>[ft[0]+St(-.3,.3),ft[1]]),...Ld.map(ft=>[ft[0]+St(-2,2),ft[1]+St(-1.6,1.6)])],k.sp=St(4.7,6.1)-(k===i.desk?.4:0),k.dl=St(.1,1.2)+(7-k.r)*.4,l.push(k)}let G=[60,110,150,170][i.opt.q];for(let k=0;k<G;k++){let st=-34+f()*66,ft=s.add({kind:f()<.46?"girl":"boy",x:st,y:0,z:-2-f()*1.5,ry:Math.PI,clip:"run",outfit:i.outfit,zone:"out",parts:f()<.42?1:0});ft.visible=!1,ft.path=[[st+2,-6-f()*5],...Ld.map(lt=>[lt[0]+St(-3,3),lt[1]+St(-2,2)])],ft.sp=4.3+f()*1.7,ft.dl=2.5+f()*17,l.push(ft)}for(let k=0;k<6;k++)s.add({kind:"woman",outfit:qe.COOK,parts:gn.HAT,x:88.75,y:.05,z:n.serve[k].z+.2,ry:-Math.PI/2,clip:"serve",zone:"cant",rate:St(.8,1.2),expr:k%2?Wt.SMILE:Wt.OPEN});u=s.add({kind:"man",outfit:qe.SUIT,x:26,y:0,z:-14,ry:0,clip:"patrol",zone:"out",seed:.5,parts:gn.GLASSES,expr:Wt.STERN}),u.path=[]}});let p=0,g=[0,0,0,0,0,0],x="run",m=-1,d=0,M=0,b=0,_=0,E=0,I=0,D=0,A=0,y=null,v=null,w=0,U=[0,0,0,0,0,0],O=n.eat.map((G,k)=>k),T=new Set;i.sit(1.2),e.pitch=-.3,a.dot(1),i.rate=0,a.sub(t.intro||"还有半分钟下课。没有人在听了，所有人的脚都朝着门口。",5),a.tasks([{t:"等铃响"}],"12:04");let L=0,N=0;await i.loop(G=>(L+=G,N-=G,N<0&&(r.heart(),N=1-L*.08),i.min=724.4+L*.1,L>5.6)),r.bell(3,.2),i.min=725,i.rate=2400/c,a.sub("下课——",1.6,"老韩"),a.prompt("E","起身！"),await i.loop(G=>(V(G),o.hit("KeyE","Space","KeyW","Mouse0"))),a.prompt(),r.nz({f:260,v:.4,d:.25}),i.me.visible=!1;let W=ci(5,1);await i.tween(.32,G=>{e.x=$t(W.x-.1,W.x+.05,G),e.z=$t(W.z,6.28,G),e.eye=$t(1.19,1.62,G),e.yaw=$t(Math.PI/2,-Math.PI/2,G),e.pitch=$t(-.3,0,G)}),e.walk();function V(G){for(let k of l){if(k.dl>0){k.dl-=G,k.dl<=0&&(k.visible=!0,k.zone==="class"&&s.play(k,"run",.15));continue}if(k.st!=="eat"){if(k.path&&k.path.length){let st=Math.hypot(k.x-u.x,k.z-u.z),ft=st<7.5&&k.y<1,lt=k.st==="in"?2.6:ft?1.7:k.sp,Mt=k.x,ie=k.z;i.go(k,k.path,lt,G,lt>2.4?"run":"walk"),k.y=jt(k.y,n.groundY(k.x,k.z,k.y>3.2?3.6:k.y),16,G);let B=k.x-e.x,Bt=k.z-e.z,gt=Math.hypot(B,Bt);if(gt<.46&&Math.abs(k.y-e.y)<1){let Et=(.46-gt)/(gt||1);k.x+=B*Et,k.z+=Bt*Et,e.run&&D<=0&&(D=.5,e.vx*=.3,e.vz*=.3,e.sh=.4,r.nz({f:200,v:.2,d:.09}))}if(!k.path.length&&!k.st){k.st="in",p++;let Et=h.map((xt,re)=>[xt.length+(U[re]||0)+St(1.6),re]).sort((xt,re)=>xt[0]-re[0])[0][1];if(h[Et].length+U[Et]<13)U[Et]++,k.tk=Et,k.w=[[79.6+St(-1.2,.8),-60+St(-1.1,1.1)],[80.6+St(-.6,.6),n.serve[Et].z]];else{let xt=O.splice(Math.floor(St(O.length)),1)[0];if(xt===void 0)k.visible=!1,k.st="eat";else{T.add(xt),k.ei=xt;let re=n.eat[xt];k.st="go",k.path2=[[re.x+St(-1,1),-60+St(-1,1)],[re.x,re.z]]}}}continue}if(k.st==="in"&&k.tk!==void 0){i.go(k,k.w,3.1,G,"walk")&&(U[k.tk]--,h[k.tk].push(k),k.qk=k.tk,k.tk=void 0);continue}if(k.st==="in"&&k.qk!==void 0){let st=h[k.qk].indexOf(k),ft=86.7-st*.62,lt=n.serve[k.qk].z;if(Math.hypot(ft-k.x,lt-k.z)>.12)i.go(k,[[ft,lt]],2,G,"walk");else if(s.play(k,"idle",.2),k.ry=kn(k.ry,Math.PI/2,8,G),st===0&&(k.sv=(k.sv||0)+G,k.sv>1.25)){h[k.qk].shift();let ie=O.splice(Math.floor(St(O.length)),1)[0];if(ie===void 0)k.visible=!1,k.st="eat";else{T.add(ie),k.ei=ie;let B=n.eat[ie];k.qk=void 0,k.st="go",k.path2=[[82,k.z],[82,B.z],[B.x,B.z]],s.play(k,"tray",.2)}}}if(k.st==="go"&&i.go(k,k.path2,2.2,G,"tray")){k.st="eat";let st=n.eat[k.ei];k.ry=st.ry,s.play(k,"sitEat",.3),k.rate=St(1.2,1.9)}}}u.path.length||(w=(w+1)%5,u.path=[[[40,-16],[46,-38],[34,-26],[2,-20],[22,-12]][w].slice()]),u.stop>0?(u.stop-=G,s.play(u,"point",.2)):i.go(u,u.path,1.25,G,"patrol"),D-=G}let Y=[];for(let G=0;G<5;G++)G!==2&&Y.push(s.add({kind:G%2?"girl":"boy",x:n.phones[G].x,z:n.phones[G].z,y:0,ry:Math.PI,clip:"phone",outfit:i.outfit,zone:"out",seed:.15+G*.19}));let S=[...n.serve.map((G,k)=>({x:G.x+.6,y:1.1,z:G.z,r:1.7,label:"打饭 · "+G.dish,ok:()=>x==="queue"&&m===k&&h[k][0]==="me",fn:()=>{h[k].shift(),x="tray",r.eat(),r.nz({f:3e3,v:.1,d:.1,q:5}),i.dish=k,a.sub(k?he(["快点快点，下一个！","卡刷一下。"]):"今天肉多，给你多打一勺。",2.4,"食堂阿姨")}})),{x:66,y:.3,z:-43.9,r:2.2,label:"摸摸它",time:2.2,ok:()=>!i.S.ul.includes("cat"),tick:()=>{Math.random()<.02&&r.meow()},fn:()=>{r.meow(),i.useless("cat")}},{x:n.phones[2].x,y:1.5,z:n.phones[2].z-.4,r:1.6,label:"给家里打电话",ok:()=>!i.S.fl["call"+t.ch],fn:async()=>{i.S.fl["call"+t.ch]=1,R="phone",await ey(i,t),R=""}}],R="",F=()=>{let G=Math.max(0,765-i.min);a.tasks([{t:"冲进食堂",d:x!=="run",n:A?`第 ${A} 个`:p?`已到 ${p} 人`:""},{t:"打饭",d:["tray","eat","free"].includes(x),n:x==="queue"?`前面 ${h[m].indexOf("me")} 人`:""},{t:"吃完",d:x==="free"},{t:"回宿舍午休",n:`剩 ${Math.floor(G)} 分`},...t.goal&&!i.S.fl["call"+t.ch]?[{t:"给家里打个电话",n:"宿舍路上"}]:[]],"12:45 前")},X=0;a.keys([["WASD","走"],["Shift","跑"],["别在主任面前跑",""]]),await i.loop(G=>{if(V(G),X-=G,X<0&&(X=.25,F()),R==="phone")return!1;let k=e.x>52.2&&e.z<-45&&e.z>-75;if(i.locI!==k&&(i.locI=k,n.lampMode(k?"cant":null),r.ambient(k?{crowd:1,hum:.4}:{crowd:.2,wind:.7}),n.sky.setFall(k?null:t.fall||null),k&&x==="run"&&r.say("pa_eat",{pa:1,v:.6})),e.y<2&&e.z<-3&&e.x<60&&n.show({class:!1}),a.marker(""),x==="run")a.marker("食堂",{x:52,z:-60},i.cam,3),k&&(x="pick",A=p+1,a.toast(A<=12?`第 ${A} 个冲进食堂！`:`第 ${A} 个到食堂`,A<=30?"good":""),A<=12&&i.sp(3),i.S.st.best=Math.min(i.S.st.best||999,A),a.keys([["走到队尾","自动排队"]]));else if(x==="pick"){a.marker("");for(let gt=0;gt<6;gt++){let Et=n.serve[gt];if(e.x>82.4-Math.max(0,h[gt].length-5)*.62&&Math.abs(e.z-Et.z)<.8&&e.x<87.4){h[gt].push("me"),m=gt,x="queue",e.mode="fix",e.lim=null;break}}let Bt=0;h.forEach((gt,Et)=>{gt.length<h[Bt].length&&(Bt=Et)}),a.marker("队最短",{x:84,z:n.serve[Bt].z},i.cam,1.6)}else if(x==="queue"){let Bt=h[m].indexOf("me"),gt=86.55-Bt*.62;e.x=jt(e.x,gt,3,G),e.z=jt(e.z,n.serve[m].z,4,G),o.hit("KeyS","KeyA","KeyD")&&(h[m].splice(Bt,1),m=-1,x="pick",e.walk(),e.x-=1.2,e.z+=1.3)}else if(x==="tray"){e.mode!=="walk"&&(e.walk(),a.keys([["WASD","找个空位"],["E","坐下"]]));let Bt=null,gt=1.5;return n.eat.forEach((Et,xt)=>{if(T.has(xt))return;let re=Math.hypot(Et.x-e.x,Et.z-e.z);re<gt&&(gt=re,Bt=xt)}),Bt!==null?(a.prompt("E","坐下吃"),o.hit("KeyE","Mouse0")&&(T.add(Bt),v=n.eat[Bt],x="eat",y=ty(i,v).then(()=>{x="free",y=null,a.keys([["WASD","走"],["Shift","跑"],["","剩下的时间是你自己的"]])})),!1):(a.prompt(),!1)}x!=="eat"&&i.near(S,G),x==="free"&&a.marker("宿舍",{x:-52,z:-60},i.cam,3);let st=e.x-u.x,ft=e.z-u.z,lt=Math.hypot(st,ft),Mt=(st*Math.sin(u.ry)+ft*Math.cos(u.ry))/(lt||1);ti(u,e.x,1.5,e.z,lt<14&&Mt>.2?1.1:0);let ie=lt<14&&Mt>.45&&e.y<1&&!k,B=ie&&e.spd>3.6;return M=zt(M+(B?G/.75:-G*.7)),a.alert(B?"主任看着你——走！":lt<16&&!k&&e.y<1?"主任在附近":"",B?"":"y"),M>=1&&!(u.stop>0)&&(M=0,u.stop=3,r.say("dean_run"),a.sub("不许跑！哪个班的？",3,"主任"),i.ded(1,"校园内奔跑",!1),e.slow=.25,setTimeout(()=>e.slow=1,2600/i.speed)),e.spd<.15&&e.y<1?(Math.hypot(e.x,e.z+34)<5.2?(_+=G)>10&&i.useless("flag"):_=0,Math.abs(e.z+34.6)<1.7&&(Math.abs(e.x-20)<3.6||Math.abs(e.x-36)<3.6)&&Math.cos(e.yaw)>.7?(E+=G)>5&&i.useless("mirror"):E=0,t.season==="spring"&&n.trees.some(gt=>gt.k===1&&Math.hypot(gt.x-e.x,gt.z-e.z)<3.4)?(I+=G)>3.5&&i.useless("petal"):I=0):_=E=I=0,x!=="eat"&&e.x<-50.2&&Math.abs(e.z+60)<3?!0:(i.min>765&&!b&&(b=1,r.bell(1.2,.12)),i.min>762&&x!=="run"&&a.alert("快回宿舍",""),i.min>769)}),e.slow=1,a.marker(""),a.alert(),i.locI=void 0,y&&(e.mode="none");let K=["free"].includes(x);i.min>765.2&&i.ded(1,"午休迟到"),K?i.en(i.dish===0?12:9):(i.en(-8),a.toast("没吃上饭　精力 −8","bad")),t.end&&await t.end(i);let Q=Math.max(0,765-i.min);K&&Q>4&&(a.toast(`提前 ${Math.floor(Q)} 分钟，多睡一会儿`,"good"),i.en(Q*.4)),await i.wait(1.4)}async function ty(i,t){let{P:e,UI:n,A:s,input:r}=i;e.fix(null);let a=e.x,o=e.z,c=t.ry?0:Math.PI;await i.tween(.4,u=>{e.x=$t(a,t.x,u),e.z=$t(o,t.z,u),e.eye=$t(1.62,1.18,u)}),e.yaw=c,e.pitch=-.75,e.lim={yaw:c,yr:1.6,p0:-1.1,p1:.5};let l=0,h="",f=0;n.prompt("A","和 D 交替按 —— 吃",.01),await i.loop(u=>{for(let p of["KeyA","KeyD"])r.hit(p)&&p!==h&&(l+=.043,h=p,f++,s.eat(),f%5===0&&s.chop(),e.pitch=-.72-f%2*.05);return n.prompt(h==="KeyA"?"D":"A","交替按 —— 吃",Math.max(.01,l)),l>=1}),n.prompt(),e.walk(),e.z+=t.ry?.55:-.55}async function ey(i,t){let{A:e,UI:n,S:s,P:r}=i,a=i.rate;r.mode="fix",r.lim=null,n.marker(""),n.alert(),i.rate=30,e.click(),await i.wait(.6);for(let l=0;l<2;l++)e.tone({f:425,v:.07,d:.9}),await i.wait(1.5);e.say("mom1",{far:3e3}),await n.say("妈妈","喂？吃饭了没有？");let o=t.ch<=2,c=await n.say("妈妈",o?"学校怎么样？跟得上不？":"最近考试了没有？……没考也行，没考也行。",{opts:["“都挺好的。”","“有点累。”","“……”（没说出话来）"]});s.st.call++,s.rel.mom++,c===0?(e.say("mom2",{far:3e3}),await n.say("妈妈",`家里都好，你别惦记。
屋檐底下来了一窝燕子，新的，去年那窝没回来。隔壁你婶子家装空调了，吵得很。`),await n.say("","她讲了很久燕子。你一直“嗯”。")):c===1?(e.say("mom3",{far:3e3}),await n.say("妈妈",`累了就跟妈说。
考多考少的，回来都有你的饭。`),await n.say("","后面排队的人咳嗽了一声。你转过去，面朝着那块橙色的塑料板。"),i.sp(5)):(await n.say("妈妈",`……喂？信号不好？
没事，你别说话，妈就听听你那边的动静。`),await n.say("",`听筒里有电视的声音，有碗筷的声音，有狗叫。
两分四十秒。`),i.sp(3)),i.useless("mom"),i.rate=a,r.walk(),n.dot(1)}async function Us(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o,S:c}=i,l=t.dur||92;await i.set({...t,loc:"class",min:t.min||1130,name:"晚自习",sub:"无声 · 抬头即违纪",amb:{murmur:1,murmur2:1,hum:.3,...t.season==="summer"?{cricket:.7,fan:.6}:{}},after:async()=>{n.board.clear();let R=n.board.g;R.fillStyle="#eef5ee",R.font='bold 110px "STKaiti","KaiTi",serif',R.fillText(t.board||"无声自习",760,250),R.font='54px "STKaiti","KaiTi",serif',R.fillStyle="#ffb0a8",R.fillText(t.board2||"抬头率 = 走神率",800,400),n.board.t.needsUpdate=!0,n.fansOn=t.season==="summer",i.popClass({clip:F=>F()<.93?"sitWrite":"sitNod"})}}),i.sit(1.9);let h=i.han({x:4,y:Ee.y,z:-1.2,clip:"patrol"});h.visible=!1,t.before&&await t.before(i);let f=t.sub2??await a.say("","今晚先写哪一科？",{opts:On.map(R=>[`${zn[R].n}`,`掌握 ${Math.round(c.k[R])}`])}),u=On[f];Aa(n,`${zn[u].n} · 晚自习限时训练 (${10+t.ch*14})`),r.say("han_paper",{v:.7});let p=t.goal||9,g=a.quiz({title:`${zn[u].n} · 限时训练`}),x=i.sleepy({rate:t.sleep||1.15}),m=0,d=0,M=0,b="away",_=St(9,13),E=!1,I=0,D=0,A=null,y=11,v=0,w=null,U=0,O=0,T=0,L=.4,N=0,W=0,V=(Ad[t.ch]||[]).slice(),Y=()=>g.set(Ds(u),`${m} / ${p}`);Y(),g.on((R,F)=>{m++,c.st.q++,W=.5,R?(d++,c.st.ok++,i.know(F.s,.5)):i.know(F.s,.12),m%2===0&&Aa(n,`${zn[u].n} · 晚自习限时训练 (${10+t.ch*14})`,m)}),i.rate=(t.span||160)*60/l,e.lim={yaw:Math.PI/2,yr:2.35,p0:-1.2,p1:.75},a.keys([["1–4","作答"],["空格","按住抬头（可四处看）"],["Z","按住打盹"],["Q","掐自己"]]),a.dot(0),t.intro&&a.sub(t.intro,5);let S={G:i,W:n,qz:g,han:h,sub:u,get t(){return M},set hold(R){T=R}};await i.loop(R=>{M+=R;let F=o.held("Space","Mouse2")||T>0;if(D=jt(D,F?1:0,10,R),i.freeLook=F,L=F?L-R:.4,F&&L>0&&(e.pitch=jt(e.pitch,.02,12,R)),F||(e.yaw=kn(e.yaw,Math.PI/2,9,R),e.pitch=jt(e.pitch,-.92,9,R)),g.y(F||U>0?"82%":"0%"),o.held("KeyZ")&&!F?(U+=R,i.en(R*3),i.R.fx.lids=jt(i.R.fx.lids,.06,6,R),i.R.fx.blur=.8,x.v=Math.max(0,x.v-R*.16),s.play(i.me,"sitDoze",.4)):(U>0&&s.play(i.me,"sitWrite",.3),U=0,x.upd(R)==="out"&&(U=.001)),e.off.x=-.17*(1-D),e.off.y-=.02*(1-D),o.hit("KeyQ")&&x.pinch(),g.upd(R,!F&&U===0)&&Y(),g.time(1-M/l),g.haze(Math.max(0,x.v-.6)*5),W-=R,i.me.rate=W>0?2.2:1,Math.random()<R*5&&r.pen(),_-=R,b==="away"&&_<0)b="come",_=3,h.visible=!0,h.x=2.2,h.z=-1.15,h.y=Ee.y,h.path=[[10.6,-.95]],E=!1;else if(b==="come"){if(i.go(h,h.path,2.9,R,"patrol"),_<1.5&&!h.q){h.q=1,r.ambient({hum:.3,cricket:t.season==="summer"?.4:0});for(let K of i.mates)K.clip!=="sitWrite"&&K.clip!=="sitDoze"&&s.play(K,"sitWrite",.25);t.ch<=2&&a.sub("（教室忽然安静了）",1.8)}N-=R,N<0&&(r.step(!1,.4,.8-_*.15),N=.52),_<0&&(b="watch",_=St(3.4,5.6),I=0,s.play(h,"peek",.3))}else if(b==="watch"){h.ry=kn(h.ry,0,8,R),h.x=10.62,h.z=jt(h.z,-.42,4,R),ti(h,e.x,Ee.y+1.2,e.z,1.3);let K=D>.5||U>.3||w;if(I+=K?R:-R*.5,I>.55&&!E&&!T){E=!0,r.say(U>0?"han_sleep":"han_watch",{pan:.5}),a.sub(U>0?"困了的，自己站到后面去。":"第六排那个同学，你干什么呢？",2.8,"老韩"),i.ded(1,U>0?"自习睡觉":w?"自习传纸条":"自习抬头",!1),x.v=0,_=Math.max(_,1.5);for(let Q of i.mates)Math.random()<.12&&(Q.tyaw=St(-.8,.8),setTimeout(()=>Ki(Q),1500))}_<0&&(b="leave",_=2.4,h.path=[[2,-1.2]])}else if(b==="leave"&&(i.go(h,h.path,2.4,R,"patrol"),_<0&&(b="away",_=St(t.easy?11:7,t.easy?16:13),h.visible=!1,h.q=0,r.ambient({murmur:1,murmur2:1,hum:.3,cricket:t.season==="summer"?.7:0,fan:n.fansOn?.6:0}),Math.random()<.5))){let K=he(i.mates);s.play(K,he(["sitLookSide","sitNod","sitListen"]),.5)}if(a.alert(b==="watch"&&D>.5&&Math.cos(e.yaw+Math.PI/2)>.4?"后窗有一张脸":"",""),y-=R,!A&&!w&&y<0&&V.length&&!T){A=V.shift(),y=7;let K=A[0]==="desk"?i.desk:i.roomie;K.tyaw=A[0]==="desk"?-.9:2.2,r.page()}return A&&(a.prompt("F",A[0]==="desk"?`${i.mate}推过来一张纸条`:`${i.room}从前面传来一张纸条`),o.hit("KeyF")?(w=a.slip(A[1]),w.t=6.5,c.rel[A[0]]++,A=null,a.prompt(),y=16,Ki(i.desk),i.roomie&&Ki(i.roomie),i.sp(5)):y<0&&(A=null,a.prompt(),y=14,Ki(i.desk))),w&&(w.t-=R,(w.t<0||o.hit("KeyF"))&&(w.remove(),w=null)),D>.7&&Math.cos(e.yaw-Math.PI)>.45?(O+=R,i.sp(R*.8),O>2.6&&i.min>1078&&i.min<1112&&n.sky.weather==="clear"&&i.useless("dusk"),O>2.6&&n.sky.pU.mode.value===0&&n.sky.fall.geometry.instanceCount&&i.useless("snow"),O>2&&t.dark?.on&&i.useless("star")):O=0,Math.floor(i.min/6)!==S.tm&&(S.tm=Math.floor(i.min/6),i.min<1160&&(n.sky.min=i.min,n.sky.apply(),n.apply(),i.min>1100&&n.lampMode("class"))),t.tick&&t.tick(S,R),a.tasks([{t:"完成作业",n:`${m} / ${p}`,d:m>=p},{t:"别被看见"}],"今晚"),M>l&&!(T>0)}),i.freeLook=!1,e.off.set(0,0,0),g.close(),w?.remove(),a.prompt(),a.alert(),i.R.fx.lids=1,i.R.fx.blur=0,e.off.y=0,r.bell(2,.14),m<p?i.ded(1,`作业没写完（${m}/${p}）`):a.toast(`写完了　对 ${d} / ${m}`,"good"),i.en(-7),t.end&&await t.end(i),await i.wait(1.3)}async function Er(i,t){let{P:e,W:n,C:s,A:r,UI:a,input:o,S:c}=i,l=jn(Yi),h=.42,f=t.dur||95;await i.set({...t,loc:"dorm",min:1330,name:"熄灯",sub:"禁止交谈 · 禁止手电",lamps:{dorm:0,dcorr:.5},lampMode:"dorm",amb:{breath:1,...t.season==="summer"?{cricket:1}:{wind:1}},after:async()=>{n.sky.lamp.I=0;for(let d=0;d<4;d++)for(let M of[0,1]){if(d===Yi&&!M)continue;let b=jn(d);s.add({kind:c.g,x:b.x,y:(M?1.48:.42)+.13,z:b.z-.95,ry:Math.PI,clip:(d+M)%2?"lie":"lieSide",zone:"dorm",outfit:i.outfit,expr:Wt.CLOSED,parts:0,seed:.1+d*.2+M*.07})}n.quilts.forEach(d=>{d.userData.k0=d.userData.k,d.userData.set(0),d.visible=d!==n.myQuilt})}}),e.put(l.x,0,l.z+.7,0,.25),e.eye=h+.42,e.fix({yaw:0,yr:1.2,p0:-1.2,p1:1.1}),a.dot(0),r.say("pa_lights",{pa:1,v:.5,far:1500}),i.rate=0;let u=s.add({kind:"woman",outfit:qe.FLORAL,x:-53,y:0,z:-59.9,ry:-Math.PI/2,clip:"patrol",zone:"dorm",expr:Wt.STERN,parts:0});u.visible=!1;let p=(pe.x0+pe.x1)/2,g=n.tentBook;n.tent.visible=!1,t.before&&await t.before(i);let x=()=>{n.tent.visible=!1,n.spot.intensity=0,n.pt.intensity=0,n.quilts.forEach(d=>{d.visible=!0,d.userData.set(d===n.myQuilt?0:1)})};if(!t.noStudy){let d=[...On].sort((N,W)=>c.k[N]-c.k[W])[0],M=!1,b=0,_="away",E=St(9,14),I=0,D=0,A=0,y=0,v=0,w=!1,U=a.quiz({title:`被窝里 · ${zn[d].n}`,top:!1}),O=()=>U.set(Ds(d),"最弱的一科");O(),U.y("110%"),U.on((N,W)=>{I++,c.st.q++,N&&(D++,c.st.ok++,i.know(W.s,.62))});let T=i.sleepy({rate:1.3,v:.2});a.keys([["空格","开 / 关手电"],["1–4","作答"],["Z","睡了"]]),a.sub(t.intro||"走廊尽头有脚步声。听着点儿。",5),i.rate=100,n.spot.castShadow=!1;let L=N=>{M=N,r.click(),n.tent.visible=N,U.y(N?"0%":"110%"),N?(e.yaw=0,e.pitch=-.42,e.lim.p1=-.1,e.lim.yr=.5):(e.lim.p1=1.1,e.lim.yr=1.2)};await i.loop(N=>{b+=N,A-=N,o.hit("Space")&&A<=0&&L(!M),M&&(c.st.light+=N*1.67);let W=M?1:0;if(n.pt.position.set(l.x+.05,h+.62,l.z+.5),n.pt.color.set("#ffd49a"),n.pt.distance=1.6,n.pt.intensity=jt(n.pt.intensity,W*.55,14,N),n.spot2.position.set(l.x+.1,h+.6,l.z+.75),n.spot2.target.position.set(l.x,h+.1,l.z+.1),n.spot2.color.set("#ffe6b8"),n.spot2.distance=2,n.spot2.angle=.5,n.spot2.intensity=jt(n.spot2.intensity,W*1.6,14,N),(M?T.upd(N):(i.R.fx.lids=jt(i.R.fx.lids,1,6,N),i.R.fx.blur=0,""))==="fall"&&M&&(L(!1),a.sub("书砸在脸上，醒了。",2),T.out=0,T.v=.5),U.upd(N,M)&&O(),U.time(1-b/f),U.haze(Math.max(0,T.v-.55)*5),E-=N,v-=N,_==="away"&&E<0&&(_="come",E=5.2,u.visible=!0,u.x=-52.5,u.path=[[p+.1,-59.9]],y=0),_==="come"){i.go(u,u.path,1.15,N,"patrol");let S=1-E/5.2;v<0&&(r.step(!1,.2,.3+S*1.6),v=.56),a.alert("脚步声 "+"●".repeat(1+Math.floor(S*4)),"y"),E<0&&(_="door",E=St(2.6,4),s.play(u,"peek",.3))}else if(_==="door"){u.ry=kn(u.ry,0,8,N),a.alert("门口有人","");let S=Math.sin(b*1.7)*.5;n.spot.position.set(p+.1,1.62,pe.z0-.25),n.spot.target.position.set(p+S*2.4,.7,pe.z0+4),n.spot.intensity=9,M&&!y&&(y=1,r.say("mat_light",{v:1}),r.sting(),a.sub("谁的手电？关了！",3,"宿管阿姨"),i.ded(1,"熄灯后使用手电",!1),L(!1),A=6),E<0&&(_="leave",E=5,n.spot.intensity=0,u.path=[[-88,-59.9]],a.alert())}else _==="leave"&&(i.go(u,u.path,1.15,N,"patrol"),v<0&&(r.step(!1,.2,.3+E*.2),v=.56),E<0&&(_="away",E=St(8,15),u.visible=!1));let Y=(1770-i.min)/60;return a.tasks([{t:"还能睡",n:`${Y.toFixed(1)} 小时`},{t:"做对",n:`${D} 题`}],"熄灯之后"),o.hit("KeyZ")&&(w=!0),w||b>f}),L(!1),U.close(),a.alert(),t.after2&&await t.after2(i)}a.keys(),a.tasks(),i.rate=0;let m=(1770-i.min)/60;c.st.sleep+=m,c.en=zt(c.en*.32+m/7.3*66,5,100),await i.tween(1.6,d=>{i.R.fx.lids=1-d}),await i.fadeOut(.3),x(),i.R.fx.lids=1,await a.paper(`<h2>${Gl(i.min)}　睡着了</h2><div class="meta">睡眠 ${m.toFixed(1)} 小时　·　明早精力 ${Math.round(c.en)}</div>`,{btn:"05:30"})}async function ac(i,t){let{P:e,W:n,C:s,A:r,UI:a,S:o}=i,c=t.per||3,l=c*4,h=t.dur||l*8.5;await i.set({...t,loc:"class",min:t.min||480,name:t.title||"考试",sub:"请考生保持安静",amb:{...t.season==="summer"?{cicada:.5}:{},hum:.2},after:async()=>{n.books.visible=!1,n.board.clear();let v=n.board.g;v.fillStyle="#eef5ee",v.font='bold 96px "STKaiti","KaiTi",serif',v.fillText("诚信考试　沉着应对",560,230),v.font='58px "STKaiti","KaiTi",serif',v.fillText(t.title||"",760,380),n.board.t.needsUpdate=!0,i.popClass({}),n.fansOn=t.season==="summer"}}),i.sit(1.2),e.pitch=-.4;let f=i.han({x:1.5,y:Ee.y,z:4.4,clip:"handsback"});t.before&&await t.before(i),r.bell(1.8,.16),r.say("pa_exam",{pa:1,delay:2}),a.sub("考试开始，请考生开始答题。",3.6,"广播"),await i.wait(3.4);let u=a.quiz({title:t.title||"考试"}),p={},g={},x=0,m=0,d=0,M=0,b=On.flatMap(v=>Array(c).fill(v)),_=()=>{if(x>=l)return;let v=b[x],w=Ds(v),U=o.k[v],O=Ai([0,1,2,3].filter(T=>T!==w.ans));w.dim=[],Math.random()<U/100&&w.dim.push(O[0]),Math.random()<(U-55)/70&&w.dim.push(O[1]),u.title(`${t.title||"考试"}　<b style="color:${zn[v].c}">${zn[v].n}</b>`),u.set(w,`${x+1} / ${l}`),M=Math.random()<ve(.5,.1,o.sp/100)*.7?3.2:0,M&&a.sub("脑子里空了一下。",2)};_(),u.on((v,w)=>{g[w.s]=(g[w.s]||0)+1,p[w.s]=(p[w.s]||0)+(v?1:0),o.st.q++,v&&o.st.ok++,v&&n.S,x++}),a.keys([["1–4","作答"],["","划掉的选项是你复习到的"]]),a.dot(0),i.rate=60*(t.span||150)/h;let E=[[10.7,4.38],[10.7,2.48],[1.8,2.48],[1.8,4.4]],I=0;await i.loop(v=>{m+=v,M-=v,e.yaw=kn(e.yaw,Math.PI/2,6,v),e.pitch=jt(e.pitch,-.92,5,v),e.off.x=jt(e.off.x,-.17,5,v),E.length||(E=[[10.7,4.38],[10.7,2.48],[1.8,2.48],[1.8,4.4]]),i.go(f,E,.9,v,"patrol");let w=1-m/h;return d-=v,w<.3&&d<0&&(r.heart(),d=.55+w*1.5),w<.14&&!I&&(I=1,r.say("pa_exam15",{pa:1}),a.sub("离考试结束还有十五分钟。",3,"广播")),Math.random()<v*6&&r.pen(),u.haze(M>0?5*Math.min(1,M):0),i.R.fx.blur=jt(i.R.fx.blur,M>0?.4:0,5,v),u.upd(v,!0)&&_(),u.time(w),x>=l&&u.lock<=0||m>h}),u.close(),i.R.fx.blur=0,r.bell(1.6,.14),r.say("pa_end",{pa:1,delay:1.4}),a.sub("考试结束，请考生立即停止答题。",3.4,"广播");let D=0;for(let v of On)p[v]=(p[v]||0)/c,D+=p[v]*c;o.perf=p;let A={},y=0;for(let v of On){let w=zn[v].full,U=.35+.625*Math.pow(o.k[v]/100,.9);A[v]=Math.round(zt(U*(.78+.22*p[v])*(.97+.03*o.en/100)*St(.988,1.012),0,.985)*w),y+=A[v]}A.total=y,A.rank=i.rank(y),A.name=t.title,A.acc=D/l,t.final||o.ranks.push(A),o.last=A,await i.wait(3),i.en(-6),n.books.visible=!0,t.end&&await t.end(i)}async function jh(i,t){let{P:e,W:n,C:s,A:r,UI:a,S:o,input:c}=i,l=o.last,h=o.ranks.length>1?o.ranks[o.ranks.length-2].rank:0,f="王李张刘陈杨赵黄周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧程曹袁邓许傅沈曾彭吕",u=["伟","静怡","浩然","子涵","宇轩","梓萱","博文","思雨","佳琪","磊","婷","志强","雨桐","晨曦","明远","欣怡","天翔","梦琪","俊杰","雪"],p=Math.max(1,l.rank-40-Math.floor(St(50))),g=[],x=l.total+(l.rank-p)*.22;for(let L=0;L<126;L++){let N=p+L;N===l.rank?g.push({rank:N,name:o.name,score:l.total,k:1}):(x=l.total+Math.round((l.rank-N)*.22),g.push({rank:N,name:p===1&&L===0?"林知远":he([...f])+he(u),score:x}))}await i.set({...t,loc:"dash",min:t.min||1012,name:"放榜",sub:l.name,amb:{crowd:.7,wind:.6},after:async()=>{n.show({class:!1,cant:!1}),Ra(n,g,`${l.name} 年级成绩公示（总分 750）`);let L=ce(8);for(let N=0;N<44;N++){let W=28+(L()-.5)*11,V=-33.6+L()*5.5;if(Math.abs(W-28)<1.3)continue;let Y=s.add({kind:L()<.46?"girl":"boy",x:W,y:0,z:V,ry:Math.PI+(L()-.5)*.7,clip:he(["idle","stand","bow"],L),outfit:i.outfit,zone:"out",parts:L()<.45?1:0,expr:he([0,0,2,5,6],L)})}}}),e.put(27.6,0,-26.5,0,0),e.walk(),a.sub(t.intro||"红纸贴出来不到五分钟，前面已经站满了人。",4.5),a.keys([["WASD","走近"],["右键","按住凑近看"]]),a.tasks([{t:"找到自己的名字"}],l.name);let m=g.findIndex(L=>L.k),d=m/18|0,M=40+d*284+90,b=114+m%18*26-7,_=new H(28+(M-1024)/2048*7,1.65+(290-b)/580*1.9,-35.94),E=new H,I=new H,D=0,A=0;a.dot(2),i.dbg=_,await i.loop(L=>{A+=L,i.fov=c.held("Mouse2")?22:62,e.slow=.7,I.copy(_).sub(i.cam.position);let N=I.length();I.normalize(),e.fwd(E);let W=E.angleTo(I);return D=zt(D+(W<.03&&N<4.6?L/1.1:-L)),a.ring(D),A>24&&a.marker("你在这儿",{x:_.x,y:_.y,z:_.z},i.cam,.12),D>=1}),a.marker(""),a.dot(0),g[m].me=1,Ra(n,g,`${l.name} 年级成绩公示（总分 750）`);let y=h&&l.rank<h,v=!h||Math.abs(l.rank-h)>60;y||!h?r.coin():r.sting(),e.mode="fix";let w=e.yaw,U=e.pitch,O=Math.atan2(-(_.x-e.x),-(_.z-e.z)),T=Math.atan2(_.y-1.62,Math.hypot(_.x-e.x,_.z-e.z));i.fov=24,await i.tween(1.2,L=>{e.yaw=$t(w,O,L),e.pitch=$t(U,T,L)}),await i.wait(.8),await a.paper(`<h2>${l.name}</h2><table><tr><th>语文</th><th>数学</th><th>英语</th><th>理综</th><th>总分</th><th>年级</th></tr><tr><td>${l.chi}</td><td>${l.math}</td><td>${l.eng}</td><td>${l.sci}</td><td><b>${l.total}</b></td><td><b>${l.rank}</b> / 1632</td></tr></table><p class="redp">${h?y?`进步 ${h-l.rank} 名。`:l.rank===h?"名次没变。":`退步 ${l.rank-h} 名。`:"这是你在这里的第一个号码。"}</p>`,{score:l.total,btn:"离开"}),i.sp(y?zt((h-l.rank)/14,2,16):h?-zt((l.rank-h)/12,2,18):l.rank<500?6:-6),i.fov=66,e.slow=1,t.end&&await t.end(i)}async function Dd(i,t){let{P:e,W:n,C:s,A:r,UI:a,S:o}=i,c=[];await i.set({...t,loc:"field",min:600,name:"百日誓师",sub:"全体高三",amb:{wind:1,crowd:.3},after:async()=>{n.setStage("决战百日 · 不负韶华 · 高考百日誓师大会");let d=ce(4);for(let M=0;M<30;M++)for(let b=0;b<44;b++){let _=(b-21.5)*1.02+(b>=22?.8:-.8),E=129-M*1.05;if(M===4&&b===23){e.put(_,0,E,Math.PI,.05);continue}let I=s.add({kind:d()<.46?"girl":"boy",x:_+(d()-.5)*.08,z:E+(d()-.5)*.08,y:0,ry:0,clip:"stand",zone:"field",outfit:i.outfit,parts:d()<.42?1:0,seed:d()});c.push(I)}}}),e.eye=1.62,e.fix({yaw:Math.PI,yr:2.2,p0:-.8,p1:.9});let l=s.add({kind:"man",outfit:qe.SUIT,x:0,y:n.stage.y,z:n.stage.z+.1,ry:Math.PI,clip:"point",zone:"field",parts:1,seed:.5,expr:Wt.TALK}),h=s.add({kind:"man",outfit:qe.TEACHER,x:5,y:n.stage.y,z:n.stage.z+.6,ry:Math.PI,clip:"handsback",zone:"field",parts:1,seed:.31,expr:Wt.STERN});i.rate=30,a.dot(0),t.before&&await t.before(i),a.keys([["空格","喊"],["","也可以不喊"]]),r.say("dean_oath",{pa:1}),a.sub("全体起立！举起右手！跟我宣誓！",3.4,"主任"),await i.wait(1.6),c.forEach((d,M)=>setTimeout(()=>s.play(d,"oath",.4),St(500))),await i.wait(2.4);let f=[["c_o1",["百日","冲刺","决战","高考"]],["c_o2",["不负","父母","不负","青春"]],["c_o3",["乘风","破浪","金榜","题名"]],["c_b",["破釜","沉舟","百炼","成钢"]],["c_a",["奋战","三年","无悔","青春"]]],u=[],p=[];f.forEach(([d,M],b)=>{let _=2+b*5.2;p.push([_,d]),M.forEach((E,I)=>u.push({t:_+I*.62,k:"s",w:E}))});for(let d=0;d<8;d++)u.push({t:28.5+d*.42,k:"s",w:"必胜"[d%2]});p.push([28.4,"c_win"],[29.3,"c_win"],[30.2,"c_win"],[31,"c_win"]);let g=Jh(i,u,{one:1,free:1,strict:0}),x=0,m=0;o.sp=o.sp,await i.loop(d=>{g.upd(d);let M=g.R.t;if(x<p.length&&M>p[x][0]-.1){r.chant(p[x][1],30,1.5,.1),r.mass(1),m=.5;for(let b of c)s.play(b,"fist",.25);x++}m=Math.max(0,m-d*.4),e.sh=Math.max(e.sh,m*.5);for(let b of c)b.expr=M%5.2>2&&M%5.2<4.6&&M<28||M>28.4&&M<32.5?Wt.TALK:Wt.OPEN;return M>33.5}),g.close(),c.forEach(d=>s.play(d,"stand",.5)),r.ambient({wind:1}),a.keys(),await i.wait(1.2),g.R.silent?(i.useless("mute"),o.st.silent++):(i.sp(g.R.good+g.R.ok>14?8:3),i.en(-5),a.toast("嗓子哑了","good")),t.end&&await t.end(i),await i.wait(1.5)}function Ud(){let i={on:!1,done:0,t:0};return{dark:i,tick(t,e){let{G:n,W:s,qz:r}=t,{A:a,UI:o,C:c,P:l}=n;if(!i.done&&t.t>34){i.done=1,i.on=!0,i.t=0,t.hold=1,l.yaw=Math.PI/2+.9,a.switchOff(),s.setLamps({class:0,win:0,stair:0}),s.sky.lamp.I=0,a.ambient({}),n.ex=1.9;for(let h of n.mates)c.play(h,"sitLookSide",.5);o.keys([["鼠标","四处看看"]]),n.sp(6),t.han.visible=!1,s.sky.min=1210,s.sky.apply(),s.apply(),i.q=[[1.2,()=>{a.ambient({crowd:1.5,cricket:1}),a.chant("c_win",10,.5);for(let h of n.mates)c.play(h,Math.random()<.5?"cheer":"sitLookSide",.4),h.clip==="cheer"&&(h.x+=.1),h.expr=Wt.SMILE;o.sub("哇——————",3)}],[6,()=>o.sub("停电了！！停电了！！",2.6,n.room)],[10,()=>o.sub("别喊了，让老韩听见……哎，你看外面。",4,n.mate)],[15.5,()=>{o.sub("不知道哪个班先唱了起来。一层一层地，整栋楼都在唱。",5.5),a.music("hope"),a.ambient({crowd:1,reading:.7,cricket:1})}],[23,()=>o.sub("原来我们学校晚上能看见星星。",4,n.mate)],[29,()=>{a.say("han_quiet"),o.sub("安静！都给我安静！",2.4,"老韩"),a.ambient({cricket:1}),t.han.visible=!0,t.han.x=1.1,t.han.y=Ee.y+.16,t.han.z=4.2,c.play(t.han,"handsback",.1);for(let h of n.mates)h.clip==="cheer"&&(h.x-=.1),c.play(h,"sitListen",.4)}],[32,()=>o.sub("……",2,"老韩")],[34.5,()=>{o.sub("停就停会儿吧。把眼睛闭上，歇四分钟。",4.5,"老韩"),n.S.rel.han+=2}],[40,()=>{s.setLamps({class:1,win:1,stair:1}),s.sky.lamp&&(s.sky.lamp.I=1.15),n.ex=1,a.click(),n.R.fx.flash=.5,i.on=!1,t.hold=0,a.music("night"),a.ambient({murmur:.6,hum:.3});for(let h of n.mates)c.play(h,"sitWrite",.5),h.expr=Wt.OPEN;o.keys([["1–4","作答"],["空格","按住抬头"],["Z","按住打盹"],["Q","掐自己"]]),o.sub("灯亮了。五千个人一起叹了口气，又一起低下头。",4)}]]}if(i.on)for(i.t+=e;i.q.length&&i.t>i.q[0][0];)i.q.shift()[1]()}}}async function Nd(i,t){let{P:e,W:n,C:s,A:r,UI:a,S:o,input:c}=i,l=[];await i.set({...t,loc:"dash",min:1312,name:"最后一晚",sub:"喊楼",amb:{crowd:1,cricket:1},lamps:{field:0},after:async()=>{n.show({cant:!1});let m=ce(3);for(let d=0;d<5;d++)for(let M=-39;M<39;M+=.74){if(d===1&&M>4.4&&M<7.6||m()<.1)continue;let b=s.add({kind:m()<.46?"girl":"boy",x:M+(m()-.5)*.2,y:d*3.6,z:-2.25+m()*.15,ry:Math.PI+(m()-.5)*.5,clip:m()<.55?"cheer":"fist",zone:"corr",outfit:i.outfit,expr:m()<.6?Wt.TALK:Wt.SMILE,parts:m()<.42?1:0,seed:m(),rate:.8+m()*.5});l.push(b)}}}),e.put(6,3.6,-2,0,.05),e.walk(),e.mode="fix",e.lim={yaw:0,yr:1.5,p0:-.9,p1:.9},i.faces=!0;let h=s.add({kind:o.g,x:5.1,y:3.6,z:-2.15,ry:Math.PI-.5,clip:"idle",zone:"corr",outfit:i.outfit,seed:.62,parts:1,expr:Wt.SMILE}),f=s.add({kind:o.g,x:6.95,y:3.6,z:-2.15,ry:Math.PI+.5,clip:"fist",zone:"corr",outfit:i.outfit,seed:.27,expr:Wt.TALK});f.visible=!o.fl.roomGone,r.music("hope");let u=0,p=0,g=i.hook(m=>{p+=m,u-=m,u<0&&(u=St(2.6,4),r.chant(he(["c_win","c1234","c_a"]),26,1.1,.3))});a.sub("不知道是哪一层先开始的。每年这个晚上都会有人喊。每年都没有人管。",5.5),await i.wait(5.5),t.before&&await t.before(i);let x=new we;{let m=new Ie,d=[0,0,-.16,-.1,.02,.12,0,0,.12,0,0,-.16,0,0,.12,.1,.02,.12,0,0,-.16,0,-.045,.12,0,0,.12];m.setAttribute("position",new Qt(d,3)),m.computeVertexNormals(),x.add(new Zt(m,new Pe({color:"#fff",side:Ne,emissive:"#fff",emissiveIntensity:.35})))}i.scene.add(x),x.visible=!1;try{a.prompt("E","把第 112 套模拟卷折成飞机"),await i.loop(()=>c.hit("KeyE","Mouse0","Space")),a.prompt(),r.page(),x.visible=!0;let m=i.hook(()=>{let _=e.fwd(new H);x.position.copy(i.cam.position).addScaledVector(_,.42),x.position.y-=.1,x.rotation.set(e.pitch,e.yaw,0,"YXZ")});await i.wait(1),a.prompt("空格","扔出去"),await i.loop(()=>c.hit("KeyE","Mouse0","Space")),a.prompt(),a.show(!1),m(),r.nz({f:900,f2:2600,v:.2,a:.1,d:.5,q:.5});let d=x.position.clone(),M=i.cam.position.clone(),b=0;e.mode="none",e.lim=null,await i.loop(_=>{b+=_;let E=b/11.5,I=E*3.7;d.set(6+Math.sin(I)*22*Math.min(1,E*2.4),4.9+Math.sin(E*3.1)*7.5-E*2,-3-(1-Math.cos(I*.85))*13);let D=d.clone().sub(x.position);D.length()>.001&&(x.lookAt(d.clone().add(D.multiplyScalar(8)).sub(d).negate().add(d)),x.rotateZ(Math.sin(b*1.4)*.4)),x.position.copy(d);let A=ve(.3,3,b),y=$t(M.x,d.x*.55+2,A),v=$t(M.y,d.y+.6,A),w=$t(M.z,d.z-4,A);e.x=y,e.z=w,e.yv=e.y=v,e.eye=0;let U=$t(d.x,2,ve(3,8,b)*.7),O=$t(d.y,8,ve(3,8,b)*.8),T=$t(d.z,-1,ve(3,8,b)),L=Math.atan2(-(U-y),-(T-w)),N=Math.atan2(O-v,Math.hypot(U-y,T-w));return e.yaw=kn(e.yaw,L,3,_),e.pitch=jt(e.pitch,N,3,_),E>=1}),a.show(!0),i.useless("plane"),await i.wait(3.5)}finally{i.scene.remove(x),g()}t.end&&await t.end(i),await i.fadeOut(1.2),r.music(null)}async function Fd(i,t){let{P:e,W:n,C:s,A:r,UI:a,S:o,input:c}=i;await i.set({...t,loc:"dash",min:1026,name:"考完了",sub:"2029 年 6 月 9 日",amb:{wind:1,cicada:.5,crowd:.3},after:async()=>{n.show({class:!1,cant:!1}),n.gate.visible=!1,n.gateCol.on=!1;let d=ce(6);for(let M=0;M<90;M++){let b=s.add({kind:d()<.46?"girl":"boy",x:(d()-.5)*13,y:0,z:-14-d()*112,ry:Math.PI,clip:d()<.3?"run":"walk",zone:"out",outfit:i.outfit,expr:he([0,5,5,6],d),parts:d()<.4?1:0});b.sp=b.clip==="run"?3.8:1.3+d()*.5,b.wk=1}for(let M=0;M<60;M++){let b=M%2?1:-1;s.add({kind:d()<.5?"man":"woman",x:b*(3+d()*9),y:0,z:-138-d()*7,ry:(d()-.5)*.6,clip:he(["idle","stand","phone"],d),outfit:he([qe.DAD,qe.MOM,qe.FLORAL,qe.TEACHER],d),zone:"out",expr:he([0,5],d),parts:0,skin:.3+d()*.5,hair:d()})}}}),i.faces=!0,i.satO=1.08,r.music("hope"),e.put(2,0,-8,0,.02),e.walk(),a.tasks(),a.dot(1),a.days(0),a.sub("铃响之后，监考老师说：可以走了。你坐了一会儿，才想起来这句话是对你说的。",7),a.keys([["WASD","往校门走"],["E","说话"]]);let l=s.add({kind:"woman",x:.8,y:0,z:-137,ry:0,clip:"idle",outfit:qe.MOM,zone:"out",expr:Wt.SMILE,parts:0,seed:.4,skin:.4,hair:.3}),h=s.add({kind:"man",outfit:qe.TEACHER,x:-5.6,y:0,z:-52,ry:Math.PI/2,clip:"handsback",zone:"out",parts:1,seed:.31,expr:Wt.OPEN}),f=s.add({kind:o.g,outfit:i.outfit,x:5.6,y:0,z:-30,ry:-Math.PI/2,clip:"idle",zone:"out",parts:1,seed:.62}),u=s.add({kind:o.g,outfit:i.outfit,x:-5,y:0,z:-92,ry:Math.PI/2,clip:"cheer",zone:"out",parts:0,seed:.27,expr:Wt.SMILE});u.visible=!o.fl.roomGone;let p=!1,g=!1,x=(d,M,b)=>({x:d.x,y:1.5,z:d.z,r:2.6,label:M,fn:async _=>{_.done=1,g=!0,a.marker(""),await b(),g=!1}}),m=[x(f,i.mate,async()=>{await a.say(i.mate,o.rel.desk>=3?"错题本最后一页，你看了没？":"考得怎么样？……算了，不问。"),o.rel.desk>=3?(await a.say("",`你翻到最后一页。
上面没有题。写着：“三年里我跟人说过的话，一半是跟你说的。”`),i.sp(8)):await a.say(i.mate,"我想先睡三天。")}),x(h,"老韩",async()=>{await a.say("老韩",o.rel.han>=2?`${o.name}。……瘦了。回去多吃点。`:"东西都带齐了？别落下。"),await a.say("",`他好像还想说什么，手抬起来，最后只是把你歪了的领子翻正了。
你第一次发现他有白头发。`)}),...o.fl.roomGone?[]:[x(u,i.room,async()=>{await a.say(i.room,`自由了！！！！
……哎，你说，明天早上五点半，我会不会自己醒？`)})],x(l,"妈妈",async()=>{r.say("mom1"),await a.say("妈妈","出来啦。"),await a.say("","她没有问考得怎么样。她接过你的书包，掂了一下，说：“这么沉啊。”"),p=!0})];await i.loop(d=>{for(let M of s.agents)M.wk&&(M.z-=M.sp*d,M.clip==="walk"?M.rate=M.sp/1.46:M.rate=1.15,M.z<-150&&(M.z=-12));return g||(ti(l,e.x,1.6,e.z),ti(f,e.x,1.6,e.z),ti(h,e.x,1.6,e.z),i.near(m,d),a.marker(e.z<-60?"妈妈":"校门",e.z<-60?l:{x:0,z:-132},i.cam,e.z<-60?1.9:3)),e.x=zt(e.x,-9.5,9.5),e.z=Math.min(e.z,-4),p}),a.marker(""),await i.fadeOut(1.6)}var tu=qe,qn=[{t:"填空题",n:"第一声铃",d:[2026,7,31],date:"2026 年 8 月 31 日　周一　晴",g:"高一",env:{season:"summer",outfit:tu.SUMMER},intro:`请在每一分钟内填上一件有用的事。
空着的，算错。`,ph:[["起床",ic,{time:95,intro:"八月的最后一天。上铺的床板写着一行字，是上一个人留下的：“别数了，会过去的。”"}],["跑操",sc,{dur:46,den:1,blocks:21}],["上课",Qh,{topic:0,sleep:1.1,dur:62,before:async i=>{i.A.say("han_time"),await i.UI.say("老韩",`我姓韩，教数学，当你们三年班主任。
从今天起，你们的时间，就是分数。`),await i.UI.say("老韩",`往左看，往右看。三年以后，你们三个人里，有一个会坐到别的地方去。
翻书。`)}}],["冲饭",rc,{time:185,intro:"还有半分钟下课。没有人在听了，所有人的脚都朝着门口。"}],["晚自习",Us,{min:1078,span:190,goal:7,dur:88,easy:1,intro:"太阳正在落山。你不应该知道这件事。"}],["熄灯",Er,{dur:80,before:async i=>{await i.UI.talk([[i.room,"哎，你哪儿考来的？……我叫"+i.room+"，石家庄的。"],[i.room,`我刚才算了一下，咱们还要在这儿睡一千多个晚上。
……算了，不算了。`]])}}]]},{t:"计算题",n:"名次",d:[2026,10,12],date:"2026 年 11 月 12 日　周四　多云",g:"高一",env:{season:"autumn",outfit:0},intro:`已知全年级 1632 人，你是其中之一。
求：你是第几个。`,ph:[["期中考试",ac,{title:"高一期中考试",per:3,before:async i=>{await i.UI.say(i.mate,`别紧张。写不出来就先跳过去。
……我每次都这么跟自己说，没什么用。`)}}],["放榜",jh,{end:async i=>{let t=i.S.last.rank;await i.UI.say("老韩",t<300?`${t}。还行。别飘，前面还有 ${t-1} 个。`:t<900?`${t}。中不溜。中不溜最危险，往上往下都是一步。`:`${t}。你自己说说，时间都去哪儿了？`);let e=await i.UI.say("","身后有个女生蹲在地上，把脸埋进袖子里。人群绕开她，像水绕开一块石头。",{opts:["递一张纸巾","走开，回去上课","站在她旁边挡一会儿"]});e===0&&(i.sp(5),await i.UI.say("",`她没抬头，接过去，说了一声“谢谢”。
你听出来她是英语课代表。她是第 41 名。`)),e===1&&(i.know("math",1.2),i.sp(-3),await i.UI.say("","你走出十几步，回头看了一眼。她还在那里。")),e===2&&(i.sp(7),await i.UI.say("","你什么都没说，就站着。大概一分钟。这一分钟没有写进任何表格。"))}}],["晚自习",Us,{goal:9,intro:"走廊里有人在打公用电话，说的是“我下次一定”。"}],["熄灯",Er,{before:async i=>{let t=i.S.last?.rank||800;await i.UI.talk([[i.room,"你多少名？"],["",`你说了。${t<700?"上铺安静了一会儿。":"上铺笑了一声，说“那咱俩差不多”。"}`],[i.room,`我妈说考不进前八百，过年就别串亲戚了。
……也行，我本来就不爱串亲戚。`]])}}]]},{t:"听力题",n:"一通电话",d:[2027,3,15],date:"2027 年 4 月 15 日　周四　晴",g:"高一",env:{season:"spring",outfit:0,fall:"petal"},intro:`下面这段对话你将听到一遍。
听完后，你有三年的时间作答。`,ph:[["起床",ic,{time:75,intro:"窗外有鸟叫。以前没有注意过。"}],["上课",Qh,{topic:3,sleep:2.1,intro:"春天的第三节课。粉笔声听起来像很远的地方在下雨。"}],["冲饭",rc,{time:190,goal:"call",intro:"你在草稿纸上写了一串号码，是家里的。写完又划掉了。"}],["晚自习",Us,{min:1080,span:190,goal:10,intro:"今晚的风是暖的。后窗开了一条缝。"}]]},{t:"阅读理解",n:"初雪",d:[2027,11,7],date:"2027 年 12 月 7 日　周二　阴转雪",g:"高二",env:{season:"winter",outfit:0,weather:"overcast"},intro:`阅读下面这个人，完成 1～3 题。
1. 他为什么不说话？`,ph:[["跑操",sc,{dur:54,den:1.4,bpm:146,intro:"零下六度。一千五百个人呼出的白气连成一片。"}],["早读",Pd,{dur:48,intro:"玻璃上全是雾。有人用手指写了一个“困”字。"}],["晚自习",Us,{goal:10,board:"看题　别看雪",intro:"前排的位子空着。下午他被叫去了办公室。",tick(i,t){let{G:e,W:n}=i;if(!i.sn&&i.t>24){i.sn=1,n.sky.setFall("snow"),n.sky.weather="snow",n.sky.apply(),n.apply(),e.UI.sub("下雪了。",3,e.mate);for(let s of e.mates)Math.random()<.35&&(e.C.play(s,"sitLookSide",.5),s.tyaw=1,setTimeout(()=>{s.tyaw=0,e.C.play(s,"sitWrite",.6)},6e3));e.A.music("calm")}i.sn===1&&i.t>30&&(i.sn=2,e.UI.sub("看题，别看雪。",3,"老韩"))}}],["熄灯",Er,{snowy:1,dur:70,before:async i=>{let t=i.S,e=i.room;await i.UI.talk([[e,"哎。睡了没。"],[e,`老韩今天找我谈话了。说我这个成绩，再待着也是熬。
我爸在电话里说，要不回来，跟他学修车。`],[e,`其实我挺喜欢修车的。真的。
就是……我走了，这个床位明天就有人来。被子都不用换方向。`]]);let n=await i.UI.say(e,"你觉得呢？",{opts:["“别走。剩下的，我陪你补。”","“你想清楚了，去哪儿都行。”","“……睡吧，明天还跑操。”"]});n===0?(t.fl.roomStay=1,t.rel.room+=3,await i.UI.say(e,`……你自己都补不完。
（床板响了一下，他翻了个身。）
行。那我再熬熬看。`),i.sp(6)):n===1?(t.fl.roomGone=1,t.fl.roomFree=1,t.rel.room+=2,await i.UI.say(e,`嗯。
……谢了。你是第一个没劝我的。`),await i.UI.say("",`后来他真的走了。走的那天是周三，第二节课。你们都在做卷子，没有人抬头。
他在你桌上放了一根火腿肠。`),i.sp(-4)):(t.fl.roomGone=1,await i.UI.say("",`他没有再说话。
第三天早上，上铺空了，床板上贴着一张新的名字。`),i.sp(-10))}}]]},{t:"实验题",n:"停电",d:[2028,8,19],date:"2028 年 9 月 19 日　周二　晴",g:"高三",env:{season:"autumn",outfit:0},intro:"断开电源，观察并记录现象。",ph:[["一调",ac,{title:"高三第一次调研考试",per:3}],["放榜",jh,{min:1060,end:async i=>{await i.UI.say("老韩","高三了。以后这张纸，一个月换一次。习惯就好。")}}],["晚自习",Us,{goal:10,dur:110,board:"高三(7)班",board2:"今天的你，值多少分？",intro:"你坐在第六排。黑板右边那个数字每天少一。",mk:Ud}],["熄灯",Er,{dur:85,before:async i=>{i.S.fl.roomGone?await i.UI.say("",`新来的室友睡觉不打呼噜，也不讲笑话。
你到现在也没记住他的名字。`):await i.UI.say(i.room,`我刚才唱破音了，你听见没？
……听见了也别说出去。`)}}]]},{t:"判断题",n:"一百天",d:[2029,1,27],date:"2029 年 2 月 27 日　周二　霾",g:"高三",env:{season:"winter",outfit:0,weather:"haze"},intro:`判断下列说法是否正确：
“现在苦一点，以后就好了。”（　　）`,ph:[["起床",ic,{time:66,intro:"铃还没响你就醒了。你躺着，等它响。"}],["跑操",sc,{dur:54,den:1.5,bpm:152,banner:"百日冲刺 · 步步为赢",shouts:["c_o1","c_c","c_o3","c_b"],intro:"每个人手里都攥着小本。没有人在看前面。"}],["誓师",Dd,{before:async i=>{i.A.say("han_100",{pa:1}),await i.UI.say("老韩",`同学们，还有一百天。
主任让我讲两句鼓劲的。我写了三页，刚才找不着了。`),await i.UI.say("老韩","……冷的话，手可以揣着。")}}],["冲饭",rc,{time:160,intro:"你发现自己已经不饿了。但脚还是朝着门口。"}],["熄灯",Er,{dur:90,intro:"你已经分得清每一种脚步声。"}]]},{t:"简答题",n:"最后一晚",d:[2029,5,5],date:"2029 年 6 月 5 日　周二　晴",g:"高三",env:{season:"summer",outfit:tu.SUMMER},intro:`用自己的话，简要概括这三年。
（不超过 50 字）`,ph:[["最后一课",ny,{}],["晚自习",Us,{min:1082,span:190,goal:6,dur:74,easy:1,board:"自习　想看哪科看哪科",board2:" ",intro:"老韩今天没有从后窗看你们。他坐在讲台上，自己也在看窗外。"}],["喊楼",Nd,{before:async i=>{await i.UI.say(i.mate,"我一直以为今天会很高兴。"),await i.UI.say(i.S.fl.roomGone?"":i.room,i.S.fl.roomGone?"你忽然想起一个人。他现在应该在石家庄的某条路边，满手机油，不知道今天是几号。":"你喊啊！！你倒是喊啊！！！")}}]]},{t:"作文",n:"高考",d:[2029,5,7],date:"2029 年 6 月 7 日　周四　晴",g:"高三",env:{season:"summer",outfit:tu.SUMMER},intro:`阅读下面的材料，根据要求写作。
材料：（空）
要求：选好角度，确定立意，写你自己。`,ph:[["高考",ac,{title:"全国统一高考",per:4,final:1,dur:138,before:async i=>{await i.UI.say("",`准考证放在左上角。两支黑笔，一支 2B 铅笔，一块橡皮。
你以为自己会想很多。其实什么也没想。`)}}],["校门",Fd,{}]]}];async function ny(i,t){let{W:e,C:n,A:s,UI:r,P:a}=i;await i.set({...t,loc:"class",min:960,name:"最后一课",sub:"数学",amb:{cicada:1,fan:.7},after:async()=>{e.board.clear(),e.fansOn=!0,i.popClass({clip:"sitListen",me:"sitListen"});let h=e.board.g;h.fillStyle="#eef5ee",h.font='bold 90px "STKaiti","KaiTi",serif',h.fillText("第 ____ 讲",120,150),e.board.t.needsUpdate=!0}}),i.sit(1.9),i.faces=!0;let o=i.han({z:4.3,expr:Wt.OPEN,clip:"handsback"});s.music("calm"),r.dot(1),await i.wait(2.4),s.say("han_last"),await r.say("老韩","今天不讲题了。"),await r.say("老韩",`教了二十二年书，每年到这节课，都不知道该讲什么。
往年我讲注意事项。带准考证，带两支笔，别穿新鞋。`),await r.say("老韩",`你们第一天来的时候，我说时间就是分数。
……这话是学校让说的。也不全对。`);let c=await r.say("老韩","谁有话想说，可以说。这节课，不扣分。",{opts:["“老师，您辛苦了。”","“老师，这三年值得吗？”","（看着窗外，什么也不说）"]});c===0&&(await r.say("老韩",`……坐下，坐下。
（他转过身去擦黑板。黑板上只有四个字，他擦了很久。）`),i.S.rel.han+=2),c===1&&(await r.say("老韩",`这道题我不会。
你以后要是算出来了，回来告诉我一声。`),i.sp(8),i.S.fl.ask=1),c===2&&await r.say("","窗外的杨树比三年前高了一截。原来它一直在长。");let l=e.board.g;e.board.clear(),l.fillStyle="#eef5ee",l.font='bold 170px "STKaiti","KaiTi",serif',l.fillText("下　课",760,380),e.board.t.needsUpdate=!0,n.play(o,"board",.4),o.ry=-Math.PI/2;for(let h=0;h<9;h++)s.chalk(),await i.wait(.14);n.play(o,"bow",.8),o.ry=Math.PI/2,s.bell(2.4,.13),r.sub("全班起立。这一次没有人喊口令。",4);for(let h of i.mates)n.play(h,"stand",.5);i.sp(6),await i.wait(4.5)}async function eu(i,t){let{UI:e,A:n,S:s}=i;for(i.playing=!0,i.lock();s.ch<qn.length;){let r=qn[s.ch];for(i.dayN=Math.max(0,wr(r.d)),i.outfit=r.env.outfit,e.days(i.dayN),s.ph===0&&(s.chk=JSON.stringify({...s,chk:0}),await iy(i,r));s.ph<r.ph.length;){i.save(),s.ch>i.meta.ch&&(i.meta.ch=s.ch,i.saveMeta());let[a,o,c]=r.ph[s.ph];n.music(s.sp<25?"tense":{起床:null,跑操:null,上课:"calm",冲饭:"tense",晚自习:"night",熄灯:"night"}[a]??null);let l={...r.env,...c,ch:s.ch+1};if(c.mk&&Object.assign(l,c.mk()),c.snowy&&Object.assign(l,{fall:"snow",snow:1}),await o(i,l),i.freeLook=!1,s.sp<=0)return await oy(i)?eu(i):void 0;s.dq>=10&&await ay(i),s.ph++}s.ch++,s.ph=0,s.ch<qn.length&&s.ch!==7?await sy(i,qn[s.ch-1],qn[s.ch]):s.ch===7&&await ry(i)}await ly(i)}async function iy(i,t){let{UI:e,A:n}=i;await i.fadeOut(.5),e.show(!1),e.clear();let s=qn.indexOf(t);n.page(),await e.paper(`<div class="meta" style="margin:0 0 1.4em">${t.g}　·　${t.date}</div><h1>${"一二三四五六七八"[s]}、${t.t}</h1><h2>${t.n}</h2><hr><p class="big" style="text-align:center;white-space:pre-line">${t.intro}</p><div class="meta">${i.dayN>0?`距离高考还有 ${i.dayN} 天`:"今天"}</div>`,{btn:"开始作答"})}async function sy(i,t,e){let{UI:n,S:s,A:r}=i;await i.fadeOut(.5),n.show(!1),n.clear();let a=wr(t.d)-wr(e.d),o=Math.round(a/7),c={},l=8,h=`<h2>接下来的 ${o} 周</h2><div class="meta">一天里真正归你支配的，大约是 40 分钟。${o} 周的 40 分钟，一共 8 格。</div><div class="plan">${Rd.map(g=>`<div data-id="${g.id}"><span>${g.n}<small>${g.d}</small></span><button data-d="-1">−</button><b>0</b><button data-d="1">＋</button></div>`).join("")}</div><p style="text-align:center">还剩 <b class="lf" style="color:var(--red);font-size:1.3em">8</b> 格　　<span style="color:var(--sub)">精力 ${Math.round(s.en)}　心气 ${Math.round(s.sp)}　语 ${Math.round(s.k.chi)}　数 ${Math.round(s.k.math)}　英 ${Math.round(s.k.eng)}　综 ${Math.round(s.k.sci)}</span></p>`;await n.paper(h,{btn:"就这样过",onOpen:g=>{let x=g.querySelector(".row .btn");x.disabled=!0,g.querySelectorAll(".plan div").forEach(m=>m.querySelectorAll("button").forEach(d=>d.onclick=()=>{let M=m.dataset.id,b=+d.dataset.d;b>0&&!l||b<0&&!(c[M]>0)||(c[M]=(c[M]||0)+b,l-=b,m.querySelector("b").textContent=c[M],g.querySelector(".lf").textContent=l,x.disabled=l>0,r.ui())}))}});let f=[],u=On.reduce((g,x)=>g+(c[x]||0),0);for(let g of On)if(c[g])for(let x=0;x<c[g];x++)i.know(g,4.4*(s.en>30?1:.65)*(x>3?.7:1));s.en=zt(s.en*.4+44+(c.sleep||0)*9-u*3,12,100),i.sp((c.pal||0)*6+(c.home||0)*8+(c.none||0)*5+(c.sleep||0)*1.5-u*3.1+2),s.sp=Math.max(6,s.sp),s.rel.room+=c.pal||0,s.rel.mom+=c.home||0,s.st.call+=c.home||0,s.st.run+=o*12,s.st.sleep+=a*(6.4+(c.sleep||0)*.15),s.st.papers=(s.st.papers||0)+u*o+o*6,s.dq=Math.max(0,s.dq-3);let p=g=>g.replaceAll("{room}",s.fl.roomGone?"新室友":i.room).replace("{n}",20+s.ch*17);u&&f.push(he(Ua.study));for(let g of["sleep","pal","home","none"])c[g]&&f.push(he(Ua[g]));s.sp<30&&f.push(he(Ua.low)),s.en<35&&f.push(Ua.tired[0]),await n.paper(`<h2>${o} 周过去了</h2><hr>${f.slice(0,4).map(g=>`<p class="hand">${p(g)}</p>`).join("")}<hr><p style="text-align:center">精力 ${Math.round(s.en)}　心气 ${Math.round(s.sp)}　语 ${Math.round(s.k.chi)}　数 ${Math.round(s.k.math)}　英 ${Math.round(s.k.eng)}　综 ${Math.round(s.k.sci)}</p>`,{btn:"翻到下一题"})}async function ry(i){let{UI:t,S:e}=i;await i.fadeOut(.5),t.show(!1),e.en=zt(e.en+30,40,100),await t.paper('<h2>6 月 6 日</h2><hr><p>书全搬走了。桌子空下来，才看见桌面上刻着很多字。</p><p class="hand">有人刻了名字，有人刻了公式，有人刻了一个“正”字，刻了一百多个。</p><p>你用手指摸了摸，没有刻新的。</p>',{btn:"早点睡"})}async function ay(i){let{UI:t,S:e}=i;await i.fadeOut(.4),t.show(!1),t.clear();for(let n of On)e.k[n]=Math.max(20,e.k[n]-2.5);e.dq=0,e.fl.susp=1,await t.paper(`<h2>停课反省通知</h2><hr><p>高中部 <span class="hand">${e.name}</span> 同学，本学期量化考核累计扣满 10 分。根据规定，停课三日，由家长领回反省。</p><p>爸爸请了一天假，坐了四个小时的车来接你。路上你们没怎么说话。</p><p class="hand">到家他煮了一碗面，卧了两个鸡蛋，说：“吃吧。”</p>`,{score:"−10",btn:"三天后，返校"}),i.sp(6),i.en(30)}async function oy(i){let{UI:t,S:e,A:n}=i;if(await i.fadeOut(1.4),t.show(!1),t.clear(),n.ambient({}),n.music("calm"),kd(i,"home"),await t.paper('<h2>你需要休息</h2><hr><p>那天早上铃响了，你睁着眼睛，没有动。不是不想动，是真的动不了。</p><p>老韩背着你下的楼。他一路都在说“没事，没事”，不知道是说给谁听的。</p><p>妈妈来接你的时候没有哭。她说：“咱回家。书不念了也行，人得在。”</p><p class="hand">你在家睡了很久。第九天，你闻到了楼下炒菜的味道，忽然觉得饿了。</p><p style="color:var(--sub);font-size:.92em">撑不住，不是谁的错。现实里如果你或身边的人也有这种“动不了”的时候，告诉一个信得过的人，或者拨打 12356（全国心理援助热线）。</p>',{btns:["从这一章重新开始","回到封面"]})===0&&e.chk){let r=JSON.parse(e.chk);return r.chk=e.chk,r.sp=Math.max(45,r.sp),i.S=Object.assign(e,r),i.save(),!0}return i.toTitle(),!1}function kd(i,t){i.meta.ends.includes(t)||(i.meta.ends.push(t),i.saveMeta())}var Na={top:"状元之路",ace:"名校录取",good:"一本上岸",ok:"普通大学",low:"另一条路",machine:"做题机器",whole:"完整的人",home:"回家"};async function ly(i){let{UI:t,S:e,A:n}=i,s=e.last,r=Cd.find(h=>s.total>=h[0]),a=e.ul.length,o=e.sp;t.show(!1),t.clear(),n.ambient({}),n.music(o>40?"hope":"calm");let c=s.total>=640&&o<32?"machine":a>=8&&o>=60?"whole":s.total>=692?"top":s.total>=612?"ace":s.total>=545?"good":s.total>=470?"ok":"low";kd(i,c),await t.paper(`<h2>2029 年 6 月 24 日　查分</h2><hr><table><tr><th>语文</th><th>数学</th><th>英语</th><th>理综</th><th>总分</th></tr><tr><td>${s.chi}</td><td>${s.math}</td><td>${s.eng}</td><td>${s.sci}</td><td><b>${s.total}</b></td></tr></table><p>页面转了四十秒。妈妈站在你身后，一直没出声。</p><p class="hand">${s.total>=612?"她把手放在你肩膀上，放了很久。爸爸走到阳台上，点了一根烟，没抽。":s.total>=470?"她说：“挺好，挺好。”然后去厨房，水龙头开了很久。":"她说：“饿不饿？我下碗面。”"}</p>`,{score:s.total,btn:"八月"}),await t.paper(`<h2>${s.total>=470?"录取通知书":"通知书"}</h2><hr><p class="big"><span class="hand">${e.name}</span> 同学：</p><p class="big">　　你已被 <b>${r[1]}</b> 录取，请于九月凭本通知书报到。</p><hr>${[e.fl.roomGone?e.fl.roomFree?`<p>${i.room}在石家庄开了家修车铺，招牌是自己写的，字很丑。${i.ta}给你发消息：“来，给你的自行车免费换胎，终身。”</p>`:`<p>${i.room}的头像灰了很久。你翻到最后一条消息，是${i.ta}走的那天发的：“走了啊。”你没有回。</p>`:e.fl.roomStay?`<p>${i.room}考了 ${St(488,520)|0} 分，比${i.ta}妈的要求高了八分。${i.ta}说过年要串遍所有亲戚。</p>`:"",`<p>${i.mate}去了南方，说那边冬天不冷，早上六点天是亮的。</p>`,e.fl.ask?"<p>很多年以后你给老韩寄过一张明信片，上面写：“那道题，我还在算。”</p>":"<p>老韩又接了新的高一。开学第一天，他在黑板上写了五个字，停了一下，擦掉了两个。</p>"].join("")}`,{btn:"最后一页"});let l={machine:`你什么都做对了。
大一的某个晚上没有作业，你坐在宿舍里，不知道该做什么。你打开台灯，又关上。`,whole:`你没有考到最高，也没有丢掉自己。
你记得那只猫，记得晚霞、雪和四分钟的星星。它们没有加过一分，但都是你的。`,top:`你的照片贴进了光荣榜，第一排左起第三个。
照片里你在笑。摄影师说“再来一张，笑开点”，你笑了四次。`,ace:`你去了一个很远的城市。那里的早晨没有铃声。
第一个月，你每天五点半都会醒。`,good:`你考上了。亲戚们说“这三年没白费”。
你想了想，点了点头，没有说哪一部分没白费。`,ok:`通知书到的那天，你骑车绕着县城转了一圈。
风很大。没有人在前面，也没有人在后面。`,low:`你没有考上他们想要的那种大学。
但九月的太阳照样升起来，照在你身上，和照在别人身上一样热。`}[c];await t.paper(`<div class="meta" style="margin:0 0 .6em">2026.8.31 — 2029.6.9</div><h1>答　卷</h1><h2 class="hand">${e.name}</h2><hr><table><tr><td>跑操</td><td>${Math.round(e.st.run)} 次</td><td>睡眠</td><td>${(e.st.sleep/Math.max(1,1e3)).toFixed(1)} 小时/天</td></tr><tr><td>做过的卷子</td><td>${Math.round((e.st.papers||0)+1400)} 张</td><td>被记名</td><td>${e.st.caught} 次</td></tr><tr><td>打给家里的电话</td><td>${e.st.call} 通</td><td>手电亮着的时间</td><td>${Math.round(e.st.light*9)} 分钟</td></tr><tr><td>答对 / 作答</td><td>${e.st.ok} / ${e.st.q}</td><td>无用的瞬间</td><td><b>${a}</b> / 12</td></tr></table><p class="big" style="white-space:pre-line">${l}</p><p class="redp" style="text-align:right">—— ${Na[c]}</p>`,{score:a>=8?"优":s.total,btns:["交卷","保存答卷图片"],onOpen:h=>{h.querySelectorAll(".row .btn")[1].onclick=()=>cy(i,c,l,r)}}),await t.paper('<h2>致读到这里的你</h2><hr><p>这个游戏里的学校、人物和故事都是虚构的。但五点半的铃声、攥在手里的小本、绕着走的人群、公用电话前的长队，很多人真的经历过。</p><p>有人在那里改变了命运，有人在那里弄丢了一些东西，更多的人两样都有。</p><p class="hand">不管你现在在哪一天，愿你今晚能睡够。</p>',{btn:"回到封面"}),localStorage.removeItem("hs2save"),i.toTitle()}function cy(i,t,e,n){let s=i.S,r=document.createElement("canvas");r.width=1080,r.height=1440;let a=r.getContext("2d"),o='"STZhongsong","SimSun",serif',c='"STKaiti","KaiTi",serif';a.fillStyle="#f7f3e8",a.fillRect(0,0,1080,1440),a.strokeStyle="#1d1b19",a.lineWidth=3,a.strokeRect(50,50,980,1340),a.fillStyle="#1d1b19",a.textAlign="center",a.font=`bold 64px ${o}`,a.fillText("衡水模拟器 · 答卷",540,160),a.font=`46px ${c}`,a.fillStyle="#1c3f94",a.fillText(s.name,540,240),a.font="800 170px Arial",a.fillStyle="#c4201d",a.save(),a.translate(540,440),a.rotate(-.06),a.fillText(s.last.total,0,0),a.restore(),a.fillStyle="#1d1b19",a.font=`44px ${o}`,a.fillText(n[1],540,540),a.font=`34px ${o}`,a.textAlign="left",[`跑操 ${Math.round(s.st.run)} 次`,`被记名 ${s.st.caught} 次`,`打给家里的电话 ${s.st.call} 通`,`无用的瞬间 ${s.ul.length} / 12`].forEach((f,u)=>a.fillText(f,130+u%2*460,650+(u>>1)*62)),a.font=`30px ${c}`,a.fillStyle="#6b655a",s.ul.forEach((f,u)=>a.fillText("· "+Sr.find(p=>p.id===f).n,130+u%2*460,810+(u>>1)*48)),a.fillStyle="#1d1b19",a.font=`36px ${c}`;let l=1150;for(let f of e.split(`
`)){let u="";for(let p of f)a.measureText(u+p).width>820&&(a.fillText(u,130,l),l+=52,u=""),u+=p;a.fillText(u,130,l),l+=56}a.textAlign="right",a.fillStyle="#c4201d",a.fillText("—— "+Na[t],950,1350);let h=document.createElement("a");h.download=`答卷_${s.name}.png`,h.href=r.toDataURL("image/png"),h.click(),i.UI.toast("已保存")}var dt=new nc;window.HS=dt;var ka=document.getElementById("ui"),Tr=i=>{let t=document.createElement("div");return t.innerHTML=i.trim(),t.firstChild},Fa=Tr('<div class="load"><div>正在印试卷……<div class="b"><i></i></div></div></div>');ka.append(Fa);(async()=>{try{await dt.init(async i=>{Fa.querySelector("i").style.width=i*100+"%",await new Promise(t=>setTimeout(t))})}catch(i){console.error(i),Fa.innerHTML=`<div>画面没能启动<br><small style="font-size:.6em">${/WebGL/i.test(i.message)?"浏览器没有开启 WebGL2 / 硬件加速":i.message}</small></div>`;return}Fa.style.opacity=0,setTimeout(()=>Fa.remove(),800),dt.UI.r.append(),lc()})();var oc=i=>i.catch(t=>{t!==Zh&&(console.error(t),dt.UI.toast("出错了："+t.message,"bad",6))});dt.toTitle=()=>{dt.playing=!1,dt.paused=!1,dt.A.suspend(!1),dt.abort(),dt.unlock(),dt.UI.wipe(),Ns?.remove(),Ns=null,lc()};async function lc(){let i=localStorage.getItem("hs2save");dt.S=dt.newState(),dt.S.sp=80,dt.dayN=0,dt.playing=!1,dt.abort();let t=Tr('<div class="title"><div class="sheet on"><div class="sec">绝密 ★ 启用前</div><h1>衡水模拟器</h1><h2>普通高中三年 · 全国统一生活考试</h2><div class="note"><b>注意事项</b><br>1. 本卷共 8 大题，考试时间 1011 天。<br>2. 作答时请保持低头。抬头看见的东西，不计入总分。<br>3. 每个选择只有一次机会。</div><nav></nav><div class="ver">WASD + 鼠标　·　建议戴耳机　·　约 60 分钟<br>人物与情节均为虚构</div></div></div>'),e=t.querySelector("nav"),n=(r,a,o,c)=>{let l=Tr(`<button><b>${r}</b>${a}</button>`);l.disabled=c,l.onclick=()=>{dt.A.start(),dt.A.page(),o()},e.append(l)};n("A","开始作答",()=>hy(t)),n("B",i?`继续（${qn[JSON.parse(i).ch]?.t||""} · ${qn[JSON.parse(i).ch]?.n||""}）`:"继续",()=>{t.remove(),dt.S={...dt.newState(),...JSON.parse(i)},zd()},!i),n("C","单题练习",()=>uy(t)),n("D",`无用的瞬间　${dt.meta.useless.length} / 12`,()=>fy()),n("E","设置",()=>Od()),ka.append(t);let s=dt.set({loc:"title",min:1094,season:"summer",name:"",lamps:{win:1,class:1}},!1).then(()=>{dt.UI.show(!1),dt.UI.dot(0),dt.fadeTo=0,dt.fadeS=.8;let r=ce(2),a=dt.P;a.mode="none",dt.fov=46;for(let c=0;c<70;c++){let l=dt.C.add({kind:r()<.46?"girl":"boy",x:-36+r()*66,y:0,z:-4-r()*20,ry:0,clip:"walk",zone:"out",parts:(r()<.4?1:0)|(r()<.4?2:0)});l.sp=1+r()*.7,l.rate=l.sp/1.46,l.ry=r()<.5?.4:-.3}let o=0;dt.hook(c=>{o+=c;for(let h of dt.C.agents)h.x+=Math.sin(h.ry)*h.sp*c,h.z+=Math.cos(h.ry)*h.sp*c,h.z>-4&&(h.z=-34);a.eye=0;let l=[30,2.2,-24,2.25,.16,62];dt.ex=1.35,dt.fov=l[5],a.x=l[0]+Math.sin(o*.07)*1.6,a.y=a.yv=l[1]+Math.sin(o*.11)*.25,a.z=l[2],a.yaw=l[3]+Math.sin(o*.05)*.05,a.pitch=l[4]})});oc(s)}function hy(i){i.remove();let t="boy",e=0;oc(dt.UI.paper(`<h2>考生信息</h2><hr><div class="fld"><label>姓　　名</label><input type="text" maxlength="6" value="小衡"></div><div class="fld gs"><label>性　　别</label><button class="opt sel" data-g="boy">男生</button><button class="opt" data-g="girl">女生</button></div><div class="fld" style="margin-bottom:0"><label>你从哪里来</label></div><div class="org">${Xh.map((n,s)=>`<button class="${s?"":"sel"}" data-o="${s}"><b>${n.n}</b>${n.t}<br><small>${n.d}</small></button>`).join("")}</div>`,{btns:["填好了","返回"],onOpen:n=>{let s=(r,a)=>{n.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a)),dt.A.ui()};n.querySelectorAll("[data-g]").forEach(r=>r.onclick=()=>{t=r.dataset.g,s("[data-g]",r)}),n.querySelectorAll("[data-o]").forEach(r=>r.onclick=()=>{e=+r.dataset.o,s("[data-o]",r)}),dt._n=n.querySelector("input")}}).then(n=>{if(n)return dt.abort(),dt.UI.wipe(),lc();let s=dt._n.value.trim().replace(/[<>&"]/g,"")||"小衡",r=Xh[e];dt.S=dt.newState({name:s,g:t,org:e});for(let a in dt.S.k)dt.S.k[a]+=r.k;dt.en(r.en),dt.sp(r.sp),zd()}))}function zd(){dt.hooks.clear(),dt.playing=!0,dt.fade=1,dt.fadeTo=1,dt.R.fx.fade=1,oc(eu(dt))}function uy(i){i.remove();let t=[[0,0],[0,1],[3,1],[0,2],[0,3],[1,0],[0,4],[0,5],[4,2],[5,2],[6,2]],e=["起床","跑操","早读","上课","冲饭","考试","晚自习","被窝手电","停电夜","百日誓师","纸飞机"],n=-1;oc(dt.UI.paper(`<h2>单题练习</h2><div class="meta">不计入总分，也不影响存档。</div><div class="org">${e.map((s,r)=>`<button data-i="${r}"><b>${s}</b><small>${qn[t[r][0]].n} · ${qn[t[r][0]].g}</small></button>`).join("")}</div>`,{btns:["返回"],onOpen:(s,r)=>s.querySelectorAll("[data-i]").forEach(a=>a.onclick=()=>{n=+a.dataset.i,r(9)})}).then(async s=>{if(n<0)return dt.abort(),dt.UI.wipe(),lc();await dt.drill(t[n][0],t[n][1]),dt.toTitle()}))}dt.drill=async(i,t,e={})=>{let n=qn[i],[s,r,a]=n.ph[t];dt.S=dt.newState({ch:i,ph:t,...e.S}),dt.S.last={name:"期中考试",chi:101,math:104,eng:99,sci:201,total:505,rank:1102},dt.save=()=>{};try{dt.dayN=wr(n.d),dt.outfit=n.env.outfit,dt.playing=!0,dt.fade=1,dt.lock(),dt.UI.days(dt.dayN),await r(dt,{...n.env,...a,...a.mk?a.mk():{},...a.snowy?{fall:"snow",snow:1}:{},ch:i+1,...e.o}),await dt.fadeOut(.6)}finally{delete dt.save}};function fy(){let i=Tr(`<div class="full on" style="background:#0b0a09cc"><div class="sheet exam"><h2>无用的瞬间</h2><div class="meta">它们不加分。</div><div class="notes">${Sr.map(t=>dt.meta.useless.includes(t.id)?`<div><b>${t.n}</b>${t.t}</div>`:`<div class="no"><b>？</b>${t.hint}</div>`).join("")}</div><div class="meta">到过的结局：${dt.meta.ends.map(t=>Na[t]).join("、")||"无"}　（${dt.meta.ends.length} / ${Object.keys(Na).length}）</div><div class="row"><button class="btn">合上</button></div></div></div>`);ka.append(i),i.querySelector(".btn").onclick=()=>{i.remove(),dt.A.page()}}function Od(){let i=dt.opt,t=Tr(`<div class="full on" style="background:#0b0a09cc;z-index:8"><div class="sheet exam" style="width:min(34em,92vw)"><h2>设置</h2><hr>${[["master","总音量"],["music","音乐"],["voice","人声"]].map(([e,n])=>`<div class="fld"><label>${n}</label><input type="range" min="0" max="1" step=".05" data-k="${e}" value="${i[e]}"></div>`).join("")}<div class="fld"><label>鼠标灵敏度</label><input type="range" min=".3" max="2.5" step=".1" data-k="sens" value="${i.sens}"></div><div class="fld"><label>画质</label>${["流畅","标准","高","极致"].map((e,n)=>`<button class="opt ${i.q===n?"sel":""}" data-q="${n}">${e}</button>`).join("")}</div><div class="row"><button class="btn ok">好</button></div></div></div>`);ka.append(t),t.querySelectorAll("[data-k]").forEach(e=>e.oninput=()=>{i[e.dataset.k]=+e.value,dt.applyOpt()}),t.querySelectorAll("[data-q]").forEach(e=>e.onclick=()=>{i.q=+e.dataset.q,dt.R.setQuality(i.q),dt.C.lodScale=[.6,.8,1,1.25][i.q],t.querySelectorAll("[data-q]").forEach(n=>n.classList.toggle("sel",n===e)),dt.applyOpt()}),t.querySelector(".ok").onclick=()=>t.remove()}var Ns=null;dt.onPause=i=>{if(Ns?.remove(),Ns=null,!i)return;Ns=Tr('<div class="full on" style="background:#0b0a09aa;z-index:7"><div class="sheet exam" style="width:min(26em,90vw)"><h2>暂停</h2><div class="meta">时间在这里是可以停的。</div><div class="row" style="flex-direction:column"><button class="btn">继续</button><button class="btn g">设置</button><button class="btn g">回到封面（进度保存到本阶段开头）</button></div></div></div>'),ka.append(Ns);let t=Ns.querySelectorAll(".btn");t[0].onclick=()=>dt.togglePause(!1),t[1].onclick=Od,t[2].onclick=()=>dt.toTitle()};})();
