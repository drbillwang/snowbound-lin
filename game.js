(()=>{var Vd=0,lh=1,Wd=2;var yf=1,fu=2,Ci=3,cs=0,_n=1,Se=2,rs=0,si=1,Hn=2,uh=3,hh=4,Ld=5,As=100,Gd=101,Hd=102,Dd=103,qd=104,Bd=200,Zd=201,$d=202,Kd=203,Dc=204,qc=205,Xd=206,Yd=207,jd=208,Jd=209,Qd=210,tp=211,ep=212,np=213,ip=214,Bc=0,Zc=1,$c=2,mr=3,Kc=4,Xc=5,Yc=6,jc=7,du=0,sp=1,rp=2,os=0,op=1,ap=2,cp=3,pu=4,lp=5,up=6,hp=7;var vf=300,gr=301,xr=302,Jc=303,Qc=304,La=306,Kn=1e3,Rs=1001,tl=1002,Gn=1003,fp=1004;var Co=1005;var Qe=1006,ac=1007;var xn=1008;var Ni=1009,Mf=1010,wf=1011,co=1012,mu=1013,ks=1014,gi=1015,go=1016,gu=1017,xu=1018,_r=1020,Sf=35902,bf=1021,Ef=1022,ii=1023,Tf=1024,Af=1025,fr=1026,yr=1027,_u=1028,yu=1029,If=1030,vu=1031;var Mu=1033,aa=33776,ca=33777,la=33778,ua=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,cl=37808,ll=37809,ul=37810,hl=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,yl=37819,vl=37820,Ml=37821,ha=36492,wl=36494,Sl=36495,Rf=36283,bl=36284,El=36285,Tl=36286;var fa=2300,Al=2301,cc=2302,fh=2400,dh=2401,ph=2402;var dp=3200,pp=3201;var wu=0,mp=1,is="",ln="srgb",Tr="srgb-linear",Ga="linear",Re="srgb";var Zs=7680;var mh=519,gp=512,xp=513,_p=514,kf=515,yp=516,vp=517,Mp=518,wp=519,Il=35044,Of=35048;var gh="300 es",Ui=2e3,da=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Rl=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function mn(i,t,e){return Math.max(t,Math.min(e,i))}function Sp(i,t){return(i%t+t)%t}function uc(i,t,e){return(1-e)*i+e*t}function mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],y=s[4],_=s[7],E=s[2],S=s[5],A=s[8];return r[0]=o*x+a*M+c*E,r[3]=o*g+a*y+c*S,r[6]=o*m+a*_+c*A,r[1]=l*x+u*M+h*E,r[4]=l*g+u*y+h*S,r[7]=l*m+u*_+h*A,r[2]=f*x+d*M+p*E,r[5]=f*g+d*y+p*S,r[8]=f*m+d*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hc.makeScale(t,e)),this}rotate(t){return this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new re;function Cf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bp(){let i=lo("canvas");return i.style.display="block",i}var xh={};function io(i){i in xh||(xh[i]=!0,console.warn(i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ap(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?Ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _h=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],vh=[.3127,.329],Mh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Tr]:{primaries:_h,whitePoint:vh,transfer:Ga,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:_h,whitePoint:vh,transfer:Re,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var $s,kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=lo("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fc(s[o].image)):r.push(fc(s[o]))}else r=fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,Tn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=Qe,o=xn,a=ii,c=Ni,l=i.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=as(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=vf;Tn.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,E=(m+1)/2,S=(u+f)/4,A=(h+x)/4,T=(p+g)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==p){let g=1-a,m=c*f+l*d+u*p+h*x,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),S=Math.atan2(E,m*M);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let _=a*M;if(c=c*g+f*_,l=l*g+d*_,u=u*g+p*_,h=h*g+x*_,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new W,Sh=new xi,Vi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Uo.subVectors(this.max,$r),Ks.subVectors(t.a,$r),Xs.subVectors(t.b,$r),Ys.subVectors(t.c,$r),ji.subVectors(Xs,Ks),Ji.subVectors(Ys,Xs),vs.subVectors(Ks,Ys);let e=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return!pc(e,Ks,Xs,Ys,Uo)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,Ks,Xs,Ys,Uo))?!1:(zo.crossVectors(ji,Ji),e=[zo.x,zo.y,zo.z],pc(e,Ks,Xs,Ys,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ai=[new W,new W,new W,new W,new W,new W,new W,new W],ti=new W,Fo=new Vi,Ks=new W,Xs=new W,Ys=new W,ji=new W,Ji=new W,vs=new W,$r=new W,Uo=new W,zo=new W,Ms=new W;function pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var kp=new Vi,Kr=new W,mc=new W,us=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(mc)),this.expandByPoint(Kr.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new W,gc=new W,No=new W,Qi=new W,xc=new W,Po=new W,_c=new W,ga=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Qi.dot(this.direction),c=-Qi.dot(No),l=Qi.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gc).addScaledVector(No,f),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){xc.subVectors(e,t),Po.subVectors(n,t),_c.crossVectors(xc,Po);let o=this.direction.dot(_c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let c=a*this.direction.dot(Po.crossVectors(Qi,Po));if(c<0)return null;let l=a*this.direction.dot(xc.cross(Qi));if(l<0||c+l>o)return null;let u=-a*Qi.dot(_c);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Cp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ts.crossVectors(n,Wn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ts.crossVectors(n,Wn)),ts.normalize(),Vo.crossVectors(Wn,ts),s[0]=ts.x,s[4]=Vo.x,s[8]=Wn.x,s[1]=ts.y,s[5]=Vo.y,s[9]=Wn.y,s[2]=ts.z,s[6]=Vo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],y=n[7],_=n[11],E=n[15],S=s[0],A=s[4],T=s[8],v=s[12],w=s[1],k=s[5],L=s[9],N=s[13],G=s[2],K=s[6],q=s[10],X=s[14],B=s[3],lt=s[7],ft=s[11],Q=s[15];return r[0]=o*S+a*w+c*G+l*B,r[4]=o*A+a*k+c*K+l*lt,r[8]=o*T+a*L+c*q+l*ft,r[12]=o*v+a*N+c*X+l*Q,r[1]=u*S+h*w+f*G+d*B,r[5]=u*A+h*k+f*K+d*lt,r[9]=u*T+h*L+f*q+d*ft,r[13]=u*v+h*N+f*X+d*Q,r[2]=p*S+x*w+g*G+m*B,r[6]=p*A+x*k+g*K+m*lt,r[10]=p*T+x*L+g*q+m*ft,r[14]=p*v+x*N+g*X+m*Q,r[3]=M*S+y*w+_*G+E*B,r[7]=M*A+y*k+_*K+E*lt,r[11]=M*T+y*L+_*q+E*ft,r[15]=M*v+y*N+_*X+E*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=h*g*l-x*f*l+x*c*d-a*g*d-h*c*m+a*f*m,y=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,_=u*x*l-p*h*l+p*a*d-o*x*d-u*a*m+o*h*m,E=p*h*c-u*x*c-p*a*f+o*x*f+u*a*g-o*h*g,S=e*M+n*y+s*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=M*A,t[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*m-n*f*m)*A,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*A,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=y*A,t[5]=(u*g*r-p*f*r+p*s*d-e*g*d-u*s*m+e*f*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=_*A,t[9]=(p*h*r-u*x*r-p*n*d+e*x*d+u*n*m-e*h*m)*A,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*A,t[12]=E*A,t[13]=(u*x*s-p*h*s+p*n*f-e*x*f-u*n*g+e*h*g)*A,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,g=o*h,m=a*h,M=c*l,y=c*u,_=c*h,E=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+_)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+m))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(p+y)*A,s[9]=(g-M)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let l=1/r,u=1/o,h=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ui){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(a===Ui)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===da)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ui){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*l,d=(n+s)*u,p,x;if(a===Ui)p=(o+r)*h,x=-2*h;else if(a===da)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new W,ei=new Me,Op=new W(0,0,0),Cp=new W(1,1,1),ts=new W,Vo=new W,Wn=new W,bh=new Me,Eh=new xi,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Th=new W,Js=new xi,Ri=new Me,Wo=new W,Xr=new W,Up=new W,zp=new xi,Ah=new W(1,0,0),Ih=new W(0,1,0),Rh=new W(0,0,1),kh={type:"added"},Np={type:"removed"},Qs={type:"childadded",child:null},yc={type:"childremoved",child:null},Ke=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Dn,n=new xi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Xr,Wo,this.up):Ri.lookAt(Wo,Xr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ri),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new W(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new W,ki=new W,vc=new W,Oi=new W,tr=new W,er=new W,Oh=new W,Mc=new W,wc=new W,Sc=new W,bc=new Oe,Ec=new Oe,Tc=new Oe,ss=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),ki.subVectors(n,e),vc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(ki),c=ni.dot(vc),l=ki.dot(ki),u=ki.dot(vc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),ki.subVectors(t,e),ni.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ni.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),er.subVectors(r,n),Mc.subVectors(t,n);let c=tr.dot(Mc),l=er.dot(Mc);if(c<=0&&l<=0)return e.copy(n);wc.subVectors(t,s);let u=tr.dot(wc),h=er.dot(wc);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(tr,o);Sc.subVectors(t,r);let d=tr.dot(Sc),p=er.dot(Sc);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(er,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Oh.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Oh,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Sp(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ac(o,r,t+1/3),this.g=Ac(o,r,t),this.b=Ac(o,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return _e.fromWorkingColorSpace(pn.copy(this),t),Math.round(mn(pn.r*255,0,255))*65536+Math.round(mn(pn.g*255,0,255))*256+Math.round(mn(pn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=ln){_e.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Lo);let n=uc(es.h,Lo.h,e),s=uc(es.s,Lo.s,e),r=uc(es.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Dt;Dt.NAMES=Ff;var Pp=0,_i=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=as(),this.name="",this.blending=si,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=qc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends _i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new W,Go=new Gt,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}};var _a=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=0,$n=new Me,Ic=new Ke,nr=new W,Ln=new Vi,Yr=new Vi,sn=new W,de=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?ya:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Ln.min,Yr.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,Yr.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(Yr.min),Ln.expandByPoint(Yr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(t,l),sn.add(nr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new W,c[T]=new W;let l=new W,u=new W,h=new W,f=new Gt,d=new Gt,p=new Gt,x=new W,g=new W;function m(T,v,w){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),p.sub(f);let k=1/(d.x*p.y-p.x*d.y);isFinite(k)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(k),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(k),a[T].add(x),a[v].add(x),a[w].add(x),c[T].add(g),c[v].add(g),c[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,v=M.length;T<v;++T){let w=M[T],k=w.start,L=w.count;for(let N=k,G=k+L;N<G;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new W,_=new W,E=new W,S=new W;function A(T){E.fromBufferAttribute(s,T),S.copy(E);let v=a[T];y.copy(v),y.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(S,v);let k=_.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,k)}for(let T=0,v=M.length;T<v;++T){let w=M[T],k=w.start,L=w.count;for(let N=k,G=k+L;N<G;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,u=new W,h=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Be(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Me,ws=new ga,Ho=new us,Fh=new W,Do=new W,qo=new W,Bo=new W,Rc=new W,Zo=new W,Uh=new W,$o=new W,oe=class extends Ke{constructor(t=new de,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Rc.fromBufferAttribute(h,t),o?Zo.addScaledVector(Rc,u):Zo.addScaledVector(Rc.sub(e),u))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Ho.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ho,Fh)===null||ws.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=y;_<E;_+=3){let S=a.getX(_),A=a.getX(_+1),T=a.getX(_+2);s=Ko(this,m,t,n,l,u,h,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Ko(this,o,t,n,l,u,h,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=y;_<E;_+=3){let S=_,A=_+1,T=_+2;s=Ko(this,m,t,n,l,u,h,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=g,y=g+1,_=g+2;s=Ko(this,o,t,n,l,u,h,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let c;if(t.side===_n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===cs,a),c===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($o);return l<e.near||l>e.far?null:{distance:l,point:$o.clone(),object:i}}function Ko(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Do),i.getVertexPosition(c,qo),i.getVertexPosition(l,Bo);let u=Wp(i,t,e,n,Do,qo,Bo,Uh);if(u){let h=new W;ss.getBarycoord(Uh,Do,qo,Bo,h),s&&(u.uv=ss.getInterpolatedAttribute(s,a,c,l,h,new Gt)),r&&(u.uv1=ss.getInterpolatedAttribute(r,a,c,l,h,new Gt)),o&&(u.normal=ss.getInterpolatedAttribute(o,a,c,l,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new W,materialIndex:0};ss.getNormal(Do,qo,Bo,f.normal),u.face=f,u.barycoord=h}return u}var ri=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function p(x,g,m,M,y,_,E,S,A,T,v){let w=_/A,k=E/T,L=_/2,N=E/2,G=S/2,K=A+1,q=T+1,X=0,B=0,lt=new W;for(let ft=0;ft<q;ft++){let Q=ft*k-N;for(let at=0;at<K;at++){let xt=at*w-L;lt[x]=xt*M,lt[g]=Q*y,lt[m]=G,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[m]=S>0?1:-1,u.push(lt.x,lt.y,lt.z),h.push(at/A),h.push(1-ft/T),X+=1}}for(let ft=0;ft<T;ft++)for(let Q=0;Q<A;Q++){let at=f+Q+K*ft,xt=f+Q+K*(ft+1),j=f+(Q+1)+K*(ft+1),ut=f+(Q+1)+K*ft;c.push(at,xt,ut),c.push(xt,j,ut),B+=6}a.addGroup(d,B,v),d+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Gp={clone:vr,merge:En},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends _i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},va=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new W,zh=new Gt,Nh=new Gt,gn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,zh,Nh),e.subVectors(Nh,zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ir=-90,sr=1,Fl=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new gn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new gn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new gn(ir,sr,t,e);a.layers=this.layers,this.add(a);let c=new gn(ir,sr,t,e);c.layers=this.layers,this.add(c);let l=new gn(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ma=class extends Tn{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ul=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:rs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===xn&&(e.minFilter=Qe),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kc=new W,qp=new W,Bp=new re,Fi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new us,Xo=new W,uo=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-d,_-m).normalize(),n[1].setComponents(c+r,f+l,g+d,_+m).normalize(),n[2].setComponents(c+o,f+u,g+p,_+M).normalize(),n[3].setComponents(c-o,f-u,g-p,_-M).normalize(),n[4].setComponents(c-a,f-h,g-x,_-y).normalize(),e===Ui)n[5].setComponents(c+a,f+h,g+x,_+y).normalize();else if(e===da)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zp(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var un=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*f-o;for(let y=0;y<l;y++){let _=y*h-r;p.push(_,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let y=M+l*m,_=M+l*(m+1),E=M+1+l*(m+1),S=M+1+l*m;d.push(y,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Bm=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,yg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Xp,alphamap_pars_fragment:Yp,alphatest_fragment:jp,alphatest_pars_fragment:Jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:om,bumpmap_pars_fragment:am,clipping_planes_fragment:cm,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:um,clipping_planes_vertex:hm,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:wm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Wm,envmap_vertex:Rm,fog_vertex:km,fog_pars_vertex:Om,fog_fragment:Cm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:zm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Vm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Hm,lights_phong_pars_fragment:Dm,lights_physical_fragment:qm,lights_physical_pars_fragment:Bm,lights_fragment_begin:Zm,lights_fragment_maps:$m,lights_fragment_end:Km,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:o0,morphnormal_vertex:a0,morphtarget_pars_vertex:c0,morphtarget_vertex:l0,normal_fragment_begin:u0,normal_fragment_maps:h0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:y0,opaque_fragment:v0,packing:M0,premultiplied_alpha_fragment:w0,project_vertex:S0,dithering_fragment:b0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:R0,shadowmap_vertex:k0,shadowmask_pars_fragment:O0,skinbase_vertex:C0,skinning_pars_vertex:F0,skinning_vertex:U0,skinnormal_vertex:z0,specularmap_fragment:N0,specularmap_pars_fragment:P0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:L0,transmission_pars_fragment:G0,uv_pars_fragment:H0,uv_pars_vertex:D0,uv_vertex:q0,worldpos_vertex:B0,background_vert:Z0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:j0,depth_vert:J0,depth_frag:Q0,distanceRGBA_vert:tg,distanceRGBA_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:cg,meshlambert_frag:lg,meshmatcap_vert:ug,meshmatcap_frag:hg,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:xg,meshtoon_vert:_g,meshtoon_frag:yg,points_vert:vg,points_frag:Mg,shadow_vert:wg,shadow_frag:Sg,sprite_vert:bg,sprite_frag:Eg},Rt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},pi={basic:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:En([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:En([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:En([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:En([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:En([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:En([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:En([Rt.common,Rt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:En([Rt.lights,Rt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};pi.physical={uniforms:En([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Yo={r:0,b:0,g:0},bs=new Dn,Tg=new Me;function Ag(i,t,e,n,s,r,o){let a=new Dt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,_=p(M);_===null?m(a,c):_&&_.isColor&&(m(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===La)?(u===void 0&&(u=new oe(new ri(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:vr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(bs)),u.material.toneMapped=_e.getTransfer(_.colorSpace)!==Re,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new un(2,2),new qn({name:"BackgroundMaterial",uniforms:vr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(Yo,Uf(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:x,addToRenderList:g}}function Ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,k,L,N,G){let K=!1,q=h(N,L,k);r!==q&&(r=q,l(r.object)),K=d(w,N,L,G),K&&p(w,N,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(w,k,L,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,k,L){let N=L.wireframe===!0,G=n[w.id];G===void 0&&(G={},n[w.id]=G);let K=G[k.id];K===void 0&&(K={},G[k.id]=K);let q=K[N];return q===void 0&&(q=f(c()),K[N]=q),q}function f(w){let k=[],L=[],N=[];for(let G=0;G<e;G++)k[G]=0,L[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,k,L,N){let G=r.attributes,K=k.attributes,q=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ft=G[B],Q=K[B];if(Q===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),ft===void 0||ft.attribute!==Q||Q&&ft.data!==Q.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function p(w,k,L,N){let G={},K=k.attributes,q=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ft=K[B];ft===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));let Q={};Q.attribute=ft,ft&&ft.data&&(Q.data=ft.data),G[B]=Q,q++}r.attributes=G,r.attributesNum=q,r.index=N}function x(){let w=r.newAttributes;for(let k=0,L=w.length;k<L;k++)w[k]=0}function g(w){m(w,0)}function m(w,k){let L=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;L[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),G[w]!==k&&(i.vertexAttribDivisor(w,k),G[w]=k)}function M(){let w=r.newAttributes,k=r.enabledAttributes;for(let L=0,N=k.length;L<N;L++)k[L]!==w[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function y(w,k,L,N,G,K,q){q===!0?i.vertexAttribIPointer(w,k,L,G,K):i.vertexAttribPointer(w,k,L,N,G,K)}function _(w,k,L,N){x();let G=N.attributes,K=L.getAttributes(),q=k.defaultAttributeValues;for(let X in K){let B=K[X];if(B.location>=0){let lt=G[X];if(lt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),lt!==void 0){let ft=lt.normalized,Q=lt.itemSize,at=t.get(lt);if(at===void 0)continue;let xt=at.buffer,j=at.type,ut=at.bytesPerElement,St=j===i.INT||j===i.UNSIGNED_INT||lt.gpuType===mu;if(lt.isInterleavedBufferAttribute){let gt=lt.data,Et=gt.stride,ot=lt.offset;if(gt.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t,gt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let _t=0;_t<B.locationSize;_t++)y(B.location+_t,Q/B.locationSize,j,ft,Et*ut,(ot+Q/B.locationSize*_t)*ut,St)}else{if(lt.isInstancedBufferAttribute){for(let gt=0;gt<B.locationSize;gt++)m(B.location+gt,lt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let gt=0;gt<B.locationSize;gt++)g(B.location+gt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let gt=0;gt<B.locationSize;gt++)y(B.location+gt,Q/B.locationSize,j,ft,Q*ut,Q/B.locationSize*gt*ut,St)}}else if(q!==void 0){let ft=q[X];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(B.location,ft);break;case 3:i.vertexAttrib3fv(B.location,ft);break;case 4:i.vertexAttrib4fv(B.location,ft);break;default:i.vertexAttrib1fv(B.location,ft)}}}}M()}function E(){T();for(let w in n){let k=n[w];for(let L in k){let N=k[L];for(let G in N)u(N[G].object),delete N[G];delete k[L]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let k=n[w.id];for(let L in k){let N=k[L];for(let G in N)u(N[G].object),delete N[G];delete k[L]}delete n[w.id]}function A(w){for(let k in n){let L=n[k];if(L[w.id]===void 0)continue;let N=L[w.id];for(let G in N)u(N[G].object),delete N[G];delete L[w.id]}}function T(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ii&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ni&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gi&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,y=M*4,_=m.clippingState||null;c.value=_,_=u(p,f,y,d);for(let E=0;E!==y;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Cg(i){let t=new WeakMap;function e(o,a){return a===Jc?o.mapping=gr:a===Qc&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Qc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ul(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wa=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hr=4,Ph=[.125,.215,.35,.446,.526,.582],Is=20,Oc=new wa,Vh=new Dt,Cc=null,Fc=0,Uc=0,zc=!1,Ts=(1+Math.sqrt(5))/2,rr=1/Ts,Wh=[new W(-Ts,rr,0),new W(Ts,rr,0),new W(-rr,0,Ts),new W(rr,0,Ts),new W(0,Ts,-rr),new W(0,Ts,rr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Cc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Fc,Uc),this._renderer.xr.enabled=zc,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:go,format:ii,colorSpace:Tr,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Ug(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,n,s){let a=new gn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Vh),u.toneMapping=os,u.autoClear=!1;let d=new rn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),p=new oe(new ri,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Vh),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;jo(s,M*y,m>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gr||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new oe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Is;g>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Is}`);let m=[],M=0;for(let A=0;A<Is;++A){let T=A/x,v=Math.exp(-T*T/2);m.push(v),A===0?M+=v:A<g&&(M+=2*v)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[s],E=3*_*(s>y-hr?s-y+hr:0),S=4*(this._cubeSize-_);jo(e,E,S,3*_,2*_),c.setRenderTarget(e),c.render(h,Oc)}};function Fg(i){let t=[],e=[],n=[],s=i,r=i-hr+1+Ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-hr?c=Ph[o-i+hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*d),y=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,T=S>2?0:-1,v=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];M.set(v,x*p*S),y.set(f,g*p*S);let w=[S,S,S,S,S,S];_.set(w,m*p*S)}let E=new de;E.setAttribute("position",new Be(M,x)),E.setAttribute("uv",new Be(y,g)),E.setAttribute("faceIndex",new Be(_,m)),t.push(E),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ug(i,t,e){let n=new Float32Array(Is),s=new W(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Gh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Hh(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function zg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===Qc,u=c===gr||c===xr;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sa(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Sa(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ng(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,_=M.length;y<_;y+=3){let E=M[y+0],S=M[y+1],A=M[y+2];f.push(E,S,S,A,A,E)}}else if(p!==void 0){let M=p.array;x=p.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let E=y+0,S=y+1,A=y+2;f.push(E,S,S,A,A,E)}}else return;let g=new(Cf(f)?ya:_a)(f,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*x[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lg(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*h),A=new ma(S,_,E,h);A.type=gi,A.needsUpdate=!0;let T=y*4;for(let w=0;w<h;w++){let k=g[w],L=m[w],N=M[w],G=_*E*4*w;for(let K=0;K<k.count;K++){let q=K*T;d===!0&&(s.fromBufferAttribute(k,K),S[G+q+0]=s.x,S[G+q+1]=s.y,S[G+q+2]=s.z,S[G+q+3]=0),p===!0&&(s.fromBufferAttribute(L,K),S[G+q+4]=s.x,S[G+q+5]=s.y,S[G+q+6]=s.z,S[G+q+7]=0),x===!0&&(s.fromBufferAttribute(N,K),S[G+q+8]=s.x,S[G+q+9]=s.y,S[G+q+10]=s.z,S[G+q+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Gt(_,E)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ba=class extends Tn{constructor(t,e,n,s,r,o,a,c,l,u=fr){if(u!==fr&&u!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fr&&(n=ks),n===void 0&&u===yr&&(n=_r),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nf=new Tn,Dh=new ba(1,1),Pf=new ma,Vf=new Cl,Wf=new Ma,qh=[],Bh=[],Zh=new Float32Array(16),$h=new Float32Array(9),Kh=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),en(e,n)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),en(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),en(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=kf,r=Dh):r=Nf,e.setTexture2D(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vf,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wf,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pf,s)}function a1(i){switch(i){case 5126:return Hg;case 35664:return Dg;case 35665:return qg;case 35666:return Bg;case 35674:return Zg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return jg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(i,t){i.uniform1fv(this.addr,t)}function l1(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function h1(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function f1(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d1(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function x1(i,t){i.uniform3iv(this.addr,t)}function _1(i,t){i.uniform4iv(this.addr,t)}function y1(i,t){i.uniform1uiv(this.addr,t)}function v1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function w1(i,t){i.uniform4uiv(this.addr,t)}function S1(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nf,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vf,r[o])}function E1(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wf,r[o])}function T1(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pf,r[o])}function A1(i){switch(i){case 5126:return c1;case 35664:return l1;case 35665:return u1;case 35666:return h1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return y1;case 36294:return v1;case 36295:return M1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}var zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function I1(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),o=Nc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xh(e,l===void 0?new zl(a,i,t):new Nl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Pl(a),Xh(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R1=37297,k1=0;function O1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jh=new re;function C1(i){_e._getMatrix(jh,_e.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Ga:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(t),o)}else return s}function F1(i,t){let e=C1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U1(i,t){let e;switch(t){case op:e="Linear";break;case ap:e="Reinhard";break;case cp:e="Cineon";break;case pu:e="ACESFilmic";break;case up:e="AgX";break;case hp:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new W;function z1(){_e.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function P1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function so(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(W1,G1)}var L1=new Map;function G1(i,t){let e=ae[t];if(e===void 0){let n=L1.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}var H1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(H1,D1)}function D1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function q1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function B1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function $1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case du:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function K1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function X1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=q1(e),l=B1(e),u=Z1(e),h=$1(e),f=K1(e),d=N1(e),p=P1(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(so).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(so).join(`
`),m.length>0&&(m+=`
`)):(g=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ae.tonemapping_pars_fragment:"",e.toneMapping!==os?U1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=Vl(o),o=Qh(o,e),o=tf(o,e),a=Vl(a),a=Qh(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+g+o,_=M+m+a,E=Yh(s,s.VERTEX_SHADER,y),S=Yh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(k){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(E).trim(),G=s.getShaderInfoLog(S).trim(),K=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let X=Jh(s,E,"vertex"),B=Jh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+L+`
`+X+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||G==="")&&(q=!1);q&&(k.diagnostics={runnable:K,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(E),s.deleteShader(S),T=new pr(s,x),v=V1(s,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,R1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var Y1=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}};function j1(i,t,e,n,s,r,o){let a=new xa,c=new Wl,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,k,L,N){let G=L.fog,K=N.geometry,q=v.isMeshStandardMaterial?L.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||q),B=X&&X.mapping===La?X.image.height:null,lt=p[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Q=ft!==void 0?ft.length:0,at=0;K.morphAttributes.position!==void 0&&(at=1),K.morphAttributes.normal!==void 0&&(at=2),K.morphAttributes.color!==void 0&&(at=3);let xt,j,ut,St;if(lt){let Ct=pi[lt];xt=Ct.vertexShader,j=Ct.fragmentShader}else xt=v.vertexShader,j=v.fragmentShader,c.update(v),ut=c.getVertexShaderID(v),St=c.getFragmentShaderID(v);let gt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),ot=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,pt=!!v.map,Wt=!!v.matcap,J=!!X,U=!!v.aoMap,Nt=!!v.lightMap,Mt=!!v.bumpMap,kt=!!v.normalMap,bt=!!v.displacementMap,Qt=!!v.emissiveMap,Ut=!!v.metalnessMap,F=!!v.roughnessMap,b=v.anisotropy>0,Y=v.clearcoat>0,ht=v.dispersion>0,ct=v.iridescence>0,rt=v.sheen>0,zt=v.transmission>0,yt=b&&!!v.anisotropyMap,At=Y&&!!v.clearcoatMap,te=Y&&!!v.clearcoatNormalMap,vt=Y&&!!v.clearcoatRoughnessMap,Pt=ct&&!!v.iridescenceMap,I=ct&&!!v.iridescenceThicknessMap,P=rt&&!!v.sheenColorMap,z=rt&&!!v.sheenRoughnessMap,C=!!v.specularMap,H=!!v.specularColorMap,it=!!v.specularIntensityMap,O=zt&&!!v.transmissionMap,V=zt&&!!v.thicknessMap,D=!!v.gradientMap,tt=!!v.alphaMap,dt=v.alphaTest>0,st=!!v.alphaHash,mt=!!v.extensions,It=os;v.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(It=i.toneMapping);let Lt={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:xt,fragmentShader:j,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:ot,instancingColor:ot&&N.instanceColor!==null,instancingMorph:ot&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Tr,alphaToCoverage:!!v.alphaToCoverage,map:pt,matcap:Wt,envMap:J,envMapMode:J&&X.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:Nt,bumpMap:Mt,normalMap:kt,displacementMap:f&&bt,emissiveMap:Qt,normalMapObjectSpace:kt&&v.normalMapType===mp,normalMapTangentSpace:kt&&v.normalMapType===wu,metalnessMap:Ut,roughnessMap:F,anisotropy:b,anisotropyMap:yt,clearcoat:Y,clearcoatMap:At,clearcoatNormalMap:te,clearcoatRoughnessMap:vt,dispersion:ht,iridescence:ct,iridescenceMap:Pt,iridescenceThicknessMap:I,sheen:rt,sheenColorMap:P,sheenRoughnessMap:z,specularMap:C,specularColorMap:H,specularIntensityMap:it,transmission:zt,transmissionMap:O,thicknessMap:V,gradientMap:D,opaque:v.transparent===!1&&v.blending===si&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:dt,alphaHash:st,combine:v.combine,mapUv:pt&&x(v.map.channel),aoMapUv:U&&x(v.aoMap.channel),lightMapUv:Nt&&x(v.lightMap.channel),bumpMapUv:Mt&&x(v.bumpMap.channel),normalMapUv:kt&&x(v.normalMap.channel),displacementMapUv:bt&&x(v.displacementMap.channel),emissiveMapUv:Qt&&x(v.emissiveMap.channel),metalnessMapUv:Ut&&x(v.metalnessMap.channel),roughnessMapUv:F&&x(v.roughnessMap.channel),anisotropyMapUv:yt&&x(v.anisotropyMap.channel),clearcoatMapUv:At&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:I&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:z&&x(v.sheenRoughnessMap.channel),specularMapUv:C&&x(v.specularMap.channel),specularColorMapUv:H&&x(v.specularColorMap.channel),specularIntensityMapUv:it&&x(v.specularIntensityMap.channel),transmissionMapUv:O&&x(v.transmissionMap.channel),thicknessMapUv:V&&x(v.thicknessMap.channel),alphaMapUv:tt&&x(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(kt||b),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(pt||tt),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:pt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Se,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&v.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let k in v.defines)w.push(k),w.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(M(w,v),y(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let w=p[v.type],k;if(w){let L=pi[w];k=Gp.clone(L.uniforms)}else k=v.uniforms;return k}function E(v,w){let k;for(let L=0,N=u.length;L<N;L++){let G=u[L];if(G.cacheKey===w){k=G,++k.usedTimes;break}}return k===void 0&&(k=new X1(i,w,v,r),u.push(k)),k}function S(v){if(--v.usedTimes===0){let w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function A(v){c.remove(v)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:T}}function J1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,f,d,p,x,g){let m=o(h,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,p,x,g){let m=o(h,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||Q1),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function tx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Dt};break;case"SpotLight":e={position:new W,direction:new W,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ix=0;function sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rx(i){let t=new ex,e=nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new Me,o=new Me;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,y=0,_=0,E=0,S=0,A=0;l.sort(sx);for(let v=0,w=l.length;v<w;v++){let k=l[v],L=k.color,N=k.intensity,G=k.distance,K=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=L.r*N,h+=L.g*N,f+=L.b*N;else if(k.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(k.sh.coefficients[q],N);A++}else if(k.isDirectionalLight){let q=t.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,B=e.get(k);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=k.shadow.matrix,M++}n.directional[d]=q,d++}else if(k.isSpotLight){let q=t.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(L).multiplyScalar(N),q.distance=G,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,n.spot[x]=q;let X=k.shadow;if(k.map&&(n.spotLightMap[E]=k.map,E++,X.updateMatrices(k),k.castShadow&&S++),n.spotLightMatrix[x]=X.matrix,k.castShadow){let B=e.get(k);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=K,_++}x++}else if(k.isRectAreaLight){let q=t.get(k);q.color.copy(L).multiplyScalar(N),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=q,g++}else if(k.isPointLight){let q=t.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){let X=k.shadow,B=e.get(k);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=k.shadow.matrix,y++}n.point[p]=q,p++}else if(k.isHemisphereLight){let q=t.get(k);q.skyColor.copy(k.color).multiplyScalar(N),q.groundColor.copy(k.groundColor).multiplyScalar(N),n.hemi[m]=q,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==E||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=E,T.numLightProbes=A,n.version=ix++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let y=l[m];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function of(i){let t=new rx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ox(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new of(i),t.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gl=class extends _i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends _i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`;function lx(i,t,e){let n=new uo,s=new Gt,r=new Gt,o=new Oe,a=new Gl({depthPacking:pp}),c=new Hl,l={},u=e.maxTextureSize,h={[cs]:_n,[_n]:cs,[Se]:Se},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ax,fragmentShader:cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new de;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let m=this.type;this.render=function(S,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let v=i.getRenderTarget(),w=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),L=i.state;L.setBlending(rs),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==Ci&&this.type===Ci,G=m===Ci&&this.type!==Ci;for(let K=0,q=S.length;K<q;K++){let X=S[K],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let lt=B.getFrameExtents();if(s.multiply(lt),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,B.mapSize.y=r.y)),B.map===null||N===!0||G===!0){let Q=this.type!==Ci?{minFilter:Gn,magFilter:Gn}:{};B.map!==null&&B.map.dispose(),B.map=new Pi(s.x,s.y,Q),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ft=B.getViewportCount();for(let Q=0;Q<ft;Q++){let at=B.getViewport(Q);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),L.viewport(o),B.updateMatrices(X,Q),n=B.getFrustum(),_(A,T,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ci&&M(B,T),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,w,k)};function M(S,A){let T=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,T,d,x,null)}function y(S,A,T,v){let w=null,k=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)w=k;else if(w=T.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=w.uuid,N=A.uuid,G=l[L];G===void 0&&(G={},l[L]=G);let K=G[N];K===void 0&&(K=w.clone(),G[N]=K,A.addEventListener("dispose",E)),w=K}if(w.visible=A.visible,w.wireframe=A.wireframe,v===Ci?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=T}return w}function _(S,A,T,v,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let N=t.update(S),G=S.material;if(Array.isArray(G)){let K=N.groups;for(let q=0,X=K.length;q<X;q++){let B=K[q],lt=G[B.materialIndex];if(lt&&lt.visible){let ft=y(S,lt,v,w);S.onBeforeShadow(i,S,A,T,N,ft,B),i.renderBufferDirect(T,null,N,ft,S,B),S.onAfterShadow(i,S,A,T,N,ft,B)}}}else if(G.visible){let K=y(S,G,v,w);S.onBeforeShadow(i,S,A,T,N,K,null),i.renderBufferDirect(T,null,N,K,S,null),S.onAfterShadow(i,S,A,T,N,K,null)}}let L=S.children;for(let N=0,G=L.length;N<G;N++)_(L[N],A,T,v,w)}function E(S){S.target.removeEventListener("dispose",E);for(let T in l){let v=l[T],w=S.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var ux={[Bc]:Zc,[$c]:Yc,[Kc]:jc,[mr]:Xc,[Zc]:Bc,[Yc]:$c,[jc]:Kc,[Xc]:mr};function hx(i,t){function e(){let O=!1,V=new Oe,D=null,tt=new Oe(0,0,0,0);return{setMask:function(dt){D!==dt&&!O&&(i.colorMask(dt,dt,dt,dt),D=dt)},setLocked:function(dt){O=dt},setClear:function(dt,st,mt,It,Lt){Lt===!0&&(dt*=It,st*=It,mt*=It),V.set(dt,st,mt,It),tt.equals(V)===!1&&(i.clearColor(dt,st,mt,It),tt.copy(V))},reset:function(){O=!1,D=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,V=!1,D=null,tt=null,dt=null;return{setReversed:function(st){if(V!==st){let mt=t.get("EXT_clip_control");V?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);let It=dt;dt=null,this.setClear(It)}V=st},getReversed:function(){return V},setTest:function(st){st?gt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(st){D!==st&&!O&&(i.depthMask(st),D=st)},setFunc:function(st){if(V&&(st=ux[st]),tt!==st){switch(st){case Bc:i.depthFunc(i.NEVER);break;case Zc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=st}},setLocked:function(st){O=st},setClear:function(st){dt!==st&&(V&&(st=1-st),i.clearDepth(st),dt=st)},reset:function(){O=!1,D=null,tt=null,dt=null,V=!1}}}function s(){let O=!1,V=null,D=null,tt=null,dt=null,st=null,mt=null,It=null,Lt=null;return{setTest:function(Ct){O||(Ct?gt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Ct){V!==Ct&&!O&&(i.stencilMask(Ct),V=Ct)},setFunc:function(Ct,Yt,Vt){(D!==Ct||tt!==Yt||dt!==Vt)&&(i.stencilFunc(Ct,Yt,Vt),D=Ct,tt=Yt,dt=Vt)},setOp:function(Ct,Yt,Vt){(st!==Ct||mt!==Yt||It!==Vt)&&(i.stencilOp(Ct,Yt,Vt),st=Ct,mt=Yt,It=Vt)},setLocked:function(Ct){O=Ct},setClear:function(Ct){Lt!==Ct&&(i.clearStencil(Ct),Lt=Ct)},reset:function(){O=!1,V=null,D=null,tt=null,dt=null,st=null,mt=null,It=null,Lt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,y=null,_=null,E=null,S=null,A=new Dt(0,0,0),T=0,v=!1,w=null,k=null,L=null,N=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),q=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),q=X>=2);let lt=null,ft={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),xt=new Oe().fromArray(Q),j=new Oe().fromArray(at);function ut(O,V,D,tt){let dt=new Uint8Array(4),st=i.createTexture();i.bindTexture(O,st),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<D;mt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(V+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return st}let St={};St[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(mr),Mt(!1),kt(lh),gt(i.CULL_FACE),U(rs);function gt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Et(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ot(O,V){return h[O]!==V?(i.bindFramebuffer(O,V),h[O]=V,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=V),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=V),!0):!1}function _t(O,V){let D=d,tt=!1;if(O){D=f.get(V),D===void 0&&(D=[],f.set(V,D));let dt=O.textures;if(D.length!==dt.length||D[0]!==i.COLOR_ATTACHMENT0){for(let st=0,mt=dt.length;st<mt;st++)D[st]=i.COLOR_ATTACHMENT0+st;D.length=dt.length,tt=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,tt=!0);tt&&i.drawBuffers(D)}function pt(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let Wt={[As]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};Wt[Dd]=i.MIN,Wt[qd]=i.MAX;let J={[Bd]:i.ZERO,[Zd]:i.ONE,[$d]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,V,D,tt,dt,st,mt,It,Lt,Ct){if(O===rs){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),O!==Ld){if(O!==g||Ct!==v){if((m!==As||_!==As)&&(i.blendEquation(i.FUNC_ADD),m=As,_=As),Ct)switch(O){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,E=null,S=null,A.set(0,0,0),T=0,g=O,v=Ct}return}dt=dt||V,st=st||D,mt=mt||tt,(V!==m||dt!==_)&&(i.blendEquationSeparate(Wt[V],Wt[dt]),m=V,_=dt),(D!==M||tt!==y||st!==E||mt!==S)&&(i.blendFuncSeparate(J[D],J[tt],J[st],J[mt]),M=D,y=tt,E=st,S=mt),(It.equals(A)===!1||Lt!==T)&&(i.blendColor(It.r,It.g,It.b,Lt),A.copy(It),T=Lt),g=O,v=!1}function Nt(O,V){O.side===Se?Et(i.CULL_FACE):gt(i.CULL_FACE);let D=O.side===_n;V&&(D=!D),Mt(D),O.blending===si&&O.transparent===!1?U(rs):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;a.setTest(tt),tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function kt(O){O!==Vd?(gt(i.CULL_FACE),O!==k&&(O===lh?i.cullFace(i.BACK):O===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),k=O}function bt(O){O!==L&&(q&&i.lineWidth(O),L=O)}function Qt(O,V,D){O?(gt(i.POLYGON_OFFSET_FILL),(N!==V||G!==D)&&(i.polygonOffset(V,D),N=V,G=D)):Et(i.POLYGON_OFFSET_FILL)}function Ut(O){O?gt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function F(O){O===void 0&&(O=i.TEXTURE0+K-1),lt!==O&&(i.activeTexture(O),lt=O)}function b(O,V,D){D===void 0&&(lt===null?D=i.TEXTURE0+K-1:D=lt);let tt=ft[D];tt===void 0&&(tt={type:void 0,texture:void 0},ft[D]=tt),(tt.type!==O||tt.texture!==V)&&(lt!==D&&(i.activeTexture(D),lt=D),i.bindTexture(O,V||St[O]),tt.type=O,tt.texture=V)}function Y(){let O=ft[lt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function P(O){xt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function z(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function C(O,V){let D=l.get(V);D===void 0&&(D=new WeakMap,l.set(V,D));let tt=D.get(O);tt===void 0&&(tt=i.getUniformBlockIndex(V,O.name),D.set(O,tt))}function H(O,V){let tt=l.get(V).get(O);c.get(V)!==tt&&(i.uniformBlockBinding(V,tt,O.__bindingPointIndex),c.set(V,tt))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},lt=null,ft={},h={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,y=null,_=null,E=null,S=null,A=new Dt(0,0,0),T=0,v=!1,w=null,k=null,L=null,N=null,G=null,xt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Et,bindFramebuffer:ot,drawBuffers:_t,useProgram:pt,setBlending:U,setMaterial:Nt,setFlipSided:Mt,setCullFace:kt,setLineWidth:bt,setPolygonOffset:Qt,setScissorTest:Ut,activeTexture:F,bindTexture:b,unbindTexture:Y,compressedTexImage2D:ht,compressedTexImage3D:ct,texImage2D:Pt,texImage3D:I,updateUBOMapping:C,uniformBlockBinding:H,texStorage2D:te,texStorage3D:vt,texSubImage2D:rt,texSubImage3D:zt,compressedTexSubImage2D:yt,compressedTexSubImage3D:At,scissor:P,viewport:z,reset:it}}function af(i,t,e,n){let s=fx(n);switch(e){case bf:return i*t;case Tf:return i*t;case Af:return i*t*2;case _u:return i*t/s.components*s.byteLength;case yu:return i*t/s.components*s.byteLength;case If:return i*t*2/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case Ef:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Mu:return i*t*4/s.components*s.byteLength;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case wl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rf:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fx(i){switch(i){case Ni:case Mf:return{byteLength:1,components:1};case co:case wf:case go:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case ks:case mu:case gi:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,b){return d?new OffscreenCanvas(F,b):lo("canvas")}function x(F,b,Y){let ht=1,ct=Ut(F);if((ct.width>Y||ct.height>Y)&&(ht=Y/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let rt=Math.floor(ht*ct.width),zt=Math.floor(ht*ct.height);h===void 0&&(h=p(rt,zt));let yt=b?p(rt,zt):h;return yt.width=rt,yt.height=zt,yt.getContext("2d").drawImage(F,0,0,rt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+zt+")."),yt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,b,Y,ht,ct=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let rt=b;if(b===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),b===i.RGBA){let zt=ct?Ga:_e.getTransfer(ht);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=zt===Re?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(F,b){let Y;return F?b===null||b===ks||b===_r?Y=i.DEPTH24_STENCIL8:b===gi?Y=i.DEPTH32F_STENCIL8:b===co&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ks||b===_r?Y=i.DEPTH_COMPONENT24:b===gi?Y=i.DEPTH_COMPONENT32F:b===co&&(Y=i.DEPTH_COMPONENT16),Y}function E(F,b){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Gn&&F.minFilter!==Qe?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function S(F){let b=F.target;b.removeEventListener("dispose",S),T(b),b.isVideoTexture&&u.delete(b)}function A(F){let b=F.target;b.removeEventListener("dispose",A),w(b)}function T(F){let b=n.get(F);if(b.__webglInit===void 0)return;let Y=F.source,ht=f.get(Y);if(ht){let ct=ht[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&v(F),Object.keys(ht).length===0&&f.delete(Y)}n.remove(F)}function v(F){let b=n.get(F);i.deleteTexture(b.__webglTexture);let Y=F.source,ht=f.get(Y);delete ht[b.__cacheKey],o.memory.textures--}function w(F){let b=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let ct=0;ct<b.__webglFramebuffer[ht].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[ht][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[ht]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=F.textures;for(let ht=0,ct=Y.length;ht<ct;ht++){let rt=n.get(Y[ht]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(Y[ht])}n.remove(F)}let k=0;function L(){k=0}function N(){let F=k;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),k+=1,F}function G(F){let b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function K(F,b){let Y=n.get(F);if(F.isVideoTexture&&bt(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let ht=F.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,F,b);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function q(F,b){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){j(Y,F,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function X(F,b){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){j(Y,F,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function B(F,b){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){ut(Y,F,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let lt={[Kn]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},ft={[Gn]:i.NEAREST,[fp]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},Q={[gp]:i.NEVER,[wp]:i.ALWAYS,[xp]:i.LESS,[kf]:i.LEQUAL,[_p]:i.EQUAL,[Mp]:i.GEQUAL,[yp]:i.GREATER,[vp]:i.NOTEQUAL};function at(F,b){if(b.type===gi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qe||b.magFilter===ac||b.magFilter===Co||b.magFilter===xn||b.minFilter===Qe||b.minFilter===ac||b.minFilter===Co||b.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,lt[b.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ft[b.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gn||b.minFilter!==Co&&b.minFilter!==xn||b.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xt(F,b){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",S));let ht=b.source,ct=f.get(ht);ct===void 0&&(ct={},f.set(ht,ct));let rt=G(b);if(rt!==F.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[rt].usedTimes++;let zt=ct[F.__cacheKey];zt!==void 0&&(ct[F.__cacheKey].usedTimes--,zt.usedTimes===0&&v(b)),F.__cacheKey=rt,F.__webglTexture=ct[rt].texture}return Y}function j(F,b,Y){let ht=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=i.TEXTURE_3D);let ct=xt(F,b),rt=b.source;e.bindTexture(ht,F.__webglTexture,i.TEXTURE0+Y);let zt=n.get(rt);if(rt.version!==zt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let yt=_e.getPrimaries(_e.workingColorSpace),At=b.colorSpace===is?null:_e.getPrimaries(b.colorSpace),te=b.colorSpace===is||yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let vt=x(b.image,!1,s.maxTextureSize);vt=Qt(b,vt);let Pt=r.convert(b.format,b.colorSpace),I=r.convert(b.type),P=y(b.internalFormat,Pt,I,b.colorSpace,b.isVideoTexture);at(ht,b);let z,C=b.mipmaps,H=b.isVideoTexture!==!0,it=zt.__version===void 0||ct===!0,O=rt.dataReady,V=E(b,vt);if(b.isDepthTexture)P=_(b.format===yr,b.type),it&&(H?e.texStorage2D(i.TEXTURE_2D,1,P,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,P,vt.width,vt.height,0,Pt,I,null));else if(b.isDataTexture)if(C.length>0){H&&it&&e.texStorage2D(i.TEXTURE_2D,V,P,C[0].width,C[0].height);for(let D=0,tt=C.length;D<tt;D++)z=C[D],H?O&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,z.width,z.height,Pt,I,z.data):e.texImage2D(i.TEXTURE_2D,D,P,z.width,z.height,0,Pt,I,z.data);b.generateMipmaps=!1}else H?(it&&e.texStorage2D(i.TEXTURE_2D,V,P,vt.width,vt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Pt,I,vt.data)):e.texImage2D(i.TEXTURE_2D,0,P,vt.width,vt.height,0,Pt,I,vt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){H&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,P,C[0].width,C[0].height,vt.depth);for(let D=0,tt=C.length;D<tt;D++)if(z=C[D],b.format!==ii)if(Pt!==null)if(H){if(O)if(b.layerUpdates.size>0){let dt=af(z.width,z.height,b.format,b.type);for(let st of b.layerUpdates){let mt=z.data.subarray(st*dt/z.data.BYTES_PER_ELEMENT,(st+1)*dt/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,st,z.width,z.height,1,Pt,mt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,z.width,z.height,vt.depth,Pt,z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,P,z.width,z.height,vt.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,z.width,z.height,vt.depth,Pt,I,z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,D,P,z.width,z.height,vt.depth,0,Pt,I,z.data)}else{H&&it&&e.texStorage2D(i.TEXTURE_2D,V,P,C[0].width,C[0].height);for(let D=0,tt=C.length;D<tt;D++)z=C[D],b.format!==ii?Pt!==null?H?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,z.width,z.height,Pt,z.data):e.compressedTexImage2D(i.TEXTURE_2D,D,P,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?O&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,z.width,z.height,Pt,I,z.data):e.texImage2D(i.TEXTURE_2D,D,P,z.width,z.height,0,Pt,I,z.data)}else if(b.isDataArrayTexture)if(H){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,P,vt.width,vt.height,vt.depth),O)if(b.layerUpdates.size>0){let D=af(vt.width,vt.height,b.format,b.type);for(let tt of b.layerUpdates){let dt=vt.data.subarray(tt*D/vt.data.BYTES_PER_ELEMENT,(tt+1)*D/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,vt.width,vt.height,1,Pt,I,dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,I,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,vt.width,vt.height,vt.depth,0,Pt,I,vt.data);else if(b.isData3DTexture)H?(it&&e.texStorage3D(i.TEXTURE_3D,V,P,vt.width,vt.height,vt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,I,vt.data)):e.texImage3D(i.TEXTURE_3D,0,P,vt.width,vt.height,vt.depth,0,Pt,I,vt.data);else if(b.isFramebufferTexture){if(it)if(H)e.texStorage2D(i.TEXTURE_2D,V,P,vt.width,vt.height);else{let D=vt.width,tt=vt.height;for(let dt=0;dt<V;dt++)e.texImage2D(i.TEXTURE_2D,dt,P,D,tt,0,Pt,I,null),D>>=1,tt>>=1}}else if(C.length>0){if(H&&it){let D=Ut(C[0]);e.texStorage2D(i.TEXTURE_2D,V,P,D.width,D.height)}for(let D=0,tt=C.length;D<tt;D++)z=C[D],H?O&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,Pt,I,z):e.texImage2D(i.TEXTURE_2D,D,P,Pt,I,z);b.generateMipmaps=!1}else if(H){if(it){let D=Ut(vt);e.texStorage2D(i.TEXTURE_2D,V,P,D.width,D.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,I,vt)}else e.texImage2D(i.TEXTURE_2D,0,P,Pt,I,vt);g(b)&&m(ht),zt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function ut(F,b,Y){if(b.image.length!==6)return;let ht=xt(F,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let rt=n.get(ct);if(ct.version!==rt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let zt=_e.getPrimaries(_e.workingColorSpace),yt=b.colorSpace===is?null:_e.getPrimaries(b.colorSpace),At=b.colorSpace===is||zt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,vt=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let tt=0;tt<6;tt++)!te&&!vt?Pt[tt]=x(b.image[tt],!0,s.maxCubemapSize):Pt[tt]=vt?b.image[tt].image:b.image[tt],Pt[tt]=Qt(b,Pt[tt]);let I=Pt[0],P=r.convert(b.format,b.colorSpace),z=r.convert(b.type),C=y(b.internalFormat,P,z,b.colorSpace),H=b.isVideoTexture!==!0,it=rt.__version===void 0||ht===!0,O=ct.dataReady,V=E(b,I);at(i.TEXTURE_CUBE_MAP,b);let D;if(te){H&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,V,C,I.width,I.height);for(let tt=0;tt<6;tt++){D=Pt[tt].mipmaps;for(let dt=0;dt<D.length;dt++){let st=D[dt];b.format!==ii?P!==null?H?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt,0,0,st.width,st.height,P,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt,C,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt,0,0,st.width,st.height,P,z,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt,C,st.width,st.height,0,P,z,st.data)}}}else{if(D=b.mipmaps,H&&it){D.length>0&&V++;let tt=Ut(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,V,C,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(vt){H?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt[tt].width,Pt[tt].height,P,z,Pt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,C,Pt[tt].width,Pt[tt].height,0,P,z,Pt[tt].data);for(let dt=0;dt<D.length;dt++){let mt=D[dt].image[tt].image;H?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt+1,0,0,mt.width,mt.height,P,z,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt+1,C,mt.width,mt.height,0,P,z,mt.data)}}else{H?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,P,z,Pt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,C,P,z,Pt[tt]);for(let dt=0;dt<D.length;dt++){let st=D[dt];H?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt+1,0,0,P,z,st.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,dt+1,C,P,z,st.image[tt])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),rt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function St(F,b,Y,ht,ct,rt){let zt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),At=y(Y.internalFormat,zt,yt,Y.colorSpace),te=n.get(b),vt=n.get(Y);if(vt.__renderTarget=b,!te.__hasExternalTextures){let Pt=Math.max(1,b.width>>rt),I=Math.max(1,b.height>>rt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,At,Pt,I,b.depth,0,zt,yt,null):e.texImage2D(ct,rt,At,Pt,I,0,zt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),kt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,vt.__webglTexture,0,Mt(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,vt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(F,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),b.depthBuffer){let ht=b.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,rt=_(b.stencilBuffer,ct),zt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Mt(b);kt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,rt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,F)}else{let ht=b.textures;for(let ct=0;ct<ht.length;ct++){let rt=ht[ct],zt=r.convert(rt.format,rt.colorSpace),yt=r.convert(rt.type),At=y(rt.internalFormat,zt,yt,rt.colorSpace),te=Mt(b);Y&&kt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,At,b.width,b.height):kt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(F,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(b.depthTexture);ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let ct=ht.__webglTexture,rt=Mt(b);if(b.depthTexture.format===fr)kt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(b.depthTexture.format===yr)kt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ot(F){let b=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){let ht=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=ht}if(F.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,F)}else if(Y){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=i.createRenderbuffer(),gt(b.__webglDepthbuffer[ht],F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),gt(b.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(F,b,Y){let ht=n.get(F);b!==void 0&&St(ht.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ot(F)}function pt(F){let b=F.texture,Y=n.get(F),ht=n.get(b);F.addEventListener("dispose",A);let ct=F.textures,rt=F.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=b.version,o.memory.textures++),rt){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let At=0;At<b.mipmaps.length;At++)Y.__webglFramebuffer[yt][At]=i.createFramebuffer()}else Y.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(zt)for(let yt=0,At=ct.length;yt<At;yt++){let te=n.get(ct[yt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&kt(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ct.length;yt++){let At=ct[yt];Y.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);let te=r.convert(At.format,At.colorSpace),vt=r.convert(At.type),Pt=y(At.internalFormat,te,vt,At.colorSpace,F.isXRRenderTarget===!0),I=Mt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,Pt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),at(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)St(Y.__webglFramebuffer[yt][At],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else St(Y.__webglFramebuffer[yt],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let yt=0,At=ct.length;yt<At;yt++){let te=ct[yt],vt=n.get(te);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),at(i.TEXTURE_2D,te),St(Y.__webglFramebuffer,F,te,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),g(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(yt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ht.__webglTexture),at(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)St(Y.__webglFramebuffer[At],F,b,i.COLOR_ATTACHMENT0,yt,At);else St(Y.__webglFramebuffer,F,b,i.COLOR_ATTACHMENT0,yt,0);g(b)&&m(yt),e.unbindTexture()}F.depthBuffer&&ot(F)}function Wt(F){let b=F.textures;for(let Y=0,ht=b.length;Y<ht;Y++){let ct=b[Y];if(g(ct)){let rt=M(F),zt=n.get(ct).__webglTexture;e.bindTexture(rt,zt),m(rt),e.unbindTexture()}}}let J=[],U=[];function Nt(F){if(F.samples>0){if(kt(F)===!1){let b=F.textures,Y=F.width,ht=F.height,ct=i.COLOR_BUFFER_BIT,rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(F),yt=b.length>1;if(yt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[At]);let te=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,ct,i.NEAREST),c===!0&&(J.length=0,U.length=0,J.push(i.COLOR_ATTACHMENT0+At),F.depthBuffer&&F.resolveDepthBuffer===!1&&(J.push(rt),U.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,zt.__webglColorRenderbuffer[At]);let te=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let b=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Mt(F){return Math.min(s.maxSamples,F.samples)}function kt(F){let b=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(F){let b=o.render.frame;u.get(F)!==b&&(u.set(F,b),F.update())}function Qt(F,b){let Y=F.colorSpace,ht=F.format,ct=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Tr&&Y!==is&&(_e.getTransfer(Y)===Re?(ht!==ii||ct!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function Ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=_t,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=St,this.useMultisampledRTT=kt}function px(i,t){function e(n,s=is){let r,o=_e.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.BYTE;if(n===wf)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===go)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===ii)return i.RGBA;if(n===Tf)return i.LUMINANCE;if(n===Af)return i.LUMINANCE_ALPHA;if(n===fr)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===yu)return i.RED_INTEGER;if(n===If)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===aa||n===ca||n===la||n===ua)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===wl||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===bl||n===El||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ye=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=new ql,g=e.getContextAttributes(),m=null,M=null,y=[],_=[],E=new Gt,S=null,A=new gn;A.viewport=new Oe;let T=new gn;T.viewport=new Oe;let v=[A,T],w=new Dl,k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=y[j];return ut===void 0&&(ut=new ro,y[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=y[j];return ut===void 0&&(ut=new ro,y[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=y[j];return ut===void 0&&(ut=new ro,y[j]=ut),ut.getHandSpace()};function N(j){let ut=_.indexOf(j.inputSource);if(ut===-1)return;let St=y[ut];St!==void 0&&(St.update(j.inputSource,j.frame,l||o),St.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let j=0;j<y.length;j++){let ut=_[j];ut!==null&&(_[j]=null,y[j].disconnect(ut))}k=null,L=null,x.reset(),t.setRenderTarget(m),d=null,f=null,h=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Pi(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,St=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?yr:fr,St=g.stencil?_r:ks);let Et={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Pi(f.textureWidth,f.textureHeight,{format:ii,type:Ni,depthTexture:new ba(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(j){for(let ut=0;ut<j.removed.length;ut++){let St=j.removed[ut],gt=_.indexOf(St);gt>=0&&(_[gt]=null,y[gt].disconnect(St))}for(let ut=0;ut<j.added.length;ut++){let St=j.added[ut],gt=_.indexOf(St);if(gt===-1){for(let ot=0;ot<y.length;ot++)if(ot>=_.length){_.push(St),gt=ot;break}else if(_[ot]===null){_[ot]=St,gt=ot;break}if(gt===-1)break}let Et=y[gt];Et&&Et.connect(St)}}let q=new W,X=new W;function B(j,ut,St){q.setFromMatrixPosition(ut.matrixWorld),X.setFromMatrixPosition(St.matrixWorld);let gt=q.distanceTo(X),Et=ut.projectionMatrix.elements,ot=St.projectionMatrix.elements,_t=Et[14]/(Et[10]-1),pt=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],J=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],Nt=(ot[8]+1)/ot[0],Mt=_t*U,kt=_t*Nt,bt=gt/(-U+Nt),Qt=bt*-U;if(ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Qt),j.translateZ(bt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Ut=_t+bt,F=pt+bt,b=Mt-Qt,Y=kt+(gt-Qt),ht=Wt*pt/F*Ut,ct=J*pt/F*Ut;j.projectionMatrix.makePerspective(b,Y,ht,ct,Ut,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function lt(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,St=j.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(St=x.depthFar)),w.near=T.near=A.near=ut,w.far=T.far=A.far=St,(k!==w.near||L!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),k=w.near,L=w.far),A.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,w.layers.mask=A.layers.mask|T.layers.mask;let gt=j.parent,Et=w.cameras;lt(w,gt);for(let ot=0;ot<Et.length;ot++)lt(Et[ot],gt);Et.length===2?B(w,A,T):w.projectionMatrix.copy(A.projectionMatrix),ft(j,w,gt)};function ft(j,ut,St){St===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Q=null;function at(j,ut){if(u=ut.getViewerPose(l||o),p=ut,u!==null){let St=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;St.length!==w.cameras.length&&(w.cameras.length=0,gt=!0);for(let ot=0;ot<St.length;ot++){let _t=St[ot],pt=null;if(d!==null)pt=d.getViewport(_t);else{let J=h.getViewSubImage(f,_t);pt=J.viewport,ot===0&&(t.setRenderTargetTextures(M,J.colorTexture,f.ignoreDepthValues?void 0:J.depthStencilTexture),t.setRenderTarget(M))}let Wt=v[ot];Wt===void 0&&(Wt=new gn,Wt.layers.enable(ot),Wt.viewport=new Oe,v[ot]=Wt),Wt.matrix.fromArray(_t.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(_t.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(pt.x,pt.y,pt.width,pt.height),ot===0&&(w.matrix.copy(Wt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),gt===!0&&w.cameras.push(Wt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let ot=h.getDepthInformation(St[0]);ot&&ot.isValid&&ot.texture&&x.init(t,ot,s.renderState)}}for(let St=0;St<y.length;St++){let gt=_[St],Et=y[St];gt!==null&&Et!==void 0&&Et.update(gt,ut,l||o)}Q&&Q(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let xt=new zf;xt.setAnimationLoop(at),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}},Es=new Dn,_x=new Me;function yx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Uf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,Es.copy(_),Es.x*=-1,Es.y*=-1,Es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Es)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function l(M,y){let _=s[M.id];_===void 0&&(p(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(M,E);let S=t.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function u(M){let y=h();M.__bindingPointIndex=y;let _=i.createBuffer(),E=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let v=0,w=T.length;v<w;v++){let k=T[v];if(d(k,S,v,E)===!0){let L=k.__offset,N=Array.isArray(k.value)?k.value:[k.value],G=0;for(let K=0;K<N.length;K++){let q=N[K],X=x(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,L+G,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,E){let S=M.value,A=y+"_"+_;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let T=E[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return E[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(M){let y=M.uniforms,_=0,E=16;for(let A=0,T=y.length;A<T;A++){let v=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,k=v.length;w<k;w++){let L=v[w],N=Array.isArray(L.value)?L.value:[L.value];for(let G=0,K=N.length;G<K;G++){let q=N[G],X=x(q),B=_%E,lt=B%X.boundary,ft=B+lt;_+=lt,ft!==0&&E-ft<X.storage&&(_+=E-ft),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=X.storage}}}let S=_%E;return S>0&&(_+=E-S),M.__size=_,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ea=class{constructor(t={}){let{canvas:e=bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=os,this.toneMappingExposure=1;let _=this,E=!1,S=0,A=0,T=null,v=-1,w=null,k=new Oe,L=new Oe,N=null,G=new Dt(0),K=0,q=e.width,X=e.height,B=1,lt=null,ft=null,Q=new Oe(0,0,q,X),at=new Oe(0,0,q,X),xt=!1,j=new uo,ut=!1,St=!1,gt=new Me,Et=new Me,ot=new W,_t=new Oe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function J(){return T===null?B:1}let U=n;function Nt(R,Z){return e.getContext(R,Z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){let Z="webgl2";if(U=Nt(Z,R),U===null)throw Nt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Mt,kt,bt,Qt,Ut,F,b,Y,ht,ct,rt,zt,yt,At,te,vt,Pt,I,P,z,C,H,it,O;function V(){Mt=new Ng(U),Mt.init(),H=new px(U,Mt),kt=new kg(U,Mt,t,H),bt=new hx(U,Mt),kt.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Qt=new Wg(U),Ut=new J1,F=new dx(U,Mt,bt,Ut,kt,H,Qt),b=new Cg(_),Y=new zg(_),ht=new Zp(U),it=new Ig(U,ht),ct=new Pg(U,ht,Qt,it),rt=new Gg(U,ct,ht,Qt),P=new Lg(U,kt,F),vt=new Og(Ut),zt=new j1(_,b,Y,Mt,kt,it,vt),yt=new yx(_,Ut),At=new tx,te=new ox(Mt),I=new Ag(_,b,Y,bt,rt,d,c),Pt=new lx(_,rt,kt),O=new vx(U,Qt,kt,bt),z=new Rg(U,Mt,Qt),C=new Vg(U,Mt,Qt),Qt.programs=zt.programs,_.capabilities=kt,_.extensions=Mt,_.properties=Ut,_.renderLists=At,_.shadowMap=Pt,_.state=bt,_.info=Qt}V();let D=new Bl(_,U);this.xr=D,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(q,X,!1))},this.getSize=function(R){return R.set(q,X)},this.setSize=function(R,Z,et=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,X=Z,e.width=Math.floor(R*B),e.height=Math.floor(Z*B),et===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(q*B,X*B).floor()},this.setDrawingBufferSize=function(R,Z,et){q=R,X=Z,B=et,e.width=Math.floor(R*et),e.height=Math.floor(Z*et),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,Z,et,nt){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,Z,et,nt),bt.viewport(k.copy(Q).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,Z,et,nt){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,Z,et,nt),bt.scissor(L.copy(at).multiplyScalar(B).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){bt.setScissorTest(xt=R)},this.setOpaqueSort=function(R){lt=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor.apply(I,arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha.apply(I,arguments)},this.clear=function(R=!0,Z=!0,et=!0){let nt=0;if(R){let $=!1;if(T!==null){let wt=T.texture.format;$=wt===Mu||wt===vu||wt===yu}if($){let wt=T.texture.type,Ot=wt===Ni||wt===ks||wt===co||wt===_r||wt===gu||wt===xu,qt=I.getClearColor(),Bt=I.getClearAlpha(),ne=qt.r,se=qt.g,Zt=qt.b;Ot?(p[0]=ne,p[1]=se,p[2]=Zt,p[3]=Bt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=ne,x[1]=se,x[2]=Zt,x[3]=Bt,U.clearBufferiv(U.COLOR,0,x))}else nt|=U.COLOR_BUFFER_BIT}Z&&(nt|=U.DEPTH_BUFFER_BIT),et&&(nt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),At.dispose(),te.dispose(),Ut.dispose(),b.dispose(),Y.dispose(),rt.dispose(),it.dispose(),O.dispose(),zt.dispose(),D.dispose(),D.removeEventListener("sessionstart",me),D.removeEventListener("sessionend",le),Ft.stop()};function tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=Qt.autoReset,Z=Pt.enabled,et=Pt.autoUpdate,nt=Pt.needsUpdate,$=Pt.type;V(),Qt.autoReset=R,Pt.enabled=Z,Pt.autoUpdate=et,Pt.needsUpdate=nt,Pt.type=$}function st(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mt(R){let Z=R.target;Z.removeEventListener("dispose",mt),It(Z)}function It(R){Lt(R),Ut.remove(R)}function Lt(R){let Z=Ut.get(R).programs;Z!==void 0&&(Z.forEach(function(et){zt.releaseProgram(et)}),R.isShaderMaterial&&zt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,et,nt,$,wt){Z===null&&(Z=pt);let Ot=$.isMesh&&$.matrixWorld.determinant()<0,qt=Sn(R,Z,et,nt,$);bt.setMaterial(nt,Ot);let Bt=et.index,ne=1;if(nt.wireframe===!0){if(Bt=ct.getWireframeAttribute(et),Bt===void 0)return;ne=2}let se=et.drawRange,Zt=et.attributes.position,ve=se.start*ne,Ue=(se.start+se.count)*ne;wt!==null&&(ve=Math.max(ve,wt.start*ne),Ue=Math.min(Ue,(wt.start+wt.count)*ne)),Bt!==null?(ve=Math.max(ve,0),Ue=Math.min(Ue,Bt.count)):Zt!=null&&(ve=Math.max(ve,0),Ue=Math.min(Ue,Zt.count));let Ne=Ue-ve;if(Ne<0||Ne===1/0)return;it.setup($,nt,qt,et,Bt);let Fn,Te=z;if(Bt!==null&&(Fn=ht.get(Bt),Te=C,Te.setIndex(Fn)),$.isMesh)nt.wireframe===!0?(bt.setLineWidth(nt.wireframeLinewidth*J()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if($.isLine){let Xt=nt.linewidth;Xt===void 0&&(Xt=1),bt.setLineWidth(Xt*J()),$.isLineSegments?Te.setMode(U.LINES):$.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else $.isPoints?Te.setMode(U.POINTS):$.isSprite&&Te.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Te.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Te.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Xt=$._multiDrawStarts,Ti=$._multiDrawCounts,Ae=$._multiDrawCount,Qn=Bt?ht.get(Bt).bytesPerElement:1,Bs=Ut.get(nt).currentProgram.getUniforms();for(let Vn=0;Vn<Ae;Vn++)Bs.setValue(U,"_gl_DrawID",Vn),Te.render(Xt[Vn]/Qn,Ti[Vn])}else if($.isInstancedMesh)Te.renderInstances(ve,Ne,$.count);else if(et.isInstancedBufferGeometry){let Xt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ti=Math.min(et.instanceCount,Xt);Te.renderInstances(ve,Ne,Ti)}else Te.render(ve,Ne)};function Ct(R,Z,et){R.transparent===!0&&R.side===Se&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Cn(R,Z,et),R.side=cs,R.needsUpdate=!0,Cn(R,Z,et),R.side=Se):Cn(R,Z,et)}this.compile=function(R,Z,et=null){et===null&&(et=R),m=te.get(et),m.init(Z),y.push(m),et.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==et&&R.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let nt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let wt=$.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){let qt=wt[Ot];Ct(qt,et,$),nt.add(qt)}else Ct(wt,et,$),nt.add(wt)}),y.pop(),m=null,nt},this.compileAsync=function(R,Z,et=null){let nt=this.compile(R,Z,et);return new Promise($=>{function wt(){if(nt.forEach(function(Ot){Ut.get(Ot).currentProgram.isReady()&&nt.delete(Ot)}),nt.size===0){$(R);return}setTimeout(wt,10)}Mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Yt=null;function Vt(R){Yt&&Yt(R)}function me(){Ft.stop()}function le(){Ft.start()}let Ft=new zf;Ft.setAnimationLoop(Vt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(R){Yt=R,D.setAnimationLoop(R),R===null?Ft.stop():Ft.start()},D.addEventListener("sessionstart",me),D.addEventListener("sessionend",le),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(Z),Z=D.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Z,T),m=te.get(R,y.length),m.init(Z),y.push(m),Et.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(Et),St=this.localClippingEnabled,ut=vt.init(this.clippingPlanes,St),g=At.get(R,M.length),g.init(),M.push(g),D.enabled===!0&&D.isPresenting===!0){let wt=_.xr.getDepthSensingMesh();wt!==null&&Jt(wt,Z,-1/0,_.sortObjects)}Jt(R,Z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(lt,ft),Wt=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,Wt&&I.addToRenderList(g,R),this.info.render.frame++,ut===!0&&vt.beginShadows();let et=m.state.shadowsArray;Pt.render(et,R,Z),ut===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=g.opaque,$=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let wt=Z.cameras;if($.length>0)for(let Ot=0,qt=wt.length;Ot<qt;Ot++){let Bt=wt[Ot];Ee(nt,$,R,Bt)}Wt&&I.render(R);for(let Ot=0,qt=wt.length;Ot<qt;Ot++){let Bt=wt[Ot];ye(g,R,Bt,Bt.viewport)}}else $.length>0&&Ee(nt,$,R,Z),Wt&&I.render(R),ye(g,R,Z);T!==null&&(F.updateMultisampleRenderTarget(T),F.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,Z),it.resetDefaultState(),v=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],ut===!0&&vt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Jt(R,Z,et,nt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){nt&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);let Ot=rt.update(R),qt=R.material;qt.visible&&g.push(R,Ot,qt,et,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let Ot=rt.update(R),qt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),_t.copy(Ot.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(qt)){let Bt=Ot.groups;for(let ne=0,se=Bt.length;ne<se;ne++){let Zt=Bt[ne],ve=qt[Zt.materialIndex];ve&&ve.visible&&g.push(R,Ot,ve,et,_t.z,Zt)}}else qt.visible&&g.push(R,Ot,qt,et,_t.z,null)}}let wt=R.children;for(let Ot=0,qt=wt.length;Ot<qt;Ot++)Jt(wt[Ot],Z,et,nt)}function ye(R,Z,et,nt){let $=R.opaque,wt=R.transmissive,Ot=R.transparent;m.setupLightsView(et),ut===!0&&vt.setGlobalState(_.clippingPlanes,et),nt&&bt.viewport(k.copy(nt)),$.length>0&&ge($,Z,et),wt.length>0&&ge(wt,Z,et),Ot.length>0&&ge(Ot,Z,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ee(R,Z,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new Pi(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?go:Ni,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let wt=m.state.transmissionRenderTarget[nt.id],Ot=nt.viewport||k;wt.setSize(Ot.z,Ot.w);let qt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(G),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&I.render(et);let Bt=_.toneMapping;_.toneMapping=os;let ne=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),ut===!0&&vt.setGlobalState(_.clippingPlanes,nt),ge(R,et,nt),F.updateMultisampleRenderTarget(wt),F.updateRenderTargetMipmap(wt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Zt=0,ve=Z.length;Zt<ve;Zt++){let Ue=Z[Zt],Ne=Ue.object,Fn=Ue.geometry,Te=Ue.material,Xt=Ue.group;if(Te.side===Se&&Ne.layers.test(nt.layers)){let Ti=Te.side;Te.side=_n,Te.needsUpdate=!0,Mn(Ne,et,nt,Fn,Te,Xt),Te.side=Ti,Te.needsUpdate=!0,se=!0}}se===!0&&(F.updateMultisampleRenderTarget(wt),F.updateRenderTargetMipmap(wt))}_.setRenderTarget(qt),_.setClearColor(G,K),ne!==void 0&&(nt.viewport=ne),_.toneMapping=Bt}function ge(R,Z,et){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,wt=R.length;$<wt;$++){let Ot=R[$],qt=Ot.object,Bt=Ot.geometry,ne=nt===null?Ot.material:nt,se=Ot.group;qt.layers.test(et.layers)&&Mn(qt,Z,et,Bt,ne,se)}}function Mn(R,Z,et,nt,$,wt){R.onBeforeRender(_,Z,et,nt,$,wt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(_,Z,et,nt,R,wt),$.transparent===!0&&$.side===Se&&$.forceSinglePass===!1?($.side=_n,$.needsUpdate=!0,_.renderBufferDirect(et,Z,nt,$,R,wt),$.side=cs,$.needsUpdate=!0,_.renderBufferDirect(et,Z,nt,$,R,wt),$.side=Se):_.renderBufferDirect(et,Z,nt,$,R,wt),R.onAfterRender(_,Z,et,nt,$,wt)}function Cn(R,Z,et){Z.isScene!==!0&&(Z=pt);let nt=Ut.get(R),$=m.state.lights,wt=m.state.shadowsArray,Ot=$.state.version,qt=zt.getParameters(R,$.state,wt,Z,et),Bt=zt.getProgramCacheKey(qt),ne=nt.programs;nt.environment=R.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(R.isMeshStandardMaterial?Y:b).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",mt),ne=new Map,nt.programs=ne);let se=ne.get(Bt);if(se!==void 0){if(nt.currentProgram===se&&nt.lightsStateVersion===Ot)return Ki(R,qt),se}else qt.uniforms=zt.getUniforms(R),R.onBeforeCompile(qt,_),se=zt.acquireProgram(qt,Bt),ne.set(Bt,se),nt.uniforms=qt.uniforms;let Zt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=vt.uniform),Ki(R,qt),nt.needsLights=Oo(R),nt.lightsStateVersion=Ot,nt.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.lightProbe.value=$.state.probe,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.directionalShadowMap.value=$.state.directionalShadowMap,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotShadowMap.value=$.state.spotShadowMap,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMap.value=$.state.pointShadowMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),nt.currentProgram=se,nt.uniformsList=null,se}function wn(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=pr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Ki(R,Z){let et=Ut.get(R);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function Sn(R,Z,et,nt,$){Z.isScene!==!0&&(Z=pt),F.resetTextureUnits();let wt=Z.fog,Ot=nt.isMeshStandardMaterial?Z.environment:null,qt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Tr,Bt=(nt.isMeshStandardMaterial?Y:b).get(nt.envMap||Ot),ne=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,se=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Zt=!!et.morphAttributes.position,ve=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color,Ne=os;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ne=_.toneMapping);let Fn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Te=Fn!==void 0?Fn.length:0,Xt=Ut.get(nt),Ti=m.state.lights;if(ut===!0&&(St===!0||R!==w)){let Zn=R===w&&nt.id===v;vt.setState(nt,R,Zn)}let Ae=!1;nt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ti.state.version||Xt.outputColorSpace!==qt||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==Bt||nt.fog===!0&&Xt.fog!==wt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==vt.numPlanes||Xt.numIntersection!==vt.numIntersection)||Xt.vertexAlphas!==ne||Xt.vertexTangents!==se||Xt.morphTargets!==Zt||Xt.morphNormals!==ve||Xt.morphColors!==Ue||Xt.toneMapping!==Ne||Xt.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,Xt.__version=nt.version);let Qn=Xt.currentProgram;Ae===!0&&(Qn=Cn(nt,Z,$));let Bs=!1,Vn=!1,Br=!1,Pe=Qn.getUniforms(),di=Xt.uniforms;if(bt.useProgram(Qn.program)&&(Bs=!0,Vn=!0,Br=!0),nt.id!==v&&(v=nt.id,Vn=!0),Bs||w!==R){bt.buffers.depth.getReversed()?(gt.copy(R.projectionMatrix),Tp(gt),Ap(gt),Pe.setValue(U,"projectionMatrix",gt)):Pe.setValue(U,"projectionMatrix",R.projectionMatrix),Pe.setValue(U,"viewMatrix",R.matrixWorldInverse);let Xi=Pe.map.cameraPosition;Xi!==void 0&&Xi.setValue(U,ot.setFromMatrixPosition(R.matrixWorld)),kt.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Vn=!0,Br=!0)}if($.isSkinnedMesh){Pe.setOptional(U,$,"bindMatrix"),Pe.setOptional(U,$,"bindMatrixInverse");let Zn=$.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Pe.setValue(U,"boneTexture",Zn.boneTexture,F))}$.isBatchedMesh&&(Pe.setOptional(U,$,"batchingTexture"),Pe.setValue(U,"batchingTexture",$._matricesTexture,F),Pe.setOptional(U,$,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",$._indirectTexture,F),Pe.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",$._colorsTexture,F));let Zr=et.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0)&&P.update($,et,Qn),(Vn||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Pe.setValue(U,"receiveShadow",$.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(di.envMap.value=Bt,di.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(di.envMapIntensity.value=Z.environmentIntensity),Vn&&(Pe.setValue(U,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&ko(di,Br),wt&&nt.fog===!0&&yt.refreshFogUniforms(di,wt),yt.refreshMaterialUniforms(di,nt,B,X,m.state.transmissionRenderTarget[R.id]),pr.upload(U,wn(Xt),di,F)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(pr.upload(U,wn(Xt),di,F),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Pe.setValue(U,"center",$.center),Pe.setValue(U,"modelViewMatrix",$.modelViewMatrix),Pe.setValue(U,"normalMatrix",$.normalMatrix),Pe.setValue(U,"modelMatrix",$.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Zn=nt.uniformsGroups;for(let Xi=0,Yi=Zn.length;Xi<Yi;Xi++){let ch=Zn[Xi];O.update(ch,Qn),O.bind(ch,Qn)}}return Qn}function ko(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Oo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Z,et){Ut.get(R.texture).__webglTexture=Z,Ut.get(R.depthTexture).__webglTexture=et;let nt=Ut.get(R);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){let et=Ut.get(R);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,et=0){T=R,S=Z,A=et;let nt=!0,$=null,wt=!1,Ot=!1;if(R){let Bt=Ut.get(R);if(Bt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(U.FRAMEBUFFER,null),nt=!1;else if(Bt.__webglFramebuffer===void 0)F.setupRenderTarget(R);else if(Bt.__hasExternalTextures)F.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Bt.__boundDepthTexture!==Zt){if(Zt!==null&&Ut.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(R)}}let ne=R.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ot=!0);let se=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[Z])?$=se[Z][et]:$=se[Z],wt=!0):R.samples>0&&F.useMultisampledRTT(R)===!1?$=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?$=se[et]:$=se,k.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else k.copy(Q).multiplyScalar(B).floor(),L.copy(at).multiplyScalar(B).floor(),N=xt;if(bt.bindFramebuffer(U.FRAMEBUFFER,$)&&nt&&bt.drawBuffers(R,$),bt.viewport(k),bt.scissor(L),bt.setScissorTest(N),wt){let Bt=Ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,et)}else if(Ot){let Bt=Ut.get(R.texture),ne=Z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,et||0,ne)}v=-1},this.readRenderTargetPixels=function(R,Z,et,nt,$,wt,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){bt.bindFramebuffer(U.FRAMEBUFFER,qt);try{let Bt=R.texture,ne=Bt.format,se=Bt.type;if(!kt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-nt&&et>=0&&et<=R.height-$&&U.readPixels(Z,et,nt,$,H.convert(ne),H.convert(se),wt)}finally{let Bt=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,et,nt,$,wt,Ot){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(qt=qt[Ot]),qt){let Bt=R.texture,ne=Bt.format,se=Bt.type;if(!kt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-nt&&et>=0&&et<=R.height-$){bt.bindFramebuffer(U.FRAMEBUFFER,qt);let Zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),U.readPixels(Z,et,nt,$,H.convert(ne),H.convert(se),0);let ve=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,ve);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ep(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.deleteBuffer(Zt),U.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,et=0){R.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);let nt=Math.pow(2,-et),$=Math.floor(R.image.width*nt),wt=Math.floor(R.image.height*nt),Ot=Z!==null?Z.x:0,qt=Z!==null?Z.y:0;F.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,Ot,qt,$,wt),bt.unbindTexture()},this.copyTextureToTexture=function(R,Z,et=null,nt=null,$=0){R.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,R=arguments[1],Z=arguments[2],$=arguments[3]||0,et=null);let wt,Ot,qt,Bt,ne,se,Zt,ve,Ue,Ne=R.isCompressedTexture?R.mipmaps[$]:R.image;et!==null?(wt=et.max.x-et.min.x,Ot=et.max.y-et.min.y,qt=et.isBox3?et.max.z-et.min.z:1,Bt=et.min.x,ne=et.min.y,se=et.isBox3?et.min.z:0):(wt=Ne.width,Ot=Ne.height,qt=Ne.depth||1,Bt=0,ne=0,se=0),nt!==null?(Zt=nt.x,ve=nt.y,Ue=nt.z):(Zt=0,ve=0,Ue=0);let Fn=H.convert(Z.format),Te=H.convert(Z.type),Xt;Z.isData3DTexture?(F.setTexture3D(Z,0),Xt=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(F.setTexture2DArray(Z,0),Xt=U.TEXTURE_2D_ARRAY):(F.setTexture2D(Z,0),Xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ti=U.getParameter(U.UNPACK_ROW_LENGTH),Ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qn=U.getParameter(U.UNPACK_SKIP_PIXELS),Bs=U.getParameter(U.UNPACK_SKIP_ROWS),Vn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ne.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,se);let Br=R.isDataArrayTexture||R.isData3DTexture,Pe=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let di=Ut.get(R),Zr=Ut.get(Z),Zn=Ut.get(di.__renderTarget),Xi=Ut.get(Zr.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Zn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let Yi=0;Yi<qt;Yi++)Br&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,$,se+Yi),R.isDepthTexture?(Pe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(Z).__webglTexture,$,Ue+Yi),U.blitFramebuffer(Bt,ne,wt,Ot,Zt,ve,wt,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST)):Pe?U.copyTexSubImage3D(Xt,$,Zt,ve,Ue+Yi,Bt,ne,wt,Ot):U.copyTexSubImage2D(Xt,$,Zt,ve,Ue+Yi,Bt,ne,wt,Ot);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pe?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Xt,$,Zt,ve,Ue,wt,Ot,qt,Fn,Te,Ne.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Xt,$,Zt,ve,Ue,wt,Ot,qt,Fn,Ne.data):U.texSubImage3D(Xt,$,Zt,ve,Ue,wt,Ot,qt,Fn,Te,Ne):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,Zt,ve,wt,Ot,Fn,Te,Ne.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,Zt,ve,Ne.width,Ne.height,Fn,Ne.data):U.texSubImage2D(U.TEXTURE_2D,$,Zt,ve,wt,Ot,Fn,Te,Ne);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ti),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Vn),$===0&&Z.generateMipmaps&&U.generateMipmap(Xt),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,et=null,nt=null,$=0){return R.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,R=arguments[2],Z=arguments[3],$=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,et,nt,$)},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&F.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?F.setTextureCube(R,0):R.isData3DTexture?F.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?F.setTexture2DArray(R,0):F.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,bt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}},Ta=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Aa=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new W,ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hs=class extends _i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},or,jr=new W,ar=new W,cr=new W,lr=new Gt,Jr=new Gt,Lf=new Me,Qo=new W,Qr=new W,ta=new W,cf=new Gt,Pc=new Gt,lf=new Gt,Os=class extends Ke{constructor(t=new hs){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ia(e,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new ho(n,3,0,!1)),or.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=or,this.material=t,this.center=new Gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ea(Qo.set(-.5,-.5,0),cr,o,ar,s,r),ea(Qr.set(.5,-.5,0),cr,o,ar,s,r),ea(ta.set(.5,.5,0),cr,o,ar,s,r),cf.set(0,0),Pc.set(1,0),lf.set(1,1);let a=t.ray.intersectTriangle(Qo,Qr,ta,!1,jr);if(a===null&&(ea(Qr.set(-.5,.5,0),cr,o,ar,s,r),Pc.set(0,1),a=t.ray.intersectTriangle(Qo,ta,Qr,!1,jr),a===null))return;let c=t.ray.origin.distanceTo(jr);c<t.near||c>t.far||e.push({distance:c,point:jr.clone(),uv:ss.getInterpolation(jr,Qo,Qr,ta,cf,Pc,lf,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ea(i,t,e,n,s,r){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*lr.x-s*lr.y,Jr.y=s*lr.x+r*lr.y):Jr.copy(lr),i.copy(t),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(Lf)}var Xn=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Gn,u=Gn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new Me,uf=new Me,na=[],hf=new Vi,Mx=new Me,to=new oe,eo=new us,fs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),hf.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),eo.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),uf.multiplyMatrices(n,ur),to.matrixWorld=uf,to.raycast(t,na);for(let o=0,a=na.length;o<a;o++){let c=na[o];c.instanceId=r,c.object=this,e.push(c)}na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,_u,gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ds=class extends _i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ff=new Me,Zl=new ga,ia=new us,sa=new W,Wi=class extends Ke{constructor(t=new de,e=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;ff.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);sa.fromBufferAttribute(h,g),df(sa,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)sa.fromBufferAttribute(h,p),df(sa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function df(i,t,e,n,s,r,o){let a=Zl.distanceSqToPoint(i);if(a<e){let c=new W;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mr=class extends Tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,c=new Me;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(mn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ra=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$l=class extends Ra{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ra=new W,Vc=new bu,Wc=new bu,Lc=new bu,Cs=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),l=ra);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Vc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,g),Wc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,g),Lc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Wc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Lc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Vc.calc(c),Wc.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function wx(i,t){let e=1-i;return e*e*t}function Sx(i,t){return 2*(1-i)*i*t}function bx(i,t){return i*i*t}function oo(i,t,e,n){return wx(i,t)+Sx(i,e)+bx(i,n)}function Ex(i,t){let e=1-i;return e*e*e*t}function Tx(i,t){let e=1-i;return 3*e*e*i*t}function Ax(i,t){return 3*(1-i)*i*i*t}function Ix(i,t){return i*i*i*t}function ao(i,t,e,n,s){return Ex(i,t)+Tx(i,e)+Ax(i,n)+Ix(i,s)}var Kl=class extends oi{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends oi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends oi{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends oi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends oi{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends oi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,c.x,l.x,u.x,h.x),pf(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Rx=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Cs,CubicBezierCurve:Kl,CubicBezierCurve3:Xl,EllipseCurve:Ra,LineCurve:Yl,LineCurve3:jl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:ka,SplineCurve:Ql});var wr=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],g=n/2,m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function M(){let _=new W,E=new W,S=0,A=(e-t)/n;for(let T=0;T<=r;T++){let v=[],w=T/r,k=w*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,G=N*c+a,K=Math.sin(G),q=Math.cos(G);E.x=k*K,E.y=-w*n+g,E.z=k*q,h.push(E.x,E.y,E.z),_.set(K,A,q).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-w),v.push(p++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let w=x[v][T],k=x[v+1][T],L=x[v+1][T+1],N=x[v][T+1];(t>0||v!==0)&&(u.push(w,k,N),S+=3),(e>0||v!==r-1)&&(u.push(k,L,N),S+=3)}l.addGroup(m,S,0),m+=S}function y(_){let E=p,S=new Gt,A=new W,T=0,v=_===!0?t:e,w=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;let k=p;for(let L=0;L<=s;L++){let G=L/s*c+a,K=Math.cos(G),q=Math.sin(G);A.x=v*q,A.y=g*w,A.z=v*K,h.push(A.x,A.y,A.z),f.push(0,w,0),S.x=K*.5+.5,S.y=q*.5*w+.5,d.push(S.x,S.y),p++}for(let L=0;L<s;L++){let N=E+L,G=k+L;_===!0?u.push(G,G+1,N):u.push(G+1,G,N),T+=3}l.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oa=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new W,_=new W,E=new W;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],_),d(e[S+2],E),c(y,_,E,M)}function c(M,y,_,E){let S=E+1,A=[];for(let T=0;T<=S;T++){A[T]=[];let v=M.clone().lerp(_,T/S),w=y.clone().lerp(_,T/S),k=S-T;for(let L=0;L<=k;L++)L===0&&T===S?A[T][L]=v:A[T][L]=v.clone().lerp(w,L/k)}for(let T=0;T<S;T++)for(let v=0;v<2*(S-T)-1;v++){let w=Math.floor(v/2);v%2===0?(f(A[T][w+1]),f(A[T+1][w]),f(A[T][w])):(f(A[T][w+1]),f(A[T+1][w+1]),f(A[T+1][w]))}}function l(M){let y=new W;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let M=new W;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=g(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;o.push(_,1-E)}p(),h()}function h(){for(let M=0;M<o.length;M+=6){let y=o[M+0],_=o[M+2],E=o[M+4],S=Math.max(y,_,E),A=Math.min(y,_,E);S>.9&&A<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let M=new W,y=new W,_=new W,E=new W,S=new Gt,A=new Gt,T=new Gt;for(let v=0,w=0;v<r.length;v+=9,w+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),E.copy(M).add(y).add(_).divideScalar(3);let k=g(E);x(S,w+0,M,k),x(A,w+2,y,k),x(T,w+4,_,k)}}function x(M,y,_,E){E<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ca=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fa=class i extends Oa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Li=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new W,f=new W,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let S=E/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(S+_,1-y),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let y=u[m][M+1],_=u[m][M],E=u[m+1][M],S=u[m+1][M+1];(m!==0||o>0)&&d.push(y,_,S),(m!==n-1||c<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class i extends de{constructor(t=new ka(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,l=new Gt,u=new W,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),M(),m()}function g(y){u=t.getPointAt(y/e,u);let _=o.normals[y],E=o.binormals[y];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,T=Math.sin(A),v=-Math.cos(A);c.x=v*_.x+T*E.x,c.y=v*_.y+T*E.y,c.z=v*_.z+T*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let E=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),A=(s+1)*y+_,T=(s+1)*(y-1)+_;p.push(E,S,T),p.push(S,A,T)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var He=class extends _i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var za=class extends _i{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tu=class extends Sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=t,a=2*e-n;break;case ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:o=t,c=2*n-e;break;case ph:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+M*o[l+E]+y*o[c+E]+_*o[h+E];return r}},eu=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},nu=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Al;var Fs=class extends ai{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=fa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends ai{};iu.prototype.ValueTypeName="color";var su=class extends ai{};su.prototype.ValueTypeName="number";var ru=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)xi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends ai{InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ai{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=fa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends ai{};ou.prototype.ValueTypeName="vector";var mf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},au=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}},Ox=new au,po=class{constructor(t){this.manager=t!==void 0?t:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var cu=class extends po{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=mf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=lo("img");function c(){u(),mf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Pa=class extends po{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,o=new cu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mo=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Va=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gc=new Me,gf=new W,xf=new W,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _f=new Me,no=new W,Hc=new W,lu=class extends Wa{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),Hc.copy(n.position),Hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f)}},br=class extends mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uu=class extends Wa{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eu="\\[\\]\\.:\\/",Cx=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",Fx="[^"+Eu.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Tu),zx=/(WCOD+)?/.source.replace("WCOD",Fx),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Vx=new RegExp("^"+Ux+zx+Nx+Px+"$"),Wx=["material","materials","bones","map"],hu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cx,"")}static parseTrackName(t){let e=Vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=hu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var pe=(i=0,t=0,e=0)=>new W(i,t,e),{PI:Ce,sin:Ve,cos:Yn,min:xe,max:ue,abs:Lx}=Math,we=(i,t=0,e=1)=>xe(e,ue(t,i)),ci=(i,t)=>Math.atan2(Ve(t-i),Yn(t-i)),An=i=>pe(Ve(i),0,Yn(i)),In=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),Gi=(i,t,e)=>i+(t-i)*e,Ru=i=>we(i)**2*(3-2*we(i)),Ns={story:{name:"\u5267\u60C5",deflect:.5,counter:1.25,broken:5,damage:.42,guard:.42,wind:.22,rest:.29,evade:.45,lock:.66,posture:60,riposte:34,finisher:1.5,auto:!0},easy:{name:"\u8F7B\u677E",deflect:.38,counter:.95,broken:4,damage:.7,guard:.62,wind:.11,rest:.14,evade:.41,lock:.56,posture:50,riposte:28,finisher:1.2,auto:!1},classic:{name:"\u539F\u7248",deflect:.208,counter:.61,broken:2.47,damage:1,guard:1,wind:0,rest:0,evade:.33,lock:.34,posture:38,riposte:18,finisher:1,auto:!1}},Gx=[{kind:"chai",name:"\u5DEE\u62E8",rank:"\u7262\u57CE\u8425",mind:"\u5FCD",title:"\u7981\u519B\u6559\u5934",hp:140,speed:2.3,mad:0,break:76,hint:"\u91D1\u5149\u5C06\u843D\u65F6\u6309 L \u5F39\u53CD\u3000\xB7\u3000\u6309\u4F4F\u53EF\u683C\u6321"},{kind:"fu",name:"\u5BCC\u5B89",rank:"\u9AD8\u5E9C\u5E2E\u95F2",mind:"\u6068",title:"\u523A\u914D\u6CA7\u5DDE",hp:270,speed:3.7,mad:.3,break:88,hint:"\u7EA2\u8272\u300C\u5371\u300D\u65E0\u6CD5\u683C\u6321\u3000\xB7\u3000\u7A7A\u683C\u4FA7\u95EA\u907F\u5F00"},{kind:"lu",name:"\u9646\u8C26",rank:"\u6BBF\u5E05\u5E9C\u865E\u5019",mind:"\u6740",title:"\u4EA1\u547D\u4E4B\u5F92",hp:340,speed:3.3,mad:.59,break:106,hint:"\u9B54\u6027\u6E10\u957F\u3000\xB7\u3000\u53D7\u4F24\u540E\u7ACB\u5373\u8FD8\u51FB\u53EF\u593A\u56DE\u6C14\u8840"},{kind:"star",name:"\u5929\u96C4\u661F",rank:"\u672C\u547D\u9B54\u541B",mind:"\u9B54",title:"\u8C79\u5B50\u5934",hp:470,speed:3.7,mad:1,break:126,hint:"\u96EA\u4E0B\u6709\u7269\u3000\xB7\u3000\u79BB\u5F00\u8840\u8272\u7B26\u5708\uFF0C\u63D0\u9632\u9B54\u661F\u7684\u67AA"}],qe=(i,t,e,n,s,r,o,a={})=>({pose:i,wind:t,rec:e,range:n,damage:s,breaks:r,step:o,...a}),Hx=[qe("thrust",.18,.27,3.26,12,7,.63),qe("swipe",.217,.28,3.05,13,9,.54),qe("reverse",.255,.395,3.09,19,14,.85,{strong:!0})],Dx=qe("riposte",.195,.364,3.57,28,18,1.31,{strong:!0,counter:!0}),Au=qe("slam",.46,.48,3.23,29,20,.96,{strong:!0}),Iu=qe("heavy",.38,.4,3.28,30,23,1.52,{strong:!0}),qx={chop:qe("slam",.87,.8,2.42,27,34,1.08,{strong:!0}),cut:qe("swipe",.63,.62,2.32,19,23,.77),run:qe("thrust",.82,.65,2.44,23,28,2.72),hook:qe("swipe",.477,.31,2.18,13,17,1.41),back:qe("reverse",.39,.53,2.21,14,21,.78),coil:qe("heavy",.83,.72,2.45,31,33,1.52,{danger:!0,strong:!0}),hunt:qe("pierce",.69,.45,2.21,19,26,3.51),sword:qe("thrust",.462,.25,2.58,16,21,1.13),flip:qe("reverse",.441,.53,2.39,17,21,.83),draw:qe("heavy",.738,.4,2.51,22,28,1.53),kill:qe("pierce",.83,.7,2.64,34,60,3.38,{strong:!0,danger:!0}),moon:qe("swipe",.57,.32,3.17,19,24,1.46),fang:qe("reverse",.423,.43,3.28,21,21,1),fang2:qe("thrust",.52,.49,3.33,20,26,1.74),sky:qe("call",1.24,.59,2.45,27,29,0,{danger:!0,magic:!0}),doom:qe("slam",.91,.72,3.56,37,50,2.74,{strong:!0,danger:!0}),shade:qe("pierce",.642,.45,3.46,25,29,3.42)},Bx=[[["cut"],["chop"],["cut","cut"],["run"]],[["hunt"],["hook","back"],["coil"],["hook","back","hook"]],[["draw","flip"],["kill"],["sword","flip"],["draw","sword","flip"]],[["sky"],["moon","fang"],["shade","fang2"],["doom"],["moon","fang","fang2"],["sky","shade"]]];function yn(i,t,e=1e5){i.serial=(i.serial||0)+1,i.state=t,i.elapsed=0,i.duration=e,i.applied=!1,i.action=null}function Gf(i,t,e,n){i.speed=Math.hypot(t,e),i.speed>.05&&(i.forward=(t*Ve(i.yaw)+e*Yn(i.yaw))/i.speed,i.side=(-t*Yn(i.yaw)+e*Ve(i.yaw))/i.speed),i.pos.x+=t*n,i.pos.z+=e*n}function Hf(i,t,e){yn(i,"attack",t.wind+t.rec),i.action=t,i.yaw=e,i.clash=0,i.sounded=!1}function Df(i,t,e){if(i.speed=0,i.elapsed+=e,i.clash=ue(0,(i.clash||0)-e),i.flash=ue(0,i.flash-e*9),i.grace=ue(0,i.grace-e),i.pos.addScaledVector(i.force,e),i.force.multiplyScalar(Math.exp(-9*e)),i.state!=="attack")return;let n=i.action,s=n.danger?n.lock:.22;i.elapsed<n.wind-s&&(i.yaw+=ci(i.yaw,In(i.pos,t.pos))*xe(1,e*9));let r=xe(n.wind,.24),o=c=>Ru((c-n.wind+r)/(.11+r)),a=n.step*(o(i.elapsed)-o(i.elapsed-e));i.pos.distanceTo(t.pos)>1.21&&i.pos.addScaledVector(An(i.yaw),a)}function qf(i,t,e,n){let s={kind:i,pos:pe(t,0,e),yaw:i==="lin"?Ce:0,hp:n,max:n,grace:0,speed:0,flash:0,force:pe(),forward:1,side:0};return yn(s,"idle"),s}var Ir=i=>["idle","guard","parry"].includes(i.state),xo=class{constructor(t,e,n="easy"){this.index=t,this.emit=e,this.meta=Gx[t],this.setDifficulty(n),this.p=qf("lin",-.47,4.4,100),this.b=qf(this.meta.kind,.26,-1.89,this.meta.hp),this.p.mad=t,this.p.yaw=In(this.p.pos,this.b.pos),this.b.yaw=this.p.yaw-Ce,this.wine=3,this.stamina=100,this.poise=0,this.heat=0,this.t=0,this.ward=0,this.combo=0,this.counterUntil=-1,this.lastDeflect=-10,this.next=0,this.wait=1.16,this.chain=[],this.streak=0,this.intent=null,this.focus=!0,this.danger=null,this.rally=0,this.rallyTime=0,this.lastAction=-1,this.lastGuard=-1,this.releaseGuard=!0,this.lastHit=-1}setDifficulty(t){this.difficulty=Object.keys(Ns).includes(t)?t:"easy",this.rules=Ns[this.difficulty],this.p?.state==="parry"&&(this.p.duration=ue(this.p.duration,this.rules.deflect)),this.b?.state==="broken"&&this.p.state!=="finish"&&(this.b.duration=ue(this.b.duration,this.rules.broken)),this.t<this.counterUntil&&(this.counterUntil=ue(this.counterUntil,this.lastDeflect+this.rules.counter))}queue(t){this.end||(this.intent={code:t,until:this.t+.27})}get dist(){return this.p.pos.distanceTo(this.b.pos)}energy(t){this.stamina=ue(0,this.stamina-t),this.lastAction=this.t}control(t,e){let{p:n,b:s,t:r}=this,o=In(n.pos,s.pos),a=xe(1,Math.hypot(e.x,e.z)),c=Math.atan2(e.x,e.z),l=this.intent?.code;this.intent?.until<r&&(l=null);let u=n.state==="attack"&&n.elapsed>n.action.wind+.145,h=n.state==="attack"&&n.elapsed>n.action.wind+.084;if(!e.guard&&n.state==="guard"&&yn(n,"idle"),e.guard||(this.releaseGuard=!0),this.stamina<100&&r>this.lastAction+.58-this.rules.rest&&n.state!=="broken"&&(this.stamina=xe(100,this.stamina+t*((n.state==="guard"?15:32)+this.rules.rest*40))),r-this.lastHit>2.9&&s.state!=="broken"&&(this.poise=ue(0,this.poise-t*(s.hp/s.max)*6)),r>this.rallyTime&&(this.rally=ue(0,this.rally-t*24)),(Ir(n)||h)&&l==="Space"&&this.stamina>=16&&(this.intent=null,this.energy(16),yn(n,"dodge",.45),n.dodgeDir=a>.1?c:o+Ce,n.yaw=o,n.grace=this.rules.evade,this.emit("dodge",n)),n.state==="dodge"){let d=3.12*(Ru((n.elapsed+.085)/.49)-Ru((n.elapsed+.085-t)/.49));n.pos.addScaledVector(An(n.dodgeDir),d);return}if(n.state==="drink"&&!n.applied&&n.elapsed>=.55&&(n.applied=!0,n.hp=xe(100,n.hp+48),this.rally=0,this.wine--,this.emit("heal",n)),n.state==="finish")return;let f=s.state==="broken";if((Ir(n)||h)&&f&&(l==="KeyE"||l==="KeyJ"||l==="KeyK")&&this.dist<3.72){this.intent=null,n.yaw=o,yn(n,"finish",1.08),n.knife=this.index===2&&s.hp<=this.fatalDamage(),s.duration=100,this.emit("focus",n);return}if((Ir(n)||u)&&l&&["KeyJ","KeyK"].includes(l)){let d=l==="KeyK",p=!d&&r<this.counterUntil,x=p?7:d?34:14;if(this.stamina>=x){r-this.lastSwing>.93&&(this.combo=0),Hf(n,p?Dx:d?this.index>=1?Iu:Au:Hx[this.combo],this.focus||this.dist<3.5?o:n.yaw),this.counterUntil=-1,this.combo=p?1:d?0:(this.combo+1)%3,this.lastSwing=r,this.intent=null,this.energy(x);return}}if((Ir(n)||h||n.state==="attack"&&n.elapsed<.075)&&l==="KeyL"&&r-this.lastGuard>(r-this.lastDeflect<.6?.19:.4)&&(this.lastGuard=r,this.intent=null,this.releaseGuard=!1,yn(n,"parry",this.rules.deflect),n.yaw=o,this.emit("brace",n)),Ir(n)&&l==="KeyQ"){if(this.intent=null,this.wine>0&&n.hp<100){yn(n,"drink",.987),this.emit("drink",n);return}this.emit("note",this.wine?"\u6C14\u8840\u5DF2\u6EE1":"\u846B\u82A6\u7A7A\u4E86")}if(Ir(n)&&(e.guard&&n.state==="idle"&&yn(n,"guard"),this.focus||n.state!=="idle"?n.yaw+=ci(n.yaw,o)*xe(1,t*17):a>.1&&(n.yaw+=ci(n.yaw,c)*xe(1,t*18)),a>.05)){let d=(n.state==="idle"?5.34:2.6)*a;Gf(n,Ve(c)*d,Yn(c)*d,t)}}fatalDamage(){return Math.round([60,70,85,100][this.index]*this.rules.finisher)}ai(t){let{p:e,b:n,t:s,index:r}=this;if(n.state!=="idle")return;let o=this.dist,a=In(n.pos,e.pos),c=o>3.93;n.yaw+=ci(n.yaw,a)*xe(1,t*11),this.wait-=t;let l=Bx[r],u=this.chain.length?this.chain:l[this.next%l.length],h=qx[u[0]],f=h.range+h.step*.85-.13;if(this.wait<=0&&(o<=f||h.magic)){this.chain.length||(this.chain=u.slice(),this.next++),this.chain.shift(),Hf(n,{...h,wind:h.wind+this.rules.wind,lock:this.rules.lock},a),h.magic&&(this.danger=e.pos.clone(),this.emit("curse",this.danger)),this.wait=this.rules.rest+(this.chain.length?0:r===0?.55:r===1?.39:.3);return}if(this.wait>.71&&s<.65)return;let d=xe(.99,ue(-.65,(o-2.3)*.65)),p=o>f?.97:d,x=c?.13:this.wait>0?.79:.31,g=(this.next%2===0?1:-1)*x,m=this.meta.speed*(c?1.26:1);this.wait<-1.5&&o>f&&(m=ue(6.2,m)),Gf(n,(Ve(a)*p+Yn(a)*g)*m,(Yn(a)*p-Ve(a)*g)*m,t)}stagger(t){this.poise=xe(this.meta.break,this.poise+t),this.lastHit=this.t,this.poise>=this.meta.break&&this.b.state!=="broken"&&(yn(this.b,"broken",this.rules.broken),this.danger=null,this.chain=[],this.wait=.47,this.emit("break",this.b))}impact(t,e){let n=t.action,s=t===this.p,r=n.magic?this.danger:e.pos,o=n.magic?r.distanceTo(e.pos)>1.94:this.dist>n.range,a=!n.magic&&Lx(ci(t.yaw,In(t.pos,e.pos)))>(["heavy","swipe","reverse"].includes(n.pose)?1.48:.78);if(n.magic&&(this.emit("erupt",this.danger),this.danger=null),o||a||e.grace>0)return;let c=An(In(t.pos,e.pos));if(s){let l=this.index>=2&&e.state==="idle"&&this.t-this.lastHit<1.08&&!n.strong,u=l?3:n.damage;if(e.hp=ue(1,e.hp-u),l)e.clash=.194;else if(e.flash=.69,e.force.addScaledVector(c,n.strong?6.2:2.1),e.state!=="attack"&&e.state!=="broken"&&yn(e,"hurt",n.strong?.34:.173),this.index>=2&&this.rally>0){let f=xe(this.rally,n.strong?17:9);t.hp=xe(100,t.hp+f),this.rally-=f,this.emit("rally",t)}this.emit(l?"block":n.strong?"heavy":"hit",e,c);let h=(n===Au||n===Iu)&&this.t-this.lastHeavy<1.55;(n===Au||n===Iu)&&(this.lastHeavy=this.t),this.stagger(e.hp===1?1e3:n.counter?this.rules.riposte:h?13:n.breaks)}else{if(!n.danger&&(e.state==="parry"||e.state==="guard")){if(e.state==="parry"||this.rules.auto){this.stamina=xe(100,this.stamina+24),t.force.addScaledVector(c,-4.2),e.force.addScaledVector(c,1.5);let h=this.index>=1&&this.chain.length>0;this.lastDeflect=this.t,this.streak=this.t-this.prevClash<1.42+this.rules.rest+this.rules.wind?this.streak+1:1,this.prevClash=this.t,this.counterUntil=this.t+this.rules.counter,yn(t,"hurt",h?.21:.57),this.wait=(h?.017:.25)+this.rules.rest,e.clash=.235,t.clash=.24,this.emit("parry",t,c),this.stagger(this.rules.posture+xe(2,this.streak-1)*6);return}let u=Math.round(n.breaks*this.rules.guard);if(this.stamina>=u){e.clash=.13,this.energy(u),e.force.addScaledVector(c,4.1),this.emit("block",e,c),this.stagger(this.difficulty==="easy"?10:4);return}this.energy(0),this.stamina=0,this.emit("note","\u6C14\u7AED\u3000\xB7\u3000\u67B6\u52BF\u5DF2\u7834")}this.combo=0,this.counterUntil=-1;let l=Math.round(n.damage*this.rules.damage);e.hp=ue(0,e.hp-l),this.index>=2&&(this.rally=xe(100-e.hp,this.rally+l*.35),this.rallyTime=this.t+2.8),e.flash=.51,e.grace=.44,this.intent=null,yn(e,"hurt",n.strong?.52:.31),e.force.addScaledVector(c,n.strong?11:6),this.emit("hurt",e,c),e.hp<=0&&(yn(e,"dead"),this.end="lost",this.emit("lost",e))}}update(t,e){let{p:n,b:s}=this;if(this.t+=t,Df(n,s,t),Df(s,n,t),!this.end){for(let r of[n,s])r.elapsed>=r.duration&&(r===s&&r.state==="broken"&&(this.poise=0),yn(r,"idle"));if(this.control(t,e),n.state==="finish"){let r=this.dist;n.applied||(n.pos.lerp(s.pos.clone().addScaledVector(An(n.yaw),-(n.knife?1:1.61)),xe(1,t*14)),n.elapsed>.389&&(n.applied=!0,s.hp=ue(0,s.hp-this.fatalDamage()),this.poise=0,s.flash=.99,this.emit("fatal",s,An(n.yaw)),this.danger=null,s.hp<=0?(yn(s,this.index===0?"kneel":"dead"),this.end="won",this.emit("won",s)):(yn(s,"hurt",.91),s.force.addScaledVector(An(n.yaw),13.2))))}else{this.ai(t);for(let[o,a]of[[n,s],[s,n]])o.state==="attack"&&(!o.sounded&&o.elapsed>o.action.wind-.124&&(o.sounded=!0,this.emit("swing",o)),!o.applied&&o.elapsed>=o.action.wind&&(o.applied=!0,this.impact(o,a)));let r=this.dist;if(r<1.06&&n.state!=="dodge"){let o=An(In(n.pos,s.pos));n.pos.addScaledVector(o,(r-1.06)*.55),s.pos.addScaledVector(o,(1.06-r)*.45)}}for(let r of[n,s])r.pos.clampLength(0,9.48)}}};var Rr=i=>(i=we(i),i*i*(3-2*i)),_o=(i,t,e,n=.25)=>Rr((i-t)/n)*Rr((e-i)/n);function Bf(i,t){let e=-10,n=-10,s=-10,r=-10,o=0,a=!1,c=!1;function l(){e=n=s=r=-10,a=!1,c=!1,o=0,i.quiet(1)}function u(f,d,p){d.interlude||(f==="heal"&&d.index>=1&&(e=p,c||(t(["","\u9152\u662F\u51C9\u7684\u3002\u96EA\u600E\u4E48\u4E0D\u70EB\u4E86\uFF1F","\u65B9\u624D\u90A3\u4EBA\u5206\u660E\u5524\u6211\u6797\u51B2\u3002","\u90A3\u4EBA\u8170\u95F4\uFF0C\u600E\u4E48\u4E5F\u6709\u6211\u7684\u9152\u846B\u82A6\uFF1F"][d.index],1.87),c=!0)),f==="hurt"&&d.index>=1&&(p-s>6.7&&i.play("apparition",.48,.89),s=p),f==="parry"&&d.index===3&&p-n>5.1&&(n=p),f==="break"&&d.index===2&&p-r>8.5&&(r=p,i.play("apparition",.5,1.52)))}function h(f,d,p,x,g,m){let M=0,y=f.index===3;if(f.index>0){let S=_o(d-s,.05,2.08,.43);M=ue(S,_o(d-r,.14,1.03,.21)*.77),y&&(M=ue(M,_o((f.t+2.6)%10.13,5.9,7.97,.58)*.86)),f.danger&&(M=ue(M,.86*Rr(f.b.elapsed/.72)));let A=ue(_o(d-e,.01,3.17,.36),_o(d-n,.027,1.55,.156));if(A>.16&&(M=-A),f.interlude&&(M=-.78+.54*Ve(d*1.58)),y&&x>0&&(M=1-2*Rr((x-2.04)/.43)),g&&(M=.18*Ve(g.elapsed*2.23),g.count===3)){let T=g.lastTime;M=Rr((T-1.21)/1.09)-2*Rr((T-4.52)/.69),T>4.97&&!g.normal&&(g.normal=!0,t("\u5E99\u91CC\u53EA\u6709\u98CE\u3002\u795E\u50CF\u7684\u5634\uFF0C\u4ECE\u6765\u6CA1\u6709\u52A8\u8FC7\u3002",3.1))}}f.end&&(M=y?-.88:0),M=we(M,-1,1);let _=y&&!g&&(M<-.63||f.end==="won"&&f.b.elapsed>.455)&&x<=0;_!==a&&(a=_,_&&!f.end&&i.play("roll",.54,.62)),f.mirror=_,f.haunt=M,f.p.haunt=M;let E=ue(0,Math.abs(M)-.08);return o+=(E-o)*(1-Math.exp(-p*6)),i.quiet(1-.89*o),M}return{reset:l,event:u,update:h}}var{sin:Ht,cos:ee,abs:on,sqrt:$f,pow:yo,max:Un,min:Da,PI:ps,floor:ms}=Math,zn=ps*2,Or=i=>Da(1,Un(0,i)),je=i=>(i=Or(i),i*i*(3-2*i)),Ou=(i,t,e)=>new W(i,t,e);function kr(i){return()=>(i=1664525*i+1013904223>>>0)/4294967296}function Cu(i,t,e=!0){let n=new Xn(i,t,t);return n.wrapS=n.wrapT=Kn,n.generateMipmaps=!0,n.minFilter=xn,n.magFilter=Qe,n.anisotropy=4,n.needsUpdate=!0,e&&(n.colorSpace=ln),n}function vo(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Mr(n);return s.colorSpace=ln,s.anisotropy=4,s}function Fu(i){let t=Float32Array.from({length:65536},i);return(e,n,s=256)=>{let r=ms(e),o=ms(n),a=r&s-1,c=(o&s-1)*256,l=r+1&s-1,u=(o+1&s-1)*256,h=je(e-r),f=je(n-o);return(t[a+c]*(1-h)+t[c+l]*h)*(1-f)+(t[a+u]*(1-h)+t[u+l]*h)*f}}function Zx(){let t=kr(3376),e=Fu(t),n=new Uint8ClampedArray(1024*1024*4),s=new Uint8ClampedArray(1024*1024*4),r=new Float32Array(1024*1024),o=14,a=8,c=Array.from({length:o*a},t),l=Array.from({length:o},t);for(let u=0;u<1024;u++)for(let h=0;h<1024;h++){let f=u*1024+h,d=h/1024,p=u/1024,x=e(d*4,p*4,4),g=e(d*8,p*16,8),m=e(d*128,p*128,128)-.5,M=e(d*256,p*256,256)-.5,y=e(d*32,p*32,32)-.5,_=t()-.5,E=e(d*16+y*.45,p*128+x*5,16),S=.49*x+.22*g+.12*e(d*16,p*64,16)+.09*e(d*64,p*64,64)+.08*E+.075*y+.077*m+.052*M,A=je((S-.366)*6.5+_*.19),T=p*o+(y*.034+m*.021+M*.021+_*.01),v=(o+ms(T))%o,w=d*a+l[v]+(y*.019+m*.015+M*.014+_*.006),k=c[v*a+(a+ms(w))%a],L=on(w-Math.round(w))/a,N=on(T-Math.round(T))/o,G=Da(L,N),K=on(e(d*16,p*16,16)-.49+.042*m+.029*M+.018*_),q=Or((.023-K)*53)*Or((.58-k)*3.5),X=je(G*(311+154*m+110*M)),B=X*(.68+.32*je(G*118)),ft=(97+33*k+y*47+m*41+M*31+_*23)*(.48+.52*B)-q*51,Q=188+x*24+m*13+M*11+_*21+E*19,at=ft+(Q-ft)*A;n[4*f]=at-9+7*A,n[4*f+1]=at,n[4*f+2]=at+8,n[4*f+3]=98+A*125+16*_+30*g,r[f]=(X*1.03+.29*k-.33*q+.33*y+.11*M+.073*_)*(1-A)+A*(1.34+S*1.65+.058*_+.102*m+.077*M+E*.26)}for(let u=0;u<1024;u++)for(let h=0;h<1024;h++){let f=u*1024+h,d=(r[f+(h?-1:1023)]-r[f+(h<1023?1:-1023)])*.63,p=(r[f+(u?-1024:1024*1024-1024)]-r[f+(u<1023?1024:1024-1024*1024)])*.63,x=127.5/$f(d*d+p*p+1);s[4*f]=127.5+d*x,s[4*f+1]=127.5+p*x,s[4*f+2]=127.5+x,s[4*f+3]=255}return{map:Cu(new Uint8Array(n.buffer),1024),normalMap:Cu(new Uint8Array(s.buffer),1024,!1)}}function $x(i){let e=new Uint8ClampedArray(1048576),n=Fu(i);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=(r+s*512)*4,a=n(r/64,s/64,8),c=n(r/32,s/32,16),l=n(r/16,s/16,32),u=n(r/8,s/8,64),h=n(r/4,s/4,128),f=n(r/2,s/2,256),d=r+Ht(zn*r/128+4*a)*1.45+(a+.24*c+.166*l)*8,p=.44*n(d/4,s/64,8)+.29*n(d/2,s/32,16)+.27*n(d,s/16,32),x=i(),g=je((h*.44+f*.31+x*.25-.59)*9);e[o]=255*(.26*l+.25*u+.21*h+.13*f+.15*x)-g*28,e[o+1]=255*p,e[o+2]=255*(.39*a+.23*c+.13*l+.095*u+.072*h+.043*f+.04*x),e[o+3]=255*x}return Cu(new Uint8Array(e.buffer),512,!1)}function Zf(i,t=!1){let e=new He({vertexColors:!0,side:Se,roughness:t?.54:.82,metalness:t?.43:0,bumpMap:i,bumpScale:t?.41:1.04});return e.customProgramCacheKey=()=>t?"bronze-weathered":"stone-weathered",e.onBeforeCompile=n=>{n.vertexShader=`varying vec3 vGarden;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGarden=position;`),n.fragmentShader=`varying vec3 vGarden;
`+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 p=vGarden;
      vec2 uvWood=vec2(.7*p.x-.54*p.z, p.y*.76+p.z*.08);
      vec2 uvStone=vec2(.78*p.x+.39*p.z, .77*p.y-.69*p.z);
      vec4 grain=texture2D(bumpMap,uvStone*.84);
      vec4 broad=texture2D(bumpMap,uvStone*.128 + vec2(.21,.38));
      vec4 tree=texture2D(bumpMap,uvWood*.65);
      float moss=grain.r*.33+broad.b*.5+grain.b*.17;
      float grime=smoothstep(.52,.71,moss);
      float flecks=smoothstep(.35,.69,grain.r);
      float exposure=smoothstep(.12,.58,diffuseColor.r);
      float wood=smoothstep(.009,.044,diffuseColor.r-diffuseColor.b)*(1.-exposure);
      float snow=smoothstep(.46,.78,diffuseColor.b);
      float dust=grain.r*.85+grain.b*.6+grain.a*.31;
      float ao=.57+.43*smoothstep(.03,1.27,p.y);
      ao*=1.-.42*smoothstep(12.5,14.7,-p.z)*smoothstep(2.95,5.27,p.y)*(1.-smoothstep(5.31,5.92,p.y));
      ${t?`
        vec3 rust=vec3(.027,.073,.065);
        diffuseColor.rgb=mix(diffuseColor.rgb,rust,smoothstep(.476,.617,moss)*.91);
        diffuseColor.rgb*=.27+.74*dust-.138*grime;
        diffuseColor.rgb*=mix(.39,1.,smoothstep(0.,.007,abs(fract(p.y*26.)-.54)));
      `:`
        float peel=smoothstep(.573,.648, tree.g*.31+broad.b*.42+grain.b*.16+grain.r*.11);
        vec3 timber=mix(diffuseColor.rgb*.76,vec3(.145,.093,.061),peel);
        timber*=.21+tree.g*1.02+grain.g*.32+(grain.a-.5)*.21;
        timber*=1.-.52*smoothstep(.603,.75,tree.g*.72+grain.r*.28);
        vec3 rock=diffuseColor.rgb*(.28+.68*dust+.23*(broad.b-.5));
        rock*=mix(vec3(1.),vec3(.42,.48,.41),grime*(1.-snow));
        rock*=1.-.42*(1.-snow)*smoothstep(.622,.746,grain.r);
        rock=mix(rock,diffuseColor.rgb*(.69+grain.b*.44),snow*.81);
        float underRoof=smoothstep(12.64,13.94,-p.z)*(1.-smoothstep(3.07,3.43,p.y))*smoothstep(6.3,7.2,abs(p.x));
        rock*=1.-underRoof*(.15+.49*smoothstep(1.1,3.21,p.y)+.29*smoothstep(.51,.67,tree.g*.55+grain.b*.45));
        float landing=1.-smoothstep(3.0,3.34,abs(p.x));
        float stair=1.-smoothstep(.0,.132,abs(mod(13.18+p.z,.454)));
        float nearStep=smoothstep(9.98,10.05,-p.z)*(1.-smoothstep(13.15,13.24,-p.z));
        rock*=1.-nearStep*landing*stair*.51;
        diffuseColor.rgb=mix(rock,timber,wood)*ao;
      `}
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.29*(broad.r-.59)+.27*(grain.r-.5),.32,.97);
    `)},e}function ku(){let i=[],t=[],e=[],n=[],s=new Map,r=0,o=0,a=1,c=0;function l(M=0,y=0,_=0){r=M,o=y,a=ee(_),c=Ht(_)}function u(M,y,_,E,S=1){let A=s.get(E);return A||(A=new Dt(E),s.set(E,A)),t.push(A.r*S,A.g*S,A.b*S),e.push((M*.83-_*.59)*.62,(y+_*.78+M*.08)*.62),i.push(r+M*a+_*c,y,o+_*a-M*c),i.length/3-1}function h(M,y,_,E,S,A=1){let T=u(...M,S,A);u(...y,S,A),u(..._,S,A),u(...E,S,A),n.push(T,T+1,T+2,T,T+2,T+3)}function f(M,y,_,E,S,A,T,v=1,w=0){let k=ee(w)*E*.5,L=-Ht(w)*E*.5,N=Ht(w)*A*.5,G=ee(w)*A*.5,K=[];for(let X of[-1,1])for(let B of[-1,1])for(let lt of[-1,1])K.push([M+k*lt+N*B,y+S*.5*X,_+L*lt+G*B]);let q=(X,B,lt,ft,Q)=>h(K[X],K[B],K[lt],K[ft],T,v*Q);q(0,2,6,4,.9),q(3,1,5,7,.9),q(1,0,4,5,1),q(2,3,7,6,1),q(6,7,5,4,1.08),q(0,1,3,2,.63)}function d(M,y,_,E,S,A=8,T=1,v=!1){let w=Ou(y[0]-M[0],y[1]-M[1],y[2]-M[2]).normalize(),k=Ou(0,on(w.y)>.98?0:1,on(w.y)>.98?1:0).cross(w).normalize(),L=new W().crossVectors(w,k),N=i.length/3;for(let G=0;G<A;G++){let K=zn*G/A,q=ee(K)*k.x+Ht(K)*L.x,X=ee(K)*k.y+Ht(K)*L.y,B=ee(K)*k.z+Ht(K)*L.z;u(M[0]+_*q,M[1]+_*X,M[2]+_*B,S,T*.93),u(y[0]+E*q,y[1]+E*X,y[2]+E*B,S,T);let lt=N+G*2,ft=G<A-1?lt+2:N;n.push(lt,ft,ft+1,ft+1,lt+1,lt),v&&G>0&&G<A-1&&n.push(N,ft,lt,N+1,lt+1,ft+1)}}let p=(M,y,_,E,S,A,T,v=10,w=1)=>d([M,y,_],[M,y+E,_],S,A,T,v,w,!0),x=[0,1,2].map(M=>{let _=new Ca(1,M).attributes.position,E=[],S=[],A=new Map;for(let T=0;T<_.count;T++){let v=_.getX(T),w=_.getY(T),k=_.getZ(T),L=[v,w,k].join();A.has(L)||(A.set(L,S.length),S.push([v,w,k])),E.push(A.get(L))}return{pts:S,idx:E}});function g(M,y,_,E,S,A,T,v=1,w=0,k=0){let{pts:L,idx:N}=x[w],G=i.length/3,K=ee(k),q=Ht(k),X=M*14.43+_*7.61+y*2.91,B=Un(E,S,A)>.23?w===2?.037:.109:.022;for(let[lt,ft,Q]of L){let at=1+B*(Ht(lt*7.36+Q*5.17+X)*.79+ee(ft*5.49+X)*.64);u(M+(lt*E*K-ft*S*q)*at,y+(lt*E*q+ft*S*K)*at,_+Q*A*at,T,v*(.78+ft*.29))}for(let lt of N)n.push(G+lt)}function m(M,y,_=!0){let E=new de;E.setAttribute("position",new Kt(i,3)),E.setAttribute("color",new Kt(t,3)),E.setAttribute("uv",new Kt(e,2)),E.setIndex(n),E.computeVertexNormals(),i.length=t.length=e.length=n.length=0,s.clear();let S=new oe(E,y);return S.receiveShadow=_,S.castShadow=!1,S.frustumCulled=!1,M.add(S),S}return{at:l,vertex:u,box:f,quad:h,rod:d,column:p,rock:g,build:m}}function Kf(i){let t=kr(108),e=(I,P)=>I+(P-I)*t(),n=Fu(t),s=$x(kr(17468)),r=ku(),o=ku(),a=ku(),{box:c,rod:l,quad:u,column:h,rock:f}=r,d=7172467,p=7830657,x=9870242,g=4540758,m=5318947,M=8861482,y=2367264,_=3619140,E=12621401,S=15134712,A=16776439,T=new un(48,48,126,126);T.rotateX(-ps/2);let v=T.attributes.position,w=T.attributes.uv,k=[];function L(I,P){let z=Math.hypot(I,P),C=Or((z-9.92)/2.2)*je((P+11.6)*.9+Un(0,on(I)-3)),H=.53*n(I*.56+1,P*.71)+.28*n(I*.95,P*1.3)+.19*n(I*2.1,P*3.6);return C*Un(.04,H)*(.65+Or((z-15)*.4))}for(let I=0;I<v.count;I++){let P=v.getX(I),z=v.getZ(I),C=Math.hypot(P,z),H=L(P,z);v.setY(I,H-.008),w.setXY(I,(P+6)/12,(-z+6)/12);let it=(.8+.35*n(P*.29,z*.37))*(1-.4*je((C-9.8)/6))*(1-.6*je((-z-9.8)*.7)),O=je((C-9.41)/.71),V=je(1-on(C-10.09)*1.85),D=je(1-Un(0,on(P)-.41)*1.4-Un(0,z+9.81)*1.44),tt=je(.98-(z+9.86)*.45-Un(0,on(P)-3.03)*.56),dt=1-.28*V-.46*D-.35*tt,st=je((-P-z-13)*.134)*je(1-on(P-z)*.084)+je((z+.37*P-10.54)*.143);it*=Un(.1,dt),k.push(it*(1+.55*st),it*(1-.1*st),it*(1-.37*st+.05*O))}T.setAttribute("color",new Kt(k,3)),T.computeVertexNormals();let N=new He({...Zx(),roughness:.73,vertexColors:!0});N.onBeforeCompile=I=>{I.uniforms.frost={value:s},I.fragmentShader=`uniform sampler2D frost;
`+I.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec4 iceGrain=texture2D(frost,vMapUv*vec2(3.382,7.277));
      vec4 patches=texture2D(frost,vMapUv*.749);
      vec4 crystals=texture2D(frost,vMapUv*14.441+patches.r*.001);
      float veil=smoothstep(.46,.75,patches.b*.68+iceGrain.b*.21+iceGrain.r*.11);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.666,.702,.76),veil*.39);
      diffuseColor.rgb*=.688+iceGrain.r*.38+iceGrain.b*.16+crystals.a*.09;
      diffuseColor.a=1.;
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(sampledDiffuseColor.a*.77+patches.b*.37+crystals.r*.11-.087,.31,.98);
    `)};let G=new oe(T,N);G.receiveShadow=!0,i.add(G);let K=vo(128,128,I=>{let P=I.createRadialGradient(64,64,0,64,64,63);for(let[z,C]of[[0,1],[.12,.71],[.32,.31],[.62,.085],[1,0]])P.addColorStop(z,"rgba(255,255,255,"+C+")");I.fillStyle=P,I.fillRect(0,0,128,128)}),q=[],X=kr(8319);function B(I,P,z,C,H,it,O,V=!1){let D=new hs({map:K,blending:Hn,color:it,transparent:!0,depthWrite:!1,opacity:O,toneMapped:!1}),tt=new Os(D);return tt.position.set(I,P,z),tt.scale.set(C,H,1),i.add(tt),q.push({mat:D,opacity:O,incense:V}),tt}let lt=new rn({map:K,color:526606,transparent:!0,opacity:.93,depthWrite:!1}),ft=new fs(new un(1,1),lt,36);ft.count=0,i.add(ft);function Q(I,P,z,C,H){let it=new Me().makeRotationX(-ps/2).scale(Ou(C,H,1)).setPosition(I,P,z);ft.setMatrixAt(ft.count++,it)}let at=[];function xt(I,P,z,C,H=!1){h(I,P+.4*C,z,.6*C,.018*C,.018*C,y,6);for(let it of[-1,1])h(I,P+it*.367*C,z,.065*C,.24*C,.24*C,y,12),a.column(I,P+(it*.366-.025)*C,z,.025*C,.22*C,.22*C,E,12);for(let it=-5;it<5;it++){let O=it*.072,V=(it+1)*.072,D=dt=>.307-.919*dt*dt,tt=[16738350,16736552,16732449,16726551,16722708][ms(on(it+.5))];o.column(I,P+O*C,z,.072*C,D(O)*C,D(V)*C,tt,16),it!==-5&&o.column(I,P+O*C,z,.006*C,(D(O)+.004)*C,(D(O)+.004)*C,8134927,16);for(let dt=0;dt<8;dt++){let st=dt*zn/8,mt=It=>[I+ee(st)*D(It)*C,P+It*C,z+Ht(st)*D(It)*C];l(mt(O),mt(V),.008*C,.008*C,m,4)}}h(I,P-.72*C,z,.33*C,.046*C,.026*C,8987415,8);for(let it=0;it<15;it++){let O=zn*it/15,V=.64+X()*.259;l([I+Ht(O)*.024*C,P-.548*C,z+ee(O)*.024*C],[I+(.039+Ht(O)*.067)*C,P-V*C,z+ee(O)*.055*C],.009*C,.003*C,it%3?9249566:11946535,4)}if(a.column(I,P-.57*C,z,.07*C,.055*C,.055*C,E,8),B(I,P,z+.275*C,2.77*C,3.01*C,16730387,.77),B(I,P,z+.32*C,.77*C,.96*C,16760150,.93),H){let it=new br(16741933,21,8,1.8);it.position.set(I,P-.35,z+.12),i.add(it),at.push(it)}}c(0,.52,-17.5,14,1.18,8.84,g),c(0,1.09,-17.5,14.32,.2,9.13,x),c(0,1.21,-17.5,14.36,.08,9.26,S);for(let I=0;I<7;I++){let P=I*.178,z=-10.23-I*.454;for(let C=-2;C<=2;C++){c(C*1.16,P+.081,z,1.153,.17,.46,p,e(.76,1)),c(C*1.16,P+.166,z,1.156,.037,.457,S,e(.79,.965));let H=C*1.16+(X()-.5)*.88;f(H,P+.177,z-.126,.15+X()*.47,.018+.056*X(),.117,S,.95,1),on(C)===2&&(f(C*1.33,P+.17,z,.317,.092,.247,S,.93,1),f(C*1.416,P+.212,z-.125,.159,.111,.158,S,.88,1))}}for(let I of[-1,1]){let P=I*3.06;l([P,.12,-9.99],[P,1.38,-13.18],.275,.275,p,4,1,!0),l([P,.345,-9.99],[P,1.606,-13.18],.114,.114,S,6);for(let H=0;H<3;H++){let it=H*.61,O=-10.26-H*1.54;c(P,it+.41,O,.34,.79,.34,x),c(P,it+.81,O,.43,.12,.43,p),h(P,it+.87,O,.25,.2,.09,x,8),f(P,it+1.12,O,.19,.11,.18,S)}}c(0,3.36,-18,13,4.35,6.52,y);for(let I=-9;I<=9;I++)c(.678*I,3.25,-14.64,.665,3.96,.18,m,.7+.23*t());for(let I of[-1,1]){let P=I*1.005;c(P,2.951,-14.48,1.99,3.54,.19,3875615);for(let C=-3;C<=3;C++)c(P+C*.263,2.984,-14.36,.249,3.24,.076,7879725,e(.6,1));for(let C of[1.43,1.95,3.65,4.45]){c(P,C,-14.27,1.95,.16,.098,y);for(let H=-3;H<=3;H++)a.rock(P+H*.247,C,-14.197,.044,.044,.038,E)}for(let C of[-.87,.87])c(P+C,2.95,-14.28,.1,3.05,.1,y);let z=I*.37;a.rock(z,2.95,-14.19,.206,.23,.092,E,1,1),a.rock(z,2.94,-14.095,.114,.135,.074,9594418);for(let C=0;C<16;C++){let H=it=>[z+.133*ee(it),2.765+.133*Ht(it),-14];a.rod(H(C*ps/8),H((C+1)*ps/8),.024,.024,E,6)}c(I*2,3.02,-14.385,.18,3.61,.27,M);for(let C=0;C<3;C++){let H=I*(2.93+C*1.34);c(H,3.25,-14.354,1.22,2.31,.165,y),o.box(H,3.25,-14.254,1.09,2.1,.075,7090976,.65);for(let it=-3;it<=3;it++)c(H+.154*it,3.25,-14.15,.044,2.18,.09,y);for(let it=-4;it<=4;it++)c(H,3.25+.23*it,-14.12,1.14,.06,.065,y);for(let it of[2.185,4.32])c(H,it,-14.1,1.29,.122,.17,M)}xt(I*2.8,4.25,-12.98,1.35,!0)}for(let I of[-6.35,-4.21,-2.16,2.16,4.21,6.35]){h(I,1.215,-13.55,.176,.358,.291,x,8),h(I,1.392,-13.55,.166,.261,.31,p,12),h(I,1.55,-13.55,3.55,.195,.162,M,20,.82),Q(I,1.254,-13.55,1.89,1.36);for(let z of[1.67,1.87,4.57,4.77,4.94])h(I,z,-13.55,.088,.21,.206,y,12),a.column(I,z+.041,-13.55,.021,.214,.214,E,12);for(let z=0;z<3;z++){let C=4.89+z*.2;c(I,C,-13.55,.53+z*.49,.145,.344,m),c(I,C+.075,-13.55,.24,.17,.83+z*.49,M);for(let H of[-1,1])c(I+H*(.25+.232*z),C+.12,-13.55,.25,.135,.417,3821648),c(I+H*(.25+.232*z),C+.2,-13.55,.281,.065,.45,E,.54),c(I,C+.16,-13.55+H*(.34+z*.245),.277,.175,.24,3821648)}}for(let I of[-14.47,-13.55,-12.67])c(0,5.37,I,14,.36,.26,4989984),c(0,5.294,I+.12,14,.052,.033,E,.55);c(0,5.6,-17.5,14.8,.22,9.91,y),c(0,4.944,-12.593,3.27,1,.15,1974307);for(let I of[4.478,5.41])a.box(0,I,-12.51,3.23,.059,.04,E);for(let I of[-1.58,1.58])a.box(I,4.944,-12.51,.065,.977,.04,E);let j=vo(768,256,(I,P,z)=>{I.textAlign="center",I.textBaseline="middle",I.font='bold 174px "Kaiti SC","STKaiti","KaiTi","Songti SC",serif',I.fillStyle="#ebc780";for(let C=0;C<3;C++)I.fillText("\u5EDF\u795E\u5C71"[C],145+C*238,z*.57);I.globalCompositeOperation="destination-out";for(let C=0;C<3700;C++)I.fillRect(X()*P,X()*z,.35+2*X(),.3+3*X())}),ut=new oe(new un(3.03,.905),new rn({map:j,color:11178611,transparent:!0,depthWrite:!1}));ut.position.set(0,4.944,-12.48),i.add(ut);let St=vo(128,512,I=>{let P=kr(67);I.fillStyle="#bb9e66",I.fillRect(0,0,128,512),I.strokeStyle="#71271d",I.lineWidth=3,I.strokeRect(8,8,112,496),I.lineWidth=5;for(let z=0;z<3;z++)I.beginPath(),I.moveTo(18,56+z*19),I.lineTo(63,30+z*18),I.lineTo(108,56+z*19),I.stroke();I.beginPath(),I.moveTo(65,61),I.lineTo(57,437),I.stroke();for(let z=0;z<14;z++){let C=117+z*19;I.beginPath(),I.moveTo(27+P()*14,C+14),I.lineTo(81+P()*23,C-17),I.lineTo(67,C+12),I.stroke()}I.strokeRect(36,412,55,58),I.fillStyle="#7a251c",I.font="bold 39px serif",I.fillText("\u93AE",43,456),I.globalCompositeOperation="destination-out";for(let z=0;z<460;z++)I.fillRect(P()*128,P()*512,1+P()*2,1+P()*5);for(let z=0;z<19;z++)I.fillRect(P()*128,494+P()*20,4+P()*7,24)}),gt=new He({map:St,roughness:.96,alphaTest:.35,emissiveMap:St,emissive:15741459,emissiveIntensity:0});for(let I of[-1,1]){let P=new oe(new un(.154,.684),gt);P.position.set(I*1.537,3.196,-14.29),P.rotation.z=I*.17,i.add(P)}function Et(I,P,z,C,H,it,O){let V=z/8.8,D=.64*z,tt=O?32:14,dt=O?10:5,st=(mt,It,Lt,Ct=0)=>[I+mt*(D+(z-D)*It),H+it*yo(1-It,1.7)+V*(yo(on(mt),5.2)*(.47+.66*It*It)+.33*yo(on(mt),15)*It)+Ct,P+Lt*It*C];for(let mt of[-1,1]){for(let It=-tt;It<tt;It++){let Lt=It/tt,Ct=(It+1)/tt,Yt=(Lt+Ct)*.5;for(let Jt=0;Jt<dt;Jt++){let ye=Jt/dt,Ee=(Jt+1)/dt,ge=n((It+tt)*.22,.37*Jt+2*mt),Mn=ge>.25||Jt===dt-1,Cn=Mn?S:11646654,wn=.078*V;u(st(Lt,ye,mt,wn),st(Ct,ye,mt,wn),st(Ct,Ee,mt,wn),st(Lt,Ee,mt,wn),Cn,.78+ge*.27),l(st(Lt,ye,mt),st(Lt,Ee,mt),.12*V,.12*V,Mn?11253699:_,5),O&&Jt<dt-1&&t()<.29&&l(st(Lt,ye,mt,.119),st(Lt,Ee,mt,.119),.037,.04,A,4)}let Vt=st(Yt,1,mt),me=st(Lt,1,mt),le=st(Ct,1,mt),Ft=(Jt,ye,Ee)=>[Jt[0],Jt[1]+ye*V,Jt[2]+Ee*mt*V];u(Ft(me,0,0),Ft(le,0,0),Ft(le,-.295,0),Ft(me,-.295,0),_),u(Ft(me,-.295,0),Ft(le,-.295,0),Ft(le,-.32,-1.47),Ft(me,-.32,-1.47),m,.8),l(Ft(Vt,-.116,.18),Ft(Vt,-.116,-.27),.134*V,.116*V,g,10,1,!0),l(Ft(Vt,-.116,.185),Ft(Vt,-.116,.195),.081*V,.069*V,_,7,1,!0),l(Ft(me,.063,.026),Ft(le,.063,.026),.1*V,.094*V,S,6),l(Ft(me,-.26,.013),Ft(le,-.26,.013),.05*V,.05*V,y,5),O&&(l(Ft(Vt,-.385,-.022),Ft(Vt,-.514,-1.65),.081,.09,M,7,.9,!0),mt>0&&t()<.52&&l(Ft(Vt,-.025,.168),Ft(Vt,e(-.74,-.19),.17),e(.015,.048),.001,11981798,5))}for(let It of[-1,1]){let Lt=(Vt,me,le=0)=>{let Ft=st(It,me,mt,le);return Ft[2]=P+(Ft[2]-P)*Vt,Ft[1]-=V*(1-Vt*Vt)*(.46+.83*me*me),Ft};for(let Vt=0;Vt<dt;Vt++){let me=Vt/dt,le=(Vt+1)/dt,Ft=st(It,me,mt),Jt=st(It,le,mt);for(let ye=0;ye<8;ye++){let Ee=ye/8,ge=(ye+1)/8;u(Lt(Ee,me),Lt(ge,me),Lt(ge,le),Lt(Ee,le),S,e(.75,1)),Vt===dt-1&&l(Lt(Ee,le),Lt(ge,le),.13*V,.13*V,_,6)}l(Ft,Jt,.19*V,.19*V,_,8),l(st(It,me,mt,.16*V),st(It,le,mt,.16*V),.097*V,.097*V,S,6)}let Ct=st(It,1,mt),Yt=(Vt,me,le)=>[Ct[0]+Vt*It*V,Ct[1]+me*V,Ct[2]+le*mt*V];if(l(Yt(-.14,-.15,-.16),Yt(.16,.19,.2),.225*V,.095*V,_,8),l(Yt(.16,.19,.2),Yt(.26,.55,.21),.095*V,.006*V,_,6),O){let Vt=Yt(-.055,-.18,-.15);h(Vt[0],Vt[1]-.54,Vt[2],.42,.016,.016,y,5),a.column(Vt[0],Vt[1]-.77,Vt[2],.236,.15,.075,E,8),a.rock(Vt[0],Vt[1]-.8,Vt[2],.05,.071,.05,E)}}}for(let mt=-tt;mt<tt;mt++){let It=mt/tt,Lt=(mt+1)/tt;l(st(It,0,1),st(Lt,0,1),.26*V,.26*V,_,8),l(st(It,0,1,.24*V),st(Lt,0,1,.24*V),.139*V,.139*V,S,7)}for(let mt of[-1,1]){let It=I+mt*D,Lt=H+it+.5*V,Ct=(Yt,Vt)=>[It+mt*Yt*V,Lt+V*Vt,P];if(l(Ct(-.33,.04),Ct(.14,.31),.3*V,.22*V,_,8),l(Ct(.14,.31),Ct(.22,.82),.23*V,.14*V,_,8),l(Ct(.22,.82),Ct(-.02,1.05),.14*V,.006*V,g,6),f(...Ct(-.08,.29),.23*V,.13*V,.16*V,S),O)for(let Yt=0;Yt<3;Yt++){let Vt=st(mt,.28+Yt*.17,1,.18);f(...Vt,.12,.21,.126,_),f(Vt[0]+mt*.06,Vt[1]+.21,Vt[2]+.04,.118,.118,.114,S)}}}Et(0,-17.47,8.83,5.82,5.89,2.59,!0);for(let I of[-1,1]){let P=I*10.31;c(P,1.645,-17.27,7.33,3.49,4.74,m),c(P,1.581,-14.88,7.42,3.548,.16,9208959);for(let z=0;z<5;z++)h(P+1.74*(z-2),.35,-14.66,3.26,.14,.131,M,8);c(P,3.218,-14.64,7.25,.261,.236,y),c(P,.5,-14.689,7.25,1,.355,g),Et(P,-17.1,4.45,3.86,3.52,1.19,!1),xt(I*9.09,2.65,-13.59,.82)}let ot=[];function _t(I,P,z){r.at(I,P,z*-.23),a.at(I,P,z*-.23),Q(I,.921,P,2.37,1.7),c(0,.315,0,1.37,.656,1.31,g),c(0,.73,0,1.49,.204,1.408,x),c(0,.866,0,1.51,.103,1.425,S),c(0,.425,.668,1.11,.338,.063,p),f(0,.425,.701,.234,.151,.064,x);for(let C of[-1,1]){f(.296*C,1.21,-.165,.31,.412,.395,p,.88,1),f(.252*C,1.123,.341,.132,.42,.131,x,.8,1),f(.252*C,.977,.459,.215,.128,.23,p,1,1);for(let H=-1;H<=1;H++)f(.252*C+.09*H,.946,.618,.075,.085,.11,x,.9);for(let H=0;H<3;H++)f(C*(.37+.024*H),1.49+.21*H,.282,.155,.196,.185,p,e(.71,.95),1)}f(0,1.387,-.068,.43,.648,.533,p,.9,1),f(0,1.793,.306,.46,.423,.427,p,.98,2),f(0,1.651,.674,.238,.158,.145,2104867,.65,1),f(0,1.538,.643,.206,.067,.185,p,.9,1),f(0,1.721,.697,.135,.072,.17,g,1,1),f(0,1.797,.71,.081,.108,.092,x,.95,1),f(0,1.317,.425,.095,.097,.076,g,1,1),a.rock(0,1.263,.48,.086,.086,.075,E,.68,1);for(let C=0;C<13;C++){let H=ps*C/12,it=.449*ee(H),O=1.715+.461*Ht(H),V=.094+.016*ee(H*6.29);f(it,O,.425,V*1.24,V*1.21,V*1.16,g,1,1);for(let D=0;D<11;D++){let tt=dt=>[it+ee(dt*.77)*V*.081*dt,O+Ht(dt*.77)*V*.081*dt,.532-.031*dt/10];l(tt(D),tt(D+1),.024,.024,x,5,.89)}C>=3&&C<10&&f(it,O+.091,.406,V*1.24,V*.666,V,S,.86,1)}for(let C of[-1,1]){f(C*.128,1.721,.719,.135,.062,.113,p,.98,1,C*.224),f(C*.071,1.743,.852,.035,.02,.019,y,.68,1),l([C*.157,1.71,.808],[C*.134,1.582,.843],.036,.008,x,7,.94);for(let O=0;O<2;O++)l([C*(.025+O*.045),1.69,.803],[C*(.025+O*.045),1.63,.826],.021,.013,p,6);f(C*.186,1.847,.679,.119,.073,.061,y,.56,1,C*.19),f(C*.184,1.841,.718,.068,.059,.04,g,.95,1),f(C*.209,1.934,.637,.185,.059,.102,p,.95,2,C*.41),f(C*.269,1.773,.61,.104,.058,.086,x,.96,1,C*.46);let H=z*-.23,it=B(I+C*.185*ee(H)+.768*Ht(H),1.846,P+.768*ee(H)-C*.185*Ht(H),.249,.109,16726291,0);ot.push(it);for(let O=0;O<5;O++){let V=O*.098;l([C*(.075+V*.51),1.373+V*.24,.419],[C*(.152+V*.56),1.429+V*.217,.41],.039,.038,x,5,.71)}f(C*.38,2.035,.268,.104,.17,.152,x),f(C*.252,2.098,.421,.158,.11,.162,S),f(C*.29,1.43,-.208,.249,.152,.314,S)}f(0,2.205,.305,.411,.127,.351,S,1,2),f(0,1.728,-.256,.356,.116,.291,S),r.at(),a.at()}_t(-4.5,-11.71,-1),_t(4.5,-11.71,1);let pt=-10.06;c(0,.097,pt,1.291,.23,1.036,g),c(0,.224,pt,1.366,.08,1.103,x),c(0,.273,pt,1.381,.035,1.105,S),Q(0,.291,pt,1.777,1.639),Q(0,.002,pt,2.691,1.994);let Wt=5599593;for(let I=0;I<3;I++){let P=zn*I/3;a.rod([.358*Ht(P),.28,pt+.358*ee(P)],[.271*Ht(P),.543,pt+.271*ee(P)],.057,.091,Wt),a.rock(.354*Ht(P),.325,pt+.354*ee(P),.071,.051,.07,E,.66,1),Q(.354*Ht(P),.292,pt+.354*ee(P),.386,.35)}for(let[I,P,z,C,H]of[[.47,.071,.219,.288,E],[.54,.106,.307,.431,Wt],[.646,.182,.43,.484,Wt],[.671,.027,.452,.464,E],[.828,.07,.484,.424,9464903],[.898,.033,.421,.41,Wt],[.931,.066,.511,.522,E],[.996,.017,.43,.431,5325115]])a.column(0,I,pt,P,z,C,H,48);for(let I=0;I<28;I++){let P=I*zn/28,z=C=>{let H=.596+.041*ee((C-P)*28),it=.307+.124*(H-.54)/.106;return[it*Ht(C),H,pt+it*ee(C)]};for(let C=0;C<5;C++)a.rod(z(P+C*.045),z(P+(C+1)*.045),.007,.007,E,4,.74)}for(let I of[-1,1]){let P=z=>[I*(.455+.215*ee(z)),.865+.228*Ht(z),pt];for(let z=-9;z<8;z++)a.rod(P(z*.195),P((z+1)*.195),.038,.041,E,10);a.rod(P(1.56),[I*.469,.974,pt],.042,.062,E,10),a.rock(I*.457,1.09,pt,.045,.046,.047,E,.85,1),a.rock(I*.643,.999,pt,.082,.076,.077,Wt,.93,1),a.rock(I*.682,1.026,pt+.014,.033,.033,.063,E,.81,1)}for(let I=0;I<16;I++){let P=I*ps/8;a.rock(.467*Ht(P),.767,pt+.467*ee(P),.028,.039,.028,E,.82,1);for(let z of[-1,1]){let C=H=>[.466*Ht(H),.748+.027*Ht((H-P)*16),pt+.466*ee(H)];for(let H=1;H<4;H++)a.rod(C(P+H*.05*z),C(P+(H+1)*.05*z),.006,.006,E,4,.68)}}for(let I=0;I<56;I++){let P=zn*X(),z=.389*$f(X()),C=Ht(P)*z,H=pt+ee(P)*z;f(C,1.013,H,.027+X()*.048,.007+X()*.011,.033,7827562,.68+X()*.36),I<7&&l([C,1.015,H],[C+.056,1.031+.043*X(),H],.007,.008,4007713,5)}let J=[];for(let I of[-1,1])for(let P=0;P<3;P++){let z=I*(.604-.104*P),C=pt+.335+.08*P,H=[.247,.126,.169][P]*(.81+.32*X()),it=H+.293;h(z,.291,C,H,.037,.031,9839889,13),h(z,it,C,.017,.026,.027,15118448,9),f(z,.297,C,.062,.016,.053,8003093,.89,1),Q(z,.293,C,.271,.224);for(let V=0;V<4;V++){let D=2.28*V+C*41;l([z+.031*ee(D),it,C+.031*Ht(D)],[z+.034*ee(D),it-H*(.24+.51*on(ee(D))),C+.034*Ht(D)],.009,.004,11285276,5)}l([z,it,C],[z+.006,it+.045,C],.005,.003,y,5);let O=B(z,it+.047,C,.082,.168,16771998,1.35);B(z,it+.051,C,.435,.475,16736784,.93),B(z,.318,C,.284,.144,16730385,.59),J.push({flare:O,x:z})}for(let I=-1;I<=1;I++){let P=I*.085,z=1.435-.055*on(I);l([I*.058,.995,pt],[P,z,pt],.013,.011,M,6),o.column(P,z,pt,.019,.013,.011,16747571,6),B(P,z,pt+.016,.19,.19,16737310,.67,!0)}B(0,1.13,pt+.251,1.465,1.64,16747299,.21,!0);let U=new de,Nt=new Be(new Float32Array(306),3);U.setAttribute("position",Nt);let Mt=new Wi(U,new ds({map:K,size:.196,color:12307922,transparent:!0,opacity:.165,blending:Hn,depthWrite:!1}));Mt.frustumCulled=!1,i.add(Mt);for(let I=0;I<68;I++){let P=I*zn/68;if(ee(P)<-.93||t()<.115)continue;let z=10.12*Ht(P),C=10.12*ee(P);c(z,.012,C,.913,.145,.598,x,e(.53,.97),P);let H=e(.09,.41);t()<.68&&f(z,.077,C,H,.06,H*.62,S)}function kt(I,P,z,C,H=0){let it=z*Ht(I),O=z*ee(I);if(r.at(it,O,I),c(0,.54+H,0,P,1.22,.842,g),C){c(0,1.533+H,0,P,1.971,.694,d);for(let V=0;V<2;V++)for(let D=-2;D<3;D++)c(D*P*.195+V*.163,1.21+V*.186+H,-.355,P*.183,.17,.025,g,e(.83,1.44));c(0,2.617+H,0,P,.146,.87,m);for(let V of[-1,1]){u([-P*.5,2.73+H,0],[P*.5,2.73+H,0],[P*.5,2.491+H,V*.726],[-P*.5,2.491+H,V*.726],_),u([-P*.5,2.836+H,0],[P*.5,2.836+H,0],[P*.5,2.59+H,V*.734],[-P*.5,2.59+H,V*.734],S);for(let D=0;D<12;D++){let tt=P*(D/12-.5);l([tt,2.791+H,0],[tt,2.475+H,V*.765],.08,.1,_,5,1,!0)}}c(0,2.836+H,0,P,.13,.164,S),c(-P*.47,1.474+H,0,.394,2.446,.826,p)}else{c(0,1.11+H,0,P,.136,.95,x),c(0,1.203+H,0,P,.078,.95,S);for(let V=0;V<3;V++)f(e(-P*.34,P*.34),1.235+H,0,e(.26,.58),e(.076,.198),.44,S)}r.at()}for(let I=-16;I<=16;I++){let P=I*zn/42,z=I>=7&&I<=15||I>=-6&&I<1;I===-10||I===-11||I===-9||I===4||I===5||kt(P,2.836,17.68,z,z?0:e(-.54,.21))}for(let I of[-2.153,-1.05,-.075,.815,1.984,2.305]){let P=16.62*Ht(I),z=16.62*ee(I);c(P,.648,z,.436,1.614,.45,p),c(P,1.457,z,.842,.162,.82,g),o.box(P,1.789,z,.504,.574,.495,16746797);for(let C of[-1,1])for(let H of[-1,1])c(P+C*.263,1.796,z+H*.26,.092,.586,.09,g);h(P,2.064,z,.214,.748,.247,g,4),h(P,2.133,z,.243,.751,.192,S,4),f(P,2.384,z,.17,.214,.171,x),B(P-Ht(I)*.327,1.786,z-ee(I)*.327,2.53,2.63,16742948,.645)}for(let I=0;I<142;I++){let P=e(-2.5,2.5),z=e(11.4,17),C=Ht(P)*z,H=ee(P)*z,it=e(.3,.86),O=L(C,H)-it*.104,V=.71+.68*X(),D=.62+.39*X(),tt=(X()-.5)*.41,dt=it>.55&&z<15?1:0;if(f(C,O,H,it*V,it*.76,it*D,g,e(.66,1.25),dt,tt),f(C-.049,O+it*.29,H-.038,it*V*.94,it*.537,it*D*.924,S,e(.86,1.04),dt,tt),I%4===1){let st=C-.21*it,mt=H-.46*it;for(let It=0;It<17;It++){let Lt=st+.37*(X()-.5),Ct=mt+.37*(X()-.5),Yt=.31+X()*.65,Vt=L(Lt,Ct)-.083,me=[Lt-Yt*.28,Vt+Yt,Ct+.027],le=[Lt-Yt*.075,Vt+Yt*.66,Ct];l([Lt,Vt,Ct],le,.011,.007,5585960,3),l(le,me,.009,.001,8613970,3),It%3===0&&l(le,[Lt+Yt*.129,Vt+Yt*.794,Ct-.085],.008,.001,4862242,3)}}if(t()<.33)for(let st=0;st<6;st++){let mt=C+e(-.26,.26),It=H+e(-.26,.26);l([mt,O-.09,It],[mt+e(.11,.31),O+e(.365,.91),It+e(-.16,.16)],.021,.002,4667441,4)}}let bt=[];function Qt(I,P,z,C,H){let O=e(-1,1),V=st=>[I+C*st+Ht(7*st+O)*.25*z*.13,st*z,P+O*st+.21*ee(st*11)];for(let st=0;st<10;st++){let mt=st*.1;if(l(V(mt),V(mt+.1),z*.041*(1-mt),z*.041*(.901-mt),3288881,10),st<6){let It=V(mt),Lt=V(mt+.1);for(let Ct=0;Ct<4;Ct++){let Yt=zn*Ct/4+.6,Vt=[Ht(Yt)*.039*z,ee(Yt)*.039*z];l([It[0]+Vt[0]*(1-mt),It[1],It[2]+Vt[1]*(1-mt)],[Lt[0]+Vt[0]*(.9-mt),Lt[1],Lt[2]+Vt[1]*(.9-mt)],.026,.018,2432802,4)}}}for(let st=0;st<H;st++){let mt=.23+st/H*.777,It=st*2.4+I*.25,[Lt,Ct,Yt]=V(mt),Vt=Math.hypot(Lt,Yt),me=Un(0,-(Lt*Ht(It)+Yt*ee(It))/Vt),le=Da((1.14-mt)*z*e(.31,.62),Un(.63,(Vt-14.74)/(.59+me))),Ft=(ye,Ee)=>[Lt+Ht(It)*le*ye,Ct+Ee*le,Yt+ee(It)*le*ye],Jt=Ft(.55,e(.025,.21));l([Lt,Ct,Yt],Jt,.113,.071,3288881,6),l([Lt,Ct+.067,Yt],[Jt[0],Jt[1]+.063,Jt[2]],.078,.055,S,5,.77),l(Jt,Ft(1,.36),.063,.015,3288881,5);for(let ye=-1;ye<=1;ye++){let Ee=It+ye*.76,ge=le*(ye===0?.5:.353),[Mn,Cn,wn]=Jt,Ki=[Mn+ge*Ht(Ee),Cn+ge*e(.29,.71),wn+ge*ee(Ee)];l(Jt,Ki,.049,.011,3288881,4);let Sn=.13+ge*.33,[ko,Oo,R]=Ki;bt.push({px:ko,py:Oo,pz:R,w:Sn,b:Ee});for(let Z=0;Z<3;Z++){let et=e(0,zn),nt=ko+Sn*.6*Ht(et),$=R+Sn*.6*ee(et),wt=Oo+e(-.3,.3)*Sn,Ot=e(.6,1.07);f(nt,wt,$,Sn*1.166,Sn*.39,Sn*.815,1582884,Ot,0,e(-.21,.21)),f(nt,wt+Sn*.24,$,Sn*1.147,Sn*.368,Sn*.792,S,Ot)}}}f(...V(1),.67,.57,.662,1714472);let[D,tt,dt]=V(1);f(D,tt+.29,dt,.588,.471,.523,S)}for(let I of[[-15.54,-5.2,9.84,-.64,14],[-17.39,-3.31,7.9,-.85,8],[15.2,-7.95,10,.8,16],[17.9,-2.69,7.815,.756,9],[21.1,-6.682,10.347,-.669,8],[14.87,9.7,8.1,-1.28,12],[18.4,11.9,13.71,-1.32,10],[-8.13,15.496,9.24,-1.31,13],[-16.24,7.19,7.45,1.63,10]])Qt(...I);let Ut=vo(512,256,(I,P,z)=>{let C=kr(109),H=(it,O,V,D,tt,dt)=>{I.strokeStyle=dt,I.lineWidth=tt,I.beginPath(),I.moveTo(it,O),I.lineTo(V,D),I.stroke()};for(let it=0;it<91;it++){let O=50+C()*412,V=(O-256)/220,D=78+59*V*V+C()*46;H(256,108,O,D,2.6,"#182521");for(let tt=0;tt<29;tt++){let dt=C()*3.7-1.45,st=C()*48+13;H(O,D,O+Ht(dt)*st+V*15,D+ee(dt)*st,.8+C()*2.66,C()<.36?"#283937":"#142124")}I.fillStyle="#a2b3bb",I.beginPath(),I.ellipse(O,D-9,11+C()*18,4+C()*13,V*.35,0,zn),I.fill()}for(let it=0;it<890;it++){let O=68+C()*375,V=(O-256)/210,D=61+73*V*V+C()*41+8*Ht(25*V)+6*ee(38*V);I.fillStyle=C()>.51?"#d5e1ec":"#b8c6d1",I.beginPath(),I.ellipse(O,D,3+C()*14,2+C()*6,V*.6,0,zn),I.fill()}}),F=new fs(new un(1,1),new za({map:Ut,side:Se,alphaTest:.47}),bt.length*2),b=new Ke,Y=0;for(let{px:I,py:P,pz:z,w:C,b:H}of bt)for(let it=0;it<2;it++)b.position.set(I,P,z),b.rotation.set(-.141,H+it*1.57,.21*Ht(H*8+it)),b.scale.set(C*(4.28+X()*1.04),C*(2.15+X()*.49),1),b.updateMatrix(),F.setMatrixAt(Y++,b.matrix);i.add(F);let ht=vo(512,512,(I,P,z)=>{let C=I.createLinearGradient(0,0,P,0);C.addColorStop(0,"#17212a"),C.addColorStop(.68,"#27303d"),C.addColorStop(1,"#10131a"),I.fillStyle=C,I.fillRect(0,0,P,z),I.strokeStyle="#885146",I.lineWidth=14,I.strokeRect(21,22,474,464),I.strokeStyle="#ab946d",I.lineWidth=4,I.strokeRect(37,37,440,434),I.lineWidth=7;for(let H=0;H<3;H++)I.beginPath(),I.ellipse(234,209,74+H*12,96+H*16,.04,0,zn),I.stroke();I.fillStyle="#c4a677",I.textAlign="center",I.textBaseline="middle",I.font='bold 126px "Kaiti SC","KaiTi",serif',I.fillText("\u4EE4",232,224);for(let H=0;H<3300;H++)I.fillStyle=H%2?"#94744829":"#100b1280",I.fillRect(X()*P,X()*z,.4+X()*1.7,.4+X()*31);I.globalCompositeOperation="destination-out",I.fillStyle="#000";for(let H=0;H<700;H++)I.fillRect(e(0,P),e(0,z),e(.6,1.95),e(1,12));for(let H=0;H<23;H++){let it=e(0,512),O=e(327,514);I.beginPath(),I.moveTo(it-e(2,16),512),I.lineTo(it,O),I.lineTo(it+e(2,16),512),I.fill()}}),ct=new He({map:ht,side:Se,alphaTest:.5,roughness:1}),rt=[];function zt(I,P,z,C){h(I,0,P,z,.069,.056,3483430,8);for(let V=0;V<3;V++)c(I,.178+V*.25,P,1-V*.194,.252,1-V*.194,V===2?S:p);a.column(I,z,P,.466,.097,.005,E,5),h(I,z-.22,P,.14,.102,.094,_,8),l([I-.21,z-.318,P],[I+C*1.851,z-.318,P],.049,.049,m,6),a.rock(I+C*1.841,z-.318,P,.093,.094,.093,E);let H=new un(1,1,19,31);if(C<0){let V=H.attributes.uv;for(let D=0;D<V.count;D++)V.setX(D,1-V.getX(D))}let it=new oe(H,ct);it.frustumCulled=!1,i.add(it);let O=Float32Array.from({length:20},()=>e(.023,.39));rt.push({x:I,z:P,h:z,side:C,g:H,fringe:O})}zt(-10.16,-12.989,5.73,1),zt(10.16,-12.989,5.73,-1),zt(16.1,6.39,4.94,-1),zt(-14.394,10.18,5.21,1);let yt=r.build(i,Zf(s)),At=a.build(i,Zf(s,!0)),te=o.build(i,new rn({vertexColors:!0,side:Se,toneMapped:!1}),!1);yt.name="Shrine, courtyard and pines",At.name="Bronze, brass and gold",te.name="Lanterns, windows and incense",G.name="Weathered paving under snow";function vt(I,P,z=0,C=0){let H=Or(C),it=.99+.037*Ht(I*4.01)+.042*Ht(I*9.6)+.022*Ht(I*18.1);gt.emissiveIntensity=it*(.17*z+.79*H);for(let O=0;O<at.length;O++){let V=at[O];V.intensity=19.5*it*(1+.064*Ht(I*6.32+O*ps))+H*18,V.color.setRGB(1,.198-.136*z+.145*H,.033+.03*H)}for(let{mat:O,opacity:V,incense:D}of q)O.opacity=V*it*(D?1+3.65*H:1);for(let O=0;O<ot.length;O++){let V=ot[O],D=je((z-.18)*1.73);V.material.opacity=D*(.87+.29*Ht(I*2.9+ms(O*.5)))+H*.47,V.scale.y=.105*(1-.87*yo(Un(0,Ht(I*.72+ms(O*.5))),85)),V.visible=V.material.opacity>.026}for(let{flare:O,x:V}of J)O.position.x=V-.015+.009*Ht(I*13.4+V*31)+.006*ee(I*21.1+V),O.scale.y=.164+.021*Ht(I*9.4+V*17)+.033*Ht(I*18.4+V*23),O.material.rotation=.074+.13*Ht(I*17.21+V*13);for(let O=0;O<102;O++){let V=(I*.39+O/102)%1,D=Ht(V*11.1-I*2.555+O%3)+.46*ee(V*19.7+I*.81);Nt.setXYZ(O,(O%3-1)*.081*(1-V)+D*.108*V-V*V*.497,1.422+V*(1.46+.69*H),pt+.123*Ht(O%3+I*2.4+V*10)*V)}Mt.material.opacity=.126+.115*H,Nt.needsUpdate=!0;for(let{x:O,z:V,h:D,side:tt,g:dt,fringe:st}of rt){let mt=dt.attributes.position,It=.49+Ht(I*.955+O*.186)*.31+z*.33;for(let Lt=0;Lt<mt.count;Lt++){let Ct=Lt%20/19,Yt=ms(Lt/20)/31,Vt=Ht(8.467*Yt-3.979*I+O*.315+3.071*Ct),me=Ht(Ct*19.375+6.59*Yt+I*5.187);mt.setXYZ(Lt,O+tt*(.113+1.455*Ct)-Yt*Yt*(It+.27*Vt),D-.338-Yt*(3.541-.239*It)+Yt*Yt*(.217*Vt+yo(Yt,5)*st[Lt%20]),V+Yt*(.34+It*.5+.206*Vt+.084*me+.155*Ht(15*Ct)+.058*Ht(Ct*31+Yt*5+I*2.6)))}mt.needsUpdate=!0,dt.computeVertexNormals()}}function Pt(I,P){let z=I.position||I,C=Math.hypot(z.x,z.z),H=14.8-.91*je((on(z.x)-7.3)/4.7);C>H&&(z.x*=H/C,z.z*=H/C);let it=-10.688-.686*je((on(z.x)-5.12)/2.64);if(z.z<it){let O=P?.position||P?.pos||P,V=Number.isFinite(O?.x+O?.z)?Math.hypot(z.x-O.x,it-O.z):4.5;z.y=Un(z.y,2.45+Da(2.32,Un((it-z.z)*.638,(4.5-V)*.6))),z.z=it}return z.y=Un(z.y,1.62+je((-z.z-9.18)*1.34)*.447),I}return vt(0,0),{update:vt,clipCamera:Pt}}var Xf="./assets/abyss.jpg";var Cr=Math.PI*2,{sin:li,cos:Ps,abs:Nu,pow:Vs,floor:Pu}=Math,Hi=i=>Math.min(1,Math.max(0,i)),Mo=(i,t,e)=>i+(t-i)*e;function Jf(i){return()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296}function Xx(){let t=Jf(1747),e=new Uint8Array(512*512*4),n=Array.from({length:4},()=>new Float32Array(512*512)),s=o=>o*o*(3-2*o);for(let o=0;o<9;o++){let a=8<<o%6,c=a/512,l=Float32Array.from({length:a*a},()=>t()-.5);for(let u=0,h=0;u<512;u++){let f=u*c,d=Pu(f),p=(d+1)%a,x=s(f-d);for(let g=0;g<512;g++,h++){let m=g*c,M=Pu(m),y=(M+1)%a,_=s(m-M),E=Mo(Mo(l[d*a+M],l[d*a+y],_),Mo(l[p*a+M],l[p*a+y],_),x);o<6?(n[0][h]+=E*.7*Vs(.565,o),n[1][h]+=(Nu(E)-.18)*Vs(.65,o),o>=2&&(n[2][h]+=E*.65*Vs(.71,o-2))):n[3][h]+=E*.68*Vs(.6,o-6)}}}for(let o=0;o<512*512;o++)for(let a=0;a<4;a++)e[4*o+a]=Hi(.5+n[a][o])*255;let r=new Xn(e,512,512);return r.wrapS=r.wrapT=Kn,r.minFilter=xn,r.magFilter=Qe,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Yf=`
  uniform float t, madness, rite, loom, apparition;
  uniform sampler2D noiseMap;
  float sat(float a) { return clamp(a,0.,1.); }
`,Fr=`
  gl_FragColor=vec4(pow(max(vec3(0.),col),vec3(2.20)),alpha);
  #include <colorspace_fragment>
`,Uu=`
  varying vec3 world;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,Yx=`
  varying vec3 world;
  uniform sampler2D idol;
  uniform float loaded;
  // Lid, translucent iris and a thin moving black pupil. Each blink starts
  // independently but every gaze fixes on the player when the vision peaks.
  void gaze(inout vec3 face, vec2 p, vec2 center, float width, float tilt, float num, float life){
    vec2 v=(p-center)*vec2(1.,1./1.78)/width;
    v.y-=v.x*tilt;
    float r=dot(v,v);
    if(r>9.)return;
    float blink=smoothstep(.965,1.,sin(.87*t+num*1.47));
    float openEye=life*(1.-(1.-loom)*blink);
    float pupilHeight=(.32+.13*loom+.034*sin(2.3*t+num))*openEye;
    face*=1.-.52*life*exp(-.98*r);
    face+=vec3(.52,.043,.011)*openEye*exp(-.91*r);
    vec2 streak=texture2D(noiseMap,v*.13+num).bg;
    float edge=(1.-v.x*v.x)*pupilHeight-abs(v.y)+.14*(streak.y-.5);
    float aperture=smoothstep(-.062,.09,edge)*openEye;
    v.x-=(.14*sin(.84*t+num)+.048*sin(2.34*t))*(1.-loom);
    float s=length(v);
    float core=1.-smoothstep(.089,.116,length(v*vec2(1.,.244)));
    float ray=.72+.25*sin(39.*atan(v.y,v.x)+24.*s)+.41*streak.x;
    vec3 iris=vec3(.85,.083,.015)+vec3(.74,.59,.26)*exp(-2.7*s)*ray;
    iris*=(.49+.51*smoothstep(.0,.19,edge))*(1.-.72*smoothstep(.33,.95,s));
    iris=mix(iris,vec3(.032,.008,.018),core);
    iris+=vec3(1.)*exp(-270.*dot(v+vec2(.16,.089),v+vec2(.16,.089)));
    face=mix(face,iris,aperture);
  }
  void main(){
    vec3 d=normalize(world-cameraPosition);
    float alt=max(0.,d.y);
    // A stereographic sample avoids a seam behind the player.
    vec2 p=d.xz/(1.28+alt)*vec2(1.35,1.85);
    vec2 wind=vec2(-.0068,.0029)*t;
    vec4 broad=texture2D(noiseMap,p+wind);
    vec4 detail=texture2D(noiseMap,1.92*p+wind*1.25+.061*broad.ga);
    vec4 torn=texture2D(noiseMap,p*4.8+2.*wind+.085*detail.ar);
    float fibers=torn.r;
    float n=.51*broad.r+.23*detail.r+.11*fibers+.15*broad.g;
    float m=madness, extra=rite;
    float low=exp(-6.8*alt);
    float cum=1.-smoothstep(.34,.64,n);
    vec3 cold=mix(vec3(.069,.094,.136),vec3(.315,.419,.518),.32+.68*exp(-2.3*alt));
    vec3 scar=mix(vec3(.044,.037,.065),vec3(.43,.126,.126),.21+.79*exp(-2.4*alt));
    vec3 col=mix(cold,scar,m*.95)*(.58+.64*cum);
    col+=mix(vec3(.14,.17,.20),vec3(.31,.12,.105),m)*(.12*(fibers-.5)+.45*(detail.b-.5)+cum*.51);
    // A solid moon seen through drifting cloud layers.
    vec3 axis=normalize(vec3(.545+.034*loom,.166+.06*loom,-.838));
    vec3 east=normalize(vec3(-axis.z,0.,axis.x));
    vec3 up=cross(east,axis);
    float side=dot(d,axis);
    vec2 uv=vec2(dot(d,east),dot(d,up));
    vec3 lunar=normalize(axis-m*(.022*east+.057*up));
    float r=length(d-lunar);
    float radius=mix(.053,.257,m)*(1.+.86*loom);
    float dist=r/radius;
    vec3 moonLight=mix(vec3(.70,.81,.91),vec3(1.,.17,.119),m);
    float haze=exp(-1.25*dist);
    col+=moonLight*haze*(.84-.36*broad.r+.16*sin(1.3*t)*m);
    float disk=1.-smoothstep(.986,1.008,dist);
    vec4 basalt=texture2D(noiseMap,uv*.47/radius);
    float seas=.53+.31*basalt.r+.16*basalt.b+.15*detail.b+.16*cum;
    col=mix(col,moonLight*seas,disk*(.83-.22*smoothstep(.49,.63,n)));
    col+=exp(-32.*abs(dist-1.))*.145*moonLight;
    // A static illustrated celestial face behind the independent 3D tendrils.
    // Read the upper fresco alone, feathering the edges into the moving sky.
    vec2 icon=vec2(.693,.173)+uv*vec2(.885,-1.573)/(1.+1.16*loom);
    float wisps=.07*(detail.g-.5)+.02*(fibers-.5);
    float veil=smoothstep(.10,.34,icon.x)*(1.-smoothstep(.90,.996,icon.x))
              *smoothstep(.0,.08+wisps,icon.y)*(1.-smoothstep(.227+wisps,.334,icon.y));
    float storm=.36*broad.a+.27*detail.r+.21*torn.g+.16*broad.b;
    float fogBank=smoothstep(.405,.695,storm+.11*(n-.5));
    float behind=0.;
    if(side>0. && veil>.001 && apparition>.005) {
      vec3 face=texture2D(idol,vec2(icon.x,1.-icon.y)).rgb;
      float gate=loaded*veil*smoothstep(.01,.78,apparition-.44*(1.-apparition)*fogBank);
      face=pow(face,vec3(1.16,1.17,1.12))*(.87+.16*torn.b);
      float alive=smoothstep(.29,.90,apparition);
      float extraEyes=smoothstep(.47,.99,apparition)*(.43+.57*max(loom,extra));
      gaze(face,icon,vec2(.6638,.1685),.0106,.18,0.,alive);
      gaze(face,icon,vec2(.728,.1715),.0098,-.19,.15,alive);
      gaze(face,icon,vec2(.619,.231),.0096,-.34,3.,alive);
      gaze(face,icon,vec2(.646,.149),.0057,.17,4.,alive);
      gaze(face,icon,vec2(.717,.139),.0041,-.49,5.,alive);
      gaze(face,icon,vec2(.691,.092),.0148,-.11,6.,extraEyes);
      gaze(face,icon,vec2(.641,.201),.0051,-.28,7.,extraEyes);
      gaze(face,icon,vec2(.755,.209),.0069,.45,8.,extraEyes);
      gaze(face,icon,vec2(.609,.248),.0039,-.22,11.,extraEyes);
      col=mix(col,face,gate);
      behind=gate*exp(-18.*length(icon-vec2(.696,.172)));
    }
    // Bands of foreground vapour periodically swallow the lunar apparition.
    vec3 vapour=mix(vec3(.102,.134,.186),vec3(.11,.048,.076),m);
    vapour+=moonLight*haze*(.37+.19*detail.g)*(.52+.48*fibers);
    col=mix(col,vapour,fogBank*(.68-.49*behind-.25*loom));
    col*=.88+.17*torn.g+.025*sin(t*.83);
    float ridgeMist=exp(-4.*alt);
    low+=m*(.59+.37*broad.a)*(1.-smoothstep(.026,.156,alt+.13*wisps))*.51;
    col=mix(col,mix(vec3(.432,.521,.61),vec3(.345,.267,.313),m),.82*low*(1.-.96*behind));
    col+=.18*ridgeMist*(broad.a-.5);
    // Grazing, wind-blown reflected light from both distant conflagrations.
    float light=pow(sat(dot(d,normalize(vec3(-24.,4.,-21.)))),16.)
           +.75*pow(sat(dot(d,normalize(vec3(9.,3.,32.)))),17.);
    float ash=light*(.84+.07*sin(4.*t)+.055*cos(7.*t+4.*broad.a));
    col=col*(1.-.46*ash)+vec3(1.,.365,.099)*ash*(.34+.47*cum+.22*broad.b);
    if(d.y<0.) col=mix(col,vec3(.19,.24,.29),smoothstep(.0,.13,-d.y));
    float alpha=1.;
    ${Fr}
  }
`;function jx(i){let t=[],e=[],n=[],s=[[.016,.092,.15],[.95,.29,.136],[1.24,.17,.23],[1.85,.32,.21],[2.14,.2,.28],[2.45,.25,.16],[3.4,.24,.3],[3.97,.34,.14],[4.19,.14,.17],[4.72,.31,.24],[5.7,.135,.23],[6.1,.245,.16]],r=(a,c,l,u)=>(t.push(a,c,l),e.push(u),e.length-1);for(let a=0;a<3;a++){let c=[123,85,50][a],l=786,u=6,h=e.length,f=Array.from({length:6},()=>i()*Cr),d=[];for(let p=0;p<=l;p++){let x=p/l*Cr,g=x+.223*a,m=li(x),M=-Ps(x),y=0,_=0;for(let v=0;v<s.length;v+=1){let[w,k,L]=s[v],N=Nu(g-w+Cr*Pu(.5-(g-w)/Cr));y=Math.max(y,k*Vs(Hi(1-N/L),.54))}for(let v=0;v<6;v++)_+=li(x*(11<<v)+f[v])*.044*Vs(.53,v);let E=Hi((Nu(x-.533)-.066)/.22),S=(.061+Math.max(-.032,_)+y)*[.895,.65,.42][a]*(.24+.76*E),A=c*S,T=c+li(18*x)*2.2+li(27*x)*1.7+Ps(86*x);d.push([T*m,A,T*M]);for(let v=0;v<=u;v++){let w=v/u,k=T-(w*w*.18+(p%l===0?0:i()*.015))*c,L=k*m,N=k*M,G=.4+.3*Ps(x*34)+.23*li(80*x)+i()*.16+(1-w)*.11;if(r(L,A*(1-w)-w*4,N,G),p&&v){let K=h+p*(u+1)+v;n.push(K,K-1,K-u-1,K-1,K-u-2,K-u-1)}}}for(let p=0;p<l;p++){if(i()>.64||a===0&&i()>.3)continue;let x=p/l*Cr,g=Ps(x),m=li(x),[M,y,_]=d[p],E=(.006+.026*i())*c,S=(i()-.5)*.2*E,A=.02+.26*i();for(let T=0;T<5;T++){let v=(.065+.032*T)*E,w=1-T*.18,k=r(M+g*S*w,y+E*w,_+m*S*w,A+.06);r(M+g*(S*w+v),y+E*(w-.31),_+m*(S*w+v),A),r(M+g*(S*w-v),y+E*(w-.33),_+m*(S*w-v),A),n.push(k,k+1,k+2)}}}let o=new de;return o.setAttribute("position",new Kt(t,3)),o.setAttribute("tone",new Kt(e,1)),o.setIndex(n),o}var Jx=`
  varying vec3 world;
  varying float shade;
  void main() {
    float dep=length(world.xz);
    vec2 p=vec2((world.x+world.z)*.044,world.y*.013);
    vec4 grit=texture2D(noiseMap,p+vec2(world.z*.02,0.));
    vec4 shale=texture2D(noiseMap,p*3.7+vec2(.113*world.y,.056*world.z));
    vec3 d=normalize(world);
    float h=max(0.,world.y/dep);
    float mist=exp(-h*10.);
    float bg=smoothstep(51.,113.,dep);
    float high=shade+.48*(grit.r-.5)+.22*(grit.b-.5)+.42*(shale.r-.5);
    float snow=smoothstep(.95,1.26,high+.35*(shale.g-.5));
    vec3 cliff=vec3(.062,.092,.135)+high*vec3(.076,.119,.160)+snow*vec3(.25,.28,.31);
    vec3 col=mix(cliff,vec3(.40,.485,.575),.07+.39*bg);
    col=mix(col,col*vec3(1.16,.70,.71),madness);
    float f=pow(max(0.,dot(d,normalize(vec3(-24.,4.,-21.)))),23.)+.72*pow(max(0.,dot(d,normalize(vec3(9.,4.,32.)))),21.);
    vec4 cloud=texture2D(noiseMap,world.xz*.007+vec2(.004*t,world.y*.032));
    float amount=.74*mist+smoothstep(.56,.91,cloud.r)*.31+.17*(grit.a-.5);
    col=mix(col,mix(vec3(.41,.483,.568), vec3(.406,.325,.364),madness),amount);
    col+=f*vec3(.65,.196,.044)*(.53+cloud.a*.38+.034*sin(t*4.));
    float alpha=1.;
    ${Fr}
  }
`;function Qx(i){let t=[],e=[],n=[],s=[],r=[],o=[[.11,-1,52,1.03],[.28,-1,77,.78],[.84,1,64,1.25],[1.43,-1,56,1.1],[1.73,1,62,.91],[2.53,-1,76,1.52],[2.78,1,72,1.12],[3.42,1,65,.98],[3.98,-1,81,1.36],[4.37,1,66,1.14],[4.91,-1,63,1.03],[5.26,1,57,1.1],[5.93,-1,69,1.34],[6.01,1,63,1.13],[.78,1,49,.84],[.335,-1,53,.77],[.94,-1,61,1.25],[.177,1,62,1.29]],a=9,c=48;o.forEach(([u,h,f,d],p)=>{let x=.68+i()*.86,g=1+i()*.35,m=[[0,-7,0],[1,3,-1],[4,9,-3],[9,12,0],[15,12,4],[18,9,6],[17,6,7],[14,6,9],[14,8,10],[16,8.5,11]];p%3===0&&m.splice(5,5,[19,15,4],[21,18,6],[19,21,8],[15,20,9],[15,18,12]),p%3===1&&m.splice(4,6,[14,10,3],[20,10,2],[24,12,-1],[27,17,-2],[30,19,0]),p>15&&m.splice(3,m.length-3,[8,13,-3],[7,16,-4],[5,20,-5],[6,24,-4],[9,25,-3],[11,23,-3],[9,21,-2]);let M=new Cs(m.map(([E,S,A])=>{let T=u+h*E*x/69,v=f+A*d;return new W(v*li(T),S*g*d,-v*Ps(T))})),y=M.computeFrenetFrames(c,!1),_=t.length/3;for(let E=0;E<=c;E++){let S=E/c,A=M.getPointAt(S),T=.022+2.36*d*Vs(1-S,1.31);for(let v=0;v<=a;v++){let w=Cr*v/a,k=y.normals[E].clone().multiplyScalar(Ps(w)).addScaledVector(y.binormals[E],li(w)),L=A.clone().addScaledVector(k,T*(1+.08*li(S*115)+.034*Ps(w*4+27*S)));t.push(...L.toArray()),e.push(...k.toArray()),n.push(S,v/a),s.push(p);let N=_+E*(a+1)+v;E&&v&&r.push(N,N-1,N-a-1,N-1,N-a-2,N-a-1)}}});let l=new de;for(let[u,h,f]of[["position",t,3],["normal",e,3],["uv",n,2],["seed",s,1]])l.setAttribute(u,new Kt(h,f));return l.setIndex(r),l}var t_=`
  attribute float seed;
  varying vec2 st;
  varying vec3 N,world;
  void main(){
    st=uv;
    N=normal;
    vec3 p=position;
    float u=uv.x, phase=seed*5.462;
    float lift=smoothstep(.13+.27*fract(seed*.327), .95, madness);
    if(seed>13.5)lift=smoothstep(.0,1.,.80*loom+.32*apparition);
    float w=sin(t*.49+phase-6.*u);
    float w2=sin(t*.81+phase+9.*u);
    p.y+=1.91*w*u+.58*w2;
    p.xz+=u*vec2(2.63*w2,3.2*w);
    p+=normal*.34*sin(32.*u-2.76*t+phase)*(1.-u);
    p.xz*=1.-(.15+.05*w2)*loom;
    p.y-=(1.-lift)*37.;
    world=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,e_=`
  varying vec2 st;
  varying vec3 N,world;
  void main(){
    vec3 n=normalize(N);
    float rim=pow(1.-abs(dot(n,normalize(cameraPosition-world))),2.);
    vec4 hide=texture2D(noiseMap,st*vec2(4.,1.));
    vec2 pits=fract(vec2(st.x*24.+.36*sin(12.57*st.y),st.y*7.)+.086*hide.ra)-.5;
    float r=length(pits+vec2(0.,.040));
    float rings=(1.-smoothstep(.22,.31,r))*smoothstep(.135,.23,r);
    float facing=sat(.22+n.y);
    float light=sat(dot(n,normalize(vec3(.47,.86,-.2))));
    float veins=smoothstep(.49,.83,hide.g);
    vec3 col=vec3(.016,.017,.034)+light*vec3(.126,.047,.060)*(.31+hide.a);
    col+=pow(light,11.)*vec3(.26,.23,.265)*veins;
    col+=rim*vec3(.38,.074,.041)*(.11+hide.b)*(.31+facing);
    col+=vec3(.33,.041,.032)*veins*veins*(.21+loom*.32);
    col+=rings*vec3(.31,.133,.099)*sat(-n.y+.38)*(.25+.51*hide.a+.4*loom);
    col*=1.-.64*(1.-smoothstep(.0,.18,r))*sat(-n.y+.27);
    vec4 vapour=texture2D(noiseMap,(world.xz+vec2(world.y*2.,-world.y*2.2))*.011+vec2(.012*t,0.));
    float fog=.068+exp(-.137*max(world.y,.0))+.33*smoothstep(.41,.88,vapour.r);
    col=mix(col, vec3(.335,.229,.267),sat(fog-.136*loom));
    float alpha=1.;
    ${Fr}
  }
`,n_=`
  uniform float phase;
  varying vec2 v;
  void main() {
    v=uv;
    vec3 p=position;
    p.z+=.68*sin(position.x*1.03+phase)+.34*sin(position.x*2.34+uv.y*7.-t*1.32);
    p.x-=uv.y*uv.y*(2.6+sin(.8*t+phase));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,zu=`
  varying vec2 v;
  uniform float phase;
  void main() {
    vec2 p=v*vec2(1.93,.68)+phase;
    float y=v.y;
    vec2 flow=vec2(.019,-.135)*t;
    vec4 curl=texture2D(noiseMap,p*.53+.56*flow);
    vec4 f=texture2D(noiseMap,p+flow+.151*(curl.ar-.5));
    vec4 hot=texture2D(noiseMap,vec2(2.3,1.62)*p+flow*1.87+.108*f.ag+.092*curl.ga);
    vec4 fine=texture2D(noiseMap,5.38*p+flow*4.67+.09*hot.ra);
    float edge=abs(v.x-.48+.095*(curl.a-.5));
    float fuel=(1.-smoothstep(.31,.48,edge))*(.88+.12*sin(24.*v.x+phase*3.));
    float core=.73*curl.r+.59*f.r+.33*hot.a+.23*hot.b+.18*fine.g;
    core+=.105*(1.-abs(f.g-.48)*2.)+.17*fine.r;
    core=core*fuel-y*(1.19+.24*f.r)-.36;
    float fire=smoothstep(.008,.395,core);
    float alpha=smoothstep(-.099,.16,core)*smoothstep(.0,.06,y)*fuel;
    vec3 col=mix(vec3(.38,.041,.007),vec3(1.10,.236,.015),fire);
    col=mix(col,vec3(1.12,.685,.137),smoothstep(.28,.70,core));
    col=mix(col,vec3(1.,.957,.733),smoothstep(.63,1.26,core));
    col+=vec3(.15,.091,.012)*(hot.g-.5);
    ${Fr}
  }
`,jf=`
  varying vec2 v;
  uniform float phase;
  void main() {
    vec2 p=v*vec2(1.,1.25)+phase;
    vec2 wind=vec2(.034,-.063)*t;
    vec4 low=texture2D(noiseMap,p*.69+wind*.55);
    vec4 hi=texture2D(noiseMap,p*1.66+wind+low.ar*.20);
    vec4 fleck=texture2D(noiseMap,p*4.24+wind*2.8+.17*hi.ag);
    float dist=abs(v.x-.53+.14*v.y+.17*(low.a-.5)+.062*(hi.g-.5));
    float heat=exp(-16.*dist*dist-9.*v.y*v.y);
    float smog=.35*low.r+.32*hi.r+.13*hi.g+.2*fleck.a;
    vec3 col=mix(vec3(.212,.185,.174),vec3(.043,.037,.058),smoothstep(.27,.69,smog));
    col+=vec3(1.,.235,.058)*heat*(1.60+.37*hi.b+.094*sin(5.*t))*(1.-smoothstep(.45,.78,smog));
    float alpha=smoothstep(.21,.58,smog)*(1.-smoothstep(.16,.39,dist))*(1.-smoothstep(.55,.965,v.y));
    alpha*=smoothstep(.0,.10,v.y)*smoothstep(.0,.12,min(v.x,1.-v.x));
    ${Fr}
  }
`;function i_(i){let t=new ri,e=[],n=[],s=new Me,r=new xi,o=new W;function a(l,u,h,f,d,p,x=0,g=0,m=0){r.setFromEuler(new Dn(g,m,x)),s.compose(new W(l,u,h),r,new W(f,d,p));let M=i();for(let y=0;y<t.index.count;y++){let _=t.index.getX(y);o.fromBufferAttribute(t.attributes.position,_).applyMatrix4(s),e.push(o.x,o.y,o.z),n.push(.09+.2*M+i()*.095,.048+.07*M,.043+.048*M)}}for(let l of[-1,1]){let u=l*5,h=i()*.93,f=i()*1.36,d=.091*l,p=x=>3.66+h+.42*(x*x/16)-.21*i()+d*x;for(let x=0;x<7;x++){let g=x*1.3-3.9,m=p(g);if(a(u+g,m*.5,f+.96,.205,m+.17,.223,(i()-.5)*.085),i()>.52&&a(u+g+.5,m*.5,f+.85,.13,m,.145,(.18+.37*i())*l),i()>.24&&a(u+g,m+.53,f,.18,.185,4.13,0,.37),a(u+g,m+.88,f,.176,.158,3.49,0,-.46),x<6&&i()>.41){let M=m*(.29+.47*i());for(let y=0;y<7;y++){let _=M*(.78+.32*i());a(u+g+.17+y*.168,_*.5,f+1.16,.156,_,.093,i()*.08-.04)}}}for(let x=0;x<33;x++){let g=x*.266-4.21,m=p(g);i()>.28&&a(u+g,m+.43,f+1.43,.27,.125,2.92,0,.35+i()*.28)}a(u,3.67+h,f+1.1,8.67,.238,.218,d),a(u,4.96+h,f,8.29,.194,.165,d),a(u,2.99+h,f+1,8.59,.088,.118,d-.025);for(let x=0;x<16;x++)a(u+(i()-.5)*9,.12+i()*.98,f+2.1*i(),2.87*i()+.46,.145,.183,.52*i()-.26,0,.85*i());for(let x=0;x<6;x++)a(u+(i()-.5)*7,2.2+i(),f-.46,.153,3+i()*3,.19,(i()-.5)*.54)}t.dispose();let c=new de;return c.setAttribute("position",new Kt(e,3)),c.setAttribute("tint",new Kt(n,3)),c}function s_(i,t,e){let n=[];for(let a=0;a<380;a++)n.push((e()-.5)*19,1+e()*3.6,(e()-.5)*7.4);let s=new de;s.setAttribute("position",new Kt(n,3));let r=new qn({uniforms:t,depthWrite:!1,transparent:!0,toneMapped:!1,blending:Hn,vertexShader:`
      uniform float t;
      varying float intensity;
      void main() {
        vec3 p=position;
        float seed=fract(.61*p.x+1.37*p.y);
        float life=fract(p.z+t*(.16+.21*seed));
        float a=p.x*3.+life*10.;
        p.y+=life*(6.+13.*seed);
        p.x+=life*(sin(a)*1.37-life*4.74);
        p.z+=life*1.38*cos(3.*a);
        intensity=(.37+.61*abs(sin(a*2.73)))*(1.-smoothstep(.31,1.,life));
        vec4 view=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp((42.+86.*seed)/-view.z,1.,7.);
      }
    `,fragmentShader:`
      varying float intensity;
      void main() {
        vec2 uv=gl_PointCoord-.5;
        uv.x=1.93*uv.x-.57*uv.y;
        float core=exp(-14.*dot(uv,uv));
        gl_FragColor=vec4(1.,.34+.42*core,.087,core*intensity);
      }
    `}),o=new Wi(s,r);o.renderOrder=-7,o.frustumCulled=!1,i.add(o)}function Qf(i){let t=Jf(10307),e={value:0},n=new Pa().load(Xf,()=>{e.value=1}),s={t:{value:0},madness:{value:0},rite:{value:0},noiseMap:{value:Xx()},loom:{value:0},apparition:{value:0},idol:{value:n},loaded:e};function r(l,u,h,f={},d=i,p=0){let x=new qn({uniforms:{...s,phase:{value:p}},vertexShader:Yf+u,fragmentShader:Yf+h,toneMapped:!1,...f}),g=new oe(l,x);return d.add(g),g}let o=r(new Li(185,48,24),Uu,Yx,{side:_n,depthWrite:!1});o.renderOrder=98,r(jx(t),`attribute float tone; varying float shade;
`+Uu.replace("world=","shade=tone; world="),Jx,{side:Se});let a=r(Qx(t),t_,e_,{side:Se});a.frustumCulled=!1,a.visible=!1;function c(l,u,h,f){let d=new Ye;d.position.set(l,0,u),d.scale.setScalar(h),d.rotation.y=Math.atan2(-l,-u),i.add(d),r(i_(t),`attribute vec3 tint; varying vec3 rgb;
`+Uu.replace("world=","rgb=tint; world="),`
      varying vec3 rgb,world;
      void main(){
        vec2 uv=vec2(world.x+.71*world.z,world.y);
        vec4 grain=texture2D(noiseMap,uv*vec2(.42,.11));
        vec4 heat=texture2D(noiseMap,uv*.11-vec2(0.,t*.077));
        float cracks=smoothstep(.68,.84,grain.g+.35*(heat.r-.4));
        vec3 col=rgb*(.34+.57*grain.a)+vec3(.84,.213,.019)*(cracks+.34*heat.r);
        float alpha=1.;
        ${Fr}
      }
    `,{},d);function p(x,g,m,M,y,_,E,S){let A=r(new un(x,g,32,9),n_,y,{transparent:!0,depthWrite:!1,blending:S},d,f+_);A.position.set(0,m+g*.5,M),A.renderOrder=E}p(48,26,0,-3.7,jf,0,-12,si),p(30,13.5,0,-2.1,zu,.69,-11,si),p(25,10.9,.12,.3,zu,1.14,-10,si),p(35,15,3.76,1.77,jf,.37,-9,si),p(22,9.1,-.44,3.16,zu,.94,-8,Hn),s_(d,s,t)}return c(-24,-21,1,.5),c(9,32,.93,1.26),{update(l,u,h=0,f=0,d=0){let p=Hi(d),g=Hi(1+d)*Mo(Hi(h),1,p),m=Hi(.53+.49*li(l*.511)+.25*li(l*.94+.34)),M=m*m*(3-2*m);s.t.value=l,s.madness.value=g,s.rite.value=Hi(f),s.loom.value=p,s.apparition.value=Mo(Hi((g-.19)/.74)*M,1,p),a.visible=g>.2}}}var{sin:be,cos:We,PI:nd,pow:zr,abs:yi}=Math,Je=nd*2,jn=1316123,vi=2302250,Mi=4604490,Bi=10908482,Gs=15250789,wo=11017756,Gu=13250853,Vu=15550776,qa=5058600,td=13493229,Le=0,he=1,Rn=2,Ws=3,Wu=i=>new W(...i),Lu=new Map;function qi(i,t=1){Lu.has(i)||Lu.set(i,new Dt(i));let e=Lu.get(i);return[e.r*t,e.g*t,e.b*t]}var ui;function r_(i){let t={side:Se,vertexColors:!0};if(i===Rn)return new rn({...t,toneMapped:!1});if(!ui){let u=function(h,f,d){let p=h&-d,x=f&-d,g=(h-p)/d,m=(f-x)/d;return((1-g)*l(p,x)+g*l(p+d,x))*(1-m)+((1-g)*l(p,x+d)+g*l(p+d,x+d))*m},r=new Uint8Array(262144),o=314,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=Float32Array.from({length:256*256},a),l=(h,f)=>c[(h&255)+256*(f&255)];for(let h=0;h<256;h++)for(let f=0;f<256;f++){let d=l(f,h),x=u(f,h,8)*.3+u(f,h,32)*.22+u(f,h,4)*.21+d*.27,g=Math.min(255,128+184*x-36*(d<.09));r.set([g,g,g,255],(h*256+f)*4)}ui=new Xn(r,256,256),ui.wrapS=ui.wrapT=Kn,ui.generateMipmaps=!0,ui.minFilter=xn,ui.magFilter=Qe,ui.needsUpdate=!0}if(i===4)return new He({...t,map:ed(),bumpMap:ed(),bumpScale:56e-5,roughness:.93});let e=i===he||i===Ws,n=new He({...t,map:ui,bumpMap:ui,roughnessMap:ui,bumpScale:i===Ws?35e-6:e?17e-5:31e-5,roughness:i===Ws?.27:e?.49:.91,metalness:i===Ws?.66:e?.54:.015});return e&&(n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rGear = reflect(-normalize(vViewPosition), normal);
        float glintGear = pow(abs(dot(rGear, normalize(vec3(-0.35,0.78,0.24)))), 16.0);
        vec3 skyGear = mix(vec3(.06,.045,.04), vec3(.31,.42,.56), smoothstep(-.1,.35,rGear.y));
        float lineGear = exp(-120.0*pow(abs(rGear.y-.23),2.0));
        vec3 reflectionGear = skyGear + vec3(.55,.72,.97)*(glintGear*1.6+lineGear*.65);
        outgoingLight += reflectionGear * diffuseColor.rgb * metalnessFactor;
        #include <opaque_fragment>
      `)}),n}function Du(i,t=3){let e=[];for(let n=0;n<i.length-1;n++){let s=i[n-1]||i[n],r=i[n],o=i[n+1],a=i[n+2]||o;e.push(r);for(let c=1;c<t;c++){let l=c/t;e.push(r.map((u,h)=>h>=3?u+(o[h]-u)*l:u+.5*l*(o[h]-s[h]+l*(2*s[h]-5*u+4*o[h]-a[h]+l*(3*(u-o[h])+a[h]-s[h])))))}}return[...e,i.at(-1)]}function id(i){let t=[],e=1949,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=u=>u[Math.floor(n()*u.length)];function r(u,h,...f){let d=t[h]||(t[h]={p:[],t:[],uv:[],idx:[],vertices:new Map}),{p,t:x,uv:g,idx:m,vertices:M}=d,y=typeof u=="number"?qi(u):u,_=m.length;for(let E=0;E<f.length;E++){let S=f[E];E===3&&m.push(m[_],m[_+2]);let A=M.get(S);if(A===void 0||h===Ws){A=p.length/3,M.set(S,A),p.push(S[0]*.001,S[1]*.001,S[2]*.001);let T=i.endsWith("weapon");g.push(...S.uv||(T?[(S[0]+S[1]*.71)/75,S[2]/232]:[(S[0]+S[2]*.47)/93,(S[1]+S[2]*.64)/122])),x.push(...S.color||y)}m.push(A)}}function o(){let u=new Ye;return u.name=i,t.forEach(({p:h,t:f,idx:d,uv:p},x)=>{let g=new de;g.setAttribute("position",new Kt(h,3)),g.setAttribute("color",new Kt(f,3)),g.setAttribute("uv",new Kt(p,2)),g.setIndex(d),g.computeVertexNormals();let m=r_(x),M=new oe(g,m);M.name=i+"_"+["body","metal","cinders","edge","straw"][x],M.castShadow=x!==Rn,M.receiveShadow=x!==Rn,u.add(M)}),u}function a(u,h,f=5,d=Le){h.length>=4&&h.length<24&&(h=Du(h,h[0][3]<5||h.length>5?2:3));let p,x;for(let g=0;g<h.length;g++){let m=h[g],M=Wu(m),y=Wu(h[Math.min(h.length-1,g+1)]).sub(Wu(h[Math.max(0,g-1)])).normalize();(!x||yi(x.dot(y))>.94)&&(x=yi(y.x)<.85?new W(1,0,0):new W(0,1,0)),x.addScaledVector(y,-x.dot(y)).normalize();let _=new W().crossVectors(y,x),E=Array.from({length:f},(S,A)=>{let T=Je*A/f;return M.clone().addScaledVector(x,We(T)*m[3]).addScaledVector(_,be(T)*(m[4]??m[3])).toArray()});for(let S=0;S<f;S++){let A=(S+1)%f;p&&(m[3]?h[g-1][3]?r(u,d,p[S],p[A],E[A],E[S]):r(u,d,p[S],E[A],E[S]):r(u,d,p[S],p[A],E[S])),(g===0||g===h.length-1)&&m[3]>0&&r(u,d,m,E[S].slice(),E[A].slice())}p=E}}function c(u,h,f=12,d=Le,p=1){f>=10&&(f=Math.max(f,28));let x;for(let[y,_,E=_,S=0,A=0]of h){let T=w=>Math.sign(w)*zr(yi(w),p),v=Array.from({length:f},(w,k)=>[A+_*T(be(k*Je/f)),y,S+E*T(We(k*Je/f))]);for(let w=0;w<f;w++){let k=(w+1)%f;x?r(u,d,x[w],x[k],v[k],v[w]):r(u,d,[A,y,S],v[w].slice(),v[k].slice())}x=v}let[g,,,m=0,M=0]=h.at(-1);for(let y=0;y<f;y++)r(u,d,[M,g,m],x[y].slice(),x[(y+1)%f].slice())}function l(u,h,f,d,p,x=p,g=p,m=7,M=Le){c(u,[-.91,-.55,.08,.64,.95].map(y=>{let _=Math.sqrt(1-y*y);return[f+x*y,_*p,_*g,d,h]}),m,M)}return{rand:n,pick:s,face:r,build:o,cord:a,oval:c,bead:l}}function o_(i,t){let{face:e,oval:n,cord:s,bead:r,rand:o,pick:a}=i,c=t==="lin",l=t==="star",u=t==="lu",h=t==="fu",f={lin:12882037,chai:10381649,fu:8558475,lu:13212544,star:5850443}[t],d=u?2498331:1644571,p=u?4:h?-6:c?-2:5,x=u?5:h?-2:1;n(qi(f,.43),[[-63,74,72,-9],[82,61,59,-11],[137,72,62,-9]]);let g=[[51,17,43,28],[60,37,59,25],[77,56+p,75,15],[96,68+p,85,5],[122,77+p,93,-3],[154,87,100,-7],[178,89,100,-9],[195,89,104,-8],[213,90,104,-6],[246,91,104,-6],[282,80,93,-11],[309,60,76,-10],[324,37,52,-14]],m=(T,v)=>Math.exp(-T*T/(v*v));function M(T){let v=Math.max(1,g.findIndex(N=>N[0]>=T)),w=g[v-1],k=g[v],L=(T-w[0])/(k[0]-w[0]);return[1,2,3].map(N=>w[N]*(1-L)+k[N]*L)}function y(T,v){let w=yi(T),k=(xt,j,ut,St)=>m(w-xt,j)*m(v-ut,St),L=k(36,24,176,14),N=k(0,27,105,11),G=k(12,6,131,3),K=k(53,18,155,16),q=k(54,21,123,25),X=k(0,10,165,30),B=k(0,12,140,12),lt=k(14,8,137,7),ft=k(18+.49*(135-v),3,119,17),Q=7*K-9*L+4*k(32,28,192,10)-5*q+17*X+(26+x)*B+14*lt-4*G+6*N-3*ft+5*k(0,28,75,12),at=1.1+.41*B+.23*X+.22*K-.62*L-.26*q-.68*G-.27*ft-.26*k(0,58,122,9)-.4*k(13,13,131,4)-.24*k(12,5,159,20)-.4*k(0,86,75+w*.21,18)-.32*m(v-219,30);return[Q,at]}function _(T,v){let[w,k,L]=M(v);return L+k*Math.pow(Math.max(.01,1-(T/w)**2),.38)+y(T,v)[0]}let E=78,S;for(let T=51;T<=324;T+=T<65?4:T<208?3:10){let[v,w,k]=M(T),L=Array.from({length:E},(N,G)=>{let K=G*Je/E,q=We(K),X=v*be(K),[B,lt]=y(X,T),ft=[X,T,k+Math.sign(q)*w*zr(yi(q),.76)+B*Math.min(1,Math.max(0,q*2))],Q=(q>0?lt:.72)*(.97+o()*.076),at=82+40*zr(yi(X)/73,2),xt=T<at&&q>0?Math.max(.12,1-(at-T)*.1):1;return ft.color=qi(f,Math.max(.18,Q)*xt),T<174&&T>117&&(ft.color[0]*=1+.13*m(yi(X)-42,22)),ft});if(S)for(let N=0;N<E;N++)e(f,Le,S[N],S[(N+1)%E],L[(N+1)%E],L[N]);S=L}let A=(T,v=1)=>T.map(([w,k,L])=>[w,k,_(w,k)+v,L]);for(let T of[-1,1]){r(qi(f,.71),T*89,157,-2,15,32,17,10),r(qi(f,.27),T*97,159,7,8,21,10),s(f,[[91*T,140,11,4],[99*T,156,15,3],[101*T,178,8,3],[90*T,185,2,2]],6);let v=(N,G=1)=>A(N.map(([K,q,X])=>[K*T,q,X]),G),w=l?16732954:12233117,k;for(let N=0;N<=16;N++){let G=N/16,K=(18+G*36)*T,q=be(G*nd),X=172+4*G,B=_(K,X)+2.4+q*2,lt=[[K,X-3.4*q,B],[K,X+4*q,B]];k&&e(w,l?Rn:Le,k[0],lt[0],lt[1],k[1]),k=lt}r(l?16766620:2628117,35*T,174,_(35,174)+4.5,5.1,4.6,1.9,8,l?Rn:Le),r(14865863,35*T+1,175,_(35,174)+6.5,.9,.85,.58,4,Rn),s(jn,v([[17,172,0],[27,176,1.6],[38,178,2],[49,177,1.8],[58,177,0]],5),5),s(qi(f,.56),v([[16,170,0],[30,170,1.1],[38,171,1.2],[57,176,0]],4),4),s(qi(f,.51),v([[18,162,0],[35,160,.9],[51,165,.8],[59,170,0]]),4),s(d,v([[9,184,2],[20,185,4],[42,193,5],[55,195,3],[69,191,0]],2.4),6);for(let N=0;N<12;N++){let G=o()*11;s(a([jn,vi,d]),v([[8+o()*13,181+G,.45],[30,184+G,.85],[48,189+G,.7],[60+o()*10,193+G*.4,0]],4.8),3)}s(4663078,v([[4,130,.5],[10,132,1.9],[14,133,1.6],[18,131,0]],1.8),5),s(qi(f,.61),v([[19,135,0],[23,123,.75],[30,112,.85],[36,100,0]]),4),s(4794152,v([[0,103,1.5],[11,103,1.6],[24,102,.95],[31,99,.1]],1.5),5),s(qi(f,.7),v([[0,99,2],[10,99,2.4],[21,100,1.5],[31,99,0]],1),6);let L=c?32:u?62:h?5:36;for(let N=0;N<42;N++){let G=1+o()*65,K=74+37*zr(G/67,2)+o()*12,q=L*(1-G/78)+o()*(h?9:23),X=_(G,K),B=N<10?5.5:1.6+o()*1.9;s(a([jn,d,vi,3156520]),[[G*T,K,X-1,B*.73],[G*T,K-11,X+2,B],[T*G*.87,K-15-q*.47,X+1,B*.58],[T*(G*(u?.54:.78)+o()*6),K-13-q,X+1+o()*13,0]],4)}for(let N=0;N<66;N++){let G=T*(2+o()*60),K=75+38*(G/68)**2+o()*18,q=_(G,K),X=o()*(12+L*(1-yi(G)/71));Ls(i,a([d,vi,jn,4536630]),[[G,K,q],[G*1.02,K-9,q+4],[G*.92+o()*4,K-12-X*.68,q+5],[G*.79+o()*8,K-13-X,q+10]],.42+o()*.97)}for(let N=0;N<21;N++){let G=o()*7;s(a([d,vi,jn]),v([[1+o()*9,114+G,1],[15,111+G,2.4],[25,109+G*.68,1.8],[u?43:33+o()*5,u?104+o()*6:92+o()*11,0]],2),4)}s(d,[[T*83,206,46,9],[T*85,160,40,9],[T*76,124,44,7],[T*55,87,60,0]],6)}if(c||l||h)for(let T=0;T<2;T++){let v=-62+T*9;s(l?15939097:h?3484202:7679785,A([[v-2,173,0],[v,160,.97],[v+4,150,1.4],[v+8,142,.8],[v+14,121,0]],1.2),4,l?Rn:Le)}}function Ls(i,t,e,n){let s=Du(e,3),r;for(let o=0;o<s.length;o++){let a=o/(s.length-1),c=s[o],l=n*(1-a*a),u=[c.map((h,f)=>h+l*(f===2?.45:1)),c.map((h,f)=>h-l*(f===2?.45:1))];r&&i.face(t,Le,r[0],r[1],u[1],u[0]),r=u}}function a_(i,t){let{rand:e,pick:n}=i,s=t==="lin",r=s||t==="star",o=t==="fu",a=[2301472,1249556,3617594,3484971,1644828,1775899];if(r||o){let c=s?391:339,l=s?-7:-35;for(let u=0;u<95;u++){let h=e()*Je,f=be(h),d=We(h),p=e()*16,x=u%4===0?e()*79:e()*18;Ls(i,n(a),[[f*27,c,l+d*25],[f*(39+p),c+32,l+d*44-12],[f*31,c+54+p,l+d*30-25],[f*18+x*.6,c+64+p*.36,l-43-x*.3],[f*6+x,c+33+e()*58,l-56-x]],.4+e()*1.3)}}if(o)for(let c=0;c<120;c++){let l=c*Je/120,u=be(l),h=We(l);Ls(i,n(a),[[u*98,222+e()*22,h*113-9],[u*103,264,h*115-9],[u*78,312,h*84-20],[u*31,344,h*33-35]],1.8)}for(let c=0;c<(r?165:36);c++){let l=1.25+e()*3.8,u=be(l),h=We(l),f=r?78+e()*178:e()*19,d=e()*112,p=r?e()*99-23:e()*21;Ls(i,n(a),[[u*87,233,h*114-12],[u*108+e()*9,175,h*125-19],[u*112+p*.18,105+d*.18,h*124-23-f*.28],[u*97+p*.91,61+d*.48,h*105-18-f*.72],[u*83+p*1.28,8+d,h*99-17-f]],.45+e()*(r?2.9:1.5))}if(s)for(let c=0;c<29;c++){let l=e()*74-90,u=e()*55,h=e()*28;Ls(i,n(a),[[l,257,103],[l+17,214,114],[l+19-h,180,117],[l+9-h,144+u,114],[l-h,96+u,99]],.4+e())}}function c_(i,t){let{cord:e,pick:n,rand:s,oval:r,bead:o}=i,a=t==="star",c=t==="lin",l=t==="fu";if(r(jn,[[81,57,54,-50],[183,95,83,-38],[220,100,102,-20],[239,104,115,-8],[289,93,103,-10],[315,73,82,-13],[330,52,60,-22],[343,24,27,-25]],16),c||a||l){let u=c?391:339,h=c?-7:-35;r(vi,[[322,40,38,h],[u+4,29,28,h],[u+24,41,46,h-10],[u+51,36,37,h-18],[u+61,16,19,h-23]]),r(c?qa:Bi,[[u-7,34,34,h],[u+8,35,35,h]],10,he);for(let f=0;f<10;f++){let d=Je*f/10,p=be(d),x=We(d);e(n([vi,jn,3354682]),[[p*23,u+7,h+x*24,9],[p*42,u+32,h+x*43-10,9],[p*30,u+57,h+x*30-20,11],[p*21,u+63,h-36,8],[p*17+25,u+36+s()*28,h-64-s()*32,0]],5),l&&e(2697267,[[p*90,247,x*102-8,3],[p*91,262,x*102-8,7],[p*73,310,x*79-13,10],[p*29,335,x*31-35,5]],5)}l&&(e(Gs,[[-67,345,h,4],[70,345,h,5]],7,he),o(5352342,71,345,h,9,8,8,6,he))}for(let u=0;u<19;u++){let h=Je*(u/19-.5),f=be(h),d=We(h),p=d>.57;if(p)continue;let x=p?100:c||a?130+s()*65:116,g=(c||a)&&!p?115+s()*94:20;e(n([jn,vi,3157300]),[[f*82,279,d*98-6,9],[f*99,229,d*113-7,p?5:12],[f*102+8,210-x*.38,d*103-21,p?4:13],[f*92+g*.33,208-x*.68,d*104-g*.47,p?2:9],[f*88+g*.52+s()*14,216-x+s()*48,d*89-g,0]],5)}if(c||a)for(let u=0;u<9;u++){let h=2.15+u*.25,f=be(h),d=We(h),p=s()*86;e(n([1512992,vi,3880770]),[[f*83,219,d*114-5,5],[f*105,162,d*133-9,7],[f*116+23,95+p*.72,d*167-22,5],[f*123+79,68+p,d*203-22,3],[f*105+110,79+p*1.3,d*255-16,0]],4)}}function Hu(i,t){return .31*be(4*i+4*t)+.25*be(7*i-8*t)+.17*We(16*i+11*t)+.14*be(33*i+4*t)+.15*We(40*t-8*i)+.15*We(15*t)+.31*t-.17+.54*Math.exp(-((t-.925)**2)/.003)+.35*Math.exp(-((t-.07)**2)/.003)}var Di;function ed(){if(Di)return Di;let i=512,t=new Uint8Array(i*i*4),e=909,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let s=0;s<i*i;s++){let r=Je*(s%i)/i,o=Math.floor(s/i)/i,a=be(79*r+271*o)+.82*be(124*r+68*o)+.5*be(163*r+492*o),c=Hu(r,o)+a*.074+(n()-.5)*.32,l=.62+.19*be(173*r+4*o)+.11*be(67*r-1.9*o)+n()*.34,u=Math.min(1,Math.max(0,.62+c*.43+n()*.21)),h=c>0?[186*u,208*u,237*u]:[50*l,32*l,22*l];t.set([...h,255],s*4)}return Di=new Xn(t,i,i),Di.minFilter=xn,Di.magFilter=Qe,Di.generateMipmaps=!0,Di.wrapS=Kn,Di.needsUpdate=!0,Di}function l_(i){let{face:t,cord:e,pick:n,rand:s}=i,r=144,o=[4666412,6771011,5257525,8480340,5916477];function a(l,u,h=0){let f=be(l*6)+.6*be(l*13-.5)+.35*We(l*17),d=29+310*u+f*u*3;return[be(l)*d,388-149*u-19*u*We(l)+10*u*be(l)+5*u*u*f+h,We(l)*d]}let c;for(let l=0;l<=r;l++){let u=l*Je/r,h=(l+1)*Je/r,f=Array.from({length:29},(d,p)=>{let x=p/28,g=Hu(u,x),m=a(u,x,Math.max(0,g*15)+(s()-.5)*(g>0?4:1.6));return m.uv=[l/r,x],m});if(c)for(let d=0;d<28;d++)t(16777215,4,c[d],c[d+1],f[d+1],f[d]);if(c=f,l===r)break;t(2300954,Le,a(u,0,-10),a(h,0,-10),a(h,1,-11),a(u,1,-11)),t(3680290,Le,a(u,1,-11),a(h,1,-11),a(h,1),a(u,1));for(let d of[.1,.47,.82,.99]){let p=d===.99?-1.5:1;t(d===.99?4732461:4470062,Le,a(u,d-.009,p),a(u,d+.007,p),a(h,d+.007,p),a(h,d-.009,p))}l%4===0&&e(4338479,[[...a(u,0,-10),5],[...a(u,.65,-10),5],[...a(u,1,-13),3]],4);for(let d=0;d<3;d++){let p=u+s()*.04,x=1+s()*.04,g=s()*12;t(n(o),Le,a(p-.006,.06,1.3),a(p+.01,.23,2),a(p+.004,x,-g),a(p-.004,x,-g))}for(let d=0;d<4;d++){let p=u+s()*.04,x=.015+s()*.975,g=Hu(p,x);if(g<-.2)continue;let m=Math.max(0,g*15)+1,M=n([14674673,14149101,td,13623273]);t(M,Le,a(p-.008,x,m),a(p+.005,x+.003,m),a(p+.006,x-.006,m+s()*1.3),a(p,x-.021,m-.4))}if(s()>.84){let[d,p,x]=a(u,1);e(n([td,10073809]),[[d,p,x,4+4*s()],[d,p-10,x,3.5],[d+1,p-14-41*s(),x+1,0]],5,Ws)}}for(let l of[-1,1])e(3813417,[[123*l,271,54,4],[87*l,134,54,3],[43*l,62,51,3],[0,45,43,4]],5)}function u_({oval:i,cord:t,face:e,bead:n}){i(jn,[[222,100,117,-7],[264,108,120,-12],[308,103,117,-13],[324,96,110,-16]],16,Le,.83),i(2302250,[[289,92,82,-41],[388,88,79,-39],[400,80,72,-38]],12,Le,.37);for(let s of[222,309])i(5718320,[[s,103,121,-9],[s+6,103,121,-9]],16,he,.83);i(vi,[[387,89,81,-39],[393,86,79,-39]],12,Le,.37);for(let s of[-1,1]){let r=(o,a,c=0)=>[s*o,a,c-65];t(jn,[[75*s,252,-64,10,12],[155*s,251,-70,10,13],[275*s,240,-89,12,21]],5),e(2499629,Le,r(85,260,9),r(275,264,-11),r(275,219,-11),r(84,241,9)),e(1644834,Le,r(85,260,-9),r(275,264,-35),r(275,219,-35),r(84,241,-9));for(let o of[219,264])t(5260088,[[86*s,o<240?241:260,-65,2],[275*s,o,-88,3]],5,he);n(Bi,96*s,247,-51,9,10,10,6,he)}e(Bi,he,[0,302,112],[-21,272,113],[0,243,114],[21,272,113]),n(5654581,0,271,114,14,17,6,8,he),n(3629915,0,271,119,9,13,5,8,he);for(let s=0;s<42;s++){let r=Je*s/42,o=(a,c)=>[108*Math.sign(be(r))*zr(yi(be(r)),.83),a,122*Math.sign(We(r))*zr(yi(We(r)),.83)-11,c];t(5259315,[o(239,1.1),o(244,1.3)],4,he)}for(let s of[-1,1]){for(let r=0;r<4;r++)t(5455924,[[s*(250+r*5),262,-73,1.2],[s*(250+r*5),222,-73,1.2]],4,he);t(5654068,[[s*84,300,39,2],[s*85,346,28,2],[s*79,392,26,1.5]],5)}}function h_({oval:i,bead:t,cord:e,face:n,rand:s}){i(Mi,[[207,112,127,-6],[254,112,132,-6],[301,97,104,-8],[338,68,75,-8],[360,23,27,-9]],14,he),i(8675396,[[209,119,136,-5],[217,121,138,-5],[229,113,134,-6]],14,he),i(9400658,[[342,54,60,-8],[351,56,61,-9],[365,31,33,-9],[384,21,20,-9]],12,he);for(let r=0;r<12;r++){let o=Je*r/12,a=be(o),c=We(o);t(Bi,a*119,218,c*137-5,6,6,6,5,he),r%2===0&&e(7689279,[[112*a,227,132*c-5,6],[107*a,275,119*c-6,6],[86*a,321,95*c-8,6],[43*a,351,41*c-9,5]],5,he),e(r%2?wo:6497065,[[a*14,373,c*15-8,9],[a*27,404,c*31-30,10],[a*33,410,c*42-89,9],[a*35,370-15*We(r),c*24-158,0]],5)}for(let r=0;r<45;r++){let o=s()*61-30;Ls({face:n},r%2?wo:7607316,[[o*.34,374,-14],[o*.7,407,-44],[o,417,-97],[o*.9,344+s()*54,-147-s()*54]],1+s())}for(let r of[-1,1]){for(let o=0;o<5;o++){let a=218-o*29;for(let c=0;c<9;c++){let l=(u,h,f=0)=>{let d=1.13+(c+u)*.223+o*.022;return[(110+o*2+h*4+f)*be(d)*r,a-h*34,(130+o*2+h*3+f)*We(d)-5]};if(n(o%2?Mi:3750211,he,l(0,0),l(.995,0),l(.995,1),l(0,1)),n(9921588,he,l(0,.89,1),l(.999,.89,1),l(.999,1,1),l(0,1,1)),c%2===0){let u=l(.45,.34,2);t(12355662,...u,3.4,3.4,3.4,5,he),o<4&&e(8336163,[[...l(.27,.63,2),1.8],[...l(.56,1.23,3),1.8]],4)}}}e(qa,[[r*106,219,55,9],[r*87,111,44,9],[r*35,43,52,7]],5)}}function f_({cord:i,bead:t,rand:e,pick:n,face:s}){for(let r of[-1,1]){for(let o=0;o<3;o++){let a=210+36*o,c=79-14*o,l=62-21*o;t(jn,l*r,a,c+17+o*15,24,16,15),t(16721932,l*r,a,c+29+o*15,18,7,6,8,Rn),t(16763496,l*r,a,c+35+o*15,3,6,4,5,Rn);let u=(h,f,d)=>[h*r,f,d];s(9655360,he,u(l-20,a+4,c+22+o*15),u(l+25,a+24,c+13+o*15),u(l+18,a+12,c+24+o*15))}for(let o=0;o<3;o++){let a=r*(o*30+55),c=260-o*12,l=55-49*o;i(3353399,[[r*66,c,l,30],[a*1.23,c+64,l-60,32-o*4],[a*1.54,c+110,l-91,24-o*5],[a*1.6,c+182-o*27,l-73,10],[a*1.2,c+267-o*52,l-2,0]],7,he),i(12330007,[[r*73,c+8,l+32,4],[a*1.28,c+66,l-33,6],[a*1.54,c+113,l-72,4],[a*1.58,c+178-o*28,l-64,0]],5,Rn),i(14365208,[[r*73,c+8,l-27,3],[a*1.21,c+66,l-89,4],[a*1.54,c+113,l-115,2],[a*1.58,c+171-o*28,l-87,0]],5,Rn),i(8736835,[[a*1.51,c+109,l-91,15],[a*1.85,c+158-o*23,l-115,10],[a*1.94,c+213-o*34,l-128,0]],6,he)}for(let o=0;o<6;o++){let a=e()*140;i(n([4727602,vi,7805730]),[[r*79,167,-54,17],[r*(104+a*.26),149+a*.52,-113,12],[r*(118+a*.32),93+a,-199,9],[r*(158+a*.28),86+a,-240,5],[r*198,160+a,-241,0]],6)}}t(16730385,0,311,74,11,29,11,8,Rn),t(16764794,0,313,84,3,18,4,5,Rn)}function Ba(i){let t=id(i+"_head");return o_(t,i),c_(t,i),a_(t,i),i==="lin"&&l_(t),i==="chai"&&h_(t),i==="lu"&&u_(t),i==="star"&&f_(t),t.build()}function Ur({face:i},t,e=!1,n=!1){if(n&&t.length>4){let s=Math.max(...t.map(r=>r[0]));t=Du(t,4);for(let r of t)r[0]=Math.min(r[0],s)}for(let s of[-1,1]){let r;for(let[o,a,c,l]of t){let u=c+(a-c)*(n?.67:.5),h=(p,x)=>[p*l*s,x,o],f=[h(0,a),h(n?.73:.28,a-(a-u)*.24),h(.92,u+(a-u)*.19),h(1,u),h(.84,u-(u-c)*.15),h(.31,c+(u-c)*.32),h(0,c)],d=e?[16170396,7688288,13578277,16733989,4733521,16762796]:[n?8820392:14807551,6980508,14413567,8825543,10928859,16121087];if(r)for(let p=0;p<6;p++){let x=e&&(p===2||p===3)?Rn:Ws;l===0?i(d[p],x,r[p],r[p+1],f[p]):i(d[p],x,r[p],r[p+1],f[p+1],f[p])}r=f}}}function d_(i,t){let{cord:e,pick:n,face:s,rand:r}=i,o=t?2301224:5782065,a=(c,l,u,h,f=he)=>e(h,[[0,0,c,l],[0,0,c+u,l]],12,f);a(-1030,19,2510,o,Le);for(let c=0;c<9;c++){let l=We(c*Je/9)*18,u=be(c*Je/9)*18;e(n([qa,7688515,4074540]),[[l,u,-962,1.5],[l,u,234,2],[l,u,1306,1.6]],4)}e(Mi,[[0,0,-1100,1],[0,0,-1050,26],[0,0,-1e3,24],[0,0,-952,20]],10,he);for(let c of[-1040,-985,-963,-416,-390,252,274,1283,1301,1336])a(c,23,9,Bi);a(-377,21,626,3153696,Le);for(let c=0;c<18;c++)a(-371+34*c,22,12,c%4?6305837:9978666,Le);for(let c=0;c<2;c++){let l=[];for(let u=0;u<=144;u++){let h=u*Je/8*(c?1:-1);l.push([We(h)*22,be(h)*22,-375+619*u/144,1.7])}e(c?9723969:4992546,l,4)}a(1313,23,138,Mi),a(1374,32,54,wo,Le);for(let c=0;c<31;c++){let l=Je*c/31,u=be(l),h=We(l),f=215+r()*229,d=n(t?[16592910,10752029,Vu]:[9180185,wo,Gu,Vu,7082521]),p=r()*44,x=r()*104;e(d,[[u*25,h*25,1398,10],[u*42,h*44-13,1340,12],[u*64,h*63-28,1395-f*.45,9],[u*83+p,h*81-89-x*.68,1395-f*.74,6],[u*87+p+28,h*72-117-x,1395-f,0]],4,t&&c%4===0?Rn:Le)}for(let c=0;c<83;c++){let l=Je*c/83,u=be(l),h=We(l),f=244+r()*272,d=r()*83,p=r()*103;Ls(i,n([9442329,wo,Gu,Vu,6687251]),[[u*29,h*25,1398],[u*45,h*43-19,1340],[u*71,h*68-35,1395-f*.4],[u*82+d*.6,h*80-84-p*.72,1395-f*.72],[u*79+d+17,h*65-93-p,1395-f]],.5+r()*1.8)}e(Mi,[[0,0,1408,36],[0,0,1480,32],[0,0,1553,39],[0,0,1613,22]],12,he);for(let[c,l,u]of[[1408,39,9],[1425,39,7],[1440,33,4],[1538,39,9],[1556,41,16],[1581,36,7]])a(c,l,u,Bi);for(let c=0;c<10;c++){let l=We(c*Je/10),u=be(c*Je/10),h=(f,d)=>[l*f,u*f,d];s(Gs,he,h(37,1454),[l*35-u*11,u*35+l*11,1482],h(40,1526),[l*35+u*11,u*35-l*11,1482]),e(5980209,[[...h(38,1459),3],[...h(38,1494),5],[...h(39,1511),0]],5,he)}Ur(i,[[1580,25,-25,21],[1630,37,-37,20],[1669,66,-66,21],[1738,54,-54,17],[1905,30,-30,10],[2050,0,0,0]],t)}function p_(i,t){let{cord:e,bead:n,face:s}=i,r=t==="chai",o=t==="lu",a=t==="fu",c=r?-450:o?-250:a?-220:-140,l=r?404:o?151:a?130:94,u=r?23:o?18:16,h=o?Gs:Bi,f=(p,x,g,m,M=he)=>e(m,[[0,0,p,x],[0,0,p+g,x]],10,M);f(c+27,u,l-c-16,o?6692634:qa,Le);let d=r?35:21;for(let p=c+45;p<l-14;p+=d)f(p,u+1.6,d*.56,o?3481380:jn,Le);if(e(h,[[0,0,c,8],[0,0,c+14,u+10],[0,0,c+26,u+10],[0,0,c+42,u]],10,he),f(c+47,u+3,8,Mi),f(l-22,u+5,10,h),f(l-10,u+4,54,Mi),f(l+21,u+8,11,h),(r||!o&&!a)&&(f(l,r?59:39,15,Mi),f(l+3,r?61:41,6,h)),o||a)for(let p of[-1,1]){e(h,[[0,0,l,30],[0,61*p,l+5,26],[0,92*p,l+(o?26:-19),18],[0,(o?110:142)*p,l+(o?62:-69),0]],7,he);for(let x of[-1,1])n(Mi,x*25,p*56,l+4,6,15,15,6,he),n(o?Gs:Bi,x*30,p*56,l+4,4,8,8,6,he)}if(o)for(let p of[-1,1]){let x=(g,m)=>[28*p,g,m];s(Gs,he,x(-44,l+6),x(0,l+82),x(44,l+6),x(0,l-29)),n(12790296,p*29,0,l+6,11,19,17,8,he),e(Gu,[[9*p,0,c+31,6],[27*p,-31,c+28,7],[20*p,-121,c+62,10],[11*p,-183,c+39,7],[31*p,-260,c+56,0]],5)}return l}function Za(i){let t=id(i+"_weapon");if(i==="lin"||i==="star")d_(t,i==="star");else{let e=p_(t,i)+28;if(i==="lu"){Ur(t,[[e,41,-41,16],[368,39,-39,14],[1084,32,-32,10],[1221,26,-26,9],[1330,0,0,0]]);for(let n of[-1,1]){t.cord(Gs,[[17*n,0,182,4],[16*n,0,348,4],[14*n,0,551,0]],5,he);for(let s=0;s<5;s++){let r=254+s*39;t.face(Gs,he,[n*14,-14,r],[n*17,0,r+16],[n*14,14,r],[n*17,0,r-16])}}}else if(i==="chai"){Ur(t,[[e,29,-27,17],[552,42,-39,16],[845,50,-57,15],[1097,82,-61,14],[1214,114,-25,12],[1295,146,43,10],[1350,161,161,0]],!1,!0);for(let n=0;n<4;n++){let s=732+85*n,r=40+n*6;t.cord(Bi,[[0,r-18,s-9,5],[0,r+23,s-13,5],[0,r+28,s+12,5],[0,r-18,s+14,5]],6,he)}}else i==="fu"?(Ur(t,[[e,28,-25,14],[612,24,-29,13],[907,13,-56,14],[1004,-18,-107,12],[1060,-78,-182,9],[1043,-150,-239,9],[968,-197,-267,10],[881,-205,-247,8],[776,-159,-159,0]],!1,!0),t.cord(Mi,[[0,-36,130,11],[0,-115,79,12],[0,-131,-53,10],[0,-51,-166,9],[0,0,-182,8]],7,he),Ur(t,[[-152,-71,-89,8],[-55,-114,-174,9],[93,-112,-160,11],[189,-67,-67,0]])):Ur(t,[[e,24,-26,12],[213,27,-31,12],[349,32,-28,10],[420,34,-7,8],[470,43,43,0]],!1,!0)}return t.build()}var{max:sd,min:$a}=Math,m_={thrust:[[-.34,1.026,.04,.24,.21,-.56,.2,.104,-.088,-.117,.12],[-.18,1.21,.47,.12,.026,-.17,.32,.144,-.048,.09,.08],[-.03,1.24,.96,.016,-.04,.12,.48,.186,.012,.261,-.065],[.01,1.2,1.014,.035,-.076,.16,.53,.19,.016,.28,-.07],[-.2,1.14,.415,.31,.04,-.59,.24,.13,-.05,.092,.08]],swipe:[[-.49,1.52,.19,-1.4,.77,-.94,.14,.147,-.07,-.107,.25],[-.497,1.39,.48,-.92,.26,-.58,.27,.185,-.09,.052,.19],[-.051,1.06,.73,.04,.054,.13,.38,.212,0,.22,.067],[.464,.838,.453,1.51,-.27,1.26,.364,.201,.12,.15,-.32],[.36,1.04,.29,1.86,-.19,1.03,.227,.145,.074,.02,-.204]],reverse:[[.395,1.009,.198,1.685,-.43,1.11,.26,.2,.113,-.094,-.277],[.446,1.013,.46,1.07,-.184,.72,.37,.229,.059,.025,-.165],[.012,1.12,.783,.02,.083,.05,.388,.185,.02,.22,0],[-.54,1.551,.34,-1.36,.46,-1.24,.19,.105,-.124,.26,.25],[-.391,1.523,.12,-1.93,.658,-1.35,.108,.096,-.088,.064,.191]],slam:[[-.38,1.746,.175,-.52,1.85,-.59,-.21,.04,-.093,-.193,.165],[-.32,1.749,.493,-.31,.97,-.41,.079,.051,-.068,-.03,.074],[.01,1.173,.73,0,.015,.02,.438,.186,0,.187,0],[.056,.686,.836,.067,-.298,.19,.784,.342,.059,.256,-.122],[.117,.731,.562,.54,-.354,.57,.59,.236,.065,.11,-.121]],heavy:[[-.49,.88,-.065,-2.032,-.34,-1.36,.32,.265,-.128,-.16,.32],[-.462,.817,.437,-1.12,-.139,-.814,.403,.289,-.062,.04,.271],[-.024,1.11,.76,-.006,.009,-.045,.421,.216,-.033,.232,.013],[.435,1.493,.482,1.636,.484,1.344,.18,.124,.13,.282,-.359],[.352,1.726,.286,2.21,.88,1.482,.17,.108,.107,.085,-.268]],pierce:[[-.484,1.369,-.13,.177,-.08,-1.028,.08,.102,-.08,-.148,.038],[-.24,1.373,.44,.13,-.046,-.29,.285,.133,-.03,.058,.044],[0,1.255,.963,0,-.086,.345,.481,.163,0,.247,-.067],[.033,1.18,1.041,-.057,-.106,.482,.58,.231,.063,.285,-.105],[.123,1.03,.531,.381,-.054,.59,.406,.213,.045,.117,-.135]],riposte:[[-.328,1.291,.188,-.981,.491,-.73,.27,.17,-.079,-.01,.172],[-.287,1.327,.398,-.216,.23,-.41,.303,.184,-.051,.062,.127],[-.033,1.215,.914,.032,.022,.13,.45,.2,0,.231,-.024],[.01,1.343,1.037,.093,.128,.25,.492,.194,.01,.293,-.065],[.242,1.458,.475,.973,.317,.874,.24,.129,.081,.094,-.241]],call:[[-.29,1.944,.201,.14,1.24,-.2,-.24,.02,-.08,-.09,.14],[-.124,1.658,.344,-.24,.82,-.42,.04,.13,-.043,.04,.089],[.01,1.12,.614,.043,-.11,.204,.51,.24,.05,.183,-.12],[.06,.717,.513,.13,-1.203,.36,.699,.324,.088,.201,-.162],[.18,.826,.47,.36,-1.02,.32,.621,.24,.08,.089,-.111]]},g_=i=>$a(1,sd(0,i));function qu(i,t){let e=0;for(;e<i.length-2&&i[e+1][0]<t;)e++;let[n,s]=i[e],[r,o]=i[e+1],a=r-n,[c,l]=i[sd(0,e-1)],[u,h]=i[$a(i.length-1,e+2)],f=g_((t-n)/a);return s.map((d,p)=>{let x=o[p]-d,g=(y,_,E)=>y*_<=0?0:(y+_)*E,m=g(d-l[p],x,a/(r-c)),M=g(x,h[p]-o[p],a/(u-n));return d+x*f*f*(3-2*f)+f*(1-f)*(m*(1-f)-M*f)})}function rd(i,t,e,n){let[s,r,o,a,c]=m_[i.pose],l=["thrust","pierce","riposte"].includes(i.pose),u=i.wind,h=i.rec,f=u-$a(u*.35,l?.053:.078);return qu([[0,n],[$a(u*.54,f*.83),s],[f,r],[u,o],[u+(l?.047:.112),a],[u+h*.59,c],[u+h,e]],t)}var od=[-.247,1.064,.312,-.298,.204,-.217,.176,.081,-.027,-.024,.032],Bu=[-.048,1.412,.617,-1.265,.692,-.231,.186,.141,-.021,-.035,.112],ad=[-.365,1.024,.352,-.317,-.279,-.198,.171,.069,-.02,-.01,.059];function ld(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new de,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=cd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let p=cd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function cd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Be(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var{sin:De,cos:Xa,PI:So,max:x_,min:Nr,abs:Zu}=Math,__=2*So;function $u(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function y_(i,t,e,n=!0){let s=new Xn(i,t,t);return s.wrapS=s.wrapT=Kn,s.generateMipmaps=!0,s.magFilter=Qe,s.minFilter=xn,s.repeat.setScalar(e),s.anisotropy=4,s.needsUpdate=!0,n&&(s.colorSpace=ln),s}var Ka;function Hs(){if(Ka)return Ka;let i=512,t=new Uint8Array(i*i*4),e=$u(31),n=[4,16,32,128,256],s=n.map(o=>Float32Array.from({length:o*o},e)),r=(o,a,c)=>{let l=n[c],u=s[c],h=o*l/i,f=a*l/i,d=h|0,p=f|0,x=h-d,g=f-p,m=(M,y)=>u[(p+y)%l*l+(d+M)%l];return((1-x)*m(0,0)+x*m(1,0))*(1-g)+g*((1-x)*m(0,1)+x*m(1,1))};for(let o=0,a=0;o<i;o++)for(let c=0;c<i;c++){let l=r(c,o,0)*45+r(c,o,1)*38+r(c,o,2)*24+r(c,o,4)*25,u=De(c*So/2)*De(o*So/2)*18+De((c+o)*So/4)*7+De(o*So*.5)*8,h=112+l+u+e()*56;t[a++]=Nr(255,h+4),t[a++]=Nr(255,h),t[a++]=Nr(255,h-2),t[a++]=255}return Ka=y_(t,i,1),Ka}function ud(i){let t=$u(6412),e=8,n=[],s=[],r=[],o=[],a=[],c=new Ye;i.add(c);for(let m=0;m<4;m++){let M=[242,210,204,196][m];for(let y=0;y<M;y++){let _=1.13+(y+t())/M*(__-2.26),E=De(_/2),S=1-Zu(Xa(_/2)),A=De(_),T=t(),v=_*14+t()*.23,w=(.33+m*.177+.16*S+.06*De(9*_)+t()*.155)*(1-.13*Zu(A)),k=(.005+.012*t())*(y%5===0?.49:1),L=De(_)*(.16+.009*t()),N=Xa(_)*.162-.02,G=new Dt([6444360,5065027,3222569,4340274,7300436,3814704,9930871][t()*6.24|0]);G.multiplyScalar(.64+.73*t());let K=.16+t()*.14+De(_*18)*.045+De(_*47)*.018,q=s.length/3;for(let X=0;X<=e;X++){let B=X/e,lt=B*w,ft=G.clone().multiplyScalar((1.14-.57*B)*(.68+.49*t()));(m===0||m===1&&t()>.5)&&lt<K*.64&&ft.lerp(new Dt(12964315),(.23+t()*.65)*(1-lt/K)),t()<.015&&X<5&&ft.lerp(new Dt(14805233),.65);for(let xt of[1,.52+T*.25])s.push(0,0,0),o.push(ft.r*xt,ft.g*xt,ft.b*xt);let at=q+X*2;X&&r.push(at-2,at,at+1,at+1,at-1,at-2)}n.push({angle:_,u:A,w:E,back:S,seed:v,length:w,width:k,x0:L,z0:N,random:T,layer:m})}}let l=new de,u=new Kt(s,3);u.setUsage(Of),l.setAttribute("position",u),l.setAttribute("color",new Kt(o,3)),l.setIndex(r);let h=[];for(let m=0;m<s.length/3;m++)h.push(m%2*.116+m%17*.08,Math.floor(m%18/2)*.197);l.setAttribute("uv",new Kt(h,2));let f=new oe(l,new He({side:Se,map:Hs(),bumpMap:Hs(),bumpScale:.001,vertexColors:!0,roughness:.87}));f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,c.add(f);let d=l.clone(),p=new oe(d,new He({color:8549995,side:Se,vertexColors:!0}));p.frustumCulled=!1,c.add(p);let x=d.attributes.position;for(let m of[116,96,145,77,160,107,133]){let M=new Ye;c.add(M);let y=new oe(new Li(1,16,10),new He({color:8394250,emissive:13309697,roughness:.25}));y.scale.set(.029,.015,.012);let _=new oe(new Li(1,8,8),new rn({color:1444359}));_.scale.set(.005,.012,.008),_.position.z=-.009,M.add(y,_),a.push([M,(m*9+4+m%3)*2,y])}let g=0;return function(m,M,y,_=0,E=0,S=0){g+=(E-g)*.125;let A=0;for(let{angle:T,u:v,w,back:k,seed:L,length:N,width:G,x0:K,z0:q,random:X,layer:B}of n){let lt=Xa(T),ft=De(m*3.4+L*1.2);for(let Q=0;Q<=e;Q++){let at=Q/e,xt=at*N,j=Nr(1,xt*5.7),ut=1-(1-j)**2,St=.036*De(m*6-xt*7+lt*4)+.021*De(L+m*5-8*xt),gt=(.228-B*.026+.035*X-.032*M)*ut,Et=K+v*(gt+xt*.03)+xt*xt*(.11+.16*St+g*.18+.05*ft)+.023*De(5*xt+L)*j,ot=.581-(.082+.007*B)*ut-.016*B+.035*X-xt*(.71-.24*M-.076*y)+St*at+.021*k-.064*v*v*at,_t=q+.77*lt*gt-.034*(3-B)*j-(.069+.41*M+.08*y+.06*k+St)*xt*xt-Zu(v)*xt*.28,pt=G*(1-.31*at)*(Q===e?.035:1);u.setXYZ(A,Et+lt*pt,ot,_t-v*pt),x.setXYZ(A++,Et*.955+lt*pt*2.45,ot-.019,_t*.93-v*pt*2.45),u.setXYZ(A,Et-lt*pt,ot-.005,_t+v*pt),x.setXYZ(A++,Et*.955-lt*pt*2.45,ot-.023,_t*.93+v*pt*2.45)}}u.needsUpdate=x.needsUpdate=!0,l.computeVertexNormals(),d.computeVertexNormals();for(let T=0;T<a.length;T++){let[v,w,k]=a[T],L=_>=3||_===2&&T<3||_===1&&T===0&&S>.25,N=x_(0,Nr(1,.32+S*1.2+.68*De(m*2.1-T*1.91)));v.visible=L&&N>.08,v.visible&&(v.position.fromBufferAttribute(u,w),v.position.z-=.019,v.rotation.set(-.29,(T%2?1:-1)*T*.078,T%2?.17:-.19),v.scale.y=N,k.material.emissiveIntensity=.42+N*.96)}}}function hd(i,t,e,n,s){let a=new de,c=[],l=[],u=[],h=new Dt(t),f=$u(82),d=Array.from({length:13},()=>f()*.135);for(let m=0;m<=36;m++)for(let M=0;M<13;M++){let y=m*13+M;m&&M&&c.push(y-13-1,y-13,y,y-13-1,y,y-1);let _=(.52+.64*f())*(.7+.3*De(M*.91+m*.32));l.push(h.r*_,h.g*_,h.b*_),u.push(m/36*3,M/13*.54)}let p=new Be(new Float32Array(481*3),3);a.setAttribute("position",p),a.setAttribute("color",new Kt(l,3)),a.setIndex(c),a.setAttribute("uv",new Kt(u,2));let x=new He({map:Hs(),vertexColors:!0,side:Se,emissive:s?4653313:1310720,roughness:.91}),g=new oe(a,x);return g.frustumCulled=!1,i.add(g),(m,M,y,_,E)=>{for(let S=0;S<=36;S++){let A=S/36,T=A*e,v=m*5.4-T*6.8+n*.3,w=De(v*.59),k=.067*De(v*1.22),L=n*.05+T*(.56+.22*w-.26*M)+k*T+A*A*E*.35,N=.596+T*(.092*w-.178+.24*M+.13*y)+k*Nr(1,T*4),G=-.13-T*(.77+.27*M)+De(T*7)*.038,K=(n>0?.061:.041)*(1-.31*A);for(let q=0;q<13;q++){let X=(q/12-.5)*2,B=.76*De(v)+n*.26,lt=d[q]*A**8;p.setXYZ(S*13+q,L+X*K*De(B)-lt*.35,N+X*K*Xa(B)+.011*De(q*1.46+v)+A*A*.012*De(1.73*q+v*2),G+.019*De(X*4+v)+lt)}}p.needsUpdate=!0,a.computeVertexNormals()}}var fe=(i=0,t=0,e=0)=>new W(i,t,e),{sin:jt,cos:hn,PI:Pr,sqrt:v_,abs:fd,min:Zi,max:$i}=Math,Ya=Pr*2,Ds=i=>$i(0,Zi(1,i)),wi=i=>(i=Ds(i),i*i*(3-2*i)),Bn=(i,t,e)=>i.map((n,s)=>n+((t[s]??0)-n)*e),M_=(i,t)=>new Dt(i).multiplyScalar(t);function gs(i,t=0,e=0,n=0){let s=new Ye;return s.position.set(t,e,n),i?.add(s),s}var dd=fe(0,-1,0);function Vr(i,t,e,n=0,s=0,r=0){let o=new oe(t,new He({color:e,roughness:.83,side:Se}));return o.position.set(n,s,r),i.add(o),o}function Ze(i,t,e,n,s,r,o,a){let c=Vr(i,new Li(1,10,7),a,t,e,n);return c.scale.set(s,r,o),c}function hi(i,t,e,n,s,r=n){let o=e.clone().sub(t),a=Vr(i,new wr(n,r,o.length(),6),s);return a.position.copy(t).lerp(e,.5),a.quaternion.setFromUnitVectors(fe(0,1,0),o.normalize()),a}function an(i,t,e,n=.04,s=32,r=0){let o=[],a=[],c=[],l=[];t.forEach(([h,f,d,p=0],x)=>{for(let g=0;g<s;g++){let m=Ya*g/s,M=jt(m*9+h*6)+jt(m*6+h*3.2)*.67+jt(m*4-h*4)*.48+jt(23*m-h*33)*.21+.31*hn(h*72+jt(3*m)*2.4);l.push(jt(m)*f*3+hn(m)*.12,h*3-.06*jt(m*3));let y=1+M*n;o.push(jt(m)*f*y,h+(x===t.length-1?jt(m*5)*r+jt(m*3+.5)*r*.5:0),p+hn(m)*d*y);let _=x*s+g,E=x*s+(g+1)%s;x&&a.push(_-s,_,E,E,E-s,_-s),c.push(.85+M*.13)}});let u=new de;return u.setAttribute("position",new Kt(o,3)),u.setIndex(a),u.computeVertexNormals(),u.userData.shade=c,u.setAttribute("uv",new Kt(l,2)),Vr(i,u,e)}function Wr(i){let t=[];for(let s of[...i.children]){if(!s.isMesh)continue;s.updateMatrix();let r=s.geometry;r.applyMatrix4(s.matrix);let o=[];for(let c=0;c<r.attributes.position.count;c++){let l=s.material.color.clone().multiplyScalar(r.userData.shade?.[c]??1);o.push(l.r,l.g,l.b)}r.setAttribute("color",new Kt(o,3));let a=r.attributes.uv;if(!r.userData.shade){let c=r.attributes.position;for(let l=0;l<a.count;l++)a.setXY(l,(c.getX(l)+.52*c.getZ(l))*4.2,(c.getY(l)-.31*c.getZ(l))*4.2)}t.push(r),s.material.dispose(),i.remove(s)}if(!t.length)return;let e=ld(t);for(let s of t)s.dispose();let n=new oe(e,new He({map:Hs(),bumpMap:Hs(),bumpScale:.0036,vertexColors:!0,roughness:.63,metalness:.13,side:Se}));n.castShadow=!0,n.receiveShadow=!0,i.add(n)}var md={lin:[2568251,3885395,5323826,12293212,13114643,6515825],chai:[2434859,5457210,3550766,10978644,9855028,6842470],fu:[1321778,2642266,2434859,10260844,2053468,4351086],lu:[5511955,9316891,2695716,13670980,4855577,11956800],star:[1643292,3149593,1642005,10043685,14554635,5252660]};function w_(i,t){let e=t==="star",n=92,s=10,r=[],o=[],a=[],c=[],l=[],u=!1;for(let p=0;p<3;p++)for(let x=0;x<=n;x++){let g=.79+x/n*(Ya-1.58),m=jt(x*15.7213+p*3.93)*.35+.5+.15*jt(x*1.95),M=(.305+.252*p+.16*m+.122*jt(g/2))*(u?1:.9),y=M_(e?3543582:u?14405574:md[t][0],.46+m*1.08);for(let _=0;_<=s;_++){let E=_/s,S=r.length/3;r.push(0,0,0),l.push(x/n,1-E);let A=y.clone().multiplyScalar(1-E*.36);o.push(A.r,A.g,A.b);let T=jt(g/2);c.push([E,g,m,M,p,T]),x&&_&&a.push(S-s-2,S-s-1,S,S,S-1,S-s-2)}}let h=new de;h.setAttribute("position",new Kt(r,3)),h.setAttribute("color",new Kt(o,3)),h.setIndex(a),h.setAttribute("uv",new Kt(l,2));let f=new oe(h,new He({map:Hs(),side:Se,vertexColors:!0,roughness:1}));f.frustumCulled=!1,f.castShadow=!0,i.add(f);let d=h.attributes.position;return(p,x,g,m=0)=>{for(let M=0;M<c.length;M++){let[y,_,E,S,A,T]=c[M],v=y*S,w=.06*jt(p*6-v*8+hn(_)*3)+.035*jt(p*9+_*5-v*15),k=.164+Zi(.247,v*1.78)+.086*v+.038*E-A*.045,L=jt(_)*k+v*v*w,N=.594-v*(.89-.28*x)-.015*A+v*(w+.2*g)+E*.022,G=hn(_)*k*.79-.034*(2-A)-v*v*(.08+x*.53+T*.17+w+g*.21);d.setXYZ(M,L,N,G)}d.needsUpdate=!0,h.computeVertexNormals()}}function pd(i,t,e,n,s){let[r,o,a,c,,l]=t,u=gs(i),h=gs(i),f=gs(i),d=e?.33:.448,p=e?.312:.44;if(e){an(u,[[.092,.042,.045],[.034,.093,.094],[-.04,.091,.095],[-.061,.105,.104],[-.085,.108,.107],[-.118,.097,.096],[-.142,.106,.109],[-.178,.097,.099],[-.206,.11,.11],[-.232,.093,.091],[-.248,.112,.101],[-.28,.098,.1],[-.303,.094,.095],[-.324,.072,.075],[-.36,.056,.06]],o,.066,48);for(let _=0;_<3;_++){let E=.065-_*.058,S=.121-.007*_;an(u,[[E,S-.034,S-.026],[E-.035,S,S+.004],[E-.085,S+.005,S+.011],[E-.093,S+.002,S+.006]],_===0?a:l,.013),an(u,[[E-.071,S+.009,S+.014],[E-.078,S+.012,S+.016],[E-.085,S+.006,S+.014]],_===0?c:a,.013);for(let A=0;A<9;A++){let T=A*.4-.15;Ze(u,n*jt(T)*(S+.006),E-.055,hn(T)*(S+.012),.0055,.0055,.006,c)}}an(u,[[-.19,.103,.106],[-.231,.102,.105]],a),an(u,[[-.196,.107,.111],[-.207,.106,.108]],c),an(h,[[.04,.083,.083],[-.055,.097,.09],[-.23,.069,.075],[-.297,.05,.05]],a);for(let _=0;_<4;_++){let E=.091-_*.008;an(h,[[-.06-_*.055,E+.005,E+.003],[-.107-_*.055,E,E]],_%2?r:l)}for(let _ of[.065,.246])an(h,[[-_,.096-_*.095,.1-_*.105],[-_-.016,.096-_*.095,.1-_*.105]],c,.01);for(let _=0;_<9;_++){let E=Ya*_/9,S=.092;hi(h,fe(jt(E)*S,-.066,hn(E)*S),fe(jt(E)*.07,-.246,hn(E)*.074),.0043,a),Ze(h,jt(E)*S,-.084,hn(E)*S,.006,.006,.006,c)}Ze(f,0,0,0,.054,.052,.061,a);for(let _=0;_<4;_++){let E=_*.023-.032;Ze(f,n*.034,.006,E,.023,.036,.013,a),Ze(f,n*.014,-.021,E,.036,.021,.013,s==="star"?r:8413260)}Ze(f,-n*.047,.005,.035,.031,.035,.042,a)}else{an(u,[[.07,.12,.108],[-.19,.141,.128],[-.37,.116,.12],[-.44,.109,.103],[-.48,.089,.074]],r,.068),an(h,[[.055,.087,.095],[-.075,.095,.106],[-.36,.066,.072],[-.462,.064,.066]],a);for(let _=0;_<6;_++){let E=.096-.0053*_;an(h,[[-.066-_*.055,E,E+.012],[-.117-_*.055,E+.002,E+.003]],_%2?r:l,.018)}an(h,[[-.032,.106,.115],[-.051,.104,.113]],c),Ze(f,0,-.025,.066,.082,.07,.163,1906968),Ze(f,0,-.074,.061,.085,.029,.17,1052435),Ze(f,0,-.062,.175,.081,.038,.064,a)}Wr(u),Wr(h),Wr(f);let x=fe(),g=fe(),m=fe(),M=fe();function y(_,E,S){x.subVectors(E,_);let A=x.length();x.normalize(),g.copy(S).addScaledVector(x,-x.dot(S)).normalize();let T=Zi(d,(A*A+d*d-p*p)/(2*$i(.01,A)));M.copy(_).addScaledVector(x,A>d+p?A*d/(d+p):T).addScaledVector(g,v_($i(1e-5,d*d-T*T))),u.position.copy(_),h.position.copy(M),f.position.copy(E),m.subVectors(M,_),u.scale.y=m.length()/d,u.quaternion.setFromUnitVectors(dd,m.normalize()),m.subVectors(E,M),h.scale.y=m.length()/p,h.quaternion.setFromUnitVectors(dd,m.normalize())}return{solve:y,end:f}}function S_(i){let t=new de,e=[],n=[],s=[],r=23,o=7;for(let l of[-1,1])for(let u=0;u<3;u++)for(let h=0;h<=r;h++){let f=n.length/3;for(let d=0;d<o;d++){n.push(0,0,0);let p=(d===4||d===5)&&h%2===0;e.push(...p?[.54,.036,.018]:[.043,.019,.027]);let x=f+d,g=f+(d+1)%o;h&&s.push(x-o,g-o,x,g-o,g,x)}}let a=new Kt(n,3);t.setAttribute("position",a),t.setAttribute("color",new Kt(e,3)),t.setIndex(s);let c=new oe(t,new He({vertexColors:!0,roughness:.49,side:Se}));return c.frustumCulled=!1,c.castShadow=!0,i.add(c),(l,u,h)=>{let f=0;for(let d of[-1,1])for(let p=0;p<3;p++)for(let x=0;x<=r;x++){let g=x/r,m=.061*(1-g*g)+.002,M=l*2.1+p*4+g*6.8+d*2,y=d*(.09+.88*g+jt(g*3.7)*.23+g*.22*jt(M)),_=.43+g*(.87-p*.67+.38*jt(M*.83)-u*.13+h*.34),E=-.11-g*(.56+.37*jt(M*.72)+u*.4)+g*g*g*.94;for(let S=0;S<o;S++){let A=S/o*Ya;a.setXYZ(f++,y+hn(A)*m*.42,_+hn(A)*m,E+jt(A)*m)}}a.needsUpdate=!0,t.computeVertexNormals()}}function ja(i){let t=new Ye,e=gs(t),n=gs(e),s=md[i],[r,o,a,c,l,u]=s,h=i==="lin",f=i==="star",d=h||f,p=i==="lu",x=i==="fu",g=i==="chai"?1.06:1,m=Ba(i),M=Za(i),y=gs(n),_=gs(e),E=x?Za(i):null,S=h?Za("knife"):null;S&&(t.add(S),S.visible=!1),t.add(M),E&&t.add(E),m.position.y=.555,n.add(m),an(y,[[.59,.119,.11],[.51,.235,.15],[.44,.246,.164],[.23,.211,.161],[.08,.176,.145],[-.05,.195,.152]],o),an(y,[[.18,.19,.159],[.092,.186,.16],[.038,.207,.179]],a);for(let J of[.068,.155])an(y,[[J,.206,.175],[J-.013,.207,.176]],c);for(let J of[-1,1]){hi(y,fe(.12*J,.576,.05),fe(-.12*J,.175,.13),.039,r),hi(y,fe(.117*J,.575,.078),fe(-.116*J,.175,.15),.01,c);let U=!x;if(U)for(let Nt=0;Nt<6;Nt++)for(let Mt=0;Mt<8;Mt++){let kt=(Mt+.5)*.194*J,bt=jt(kt),Qt=hn(kt),Ut=.181+Nt*.049+.03*fd(bt),F=.199+Nt*.012,b=.164+Nt*.007,Y=Vr(y,new ri(.046,.055,.014),Nt%2?u:r,bt*F,Ut,Qt*b);Y.rotation.order="YXZ",Y.rotation.y=kt,Y.rotation.x=.11;let ht=Vr(y,new ri(.044,.006,.006),a,bt*(F+.008),Ut-.019,Qt*(b+.008));ht.rotation.y=kt,Ze(y,bt*(F+.009),Ut+.011,Qt*(b+.009),.005,.005,.005,Nt%2?c:13806961)}if(U){let Nt=fe(.154*J,.54,.126),Mt=fe(.091*J,.173,.173);hi(y,Nt,Mt,.015,a);for(let kt=0;kt<12;kt++){let bt=kt/12;Ze(y,(.154-.063*bt)*J,.54-.367*bt,.142+bt*.046,.005,.006,.005,c)}}if(hi(y,fe(.088*J,.55,.139),fe(-.066*J,.38,.205),.018,r),hi(y,fe(.088*J,.56,.15),fe(-.066*J,.39,.215),.006,c),x||p)for(let Nt=0;Nt<4;Nt++){let Mt=.23+Nt*.052;hi(y,fe(.01*J,Mt,.199),fe(.104*J,Mt,.179),.006,c)}for(let Nt=0;Nt<5;Nt++){let Mt=J*(Nt+.2)*.55;Ze(y,jt(Mt)*.201,.109,hn(Mt)*.171,.024,.025,.021,c)}}Ze(y,0,.11,.166,.056,.05,.026,c),Ze(y,0,.11,.189,.035,.032,.014,r);for(let J=0;J<10;J++)Ze(y,.024*jt(J*.628),.11+.025*hn(J*.628),.199,.007,.007,.004,c);Ze(y,0,.11,.206,.014,.015,.009,p?5808779:10124126),an(y,[[.632,.117,.12],[.616,.141,.136],[.601,.148,.139],[.582,.151,.15],[.558,.181,.159],[.536,.188,.171],[.516,.191,.162],[.489,.121,.192]],l,.083,56,.021);for(let J=0;J<3;J++)Ze(y,.09-J*.1,.559+J*.012,-.093,.104,.059,.076,l);y.scale.x=g,Wr(y);let A=p?.67:x?.36:.51;an(_,[[.057,.187,.146],[-.059,.24,.195],[-A*.4,.253,.202,-.018],[-A*.66,.271,.222,-.03],[-A*.8,.282,.238,-.051],[-A,.301,.243,-.095]],r,.06,48,.044),an(_,[[-A+.084,.305,.246,-.073],[-A+.056,.306,.252,-.075]],p?c:a,.06,48,.019);for(let J of[-1,1])for(let U=0;U<6;U++){let Nt=Vr(_,new ri(.029,.071,.271),U%2?r:u,J*(.232+U*.012),-U*.057,-U*.016);Nt.rotation.z=J*.3,Nt.rotation.x=.25;for(let Mt of[-.112,0,.112])Ze(_,J*(.247+U*.012),-U*.057-Mt*.2,Mt-U*.016,.012,.012,.012,c)}h&&(hi(_,fe(-.181,.1,.16),fe(-.345,-.22,-.4),.033,a,.048),hi(_,fe(-.181,.1,.16),fe(-.15,.17,.256),.029,c),Ze(_,.234,-.122,-.137,.088,.098,.094,9720097),Ze(_,.234,-.021,-.137,.059,.065,.06,11298100),hi(_,fe(.235,.075,-.136),fe(.224,.019,-.135),.021,c)),Wr(_);let T=[-1,1].map(J=>pd(t,s,!0,J,i)),v=[-1,1].map(J=>pd(t,s,!1,J,i)),w=[];if(h?w.push(ud(n)):(f||p)&&w.push(w_(n,i)),f&&w.push(S_(n)),d||x)for(let J of[-1,1])w.push(hd(n,l,J>0?1.18:.81,J,f));t.traverse(J=>{J.isMesh&&(J.castShadow=!0)});let k=[];t.traverse(J=>{J.material?.emissive&&k.push([J.material,J.material.emissive.clone()])});let L=0,N=0,G=0,K,q,X,B,lt,ft=0,Q=0,at=0,xt=0,j,ut=0,St=0;function gt(J,U,Nt,Mt){let kt=J.state;J!==X&&(X=J,K=U,q=void 0,lt="",j=J.yaw,N=0,xt=0,ut=0),(J.serial!==q||kt!==lt)&&(B=K.slice(),lt=kt,q=J.serial,ft=0),ft+=Mt;let bt=Math.atan2(jt(J.yaw-j),hn(J.yaw-j));Mt>0&&(xt+=($i(-1,Zi(1,bt/(Mt*6)))-xt)*(1-Math.exp(-12*Mt))),j=J.yaw;let Qt=U;return kt==="attack"?Qt=rd(J.action,Nt,U,B):(kt==="parry"||kt==="guard")&&(Qt=Bn(B,kt==="parry"?Bu:[-.03,1.222,.55,-1.42,.527,-.352,.227,.184,-.043,-.093,.194],wi(ft/(kt==="parry"?.054:.113)))),Qt}let Et=gs(t);h&&(Ze(Et,0,0,0,.09,.112,.09,9983014),Ze(Et,0,0,.115,.06,.063,.06,11627320),hi(Et,fe(0,0,.14),fe(0,0,.206),.022,c),Wr(Et));let ot=fe();function _t(J,U,Nt){let{state:Mt,elapsed:kt,duration:bt,action:Qt}=J,Ut=Ds(kt/bt),F=Mt==="dead"||Mt==="kneel",b=F?J.plead?1:wi(kt/.55):0,Y=Mt==="dead"?wi((kt-.34)/.62):0,ht=Mt==="hurt"?jt(Ut**.5*Pr):0,ct=Mt==="dodge"?jt(Ut*Pr):0,rt=Mt==="guard"||Mt==="parry",zt=Mt==="broken"?Zi(1,kt*7,(bt-kt)*6):0,yt=Mt==="attack",At=Mt==="drink"?Zi(1,kt*4,(bt-kt)*4):0,te=Mt==="finish",vt=te?wi((kt-.28)/.14)*(1-wi((kt-.66)/.29)):0,Pt=Ds(J.speed/4.5);N+=(Pt-N)*(1-Math.exp(-Nt*14)),L+=Nt*J.speed*3.19;let I=jt(U*2.72+J.pos.x)*.009,z=Bn(d?od:ad,d?[-.28,.98,.24,-.187,.131,-.44,.324,.108,-.013,.07,.106]:[-.388,.926,.074,-.548,-.245,-.38,.317,.093,-.011,.076,.109],N*.89);z[0]+=xt*.06,z[1]+=I*.8,z[3]+=jt(U*1.34)*.047+xt*.118,z[4]+=I*2+.018*jt(U*1.41);let C=gt(J,z,kt,Nt);if(Mt==="threat"&&(C=[-.32,1.12,.27,.32,-.79,.15,.21,.055,-.015,.018,.04]),te&&(C=Bn(C,Bn([-.39,1.39,.15,-.4,.19,-.8,.14,.08],[.01,1.12,.87,0,-.36,1.18,.59,.24],vt),Ds(Zi(kt*6,(bt-kt)*3)))),(zt||F)&&(C=Bn(C,[-.5,.43,.25,-.58,-.1,0,.83,.2],$i(b,zt))),J.plead&&(C=[-.42,.22,.33,-.13,-.16,.12,.3,.18]),J.offer&&(C=Bn(C,[-.33,.79,.42,.3,.96,.18,.65,.138],b)),ct&&(C=Bn(C,[-.36,.52,.21,-.53,.15,-.28,.93,.42],ct)),At&&(C=Bn(C,[.4,.85,.24,.52,.63,-.22,-.14,.01],At)),ht&&(C=Bn(C,[-.45,1.17,.09,-1.37,.2,-.87,-.33,.14],ht)),!yt&&!rt&&ft<.13&&(C=Bn(B,C,wi(ft/(Mt==="hurt"?.067:.124)))),J.clash>0&&J.kind==="lin"){let Ft=Ds(1-J.clash/.235);C=qu([[0,Bu],[.35,[-.156,1.352,.415,-1.689,.581,-.49,.296,.192,-.057,-.142,.223]],[.76,[.041,1.55,.61,-.647,.481,.34,.21,.141,.076,.075,-.19]],[1,C]],Ft)}if(J.clash>0&&J.kind!=="lin"&&Mt==="hurt"){let Ft=Bn([.139,d?1.239:1.376,.684,d?.047:.103,d?.078:.194,.05,.368,.136,0,.17,0],[-.468,1.617,.162,-1.38,1.03,-.68,-.241,.087,-.08,-.08,.25],wi((.24-J.clash)/.167));C=Bn(C,Ft,wi(J.clash/.091))}for(J.clash>0&&J.kind!=="lin"&&Mt==="idle"&&(C=Bn(C,[-.21,1.027,.58,.8,.98,-.22,.27,.14,-.04,-.073,.147],wi(J.clash/.16))),C.every(Number.isFinite)||(C=z);C.length<11;)C.push(0);K=C;let[H,it,O,V,D,tt,dt,st,mt,It,Lt]=C,Ct=.938-st+.035*jt(2*L-.8)*N+I-.21*b,Yt=Mt==="dodge"?J.dodgeDir-J.yaw:0;e.position.set(.032*hn(L)*N+mt+.109*jt(Yt)*ct,Ct,.024+st*.32+It),e.rotation.set(.04*N,tt*.364+.127*jt(L)*N,Lt*.206+xt*.059,"YXZ"),_.rotation.x=.21*N+.1*jt(L)*N+.21*st,n.rotation.set(dt,tt*.636+.078*hn(L)*N,Lt*.794+.037*jt(L)*N-ht*.3+xt*.122,"YXZ"),m.rotation.set(.012-dt*.64-(J.plead?.47:0)+ht*.27+zt*.46-.42*At,-.757*tt-.1*jt(L)*N-xt*.26,.036*jt(U*2)-Lt*.41,"YXZ"),e.updateMatrix(),n.updateMatrix();let Vt=1-Math.exp(-Nt*14);Q+=((J.side||0)-Q)*Vt,at+=((J.forward||0)-at)*Vt;for(let Ft=0;Ft<2;Ft++){let Jt=Ft*2-1,ye=(L/6.28318+.5*Ft)%1,Ee=ye<.48,ge=Ee?ye/.48:(ye-.48)/.52,Mn=(Ee?.5-ge:wi(ge)-.5)*N*.98,Cn=$i(0,It)*.89,wn=Jt*(.188+st*.26-.054*N)-Mn*Q*.51+Jt*.074*ct+jt(Yt)*Jt*ct*.093,Ki=(Jt*(.261+.25*st)+$i(Jt,0)*Cn)*(1-.939*N)+Mn*at-.287*b,Sn=.101+.205*N*(Ee?0:jt(Pr*ge)**1.6)+$i(0,Jt)*jt(Zi(1,$i(0,Cn*4.6))*Pr)*.042+.096*ct*(Jt===1?.48:1);(J.plead||J.offer)&&(Ki-=Jt*.15),v[Ft].solve(fe(Jt*.107,-.02,0).applyMatrix4(e.matrix),fe(wn,Sn,Ki),fe(Jt*.49,-.241,1)),v[Ft].end.rotation.set(Ee?0:.32*N*jt(ge*2*Pr),Jt*.31-Q*.29*N+.22*tt,0,"YXZ")}let me=(te||Mt==="threat")&&J.knife&&S;M.visible=!me&&!J.plead,S&&(S.visible=!!me);let le=me?S:M;if(le.position.set(H,it+I+.02*jt(L)*N-.115*b,O),le.rotation.set(-D,V,0,"YXZ"),E&&(E.position.set(.46,1.16+jt(L)*N*.18,.22),E.rotation.set(yt?-.08:-.69,yt?.84:.29,.15,"YXZ")),h&&(Et.visible=At>.1,Et.position.set(-.15,1.65,.359),Et.rotation.x=.69,Et.rotation.y=2.68),d&&!me){let Ft=fe(0,0,1).applyQuaternion(le.quaternion),Jt=Ds((O-.42)/.53),ye=[-.257-.22*Jt,.226-.318*Jt];for(let Ee=0;Ee<3;Ee++)for(let ge=0;ge<2;ge++){let Mn=fe((ge*2-1)*.205*g,.46,0).applyMatrix4(n.matrix).applyMatrix4(e.matrix),Cn=le.position.clone().addScaledVector(Ft,ye[ge]).sub(Mn),wn=Cn.length();wn>.684&&le.position.addScaledVector(Cn,-(wn-.684)/wn)}}for(let Ft=0;Ft<2;Ft++){let Jt=Ft*2-1,ye=fe(Jt*.205*g,.46,0).applyMatrix4(n.matrix).applyMatrix4(e.matrix),Ee=Ds((O-.42)/.53),ge=fe(0,0,d&&!me?Ft?.226-.318*Ee:-.257-.22*Ee:0).applyQuaternion(le.quaternion).add(le.position);if((!d&&Ft===1||me&&Ft===1)&&(ge=E?.position||fe(.34,1.03-st,.24+.205*jt(L)*N)),J.plead&&(ge=fe(Jt*.112,.82,.54)),At&&Ft===0&&ge.lerp(Et.position,At),!d||me){let Mn=ge.clone().sub(ye);Mn.length()>.699&&ge.copy(ye).add(Mn.setLength(.699)),Ft||le.position.copy(ge)}T[Ft].solve(ye,ge,fe(Jt*.61,-.81,-.39)),T[Ft].end.quaternion.copy(le.quaternion)}for(let Ft of w)Ft(U,N,Zi(1,ct+.35*fd(tt)+.83*vt),J.mad,tt-.12+.71*xt,J.haunt);if(t.position.copy(J.pos),t.rotation.set(0,J.yaw,0),Y&&(t.rotation.x=Y*1.48,t.position.y+=Y*.19),J.flash>0||G>0)for(let[Ft,Jt]of k)Ft.emissive.copy(Jt),Ft.emissive.r+=J.flash*.13,Ft.emissive.g+=J.flash*.037,Ft.emissive.b+=J.flash*.022;G=J.flash}function pt(J=1){let U=S?.visible?S:M;return ot.set(0,0,J*(U===S?.47:d?2.05:x?1.06:1.34)),U.localToWorld(ot).clone()}function Wt(){t.traverse(J=>{J.isMesh&&(J.geometry.dispose(),J.material.dispose())})}return{root:t,pose:_t,tip:pt,dispose:Wt}}var Ja=Math.random,Ie=(i,t)=>Gi(i,t,Ja());function Lr(i,t=128){let e=document.createElement("canvas");e.width=t,e.height=t;let n=e.getContext("2d");return n.scale(t/128,t/128),i(n),new Mr(e)}function gd(i,t){let n=new de,s=new Be(new Float32Array(108),3),r=[],o=[];for(let u=0;u<18;u++)r.push(0,u/17,1,u/17),u&&o.push(2*u-2,2*u,2*u+1,2*u+1,2*u-1,2*u-2);n.setAttribute("position",s),n.setAttribute("uv",new Kt(r,2)),n.setIndex(o);let a=Lr(u=>{let h=u.createLinearGradient(0,0,128,0);h.addColorStop(0,"#fff0"),h.addColorStop(.93,"#ffffffa8"),h.addColorStop(.973,"#fff"),h.addColorStop(1,"#fff3"),u.fillStyle=h,u.fillRect(0,0,128,128),u.globalCompositeOperation="destination-in",h=u.createLinearGradient(0,0,0,128),h.addColorStop(0,"#fff0"),h.addColorStop(1,"#fff"),u.fillStyle=h,u.fillRect(0,0,128,128)}),c=new oe(n,new rn({color:t,map:a,side:Se,transparent:!0,depthWrite:!1,blending:Hn}));c.frustumCulled=!1,i.add(c);let l=[];return(u,h,f)=>{if(h.elapsed===0&&f===0){l=[],c.visible=!1;return}if(l.forEach(p=>p.age+=f),(h.state==="attack"&&h.elapsed>h.action.wind-.121&&h.elapsed<h.action.wind+.142||h.clash>.05||h.state==="finish"&&h.elapsed<.6)&&f>0&&(l.unshift({tip:u.tip(),base:u.tip(.39),age:0}),c.material.color.set(h.action?.danger?16723985:t)),l=l.filter(p=>p.age<.153).slice(0,18),c.visible=l.length>1,!!c.visible){for(let p=0;p<18;p++){let x=p*2,{tip:g,base:m}=l[xe(p,l.length-1)];s.setXYZ(x,m.x,m.y,m.z),s.setXYZ(x+1,g.x,g.y,g.z)}c.material.opacity=we(1-l[0].age/.153)*.61,s.needsUpdate=!0}}}function b_(i){let t=Lr(n=>{n.strokeStyle="#ff8c68",n.translate(64,64);for(let s of[60,57,45,22])n.lineWidth=s===60?.8:.4,n.beginPath(),n.arc(0,0,s,0,Ce*2),n.stroke();for(let s=0;s<36;s++)n.rotate(Ce/18),n.strokeRect(-1.2,47,2.4,7),s%6===0&&(n.beginPath(),n.moveTo(0,45),n.lineTo(12,10),n.lineTo(0,16),n.lineTo(-12,10),n.closePath(),n.stroke());n.fillStyle="#b20805a0",n.beginPath(),n.arc(0,0,60,0,2*Ce),n.fill(),n.fillStyle="#fff",n.font="bold 28px serif",n.fillText("\u715E",-14,10)},512),e=new oe(new un(4.14,4.14),new rn({map:t,transparent:!0,depthWrite:!1}));return e.rotation.x=-Ce/2,e.visible=!1,i.add(e),e}function xd(i){let t=Lr(Q=>{let at=Q.createRadialGradient(64,64,1,64,64,64);at.addColorStop(0,"#fff"),at.addColorStop(.34,"#ffffff98"),at.addColorStop(1,"#fff0"),Q.fillStyle=at,Q.fillRect(0,0,128,128)}),e=[0,1].map(()=>{let Q=new oe(new un(2.27,1.53),new rn({map:t,transparent:!0,opacity:.84,color:462880,depthWrite:!1}));return Q.rotation.x=-Ce/2,i.add(Q),Q}),n=[];for(let Q=0;Q<6600;Q++)n.push(Ie(-22,22),Ie(0,15),Ie(-22,22));let s=new de,r=new Kt(n,3);s.setAttribute("position",r);let o=new Wi(s,new ds({size:.078,opacity:.84,transparent:!0,map:t,depthWrite:!1,color:16186111}));o.frustumCulled=!1,i.add(o);let a=new Wi(new de,new ds({size:.044,color:16738855,map:t,transparent:!0,depthWrite:!1,blending:Hn}));a.geometry.setAttribute("position",new Kt(n.slice(0,1350),3)),a.frustumCulled=!1,i.add(a);let c=new fs(new Fa(1),new rn({toneMapped:!1,side:Se}),360);c.frustumCulled=!1,c.count=0,i.add(c);let l=[],u=new Ke,h=pe(0,1,0),f=new br(16757052,0,5);i.add(f);let d=Lr(Q=>{Q.fillStyle="#fff";for(let at=0;at<220;at++){let xt=Ie(0,1)**2,j=Ja()*Ce*2;Q.beginPath(),Q.arc(64+Yn(j)*xt*60,64+Ve(j)*xt*60,Ie(.2,2)+(1-xt)**5*6,0,2*Ce),Q.fill()}},256),p=new fs(new un(1,1),new rn({transparent:!0,map:d,depthWrite:!1,opacity:.85}),100);p.count=0,p.frustumCulled=!1,i.add(p);let x=0;function g(Q,at,xt){u.position.copy(Q),u.position.y=.023,u.rotation.set(-Ce/2,0,Ja()*Ce),u.scale.set(at,at*Ie(.44,.86),1),u.updateMatrix(),p.setMatrixAt(x,u.matrix),p.setColorAt(x,new Dt(xt)),x=(x+1)%100,p.count=xe(100,p.count+1),p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0}let m=[gd(i,14283775),gd(i,16750926)],M=b_(i),y=new Os(new hs({transparent:!0,opacity:.7,depthWrite:!1,map:t,color:16759625,blending:Hn}));y.visible=!1,i.add(y);let _=new Ye;i.add(_);for(let Q=0;Q<11;Q++){let at=Q/11*Ce*2,xt=new Cs([pe(),pe(.14,.56,.08),pe(-.13,1.34,.13),pe(-.17,1.64,.52)]),j=new Ua(xt,11,.14,7),ut=j.attributes.position;for(let gt=0;gt<ut.count;gt++){let Et=j.attributes.uv.getX(gt),ot=xt.getPointAt(Et);ut.setXYZ(gt,Gi(ut.getX(gt),ot.x,Et**2),Gi(ut.getY(gt),ot.y,Et**2),Gi(ut.getZ(gt),ot.z,Et**2))}let St=new oe(j,new He({color:2557446,emissive:3736323,metalness:.44}));St.rotation.y=at+Ce,St.position.set(Ve(at)*1.36,0,Yn(at)*1.36),St.scale.y=Ie(.85,1.6),_.add(St)}function E(Q){let at=Q[0].tip(-.42),xt=Q[0].tip().sub(at),j=Q[1].tip(-.07),ut=Q[1].tip().sub(j),St=at.clone().sub(j),gt=xt.dot(xt),Et=ut.dot(ut),ot=xt.dot(ut),_t=xt.dot(St),pt=ut.dot(St),Wt=we((ot*pt-Et*_t)/ue(1e-4,gt*Et-ot*ot)),J=we((ot*Wt+pt)/Et);return Wt=we((ot*J-_t)/gt),at.addScaledVector(xt,Wt).lerp(j.addScaledVector(ut,J),.5)}let S=Lr(Q=>{let at=Q.createRadialGradient(64,64,.2,64,64,64);at.addColorStop(0,"#fff"),at.addColorStop(.06,"#fff6ea"),at.addColorStop(.21,"#ffc6559f"),at.addColorStop(1,"#ff541100"),Q.fillStyle=at,Q.fillRect(0,0,128,128),Q.translate(64,64),Q.globalCompositeOperation="lighter";for(let xt=0;xt<45;xt++){let j=xt===0||xt===1?64:Ie(3,40),ut=Ie(.08,.58);Q.rotate(xt<2?Ce:Ie(0,2*Ce)),Q.fillStyle=xt<2?"#ffeecc":"#ffc652cf",Q.beginPath(),Q.moveTo(0,-ut),Q.lineTo(j,0),Q.lineTo(0,ut),Q.fill()}},512),A=Lr(Q=>{for(let at=0;at<12;at++)Q.strokeStyle="rgba(255,186,104,"+.68/(1+at)+")",Q.lineWidth=.45+at*.65,Q.beginPath(),Q.arc(64,64,52,0,2*Ce),Q.stroke()},384);function T(Q){let at=new Os(new hs({map:Q,depthWrite:!1,transparent:!0,blending:Hn,toneMapped:!1}));return at.visible=!1,at.renderOrder=6,i.add(at),at}let v=T(S),w=T(A),k=T(S),L=0,N=null,G=1,K=!1;function q(Q){N={deflect:Q}}function X(Q,at){let xt=E(Q);K=at,G=0;for(let j of[v,w,y])j.position.copy(xt);f.position.copy(xt),f.color.set(16755249),f.intensity=at?34:10,y.material.color.set(at?16760117:16750626),v.material.rotation=Ie(-.37,.37);for(let j=0;j<(at?98:33);j++){let ut=pe(Ie(-1,1),Ie(-.74,1.15),Ie(-1,1)).normalize().multiplyScalar(Ie(1.25,at?11.9:6.3)),St=xt.clone().addScaledVector(ut,Ie(.004,.028));l.push({v:ut,p:St,w:Ie(.003,.012),life:Ie(.132,.51),color:new Dt(j%4===0?16774880:j%3===0?16738589:16760914),gold:!0})}}function B(Q,at,xt=pe(),j=25){let ut=["parry","block","break"].includes(at),St=at==="dust",gt=at==="heal"||at==="rally",Et=at==="erupt";Et&&(L=.67,_.position.copy(Q));let ot=Q.clone();!St&&!Et&&(ot.y+=1.18),ut&&ot.addScaledVector(xt,at==="parry"?.68:-.48);for(let _t=0;_t<j;_t++){let pt=pe(Ie(-1,1),Ie(-.45,1.38),Ie(-1,1)).normalize().multiplyScalar(Ie(1,ut?10:7));St&&pt.multiplyScalar(.39),gt&&pt.set(Ie(-1,1),Ie(1,4),Ie(-1,1));let Wt=St?14740984:gt?16772012:ut?Ja()>.37?16758065:16774605:_t%6===0?15745299:_t%2===0?4589061:10161672;l.push({v:pt.addScaledVector(xt,Ie(.6,2.2)),p:ot.clone(),w:Ie(.007,St?.05:.026),life:Ie(.17,.62),color:new Dt(Wt),gold:ut||gt})}St||(!ut&&!gt&&g(Q,Ie(1.4,2.6),7802633),f.color.set(ut||gt?16759622:16724239),f.intensity=at==="parry"?29:11,f.position.copy(ot),f.position.y=1.32,y.position.copy(ot),y.material.color.copy(f.color),y.visible=!0)}function lt(Q,at,xt,j,ut=Q,St=0){let gt=ue(Q,ut*.53),Et=xt.b,ot=Et.action?.wind-Et.elapsed,_t=xt.rules.deflect;if(k.visible=Et.state==="attack"&&!Et.action.danger&&ot>0&&ot<=_t&&!xt.end,k.visible){let U=1-ot/_t,Nt=Ve(Ce*U)**.5;k.position.copy(j[1].tip(.74+U*.22)),k.material.rotation=.52-U*.87,k.scale.set(.71+.69*Nt,.42+.21*Nt,1),k.material.opacity=.53+.43*Nt}N&&(X(j,N.deflect),N=null),G+=gt,v.visible=G<.192,w.visible=K&&G<.216,v.visible&&(v.scale.setScalar((K?3.68:1.87)*(1+.31*G)),v.material.opacity=we(1-G/.188)**2),w.visible&&(w.scale.setScalar(.31+G*9.13),w.material.opacity=.82*(1-G/.216)**2);let pt=r.array;for(let U=0;U<pt.length;U+=3){let Nt=U%101/101;pt[U]+=Q*(-1.9-Nt*2.21+Ve(at+U)),pt[U+1]-=Q*(1.36+Nt*2.53)*(1-2.76*ue(0,St)),pt[U+1]<0?pt[U+1]+=15:pt[U+1]>15&&(pt[U+1]-=15),pt[U]<-22&&(pt[U]+=44)}r.needsUpdate=!0;let Wt=a.geometry.attributes.position;for(let U=0;U<Wt.array.length;U+=3)Wt.array[U]+=.6*Q,Wt.array[U+1]+=Q*(1+U%3.7),Wt.array[U+1]>15&&(Wt.array[U+1]-=15),Wt.array[U]>22&&(Wt.array[U]-=44);Wt.needsUpdate=!0,a.material.opacity=.44+xt.index*.14;let J=0;l=l.filter(U=>U.life>0).slice(-360);for(let U of l){let Nt=U.gold?gt:Q;if(U.life-=Nt,U.p.addScaledVector(U.v,Nt),U.v.y-=Nt*10,U.v.multiplyScalar(Math.exp(-Nt*(U.gold?2.64:.82))),U.p.y<.018){U.life=0;continue}u.position.copy(U.p),u.quaternion.setFromUnitVectors(h,U.v.clone().normalize());let Mt=U.w*we(U.life*7);u.scale.set(Mt,(U.gold?.023:.009)*U.v.length(),Mt),u.updateMatrix(),c.setMatrixAt(J,u.matrix),c.setColorAt(J++,U.color)}c.count=J,J&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0),f.intensity*=Math.exp(-gt*16),y.visible=f.intensity>.36,y.scale.setScalar(xe(1.8,f.intensity*.087));for(let U=0;U<2;U++){let Nt=U?xt.b:xt.p;e[U].visible=j[U].root.visible,e[U].position.copy(Nt.pos),e[U].position.y=.016,m[U](j[U],Nt,Q)}M.visible=!!xt.danger,xt.danger&&(M.position.copy(xt.danger),M.position.y=.024,M.rotation.z=at*.68,M.material.opacity=.58+.37*Ve(at*16)),L-=Q,_.visible=L>0,_.scale.y=we(xe(L*4,(.67-L)*12))}function ft(){p.count=0,x=0,l=[],L=0,G=1,N=null,f.intensity=0}return{update:lt,burst:B,reset:ft,mark:g,bind:q}}function _d(i,t,e){let n=new Ea({canvas:i,antialias:t.quality>0,powerPreference:"high-performance",alpha:!1}),s=new Aa,r=new gn(51,16/9,.075,250);n.toneMapping=pu,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=fu,s.fog=new Ta(6320775,.023),s.background=s.fog.color;let o=new Va(13360377,9278882,1.23),a=new Er(12901119,2.2);a.position.set(8,16,-9),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-14,right:14,bottom:-14,top:14,near:.5,far:54}),a.shadow.bias=-22e-5,a.shadow.normalBias=.018;let c=new Er(16748116,.82);c.position.set(-15,6,-6);let l=new Er(11589887,.73);l.position.set(-2,4,9),s.add(o,a,c,l);let u=Qf(s),h=Kf(s),f=xd(s),d=[ja("lin")];s.add(d[0].root);let p,x,g,m,M=0;function y(){return g||(g=ja("lin"),g.root.visible=!1,s.add(g.root),m={kind:"lin",state:"idle",duration:1e5,serial:1,pos:pe(0,0,0),elapsed:0,hp:1,forward:1,side:0,speed:0,flash:0,mad:0},g)}function _(){p=i.clientWidth||innerWidth,x=i.clientHeight||innerHeight,r.aspect=p/x,r.updateProjectionMatrix();let ot=xe(devicePixelRatio||1,[1152,1680,2360][t.quality]/p);n.setPixelRatio(ot),n.setSize(p,x,!1),a.castShadow=t.quality!==0}_();let E=new Dt(12901119),S=new Dt(16751234),A=new Dt(6320775),T=new Dt(9001569),v=Ce,w=0,k=0,L=0,N=0,G=[0,0],K=0,q=0,X=0,B=0,lt=pe(0,0,-9.9),ft=[];for(let ot=0;ot<3;ot++){let _t=new Ye,pt=Ba(["fu","lu","chai"][ot]);_t.add(pt);let Wt=new oe(new wr(.242,.181,.052,20),new He({color:9461806,metalness:.48}));_t.add(Wt),pt.position.y=-.026,pt.rotation.z=ot===1?.04:(ot-1)*-.23,pt.rotation.x=.32,_t.position.set((ot-1)*.51,.045,-9.36),_t.visible=!1,ft.push(_t),s.add(_t)}function Q(ot){d[1]&&(s.remove(d[1].root),d[1].dispose()),d[1]=ja(ot.b.kind),s.add(d[1].root),ot.index===3&&d[1].root.scale.setScalar(1.145),g&&(g.root.visible=!1),ot.index>=2&&y(),v=In(ot.p.pos,ot.b.pos),w=0,k=L=N=0,K=ue(0,ot.meta.mad-.1),q=X=B=0,f.reset(),G=[0,0];for(let _t of ft)_t.visible=!1}function at(ot,_t){q+=ot*.004,X+=_t*.0029}function xt(ot){let _t=ot.clone().project(r);return[(_t.x*.5+.5)*100,(.5-.5*_t.y)*100,_t.z<1&&_t.z>-1]}function j(ot,_t,pt,Wt){let{p:J,b:U}=ot,Nt=ot.focus||pt||ot.end,Mt=In(J.pos,pt?lt:U.pos),kt=ci(v,Mt),bt=1-Math.exp(-_t*(pt?7:8.8));Nt?(v+=kt*bt,w+=we(-w,-_t*1.5,_t*1.5),!pt&&Math.abs(kt)>1.04&&(v+=ci(v,Mt)*xe(.68,_t*15))):(v-=q,w=we(w+X,-.32,.44)),q=0,X=0,M+=_t,k*=Math.exp(-_t*14),L*=Math.exp(-_t*9);let Qt=J.state==="finish"||ot.end==="won";N=Gi(N,Qt?1:0,1-Math.exp(-_t*5));let Ut=An(v),F=pe(-Ut.z,0,Ut.x),b=ot.dist,Y=J.state==="parry"||J.clash>0||J.action?.counter,ht=!pt&&Nt&&!ot.end?we((5.8-b)/3.6)*(Y?1:.59):0;B=Gi(B,ht,1-Math.exp(-_t*(ht>B?10:4.5)));let ct=J.pos.clone().addScaledVector(Ut,3.25);ct.y=1.08;let rt=J.pos.clone().addScaledVector(Ut,-4.42+.71*N+L);if(rt.addScaledVector(F,1.29+1.2*N),rt.y=2.36-.43*N,ct.addScaledVector(F,.84-.72*N),!pt&&Nt){let yt=we(1-b/4.6);ct.lerp(U.pos.clone().add(pe(0,1.19,0)),.27),rt.addScaledVector(F,1.45*yt),rt.y+=.57*yt,ct.y+=.14*yt,ct.addScaledVector(F,-.28*yt),rt.addScaledVector(Ut,1.205*B).addScaledVector(F,1.27*B),rt.y-=.33*B,ct.addScaledVector(Ut,-.97*B)}if(Nt||(ct.y-=w*8),ot.interlude){let yt=ot.p.state==="finish"?we(ot.p.elapsed*1.7):0;rt.copy(J.pos).addScaledVector(F,2.43-.34*yt).addScaledVector(Ut,.09+.23*yt),rt.y=1.13+.13*yt,ct.copy(J.pos).lerp(U.pos,.63),ct.y=1.02}if(pt){let yt=we((5.5-J.pos.distanceTo(lt))/4);if(rt.y=2.22+.42*yt,ct.y=1-.34*yt,pt.count>0){let At=we(pt.cine*1.24);if(rt.lerp(pe(-1.59,1.57,-8.27),At),ct.lerp(pe(.04,.57,-9.46),At),pt.count===3){let te=we((pt.lastTime-1.3)/1.9);te=te*te*(3-2*te),rt.lerp(pe(0,2.62,5),te),ct.lerp(pe(5.45,3.67,-3.38),te)}}}if(Wt>0){let yt=ot.index===3;rt.lerp(yt?pe(0,2.62,5):pe(3.6,1.42,7.7),Wt),ct.lerp(yt?pe(5.45,3.67,-3.38):pe(-4.39,2.41,-6),Wt)}r.position.copy(rt),h.clipCamera(r,ct),t.shake&&(r.position.addScaledVector(F,k*.61*Ve(101*M)),r.position.y+=k*.38*Ve(89*M+.51));let zt=ot.index===3?Wt:0;pt?.count===3&&(zt=we((pt.lastTime-2.1)/2.1)),r.fov=51.5+ue(0,1.58-r.aspect)*13-3.4*N-L*6-zt*18,r.updateProjectionMatrix(),r.lookAt(ct),t.shake&&r.rotateZ(k*.042*Ve(65*M)),r.updateMatrixWorld()}function ut(ot,_t,pt,Wt,J=null,U=0){(p!==i.clientWidth||x!==i.clientHeight)&&_();let Nt=J?.count/3||0;K=Gi(K,xe(1,ot.meta.mad+(1-ot.b.hp/ot.b.max)*.205),1-Math.exp(-pt*2));let Mt=ot.haunt||0,kt=we(K+xe(0,Mt)+ue(0,Mt)*(1-K));s.fog.color.lerpColors(A,T,kt),s.fog.density=.028+.007*ue(0,Mt),a.color.lerpColors(E,S,kt),c.intensity=.77+.051*Ve(_t*7)+.39*kt+.09*Ve(_t*13),h.update(_t,pt,kt,Nt*we(1+Mt)),u.update(_t,pt,K,Nt,Mt),ft.forEach((bt,Qt)=>bt.visible=!!J&&Qt<J.count);for(let bt=0;bt<2;bt++){let Qt=bt?ot.b:ot.p;d[bt].root.visible=!(bt&&J),d[bt].root.visible&&d[bt].pose(Qt,_t,pt),Qt.speed>1&&_t>G[bt]+ue(.217,.92/Qt.speed)&&(e("step",bt?.49:.81,.93+Math.random()*.15),G[bt]=_t,f.mark(Qt.pos,.76,2240579),f.burst(Qt.pos,"dust",pe(),5))}if(g){if(g.root.visible=!1,ot.mirror&&!J)d[1].root.visible=!1,g.root.visible=!0,g.pose(ot.b,_t,pt);else if(ot.interlude&&ot.p.state==="threat"&&ot.p.elapsed>3.64&&ot.p.elapsed<6.77){let bt=An(ot.p.yaw-Ce/2);m.pos.copy(ot.p.pos).addScaledVector(bt,-4.94).addScaledVector(An(ot.p.yaw),3.23),m.yaw=In(m.pos,ot.p.pos),m.elapsed=_t,g.pose(m,_t,pt),g.root.visible=!0}}f.update(pt,_t,ot,ot.mirror&&!J?[d[0],g]:d,Wt,Mt),j(ot,Wt,J,U),n.render(s,r)}function St(ot,_t){M=0,k=ue(k,ot),L=ue(0,L,_t)}function gt(ot,_t){let pt=An(v).multiplyScalar(_t).addScaledVector(An(v-Ce/2),ot).clampLength(0,1);return{x:pt.x,z:pt.z}}function Et(){v=Ce,w=0,N=0,q=X=0}return{reset:Q,render:ut,impact:St,project:xt,fx:f,resize:_,movement:gt,turn:at,altar:lt,faceAltar:Et}}var $t=i=>document.getElementById(i);function bo(i,t){try{localStorage.setItem("lin.v1."+i,JSON.stringify(t))}catch{}}function Ku(i,t){try{return JSON.parse(localStorage.getItem("lin.v1."+i))??t}catch{return t}}var vn=Math.random;function yd(){let i=document.createElement("canvas");i.width=950,i.height=170;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,920,0);e.addColorStop(0,"#68100724"),e.addColorStop(.15,"#8a130ce5"),e.addColorStop(.56,"#b02514"),e.addColorStop(.88,"#91160cdd"),e.addColorStop(1,"#43070018"),t.fillStyle=e;for(let o=0;o<3300;o++){let a=(vn()-.5)*131,c=a/65,l=15+60*vn()+c*53+55*vn(),u=835+120*vn()+c*17;t.globalAlpha=vn()*.59,t.beginPath(),t.moveTo(l,a*.71+95),t.quadraticCurveTo(500,a+vn()*19+79,u,a*.74+68),t.quadraticCurveTo(500,a+vn()*11+83,l,a*.71+98),t.fill()}for(let o=0;o<700;o++){t.fillStyle=o%2?"#ef522a":"#370402",t.globalAlpha=vn()*.25;let a=vn()*946,c=(vn()-.5)*(a>150&&a<740?122:93)+99-a*.031;t.fillRect(a,c,vn()*35,vn()*2.7)}document.documentElement.style.setProperty("--brush","url("+i.toDataURL()+")");let n=$t("storm"),s=n.getContext("2d"),r=Array.from({length:460},()=>[vn(),vn(),vn()**2,vn()>.916]);return function(a,c,l){(n.width!==n.clientWidth||n.height!==n.clientHeight)&&(n.width=n.clientWidth,n.height=n.clientHeight);let u=n.width,h=n.height;s.clearRect(0,0,u,h);let f=l==="fight";for(let d=0;d<(f?112:r.length);d++){let p=r[d],x=p[2],g=p[3],m=(.64+(f?6:4)*x)*h/870;p[0]-=a*(f?2:1)*(.023+.072*x+.016*Math.cos(c*1.61+x*9)),p[1]+=a*(f?1.86:1)*(.048+.139*x)*(g?-.77:1),p[0]<0&&(p[0]+=1),p[1]=(p[1]+1)%1;let M=p[0]*u,y=p[1]*h;s.strokeStyle=g?"#ff8d41":"#e9f6ff",s.lineWidth=Math.max(.5,m*.64),s.globalAlpha=(f?.61:1)*(.19+x*.46)*(.8+.2*Math.sin(c*3+M)),s.beginPath(),s.moveTo(M,y),s.lineTo(M-m*1.36,y+m*(g?-.87:1.1)),s.stroke()}}}function Xu(i,t){if(t==="story")return["\u7AD9\u5728\u539F\u5730\u6309\u4F4F L\uFF0C\u7B49\u5DEE\u62E8\u8FDE\u51FA\u4E24\u5200\u3002\u770B\u5230\u8FFD\u51FB\u63D0\u793A\u6309\u4E00\u6B21 E\uFF0C\u91CD\u590D\u4E24\u8F6E\u5373\u53EF\u3002","\u6309\u4F4F L \u63A5\u4F4F\u53CC\u94A9\uFF0C\u91D1\u6761\u6EE1\u4E86\u6309 E\u3002\u7EA2\u8272\u300C\u5371\u300D\u51FA\u73B0\u65F6\uFF0C\u6309 A \u6216 D \u52A0\u7A7A\u683C\u4FA7\u95EA\u3002","\u6309\u4F4F L \u7B49\u4ED6\u8FDE\u65A9\uFF0C\u7834\u52BF\u540E\u6309 E \u8FFD\u51FB\u3002\u7EA2\u8272\u300C\u5371\u300D\u8981\u4FA7\u95EA\uFF0C\u6700\u540E\u4E00\u51FB\u8BB0\u5F97\u62D4\u5200\u3002","\u5148\u4FA7\u95EA\u51FA\u8840\u5708\uFF0C\u518D\u6309\u4F4F L \u81EA\u52A8\u5F39\u53CD\u3002\u91D1\u6761\u6EE1\u4E86\u6309 E\uFF0C\u8DDD\u79BB\u8FDC\u5C31\u5148\u6309 W \u8D34\u8FD1\u3002"][i];if(t==="easy"&&i===1)return"\u6BCF\u6B21\u91D1\u5149\u70B9\u4E00\u4E0B L\uFF0C\u5F39\u53CD\u4E24\u6B21\u6309 E\u3002\u7EA2\u8272\u300C\u5371\u300D\u7528 A \u6216 D \u52A0\u7A7A\u683C\u4FA7\u95EA\u3002";let e="\u89C1\u91D1\u5149\u5C31\u70B9 L \u5F39\u53CD";return["\u7B49\u5DEE\u62E8\u5148\u51FA\u5200\uFF0C"+e+"\u3002\u542C\u5230\u91D1\u94C1\u58F0\u6309 J \u56DE\u67AA\uFF0C\u91D1\u6761\u6EE1\u4E86\u6309 E \u8FFD\u51FB\u3002","\u53CC\u94A9\u4F1A\u8FDE\u7740\u6765\u3002"+e+"\uFF0C\u7B49\u6700\u540E\u4E00\u94A9\u518D\u6309 J\u3002\u7EA2\u8272\u300C\u5371\u300D\u7528 A \u6216 D \u52A0\u7A7A\u683C\u4FA7\u95EA\u3002","\u9646\u8C26\u8D77\u624B\u8FDE\u65A9\u4E24\u5200\uFF0C"+e+"\u3002\u7B2C\u4E8C\u5200\u540E\u770B\u91D1\u6761\uFF0C\u6EE1\u4E86\u6309 E\uFF0C\u5426\u5219\u6309 J \u56DE\u67AA\u3002","\u770B\u89C1\u811A\u4E0B\u8840\u5708\u7ACB\u523B\u5411\u4FA7\u9762\u95EA\u51FA\u53BB\u3002\u957F\u67AA\u8FDE\u523A\u65F6"+e+"\uFF0C\u7834\u52BF\u540E\u6309 W \u8D34\u8FD1\u518D\u6309 E\u3002"][i]}var vd=`<div class="manual">
<div>W A S D\u3000/\u3000\u65B9\u5411\u952E</div><div>\u524D\u540E\u8FDB\u9000\uFF0C\u5DE6\u53F3\u7ED5\u6B65\u3002\u9ED8\u8BA4\u9501\u654C\uFF0CTab \u53EF\u89E3\u9664\u9501\u5B9A\u3002</div>
<div>J\u3000/\u3000\u9F20\u6807\u5DE6\u952E</div><div>\u82B1\u67AA\u8FDE\u523A\u3002\u8FDE\u7EED\u51FA\u62DB\uFF0C\u7B2C\u4E09\u5F0F\u6A2A\u626B\u56DE\u8EAB\u3002</div>
<div>K\u3000/\u3000\u9F20\u6807\u4E2D\u952E</div><div>\u91CD\u51FB\u538B\u5236\u654C\u4EBA\u67B6\u52BF\u3002\u5DEE\u62E8\u5012\u5730\u540E\uFF0C\u53D8\u62DB\u4E3A\u6A2A\u626B\u3002</div>
<div>L\u3000/\u3000\u9F20\u6807\u53F3\u952E</div><div>\u6BCF\u6B21\u91D1\u5149\u70B9\u4E00\u4E0B\uFF0C\u5F39\u5B8C\u6700\u540E\u4E00\u5200\u518D\u6309 J\u3002\u300C\u5267\u60C5\u300D\u53EF\u6309\u4F4F\u81EA\u52A8\u5F39\u53CD\u3002</div>
<div>\u7A7A\u683C\u3000/\u3000Shift</div><div>\u671D\u79FB\u52A8\u65B9\u5411\u95EA\u907F\u3002\u89C1\u7EA2\u5B57\u300C\u5371\u300D\u65F6\u987B\u95EA\u5F00\u3002</div>
<div>E\u3000/\u3000\u8FD1\u8EAB\u653B\u51FB</div><div>\u654C\u4EBA\u4E0B\u65B9\u91D1\u6761\u6512\u6EE1\u540E\uFF0C\u9760\u8FD1\u51FA\u624B\u3002E \u4EA6\u53EF\u796D\u7940\u3002</div>
<div>Q\u3000/\u3000\u51B7\u9152</div><div>\u996E\u4E00\u53E3\u6062\u590D\u6C14\u8840\u3002\u6BCF\u573A\u4E09\u53E3\uFF0C\u5165\u53E3\u65F6\u6216\u80FD\u770B\u6E05\u773C\u524D\u4EBA\u3002</div>
<div>Esc\u3000/\u3000\u6682\u505C</div><div>\u67E5\u770B\u5F53\u524D\u654C\u4EBA\u7684\u6253\u6CD5\u3001\u8C03\u6574\u96BE\u5EA6\u6216\u58F0\u753B\u3002\u5404\u6218\u5F00\u5C40\u81EA\u52A8\u5B58\u6863\u3002</div>
</div><p><strong>\u9752\u6761\u662F\u6C14\u529B\u3002\u654C\u4EBA\u53EA\u5269\u4E00\u4E1D\u8840\u65F6\uFF0C\u4ECD\u8981\u7834\u52BF\u5E76\u8FFD\u51FB\u624D\u80FD\u53D6\u80DC\u3002</strong></p>`;function Md(i){let t=[],e=0,n=[],s;function r(c,l=!1){t.length&&(c=(c+t.length)%t.length,c!==e&&!l&&i.play("swing",.157,1.5),e=c,n.forEach((u,h)=>u.classList.toggle("active",h===e)))}function o(c,l,u=0){s=c,t=l,c.replaceChildren(),n=t.map(([h,f],d)=>{let p=document.createElement("button");return p.innerHTML="<i></i><span>"+h+"</span><i></i>",p.onpointerenter=x=>{x.pointerType==="mouse"&&s===c&&r(d)},p.onclick=x=>{x.stopPropagation(),s===c&&(i.play("parry",.14,1.55),f(1,d))},c.append(p),p}),r(u,!0)}function a(c){t.length&&((c==="ArrowDown"||c==="KeyS")&&r(e+1),(c==="ArrowUp"||c==="KeyW")&&r(e-1),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(c)&&t[e][2]&&t[e][1](c==="KeyA"||c==="ArrowLeft"?-1:1,e),["Space","Enter","KeyJ","KeyE"].includes(c)&&n[e].click())}return{show:o,key:a}}var Gr=[{img:"door",chapter:"\u58F9\u3000\u96EA\u538B\u8349\u5385",pages:[["\u6797\u51B2",`\u706B\u76C6\u91CC\u90A3\u70B9\u70AD\uFF0C\u6211\u62FF\u624B\u6478\u8FC7\uFF0C\u65E9\u51C9\u900F\u4E86\u3002
\u8FD9\u706B\u53C8\u4ECE\u54EA\u91CC\u6765\uFF1F\u2026\u2026\u4E14\u53BB\u6551\u706B\uFF01`],["\u5DEE\u62E8\u3000\xB7\u3000\u95E8\u5916","\u56DB\u4E0B\u91CC\u70B9\u4E0A\u5341\u6765\u4E2A\u706B\u628A\uFF0C\u5F85\u4ED6\u8D70\u5230\u54EA\u91CC\u53BB\uFF1F"],["\u5BCC\u5B89\u3000\xB7\u3000\u95E8\u5916","\u4FBF\u9003\u5F97\u6027\u547D\u65F6\uFF0C\u70E7\u4E86\u5927\u519B\u8349\u6599\u573A\uFF0C\u4E5F\u5F97\u4E2A\u6B7B\u7F6A\u3002"],["\u6797\u51B2",`\u8FD9\u4E2A\u58F0\u97F3\u2026\u2026\u9646\u8C26\uFF1F
\u6211\u8BA9\u4E86\u4E1C\u4EAC\uFF0C\u8BA9\u4E86\u5BB6\u5C0F\u3002\u8BA9\u5230\u8FD9\u98CE\u96EA\u91CC\uFF0C\u4F60\u8FD8\u8981\u6211\u7684\u547D\u3002`,"\u642C\u5F00\u62B5\u95E8\u77F3"]]},{img:"shrine",chapter:"\u8D30\u3000\u67AA\u4E0B\u7559\u4EBA",pages:[["\u6797\u51B2","\u5DEE\u62E8\u6EDA\u5012\u5728\u5730\uFF0C\u624B\u8FD8\u5728\u52A8\u3002\u6211\u8FD9\u6746\u67AA\uFF0C\u7ADF\u53C8\u6536\u4E86\u4E09\u5206\u3002"],["\u5BCC\u5B89","\u9646\u865E\u5019\uFF0C\u5FEB\u8D70\uFF01\u90A3\u53AE\u8BA4\u51FA\u6211\u4EEC\u4E86\uFF01","\u8FFD\u4E0A\u5BCC\u5B89"]]},{img:"door",chapter:"\u53C1\u3000\u6545\u4EBA\u591C\u8BDD",pages:[["\u9646\u8C26","\u4E0D\u5E72\u5C0F\u4EBA\u4E8B\uFF0C\u592A\u5C09\u5DEE\u9063\uFF0C\u4E0D\u6562\u4E0D\u6765\u3002"],["\u6797\u51B2","\u6211\u4E0E\u4F60\u81EA\u5E7C\u76F8\u4EA4\uFF0C\u4ECA\u65E5\u5012\u6765\u5BB3\u6211\uFF0C\u600E\u4E0D\u5E72\u4F60\u4E8B\uFF1F","\u633A\u67AA\u76F8\u5411"]]},{img:"abyss",chapter:"\u8086\u3000\u4F0F\u9B54\u4E4B\u77F3",pages:[["\u95E8\u540E\u3000\xB7\u3000\u542C\u4E0D\u6E05\u662F\u8C01",`\u5F53\u5E74\u63ED\u5F00\u4E00\u65B9\u9752\u77F3\uFF0C\u8D70\u4E86\u4E00\u767E\u5355\u516B\u4E2A\u9B54\u541B\u3002
\u4ECA\u591C\u63A8\u5F00\u8FD9\u5757\u77F3\u5934\u7684\uFF0C\u662F\u8C01\uFF1F`],["\u6797\u51B2",`\u6211\u6CA1\u5F00\u53E3\u3002\u90A3\u6CE5\u80CE\u600E\u4E48\u7528\u6211\u7684\u55D3\u5B50\u8BF4\u8BDD\uFF1F
\u2026\u2026\u83AB\u975E\u65B9\u624D\uFF0C\u662F\u6211\u5728\u95EE\u5B83\uFF1F`,"\u76F4\u9762\u5929\u96C4\u661F"]]},{img:"dawn",chapter:"\u7EC8\u3000\u96EA\u591C\u4E1C\u884C",pages:[["\u6797\u51B2","\u51B7\u9152\u5403\u5C3D\u3002\u846B\u82A6\u3001\u7D6E\u88AB\uFF0C\u90FD\u7559\u5728\u5E99\u91CC\u7F62\u3002"],["\u6551\u706B\u7684\u5E84\u5BA2","\u90A3\u63D0\u67AA\u7684\u6C49\u5B50\uFF01\u8349\u6599\u573A\u70E7\u4E86\uFF0C\u4F60\u5F80\u54EA\u91CC\u53BB\uFF1F"],["\u6797\u51B2","\u4F60\u4EEC\u5FEB\u53BB\u6551\u5E94\uFF0C\u6211\u53BB\u62A5\u5B98\u4E86\u6765\u3002","\u8E0F\u96EA\u800C\u53BB"]]}];var wd={ring:.77,apparition:.69,step:.28,bell:.62,swing:.52,hit:.8,heavy:.85,parry:.71,roll:.55,hurt:.64,heal:.48,roar:.72};function Sd(i){let t=[new Audio("assets/audio/score.m4a"),new Audio("assets/audio/wind.m4a")],e={};for(let[u,h]of Object.entries(wd)){let f=new Audio("assets/audio/"+u+".wav");f.preload="auto",e[u]=[f]}for(let u of t)u.loop=!0;let n=!1,s=!1,r=1,o=1;function a(){t[0].volume=i.muted?0:.39*o*r*i.music*(s?.31:1),t[1].volume=i.muted?0:.35*(.17+.83*o)*i.sfx*(s?.48:1);for(let u of t)document.hidden||i.muted?u.pause():n&&u.paused&&u.play().catch(()=>{});if(i.muted||document.hidden)for(let u of Object.values(e))for(let h of u)h.pause()}function c(){n||(n=!0,a())}function l(u,h=1,f=1){if(!n||i.muted||i.sfx===0||document.hidden)return;let d=e[u],p=d.find(x=>x.paused);!p&&d.length<5&&(p=d[0].cloneNode(),d.push(p)),p&&(p.volume=Math.min(1,wd[u]*i.sfx*h),p.preservesPitch=!1,p.playbackRate=f,p.currentTime=0,p.play().catch(()=>{}))}return{unlock:c,mix:a,play:l,quiet(u){(Math.abs(u-o)>.02||u===1&&u!==o)&&(o=Math.max(0,Math.min(1,u)),a())},duck(u){s=u,a()},score(u){r=u,a()}}}var fn=Object.assign({sfx:1,music:.75,muted:!1,quality:1,shake:!0},Ku("settings",{})),ju=Object.keys(Ns);ju.includes(fn.difficulty)||(fn.difficulty="easy");var ie=Sd(fn),th=Md(ie),E_=yd(),Tt,cn="title",kn=null,Fe=0,eh=0,ze,fi=0,bd=0,To=0,qs=0,Pn=null,Jn=0,ce=null,nn=null,Dr=0,tc=0,ec=0,nc=0,Nn=new Set,xs={x:0,z:0},Ju=0,Si=Ku("checkpoint",null),bi={deaths:0,parries:0,seconds:0},ic=Bf(ie,Ei),nh=matchMedia("(pointer:coarse)").matches,On=(i,t)=>{let e=$t(i);e.textContent!==t&&(e.textContent=t)},$e=(i,t=!0)=>$t(i).hidden=!t;function qr(){Nn.clear(),xs.x=xs.z=0,document.querySelector("#stick i").style.transform="",Tt&&(Tt.intent=null)}function ih(i){cn=i,qr(),ic.reset(),$t("stage").dataset.screen=i,$e("title",i==="title"),$e("tools",i!=="story"),$e("pause",i==="fight"),$e("fightHUD",i==="fight"),$e("story",i==="story"),$e("scene",i==="fight"),$e("touch",i==="fight"&&nh&&!kn),$t("damage").style.opacity=$t("flash").style.opacity="0",ie.score(i==="story"?.64:i==="title"?.87:1)}function Io(){kn=null,$e("overlay",!1),ie.duck(!1),qr(),$e("touch",cn==="fight"&&nh)}function _s(i,t,e,n,s=0){kn=i,qr(),$e("touch",!1),$e("overlay"),$t("overlay").dataset.type=i,$t("panel").querySelector("h1").textContent=t,$t("bodycopy").innerHTML=e,th.show($t("options"),n,s),ie.duck(!0)}function ys(){Io(),ih("title"),Pn=null,ce=null,nn=null;let i=[["\u8E0F\u5165\u98CE\u96EA",Qu],Ad(),["\u62DB\u5F0F\u4E00\u89C8",Id],["\u58F0\u753B\u8BBE\u7F6E",sh]];Si&&(i[0]=["\u7EED\u5165\u98CE\u96EA",()=>{bi={...Si.stats},Si.rite?Hr(3,!0):Si.reckoning?(Hr(2),Od()):Hr(Si.chapter)}],i.splice(1,0,["\u91CD\u65B0\u542F\u7A0B",()=>_s("new","\u91CD\u5165\u98CE\u96EA","\u4ECE\u8349\u6599\u573A\u91CD\u65B0\u5F00\u59CB\uFF0C\u5C06\u8986\u76D6\u672C\u591C\u7684\u8FDB\u5EA6\u3002",[["\u8FD4\u56DE",ys],["\u91CD\u65B0\u542F\u7A0B",Qu]])])),$t("menu").style.top=Si?"52.5%":"56.5%",$t("menu").style.gap="0px",th.show($t("menu"),i)}function Qu(){Io(),bi={deaths:0,parries:0,seconds:0},Si=null,bo("checkpoint",null),Ro(0)}function sc(){if(cn!=="fight"||Pn)return;let i=ce?"\u5C71\u795E\u5EA7\u524D":nn?"\u5DEE\u62E8\u7684\u6C42\u9976":Tt.meta.rank+"\u3000"+Tt.meta.name,t=ce||nn?"":"<p>"+Xu(Fe,Tt.difficulty)+"</p>";_s("pause","\u98CE\u96EA\u6682\u6B47","<strong>"+Gr[Fe].chapter+"</strong>\u3000\xB7\u3000"+i+t,[["\u7EE7\u7EED\u6E38\u620F",Io],Ad(),["\u62DB\u5F0F\u4E00\u89C8",Id],["\u58F0\u753B\u8BBE\u7F6E",sh],["\u56DE\u5230\u6807\u9898",ys]])}function Td(i){fn.difficulty=i,cn==="fight"&&Tt&&(Tt.setDifficulty(i),!ce&&!nn&&!Tt.end&&(Dr=0,ah())),rc()}function Ad(){return["\u96BE\u5EA6\u3000"+Ns[fn.difficulty].name,()=>{let i=ju.map(t=>[Ns[t].name,()=>{Td(t),Ao()}]);i.push(["\u8FD4\u56DE",Ao]),_s("difficulty","\u9009\u62E9\u96BE\u5EA6",'<div class="manual"><div>\u5267\u60C5</div><div>\u6309\u4F4F L \u81EA\u52A8\u5F39\u53CD\u666E\u901A\u62DB\u5F0F\u3002\u9047\u5230\u7EA2\u8272\u300C\u5371\u300D\u4ECD\u9700\u95EA\u907F\u3002</div><div>\u8F7B\u677E</div><div>\u6240\u53D7\u4F24\u5BB3\u964D\u4F4E\u7EA6\u4E09\u6210\uFF0C\u5F39\u53CD\u548C\u8FFD\u51FB\u90FD\u6709\u66F4\u957F\u65F6\u95F4\u3002</div><div>\u539F\u7248</div><div>\u654C\u4EBA\u51FA\u624B\u66F4\u5FEB\uFF0C\u8FDE\u7EED\u653B\u51FB\u8981\u9010\u5200\u5F39\u53CD\u3002</div></div><p>\u5F53\u524D\u4E3A<strong>\u300C'+Ns[fn.difficulty].name+"\u300D</strong>\u3002\u5207\u6362\u96BE\u5EA6\u4F1A\u4FDD\u7559\u5F53\u524D\u8FDB\u5EA6\u3002</p>",i,ju.indexOf(fn.difficulty))}]}function Ao(){if(cn==="fight"){if(kn==="pause"){Io();return}sc()}else ys()}function Id(){_s("guide","\u62DB\u5F0F\u4E00\u89C8",vd,[["\u8FD4\u56DE",Ao]])}function rc(){$t("sound").classList.toggle("muted",fn.muted),$t("sound").setAttribute("aria-label",fn.muted?"\u5F00\u542F\u58F0\u97F3":"\u5173\u95ED\u58F0\u97F3"),bo("settings",fn),ie.mix()}function sh(i=1,t=0){let e=[];function n(o,a,c,l){let u=c.indexOf(fn[a]);e.push([o+"\u3000\u2039 "+l[u]+" \u203A",(h,f)=>{fn[a]=c[(u+h+c.length)%c.length],a==="quality"&&ze?.resize(),rc(),sh(1,f)},!0])}let s=[0,.25,.5,.75,1],r=s.map(o=>Math.round(o*100)+"%");n("\u914D\u4E50","music",s,r),n("\u97F3\u6548","sfx",s,r),n("\u753B\u8D28","quality",[0,1,2],["\u6D41\u7545","\u6807\u51C6","\u7CBE\u7EC6"]),n("\u9707\u52A8","shake",[!0,!1],["\u5F00\u542F","\u5173\u95ED"]),e.push(["\u8FD4\u56DE",Ao]),_s("settings","\u58F0\u753B\u8BBE\u7F6E","\u70B9\u51FB\u9009\u9879\u6216\u6309\u5DE6\u53F3\u952E\u8C03\u6574",e,t)}function Ro(i){Fe=i,eh=0,ih("story");let t=Gr[Fe];$t("plate").style.backgroundImage="url(assets/"+t.img+".jpg)",$t("plate").getAnimations().forEach(e=>e.currentTime=0),On("chapter",t.chapter),Rd(),Fe===3&&ie.play("roar"),(Fe===0||Fe===4)&&(ie.play("roll",.5,.78),ie.play("bell",.5)),Fe===0&&!ze&&setTimeout(kd,220)}function Rd(){let i=Gr[Fe].pages[eh];On("speaker",i[0]),On("words",i[1]),$t("next").firstElementChild.textContent=i[2]||"\u7EE7\u7EED",$t("speech").animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:325})}function rh(i=!1){if(!(cn!=="story"||kn)){if(!i&&++eh<Gr[Fe].pages.length){ie.play("roll",.24,.92),Rd();return}Fe===4?(Si=null,bo("checkpoint",null),_s("clear","\u5929\u96C4\u661F\u5F52\u4F4D","<strong>\u6797\u51B2\u81EA\u6B64\u4EA1\u547D\u6C5F\u6E56\uFF0C\u96EA\u5730\u4E0A\u53EA\u4F59\u4E00\u884C\u811A\u5370\u3002</strong><p>\u5386\u65F6 "+Math.floor(bi.seconds/60)+" \u5206 "+Math.floor(bi.seconds%60)+" \u79D2\u3000\u3000\u5F39\u53CD "+bi.parries+" \u6B21\u3000\u3000\u6B92\u547D "+bi.deaths+" \u6B21</p>",[["\u56DE\u5230\u6807\u9898",ys],["\u518D\u6218\u4E00\u591C",Qu]])):(Fe||ie.play("heavy",.56,.72),Hr(Fe))}}function kd(){if(!ze)try{ze=_d($t("scene"),fn,ie.play)}catch(i){console.error(i),_s("error","\u65E0\u6CD5\u5F00\u542F\u4E09\u7EF4\u753B\u9762","\u8BF7\u5728\u542F\u7528\u4E86\u786C\u4EF6\u52A0\u901F\u4E0E WebGL 2 \u7684 Chrome \u6216 Safari \u4E2D\u6253\u5F00\u6B64\u6E38\u620F\u3002",[["\u56DE\u5230\u6807\u9898",ys]])}}function oc(){Si={chapter:Fe,stats:{...bi},rite:!!ce,reckoning:!!nn},bo("checkpoint",Si)}function Hr(i,t=!1){if(Io(),Fe=i,kd(),!ze)return;Tt=new xo(i,oh,fn.difficulty),Pn=null,Jn=t?0:i===3?2.72:i===0?1.18:.6,To=qs=nc=ec=0,Dr=tc=0,fi=10*i,ce=null,nn=null,ze.reset(Tt),ih("fight"),oc(),On("ename",Tt.meta.name);let e=document.createElement("small");e.textContent=Tt.meta.rank,$t("ename").prepend(e),$t("badge").firstElementChild.textContent=Tt.meta.mind,$t("heroName").lastElementChild.textContent=Tt.meta.title,$e("boss"),$e("health"),$e("guide"),On("riteHint",""),On("prompt",""),t?Cd():(Eo(Gr[i].chapter,Tt.rules.auto&&!i?"\u6309\u4F4F L \u81EA\u52A8\u5F39\u53CD\u3000\xB7\u3000\u91D1\u6761\u6EE1\u540E\u6309 E \u8FFD\u51FB":Tt.meta.hint,2.94+Jn),i===3&&(ie.play("apparition",1,.93),ie.play("roar",.52,.76))),$t("transition").animate([{opacity:1},{opacity:0}],{duration:590}),ah(),ze.render(Tt,fi,0,0,ce,1*(Jn>0)),Ju=performance.now()}function Eo(i,t="",e=1.4){$t("callout").firstElementChild.textContent=i,$t("callout").lastElementChild.textContent=t,Dr=fi+e}function Ei(i,t=2.1){tc=fi+t,On("subtitle",i)}function Yu(i,t){$t("flash").style.background=i,ec=t}function oh(i,t,e){ic.event(i,Tt,fi);let n=t?.pos,s=(o,a,c=0)=>{ze.impact(o,a),To=ue(To,c)},r=o=>ze.fx.burst(n,i,e,o);switch(i){case"note":Ei(t,1.2);break;case"brace":ie.play("swing",.24,1.28);break;case"dodge":ie.play("roll",.91,1.08),T_(n);break;case"swing":ie.play("swing",t.action.strong?1:.8,t.action.strong?.77:.95+Math.random()*.23);break;case"block":ze.fx.bind(!1),ie.play("parry",.77,.84+Math.random()*.1),s(.083,.05,.044);break;case"parry":{bi.parries++,ze.fx.bind(!0),ie.play("ring",.94,.94+xe(Tt.streak,4)*.044),ie.play("parry",.71,.75),s(.183,.36,.086),Yu("#ffe7a0",.096);let o=Tt.chain.length&&Tt.difficulty!=="classic",a=Tt.rules.auto?"\u7EE7\u7EED\u6309\u4F4F L\u3000\xB7\u3000\u91D1\u6761\u6EE1\u540E\u6309 E":o?"\u8FDE\u62DB\u672A\u5B8C\u3000\u4E0B\u6B21\u91D1\u5149\u518D\u6309 L":Fe===1&&Tt.difficulty==="easy"?"\u7B49\u4E0B\u4E00\u94A9\u518D\u6309 L\u3000\xB7\u3000\u4E5F\u53EF\u6309 J \u56DE\u67AA":"J\u3000\u501F\u52BF\u56DE\u67AA";Eo(Tt.streak>1?"\u8FDE\u632F\u3000"+Tt.streak:"\u5F39\u53CD",a,Tt.rules.counter);break}case"break":r(40),ie.play("heavy",.78,.94),s(.23,.28,.099),Eo("\u7834\u52BF","",.63);break;case"hit":r(21),ie.play("hit",.9,.93+Math.random()*.17),s(.118,.16,.05);break;case"heavy":r(44),ie.play("heavy",.94,.96),Tt.p.action?.counter?(Eo("\u56DE\u67AA","",.64),ie.play("hit",.81,1.14),s(.218,.39,.101)):s(.2,.27,.082);break;case"hurt":r(29),ie.play("hit",.81,.76),ie.play("hurt"),s(.26,-.1,.077),nc=.87;break;case"drink":ie.play("heal");break;case"heal":r(37),Yu("#f4be76",.12);break;case"rally":r(8);break;case"focus":qs=.245;break;case"fatal":r(92),s(.39,.49,.13),ie.play("heavy",1,.78),ie.play("hit",.86,1.24),qs=.39,Yu("#d75822",.22);break;case"lost":Pn={time:1.96,win:!1},qs=.77;break;case"won":Pn={time:2.44,win:!0},qs=.86,Ei(["\u67AA\u4E0B\u7559\u4E86\u4E09\u5206\u529B\uFF0C\u5DEE\u62E8\u4F0F\u5730\u672A\u6B7B\u3002","\u67AA\u5C16\u900F\u80CC\u3002\u5BCC\u5B89\u7684\u811A\u5370\uFF0C\u65AD\u5728\u4E86\u8FD9\u91CC\u3002","\u9646\u8C26\u7684\u8840\u5C1A\u70ED\u3002\u8EAB\u540E\uFF0C\u90A3\u5DEE\u62E8\u53C8\u722C\u4E86\u8D77\u6765\u2026\u2026","\u5730\u4E0A\u53EA\u5269\u6211\u4E00\u4E2A\u4EBA\u7684\u811A\u5370\u3002"][Fe],3.4);break;case"curse":ie.play("roar",.62,1.37);break;case"erupt":ze.fx.burst(t,"erupt",pe(),61),s(.28,.16),ie.play("heavy",1,.69);break}}function T_(i){ze.fx.burst(i,"dust",pe(),26)}function A_(){bi.deaths++,oc();let i=[["\u518D\u6218\u6B64\u654C",()=>Hr(Fe)]];Tt.rules.auto||i.push(["\u5267\u60C5\u96BE\u5EA6\u518D\u6218",()=>{Td("story"),Hr(Fe)}]),i.push(["\u56DE\u5230\u6807\u9898",ys]),_s("dead","\u547D\u6B92",Xu(Fe,Tt.difficulty)+(Tt.rules.auto?"":"<p>\u6362\u6210<strong>\u300C\u5267\u60C5\u300D</strong>\u540E\uFF0C\u6309\u4F4F L \u5C31\u80FD\u81EA\u52A8\u5F39\u53CD\u666E\u901A\u653B\u51FB\u3002</p>"),i)}function Od(){ic.reset(),qr(),Jn=0,nn={time:0,chosen:!1,hit:!1},Tt=new xo(2,oh,fn.difficulty);let{p:i,b:t}=Tt;i.pos.set(-1.14,0,.65),t.pos.set(-1.89,0,-.1),t.kind="chai",i.yaw=In(i.pos,t.pos),t.yaw=In(t.pos,i.pos),i.state="threat",i.knife=!0,t.state="kneel",t.elapsed=1,t.plead=!0,Tt.interlude=!0,ze.reset(Tt),ze.fx.mark(t.pos,2.3,6623248),Dr=0,tc=0,$e("boss",!1),$e("health",!1),$e("guide",!1),On("prompt",""),On("riteHint",""),Ei("\u5DEE\u62E8\u3000\u3000\u6797\u6559\u5934\u2026\u2026\u6559\u5934\uFF0C\u9976\u6211\u3002",3.21),ie.play("hurt",.52,.79),$t("transition").animate([{opacity:1},{opacity:0}],{duration:690}),oc()}function I_(i){let{p:t,b:e}=Tt,n=nn;t.elapsed+=i,e.elapsed+=i,n.time+=i,n.chosen?(!n.hit&&t.elapsed>.38&&(n.hit=!0,e.state="dead",e.elapsed=0,oh("fatal",e,An(t.yaw)),Ei("\u6797\u51B2\u3000\u3000\u8FD9\u4E0B\uFF0C\u5012\u5E72\u51C0\u4E86\u3002",2.18)),t.elapsed>2.36&&(nn=null,Ro(3))):(n.time>1.6&&On("riteHint","E\u3000\u4E86\u7ED3\u5DEE\u62E8"),n.time>3.44&&!n.memory&&(n.memory=!0,ie.play("apparition",.77,.91),Ei("\u6797\u51B2\u3000\u3000\u6559\u5934\u2026\u2026\u597D\u4E45\u6CA1\u4EBA\u8FD9\u6837\u53EB\u6211\u4E86\u3002",3.7)),n.time>7.6&&!n.voice&&(n.voice=!0,ie.play("roar",.31,.61),Ei("\u98CE\u91CC\u5FFD\u6709\u5343\u767E\u4E2A\u4EBA\uFF0C\u4E5F\u5524\u4ED6\u6559\u5934\u3002",3.2)))}function Cd(){Pn=null,Jn=0,qr(),ze.faceAltar(),ie.play("bell",.84),ce={count:0,cine:0,lastTime:1,elapsed:0};let{p:i}=Tt;i.pos.set(0,0,3.2),i.yaw=Ce,i.state="idle",i.duration=1e5,i.elapsed=0,i.speed=0,Tt.end=null,Tt.b.state="dead",Tt.danger=null,Tt.focus=!0,Tt.b.pos.set(0,0,-11),$e("guide",!1),$e("health",!1),$e("boss",!1),On("prompt",""),Ei("\u5C71\u795E\u5728\u4E0A\u3002\u6797\u51B2\u501F\u5BBF\u4E00\u591C\uFF0C\u62FF\u4EC0\u4E48\u8FD8\u4F60\uFF1F",3.5),Eo("\u5C71\u795E\u5EA7\u524D","\u8D70\u5230\u9999\u7089\u524D\uFF0C\u4F9B\u4E0A\u4E09\u9897\u5934\u9885",4),oc(),$t("transition").animate([{opacity:1},{opacity:0}],{duration:760})}function R_(){if(ce.count===3){ce.lastTime>5.1&&Ro(4);return}ce.lastTime<.75||Tt.p.pos.distanceTo(ze.altar)>2.68||(ce.count++,ce.lastTime=0,Dr=0,Tt.p.state="kneel",Tt.p.offer=!0,Tt.p.elapsed=0,ie.play("heavy",.72,.74),ze.impact(.115,.12),ze.fx.burst(pe((ce.count-2)*.51,0,-9.37),"heal",pe(),17),ce.count===3&&(ie.play("apparition",.99,.92),ie.play("bell")),Ei(["\u5BCC\u5B89\u3002\u4F60\u6765\u70B9\u706B\u3002","\u9646\u8C26\u3002\u4F60\u6211\u81EA\u5E7C\u76F8\u4EA4\u3002","\u5DEE\u62E8\u3002\u5B98\u5BB6\u7684\u8D26\uFF0C\u5230\u8FD9\u91CC\u4E24\u6E05\u4E86\u3002"][ce.count-1],2.1))}function k_(i,t){let{p:e}=Tt;if(ce.elapsed+=i,ce.lastTime+=i,e.elapsed+=i,e.flash=ue(0,e.flash-i*10),ce.count)ce.cine+=i,e.speed=0,e.pos.lerp(pe(0,0,-8.36),xe(1,i*6)),e.yaw+=ci(e.yaw,Ce)*xe(1,i*8);else{let s=In(e.pos,ze.altar);e.yaw+=ci(e.yaw,s)*xe(1,i*11),e.speed=Math.hypot(t.x,t.z)*4.6,e.forward=Yn(Math.atan2(t.x,t.z)-s),e.side=-Ve(Math.atan2(t.x,t.z)-s),e.pos.addScaledVector(pe(t.x,0,t.z),4.6*i).clampLength(0,9.12),e.pos.z=ue(e.pos.z,-8.48)}let n=e.pos.distanceTo(ze.altar)<=2.68;On("riteHint",n?ce.count===3?ce.lastTime>5.1?"E\u3000\u996E\u5C3D\u51B7\u9152\uFF0C\u5411\u4E1C\u53BB":"":"E\u3000"+["\u732E\u5BCC\u5B89\u9996","\u732E\u9646\u8C26\u9996","\u732E\u5DEE\u62E8\u9996"][ce.count]:"\u5411\u524D\u8D70\u8FD1\u9999\u7089\u3000\xB7\u3000"+Math.ceil(e.pos.distanceTo(ze.altar))+" \u6B65"),ce.count===3&&ce.lastTime>9.1&&Ro(4)}function Ed(i,t,e=0){let[n,s,r]=ze.project(t);i.style.left=n+"%",i.style.top=s+e+"%",i.hidden=!r}var O_=[".hp b",".hp i",".breath b",".enemyhp b",".enemyhp i",".poise b"].map(i=>document.querySelector(i));function ah(){let{p:i,b:t,meta:e}=Tt;if(Tt.index===3&&!ce){let a=$t("ename"),c=Tt.mirror?"\u6797\u51B2":e.name;a.lastChild.data!==c&&(a.lastChild.data=c,a.firstElementChild.textContent=Tt.mirror?"\u7981\u519B\u6559\u5934":e.rank)}if(nh){let a=$t("touch").querySelector("[data-code=KeyE]");a.textContent=ce?"\u796D":nn?"\u65AD":"\u51B3"}let n=t.state==="broken"&&!Tt.end,r=t.state==="attack"&&!t.applied&&!Tt.end&&t.action.wind-t.elapsed<=(t.action.danger?.66:Tt.rules.deflect),o=Tt.focus&&!Tt.end&&!ce&&!nn;if($e("target",!!o),$e("warn",!!r&&!ce),o&&Ed($t("target"),t.pos.clone().add(pe(0,n?.91:1.35,0))),r&&!ce&&($t("warn").classList.toggle("red",!!t.action.danger),On("warn",t.action.danger?"\u5371":"\u2727"),Ed($t("warn"),t.pos.clone().add(pe(0,Fe===3?2.87:2.38,0)))),!ce&&!nn){[i.hp*.01,(i.hp+Tt.rally)*.01,Tt.stamina*.01,t.hp/t.max,t.hp/t.max,Tt.poise/e.break].forEach((l,u)=>O_[u].style.transform="scaleX("+we(l)+")"),$t("wine").querySelector("strong").textContent=Tt.wine,$t("guide").style.opacity=Tt.t>16?".48":"1";let a=n&&i.state!=="finish",c="";a?(c=Tt.dist>=3.72?"W\u3000\u9760\u8FD1\u540E\u6309 E":Fe===2&&t.hp<=Tt.fatalDamage()?"E\u3000\u62D4\u5200\u65AD\u4E49":Fe===0&&t.hp<=Tt.fatalDamage()?"E\u3000\u62E8\u5012\u5DEE\u62E8":"E\u3000\u8FFD\u51FB",$t("prompt").style.setProperty("--time",we(1-t.elapsed/t.duration))):Tt.difficulty!=="classic"&&!Tt.end&&i.state!=="finish"&&(Tt.danger&&Tt.danger.distanceTo(i.pos)<1.94?c="\u79BB\u5F00\u8840\u5708\u3000\xB7\u3000\u65B9\u5411\u952E \uFF0B \u7A7A\u683C":r&&!t.action.magic&&(t.action.danger?c="A \u6216 D \uFF0B \u7A7A\u683C\u3000\u4FA7\u95EA":i.state!=="parry"&&!(Tt.rules.auto&&i.state==="guard")&&(c=Tt.rules.auto?"\u6309\u4F4F L\u3000\u81EA\u52A8\u5F39\u53CD":"L\u3000\u5F39\u53CD"))),$t("prompt").classList.toggle("chase",a),On("prompt",c)}$t("subtitle").style.top=ce&&ce.count?"16.5%":"",$t("callout").style.opacity=we((Dr-fi)*3),$t("subtitle").style.opacity=we((tc-fi)*3),$t("flash").style.opacity=ec,$t("damage").style.opacity=we(nc+(!ce&&i.hp<30?.2*(1+.5*Ve(fi*6)):0))}function C_(i){let t=i;To-=i,qs-=i,To>0?t=0:qs>0&&(t*=.34),ec*=Math.exp(-i*14),nc*=Math.exp(-i*3.9),fi+=t;let e=ze.movement((Nn.has("KeyD")||Nn.has("ArrowRight")?1:0)-(Nn.has("KeyA")||Nn.has("ArrowLeft")?1:0)+xs.x,(Nn.has("KeyW")||Nn.has("ArrowUp")?1:0)-(Nn.has("KeyS")||Nn.has("ArrowDown")?1:0)+xs.z);if(e.guard=Nn.has("KeyL"),Jn=ue(0,Jn-i),Jn<=0){bi.seconds+=i;for(let s=t;s>1e-5;s-=1/90){let r=xe(s,.011111111111111112);if(ce?k_(r,e):nn?I_(r):Tt.update(r,e),cn!=="fight")return}}if(Pn&&(Pn.time-=i,Pn.time<=0)){if(!Pn.win){Pn=null,A_();return}if(Pn=null,Fe===3)Cd();else if(Fe===2)Od();else{Ro(Fe+1);return}}if(cn!=="fight")return;let n=ic.update(Tt,fi,i,Jn,ce,nn);$t("grade").style.setProperty("--unease",Math.min(.64,Math.abs(n)*.42)),ze.render(Tt,fi,t,i,ce,we(Jn/(Fe===3?1.27:1.17))),ah()}function Fd(i){let t=xe(.069,ue(0,(i-Ju)/1e3));Ju=i,bd+=t,document.hidden||(cn==="fight"&&!kn&&C_(t),(cn!=="fight"||!kn)&&E_(t,bd,cn)),requestAnimationFrame(Fd)}function Ud(){fn.muted=!fn.muted,rc()}function zd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>{}):document.documentElement.webkitRequestFullscreen?.()}function Qa(i){if(ie.unlock(),i==="KeyM"){Ud();return}if(i==="KeyF"){zd();return}if(kn||cn==="title"){if(i==="Escape"&&kn&&kn!=="dead"){kn==="clear"||kn==="error"?ys():Ao();return}th.key(i);return}if(cn==="story"){["Escape","Enter","Space","KeyE","KeyJ"].includes(i)&&rh(i==="Escape");return}if(i==="Escape"||i==="KeyP"){sc();return}if(nn){!nn.chosen&&nn.time>1.6&&["KeyE","Enter"].includes(i)&&(nn.chosen=!0,Tt.p.state="finish",Tt.p.elapsed=0,Tt.p.duration=1.12,ie.play("swing",.74,.86),On("riteHint",""));return}if(i==="Tab"&&!ce){Tt.focus=!Tt.focus,Ei(Tt.focus?"\u9501\u5B9A\u76EE\u6807":"\u81EA\u7531\u89C6\u89D2\u3000\xB7\u3000\u79FB\u52A8\u9F20\u6807\u8F6C\u5411",1.38);return}if(Nn.add(i),ce){(i==="KeyE"||i==="Enter")&&R_();return}Jn>0||Pn||(["ShiftLeft","ShiftRight"].includes(i)&&(i="Space"),["KeyQ","KeyE","Space","KeyJ","KeyK","KeyL"].includes(i)&&Tt.queue(i))}addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||i.altKey||(["Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault(),i.repeat||Qa(i.code))});addEventListener("keyup",i=>Nn.delete(i.code));addEventListener("pointerdown",i=>{if(ie.unlock(),!(i.target.closest("button")||kn)){if(cn==="story"){i.button===0&&rh();return}if(cn==="fight"&&(nn||ce)&&i.button===0){Qa("KeyE");return}cn==="fight"&&i.pointerType==="mouse"&&Qa(["KeyJ","KeyK","KeyL"][i.button])}});addEventListener("pointerup",i=>{i.pointerType==="mouse"&&Nn.delete(["KeyJ","KeyK","KeyL"][i.button])});addEventListener("pointermove",i=>{cn==="fight"&&!kn&&!Tt.focus&&i.pointerType==="mouse"&&ze.turn(i.movementX,i.movementY)});addEventListener("contextmenu",i=>i.preventDefault());function Nd(){qr(),!kn&&cn==="fight"&&!Pn&&(Jn=0,sc())}addEventListener("blur",Nd);document.addEventListener("visibilitychange",()=>{document.hidden&&Nd(),ie.mix()});for(let i of $t("touch").querySelectorAll("button"))i.onpointerdown=t=>{i.setPointerCapture(t.pointerId),Qa(i.dataset.code)},i.onlostpointercapture=()=>Nn.delete(i.dataset.code);$t("stick").onpointerdown=i=>{$t("stick").setPointerCapture(i.pointerId),Pd(i)};function Pd(i){if(!$t("stick").hasPointerCapture(i.pointerId))return;let t=$t("stick").getBoundingClientRect(),e=(i.clientX-t.left)/t.width-.5,n=(i.clientY-t.top)/t.height-.5,s=pe(e*3,0,-n*3).clampLength(0,1);xs.x=s.x,xs.z=s.z,$t("stick").firstElementChild.style.transform="translate("+s.x*69+"%,"+-s.z*69+"%)"}$t("stick").onpointermove=Pd;$t("stick").onlostpointercapture=()=>{xs.x=xs.z=0,$t("stick").firstElementChild.style.transform=""};$t("skip").onclick=()=>rh(!0);$t("sound").onclick=Ud;$t("pause").onclick=sc;$t("fs").onclick=zd;rc();ys();requestAnimationFrame(Fd);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
