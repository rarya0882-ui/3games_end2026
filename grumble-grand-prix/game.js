(()=>{var Wu=0,bh=1,Xu=2;var aa=1,Yu=2,hi=3,Fi=0,an=1,je=2,Ui=0,Ds=1,es=2,Sh=3,wh=4,Zu=5,ji=100,$u=101,Ju=102,qu=103,Ku=104,ju=200,Qu=201,td=202,ed=203,ll=204,cl=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,hl=0,fl=1,ul=2,Os=3,dl=4,pl=5,Tr=6,ml=7,la=0,fd=1,ud=2,Ni=0,dd=1,pd=2,md=3,gd=4,xd=5,_d=6,vd=7;var Lf=300,zs=301,Bs=302,gl=303,xl=304,ca=306,mi=1e3,ui=1001,_l=1002,Cn=1003,yd=1004;var Qr=1005;var Dn=1006,Ca=1007;var Vn=1008;var gi=1009,Df=1010,Uf=1011,Er=1012,Rc=1013,ns=1014,jn=1015,ls=1016,Ic=1017,Pc=1018,ks=1020,Nf=35902,Ff=1021,Of=1022,Gn=1023,zf=1024,Bf=1025,Us=1026,Vs=1027,Lc=1028,Dc=1029,kf=1030,Uc=1031;var Nc=1033,Co=33776,Ro=33777,Io=33778,Po=33779,vl=35840,yl=35841,Ml=35842,bl=35843,Sl=36196,wl=37492,Tl=37496,El=37808,Al=37809,Cl=37810,Rl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Ul=37816,Nl=37817,Fl=37818,Ol=37819,zl=37820,Bl=37821,Lo=36492,kl=36494,Vl=36495,Vf=36283,Gl=36284,Hl=36285,Wl=36286;var Do=2300,Xl=2301,Ra=2302,Th=2400,Eh=2401,Ah=2402;var Md=3200,bd=3201;var Fc=0,Sd=1,Di="",ke="srgb",$s="srgb-linear",ha="linear",we="srgb";var gs=7680,Gf=7681,Hf=7682;var Wf=514;var Ch=519,wd=512,Td=513,Ed=514,Xf=515,Ad=516,Cd=517,Rd=518,Id=519,Rh=35044;var Ih="300 es",di=2e3,Uo=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ia=Math.PI/180,Yl=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Pd(n,t){return(n%t+t)%t}function Pa(n,t,e){return(1-e)*n+e*t}function ur(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],v=s[4],_=s[7],F=s[2],A=s[5],L=s[8];return r[0]=o*x+a*b+l*F,r[3]=o*m+a*v+l*A,r[6]=o*p+a*_+l*L,r[1]=c*x+h*b+f*F,r[4]=c*m+h*v+f*A,r[7]=c*p+h*_+f*L,r[2]=u*x+d*b+g*F,r[5]=u*m+d*v+g*A,r[8]=u*p+d*_+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new oe;function Yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){let n=No("canvas");return n.style.display="block",n}var Ph={};function vr(n){n in Ph||(Ph[n]=!0,console.warn(n))}function Dd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ud(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Di?ha:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lh=[.64,.33,.3,.6,.15,.06],Dh=[.2126,.7152,.0722],Uh=[.3127,.329],Nh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[$s]:{primaries:Lh,whitePoint:Uh,transfer:ha,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:Dh,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Lh,whitePoint:Uh,transfer:we,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:Dh,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var xs,Zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=No("canvas")),xs.width=t.width,xs.height=t.height;let i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Da(s[o].image)):r.push(Da(s[o]))}else r=Da(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,xn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,r=Dn,o=Vn,a=Gn,l=gi,c=n.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Js(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Lf;xn.DEFAULT_ANISOTROPY=1;var Ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,F=(p+1)/2,A=(h+u)/4,L=(f+x)/4,U=(g+m)/4;return v>_&&v>F?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=L/i):_>F?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=U/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=L/r,s=U/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends $l{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let F=Math.sqrt(v),A=Math.atan2(F,p*b);m=Math.sin(m*A)/F,a=Math.sin(a*A)/F}let _=a*b;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=F,c*=F,h*=F,f*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new D,Oh=new Qe,_i=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),eo.subVectors(this.max,dr),_s.subVectors(t.a,dr),vs.subVectors(t.b,dr),ys.subVectors(t.c,dr),Ai.subVectors(vs,_s),Ci.subVectors(ys,vs),Xi.subVectors(_s,ys);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!Na(e,_s,vs,ys,eo)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,_s,vs,ys,eo))?!1:(no.crossVectors(Ai,Ci),e=[no.x,no.y,no.z],Na(e,_s,vs,ys,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,to=new _i,_s=new D,vs=new D,ys=new D,Ai=new D,Ci=new D,Xi=new D,dr=new D,eo=new D,no=new D,Yi=new D;function Na(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zd=new _i,pr=new D,Fa=new D,zi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Fa)),this.expandByPoint(pr.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new D,Oa=new D,io=new D,Ri=new D,za=new D,so=new D,Ba=new D,zo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oa.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Oa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=Ri.dot(this.direction),l=-Ri.dot(io),c=Ri.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oa).addScaledVector(io,u),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){za.subVectors(e,t),so.subVectors(i,t),Ba.crossVectors(za,so);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(so.crossVectors(Ri,so));if(l<0)return null;let c=a*this.direction.dot(za.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,kd)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ii.crossVectors(i,En),Ii.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ii.crossVectors(i,En)),Ii.normalize(),ro.crossVectors(En,Ii),s[0]=Ii.x,s[4]=ro.x,s[8]=En.x,s[1]=Ii.y,s[5]=ro.y,s[9]=En.y,s[2]=Ii.z,s[6]=ro.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],_=i[11],F=i[15],A=s[0],L=s[4],U=s[8],w=s[12],M=s[1],R=s[5],H=s[9],V=s[13],X=s[2],q=s[6],W=s[10],st=s[14],J=s[3],ct=s[7],_t=s[11],at=s[15];return r[0]=o*A+a*M+l*X+c*J,r[4]=o*L+a*R+l*q+c*ct,r[8]=o*U+a*H+l*W+c*_t,r[12]=o*w+a*V+l*st+c*at,r[1]=h*A+f*M+u*X+d*J,r[5]=h*L+f*R+u*q+d*ct,r[9]=h*U+f*H+u*W+d*_t,r[13]=h*w+f*V+u*st+d*at,r[2]=g*A+x*M+m*X+p*J,r[6]=g*L+x*R+m*q+p*ct,r[10]=g*U+x*H+m*W+p*_t,r[14]=g*w+x*V+m*st+p*at,r[3]=b*A+v*M+_*X+F*J,r[7]=b*L+v*R+_*q+F*ct,r[11]=b*U+v*H+_*W+F*_t,r[15]=b*w+v*V+_*st+F*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,v=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,F=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,A=e*b+i*v+s*_+r*F;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=b*L,t[1]=(x*u*r-f*m*r-x*s*d+i*m*d+f*s*p-i*u*p)*L,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*L,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*L,t[4]=v*L,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*L,t[8]=_*L,t[9]=(g*f*r-h*x*r-g*i*d+e*x*d+h*i*p-e*f*p)*L,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*L,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*L,t[12]=F*L,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*m+e*f*m)*L,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*L,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,b=l*c,v=l*h,_=l*f,F=i.x,A=i.y,L=i.z;return s[0]=(1-(x+p))*F,s[1]=(d+_)*F,s[2]=(g-v)*F,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+v)*L,s[9]=(m-b)*L,s[10]=(1-(u+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let c=1/r,h=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,g;if(a===di)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*c,d=(i+s)*h,g,x;if(a===di)g=(o+r)*f,x=-2*f;else if(a===Uo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ms=new D,Bn=new ie,Bd=new D(0,0,0),kd=new D(1,1,1),Ii=new D,ro=new D,En=new D,zh=new ie,Bh=new Qe,tn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,kh=new D,bs=new Qe,ai=new ie,oo=new D,mr=new D,Gd=new D,Hd=new Qe,Vh=new D(1,0,0),Gh=new D(0,1,0),Hh=new D(0,0,1),Wh={type:"added"},Wd={type:"removed"},Ss={type:"childadded",child:null},ka={type:"childremoved",child:null},ln=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new tn,i=new Qe,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new oe}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(mr,oo,this.up):ai.lookAt(oo,mr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new D(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new D,li=new D,Va=new D,ci=new D,ws=new D,Ts=new D,Xh=new D,Ga=new D,Ha=new D,Wa=new D,Xa=new Ne,Ya=new Ne,Za=new Ne,Qi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),li.subVectors(i,e),Va.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(li),l=kn.dot(Va),c=li.dot(li),h=li.dot(Va),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),Xa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,i),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),li.subVectors(t,e),kn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,i),Ts.subVectors(r,i),Ga.subVectors(t,i);let l=ws.dot(Ga),c=Ts.dot(Ga);if(l<=0&&c<=0)return e.copy(i);Ha.subVectors(t,s);let h=ws.dot(Ha),f=Ts.dot(Ha);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ws,o);Wa.subVectors(t,r);let d=ws.dot(Wa),g=Ts.dot(Wa);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ts,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Xh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Xh,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function $a(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Pd(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return pe.fromWorkingColorSpace(rn.copy(this),t),Math.round(Ke(rn.r*255,0,255))*65536+Math.round(Ke(rn.g*255,0,255))*256+Math.round(Ke(rn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=ke){pe.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ao);let i=Pa(Pi.h,ao.h,e),s=Pa(Pi.s,ao.s,e),r=Pa(Pi.l,ao.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new It;It.NAMES=Zf;var Xd=0,vi=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Js(),this.name="",this.blending=Ds,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fe=class extends vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new D,lo=new Mt,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ur(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}};var ko=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vo=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yd=0,Ln=new ie,Ja=new ln,Es=new D,An=new _i,gr=new _i,$e=new D,be=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?Vo:ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(An.min,gr.min),An.expandByPoint($e),$e.addVectors(An.max,gr.max),An.expandByPoint($e)):(An.expandByPoint(gr.min),An.expandByPoint(gr.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),$e.add(Es)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new D,l[U]=new D;let c=new D,h=new D,f=new D,u=new Mt,d=new Mt,g=new Mt,x=new D,m=new D;function p(U,w,M){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,U),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[U].add(x),a[w].add(x),a[M].add(x),l[U].add(m),l[w].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,w=b.length;U<w;++U){let M=b[U],R=M.start,H=M.count;for(let V=R,X=R+H;V<X;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new D,_=new D,F=new D,A=new D;function L(U){F.fromBufferAttribute(s,U),A.copy(F);let w=a[U];v.copy(w),v.sub(F.multiplyScalar(F.dot(w))).normalize(),_.crossVectors(A,w);let R=_.dot(l[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,R)}for(let U=0,w=b.length;U<w;++U){let M=b[U],R=M.start,H=M.count;for(let V=R,X=R+H;V<X;V+=3)L(t.getX(V+0)),L(t.getX(V+1)),L(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new ye(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new ie,Zi=new zo,co=new zi,Zh=new D,ho=new D,fo=new D,uo=new D,qa=new D,po=new D,$h=new D,mo=new D,me=class extends ln{constructor(t=new be,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qa.fromBufferAttribute(f,t),o?po.addScaledVector(qa,h):po.addScaledVector(qa.sub(e),h))}e.add(po)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(co.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(co,Zh)===null||Zi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Yh),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,F=v;_<F;_+=3){let A=a.getX(_),L=a.getX(_+1),U=a.getX(_+2);s=go(this,p,t,i,c,h,f,A,L,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=go(this,o,t,i,c,h,f,b,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,F=v;_<F;_+=3){let A=_,L=_+1,U=_+2;s=go(this,p,t,i,c,h,f,A,L,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,_=m+2;s=go(this,o,t,i,c,h,f,b,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zd(n,t,e,i,s,r,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;mo.copy(a),mo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:n}}function go(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ho),n.getVertexPosition(l,fo),n.getVertexPosition(c,uo);let h=Zd(n,t,e,i,ho,fo,uo,$h);if(h){let f=new D;Qi.getBarycoord($h,ho,fo,uo,f),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,f,new Mt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,f,new Mt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Qi.getNormal(ho,fo,uo,u.normal),h.face=u,h.barycoord=f}return h}var Hn=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(x,m,p,b,v,_,F,A,L,U,w){let M=_/L,R=F/U,H=_/2,V=F/2,X=A/2,q=L+1,W=U+1,st=0,J=0,ct=new D;for(let _t=0;_t<W;_t++){let at=_t*R-V;for(let Ht=0;Ht<q;Ht++){let fe=Ht*M-H;ct[x]=fe*b,ct[m]=at*v,ct[p]=X,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(Ht/L),f.push(1-_t/U),st+=1}}for(let _t=0;_t<U;_t++)for(let at=0;at<L;at++){let Ht=u+at+q*_t,fe=u+at+q*(_t+1),Q=u+(at+1)+q*(_t+1),ft=u+(at+1)+q*_t;l.push(Ht,fe,ft),l.push(fe,Q,ft),J+=6}a.addGroup(d,J,w),d+=J,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function $d(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $f(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var zr={clone:Gs,merge:hn},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Go=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new D,Jh=new Mt,qh=new Mt,on=class extends Go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,qh),e.subVectors(qh,Jh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,Ar=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new on(As,Cs,t,e);r.layers=this.layers,this.add(r);let o=new on(As,Cs,t,e);o.layers=this.layers,this.add(o);let a=new on(As,Cs,t,e);a.layers=this.layers,this.add(a);let l=new on(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new on(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ho=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ui});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Dn),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ka=new D,Kd=new D,jd=new oe,fi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ka.subVectors(i,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new zi,xo=new D,Rr=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,m-d,_-p).normalize(),i[1].setComponents(l+r,u+c,m+d,_+p).normalize(),i[2].setComponents(l+o,u+h,m+g,_+b).normalize(),i[3].setComponents(l-o,u-h,m-g,_-b).normalize(),i[4].setComponents(l-a,u-f,m-x,_-v).normalize(),e===di)i[5].setComponents(l+a,u+f,m+x,_+v).normalize();else if(e===Uo)i[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qd(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let v=0;v<c;v++){let _=v*f-r;g.push(_,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,_=b+c*(p+1),F=b+1+c*(p+1),A=b+1+c*p;d.push(v,_,A),d.push(_,F,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,E0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:fp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:_p,color_fragment:vp,color_pars_fragment:yp,color_pars_vertex:Mp,color_vertex:bp,common:Sp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Ip,colorspace_pars_fragment:Pp,envmap_fragment:Lp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:Yp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:zp,fog_fragment:Bp,fog_pars_fragment:kp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Zp,lights_toon_pars_fragment:$p,lights_phong_fragment:Jp,lights_phong_pars_fragment:qp,lights_physical_fragment:Kp,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:fm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:xm,normal_fragment_maps:_m,normal_pars_fragment:vm,normal_pars_vertex:ym,normal_vertex:Mm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Em,opaque_fragment:Am,packing:Cm,premultiplied_alpha_fragment:Rm,project_vertex:Im,dithering_fragment:Pm,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:zm,skinbase_vertex:Bm,skinning_pars_vertex:km,skinning_vertex:Vm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:$m,uv_pars_fragment:Jm,uv_pars_vertex:qm,uv_vertex:Km,worldpos_vertex:jm,background_vert:Qm,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:s0,depth_vert:r0,depth_frag:o0,distanceRGBA_vert:a0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:h0,linedashed_vert:f0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:x0,meshmatcap_frag:_0,meshnormal_vert:v0,meshnormal_frag:y0,meshphong_vert:M0,meshphong_frag:b0,meshphysical_vert:S0,meshphysical_frag:w0,meshtoon_vert:T0,meshtoon_frag:E0,points_vert:A0,points_frag:C0,shadow_vert:R0,shadow_frag:I0,sprite_vert:P0,sprite_frag:L0},wt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Kn={basic:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:hn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:hn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:hn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:hn([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:hn([wt.lights,wt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Kn.physical={uniforms:hn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var _o={r:0,b:0,g:0},Ji=new tn,D0=new ie;function U0(n,t,e,i,s,r,o){let a=new It(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,_=g(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===ca)?(h===void 0&&(h=new me(new Hn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Gs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(v.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(Ji)),h.material.toneMapped=pe.getTransfer(_.colorSpace)!==we,(f!==_||u!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new me(new fn(2,2),new Ge({name:"BackgroundMaterial",uniforms:Gs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(_o,$f(n)),i.buffers.color.setClear(_o.r,_o.g,_o.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m}}function N0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,R,H,V,X){let q=!1,W=f(V,H,R);r!==W&&(r=W,c(r.object)),q=d(M,V,H,X),q&&g(M,V,H,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(M,R,H,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,R,H){let V=H.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let q=X[R.id];q===void 0&&(q={},X[R.id]=q);let W=q[V];return W===void 0&&(W=u(l()),q[V]=W),W}function u(M){let R=[],H=[],V=[];for(let X=0;X<e;X++)R[X]=0,H[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,R,H,V){let X=r.attributes,q=R.attributes,W=0,st=H.getAttributes();for(let J in st)if(st[J].location>=0){let _t=X[J],at=q[J];if(at===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),_t===void 0||_t.attribute!==at||at&&_t.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(M,R,H,V){let X={},q=R.attributes,W=0,st=H.getAttributes();for(let J in st)if(st[J].location>=0){let _t=q[J];_t===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let at={};at.attribute=_t,_t&&_t.data&&(at.data=_t.data),X[J]=at,W++}r.attributes=X,r.attributesNum=W,r.index=V}function x(){let M=r.newAttributes;for(let R=0,H=M.length;R<H;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let H=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;H[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),X[M]!==R&&(n.vertexAttribDivisor(M,R),X[M]=R)}function b(){let M=r.newAttributes,R=r.enabledAttributes;for(let H=0,V=R.length;H<V;H++)R[H]!==M[H]&&(n.disableVertexAttribArray(H),R[H]=0)}function v(M,R,H,V,X,q,W){W===!0?n.vertexAttribIPointer(M,R,H,X,q):n.vertexAttribPointer(M,R,H,V,X,q)}function _(M,R,H,V){x();let X=V.attributes,q=H.getAttributes(),W=R.defaultAttributeValues;for(let st in q){let J=q[st];if(J.location>=0){let ct=X[st];if(ct===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let _t=ct.normalized,at=ct.itemSize,Ht=t.get(ct);if(Ht===void 0)continue;let fe=Ht.buffer,Q=Ht.type,ft=Ht.bytesPerElement,Pt=Q===n.INT||Q===n.UNSIGNED_INT||ct.gpuType===Rc;if(ct.isInterleavedBufferAttribute){let pt=ct.data,zt=pt.stride,Yt=ct.offset;if(pt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<J.locationSize;Xt++)p(J.location+Xt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Xt=0;Xt<J.locationSize;Xt++)m(J.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Xt=0;Xt<J.locationSize;Xt++)v(J.location+Xt,at/J.locationSize,Q,_t,zt*ft,(Yt+at/J.locationSize*Xt)*ft,Pt)}else{if(ct.isInstancedBufferAttribute){for(let pt=0;pt<J.locationSize;pt++)p(J.location+pt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let pt=0;pt<J.locationSize;pt++)m(J.location+pt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let pt=0;pt<J.locationSize;pt++)v(J.location+pt,at/J.locationSize,Q,_t,at*ft,at/J.locationSize*pt*ft,Pt)}}else if(W!==void 0){let _t=W[st];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(J.location,_t);break;case 3:n.vertexAttrib3fv(J.location,_t);break;case 4:n.vertexAttrib4fv(J.location,_t);break;default:n.vertexAttrib1fv(J.location,_t)}}}}b()}function F(){U();for(let M in i){let R=i[M];for(let H in R){let V=R[H];for(let X in V)h(V[X].object),delete V[X];delete R[H]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let H in R){let V=R[H];for(let X in V)h(V[X].object),delete V[X];delete R[H]}delete i[M.id]}function L(M){for(let R in i){let H=i[R];if(H[M.id]===void 0)continue;let V=H[M.id];for(let X in V)h(V[X].object),delete V[X];delete H[M.id]}}function U(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function F0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Gn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let U=L===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==gi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==jn&&!U)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:F,maxSamples:A}}function z0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,v=b*4,_=p.clippingState||null;l.value=_,_=h(g,u,v,d);for(let F=0;F!==v;++F)_[F]=e[F];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function B0(n){let t=new WeakMap;function e(o,a){return a===gl?o.mapping=zs:a===xl&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cr(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wo=class extends Go{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,Kh=[.125,.215,.35,.446,.526,.582],ts=20,ja=new Wo,jh=new It,Qa=null,tl=0,el=0,nl=!1,Ki=(1+Math.sqrt(5))/2,Rs=1/Ki,Qh=[new D(-Ki,Rs,0),new D(Ki,Rs,0),new D(-Rs,0,Ki),new D(Rs,0,Ki),new D(0,Ki,-Rs),new D(0,Ki,Rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qa=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ls,format:Gn,colorSpace:$s,depthBuffer:!1},s=tf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(r)),this._blurMaterial=V0(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,i,s){let a=new on(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(jh),h.toneMapping=Ni,h.autoClear=!1;let d=new Fe({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new me(new Hn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(jh),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;vo(s,b*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ja)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new me(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let p=[],b=0;for(let L=0;L<ts;++L){let U=L/x,w=Math.exp(-U*U/2);p.push(w),L===0?b+=w:L<m&&(b+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let _=this._sizeLods[s],F=3*_*(s>v-Ps?s-v+Ps:0),A=4*(this._cubeSize-_);vo(e,F,A,3*_,2*_),l.setRenderTarget(e),l.render(f,ja)}};function k0(n){let t=[],e=[],i=[],s=n,r=n-Ps+1+Kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ps?l=Kh[o-n+Ps-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let L=A%3*2/3-1,U=A>2?0:-1,w=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];b.set(w,x*g*A),v.set(u,m*g*A);let M=[A,A,A,A,A,A];_.set(M,p*g*A)}let F=new be;F.setAttribute("position",new ye(b,x)),F.setAttribute("uv",new ye(v,m)),F.setAttribute("faceIndex",new ye(_,p)),t.push(F),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tf(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function V0(n,t,e){let i=new Float32Array(ts),s=new D(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ef(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function nf(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function G0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===gl||l===xl,h=l===zs||l===Bs;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Xo(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Xo(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function H0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function W0(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,_=b.length;v<_;v+=3){let F=b[v+0],A=b[v+1],L=b[v+2];u.push(F,A,A,L,L,F)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let F=v+0,A=v+1,L=v+2;u.push(F,A,A,L,L,F)}}else return;let m=new(Yf(u)?Vo:ko)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function X0(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Y0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z0(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let w=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,F=1;_>t.maxTextureSize&&(F=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*F*4*f),L=new Oo(A,_,F,f);L.type=jn,L.needsUpdate=!0;let U=v*4;for(let M=0;M<f;M++){let R=m[M],H=p[M],V=b[M],X=_*F*4*M;for(let q=0;q<R.count;q++){let W=q*U;d===!0&&(s.fromBufferAttribute(R,q),A[X+W+0]=s.x,A[X+W+1]=s.y,A[X+W+2]=s.z,A[X+W+3]=0),g===!0&&(s.fromBufferAttribute(H,q),A[X+W+4]=s.x,A[X+W+5]=s.y,A[X+W+6]=s.z,A[X+W+7]=0),x===!0&&(s.fromBufferAttribute(V,q),A[X+W+8]=s.x,A[X+W+9]=s.y,A[X+W+10]=s.z,A[X+W+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:L,size:new Mt(_,F)},i.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yo=class extends xn{constructor(t,e,i,s,r,o,a,l,c,h=Us){if(h!==Us&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Us&&(i=ns),i===void 0&&h===Vs&&(i=ks),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qf=new xn,sf=new Yo(1,1),Kf=new Oo,jf=new Jl,Qf=new Ho,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fa(n,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),We(e,i)}}function tg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),We(e,i)}}function eg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;af.set(i),n.uniformMatrix4fv(this.addr,!1,af),We(e,i)}}function ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function og(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sf.compareFunction=Xf,r=sf):r=qf,e.setTexture2D(t||r,s)}function fg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jf,s)}function ug(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qf,s)}function dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kf,s)}function pg(n){switch(n){case 5126:return J0;case 35664:return q0;case 35665:return K0;case 35666:return j0;case 35674:return Q0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(n,t){n.uniform1fv(this.addr,t)}function gg(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function xg(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function _g(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function vg(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yg(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mg(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function bg(n,t){n.uniform1iv(this.addr,t)}function Sg(n,t){n.uniform2iv(this.addr,t)}function wg(n,t){n.uniform3iv(this.addr,t)}function Tg(n,t){n.uniform4iv(this.addr,t)}function Eg(n,t){n.uniform1uiv(this.addr,t)}function Ag(n,t){n.uniform2uiv(this.addr,t)}function Cg(n,t){n.uniform3uiv(this.addr,t)}function Rg(n,t){n.uniform4uiv(this.addr,t)}function Ig(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qf,r[o])}function Pg(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function Lg(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qf,r[o])}function Dg(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kf,r[o])}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}var ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}},Kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},il=/(\w+)(\])?(\[|\.)?/g;function hf(n,t){n.seq.push(t),n.map[t.id]=t}function Ng(n,t,e){let i=n.name,s=i.length;for(il.lastIndex=0;;){let r=il.exec(i),o=il.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(e,c===void 0?new ql(a,n,t):new Kl(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new jl(a),hf(e,f)),e=f}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ng(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ff(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fg=37297,Og=0;function zg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var uf=new oe;function Bg(n){pe._getMatrix(uf,pe.workingColorSpace,n);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case ha:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zg(n.getShaderSource(t),o)}else return s}function kg(n,t){let e=Bg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vg(n,t){let e;switch(t){case dd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case gd:e="ACESFilmic";break;case _d:e="AgX";break;case vd:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new D;function Gg(){pe.getLuminanceCoefficients(yo);let n=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Wg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yr(n){return n!==""}function pf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(n){return n.replace(Yg,$g)}var Zg=new Map;function $g(n,t){let e=ae[t];if(e===void 0){let i=Zg.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(n){return n.replace(Jg,qg)}function qg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Kg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===aa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function tx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case la:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function ex(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Kg(e),c=jg(e),h=Qg(e),f=tx(e),u=ex(e),d=Hg(e),g=Wg(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=Ql(o),o=pf(o,e),o=mf(o,e),a=Ql(a),a=pf(a,e),a=mf(a,e),o=gf(o),a=gf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,_=b+p+a,F=ff(s,s.VERTEX_SHADER,v),A=ff(s,s.FRAGMENT_SHADER,_);s.attachShader(x,F),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(R){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(F).trim(),X=s.getShaderInfoLog(A).trim(),q=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,F,A);else{let st=df(s,F,"vertex"),J=df(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+st+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||X==="")&&(W=!1);W&&(R.diagnostics={runnable:q,programLog:H,vertexShader:{log:V,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(F),s.deleteShader(A),U=new Fs(s,x),w=Xg(s,x)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Fg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=A,this}var ix=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ec(t),e.set(t,i)),i}},ec=class{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}};function sx(n,t,e,i,s,r,o){let a=new Bo,l=new tc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,R,H,V){let X=H.fog,q=V.geometry,W=w.isMeshStandardMaterial?H.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),J=st&&st.mapping===ca?st.image.height:null,ct=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,at=_t!==void 0?_t.length:0,Ht=0;q.morphAttributes.position!==void 0&&(Ht=1),q.morphAttributes.normal!==void 0&&(Ht=2),q.morphAttributes.color!==void 0&&(Ht=3);let fe,Q,ft,Pt;if(ct){let nt=Kn[ct];fe=nt.vertexShader,Q=nt.fragmentShader}else fe=w.vertexShader,Q=w.fragmentShader,l.update(w),ft=l.getVertexShaderID(w),Pt=l.getFragmentShaderID(w);let pt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Yt=V.isInstancedMesh===!0,Xt=V.isBatchedMesh===!0,ce=!!w.map,it=!!w.matcap,dt=!!st,I=!!w.aoMap,Ot=!!w.lightMap,lt=!!w.bumpMap,Rt=!!w.normalMap,bt=!!w.displacementMap,Zt=!!w.emissiveMap,Ct=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,z=w.clearcoat>0,$=w.dispersion>0,rt=w.iridescence>0,et=w.sheen>0,Ft=w.transmission>0,gt=y&&!!w.anisotropyMap,Tt=z&&!!w.clearcoatMap,te=z&&!!w.clearcoatNormalMap,ht=z&&!!w.clearcoatRoughnessMap,Lt=rt&&!!w.iridescenceMap,$t=rt&&!!w.iridescenceThicknessMap,Kt=et&&!!w.sheenColorMap,Dt=et&&!!w.sheenRoughnessMap,ue=!!w.specularMap,ne=!!w.specularColorMap,Se=!!w.specularIntensityMap,O=Ft&&!!w.transmissionMap,Et=Ft&&!!w.thicknessMap,T=!!w.gradientMap,P=!!w.alphaMap,N=w.alphaTest>0,C=!!w.alphaHash,G=!!w.extensions,K=Ni;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(K=n.toneMapping);let j={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:Q,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:Pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Xt,batchingColor:Xt&&V._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&V.instanceColor!==null,instancingMorph:Yt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:$s,alphaToCoverage:!!w.alphaToCoverage,map:ce,matcap:it,envMap:dt,envMapMode:dt&&st.mapping,envMapCubeUVHeight:J,aoMap:I,lightMap:Ot,bumpMap:lt,normalMap:Rt,displacementMap:u&&bt,emissiveMap:Zt,normalMapObjectSpace:Rt&&w.normalMapType===Sd,normalMapTangentSpace:Rt&&w.normalMapType===Fc,metalnessMap:Ct,roughnessMap:E,anisotropy:y,anisotropyMap:gt,clearcoat:z,clearcoatMap:Tt,clearcoatNormalMap:te,clearcoatRoughnessMap:ht,dispersion:$,iridescence:rt,iridescenceMap:Lt,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Kt,sheenRoughnessMap:Dt,specularMap:ue,specularColorMap:ne,specularIntensityMap:Se,transmission:Ft,transmissionMap:O,thicknessMap:Et,gradientMap:T,opaque:w.transparent===!1&&w.blending===Ds&&w.alphaToCoverage===!1,alphaMap:P,alphaTest:N,alphaHash:C,combine:w.combine,mapUv:ce&&x(w.map.channel),aoMapUv:I&&x(w.aoMap.channel),lightMapUv:Ot&&x(w.lightMap.channel),bumpMapUv:lt&&x(w.bumpMap.channel),normalMapUv:Rt&&x(w.normalMap.channel),displacementMapUv:bt&&x(w.displacementMap.channel),emissiveMapUv:Zt&&x(w.emissiveMap.channel),metalnessMapUv:Ct&&x(w.metalnessMap.channel),roughnessMapUv:E&&x(w.roughnessMap.channel),anisotropyMapUv:gt&&x(w.anisotropyMap.channel),clearcoatMapUv:Tt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(w.sheenRoughnessMap.channel),specularMapUv:ue&&x(w.specularMap.channel),specularColorMapUv:ne&&x(w.specularColorMap.channel),specularIntensityMapUv:Se&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:Et&&x(w.thicknessMap.channel),alphaMapUv:P&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(ce||P),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:zt,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:ce&&w.map.isVideoTexture===!0&&pe.getTransfer(w.map.colorSpace)===we,decodeVideoTextureEmissive:Zt&&w.emissiveMap.isVideoTexture===!0&&pe.getTransfer(w.emissiveMap.colorSpace)===we,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===je,flipSided:w.side===an,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:G&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(G&&w.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],R;if(M){let H=Kn[M];R=zr.clone(H.uniforms)}else R=w.uniforms;return R}function F(w,M){let R;for(let H=0,V=h.length;H<V;H++){let X=h[H];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new nx(n,M,w,r),h.push(R)),R}function A(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function L(w){l.remove(w)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:F,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:U}}function rx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ox(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _f(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||ox),i.length>1&&i.sort(u||_f),s.length>1&&s.sort(u||_f)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ax(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vf,n.set(i,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function cx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hx=0;function fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ux(n){let t=new lx,e=cx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ie,o=new ie;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,v=0,_=0,F=0,A=0,L=0;c.sort(fx);for(let w=0,M=c.length;w<M;w++){let R=c[w],H=R.color,V=R.intensity,X=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*V,f+=H.g*V,u+=H.b*V;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],V);L++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=R.shadow.matrix,b++}i.directional[d]=W,d++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(H).multiplyScalar(V),W.distance=X,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[x]=W;let st=R.shadow;if(R.map&&(i.spotLightMap[F]=R.map,F++,st.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=st.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=q,_++}x++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(H).multiplyScalar(V),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=R.shadow.matrix,v++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(V),W.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let U=i.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==v||U.numSpotShadows!==_||U.numSpotMaps!==F||U.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+F-A,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=v,U.numSpotShadows=_,U.numSpotMaps=F,U.numLightProbes=L,i.version=hx++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function yf(n){let t=new ux(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yf(n),t.set(s,[a])):r>=o.length?(a=new yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nc=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(n,t,e){let i=new Rr,s=new Mt,r=new Mt,o=new Ne,a=new nc({depthPacking:bd}),l=new ic,c={},h=e.maxTextureSize,f={[Fi]:an,[an]:Fi,[je]:je},u=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(A,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ui),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=p!==hi&&this.type===hi,X=p===hi&&this.type!==hi;for(let q=0,W=A.length;q<W;q++){let st=A[q],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ct=J.getFrameExtents();if(s.multiply(ct),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,J.mapSize.y=r.y)),J.map===null||V===!0||X===!0){let at=this.type!==hi?{minFilter:Cn,magFilter:Cn}:{};J.map!==null&&J.map.dispose(),J.map=new xi(s.x,s.y,at),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let _t=J.getViewportCount();for(let at=0;at<_t;at++){let Ht=J.getViewport(at);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),H.viewport(o),J.updateMatrices(st,at),i=J.getFrustum(),_(L,U,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===hi&&b(J,U),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,R)};function b(A,L){let U=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,U,u,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,U,d,x,null)}function v(A,L,U,w){let M=null,R=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=U.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let H=M.uuid,V=L.uuid,X=c[H];X===void 0&&(X={},c[H]=X);let q=X[V];q===void 0&&(q=M.clone(),X[V]=q,L.addEventListener("dispose",F)),M=q}if(M.visible=L.visible,M.wireframe=L.wireframe,w===hi?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:f[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=n.properties.get(M);H.light=U}return M}function _(A,L,U,w,M){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===hi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let V=t.update(A),X=A.material;if(Array.isArray(X)){let q=V.groups;for(let W=0,st=q.length;W<st;W++){let J=q[W],ct=X[J.materialIndex];if(ct&&ct.visible){let _t=v(A,ct,w,M);A.onBeforeShadow(n,A,L,U,V,_t,J),n.renderBufferDirect(U,null,V,_t,A,J),A.onAfterShadow(n,A,L,U,V,_t,J)}}}else if(X.visible){let q=v(A,X,w,M);A.onBeforeShadow(n,A,L,U,V,q,null),n.renderBufferDirect(U,null,V,q,A,null),A.onAfterShadow(n,A,L,U,V,q,null)}}let H=A.children;for(let V=0,X=H.length;V<X;V++)_(H[V],L,U,w,M)}function F(A){A.target.removeEventListener("dispose",F);for(let U in c){let w=c[U],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var xx={[hl]:fl,[ul]:Tr,[dl]:ml,[Os]:pl,[fl]:hl,[Tr]:ul,[ml]:dl,[pl]:Os};function _x(n,t){function e(){let O=!1,Et=new Ne,T=null,P=new Ne(0,0,0,0);return{setMask:function(N){T!==N&&!O&&(n.colorMask(N,N,N,N),T=N)},setLocked:function(N){O=N},setClear:function(N,C,G,K,j){j===!0&&(N*=K,C*=K,G*=K),Et.set(N,C,G,K),P.equals(Et)===!1&&(n.clearColor(N,C,G,K),P.copy(Et))},reset:function(){O=!1,T=null,P.set(-1,0,0,0)}}}function i(){let O=!1,Et=!1,T=null,P=null,N=null;return{setReversed:function(C){if(Et!==C){let G=t.get("EXT_clip_control");Et?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT);let K=N;N=null,this.setClear(K)}Et=C},getReversed:function(){return Et},setTest:function(C){C?pt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(C){T!==C&&!O&&(n.depthMask(C),T=C)},setFunc:function(C){if(Et&&(C=xx[C]),P!==C){switch(C){case hl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case Tr:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=C}},setLocked:function(C){O=C},setClear:function(C){N!==C&&(Et&&(C=1-C),n.clearDepth(C),N=C)},reset:function(){O=!1,T=null,P=null,N=null,Et=!1}}}function s(){let O=!1,Et=null,T=null,P=null,N=null,C=null,G=null,K=null,j=null;return{setTest:function(nt){O||(nt?pt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(nt){Et!==nt&&!O&&(n.stencilMask(nt),Et=nt)},setFunc:function(nt,ot,yt){(T!==nt||P!==ot||N!==yt)&&(n.stencilFunc(nt,ot,yt),T=nt,P=ot,N=yt)},setOp:function(nt,ot,yt){(C!==nt||G!==ot||K!==yt)&&(n.stencilOp(nt,ot,yt),C=nt,G=ot,K=yt)},setLocked:function(nt){O=nt},setClear:function(nt){j!==nt&&(n.clearStencil(nt),j=nt)},reset:function(){O=!1,Et=null,T=null,P=null,N=null,C=null,G=null,K=null,j=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,F=null,A=null,L=new It(0,0,0),U=0,w=!1,M=null,R=null,H=null,V=null,X=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,st=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=st>=2);let ct=null,_t={},at=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),fe=new Ne().fromArray(at),Q=new Ne().fromArray(Ht);function ft(O,Et,T,P){let N=new Uint8Array(4),C=n.createTexture();n.bindTexture(O,C),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let G=0;G<T;G++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,P,0,n.RGBA,n.UNSIGNED_BYTE,N):n.texImage2D(Et+G,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,N);return C}let Pt={};Pt[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Os),lt(!1),Rt(bh),pt(n.CULL_FACE),I(Ui);function pt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function zt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Yt(O,Et){return f[O]!==Et?(n.bindFramebuffer(O,Et),f[O]=Et,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Et),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Xt(O,Et){let T=d,P=!1;if(O){T=u.get(Et),T===void 0&&(T=[],u.set(Et,T));let N=O.textures;if(T.length!==N.length||T[0]!==n.COLOR_ATTACHMENT0){for(let C=0,G=N.length;C<G;C++)T[C]=n.COLOR_ATTACHMENT0+C;T.length=N.length,P=!0}}else T[0]!==n.BACK&&(T[0]=n.BACK,P=!0);P&&n.drawBuffers(T)}function ce(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let it={[ji]:n.FUNC_ADD,[$u]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};it[qu]=n.MIN,it[Ku]=n.MAX;let dt={[ju]:n.ZERO,[Qu]:n.ONE,[td]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[od]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[hd]:n.ONE_MINUS_CONSTANT_ALPHA};function I(O,Et,T,P,N,C,G,K,j,nt){if(O===Ui){x===!0&&(zt(n.BLEND),x=!1);return}if(x===!1&&(pt(n.BLEND),x=!0),O!==Zu){if(O!==m||nt!==w){if((p!==ji||_!==ji)&&(n.blendEquation(n.FUNC_ADD),p=ji,_=ji),nt)switch(O){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,v=null,F=null,A=null,L.set(0,0,0),U=0,m=O,w=nt}return}N=N||Et,C=C||T,G=G||P,(Et!==p||N!==_)&&(n.blendEquationSeparate(it[Et],it[N]),p=Et,_=N),(T!==b||P!==v||C!==F||G!==A)&&(n.blendFuncSeparate(dt[T],dt[P],dt[C],dt[G]),b=T,v=P,F=C,A=G),(K.equals(L)===!1||j!==U)&&(n.blendColor(K.r,K.g,K.b,j),L.copy(K),U=j),m=O,w=!1}function Ot(O,Et){O.side===je?zt(n.CULL_FACE):pt(n.CULL_FACE);let T=O.side===an;Et&&(T=!T),lt(T),O.blending===Ds&&O.transparent===!1?I(Ui):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let P=O.stencilWrite;a.setTest(P),P&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function Rt(O){O!==Wu?(pt(n.CULL_FACE),O!==R&&(O===bh?n.cullFace(n.BACK):O===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),R=O}function bt(O){O!==H&&(W&&n.lineWidth(O),H=O)}function Zt(O,Et,T){O?(pt(n.POLYGON_OFFSET_FILL),(V!==Et||X!==T)&&(n.polygonOffset(Et,T),V=Et,X=T)):zt(n.POLYGON_OFFSET_FILL)}function Ct(O){O?pt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function E(O){O===void 0&&(O=n.TEXTURE0+q-1),ct!==O&&(n.activeTexture(O),ct=O)}function y(O,Et,T){T===void 0&&(ct===null?T=n.TEXTURE0+q-1:T=ct);let P=_t[T];P===void 0&&(P={type:void 0,texture:void 0},_t[T]=P),(P.type!==O||P.texture!==Et)&&(ct!==T&&(n.activeTexture(T),ct=T),n.bindTexture(O,Et||Pt[O]),P.type=O,P.texture=Et)}function z(){let O=_t[ct];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(O){fe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),fe.copy(O))}function Dt(O){Q.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function ue(O,Et){let T=c.get(Et);T===void 0&&(T=new WeakMap,c.set(Et,T));let P=T.get(O);P===void 0&&(P=n.getUniformBlockIndex(Et,O.name),T.set(O,P))}function ne(O,Et){let P=c.get(Et).get(O);l.get(Et)!==P&&(n.uniformBlockBinding(Et,P,O.__bindingPointIndex),l.set(Et,P))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,_t={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,F=null,A=null,L=new It(0,0,0),U=0,w=!1,M=null,R=null,H=null,V=null,X=null,fe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:zt,bindFramebuffer:Yt,drawBuffers:Xt,useProgram:ce,setBlending:I,setMaterial:Ot,setFlipSided:lt,setCullFace:Rt,setLineWidth:bt,setPolygonOffset:Zt,setScissorTest:Ct,activeTexture:E,bindTexture:y,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:rt,texImage2D:Lt,texImage3D:$t,updateUBOMapping:ue,uniformBlockBinding:ne,texStorage2D:te,texStorage3D:ht,texSubImage2D:et,texSubImage3D:Ft,compressedTexSubImage2D:gt,compressedTexSubImage3D:Tt,scissor:Kt,viewport:Dt,reset:Se}}function Mf(n,t,e,i){let s=vx(i);switch(e){case Ff:return n*t;case zf:return n*t;case Bf:return n*t*2;case Lc:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case kf:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Of:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case bl:return Math.max(n,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(n,8)*Math.max(t,8)/2;case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lo:case kl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vf:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vx(n){switch(n){case gi:case Df:return{byteLength:1,components:1};case Er:case Uf:case ls:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case ns:case Rc:case jn:return{byteLength:4,components:1};case Nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return d?new OffscreenCanvas(E,y):No("canvas")}function x(E,y,z){let $=1,rt=Ct(E);if((rt.width>z||rt.height>z)&&($=z/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let et=Math.floor($*rt.width),Ft=Math.floor($*rt.height);f===void 0&&(f=g(et,Ft));let gt=y?g(et,Ft):f;return gt.width=et,gt.height=Ft,gt.getContext("2d").drawImage(E,0,0,et,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Ft+")."),gt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,y,z,$,rt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let et=y;if(y===n.RED&&(z===n.FLOAT&&(et=n.R32F),z===n.HALF_FLOAT&&(et=n.R16F),z===n.UNSIGNED_BYTE&&(et=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.R8UI),z===n.UNSIGNED_SHORT&&(et=n.R16UI),z===n.UNSIGNED_INT&&(et=n.R32UI),z===n.BYTE&&(et=n.R8I),z===n.SHORT&&(et=n.R16I),z===n.INT&&(et=n.R32I)),y===n.RG&&(z===n.FLOAT&&(et=n.RG32F),z===n.HALF_FLOAT&&(et=n.RG16F),z===n.UNSIGNED_BYTE&&(et=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RG8UI),z===n.UNSIGNED_SHORT&&(et=n.RG16UI),z===n.UNSIGNED_INT&&(et=n.RG32UI),z===n.BYTE&&(et=n.RG8I),z===n.SHORT&&(et=n.RG16I),z===n.INT&&(et=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGB8UI),z===n.UNSIGNED_SHORT&&(et=n.RGB16UI),z===n.UNSIGNED_INT&&(et=n.RGB32UI),z===n.BYTE&&(et=n.RGB8I),z===n.SHORT&&(et=n.RGB16I),z===n.INT&&(et=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),z===n.UNSIGNED_INT&&(et=n.RGBA32UI),z===n.BYTE&&(et=n.RGBA8I),z===n.SHORT&&(et=n.RGBA16I),z===n.INT&&(et=n.RGBA32I)),y===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),y===n.RGBA){let Ft=rt?ha:pe.getTransfer($);z===n.FLOAT&&(et=n.RGBA32F),z===n.HALF_FLOAT&&(et=n.RGBA16F),z===n.UNSIGNED_BYTE&&(et=Ft===we?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(E,y){let z;return E?y===null||y===ns||y===ks?z=n.DEPTH24_STENCIL8:y===jn?z=n.DEPTH32F_STENCIL8:y===Er&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ns||y===ks?z=n.DEPTH_COMPONENT24:y===jn?z=n.DEPTH_COMPONENT32F:y===Er&&(z=n.DEPTH_COMPONENT16),z}function F(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Cn&&E.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),U(y),y.isVideoTexture&&h.delete(y)}function L(E){let y=E.target;y.removeEventListener("dispose",L),M(y)}function U(E){let y=i.get(E);if(y.__webglInit===void 0)return;let z=E.source,$=u.get(z);if($){let rt=$[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(E),Object.keys($).length===0&&u.delete(z)}i.remove(E)}function w(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let z=E.source,$=u.get(z);delete $[y.__cacheKey],o.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let rt=0;rt<y.__webglFramebuffer[$].length;rt++)n.deleteFramebuffer(y.__webglFramebuffer[$][rt]);else n.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)n.deleteFramebuffer(y.__webglFramebuffer[$]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=E.textures;for(let $=0,rt=z.length;$<rt;$++){let et=i.get(z[$]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(E)}let R=0;function H(){R=0}function V(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function X(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function q(E,y){let z=i.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,E,y);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function W(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Q(z,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function st(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Q(z,E,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function J(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){ft(z,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let ct={[mi]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},_t={[Cn]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Ca]:n.LINEAR_MIPMAP_NEAREST,[Vn]:n.LINEAR_MIPMAP_LINEAR},at={[wd]:n.NEVER,[Id]:n.ALWAYS,[Td]:n.LESS,[Xf]:n.LEQUAL,[Ed]:n.EQUAL,[Rd]:n.GEQUAL,[Ad]:n.GREATER,[Cd]:n.NOTEQUAL};function Ht(E,y){if(y.type===jn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===Ca||y.magFilter===Qr||y.magFilter===Vn||y.minFilter===Dn||y.minFilter===Ca||y.minFilter===Qr||y.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ct[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ct[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ct[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,_t[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,at[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Cn||y.minFilter!==Qr&&y.minFilter!==Vn||y.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function fe(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let $=y.source,rt=u.get($);rt===void 0&&(rt={},u.set($,rt));let et=X(y);if(et!==E.__cacheKey){rt[et]===void 0&&(rt[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),rt[et].usedTimes++;let Ft=rt[E.__cacheKey];Ft!==void 0&&(rt[E.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(y)),E.__cacheKey=et,E.__webglTexture=rt[et].texture}return z}function Q(E,y,z){let $=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=n.TEXTURE_3D);let rt=fe(E,y),et=y.source;e.bindTexture($,E.__webglTexture,n.TEXTURE0+z);let Ft=i.get(et);if(et.version!==Ft.__version||rt===!0){e.activeTexture(n.TEXTURE0+z);let gt=pe.getPrimaries(pe.workingColorSpace),Tt=y.colorSpace===Di?null:pe.getPrimaries(y.colorSpace),te=y.colorSpace===Di||gt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ht=x(y.image,!1,s.maxTextureSize);ht=Zt(y,ht);let Lt=r.convert(y.format,y.colorSpace),$t=r.convert(y.type),Kt=v(y.internalFormat,Lt,$t,y.colorSpace,y.isVideoTexture);Ht($,y);let Dt,ue=y.mipmaps,ne=y.isVideoTexture!==!0,Se=Ft.__version===void 0||rt===!0,O=et.dataReady,Et=F(y,ht);if(y.isDepthTexture)Kt=_(y.format===Vs,y.type),Se&&(ne?e.texStorage2D(n.TEXTURE_2D,1,Kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Kt,ht.width,ht.height,0,Lt,$t,null));else if(y.isDataTexture)if(ue.length>0){ne&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,Kt,ue[0].width,ue[0].height);for(let T=0,P=ue.length;T<P;T++)Dt=ue[T],ne?O&&e.texSubImage2D(n.TEXTURE_2D,T,0,0,Dt.width,Dt.height,Lt,$t,Dt.data):e.texImage2D(n.TEXTURE_2D,T,Kt,Dt.width,Dt.height,0,Lt,$t,Dt.data);y.generateMipmaps=!1}else ne?(Se&&e.texStorage2D(n.TEXTURE_2D,Et,Kt,ht.width,ht.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,Lt,$t,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,ht.width,ht.height,0,Lt,$t,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Kt,ue[0].width,ue[0].height,ht.depth);for(let T=0,P=ue.length;T<P;T++)if(Dt=ue[T],y.format!==Gn)if(Lt!==null)if(ne){if(O)if(y.layerUpdates.size>0){let N=Mf(Dt.width,Dt.height,y.format,y.type);for(let C of y.layerUpdates){let G=Dt.data.subarray(C*N/Dt.data.BYTES_PER_ELEMENT,(C+1)*N/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,T,0,0,C,Dt.width,Dt.height,1,Lt,G)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,T,0,0,0,Dt.width,Dt.height,ht.depth,Lt,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,T,Kt,Dt.width,Dt.height,ht.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,T,0,0,0,Dt.width,Dt.height,ht.depth,Lt,$t,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,T,Kt,Dt.width,Dt.height,ht.depth,0,Lt,$t,Dt.data)}else{ne&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,Kt,ue[0].width,ue[0].height);for(let T=0,P=ue.length;T<P;T++)Dt=ue[T],y.format!==Gn?Lt!==null?ne?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,T,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,T,Kt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?O&&e.texSubImage2D(n.TEXTURE_2D,T,0,0,Dt.width,Dt.height,Lt,$t,Dt.data):e.texImage2D(n.TEXTURE_2D,T,Kt,Dt.width,Dt.height,0,Lt,$t,Dt.data)}else if(y.isDataArrayTexture)if(ne){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Kt,ht.width,ht.height,ht.depth),O)if(y.layerUpdates.size>0){let T=Mf(ht.width,ht.height,y.format,y.type);for(let P of y.layerUpdates){let N=ht.data.subarray(P*T/ht.data.BYTES_PER_ELEMENT,(P+1)*T/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,P,ht.width,ht.height,1,Lt,$t,N)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Lt,$t,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,ht.width,ht.height,ht.depth,0,Lt,$t,ht.data);else if(y.isData3DTexture)ne?(Se&&e.texStorage3D(n.TEXTURE_3D,Et,Kt,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Lt,$t,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,ht.width,ht.height,ht.depth,0,Lt,$t,ht.data);else if(y.isFramebufferTexture){if(Se)if(ne)e.texStorage2D(n.TEXTURE_2D,Et,Kt,ht.width,ht.height);else{let T=ht.width,P=ht.height;for(let N=0;N<Et;N++)e.texImage2D(n.TEXTURE_2D,N,Kt,T,P,0,Lt,$t,null),T>>=1,P>>=1}}else if(ue.length>0){if(ne&&Se){let T=Ct(ue[0]);e.texStorage2D(n.TEXTURE_2D,Et,Kt,T.width,T.height)}for(let T=0,P=ue.length;T<P;T++)Dt=ue[T],ne?O&&e.texSubImage2D(n.TEXTURE_2D,T,0,0,Lt,$t,Dt):e.texImage2D(n.TEXTURE_2D,T,Kt,Lt,$t,Dt);y.generateMipmaps=!1}else if(ne){if(Se){let T=Ct(ht);e.texStorage2D(n.TEXTURE_2D,Et,Kt,T.width,T.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,$t,ht)}else e.texImage2D(n.TEXTURE_2D,0,Kt,Lt,$t,ht);m(y)&&p($),Ft.__version=et.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ft(E,y,z){if(y.image.length!==6)return;let $=fe(E,y),rt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let et=i.get(rt);if(rt.version!==et.__version||$===!0){e.activeTexture(n.TEXTURE0+z);let Ft=pe.getPrimaries(pe.workingColorSpace),gt=y.colorSpace===Di?null:pe.getPrimaries(y.colorSpace),Tt=y.colorSpace===Di||Ft===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let te=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,Lt=[];for(let P=0;P<6;P++)!te&&!ht?Lt[P]=x(y.image[P],!0,s.maxCubemapSize):Lt[P]=ht?y.image[P].image:y.image[P],Lt[P]=Zt(y,Lt[P]);let $t=Lt[0],Kt=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),ue=v(y.internalFormat,Kt,Dt,y.colorSpace),ne=y.isVideoTexture!==!0,Se=et.__version===void 0||$===!0,O=rt.dataReady,Et=F(y,$t);Ht(n.TEXTURE_CUBE_MAP,y);let T;if(te){ne&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ue,$t.width,$t.height);for(let P=0;P<6;P++){T=Lt[P].mipmaps;for(let N=0;N<T.length;N++){let C=T[N];y.format!==Gn?Kt!==null?ne?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N,0,0,C.width,C.height,Kt,C.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N,ue,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N,0,0,C.width,C.height,Kt,Dt,C.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N,ue,C.width,C.height,0,Kt,Dt,C.data)}}}else{if(T=y.mipmaps,ne&&Se){T.length>0&&Et++;let P=Ct(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ue,P.width,P.height)}for(let P=0;P<6;P++)if(ht){ne?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Lt[P].width,Lt[P].height,Kt,Dt,Lt[P].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,ue,Lt[P].width,Lt[P].height,0,Kt,Dt,Lt[P].data);for(let N=0;N<T.length;N++){let G=T[N].image[P].image;ne?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N+1,0,0,G.width,G.height,Kt,Dt,G.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N+1,ue,G.width,G.height,0,Kt,Dt,G.data)}}else{ne?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Kt,Dt,Lt[P]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,ue,Kt,Dt,Lt[P]);for(let N=0;N<T.length;N++){let C=T[N];ne?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N+1,0,0,Kt,Dt,C.image[P]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+P,N+1,ue,Kt,Dt,C.image[P])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),et.__version=rt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Pt(E,y,z,$,rt,et){let Ft=r.convert(z.format,z.colorSpace),gt=r.convert(z.type),Tt=v(z.internalFormat,Ft,gt,z.colorSpace),te=i.get(y),ht=i.get(z);if(ht.__renderTarget=y,!te.__hasExternalTextures){let Lt=Math.max(1,y.width>>et),$t=Math.max(1,y.height>>et);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Tt,Lt,$t,y.depth,0,Ft,gt,null):e.texImage2D(rt,et,Tt,Lt,$t,0,Ft,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Rt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,rt,ht.__webglTexture,0,lt(y)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,rt,ht.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(E,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,rt=$&&$.isDepthTexture?$.type:null,et=_(y.stencilBuffer,rt),Ft=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=lt(y);Rt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,et,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,et,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,et,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,E)}else{let $=y.textures;for(let rt=0;rt<$.length;rt++){let et=$[rt],Ft=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),Tt=v(et.internalFormat,Ft,gt,et.colorSpace),te=lt(y);z&&Rt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Tt,y.width,y.height):Rt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Tt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let rt=$.__webglTexture,et=lt(y);if(y.depthTexture.format===Us)Rt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(y.depthTexture.format===Vs)Rt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Yt(E){let y=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");zt(y.__webglFramebuffer,E)}else if(z){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=n.createRenderbuffer(),pt(y.__webglDepthbuffer[$],E,!1);else{let rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),pt(y.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(E,y,z){let $=i.get(E);y!==void 0&&Pt($.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Yt(E)}function ce(E){let y=E.texture,z=i.get(E),$=i.get(y);E.addEventListener("dispose",L);let rt=E.textures,et=E.isWebGLCubeRenderTarget===!0,Ft=rt.length>1;if(Ft||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=y.version,o.memory.textures++),et){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)z.__webglFramebuffer[gt][Tt]=n.createFramebuffer()}else z.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)z.__webglFramebuffer[gt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let gt=0,Tt=rt.length;gt<Tt;gt++){let te=i.get(rt[gt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Rt(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let Tt=rt[gt];z.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);let te=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),Lt=v(Tt.internalFormat,te,ht,Tt.colorSpace,E.isXRRenderTarget===!0),$t=lt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Pt(z.__webglFramebuffer[gt][Tt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Tt);else Pt(z.__webglFramebuffer[gt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,Tt=rt.length;gt<Tt;gt++){let te=rt[gt],ht=i.get(te);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),Ht(n.TEXTURE_2D,te),Pt(z.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),m(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),Ht(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Pt(z.__webglFramebuffer[Tt],E,y,n.COLOR_ATTACHMENT0,gt,Tt);else Pt(z.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,gt,0);m(y)&&p(gt),e.unbindTexture()}E.depthBuffer&&Yt(E)}function it(E){let y=E.textures;for(let z=0,$=y.length;z<$;z++){let rt=y[z];if(m(rt)){let et=b(E),Ft=i.get(rt).__webglTexture;e.bindTexture(et,Ft),p(et),e.unbindTexture()}}}let dt=[],I=[];function Ot(E){if(E.samples>0){if(Rt(E)===!1){let y=E.textures,z=E.width,$=E.height,rt=n.COLOR_BUFFER_BIT,et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(E),gt=y.length>1;if(gt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Tt]);let te=i.get(y[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,rt,n.NEAREST),l===!0&&(dt.length=0,I.length=0,dt.push(n.COLOR_ATTACHMENT0+Tt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(dt.push(et),I.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Tt]);let te=i.get(y[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function lt(E){return Math.min(s.maxSamples,E.samples)}function Rt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function bt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Zt(E,y){let z=E.colorSpace,$=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==$s&&z!==Di&&(pe.getTransfer(z)===we?($!==Gn||rt!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Ct(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=Xt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Rt}function Mx(n,t){function e(i,s=Di){let r,o=pe.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Df)return n.BYTE;if(i===Uf)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===ls)return n.HALF_FLOAT;if(i===Ff)return n.ALPHA;if(i===Of)return n.RGB;if(i===Gn)return n.RGBA;if(i===zf)return n.LUMINANCE;if(i===Bf)return n.LUMINANCE_ALPHA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===kf)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Co||i===Ro||i===Io||i===Po)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===Ml||i===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===wl||i===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===wl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===El||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===zl||i===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lo||i===kl||i===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lo)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vf||i===Gl||i===Hl||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Je=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:Sx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=new rc,m=e.getContextAttributes(),p=null,b=null,v=[],_=[],F=new Mt,A=null,L=new on;L.viewport=new Ne;let U=new on;U.viewport=new Ne;let w=[L,U],M=new sc,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=v[Q];return ft===void 0&&(ft=new Mr,v[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=v[Q];return ft===void 0&&(ft=new Mr,v[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=v[Q];return ft===void 0&&(ft=new Mr,v[Q]=ft),ft.getHandSpace()};function V(Q){let ft=_.indexOf(Q.inputSource);if(ft===-1)return;let Pt=v[ft];Pt!==void 0&&(Pt.update(Q.inputSource,Q.frame,c||o),Pt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<v.length;Q++){let ft=_[Q];ft!==null&&(_[Q]=null,v[Q].disconnect(ft))}R=null,H=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,fe.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new xi(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ft=null,Pt=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?Vs:Us,Pt=m.stencil?ks:ns);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new xi(u.textureWidth,u.textureHeight,{format:Gn,type:gi,depthTexture:new Yo(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Q){for(let ft=0;ft<Q.removed.length;ft++){let Pt=Q.removed[ft],pt=_.indexOf(Pt);pt>=0&&(_[pt]=null,v[pt].disconnect(Pt))}for(let ft=0;ft<Q.added.length;ft++){let Pt=Q.added[ft],pt=_.indexOf(Pt);if(pt===-1){for(let Yt=0;Yt<v.length;Yt++)if(Yt>=_.length){_.push(Pt),pt=Yt;break}else if(_[Yt]===null){_[Yt]=Pt,pt=Yt;break}if(pt===-1)break}let zt=v[pt];zt&&zt.connect(Pt)}}let W=new D,st=new D;function J(Q,ft,Pt){W.setFromMatrixPosition(ft.matrixWorld),st.setFromMatrixPosition(Pt.matrixWorld);let pt=W.distanceTo(st),zt=ft.projectionMatrix.elements,Yt=Pt.projectionMatrix.elements,Xt=zt[14]/(zt[10]-1),ce=zt[14]/(zt[10]+1),it=(zt[9]+1)/zt[5],dt=(zt[9]-1)/zt[5],I=(zt[8]-1)/zt[0],Ot=(Yt[8]+1)/Yt[0],lt=Xt*I,Rt=Xt*Ot,bt=pt/(-I+Ot),Zt=bt*-I;if(ft.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ(bt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),zt[10]===-1)Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Ct=Xt+bt,E=ce+bt,y=lt-Zt,z=Rt+(pt-Zt),$=it*ce/E*Ct,rt=dt*ce/E*Ct;Q.projectionMatrix.makePerspective(y,z,$,rt,Ct,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ft=Q.near,Pt=Q.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(Pt=x.depthFar)),M.near=U.near=L.near=ft,M.far=U.far=L.far=Pt,(R!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,H=M.far),L.layers.mask=Q.layers.mask|2,U.layers.mask=Q.layers.mask|4,M.layers.mask=L.layers.mask|U.layers.mask;let pt=Q.parent,zt=M.cameras;ct(M,pt);for(let Yt=0;Yt<zt.length;Yt++)ct(zt[Yt],pt);zt.length===2?J(M,L,U):M.projectionMatrix.copy(L.projectionMatrix),_t(Q,M,pt)};function _t(Q,ft,Pt){Pt===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(Pt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Yl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let at=null;function Ht(Q,ft){if(h=ft.getViewerPose(c||o),g=ft,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let pt=!1;Pt.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let Yt=0;Yt<Pt.length;Yt++){let Xt=Pt[Yt],ce=null;if(d!==null)ce=d.getViewport(Xt);else{let dt=f.getViewSubImage(u,Xt);ce=dt.viewport,Yt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(b))}let it=w[Yt];it===void 0&&(it=new on,it.layers.enable(Yt),it.viewport=new Ne,w[Yt]=it),it.matrix.fromArray(Xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ce.x,ce.y,ce.width,ce.height),Yt===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(it)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Yt=f.getDepthInformation(Pt[0]);Yt&&Yt.isValid&&Yt.texture&&x.init(t,Yt,s.renderState)}}for(let Pt=0;Pt<v.length;Pt++){let pt=_[Pt],zt=v[Pt];pt!==null&&zt!==void 0&&zt.update(pt,ft,c||o)}at&&at(Q,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let fe=new Jf;fe.setAnimationLoop(Ht),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}},qi=new tn,Tx=new ie;function Ex(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,qi.copy(_),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(qi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ax(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let _=v.program;i.uniformBlockBinding(b,_)}function c(b,v){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let F=v.program;i.updateUBOMapping(b,F);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let v=f();b.__bindingPointIndex=v;let _=n.createBuffer(),F=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,F,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=s[b.id],_=b.uniforms,F=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,L=_.length;A<L;A++){let U=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,M=U.length;w<M;w++){let R=U[w];if(d(R,A,w,F)===!0){let H=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],X=0;for(let q=0;q<V.length;q++){let W=V[q],st=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,H+X,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,X),X+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,_,F){let A=b.value,L=v+"_"+_;if(F[L]===void 0)return typeof A=="number"||typeof A=="boolean"?F[L]=A:F[L]=A.clone(),!0;{let U=F[L];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return F[L]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(b){let v=b.uniforms,_=0,F=16;for(let L=0,U=v.length;L<U;L++){let w=Array.isArray(v[L])?v[L]:[v[L]];for(let M=0,R=w.length;M<R;M++){let H=w[M],V=Array.isArray(H.value)?H.value:[H.value];for(let X=0,q=V.length;X<q;X++){let W=V[X],st=x(W),J=_%F,ct=J%st.boundary,_t=J+ct;_+=ct,_t!==0&&F-_t<st.storage&&(_+=F-_t),H.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=st.storage}}}let A=_%F;return A>0&&(_+=F-A),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zo=class{constructor(t={}){let{canvas:e=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,F=!1,A=0,L=0,U=null,w=-1,M=null,R=new Ne,H=new Ne,V=null,X=new It(0),q=0,W=e.width,st=e.height,J=1,ct=null,_t=null,at=new Ne(0,0,W,st),Ht=new Ne(0,0,W,st),fe=!1,Q=new Rr,ft=!1,Pt=!1,pt=new ie,zt=new ie,Yt=new D,Xt=new Ne,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function dt(){return U===null?J:1}let I=i;function Ot(S,B){return e.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",P,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",C,!1),I===null){let B="webgl2";if(I=Ot(B,S),I===null)throw Ot(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let lt,Rt,bt,Zt,Ct,E,y,z,$,rt,et,Ft,gt,Tt,te,ht,Lt,$t,Kt,Dt,ue,ne,Se,O;function Et(){lt=new H0(I),lt.init(),ne=new Mx(I,lt),Rt=new O0(I,lt,t,ne),bt=new _x(I,lt),Rt.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Zt=new Y0(I),Ct=new rx,E=new yx(I,lt,bt,Ct,Rt,ne,Zt),y=new B0(_),z=new G0(_),$=new Qd(I),Se=new N0(I,$),rt=new W0(I,$,Zt,Se),et=new $0(I,rt,$,Zt),Kt=new Z0(I,Rt,E),ht=new z0(Ct),Ft=new sx(_,y,z,lt,Rt,Se,ht),gt=new Ex(_,Ct),Tt=new ax,te=new dx(lt),$t=new U0(_,y,z,bt,et,d,l),Lt=new gx(_,et,Rt),O=new Ax(I,Zt,Rt,bt),Dt=new F0(I,lt,Zt),ue=new X0(I,lt,Zt),Zt.programs=Ft.programs,_.capabilities=Rt,_.extensions=lt,_.properties=Ct,_.renderLists=Tt,_.shadowMap=Lt,_.state=bt,_.info=Zt}Et();let T=new oc(_,I);this.xr=T,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(W,st,!1))},this.getSize=function(S){return S.set(W,st)},this.setSize=function(S,B,Y=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,st=B,e.width=Math.floor(S*J),e.height=Math.floor(B*J),Y===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(W*J,st*J).floor()},this.setDrawingBufferSize=function(S,B,Y){W=S,st=B,J=Y,e.width=Math.floor(S*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(at)},this.setViewport=function(S,B,Y,Z){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,B,Y,Z),bt.viewport(R.copy(at).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,B,Y,Z){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,B,Y,Z),bt.scissor(H.copy(Ht).multiplyScalar(J).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){bt.setScissorTest(fe=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(S=!0,B=!0,Y=!0){let Z=0;if(S){let k=!1;if(U!==null){let vt=U.texture.format;k=vt===Nc||vt===Uc||vt===Dc}if(k){let vt=U.texture.type,At=vt===gi||vt===ns||vt===Er||vt===ks||vt===Ic||vt===Pc,kt=$t.getClearColor(),Vt=$t.getClearAlpha(),Qt=kt.r,re=kt.g,Gt=kt.b;At?(g[0]=Qt,g[1]=re,g[2]=Gt,g[3]=Vt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Qt,x[1]=re,x[2]=Gt,x[3]=Vt,I.clearBufferiv(I.COLOR,0,x))}else Z|=I.COLOR_BUFFER_BIT}B&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",P,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",C,!1),Tt.dispose(),te.dispose(),Ct.dispose(),y.dispose(),z.dispose(),et.dispose(),Se.dispose(),O.dispose(),Ft.dispose(),T.dispose(),T.removeEventListener("sessionstart",ut),T.removeEventListener("sessionend",mt),tt.stop()};function P(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let S=Zt.autoReset,B=Lt.enabled,Y=Lt.autoUpdate,Z=Lt.needsUpdate,k=Lt.type;Et(),Zt.autoReset=S,Lt.enabled=B,Lt.autoUpdate=Y,Lt.needsUpdate=Z,Lt.type=k}function C(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function G(S){let B=S.target;B.removeEventListener("dispose",G),K(B)}function K(S){j(S),Ct.remove(S)}function j(S){let B=Ct.get(S).programs;B!==void 0&&(B.forEach(function(Y){Ft.releaseProgram(Y)}),S.isShaderMaterial&&Ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Y,Z,k,vt){B===null&&(B=ce);let At=k.isMesh&&k.matrixWorld.determinant()<0,kt=Vu(S,B,Y,Z,k);bt.setMaterial(Z,At);let Vt=Y.index,Qt=1;if(Z.wireframe===!0){if(Vt=rt.getWireframeAttribute(Y),Vt===void 0)return;Qt=2}let re=Y.drawRange,Gt=Y.attributes.position,ge=re.start*Qt,Ae=(re.start+re.count)*Qt;vt!==null&&(ge=Math.max(ge,vt.start*Qt),Ae=Math.min(Ae,(vt.start+vt.count)*Qt)),Vt!==null?(ge=Math.max(ge,0),Ae=Math.min(Ae,Vt.count)):Gt!=null&&(ge=Math.max(ge,0),Ae=Math.min(Ae,Gt.count));let Ce=Ae-ge;if(Ce<0||Ce===1/0)return;Se.setup(k,Z,kt,Y,Vt);let mn,_e=Dt;if(Vt!==null&&(mn=$.get(Vt),_e=ue,_e.setIndex(mn)),k.isMesh)Z.wireframe===!0?(bt.setLineWidth(Z.wireframeLinewidth*dt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(k.isLine){let Wt=Z.linewidth;Wt===void 0&&(Wt=1),bt.setLineWidth(Wt*dt()),k.isLineSegments?_e.setMode(I.LINES):k.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else k.isPoints?_e.setMode(I.POINTS):k.isSprite&&_e.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)_e.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))_e.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Wt=k._multiDrawStarts,si=k._multiDrawCounts,ve=k._multiDrawCount,On=Vt?$.get(Vt).bytesPerElement:1,ms=Ct.get(Z).currentProgram.getUniforms();for(let Tn=0;Tn<ve;Tn++)ms.setValue(I,"_gl_DrawID",Tn),_e.render(Wt[Tn]/On,si[Tn])}else if(k.isInstancedMesh)_e.renderInstances(ge,Ce,k.count);else if(Y.isInstancedBufferGeometry){let Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,si=Math.min(Y.instanceCount,Wt);_e.renderInstances(ge,Ce,si)}else _e.render(ge,Ce)};function nt(S,B,Y){S.transparent===!0&&S.side===je&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,wn(S,B,Y),S.side=Fi,S.needsUpdate=!0,wn(S,B,Y),S.side=je):wn(S,B,Y)}this.compile=function(S,B,Y=null){Y===null&&(Y=S),p=te.get(Y),p.init(B),v.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==Y&&S.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Z=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let kt=vt[At];nt(kt,Y,k),Z.add(kt)}else nt(vt,Y,k),Z.add(vt)}),v.pop(),p=null,Z},this.compileAsync=function(S,B,Y=null){let Z=this.compile(S,B,Y);return new Promise(k=>{function vt(){if(Z.forEach(function(At){Ct.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){k(S);return}setTimeout(vt,10)}lt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ot=null;function yt(S){ot&&ot(S)}function ut(){tt.stop()}function mt(){tt.start()}let tt=new Jf;tt.setAnimationLoop(yt),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(S){ot=S,T.setAnimationLoop(S),S===null?tt.stop():tt.start()},T.addEventListener("sessionstart",ut),T.addEventListener("sessionend",mt),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(B),B=T.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,U),p=te.get(S,v.length),p.init(B),v.push(p),zt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Q.setFromProjectionMatrix(zt),Pt=this.localClippingEnabled,ft=ht.init(this.clippingPlanes,Pt),m=Tt.get(S,b.length),m.init(),b.push(m),T.enabled===!0&&T.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&jt(vt,B,-1/0,_.sortObjects)}jt(S,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,_t),it=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,it&&$t.addToRenderList(m,S),this.info.render.frame++,ft===!0&&ht.beginShadows();let Y=p.state.shadowsArray;Lt.render(Y,S,B),ft===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let vt=B.cameras;if(k.length>0)for(let At=0,kt=vt.length;At<kt;At++){let Vt=vt[At];Nt(Z,k,S,Vt)}it&&$t.render(S);for(let At=0,kt=vt.length;At<kt;At++){let Vt=vt[At];Ut(m,S,Vt,Vt.viewport)}}else k.length>0&&Nt(Z,k,S,B),it&&$t.render(S),Ut(m,S,B);U!==null&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(_,S,B),Se.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ft===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function jt(S,B,Y,Z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){Z&&Xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(zt);let At=et.update(S),kt=S.material;kt.visible&&m.push(S,At,kt,Y,Xt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){let At=et.update(S),kt=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xt.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Xt.copy(At.boundingSphere.center)),Xt.applyMatrix4(S.matrixWorld).applyMatrix4(zt)),Array.isArray(kt)){let Vt=At.groups;for(let Qt=0,re=Vt.length;Qt<re;Qt++){let Gt=Vt[Qt],ge=kt[Gt.materialIndex];ge&&ge.visible&&m.push(S,At,ge,Y,Xt.z,Gt)}}else kt.visible&&m.push(S,At,kt,Y,Xt.z,null)}}let vt=S.children;for(let At=0,kt=vt.length;At<kt;At++)jt(vt[At],B,Y,Z)}function Ut(S,B,Y,Z){let k=S.opaque,vt=S.transmissive,At=S.transparent;p.setupLightsView(Y),ft===!0&&ht.setGlobalState(_.clippingPlanes,Y),Z&&bt.viewport(R.copy(Z)),k.length>0&&Ve(k,B,Y),vt.length>0&&Ve(vt,B,Y),At.length>0&&Ve(At,B,Y),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Nt(S,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new xi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ls:gi,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let vt=p.state.transmissionRenderTarget[Z.id],At=Z.viewport||R;vt.setSize(At.z,At.w);let kt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(X),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),it&&$t.render(Y);let Vt=_.toneMapping;_.toneMapping=Ni;let Qt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ft===!0&&ht.setGlobalState(_.clippingPlanes,Z),Ve(S,Y,Z),E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Gt=0,ge=B.length;Gt<ge;Gt++){let Ae=B[Gt],Ce=Ae.object,mn=Ae.geometry,_e=Ae.material,Wt=Ae.group;if(_e.side===je&&Ce.layers.test(Z.layers)){let si=_e.side;_e.side=an,_e.needsUpdate=!0,Me(Ce,Y,Z,mn,_e,Wt),_e.side=si,_e.needsUpdate=!0,re=!0}}re===!0&&(E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt))}_.setRenderTarget(kt),_.setClearColor(X,q),Qt!==void 0&&(Z.viewport=Qt),_.toneMapping=Vt}function Ve(S,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let k=0,vt=S.length;k<vt;k++){let At=S[k],kt=At.object,Vt=At.geometry,Qt=Z===null?At.material:Z,re=At.group;kt.layers.test(Y.layers)&&Me(kt,B,Y,Vt,Qt,re)}}function Me(S,B,Y,Z,k,vt){S.onBeforeRender(_,B,Y,Z,k,vt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,B,Y,Z,S,vt),k.transparent===!0&&k.side===je&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,_.renderBufferDirect(Y,B,Z,k,S,vt),k.side=Fi,k.needsUpdate=!0,_.renderBufferDirect(Y,B,Z,k,S,vt),k.side=je):_.renderBufferDirect(Y,B,Z,k,S,vt),S.onAfterRender(_,B,Y,Z,k,vt)}function wn(S,B,Y){B.isScene!==!0&&(B=ce);let Z=Ct.get(S),k=p.state.lights,vt=p.state.shadowsArray,At=k.state.version,kt=Ft.getParameters(S,k.state,vt,B,Y),Vt=Ft.getProgramCacheKey(kt),Qt=Z.programs;Z.environment=S.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(S.isMeshStandardMaterial?z:y).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Qt===void 0&&(S.addEventListener("dispose",G),Qt=new Map,Z.programs=Qt);let re=Qt.get(Vt);if(re!==void 0){if(Z.currentProgram===re&&Z.lightsStateVersion===At)return yh(S,kt),re}else kt.uniforms=Ft.getUniforms(S),S.onBeforeCompile(kt,_),re=Ft.acquireProgram(kt,Vt),Qt.set(Vt,re),Z.uniforms=kt.uniforms;let Gt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=ht.uniform),yh(S,kt),Z.needsLights=Hu(S),Z.lightsStateVersion=At,Z.needsLights&&(Gt.ambientLightColor.value=k.state.ambient,Gt.lightProbe.value=k.state.probe,Gt.directionalLights.value=k.state.directional,Gt.directionalLightShadows.value=k.state.directionalShadow,Gt.spotLights.value=k.state.spot,Gt.spotLightShadows.value=k.state.spotShadow,Gt.rectAreaLights.value=k.state.rectArea,Gt.ltc_1.value=k.state.rectAreaLTC1,Gt.ltc_2.value=k.state.rectAreaLTC2,Gt.pointLights.value=k.state.point,Gt.pointLightShadows.value=k.state.pointShadow,Gt.hemisphereLights.value=k.state.hemi,Gt.directionalShadowMap.value=k.state.directionalShadowMap,Gt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Gt.spotShadowMap.value=k.state.spotShadowMap,Gt.spotLightMatrix.value=k.state.spotLightMatrix,Gt.spotLightMap.value=k.state.spotLightMap,Gt.pointShadowMap.value=k.state.pointShadowMap,Gt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=re,Z.uniformsList=null,re}function cr(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Fs.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function yh(S,B){let Y=Ct.get(S);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Vu(S,B,Y,Z,k){B.isScene!==!0&&(B=ce),E.resetTextureUnits();let vt=B.fog,At=Z.isMeshStandardMaterial?B.environment:null,kt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:$s,Vt=(Z.isMeshStandardMaterial?z:y).get(Z.envMap||At),Qt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!Y.morphAttributes.position,ge=!!Y.morphAttributes.normal,Ae=!!Y.morphAttributes.color,Ce=Ni;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ce=_.toneMapping);let mn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_e=mn!==void 0?mn.length:0,Wt=Ct.get(Z),si=p.state.lights;if(ft===!0&&(Pt===!0||S!==M)){let Pn=S===M&&Z.id===w;ht.setState(Z,S,Pn)}let ve=!1;Z.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==si.state.version||Wt.outputColorSpace!==kt||k.isBatchedMesh&&Wt.batching===!1||!k.isBatchedMesh&&Wt.batching===!0||k.isBatchedMesh&&Wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Wt.instancing===!1||!k.isInstancedMesh&&Wt.instancing===!0||k.isSkinnedMesh&&Wt.skinning===!1||!k.isSkinnedMesh&&Wt.skinning===!0||k.isInstancedMesh&&Wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Wt.instancingMorph===!1&&k.morphTexture!==null||Wt.envMap!==Vt||Z.fog===!0&&Wt.fog!==vt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==Qt||Wt.vertexTangents!==re||Wt.morphTargets!==Gt||Wt.morphNormals!==ge||Wt.morphColors!==Ae||Wt.toneMapping!==Ce||Wt.morphTargetsCount!==_e)&&(ve=!0):(ve=!0,Wt.__version=Z.version);let On=Wt.currentProgram;ve===!0&&(On=wn(Z,B,k));let ms=!1,Tn=!1,hr=!1,Re=On.getUniforms(),qn=Wt.uniforms;if(bt.useProgram(On.program)&&(ms=!0,Tn=!0,hr=!0),Z.id!==w&&(w=Z.id,Tn=!0),ms||M!==S){bt.buffers.depth.getReversed()?(pt.copy(S.projectionMatrix),Ud(pt),Nd(pt),Re.setValue(I,"projectionMatrix",pt)):Re.setValue(I,"projectionMatrix",S.projectionMatrix),Re.setValue(I,"viewMatrix",S.matrixWorldInverse);let Ti=Re.map.cameraPosition;Ti!==void 0&&Ti.setValue(I,Yt.setFromMatrixPosition(S.matrixWorld)),Rt.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Re.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Tn=!0,hr=!0)}if(k.isSkinnedMesh){Re.setOptional(I,k,"bindMatrix"),Re.setOptional(I,k,"bindMatrixInverse");let Pn=k.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Re.setValue(I,"boneTexture",Pn.boneTexture,E))}k.isBatchedMesh&&(Re.setOptional(I,k,"batchingTexture"),Re.setValue(I,"batchingTexture",k._matricesTexture,E),Re.setOptional(I,k,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",k._indirectTexture,E),Re.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",k._colorsTexture,E));let fr=Y.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&Kt.update(k,Y,On),(Tn||Wt.receiveShadow!==k.receiveShadow)&&(Wt.receiveShadow=k.receiveShadow,Re.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(qn.envMap.value=Vt,qn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(qn.envMapIntensity.value=B.environmentIntensity),Tn&&(Re.setValue(I,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&Gu(qn,hr),vt&&Z.fog===!0&&gt.refreshFogUniforms(qn,vt),gt.refreshMaterialUniforms(qn,Z,J,st,p.state.transmissionRenderTarget[S.id]),Fs.upload(I,cr(Wt),qn,E)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fs.upload(I,cr(Wt),qn,E),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Re.setValue(I,"center",k.center),Re.setValue(I,"modelViewMatrix",k.modelViewMatrix),Re.setValue(I,"normalMatrix",k.normalMatrix),Re.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Pn=Z.uniformsGroups;for(let Ti=0,Ei=Pn.length;Ti<Ei;Ti++){let Mh=Pn[Ti];O.update(Mh,On),O.bind(Mh,On)}}return On}function Gu(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Hu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,B,Y){Ct.get(S.texture).__webglTexture=B,Ct.get(S.depthTexture).__webglTexture=Y;let Z=Ct.get(S);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){let Y=Ct.get(S);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,Y=0){U=S,A=B,L=Y;let Z=!0,k=null,vt=!1,At=!1;if(S){let Vt=Ct.get(S);if(Vt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Vt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Vt.__hasExternalTextures)E.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Gt=S.depthTexture;if(Vt.__boundDepthTexture!==Gt){if(Gt!==null&&Ct.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let Qt=S.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);let re=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(re[B])?k=re[B][Y]:k=re[B],vt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?k=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(re)?k=re[Y]:k=re,R.copy(S.viewport),H.copy(S.scissor),V=S.scissorTest}else R.copy(at).multiplyScalar(J).floor(),H.copy(Ht).multiplyScalar(J).floor(),V=fe;if(bt.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&bt.drawBuffers(S,k),bt.viewport(R),bt.scissor(H),bt.setScissorTest(V),vt){let Vt=Ct.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Vt.__webglTexture,Y)}else if(At){let Vt=Ct.get(S.texture),Qt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,Y||0,Qt)}w=-1},this.readRenderTargetPixels=function(S,B,Y,Z,k,vt,At){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(kt=kt[At]),kt){bt.bindFramebuffer(I.FRAMEBUFFER,kt);try{let Vt=S.texture,Qt=Vt.format,re=Vt.type;if(!Rt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Z&&Y>=0&&Y<=S.height-k&&I.readPixels(B,Y,Z,k,ne.convert(Qt),ne.convert(re),vt)}finally{let Vt=U!==null?Ct.get(U).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(S,B,Y,Z,k,vt,At){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(kt=kt[At]),kt){let Vt=S.texture,Qt=Vt.format,re=Vt.type;if(!Rt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-Z&&Y>=0&&Y<=S.height-k){bt.bindFramebuffer(I.FRAMEBUFFER,kt);let Gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.bufferData(I.PIXEL_PACK_BUFFER,vt.byteLength,I.STREAM_READ),I.readPixels(B,Y,Z,k,ne.convert(Qt),ne.convert(re),0);let ge=U!==null?Ct.get(U).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,ge);let Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Dd(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,vt),I.deleteBuffer(Gt),I.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,Y=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);let Z=Math.pow(2,-Y),k=Math.floor(S.image.width*Z),vt=Math.floor(S.image.height*Z),At=B!==null?B.x:0,kt=B!==null?B.y:0;E.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,At,kt,k,vt),bt.unbindTexture()},this.copyTextureToTexture=function(S,B,Y=null,Z=null,k=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,S=arguments[1],B=arguments[2],k=arguments[3]||0,Y=null);let vt,At,kt,Vt,Qt,re,Gt,ge,Ae,Ce=S.isCompressedTexture?S.mipmaps[k]:S.image;Y!==null?(vt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,kt=Y.isBox3?Y.max.z-Y.min.z:1,Vt=Y.min.x,Qt=Y.min.y,re=Y.isBox3?Y.min.z:0):(vt=Ce.width,At=Ce.height,kt=Ce.depth||1,Vt=0,Qt=0,re=0),Z!==null?(Gt=Z.x,ge=Z.y,Ae=Z.z):(Gt=0,ge=0,Ae=0);let mn=ne.convert(B.format),_e=ne.convert(B.type),Wt;B.isData3DTexture?(E.setTexture3D(B,0),Wt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(E.setTexture2DArray(B,0),Wt=I.TEXTURE_2D_ARRAY):(E.setTexture2D(B,0),Wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let si=I.getParameter(I.UNPACK_ROW_LENGTH),ve=I.getParameter(I.UNPACK_IMAGE_HEIGHT),On=I.getParameter(I.UNPACK_SKIP_PIXELS),ms=I.getParameter(I.UNPACK_SKIP_ROWS),Tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,re);let hr=S.isDataArrayTexture||S.isData3DTexture,Re=B.isDataArrayTexture||B.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let qn=Ct.get(S),fr=Ct.get(B),Pn=Ct.get(qn.__renderTarget),Ti=Ct.get(fr.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Pn.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Ei=0;Ei<kt;Ei++)hr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,k,re+Ei),S.isDepthTexture?(Re&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(B).__webglTexture,k,Ae+Ei),I.blitFramebuffer(Vt,Qt,vt,At,Gt,ge,vt,At,I.DEPTH_BUFFER_BIT,I.NEAREST)):Re?I.copyTexSubImage3D(Wt,k,Gt,ge,Ae+Ei,Vt,Qt,vt,At):I.copyTexSubImage2D(Wt,k,Gt,ge,Ae+Ei,Vt,Qt,vt,At);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Re?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Wt,k,Gt,ge,Ae,vt,At,kt,mn,_e,Ce.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Wt,k,Gt,ge,Ae,vt,At,kt,mn,Ce.data):I.texSubImage3D(Wt,k,Gt,ge,Ae,vt,At,kt,mn,_e,Ce):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Gt,ge,vt,At,mn,_e,Ce.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Gt,ge,Ce.width,Ce.height,mn,Ce.data):I.texSubImage2D(I.TEXTURE_2D,k,Gt,ge,vt,At,mn,_e,Ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,si),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve),I.pixelStorei(I.UNPACK_SKIP_PIXELS,On),I.pixelStorei(I.UNPACK_SKIP_ROWS,ms),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tn),k===0&&B.generateMipmaps&&I.generateMipmap(Wt),bt.unbindTexture()},this.copyTextureToTexture3D=function(S,B,Y=null,Z=null,k=0){return S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,S=arguments[2],B=arguments[3],k=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,Y,Z,k)},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),bt.unbindTexture()},this.resetState=function(){A=0,L=0,U=null,bt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var $o=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ir=class extends xn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Cn,h=Cn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ie,bf=new ie,Mo=[],Sf=new _i,Cx=new ie,xr=new me,_r=new zi,_n=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),Sf.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),_r.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),bf.multiplyMatrices(i,Is),xr.matrixWorld=bf,xr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=r,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,Lc,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ac=class extends vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wf=new ie,lc=new zo,bo=new zi,So=new D,Hs=class extends ln{constructor(t=new be,e=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;wf.copy(s).invert(),lc.copy(t.ray).applyMatrix4(wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);So.fromBufferAttribute(f,m),Tf(So,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)So.fromBufferAttribute(f,g),Tf(So,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(n,t,e,i,s,r,o){let a=lc.distanceSqToPoint(n);if(a<e){let l=new D;lc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ss=class extends xn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends Un{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cc=class extends Pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var wo=new D,sl=new zc,rl=new zc,ol=new zc,Lr=class extends Un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),sl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),rl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),ol.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),rl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ol.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(sl.calc(l),rl.calc(l),ol.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ef(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Rx(n,t){let e=1-n;return e*e*t}function Ix(n,t){return 2*(1-n)*n*t}function Px(n,t){return n*n*t}function br(n,t,e,i){return Rx(n,t)+Ix(n,e)+Px(n,i)}function Lx(n,t){let e=1-n;return e*e*e*t}function Dx(n,t){let e=1-n;return 3*e*e*n*t}function Ux(n,t){return 3*(1-n)*n*n*t}function Nx(n,t){return n*n*n*t}function Sr(n,t,e,i,s){return Lx(n,t)+Dx(n,e)+Ux(n,i)+Nx(n,s)}var Jo=class extends Un{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hc=class extends Un{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends Un{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends Un{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Un{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends Un{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Ef(a,l.x,c.x,h.x,f.x),Ef(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:Lr,CubicBezierCurve:Jo,CubicBezierCurve3:hc,EllipseCurve:Pr,LineCurve:qo,LineCurve3:fc,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:uc,SplineCurve:jo}),pc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},Ws=class extends pc{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qo(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Jo(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Pr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qo=class n extends be{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new D,u=new Mt,d=new D,g=new D,x=new D,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=e;b++){let v=i+b*h*s,_=Math.sin(v),F=Math.cos(v);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*F,o.push(f.x,f.y,f.z),u.x=b/e,u.y=A/(t.length-1),a.push(u.x,u.y);let L=l[3*A+0]*_,U=l[3*A+1],w=l[3*A+0]*F;c.push(L,U,w)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let _=v+b*t.length,F=_,A=_+t.length,L=_+t.length+1,U=_+1;r.push(F,A,U),r.push(L,U,A)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ta=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cn=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function b(){let _=new D,F=new D,A=0,L=(e-t)/i;for(let U=0;U<=r;U++){let w=[],M=U/r,R=M*(e-t)+t;for(let H=0;H<=s;H++){let V=H/s,X=V*l+a,q=Math.sin(X),W=Math.cos(X);F.x=R*q,F.y=-M*i+m,F.z=R*W,f.push(F.x,F.y,F.z),_.set(q,L,W).normalize(),u.push(_.x,_.y,_.z),d.push(V,1-M),w.push(g++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let M=x[w][U],R=x[w+1][U],H=x[w+1][U+1],V=x[w][U+1];(t>0||w!==0)&&(h.push(M,R,V),A+=3),(e>0||w!==r-1)&&(h.push(R,H,V),A+=3)}c.addGroup(p,A,0),p+=A}function v(_){let F=g,A=new Mt,L=new D,U=0,w=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*M,0),u.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let H=0;H<=s;H++){let X=H/s*l+a,q=Math.cos(X),W=Math.sin(X);L.x=w*W,L.y=m*M,L.z=w*q,f.push(L.x,L.y,L.z),u.push(0,M,0),A.x=q*.5+.5,A.y=W*.5*M+.5,d.push(A.x,A.y),g++}for(let H=0;H<s;H++){let V=F+H,X=R+H;_===!0?h.push(X,X+1,V):h.push(X+1,X,V),U+=3}c.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},un=class n extends cn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new D,_=new D,F=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],v),d(e[A+1],_),d(e[A+2],F),l(v,_,F,b)}function l(b,v,_,F){let A=F+1,L=[];for(let U=0;U<=A;U++){L[U]=[];let w=b.clone().lerp(_,U/A),M=v.clone().lerp(_,U/A),R=A-U;for(let H=0;H<=R;H++)H===0&&U===A?L[U][H]=w:L[U][H]=w.clone().lerp(M,H/R)}for(let U=0;U<A;U++)for(let w=0;w<2*(A-U)-1;w++){let M=Math.floor(w/2);w%2===0?(u(L[U][M+1]),u(L[U+1][M]),u(L[U][M])):(u(L[U][M+1]),u(L[U+1][M+1]),u(L[U+1][M]))}}function c(b){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let b=new D;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=m(b)/2/Math.PI+.5,F=p(b)/Math.PI+.5;o.push(_,1-F)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],F=o[b+4],A=Math.max(v,_,F),L=Math.min(v,_,F);A>.9&&L<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),F<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let b=new D,v=new D,_=new D,F=new D,A=new Mt,L=new Mt,U=new Mt;for(let w=0,M=0;w<r.length;w+=9,M+=6){b.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),A.set(o[M+0],o[M+1]),L.set(o[M+2],o[M+3]),U.set(o[M+4],o[M+5]),F.copy(b).add(v).add(_).divideScalar(3);let R=m(F);x(A,M+0,b,R),x(L,M+2,v,R),x(U,M+4,_,R)}}function x(b,v,_,F){F<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=F/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Dr=class extends Ws{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}},Fx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=tu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(i&&(r=Vx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)f=n[g],u=n[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ur(r,o,e,a,l,d,0),o}};function tu(n,t,e,i,s){let r,o;if(s===jx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Af(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Af(r,n[r],n[r+1],o);return o&&ua(o,o.next)&&(Fr(o),o=o.next),o}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ua(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Yx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?zx(n,i,s,r):Ox(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Fr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Bx(rs(n),t,e),Ur(n,t,e,i,s,r,2)):o===2&&kx(n,t,e,i,s,r):Ur(rs(n),t,e,i,s,r,1);break}}}function Ox(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ls(s,a,r,l,o,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=mc(d,g,t,e,i),b=mc(x,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ls(a,h,l,f,c,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ls(a,h,l,f,c,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ls(a,h,l,f,c,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ls(a,h,l,f,c,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ua(s,r)&&eu(s,i,i.next,r)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Fr(i),Fr(i.next),i=n=r),i=i.next}while(i!==n);return rs(i)}function kx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jx(o,a)){let l=nu(o,a);o=rs(o,o.next),l=rs(l,l.next),Ur(o,t,e,i,s,r,0),Ur(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Vx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=tu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push($x(c));for(s.sort(Gx),r=0;r<s.length;r++)e=Hx(s[r],e);return e}function Gx(n,t){return n.x-t.x}function Hx(n,t){let e=Wx(n,t);if(!e)return t;let i=nu(e,n);return rs(i,i.next),rs(e,e.next)}function Wx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ls(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Nr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Xx(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Xx(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function Yx(n,t,e,i){let s=n;do s.z===0&&(s.z=mc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zx(s)}function Zx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function mc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $x(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ls(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Jx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!qx(n,t)&&(Nr(n,t)&&Nr(t,n)&&Kx(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||ua(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ua(n,t){return n.x===t.x&&n.y===t.y}function eu(n,t,e,i){let s=Eo(Ue(n,t,e)),r=Eo(Ue(n,t,i)),o=Eo(Ue(e,i,n)),a=Eo(Ue(e,i,t));return!!(s!==r&&o!==a||s===0&&To(n,e,t)||r===0&&To(n,i,t)||o===0&&To(e,n,i)||a===0&&To(e,t,i))}function To(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Eo(n){return n>0?1:n<0?-1:0}function qx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&eu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nr(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function Kx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function nu(n,t){let e=new gc(n.i,n.x,n.y),i=new gc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Af(n,t,e,i){let s=new gc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Cf(t),Rf(i,t);let o=t.length;e.forEach(Cf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rf(i,e[l]);let a=Fx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var na=class n extends be{constructor(t=new Dr([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qx,v,_=!1,F,A,L,U;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,F=p.computeFrenetFrames(h,!1),A=new D,L=new D,U=new D),u||(m=0,d=0,g=0,x=0);let w=a.extractPoints(c),M=w.shape,R=w.holes;if(!wr.isClockWise(M)){M=M.reverse();for(let it=0,dt=R.length;it<dt;it++){let I=R[it];wr.isClockWise(I)&&(R[it]=I.reverse())}}let V=wr.triangulateShape(M,R),X=M;for(let it=0,dt=R.length;it<dt;it++){let I=R[it];M=M.concat(I)}function q(it,dt,I){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(dt,I)}let W=M.length,st=V.length;function J(it,dt,I){let Ot,lt,Rt,bt=it.x-dt.x,Zt=it.y-dt.y,Ct=I.x-it.x,E=I.y-it.y,y=bt*bt+Zt*Zt,z=bt*E-Zt*Ct;if(Math.abs(z)>Number.EPSILON){let $=Math.sqrt(y),rt=Math.sqrt(Ct*Ct+E*E),et=dt.x-Zt/$,Ft=dt.y+bt/$,gt=I.x-E/rt,Tt=I.y+Ct/rt,te=((gt-et)*E-(Tt-Ft)*Ct)/(bt*E-Zt*Ct);Ot=et+bt*te-it.x,lt=Ft+Zt*te-it.y;let ht=Ot*Ot+lt*lt;if(ht<=2)return new Mt(Ot,lt);Rt=Math.sqrt(ht/2)}else{let $=!1;bt>Number.EPSILON?Ct>Number.EPSILON&&($=!0):bt<-Number.EPSILON?Ct<-Number.EPSILON&&($=!0):Math.sign(Zt)===Math.sign(E)&&($=!0),$?(Ot=-Zt,lt=bt,Rt=Math.sqrt(y)):(Ot=bt,lt=Zt,Rt=Math.sqrt(y/2))}return new Mt(Ot/Rt,lt/Rt)}let ct=[];for(let it=0,dt=X.length,I=dt-1,Ot=it+1;it<dt;it++,I++,Ot++)I===dt&&(I=0),Ot===dt&&(Ot=0),ct[it]=J(X[it],X[I],X[Ot]);let _t=[],at,Ht=ct.concat();for(let it=0,dt=R.length;it<dt;it++){let I=R[it];at=[];for(let Ot=0,lt=I.length,Rt=lt-1,bt=Ot+1;Ot<lt;Ot++,Rt++,bt++)Rt===lt&&(Rt=0),bt===lt&&(bt=0),at[Ot]=J(I[Ot],I[Rt],I[bt]);_t.push(at),Ht=Ht.concat(at)}for(let it=0;it<m;it++){let dt=it/m,I=d*Math.cos(dt*Math.PI/2),Ot=g*Math.sin(dt*Math.PI/2)+x;for(let lt=0,Rt=X.length;lt<Rt;lt++){let bt=q(X[lt],ct[lt],Ot);pt(bt.x,bt.y,-I)}for(let lt=0,Rt=R.length;lt<Rt;lt++){let bt=R[lt];at=_t[lt];for(let Zt=0,Ct=bt.length;Zt<Ct;Zt++){let E=q(bt[Zt],at[Zt],Ot);pt(E.x,E.y,-I)}}}let fe=g+x;for(let it=0;it<W;it++){let dt=u?q(M[it],Ht[it],fe):M[it];_?(L.copy(F.normals[0]).multiplyScalar(dt.x),A.copy(F.binormals[0]).multiplyScalar(dt.y),U.copy(v[0]).add(L).add(A),pt(U.x,U.y,U.z)):pt(dt.x,dt.y,0)}for(let it=1;it<=h;it++)for(let dt=0;dt<W;dt++){let I=u?q(M[dt],Ht[dt],fe):M[dt];_?(L.copy(F.normals[it]).multiplyScalar(I.x),A.copy(F.binormals[it]).multiplyScalar(I.y),U.copy(v[it]).add(L).add(A),pt(U.x,U.y,U.z)):pt(I.x,I.y,f/h*it)}for(let it=m-1;it>=0;it--){let dt=it/m,I=d*Math.cos(dt*Math.PI/2),Ot=g*Math.sin(dt*Math.PI/2)+x;for(let lt=0,Rt=X.length;lt<Rt;lt++){let bt=q(X[lt],ct[lt],Ot);pt(bt.x,bt.y,f+I)}for(let lt=0,Rt=R.length;lt<Rt;lt++){let bt=R[lt];at=_t[lt];for(let Zt=0,Ct=bt.length;Zt<Ct;Zt++){let E=q(bt[Zt],at[Zt],Ot);_?pt(E.x,E.y+v[h-1].y,v[h-1].x+I):pt(E.x,E.y,f+I)}}}Q(),ft();function Q(){let it=s.length/3;if(u){let dt=0,I=W*dt;for(let Ot=0;Ot<st;Ot++){let lt=V[Ot];zt(lt[2]+I,lt[1]+I,lt[0]+I)}dt=h+m*2,I=W*dt;for(let Ot=0;Ot<st;Ot++){let lt=V[Ot];zt(lt[0]+I,lt[1]+I,lt[2]+I)}}else{for(let dt=0;dt<st;dt++){let I=V[dt];zt(I[2],I[1],I[0])}for(let dt=0;dt<st;dt++){let I=V[dt];zt(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}i.addGroup(it,s.length/3-it,0)}function ft(){let it=s.length/3,dt=0;Pt(X,dt),dt+=X.length;for(let I=0,Ot=R.length;I<Ot;I++){let lt=R[I];Pt(lt,dt),dt+=lt.length}i.addGroup(it,s.length/3-it,1)}function Pt(it,dt){let I=it.length;for(;--I>=0;){let Ot=I,lt=I-1;lt<0&&(lt=it.length-1);for(let Rt=0,bt=h+m*2;Rt<bt;Rt++){let Zt=W*Rt,Ct=W*(Rt+1),E=dt+Ot+Zt,y=dt+lt+Zt,z=dt+lt+Ct,$=dt+Ot+Ct;Yt(E,y,z,$)}}}function pt(it,dt,I){l.push(it),l.push(dt),l.push(I)}function zt(it,dt,I){Xt(it),Xt(dt),Xt(I);let Ot=s.length/3,lt=b.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);ce(lt[0]),ce(lt[1]),ce(lt[2])}function Yt(it,dt,I,Ot){Xt(it),Xt(dt),Xt(Ot),Xt(dt),Xt(I),Xt(Ot);let lt=s.length/3,Rt=b.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);ce(Rt[0]),ce(Rt[1]),ce(Rt[3]),ce(Rt[1]),ce(Rt[2]),ce(Rt[3])}function Xt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ce(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return t1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dc[s.type]().fromJSON(s)),new n(i,t.options)}},Qx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-f),new Mt(u,1-g),new Mt(x,1-p)]:[new Mt(a,1-l),new Mt(h,1-f),new Mt(d,1-g),new Mt(m,1-p)]}};function t1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ti=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ia=class n extends ea{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},sa=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new D,g=new Mt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,v=b,_=b+i+1,F=b+i+2,A=b+1;a.push(v,_,A),a.push(_,F,A)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,u=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let F=0;F<=e;F++){let A=F/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-v),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let v=h[p][b+1],_=h[p][b],F=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&d.push(v,_,A),(p!==i-1||l<Math.PI)&&d.push(_,F,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Or=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,f=new D,u=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rn=class extends vi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wn=class extends vi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ao(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function e1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,a=2*e-i;break;case Ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=t,l=2*i-e;break;case Ah:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+b*o[c+F]+v*o[l+F]+_*o[f+F];return r}},_c=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},vc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Xl:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&e1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Xl;var os=class extends Xn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Do;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Xn{};yc.prototype.ValueTypeName="color";var Mc=class extends Xn{};Mc.prototype.ValueTypeName="number";var bc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends Xn{InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Xn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Do;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Xn{};Sc.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},n1=new wc,Tc=class{constructor(t){this.manager=t!==void 0?t:n1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ys=class extends oa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},al=new ie,If=new D,Pf=new D,Ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pf),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ac=class extends Ec{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Ac}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc="\\[\\]\\.:\\/",i1=new RegExp("["+Bc+"]","g"),kc="[^"+Bc+"]",s1="[^"+Bc.replace("\\.","")+"]",r1=/((?:WC+[\/:])*)/.source.replace("WC",kc),o1=/(WCOD+)?/.source.replace("WCOD",s1),a1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),l1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),c1=new RegExp("^"+r1+o1+a1+l1+"$"),h1=["material","materials","bones","map"],Cc=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i1,"")}static parseTrackName(t){let e=c1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Cc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ei=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function iu(n){let t=0,e=0;for(let u of n)t+=u.g.attributes.position.count,e+=u.g.index?u.g.index.count:u.g.attributes.position.count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t),a=new Uint32Array(e),l=0,c=0,h=new It;for(let{g:u,color:d,m:g,fin:x=0}of n){u.applyMatrix4(g),h.set(d);let m=u.attributes.position.count;i.set(u.attributes.position.array,l*3),s.set(u.attributes.normal.array,l*3);for(let p=0;p<m;p++)r[(l+p)*3]=h.r,r[(l+p)*3+1]=h.g,r[(l+p)*3+2]=h.b;if(o.fill(x,l,l+m),u.index)for(let p=0;p<u.index.count;p++)a[c++]=u.index.array[p]+l;else for(let p=0;p<m;p++)a[c++]=p+l;l+=m,u.dispose()}let f=new be;return f.setAttribute("position",new ye(i,3)),f.setAttribute("normal",new ye(s,3)),f.setAttribute("color",new ye(r,3)),f.setAttribute("finish",new ye(o,1)),f.setIndex(new ye(a,1)),f}function f1(n,t,e,i,s=1,r=1){let o=[n/2,t/2,e/2];i=Math.min(i,o[0]*.9,o[1]*.9,o[2]*.9);let a=[],l=(g,x)=>g.map((m,p)=>m*(p===x?o[p]:o[p]-i)),c=(g,x,m)=>{let p=[0,1,2].map(v=>{let _=(v+1)%3,F=(v+2)%3;return(x[_]-g[_])*(m[F]-g[F])-(x[F]-g[F])*(m[_]-g[_])}),b=p[0]*(g[0]+x[0]+m[0])+p[1]*(g[1]+x[1]+m[1])+p[2]*(g[2]+x[2]+m[2]);a.push(...b>0?[g,x,m]:[g,m,x])},h=(g,x,m,p)=>{c(g,x,m),c(g,m,p)},f=[-1,1],u=(g,x,m,p,b,v)=>{let _=[0,0,0];return _[g]=p,_[x]=b,_[m]=v,_};for(let g=0;g<3;g++){let x=(g+1)%3,m=(g+2)%3;for(let p of f)h(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,v])=>l(u(g,x,m,p,b,v),g)));for(let p of f)for(let b of f)h(l(u(g,x,m,-1,p,b),x),l(u(g,x,m,1,p,b),x),l(u(g,x,m,1,p,b),m),l(u(g,x,m,-1,p,b),m))}for(let g of f)for(let x of f)for(let m of f)c(l([g,x,m],0),l([g,x,m],1),l([g,x,m],2));if(s!==1||r!==1)for(let g of a){let x=(g[2]+o[2])/e;g[0]*=1+(s-1)*x,g[1]=(g[1]+o[1])*(1+(r-1)*x)-o[1]}let d=new be;return d.setAttribute("position",new ee(a.flat(),3)),d.computeVertexNormals(),d}var Bt=class{constructor(){this.lit=[],this.shine=[],this.glow=!1,this.fin=.1}add(t,e,i=0,s=0,r=0,o=0,a=0,l=0,c=1,h=c,f=c){let u=new ie().compose(new D(i,s,r),new Qe().setFromEuler(new tn(o,a,l)),new D(c,h,f));return(this.glow?this.shine:this.lit).push({g:t,color:e,m:u,fin:this.fin}),this}s(t,e,i,s,r,o=1,a=1,l=1){return this.add(new vn(t,14,10),e,i,s,r,0,0,0,o,a,l)}b(t,e,i,s,r,o,a,l,c,h){return this.add(new Hn(t,e,i),s,r,o,a,l,c,h)}c(t,e,i,s,r,o,a,l,c,h,f=10){return this.add(new cn(t,e,i,f),s,r,o,a,l,c,h)}t(t,e,i,s,r,o,a,l,c,h=Math.PI*2){return this.add(new Or(t,e,8,18,h),i,s,r,o,a,l,c)}p(t,e,i,s,r,o,a,l,c,h,f,u=1,d=1){return this.add(f1(t,e,i,s,u,d),r,o,a,l,c,h,f)}bolt(t,e,i,s="y",r=.045,o=14672876){let a={y:[0,0,0],z:[Math.PI/2,0,0],x:[0,0,Math.PI/2]}[s];return this.add(new cn(r*.8,r,r*.9,6),o,t,e,i,...a)}rock(t,e,i,s,r,o=1,a=1,l=1,c=0){let h=new ti(t,0);return this.add(h,e,i,s,r,0,c,0,o,a,l)}geos(){return{lit:this.lit.length?iu(this.lit):null,glow:this.shine.length?iu(this.shine):null}}mesh(t=le.kart,e=!0){let i=new Je,s=this.geos();if(s.lit){let r=new me(s.lit,t);r.castShadow=e,i.add(r)}return s.glow&&i.add(new me(s.glow,le.glow)),i}},js=new Rn({vertexColors:!0,shininess:70,specular:3816004});js.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("void main() {",`attribute float finish;
varying float vFin;
void main() {
 vFin = finish;`),n.fragmentShader=n.fragmentShader.replace("void main() {",`varying float vFin;
void main() {`).replace("#include <specularmap_fragment>","float specularStrength = .5 + 1.6 * max(vFin, 0.);").replace("#include <envmap_fragment>",`float mt = max(vFin, 0.), rim = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.);
 specularStrength = mt * .8 + rim * min(.35, mt * 3.);
 #include <envmap_fragment>
 outgoingLight = mix(outgoingLight, vColor.rgb * 1.15, step(vFin, -.5));`)};var ru=n=>{if(js.envMap!==n){let t=!js.envMap;js.envMap=n,t&&(js.needsUpdate=!0)}},le={kart:js,matte:new Wn({vertexColors:!0}),rock:new Wn({vertexColors:!0,flatShading:!0}),glow:new Fe({vertexColors:!0})};Object.values(le).forEach(n=>n.keep=!0);var Mn=[{id:"ember",name:"Ember the dragon",col:15746348,kart:16761390,st:[4,3,3,3]},{id:"mossy",name:"Mossy the goblin",col:7127610,kart:10246700,st:[2,5,5,1]},{id:"blink",name:"Blink the cyclops",col:4886015,kart:16742958,st:[4,2,3,4]},{id:"gloop",name:"Gloop the slime",col:3137728,kart:15224744,st:[3,5,3,2]},{id:"vesper",name:"Vesper the bat",col:9064416,kart:2761792,st:[3,4,5,1]},{id:"brr",name:"Brr the yeti",col:15398655,kart:3112920,st:[5,1,2,5]},{id:"rind",name:"Rind the pumpkin king",col:16747038,kart:4165434,st:[4,3,2,4]},{id:"inky",name:"Inky the kraken",col:14697854,kart:2340307,st:[3,3,4,3]}],yi=16777215,Yn=1511455,Gc=(n,t=.65)=>new It(n).multiplyScalar(t).getHex(ke);function Bi(n,t,e,i,s,r=Yn){for(let o of[-1,1])n.s(s,yi,o*i,t,e).s(s*.55,r,o*i*.9,t,e+s*.62)}function u1(n){let t=new Bt,e=n.col,i=Gc(e);switch(n.id){case"ember":t.s(.5,e,0,.45,0,1,1.15,.9).s(.38,16767370,0,.42,.2,.9,1.1,.8).s(.52,e,0,1.3,.05).s(.34,e,0,1.17,.5,1,.75,1.1),Bi(t,1.5,.4,.22,.16);for(let s of[-1,1])t.c(0,.1,.5,16771512,s*.28,1.85,-.15,-.5,0,-s*.3).s(.05,Yn,s*.12,1.25,.84),t.add(new un(.55,1.1,3),16747066,s*.85,.95,-.35,0,0,-s*1.15,1,1,.12);for(let s=0;s<4;s++)t.c(0,.12,.28,16761390,0,1.75-s*.36,-.38-(s?.1:0),-.9);break;case"mossy":t.s(.42,8014374,0,.4,0,1,1.1,.9).s(.52,e,0,1.2,0,1.1,.9,1),Bi(t,1.32,.42,.22,.17,11740702);for(let s of[-1,1])t.c(0,.2,.95,e,s*.95,1.35,-.05,0,0,-s*1.25).c(0,.05,.16,yi,s*.16,1.05,.5);t.s(.14,i,0,1.15,.56).c(.3,.5,.28,11740702,0,1.72,0).c(0,.3,.6,11740702,.06,2.1,-.08,-.25,0,-.2);break;case"blink":t.s(.55,e,0,.5,0,1.05,1.1,.95).s(.6,e,0,1.3,0),t.s(.36,yi,0,1.42,.36).s(.2,2076266,0,1.42,.61).s(.1,Yn,0,1.42,.75),t.c(0,.17,.5,16771512,0,2.08,.05).b(.4,.06,.1,Yn,0,.98,.52);for(let s of[-1,1])t.s(.2,i,s*.62,.6,.15);break;case"gloop":t.s(.72,e,0,.6,0,1,1.05,1).s(.42,e,.05,1.35,0).s(.2,e,.1,1.78,0),Bi(t,1.02,.58,.25,.18),t.s(.13,678990,0,.66,.68,1.6,.8,.5);for(let[s,r]of[[-.5,.7],[.45,.4],[-.2,1.5]])t.s(.09,13041650,s,r,.5);break;case"vesper":t.s(.42,e,0,.45,0,1,1.15,.9).s(.5,e,0,1.25,0),Bi(t,1.35,.4,.2,.15,13898842);for(let s of[-1,1]){t.c(0,.22,.75,i,s*.32,1.9,-.02,0,0,-s*.2).c(.05,0,.16,yi,s*.1,1.02,.46);for(let r=0;r<3;r++)t.add(new un(.3,1.2-r*.2,3),r%2?i:5975976,s*(.75+r*.14),1-r*.3,-.3,0,0,-s*(1.05+r*.35),1,1,.15)}t.s(.08,Yn,0,1.2,.5);break;case"brr":t.s(.66,e,0,.55,0,1.05,1.1,.95).s(.6,e,0,1.35,0).s(.4,9422058,0,1.3,.32,1,.85,.7),Bi(t,1.45,.55,.17,.12);for(let s of[-1,1])t.t(.3,.09,5917294,s*.6,1.75,0,0,0,s>0?-.6:2.3,2.2).s(.27,e,s*.7,.7,.2);for(let s=0;s<9;s++){let r=s*.7;t.c(0,.16,.4,s%2?e:13625079,Math.cos(r)*.5,1.75,Math.sin(r)*.35-.1,Math.sin(r)*.9,0,-Math.cos(r)*.9)}t.b(.3,.08,.08,Yn,0,1.12,.62);break;case"rind":t.s(.42,3810128,0,.4,0,1,1.2,.9);for(let s=0;s<8;s++){let r=s*Math.PI/4;t.s(.42,s%2?e:15758352,Math.cos(r)*.3,1.3,Math.sin(r)*.3,.85,1.1,.85)}t.c(.08,.12,.3,4160042,0,1.85,0,.2),t.t(.3,.06,16765503,0,1.82,0,Math.PI/2);for(let s=0;s<6;s++)t.c(0,.09,.3,16765503,Math.cos(s*1.047)*.3,1.98,Math.sin(s*1.047)*.3);t.glow=!0;for(let s of[-1,1])t.c(0,.16,.22,16772710,s*.24,1.42,.62,0,0,0,3);t.b(.5,.1,.1,16772710,0,1.08,.64).b(.1,.16,.1,16772710,-.12,1.14,.65).b(.1,.16,.1,16772710,.12,1.03,.65),t.glow=!1;break;case"inky":t.s(.58,e,0,1.3,-.05,1,1.25,1).s(.46,e,0,.65,0),Bi(t,1.15,.45,.26,.2),t.t(.12,.04,i,0,.82,.47);for(let s=0;s<6;s++){let r=s/6*6.28+.5;t.t(.32,.11,s%2?e:i,Math.cos(r)*.55,.4,Math.sin(r)*.5,0,-r,.4,3.4)}for(let[s,r,o]of[[.25,1.85,.28],[-.3,1.7,.32],[0,1.95,.1]])t.s(.1,16762589,s,r,o);break}return t.mesh()}var yn=13225691,Ks=6975620,ou=2500916,da=14723653,d1=1776160,p1=()=>{let n=new Bt,t=Math.PI/2;n.fin=0;let e=new Qo([[.27,-.17],[.38,-.185],[.42,-.12],[.42,.12],[.38,.185],[.27,.17]].map(i=>new Mt(...i)),18).toNonIndexed();e.computeVertexNormals(),n.add(e,d1,0,0,0,0,0,t);for(let i=0;i<12;i++){let s=i/12*6.2832;n.b(.3,.035,.07,3355196,0,Math.cos(s)*.42,Math.sin(s)*.42,s,0,0)}n.fin=.6,n.c(.29,.29,.3,yn,0,0,0,0,0,t,18),n.fin=.3,n.c(.23,.23,.32,ou,0,0,0,0,0,t,14),n.fin=.6;for(let i of[-1,1])for(let s=0;s<5;s++){let r=s/5*6.2832;n.p(.05,.24,.09,.02,yn,i*.165,Math.cos(r)*.14,Math.sin(r)*.14,r,0,0)}return n.c(.075,.075,.4,da,0,0,0,0,0,t,6),n.geos().lit};function m1(n){let t=new Bt,e=new Bt,i=n.kart,s=Gc(i,.6),r=Math.PI/2,o=n.st[3]>=4,a=n.st[3]<=2,l=.16,c=(u=.6)=>(t.fin=u,t),h=()=>(t.fin=l,t);c(.25).p(1.3,.13,2.75,.05,ou,0,.35,.02),h().p(1.18,.34,1.3,.09,i,0,.57,-.12).p(1.16,.36,1.2,.1,i,0,.57,1.12,0,0,0,.66,.5),t.p(.34,.05,1.02,.02,n.col,0,.688,1.05,.149,0,0,.8).p(.9,.1,.34,.04,s,0,.76,.5,.06),c().p(o?1.8:1.62,.13,.2,.05,yn,0,.34,1.84).p(1.1,.07,.1,.025,Ks,0,.48,1.76);for(let u of[-1,1])t.p(.08,.08,.56,.02,Ks,u*.34,.37,1.62);for(let u of[-1,1]){h().p(.18,.24,.36,.06,n.col,u*(o?.92:.84),.36,1.8),t.p(.46,.36,1.12,.09,i,u*.77,.55,.04,0,0,0,.9,.82).p(.28,.045,.66,.02,n.col,u*.77,.708,-.08,.058),c().p(.07,.09,1.16,.03,yn,u*.99,.4,.04),c(.15);for(let d=0;d<3;d++)t.b(.03,.17,.055,1118744,u*.992,.57,-.34+d*.14,.25);c().c(.045,.045,.5,Ks,u*.7,.42,1.12,0,0,r,8).c(.055,.055,.5,Ks,u*.72,.44,-1.05,0,0,r,8).c(.03,.03,.5,yn,u*.66,.56,1,0,.35*u,r-u*.3,6),t.c(.15,.12,.16,yn,u*.36,.6,1.68,r,0,0,14),t.fin=-1,t.c(.115,.115,.03,16774079,u*.36,.6,1.77,r,0,0,14).p(.2,.08,.04,.015,16724800,u*.62,.5,-1.42)}h().p(1.1,.86,.2,.08,s,0,.95,-.76,-.18).p(.8,.56,.06,.03,Gc(s,.7),0,.98,-.65,-.18),c().p(1.02,.07,.25,.03,yn,0,1.38,-.84,-.18),t.fin=.05,t.t(.24,.05,2236456,0,1,.62,-.6),c(.5).c(.045,.045,.5,yn,0,.85,.8,1),c(.4).p(.74,.36,.42,.06,Ks,0,.68,-1.16),c();for(let u=0;u<4;u++)t.p(.82,.03,.46,.012,yn,0,.6+u*.075,-1.16);t.p(.4,.1,.26,.04,da,0,.9,-1.14);for(let u of[-1,1])c(.7).c(.115,.15,.66,yn,u*.36,.62,-1.45,r+.2,0,0,14).t(.125,.028,da,u*.36,.686,-1.773,.2).c(.05,.05,.42,yn,u*.5,1.02,-1.32,.15,0,0,8),t.fin=0,t.c(.1,.1,.05,789520,u*.36,.684,-1.762,r+.2,0,0,12);c().p(1.25,.12,.14,.04,yn,0,.36,-1.46);let f=a?1.72:1.5;h().p(f,.07,.44,.03,n.col,0,1.22,-1.4,.14).p(f*.96,.05,.1,.02,s,0,1.29,-1.6,.5);for(let u of[-1,1])t.p(.07,.32,.56,.03,i,u*f/2,1.24,-1.4);if(o){c(.7).c(.055,.055,1,yn,0,.82,1.94,0,0,r,10);for(let u of[-1,1])t.c(.05,.055,.5,yn,u*.42,.58,1.93,.05,0,0,10),c(.45).p(.06,.26,.7,.025,Ks,u*1.02,.62,.05)}if(a)for(let u of[-1,1])h().p(.42,.04,.3,.015,n.col,u*.72,.5,1.62,-.22,0,u*.12).p(.04,.16,.32,.015,i,u*.93,.55,1.62);e.fin=.65;for(let u of[-1,1]){for(let[d,g]of[[-.4,.735],[.42,.688]])e.bolt(u*.88,g,d).bolt(u*.66,g,d);for(let[d,g,x]of[[.78,.41,.724],[1.12,.36,.673],[1.44,.31,.625]])e.bolt(u*g,x,d);for(let d of[.25,.62])e.bolt(u*d,.34,1.95,"z",.05);for(let d of[-.42,.02,.46])e.bolt(u*1.035,.4,d,"x",.04);if(e.bolt(u*.4,1.27,-1.33).bolt(u*.4,.36,-1.54,"z").bolt(u*.4,.84,-.92,"z",.05).bolt(u*(f/2+.045),1.3,-1.3,"x").bolt(u*(f/2+.045),1.3,-1.5,"x"),o)for(let d of[-.22,.32])e.bolt(u*1.06,.7,d,"x",.05,da)}e.fin=.05,e.b(.98,.012,.02,1381402,0,.742,.3).b(.7,.012,.018,1381402,0,.652,1.27,.149);for(let u of[-1,1])e.b(.27,.012,.018,1381402,u*.77,.688,.33).b(.012,.15,.018,1381402,u*.982,.53,.33).t(.17,.03,1381402,u*.3,.92,-.98,0,r,0,3.2);return{shell:t.geos().lit,fine:e.geos().lit}}var su,Vc=new Map;function Hc(n){su||=p1(),Vc.has(n.id)||Vc.set(n.id,m1(n));let{shell:t,fine:e}=Vc.get(n.id),i=new Je,s=new Je,r=new me(t,le.kart),o=new me(e,le.kart);r.castShadow=!0,s.add(r,o);let a=u1(n);a.position.set(0,.62,-.1),a.scale.setScalar(1.05),s.add(a),i.add(s);let l=[[-.92,1.12],[.92,1.12],[-.95,-1.05],[.95,-1.05]].map(([f,u],d)=>{let g=new Je,x=new me(su,le.kart);return x.castShadow=!0,g.position.set(f,.42,u),d>1&&g.scale.setScalar(1.12),g.add(x),i.add(g),g}),c=new me(new vn(2.1,20,14),new Rn({color:10475775,transparent:!0,opacity:.32,shininess:120,specular:16777215,depthWrite:!1}));c.position.y=1.1,c.visible=!1,i.add(c);let h=[];return i.traverse(f=>{f.castShadow&&h.push(f)}),{g:i,body:s,drv:a,wheels:l,shield:c,detail:o,casters:h}}var de={palm(n){let t=new Bt,e=0,i=0;for(let s=0;s<7;s++)t.c(.32-s*.025,.4-s*.025,1.35,s%2?11105341:9396016,e,i+.6,0,0,0,-.06*s,7),i+=1.2,e+=.07*s;for(let s=0;s<8;s++){let r=s/8*6.28,o=new un(.75,4.2,4,3),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l)+2.1;a.setXYZ(l,a.getX(l),c,a.getZ(l)*.12);let h=c/4.2;a.setY(l,Math.sin(h*1.9)*2.6*.8),a.setZ(l,a.getZ(l)-h*h*2.6-h*1.4)}o.computeVertexNormals(),t.add(o,s%2?4173385:2854719,e,i-.4,0,0,r,0)}return t.s(.3,5913118,e+.4,i-.5,.2).s(.3,5913118,e-.3,i-.5,.3),t},umbrella(){let n=new Bt;n.c(.08,.08,3.4,yi,0,1.7,0);for(let t=0;t<8;t++)n.add(new un(2,.9,1,1,!0,t*Math.PI/4,Math.PI/4),t%2?16731992:yi,0,3.4,0);return n.b(1,.15,2.4,3127e3,1.6,.4,0).b(1,.15,1,3127e3,1.6,.75,-1.4,.9),n},boulder(){return new Bt().rock(1.4,9273204,0,.6,0,1.2,.9,1).rock(.8,10720650,1.4,.3,.5)},hut(){let n=new Bt;n.c(2.6,2.6,2.6,14264160,0,1.8,0,0,0,0,8).c(.2,3.8,2.6,11896127,0,4.2,0,0,0,0,8).b(1.3,1.9,.3,5977881,0,1.4,2.4);for(let t of[-1,1])n.b(.8,.8,.2,8381439,t*1.6,2,2.05,0,t*.6);return n},tree(){let n=new Bt,t=2826803;n.c(.22,.5,4,t,0,2,0,0,0,.08,6);for(let[e,i,s,r]of[[.4,3,2.6,.9],[2.3,3.6,2.4,.8],[4.2,2.6,2.2,1.1],[5.4,4.1,2,.5],[1.4,4.2,1.8,.4]])n.add(new cn(.04,.16,s,5).translate(0,s/2,0),t,0,i,0,r,e,0).add(new cn(.02,.08,s*.5,4).translate(0,s*.25,0),t,Math.sin(e)*Math.sin(r)*s*.6,i+Math.cos(r)*s*.6,Math.cos(e)*Math.sin(r)*s*.6,r-.9,e,.5);return n},grave(){let n=new Bt;return n.b(1.2,1.3,.3,8223378,0,.6,0).c(.6,.6,.3,8223378,0,1.25,0,Math.PI/2,0,0,14).b(1.6,.3,.8,6183796,0,.1,0).b(.5,.1,.34,5591658,0,1.2,0).b(.1,.6,.34,5591658,0,1.05,0),n},cross(){return new Bt().b(.3,2.2,.3,7170692,0,1,0).b(1.2,.3,.3,7170692,0,1.5,0).b(1,.4,.8,5591658,0,.1,0)},lamp(){let n=new Bt;return n.c(.09,.16,3.4,1775142,0,1.7,0).b(.8,.1,.1,1775142,.3,3.3,0).b(.5,.1,.5,1775142,.62,3.2,0),n.glow=!0,n.b(.34,.5,.34,16758344,.62,2.85,0),n},pumpkin(){let n=new Bt;for(let t=0;t<6;t++)n.s(.45,t%2?15234586:13197072,Math.cos(t*1.05)*.3,.4,Math.sin(t*1.05)*.3);return n.c(.05,.1,.3,4877098,0,.95,0),n.glow=!0,n.c(0,.13,.16,16769357,-.2,.5,.68,0,0,0,3).c(0,.13,.16,16769357,.2,.5,.68,0,0,0,3).b(.45,.09,.1,16769357,0,.26,.68),n},tower(){let n=new Bt;n.c(4,4.6,26,6117496,0,13,0,0,0,0,12).c(4.9,4.2,2.2,7301772,0,26.6,0,0,0,0,12).c(0,5.4,9,3350607,0,32,0,0,0,0,12).c(.08,.08,4,1775142,0,38,0).b(1.8,1,.08,12853564,.95,39.3,0),n.glow=!0;for(let e=0;e<6;e++)for(let i of[9,18,23]){let s=e*1.047+i;n.b(.9,1.8,.3,(e+i)%3?16760909:3813720,Math.sin(s)*4.35*(1-(i-13)*.006),i,Math.cos(s)*4.35*(1-(i-13)*.006),0,s,0)}return n},pine(){let n=new Bt;n.c(.25,.35,1.6,7030320,0,.7,0,0,0,0,6);for(let t=0;t<4;t++)n.c(0,2.1-t*.42,2.1,t%2?2913632:2384207,0,2.1+t*1.3,0,0,0,0,8).c(0,1.5-t*.3,1.25,16055295,0,2.62+t*1.3,0,0,0,0,8);return n},snowman(){let n=new Bt;n.s(1,yi,0,.8,0).s(.72,yi,0,2.05,0).s(.52,yi,0,3,0).c(0,.1,.6,16747038,0,3,.7,Math.PI/2).c(.45,.45,.6,Yn,0,3.7,0).c(.75,.75,.08,Yn,0,3.4,0).t(.5,.14,14826318,0,2.62,0,Math.PI/2);for(let t of[-1,1])n.s(.07,Yn,t*.18,3.15,.47).c(.05,.05,1.4,5913118,t*1.1,2.3,0,0,0,-t*1);return n},crystal(n,t=8379647,e=13038591){let i=new Bt;return i.glow=!0,i.c(0,.55,3.4,t,0,1.5,0,0,0,.1,6),i.glow=!1,i.c(0,.45,2.4,e,.7,1,.2,0,0,-.5,6).c(0,.4,2,e,-.6,.8,-.2,.3,0,.6,6).c(0,.3,1.4,t,.1,.6,.8,.7,0,0,6),i},asteroid(){let n=new Bt;return n.rock(2,8023183,0,0,0,1.2,.9,1).rock(1.2,6247284,1.2,.5,.4).rock(1,9272998,-1.1,-.4,.6),n},satellite(){let n=new Bt;n.c(1,1,3,14672880,0,0,0,0,0,Math.PI/2).s(1,16761390,1.6,0,0).b(.2,.2,11,8949928,0,0,0);for(let t of[-1,1])for(let e of[0,1])n.b(2.4,.1,1.7,2840009,0,0,t*(2.4+e*2));return n.glow=!0,n.s(.3,16731992,-1.7,0,0),n},monument(){let n=new Bt,t=13616864;n.c(17,18,1,4866918,0,.4,0,0,0,0,40).c(9,11,1.6,6971784,0,1.4,0,0,0,0,4),n.b(9,.8,9,t,0,3.8,0);for(let[e,i]of[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])n.b(1,3,1,10326971,e,2.6,i);n.c(1,2.6,34,t,0,21,0,0,Math.PI/4,0,4).b(5,.7,5,10326971,0,38.2,0),n.glow=!0,n.t(15.6,.22,5234943,0,1.05,0,Math.PI/2).t(12,.16,16736196,0,1.05,0,Math.PI/2),n.s(1.7,16761402,0,40.3,0,1,1.15,1).s(1.15,16769658,.3,42.2,0,1,1.4,1).c(0,.6,2,16773296,.1,44,0);for(let e=0;e<4;e++){let i=e*Math.PI/2;n.b(.5,.5,.5,16767114,Math.sin(i)*6.5,2.5,Math.cos(i)*6.5)}return n},shrub(){let n=new Bt;return n.b(2.6,.7,1.2,9077920,0,.35,0).s(.75,2914898,-.7,1,0,1,.9,.8).s(.85,3508828,.1,1.1,0,1,1,.8).s(.65,2914898,.85,.95,0,1,.9,.8),n},jungle(n){let t=new Bt,e=7031344;t.c(.45,.9,9,e,0,4.4,0,0,0,.05,7);for(let s=0;s<4;s++){let r=s*1.57+.4;t.add(new cn(.06,.5,3,5).translate(0,1.5,0),e,0,.1,0,1.25,r,0)}let i=[3116862,4171850,2456120];for(let[s,r,o,a]of[[0,9.6,0,3.2],[2.3,8.6,.8,2.2],[-2.2,8.9,-.6,2.3],[.4,8.5,-2.3,2.1],[-.5,8.3,2.3,2]])t.add(new ti(a,1),i[(s*3+9|0)%3],s,r,o,0,0,0,1,.62,1);for(let[s,r]of[[1.6,1.4],[-1.8,.6],[.5,-1.9]])t.c(.05,.04,4,5221957,s,6,r,0,0,0,4);return t},fern(){let n=new Bt;for(let t=0;t<7;t++){let e=t/7*6.28;n.add(new un(.42,2.6,4).scale(1,1,.2).translate(0,1.3,0),t%2?4632652:3118144,0,0,0,.85,e,0)}return n},banana(){let n=new Bt;n.c(.22,.32,3,8362570,0,1.5,0,0,0,0,7);for(let t=0;t<6;t++){let e=t/6*6.28;n.add(new un(.7,4,4).scale(1,1,.12).translate(0,2,0),t%2?7127626:5221951,0,2.7,0,.75+t%2*.35,e,0)}return n.s(.4,16044095,.4,2.4,.2,.6,1.2,.6),n},idol(){let n=new Bt,t=9278074,e=7106909;n.b(2.4,.7,2.2,e,0,.3,0).b(1.9,3,1.7,t,0,2.1,0).b(2.2,.5,1.9,e,0,3.8,0).c(0,.9,1.2,t,0,4.6,0,0,Math.PI/4,0,4).b(.5,1,.4,t,0,2.2,.95).b(1.3,.28,.2,e,0,1.2,.9),n.glow=!0;for(let i of[-.5,.5])n.b(.42,.3,.1,16763199,i,2.8,.87);return n},lolly(n,t=16736154,e=16774394){let i=new Bt;i.c(.14,.14,5,16775922,0,2.5,0,0,0,0,8),i.c(1.7,1.7,.5,t,0,6,0,Math.PI/2,0,0,24);for(let s=0;s<3;s++)for(let r of[.24,-.24])i.add(new Or(1.35-s*.45,.13,4,14-s*3),e,0,6,r);return i},cane(){let n=new Bt;for(let t=0;t<9;t++)n.c(.3,.3,.56,t%2?16732010:16777215,0,.28+t*.55,0,0,0,0,7);for(let t=0;t<6;t++){let e=t/6*Math.PI;n.c(.3,.3,.62,t%2?16777215:16732010,.95-Math.cos(e+.26)*.95,5+Math.sin(e+.26)*.95,0,0,0,-(e+.26),7)}return n},gumdrop(){let n=new Bt;return[16747066,9429082,12614655].forEach((e,i)=>n.add(new vn(1,14,8,0,6.2832,0,Math.PI/2),e,[0,1.7,-1.2][i],0,[0,.7,1.1][i],0,0,0,[1.3,.9,.8][i],[1.6,1.1,.9][i],[1.3,.9,.8][i])),n},cupcake(){let n=new Bt;for(let t=0;t<12;t++){let e=t/12*6.28;n.b(.62,1.6,.3,t%2?7329514:5225174,Math.sin(e)*1.15,.8,Math.cos(e)*1.15,-.16*Math.cos(e),e,0)}n.s(1.5,16765926,0,1.9,0,1,.55,1).s(1.1,16770031,0,2.6,0,1,.6,1).s(.65,16765926,0,3.2,0,1,.7,1).s(.32,15216719,0,3.8,0);for(let t=0;t<10;t++)n.b(.09,.3,.09,[16765503,5753087,16736154][t%3],Math.cos(t*2.4)*1.15,2.35,Math.sin(t*2.4)*1.15,t,t*2,0);return n},cloud(){let n=new Bt;for(let[t,e,i,s]of[[0,0,0,3],[2.8,-.3,.4,2.3],[-2.9,-.4,-.2,2.2],[1.2,1.3,-.5,2.1],[-1.3,.9,.7,1.9],[4.7,-.9,0,1.4],[-4.6,-1,.2,1.3]])n.s(s,16777215,t,e,i,1,.72,1);return n},under(){let n=new Bt;return n.c(12,8.5,4,9400402,0,-3.6,0,0,0,0,9).c(8.6,3.6,5,8019526,.6,-8,.3,0,.4,0,8).c(3.8,.2,5,6836284,1,-12.8,0,0,.9,0,7),n},tree2(){let n=new Bt;n.c(.25,.38,2.4,9068348,0,1.2,0,0,0,0,7);for(let[t,e,i,s,r]of[[0,3.6,0,1.7,6275674],[1,3,.4,1.1,4959820],[-.9,3.1,-.3,1.15,7524456]])n.add(new ti(s,1),r,t,e,i);for(let[t,e,i]of[[.8,4.3,1.1],[-1,3.8,.9],[.2,3.1,1.6]])n.s(.2,16736106,t,e,i);return n},boulder2(){let n=new Bt;n.add(new ti(1.75,1),9079408,0,1.6,0);for(let t=0;t<8;t++){let e=t*2.4,i=1-t/4,s=Math.sqrt(Math.max(0,1-i*i));n.s(.42,t%2?6064698:7171416,Math.cos(e)*s*1.5,1.6+i*1.5,Math.sin(e)*s*1.5)}return n},donut(){let n=new Bt;n.t(1.15,.62,14260826,0,1.75,0).t(1.15,.6,16744373,0,1.75,.1).t(1.15,.6,16744373,0,1.75,-.1);for(let t=0;t<22;t++){let e=t*1.05;for(let i of[-1,1])n.b(.1,.34,.1,[16777215,16769101,6279423,10215498][t%4],Math.cos(e)*(1+t%3*.17),1.75+Math.sin(e)*(1+t%3*.17),i*.68,0,0,t)}return n},stormlet(){let n=new Bt,t=5988234,e=4672112;for(let[i,s,r,o,a]of[[0,2,0,1.25,t],[1.15,1.8,0,.9,e],[-1.15,1.8,0,.9,e],[.5,2.7,-.1,.85,t],[-.55,2.6,0,.8,t]])n.s(o,a,i,s,r,1,.85,1);Bi(n,2.15,1.05,.42,.24);for(let i of[-1,1])n.b(.5,.1,.12,Yn,i*.42,2.5,1.2,0,0,i*.4);n.b(.5,.09,.1,Yn,0,1.68,1.12),n.glow=!0;for(let i of[-.6,.5])n.add(new un(.22,1.1,3),16769101,i,.75,0,Math.PI,0,.2);return n},bajaj(){let n=new Bt,t=2066144,e=1400744;n.p(1.7,.75,2.5,.12,t,0,.95,-.25).p(1.5,.8,.9,.14,t,0,1,1.25,0,0,0,.6,.75).p(1.66,.16,2.5,.06,1776164,0,2.62,-.2);for(let i of[-1,1])n.b(.1,1.3,.1,e,i*.76,1.95,.85,-.16).b(.1,1.3,.1,e,i*.76,1.95,-1.3).b(.06,.5,.9,e,i*.8,1.45,-.85).c(.36,.36,.22,1447196,i*.78,.36,-.9,0,0,Math.PI/2,12).c(.16,.16,.25,14211298,i*.78,.36,-.9,0,0,Math.PI/2,8);return n.c(.34,.34,.22,1447196,0,.34,1.45,0,0,Math.PI/2,12).b(1.4,.75,.06,10475248,0,1.95,1,-.16).p(1.4,.8,.3,.08,3814208,0,1.6,-.9).b(1.5,.8,.06,e,0,1.9,-1.46),n.s(.3,13208154,0,2,.1).b(.6,.6,.35,15913290,0,1.5,.05),n.glow=!0,n.s(.17,16773304,-.34,1.05,1.66).s(.17,16773304,.34,1.05,1.66).b(.3,.14,.06,16724804,-.6,.95,-1.52).b(.3,.14,.06,16724804,.6,.95,-1.52),n},crab(){let n=new Bt,t=16734774;n.s(1,t,0,.9,0,1.35,.7,1),Bi(n,1.75,.45,.4,.22);for(let e of[-1,1]){n.c(.07,.07,.6,t,e*.4,1.45,.4),n.s(.5,16742989,e*1.6,1.1,.7,1,.8,1.1).c(0,.25,.8,16742989,e*1.45,1.4,1.2,1.2).c(.12,.12,.8,t,e*1.3,.9,.4,0,0,1.2);for(let i=0;i<3;i++)n.c(.05,.1,1.1,14238495,e*1.45,.45,-.5+i*.4,0,0,e*.8)}return n},ghost(){let n=new Bt;n.glow=!0,n.s(1,13624575,0,2,0).c(1,1.15,1.6,13624575,0,1.25,0,0,0,0,14);for(let t=0;t<6;t++)n.c(.35,0,.7,11914741,Math.cos(t*1.05)*.75,.2,Math.sin(t*1.05)*.75);for(let t of[-1,1])n.s(.2,2103354,t*.35,2.2,.88,.8,1.3,.5).s(.3,13624575,t*1.1,1.6,.5);return n.s(.24,2103354,0,1.6,1,1,1.3,.5),n},snowball(){let n=new Bt;n.add(new ti(1.7,2),16777215,0,1.6,0);for(let t=0;t<9;t++){let e=t*2.4,i=1-t/4.5;n.s(.3,12376558,Math.cos(e)*Math.sqrt(1-i*i)*1.55,1.6+i*1.55,Math.sin(e)*Math.sqrt(1-i*i)*1.55)}return n},meteor(){let n=new Bt;return n.rock(1.5,7166592,0,1.6,0,1.1,1,1).rock(.9,9272998,.8,2,.6),n.glow=!0,n.rock(.5,16748346,-.9,1.3,.9).rock(.4,16765503,.3,.7,1.1),n}};var g1=()=>{let n=new be,t=[-.5,0,.5],e=[.5,0,.5],i=[.5,0,-.5],s=[-.5,0,-.5],r=[-.5,1,0],o=[.5,1,0];return n.setAttribute("position",new ee([t,e,o,t,o,r,i,s,r,i,r,o,e,i,o,s,t,r,t,s,i,t,i,e].flat(),3)),n.computeVertexNormals(),n},Br=n=>n.translate(0,.5,0),x1={box:()=>Br(new Hn(1,1,1)),gable:g1,pyr:()=>Br(new un(.7071,1,4).rotateY(Math.PI/4)),tube:()=>Br(new cn(.5,.5,1,12)),taper:()=>Br(new cn(.42,.5,1,14)),cone:()=>Br(new un(.5,1,14)),dome:()=>new vn(.5,16,7,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)};function Wc(n,t){let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d");i.fillStyle="#f4f4f4",i.fillRect(0,0,128,128);let s=(o,a)=>{let l=o+t()*(a-o)|0;return`rgb(${l},${l},${l})`};if(n==="plank")for(let o=0;o<8;o++)i.fillStyle=s(215,250),i.fillRect(0,o*16,128,14),i.fillStyle="#9a9a9a",i.fillRect(0,o*16+14,128,2);if(n==="plaster")for(let o=0;o<260;o++)i.fillStyle=s(205,252),i.beginPath(),i.ellipse(t()*128,t()*128,2+t()*9,1+t()*5,t()*3,0,7),i.fill();if(n==="tile")for(let o=0;o<8;o++)for(let a=-1;a<8;a++)i.fillStyle=s(185,245),i.fillRect(a*16+o%2*8,o*16,15,14);if(n==="tile"){i.globalCompositeOperation="multiply";for(let o=0;o<8;o++)i.fillStyle="#8f8f8f",i.fillRect(0,o*16+14,128,2)}if(n==="snow")for(let o=0;o<90;o++)i.fillStyle=s(232,255),i.beginPath(),i.ellipse(t()*128,t()*128,6+t()*14,4+t()*6,0,0,7),i.fill();if(n==="glass"){i.fillStyle="#1c1a33",i.fillRect(0,0,128,128);for(let o=0;o<8;o++)for(let a=0;a<8;a++){let l=t();i.fillStyle=l<.3?"#ffe2a0":l<.42?"#a8e4ff":l<.48?"#ff9fd8":l<.75?"#3a3562":"#282547",i.fillRect(a*16+3,o*16+3,10,9)}}if(n==="panel")for(let o=0;o<2;o++)for(let a=0;a<2;a++){i.fillStyle=s(215,248),i.fillRect(a*64+2,o*64+2,60,60),i.fillStyle="#8c8c98";for(let[l,c]of[[7,7],[55,7],[7,55],[55,55]])i.fillRect(a*64+l,o*64+c,3,3)}let r=new ss(e);return r.wrapS=r.wrapT=mi,r.colorSpace=ke,r.anisotropy=4,r}function Xc(n,t,e={}){let{basic:i,...s}=e,r=i?new Fe({map:n}):new Wn({map:n,...s});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_INSTANCING
 vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)), qq = position * sc;
 vMapUv = (abs(normal.y) > .9 ? qq.xz : abs(normal.x) > .5 ? qq.zy : qq.xy) / ${t.toFixed(1)};
#endif`)},r.customProgramCacheKey=()=>"bld"+t+!!i,r}var _1=[["KOPI","#ffb13a"],["BAKSO","#ff4f6a"],["SATE","#ff7a2a"],["MARTABAK","#ffe14a"],["NASI GORENG","#4fe08a"],["WARUNG 24 JAM","#4fd8ff"],["ES TEH","#5ff0d0"],["KARAOKE","#ff5fc4"],["PULSA","#8a7bff"],["BATIK","#ff9a4a"],["JAMU","#9be04a"],["BUBUR AYAM","#ffd35a"],["TOKO MAJU","#ff6a8a"],["BENGKEL","#6ab4ff"],[">>>","#c8f23a"],["GRUMBLE GP","#c8f23a"]];function v1(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle",_1.forEach(([i,s],r)=>{let o=r%4*256,a=(r>>2)*128;t.save(),t.beginPath(),t.rect(o,a,256,128),t.clip(),t.fillStyle="#1a1030",t.fillRect(o,a,256,128),t.shadowColor=s,t.shadowBlur=16,t.strokeStyle=s,t.lineWidth=6,t.beginPath(),t.roundRect(o+11,a+11,234,106,16),t.stroke();let l=66;do t.font=`${l-=3}px "Titan One",Arial Black,sans-serif`;while(t.measureText(i).width>200);t.fillStyle=s,t.fillText(i,o+128,a+68),t.shadowBlur=0,t.fillStyle="#ffffffb0",t.fillText(i,o+128,a+68),t.fillStyle=s+"90",t.fillText(i,o+128,a+68),t.restore()});let e=new ss(n);return e.colorSpace=ke,e.anisotropy=4,e}function y1(n){let t=new fn(1,1),e=new Float32Array(n.length*4),i=v1(),s=new Fe({map:i}),r=new _n(t,s,n.length);return n.forEach((o,a)=>{r.setMatrixAt(a,o.m),e.set([o.t%4/4,1-((o.t>>2)+1)/4,.25,.25],a*4)}),t.setAttribute("aUv",new Qn(e,4)),s.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("void main() {",`attribute vec4 aUv;
void main() {`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = aUv.xy + uv * aUv.zw;`)},s.customProgramCacheKey=()=>"sign",r.userData={sign:i,all:n.length,low:n.filter(o=>o.low).length,cast:!1},r.computeBoundingSphere(),r}var Pe=(n,t)=>t[n()*t.length|0],Le=(n,t,e)=>t+n()*(e-t),Xe=(n,t,e,i,s,r,o,a,l=0)=>{let c=l?{ry:Math.PI/2}:{};n("box","trim",t,e-.12,i,s+.24,r+.24,.1,a,c),n("box","glow",l?t+l*.04:t,e,l?i:i+.04,s,r,.1,o,c)},M1=[{wall:["plank",3],roof:["tile",3],n:30,gap:[3.5,8],minY:-2.4,small(n,t){let e=Le(t,5.5,8),i=Le(t,4.8,6),s=Le(t,2.7,3.2),r=1.1,o=Pe(t,[16748410,7327944,16765803,9418992,16034244,16773330]),a=16775402,l=Pe(t,[14835786,4169640,13209418,4945080]),c=t()<.3;for(let f of[-1,0,1])for(let u of[-1,1])n("tube","trim",f*(e/2-.3),-4,u*(i/2-.3),.34,5.1,.34,9069112);n("box","wall",0,r-.1,.8,e+.8,.25,i+2.2,13081186),n("box","wall",0,r,0,e,s,i,o);let h=r+s;if(c){n("box","wall",0,h,-.3,e*.72,2.5,i*.8,a);for(let f of[-1,1])Xe(n,f*e*.17,h+.8,i*.4-.3,.9,1,9428210,o);h+=2.5}t()<.6?n("gable","roof",0,h,c?-.3:0,(c?e*.72:e)+1,1.9,(c?i*.8:i)+1.4,l):n("pyr","roof",0,h,c?-.3:0,(c?e*.72:e)+1.4,2.4,(c?i*.8:i)+1.4,14267750),n("box","trim",-e*.28,r,i/2+.02,1.1,2.1,.12,l),Xe(n,e*.17,r+.95,i/2+.02,e*.36,1.15,9428210,a),Xe(n,e/2+.02,r+1,0,1.3,1.1,9428210,a,1),Xe(n,-e/2-.02,r+1,0,1.3,1.1,9428210,a,-1);for(let f=0;f<6;f++)n("box","trim",e*.17+(f-2.5)*e*.075,r+2.35,i/2+.62,e*.075,.07,1.35,f%2?a:l,{rx:.32,hi:1});for(let f of[-1,1])n("tube","trim",f*(e/2+.2),r,i/2+1.7,.12,1,.12,a,{hi:1});return n("box","trim",e*.3,r+.95,i/2+1.7,e*.45,.1,.1,a,{hi:1}),{w:e+1,d:i+3}},size:[9,9],big(n){for(let t=0;t<6;t++)n("taper","trim",0,t*3.2-1,0,5.4-t*.55,3.22,5.4-t*.55,t%2?15026253:16777215);n("tube","trim",0,18.2,0,4,.4,4,3818070),n("tube","glow",0,18.6,0,1.9,1.8,1.9,16773800),n("cone","trim",0,20.4,0,3,1.8,3,15026253),n("box","trim",0,.3,2.6,1.3,2.4,.5,3818070);for(let[t,e]of[[6,2.12],[11,1.75]])n("box","glow",0,t,e,.8,1.2,.4,9428210)},bigSize:[8,8],bigN:1},{wall:["plaster",4],roof:["tile",3],n:38,gap:[2.6,6],minY:-99,small(n,t){if(t()<.22){n("box","wall",0,0,0,4.6,.6,5.4,6249592),n("box","wall",0,.6,-.5,3.6,2.8,3.8,8683936);for(let d of[-1.6,-.65,.65,1.6])n("tube","trim",d,.6,2,.38,2.8,.38,10131382);return n("box","wall",0,3.4,0,4.4,.35,5,7170696),n("gable","roof",0,3.75,0,5,1.3,4.4,5723258,{ry:Math.PI/2}),n("box","glow",0,.6,1.42,1.1,1.9,.06,7331978),{w:5,d:6}}let e=Le(t,5,7),i=Le(t,5,6),s=2+(t()<.4),r=Pe(t,[10129336,11704980,8884400,11051148]),o=2892344,a=()=>t()<.68?16758861:2959948,l=0,c=e,h=i;for(let u=0;u<s;u++){if(n("box","wall",0,l,0,c,2.8,h,u?r:7038852),n("box","trim",0,l+2.65,0,c+.16,.22,h+.16,o),u){for(let d of[-1,1])n("box","trim",d*(c/2-.12),l,h/2,.24,2.8,.16,o);for(let d of[-1,1])n("box","trim",d*c*.33,l+.15,h/2,.16,2.5,.13,o,{rz:d*.5,hi:1})}for(let d of u?[-.24,.24]:[.24])Xe(n,d*c,l+.95,h/2+.03,.85,1.25,a(),o);for(let d of[-1,1])Xe(n,d*(c/2+.03),l+.95,0,.85,1.25,a(),o,d);u||(n("box","trim",-c*.22,0,h/2+.02,1.25,2.2,.14,4860464),n("box","glow",-c*.22+1,1.8,h/2+.2,.22,.34,.22,16758861,{hi:1})),l+=2.8,c+=.5,h+=.5}let f=t()<.5;return n("gable","roof",0,l,0,(f?h:c)+.7,Le(t,3.6,5),(f?c:h)+1,Pe(t,[4864632,3818608,5911632]),{ry:f?Math.PI/2:0}),f&&Xe(n,0,l+.5,h/2+.05,.7,.9,16758861,o),n("box","wall",c*.3,l+.5,-h*.2,.8,4.2,.8,5591406),n("box","trim",c*.3,l+4.7,-h*.2,1.05,.25,1.05,o,{hi:1}),{w:c,d:h,lean:Le(t,-.045,.045)}},size:[8,8],big(n){n("box","wall",1.5,0,0,13,7,8,8091545),n("gable","roof",1.5,7,0,13.8,5,9.4,4011112),n("box","wall",-7,0,0,5,15,5,8091545),n("box","trim",-7,15,0,5.7,.5,5.7,5723002),n("pyr","roof",-7,15.5,0,5.4,11,5.4,4011112);for(let e=0;e<4;e++){let i=-2.6+e*2.9;n("box","glow",i,2,4.03,1.1,3.6,.08,[16736122,5227519,16763199,8119146][e]),n("box","wall",i+1.45,0,4.4,.7,5.6,.9,7038856)}n("box","trim",-7,0,2.55,2,3.4,.14,4860464),n("box","glow",-7,9.5,2.55,1.4,2.6,.1,16758861)},bigSize:[19,10],bigN:2},{wall:["plank",3],roof:["snow",6],n:32,gap:[3.5,9],minY:-99,small(n,t){let e=Le(t,6.5,9),i=Le(t,6,7),s=Pe(t,[10248760,8211244,12089928]),r=5911840,o=Pe(t,[13124927,4160090,4157360]),a=()=>t()<.75?16765562:10470628,l=2.5,c=2.6;n("box","trim",0,-.2,0,e,l+.2,i,11120057),n("box","wall",0,l,0,e+.5,c,i+.5,s),n("box","trim",0,l-.1,0,e+.65,.22,i+.65,r);let h=Le(t,2.6,3.4),f=l+c;n("gable","wall",0,f,0,i+.5,h*.86,e+.5,s,{ry:Math.PI/2});let u=Math.atan2(h,e/2+.9),d=Math.hypot(h,e/2+.9)+.3;for(let g of[-1,1]){let x=g*(e/4+.45),m=f+h/2-.18;n("box","wall",x,m-.05,0,d,.16,i+2,r,{rz:-g*u}),n("box","roof",x+g*.06,m+.13,0,d,.42,i+2.1,16120575,{rz:-g*u})}n("box","wall",0,l+.1,i/2+.85,e+.4,.16,1.3,r),n("box","trim",0,l+.95,i/2+1.42,e+.4,.13,.13,s,{hi:1});for(let g=0;g<7;g++)n("box","trim",(g/6-.5)*(e+.2),l+.2,i/2+1.42,.13,.8,.1,g%2?o:s,{hi:1});for(let g of[-.28,0,.28])Xe(n,g*e,l+.95,i/2+.28,1,1.15,a(),o);Xe(n,0,f+.55,i/2+.28,.9,.9,16765562,o),n("box","trim",-e*.22,0,i/2+.03,1.2,2.1,.14,r),Xe(n,e*.22,.85,i/2+.03,1.5,1,a(),r);for(let g of[-1,1])Xe(n,g*(e/2+.28),l+.9,0,1.1,1.1,a(),o,g);n("box","trim",e*.26,f+.6,-i*.2,.9,h+.3,.9,9277340),n("box","roof",e*.26,f+h+.9,-i*.2,1.15,.3,1.15,16120575,{hi:1});for(let g=0;g<6;g++)n("tube","trim",e*.38,.15+(g/3|0)*.3,i/2+.25+g%3*.3,.3,.9,.3,12094042,{rz:Math.PI/2,hi:1});return{w:e+1.5,d:i+3}},size:[10,10],big(n){n("gable","wall",0,0,0,11,11.4,12.6,9065520,{ry:Math.PI/2});let t=Math.atan2(12,7),e=Math.hypot(12,7)+.4;for(let i of[-1,1])n("box","roof",i*3.6,6-.25,0,e,.6,13,16120575,{rz:-i*t});n("box","trim",0,0,5.5,9.4,.4,2.4,5911840);for(let[i,s,r,o]of[[-2.6,.7,2.2,2.3],[0,.7,2.2,2.3],[2.6,.7,2.2,2.3],[-1.3,3.6,2.1,2],[1.3,3.6,2.1,2],[0,6.2,1.8,1.9]])Xe(n,i,s,5.54,r,o,16765562,5911840)},bigSize:[14,15],bigN:2},{wall:["panel",4],roof:["panel",3],n:26,gap:[8,30],minY:-1e9,float:1,small(n,t){let e=Le(t,7,10),i=Pe(t,[5763327,16736196,16765503]),s=Pe(t,[5763327,16736196]),r=Pe(t,[14081264,12169952,10466012]);if(n("tube","wall",0,-.8,0,e,.8,e,7169192),n("tube","glow",0,-.5,0,e+.16,.16,e+.16,i),n("cone","wall",0,-.8,0,e*.8,4.4,e*.8,4932484,{rx:Math.PI}),t()<.55){let o=e*.6;n("tube","wall",0,0,0,o,1.5,o,r),n("dome","wall",0,1.5,0,o,o*.46,o,r),n("tube","glow",0,.65,0,o+.08,.5,o+.08,16771496),n("tube","glow",0,1.42,0,o+.14,.12,o+.14,s),n("tube","trim",e*.32,0,e*.2,.2,5,.2,r,{hi:1}),n("dome","trim",e*.32,5,e*.2,1.3,.5,1.3,r,{rx:2.4,hi:1})}else{let o=Le(t,7,12),a=e*.42;n("box","wall",0,0,0,a,o,a,r),n("box","wall",0,o,0,a*.7,1.8,a*.7,9406664),n("box","wall",a*.75,0,0,a*.6,o*.55,a*.7,9406664);for(let l=1.2;l<o-.8;l+=1.7)n("box","glow",0,l,0,a+.06,.42,a+.06,t()<.8?16771496:s);for(let l of[-1,1])n("box","glow",l*a/2,0,a/2,.14,o,.14,i);n("tube","trim",0,o+1.8,0,.14,3,.14,r,{hi:1}),n("dome","glow",0,o+4.7,0,.5,.4,.5,16731992,{hi:1})}return{w:e,d:e}},size:[10,10],big(n){n("tube","wall",0,-1.4,0,20,1.4,20,7169192),n("tube","glow",0,-.8,0,20.3,.22,20.3,16736196),n("cone","wall",0,-1.4,0,16,9,16,4932484,{rx:Math.PI}),n("taper","wall",0,0,0,6,18,6,14081264),n("tube","wall",0,18,0,10,2.2,10,12169952),n("tube","glow",0,18.7,0,10.1,.8,10.1,16771496),n("dome","wall",0,20.2,0,8,3,8,14081264);for(let t of[4,8,12])n("tube","glow",0,t,0,6.05-t*.045,.4,6.05-t*.045,5763327);for(let[t,e]of[[-6.5,3],[6.5,2],[0,-7]])n("tube","wall",t,0,e,4.4,1.2,4.4,12169952),n("dome","wall",t,1.2,e,4.4,1.9,4.4,10466012),n("tube","glow",t,.5,e,4.5,.35,4.5,16771496)},bigSize:[21,21],bigN:2},{wall:["plaster",4],roof:["tile",3],n:84,gap:[2.4,5],minY:-99,even:1,far:60,clear:{x:61,z:203,r:33},small(n,t){let e=[16736196,5232895,16757050,10215498,9075711],i=Pe(t,e),s=t()*14|0;if(t()<.24){let x=Pe(t,[3112928,14700602,3121248]);for(let m of[-2.6,2.6])for(let p of[-1.6,2])n("tube","trim",m,0,p,.12,2.7,.12,12104904);n("box","wall",0,2.75,.2,6,.1,4.6,x,{rx:.12}),n("box","wall",0,0,-1.7,5.4,2.7,.1,x),n("box","trim",0,0,.9,4.4,1.05,.9,14262362),n("box","trim",0,1.05,.9,4.6,.1,1.1,16050904),n("box","glow",0,2.35,.3,3.4,.12,.16,16773312);for(let m of[-1.6,0,1.6])n("tube","trim",m,0,2.5,.5,.5,.5,x,{hi:1});n("sign",s,0,3.35,1.9,3.8,1.5);return}let r=Le(t,5.6,7.4),o=6.4,a=3+(t()*3|0),l=a*2.9,c=Pe(t,[9404336,11569810,8361400,11049600,8037274]),h=2761792,f=o/2;n("box","wall",0,0,0,r,l,o,c),n("box","trim",0,l,0,r+.3,.4,o+.3,h),n("box","glow",0,.25,f+.02,r*.8,2,.08,Pe(t,[16769184,14218495,16763024]));for(let x of[-1,0,1])n("box","trim",x*r*.27,.1,f+.06,.16,2.3,.1,h);n("box","trim",0,2.55,f+.7,r,.14,1.5,i,{rx:.22});for(let x=1;x<a;x++){n("box","trim",0,x*2.9-.1,f,r+.06,.16,.14,h);for(let m of r>6.5?[-.3,0,.3]:[-.24,.24])Xe(n,m*r,x*2.9+.8,f+.02,1.1,1.2,t()<.6?Pe(t,[16767370,16771256,11066623]):3485786,h);t()<.7&&n("box","trim",r*.38,x*2.9+.4,f+.25,.8,.55,.5,14211300,{hi:1})}for(let x of[-1,1])for(let m=1;m<a;m++)Xe(n,x*(r/2+.02),m*2.9+.8,0,1.4,1.1,t()<.5?16767370:3485786,h,x);n("tube","trim",-r*.22,l+.4,-1.2,1.6,1.7,1.6,16747050),n("box","trim",-r*.22,l+.3,-1.2,1.8,.2,1.8,h),n("sign",s,0,4.1,f+.3,Math.min(r*.82,5.4),1.9);let u=6.4+t()*(l-8),d=t()<.5?-1:1,g=t()*14|0;n("box","trim",d*r*.4,u-.9,f+1.25,.16,1.8,2.5,h);for(let x of[-1,1])n("sign",g,d*r*.4+x*.1,u,f+1.25,2.4,1.7,0,{ry:x*Math.PI/2});if(t()<.6)for(let x of[-1,1])n("box","glow",x*r/2,2.9,f+.02,.12,l-2.9,.12,i,{hi:1})},size:[8.4,9.6],big(n,t){let e=Pe(t,[16736196,5232895,16757050]),i=Le(t,10,12),s=Le(t,34,50);n("box","trim",0,0,0,i+1.5,5,i+1.5,3814232),n("box","glow",0,.4,i/2+.8,i*.7,3.6,.1,16770736),n("box","glass",0,5,0,i,s*.6,i,16777215),n("box","glass",0,5+s*.6,0,i*.74,s*.4,i*.74,15261951);for(let r of[5,5+s*.6])n("box","glow",0,r,0,r>6?i*.76:i+.2,.35,r>6?i*.76:i+.2,e);n("tube","trim",0,5+s,0,.4,8,.4,12104904),n("dome","glow",0,13+s,0,.8,.6,.8,16727893),n("sign",15,0,13,i/2+.15,i*.8,4.4)},bigSize:[13,13],bigN:5,sky(n,t){let e=Le(t,12,20),i=Le(t,26,78),s=Pe(t,[16736196,5232895,16757050,9075711]);n("box","glass",0,-1,0,e,i,e*Le(t,.7,1.1),Pe(t,[16777215,14209279,12375295])),t()<.6&&n("box","glass",e*.1,i-1,0,e*.6,i*.22,e*.6,14209279),n("box","glow",0,i-1,0,e+.3,.7,e*.7,s)}},{wall:["plaster",4],roof:["tile",3],n:34,gap:[2.8,9],minY:.4,small(n,t){let e=Pe(t,[10133380,9212024,10920328]),i=6975578,s=6065986,r=t();if(r<.3){n("box","wall",0,0,0,6,1,6,i),n("box","wall",0,1,0,4.6,.9,4.6,e),n("taper","wall",0,1.9,0,3.8,2,3.8,e),n("dome","wall",0,3.9,0,3.2,.7,3.2,e),n("box","wall",0,5.2,0,.9,.7,.9,i),n("cone","trim",0,5.9,0,.7,2.6,.7,e),n("box","trim",0,1.95,2.25,1.6,.14,1.2,s,{hi:1});return}if(r<.62){n("box","wall",0,0,0,7,.7,5.5,i),[-2.6,-.9,.9,2.6].forEach((a,l)=>{let c=2+t()*3.4;n("tube","wall",a,.7,1.4,.9,c,.9,e),c>4&&n("box","wall",a,.7+c,1.4,1.3,.4,1.3,i),n("tube","wall",a,.7,-1.4,.9,4.6,.9,e),l%2&&n("box","trim",a,.7,1.9,1.2,.5,.5,s,{hi:1})}),n("box","wall",0,5.3,-1.4,6.6,.8,1.5,e),n("box","trim",-1.6,4.1,-.6,.5,1.9,.12,s),n("box","trim",1.9,3.7,-.6,.4,2.3,.12,s,{hi:1});return}let o=Le(t,5,6.5);for(let a of[-1,1])for(let l of[-1,1])n("tube","trim",a*o*.42,-3,l*2,.3,5.2,.3,7031344);n("box","wall",0,2,.5,o+.8,.25,6,10122308),n("box","wall",0,2.2,0,o,2.4,4.4,12160341),n("pyr","roof",0,4.5,0,o+2.4,3.4,6.8,13214286),n("box","trim",0,2.2,2.25,1.1,1.9,.1,4861984);for(let a of[-1,1])Xe(n,a*o*.32,2.9,2.24,.8,.8,16767370,7031344);n("box","trim",0,1,3.8,1,.12,2.4,8017462,{rx:.7,hi:1})},size:[7.6,7.6],big(n){for(let i=0;i<5;i++){let s=15-i*2.7,r=i*3.1;if(n("box","wall",0,r,0,s,2.7,s,i%2?10133380:9212024),n("box","trim",0,r+2.7,0,s+.7,.4,s+.7,7304542),i<4)for(let o of[-1,1])for(let a of[-1,1])n("taper","wall",o*(s/2-.7),r+3.1,a*(s/2-.7),1.2,1.1,1.2,10133380),n("cone","trim",o*(s/2-.7),r+4.2,a*(s/2-.7),.8,1.3,.8,7304542)}n("taper","wall",0,15.5,0,3.6,2.6,3.6,10133380),n("cone","trim",0,18.1,0,2.2,5,2.2,7304542);for(let i=0;i<5;i++)n("box","trim",0,i*3.1,7.6-i*1.35,3.4,1.5,1.4,7304542);n("box","glow",0,13,2.2,1.3,1.9,.2,16758861),n("box","trim",4,2.5,6.4,2.2,.3,1.5,6065986),n("box","trim",-3.2,5.6,5.1,1.8,.3,1.3,6065986)},bigSize:[17,17],bigN:2},{wall:["plaster",5],roof:["snow",5],n:40,gap:[2.8,8],minY:.4,small(n,t){let e=Pe(t,[16757714,12579040,16773304,14206207]),i=[16732010,5753087,16765503,9429082];if(t()<.3){let h=Pe(t,[16748478,8378602,16765034]);for(let f of[-1,1])for(let u of[-1,1])n("tube","trim",f*1.6,0,u*1.6,.3,2.2,.3,16777215);n("tube","wall",0,2,0,5,5.5,5,h),n("dome","wall",0,7.5,0,5,1.2,5,16777215);for(let f of[3,5,6.8])n("tube","trim",0,f,0,5.15,.28,5.15,16777215);n("tube","glow",0,3.9,0,5.08,.7,5.08,16774084),n("tube","trim",2.9,0,0,.6,7.6,.6,16732010,{hi:1}),n("box","trim",1.6,7.3,0,2.8,.5,.5,16732010,{hi:1});return}let s=Le(t,5.4,7),r=5.4,o=3.2,a=Pe(t,[12088380,13206858,10839087]);n("box","wall",0,0,0,s,o,r,a),n("gable","wall",0,o,0,r,2.9,s-.1,a,{ry:Math.PI/2});let l=Math.atan2(3.2,s/2+.6),c=Math.hypot(3.2,s/2+.6);for(let h of[-1,1])n("box","roof",h*(s/4+.3),o+1.35,0,c+.3,.5,r+1.1,e,{rz:-h*l});for(let h=0;h<6;h++)n("dome","trim",(h/5-.5)*(s+.6),o+.32-Math.abs(h/5-.5)*.6+2.6*(1-Math.abs(h/5-.5)*2),r/2+.5,.5,.3,.5,i[h%4],{hi:1});for(let h of[-1,1]){for(let f=0;f<5;f++)n("tube","trim",h*(s/2+.05),f*.64,r/2+.1,.46,.65,.46,f%2?16732010:16777215);Xe(n,h*s*.28,1.2,r/2+.02,1.1,1.1,16773304,16777215)}n("box","trim",0,0,r/2+.03,1.2,2.1,.14,8011554),n("dome","trim",0,2.1,r/2+.03,1.2,.5,.3,16777215),Xe(n,0,o+.7,r/2+.02,.9,.9,16773304,16777215),n("box","wall",s*.28,o+1,-r*.2,.9,2.8,.9,16748478)},size:[8.4,7.6],big(n){n("taper","wall",0,0,0,10,9,10,14722140);for(let t=0;t<3;t++)n("tube","trim",0,1.5+t*2.8,0,10.1-t*.5,.3,10.1-t*.5,12877884);n("tube","trim",0,9,0,11,1.2,11,16770232),[[11,5,16757714],[9,4.4,16773316],[6.6,3.8,12579040]].reduce((t,[e,i,s])=>(n("dome","wall",0,t,0,e,i/1.4,e,s),t+i*.62),10),n("dome","trim",0,19,0,1.8,1.6,1.8,15216719),n("box","trim",2.4,15,1,.7,7,.7,12877884,{rz:-.35}),n("box","glow",0,.1,4.9,2.2,3.4,.5,16773304)},bigSize:[12,12],bigN:2},{wall:["plaster",4],roof:["tile",3],n:34,gap:[7,30],minY:-1e9,float:1,small(n,t){let e=Le(t,8.5,11);n("tube","trim",0,-.7,0,e,.7,e,7522394),n("cone","wall",0,-.7,0,e*.96,e*.75,e*.96,9400402,{rx:Math.PI});let i=(l,c,h)=>{n("tube","trim",l,0,c,.4*h,1.8*h,.4*h,9068348),n("dome","trim",l,1.5*h,c,2.6*h,1.3*h,2.6*h,5616978),n("dome","trim",l,2.8*h,c,1.7*h,.8*h,1.7*h,7524456,{hi:1})};if(t()<.3){i(-1.6,.6,1.3),i(1.7,-.9,1),i(.7,2,.8);return}let r=Pe(t,[16774368,16769476,15134975]),o=Pe(t,[15032394,4884184,15769658]),a=Le(t,3.6,4.6);n("box","wall",.4,0,-.4,a,2.4,3.4,r),n("gable","roof",.4,2.4,-.4,a+.7,1.9,4.2,o),n("box","trim",-.4,0,1.32,.9,1.7,.1,8014380),Xe(n,1.2,.8,1.32,.9,.9,10476789,16777215),n("box","wall",1.4,2.9,-.8,.6,1.6,.6,14272696,{hi:1}),i(-2.6,-1,1);for(let l of[-1.6,2.6])n("dome","trim",l,0,2.4,.8,.5,.8,Pe(t,[16744360,16767055,13011967]),{hi:1})},size:[10.5,10.5],big(n){n("tube","trim",0,-1,0,17,1,17,7522394),n("cone","wall",0,-1,0,16.4,13,16.4,9400402,{rx:Math.PI}),n("taper","wall",0,0,0,5.4,11,5.4,16774368),n("tube","trim",0,4,0,5.3,.35,5.3,4884184),n("cone","roof",0,11,0,5.8,3.6,5.8,15032394),n("box","trim",0,0,2.5,1.4,2.4,.5,8014380),Xe(n,0,6,2.42,1,1.2,10476789,16777215),n("tube","trim",0,9.6,1.6,.6,2,.6,8014380,{rx:Math.PI/2});for(let[t,e]of[[-5.5,1],[5.2,-2],[4.4,4.2]])n("tube","trim",t,0,e,.5,2,.5,9068348),n("dome","trim",t,1.7,e,3.2,1.7,3.2,5616978)},bigSize:[17,17],bigN:3}];function au(n,t,e,i,s,r,o,a){let l=M1[n],c=t.n,h=[...l.clear?[l.clear]:[],...t.d.mass?t.massSpots():[]],f={},u=new ie,d=new ie,g=new D,x=new Qe,m=new tn,p=new D,b=new It,v=[],_=R=>(H,V,X,q,W,st,J,ct,_t,at={})=>{if(H==="sign"){d.compose(g.set(X,q,W),x.setFromEuler(m.set(0,_t?.ry||(_t===void 0?0:at.ry)||0,0)),p.set(st,J,1)),v.push({m:u.clone().multiply(d),t:V,low:R});return}d.compose(g.set(X,q,W),x.setFromEuler(m.set(at.rx||0,at.ry||0,at.rz||0)),p.set(st,J,ct)),(f[H+"|"+V]||=[]).push({m:u.clone().multiply(d),col:_t,low:R&&!at.hi})},F=R=>{for(let H=-16;H<=16;H+=4)if(t.tun[t.w(R+H)])return 1;return 0},A=(R,H,V,X,q)=>{let W=t.at(R,H*(r+V+q/2)),st=-H*t.rx[t.w(R)],J=-H*t.rz[t.w(R)],ct=Math.atan2(st,J),_t=Math.hypot(X,q)/2;if(F(R)||o&&Math.hypot(W.x-o.x,W.z-o.z)<o.R+_t||h.some(ft=>Math.hypot(ft.x-W.x,ft.z-W.z)<ft.r+_t-1))return null;let at=1e9,Ht=-1e9,fe=Math.cos(ct),Q=Math.sin(ct);for(let ft of[-1,0,1])for(let Pt of[-1,0,1]){let pt=ft*X/2,zt=Pt*q/2,Yt=W.x+pt*fe+zt*Q,Xt=W.z-pt*Q+zt*fe;if(t.dist(Yt,Xt)<r+(l.float?5:2))return null;if(!l.float){let ce=i(Yt,Xt);at=Math.min(at,ce),Ht=Math.max(Ht,ce)}}if(l.float)Ht=W.y+Le(e,-3,.5),at=Ht;else if(Ht-at>5||at<l.minY)return null;return{x:W.x,z:W.z,y:Ht,lo:at,ry:ct,r:_t}},L=(R,H,V,X,q)=>{R.lean||=0,u.compose(g.set(R.x,R.y,R.z),x.setFromEuler(m.set(0,R.ry,R.lean,"YXZ")),p.set(1,1,1)),m.order="XYZ";let W=_(V);H(W,e),!l.float&&n&&R.y-R.lo>.1&&W("box","trim",0,R.lo-R.y-1,0,X*.8,R.y-R.lo+1.02,q*.72,n===1?5591406:9277340),h.push(R)};for(let R=0,H=0;R<400&&H<l.bigN;R++){let V=A(e()*c|0,e()<.5?-1:1,l.float?16+e()*20:5+e()*6,...l.bigSize);V&&(V.big=1,L(V,l.big,!0,...l.bigSize),H++)}let U=0;for(let R=0;R<1500&&U<l.n;R++){let H=e()*c|0,V=e()<.5?-1:1;if(!l.float&&!l.even&&s(H/26+V*9+50,3)<.42)continue;let X=A(H,V,l.gap[0]+e()*e()*(l.gap[1]-l.gap[0]),...l.size);X&&(n===1&&(X.lean=Le(e,-.04,.04)),L(X,l.small,U%5<3,...l.size),U++)}for(let R=0,H=0;l.far&&R<900&&H<l.far;R++){let V=e()*c|0,X=e()<.5?-1:1,q=t.at(V,X*(r+34+e()*110)),W=13;t.dist(q.x,q.z)<r+30||h.some(st=>Math.hypot(st.x-q.x,st.z-q.z)<st.r+W)||(L({x:q.x,z:q.z,y:1,lo:1,ry:e()<.5?0:.4,r:W},l.sky,H%5<3),H++)}let w={wall:Xc(Wc(l.wall[0],e),l.wall[1]),roof:Xc(Wc(l.roof[0],e),l.roof[1]),glass:l.far?Xc(Wc("glass",e),19,{basic:1}):null,trim:new Wn,glow:new Fe},M=[];for(let R in f){let[H,V]=R.split("|"),X=f[R].sort((W,st)=>st.low-W.low),q=new _n(x1[H](),w[V],X.length);X.forEach((W,st)=>{q.setMatrixAt(st,W.m),q.setColorAt(st,b.set(W.col))}),q.receiveShadow=V!=="glow",q.computeBoundingSphere(),q.userData={all:X.length,low:X.filter(W=>W.low).length,glass:V==="glass",cast:V==="wall"||V==="roof"},a.add(q),M.push(q)}if(v.length){let R=y1(v.sort((H,V)=>V.low-H.low));a.add(R),M.push(R)}return{plots:h,mills:h.filter(R=>R.big),meshes:M,count:U+l.bigN}}var Zn;function b1(){if(Zn)return Zn;let n=256,t=new Uint8Array(n*n*4),e=(s,r,o)=>{s=(s%o+o)%o,r=(r%o+o)%o;let a=Math.imul(s+7,374761393)+Math.imul(r+13,668265263)+o|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},i=(s,r,o)=>{s*=o/n,r*=o/n;let a=Math.floor(s),l=Math.floor(r),c=s-a,h=r-l,f=c*c*(3-2*c),u=h*h*(3-2*h),d=(g,x,m)=>g+(x-g)*m;return d(d(e(a,l,o),e(a+1,l,o),f),d(e(a,l+1,o),e(a+1,l+1,o),f),u)};for(let s=0;s<n;s++)for(let r=0;r<n;r++){let o=(s*n+r)*4;t[o]=255*(i(r,s,5)*.55+i(r,s,11)*.3+i(r,s,23)*.15),t[o+1]=255*i(r+90,s,32),t[o+2]=255*i(r,s+90,32),t[o+3]=255}return Zn=new Ir(t,n,n),Zn.wrapS=Zn.wrapT=mi,Zn.generateMipmaps=!0,Zn.minFilter=Vn,Zn.magFilter=Dn,Zn.anisotropy=4,Zn.needsUpdate=!0,Zn}var S1=[{damp:.15,pud:.85,power:1.15,amb:[.8,.8,.78],roof:9057296},{damp:.6,pud:.4,power:1.9,amb:[.36,.33,.62],roof:2891856},{damp:.2,pud:.8,power:1.1,amb:[.72,.76,.85],roof:6078698},{damp:.85,pud:.15,power:1.05,amb:[.62,.58,.85],roof:0},{damp:.7,pud:.3,power:1.75,amb:[.42,.32,.6],roof:0},{damp:.22,pud:.78,power:1.1,amb:[.62,.72,.5],roof:2764824},{damp:.45,pud:.45,power:1.05,amb:[.86,.7,.78],roof:16751300},{damp:.15,pud:.75,power:1.1,amb:[.8,.86,.9],roof:0}],lu=`uniform sampler2D uMask; uniform vec3 uWet;
float puddle(vec2 p) { return smoothstep(.45, .6, texture2D(uMask, p / 41.).r * .7 + texture2D(uMask, p.yx / 17. + .37).r * .3); }
float shine(float c) { float k = 1. - clamp(c, 0., 1.); return .1 + .9 * k * k * k; }`;function cu(n,t){let e=S1[n];return{uMask:{value:b1()},uEnv:{value:t},uWet:{value:new D(e.damp,e.pud,e.power)},uRoof:{value:new It(e.roof)},uAmb:{value:new D(...e.amb)}}}function pa(n,t,e=0){let i={...t,uWet:{value:t.uWet.value.clone()}};return i.uWet.value.x+=e,n.stencilWrite=!0,n.stencilRef=1,n.stencilZPass=Gf,n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("void main() {",`attribute float cover; varying float vCover; varying vec3 vW, vN;
void main() {
 vCover = cover; vW = position; vN = normal;`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying float vCover; varying vec3 vW, vN; uniform samplerCube uEnv; uniform vec3 uRoof;
${lu}
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
 float pud = puddle(vW.xz), wet = clamp(uWet.x + uWet.y * pud, 0., 1.); diffuseColor.rgb *= 1. - .4 * wet;`).replace("#include <specularmap_fragment>","float specularStrength = wet;").replace("#include <opaque_fragment>",`vec3 V = normalize(cameraPosition - vW), N = normalize(normalize(vN) + vec3(texture2D(uMask, vW.xz / 7.).g - .5, 0., texture2D(uMask, vW.xz / 7.).b - .5) * mix(.1, .02, pud)), rf = reflect(-V, N); rf.y = abs(rf.y);
 vec3 sky = mix(textureLod(uEnv, rf, mix(5., 1.5, pud)).rgb, uRoof, vCover);
 outgoingLight = mix(outgoingLight, sky, clamp(shine(dot(N, V)) * wet * uWet.z, 0., .8));
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"wet"+n.type,n}function hu(n,t,e={}){return new Ge({transparent:!0,depthWrite:!1,depthFunc:Tr,side:je,fog:!0,...e,stencilWrite:!0,stencilRef:1,stencilFunc:Wf,stencilZPass:Hf,uniforms:{...zr.clone(wt.fog),...n,uY:{value:0},uGlow:{value:t}},vertexShader:`varying vec3 vP, vC; varying float vY; uniform float uY;
#include <fog_pars_vertex>
#ifdef USE_INSTANCING
 attribute float aY;
#endif
#ifdef SIGN
 attribute vec4 aUv; varying vec2 vUv2;
#endif
void main() { vec4 p = vec4(position, 1.); vec3 n = normal; vC = vec3(1.); vY = uY;
#ifdef SIGN
 vUv2 = aUv.xy + uv * aUv.zw;
#endif

#ifdef USE_INSTANCING
 p = instanceMatrix * p; n = mat3(instanceMatrix) * n; vY = aY;
#endif
#ifdef USE_INSTANCING_COLOR
 vC *= instanceColor;
#endif
#ifdef USE_COLOR
 vC *= color;
#endif
 p = modelMatrix * p; n = normalize(mat3(modelMatrix) * n); vC *= .75 + .25 * abs(n.x) - .2 * n.y; vP = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec3 vP, vC; varying float vY; uniform vec3 uAmb; uniform float uGlow;
#include <fog_pars_fragment>
${lu}
#ifdef SIGN
 varying vec2 vUv2; uniform sampler2D uSign;
#endif
void main() { float down = vY - vP.y; if (down < 0.) discard; vec3 d = vP - cameraPosition; vec2 road = cameraPosition.xz + d.xz * (vY - cameraPosition.y) / d.y; // the spot of road we look at
 float wet = clamp(uWet.x + uWet.y * puddle(road), 0., 1.), a = clamp(shine(-normalize(d).y) * wet * uWet.z * (1. + uGlow * .8) * 1.25, 0., .85) * exp(-down * mix(.07, .035, uGlow));
 a *= mix(1., smoothstep(.2, .75, texture2D(uMask, road * vec2(.33, .33)).g), .25 + .6 * uGlow); // ripples break the image up
#ifdef USE_FOG
 a *= 1. - smoothstep(fogNear, fogFar, vFogDepth);
#endif
 if (a < .015) discard; vec3 col = vC;
#ifdef SIGN
 col *= texture2D(uSign, vUv2).rgb; a *= .35 + .65 * smoothstep(.05, .5, max(col.r, max(col.g, col.b)));
#endif
 gl_FragColor = vec4(col * mix(uAmb, vec3(1.), uGlow), a);
#include <colorspace_fragment>
}`})}function fu(n,t,e,i,s){let r=new ie,o=new It,a=new ie,l=new ie().makeScale(1,2.2,1).setPosition(0,-.5,0),c=[],h=[],f=[],u=[],d=r.elements;for(let m=0;m<n.count;m++){n.getMatrixAt(m,r);let p=1e9,b=0,v=1e9;for(let _=0;_<t.n;_+=3){let F=(d[12]-t.x[_])**2+(d[14]-t.z[_])**2,A=F+(d[13]-t.y[_])**2*4;A<p&&(p=A,b=t.y[_],v=F)}v>s*s||(i&&n.instanceColor&&!n.userData.sign&&r.multiply(l),u.push(m),c.push(r.clone().premultiply(a.makeScale(1,-1,1).setPosition(0,2*b,0))),h.push(b),n.instanceColor&&(n.getColorAt(m,o),f.push(o.r,o.g,o.b)))}if(!c.length)return null;let g=n.geometry.clone();g.setAttribute("aY",new Qn(new Float32Array(h),1));let x=new _n(g,hu(e,i,{vertexColors:!!g.attributes.color,...n.userData.sign?{defines:{SIGN:1}}:{}}),c.length);if(c.forEach((m,p)=>x.setMatrixAt(p,m)),f.length&&(x.instanceColor=new Qn(new Float32Array(f),3)),n.userData.sign){x.material.uniforms.uSign={value:n.userData.sign};let m=n.geometry.attributes.aUv,p=new Float32Array(u.length*4);u.forEach((b,v)=>{for(let _=0;_<4;_++)p[v*4+_]=m.array[b*4+_]}),g.setAttribute("aUv",new Qn(p,4))}return x.renderOrder=i?-3:-2,x.computeBoundingSphere(),x.userData={all:c.length,low:i?c.length:0,cast:!1},x}var Yc=new Map;function uu(n){if(!Yc.has(n.id)){let e=new Bt,i=n.kart;e.b(1.5,.42,2.7,i,0,.6,.1).b(1.55,.1,.44,n.col,0,1.22,-1.4).b(1,.7,.2,i,0,1,-.78),e.add(new vn(.6,9,6),n.col,0,1.2,-.1).add(new vn(.6,9,6),n.col,0,2,-.05);for(let[s,r]of[[-.92,1.12],[.92,1.12],[-.95,-1.05],[.95,-1.05]])e.add(new cn(.44,.44,.36,9),1315610,s,.43,r,0,0,Math.PI/2);for(let s of[-1,1])e.b(.34,.16,.1,16722490,s*.6,.5,-1.62).b(.22,.22,.1,16774079,s*.36,.6,1.8);Yc.set(n.id,e.geos().lit)}let t=new me(Yc.get(n.id));return t.renderOrder=-4,t.visible=!1,t.scale.y=-1,t}var du=n=>hu(n,0,{vertexColors:!0});var w1=()=>new Ge({transparent:!0,depthWrite:!1,blending:es,fog:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:zr.clone(wt.fog),vertexShader:`varying vec2 vU; varying vec3 vC;
#include <fog_pars_vertex>
void main() { vU = position.xz; vC = instanceColor; vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec2 vU; varying vec3 vC;
#include <fog_pars_fragment>
void main() { float g = max(0., 1. - length(vU)); g *= g * (3. - 2. * g);
#ifdef USE_FOG
 g *= 1. - smoothstep(fogNear, fogFar, vFogDepth);
#endif
 gl_FragColor = vec4(vC * g, 1.);
#include <colorspace_fragment>
}`}),T1=()=>new fn(2,2).rotateX(-Math.PI/2),Zc=new D,pu=new D,$c=new D,mu=new ie,Jc=new It,qc=class{constructor(t){let e=T1(),i=this.mesh=new _n(e,w1(),t);i.setColorAt(0,Jc.set(0)),i.count=0,i.renderOrder=-6,i.frustumCulled=!1,this.max=t}put(t,e,i,s,r,o,a,l,c){let h=this.mesh,f=h.count;f>=this.max||c<.01||(h.count++,$c.set(Math.sin(s),r,Math.cos(s)).normalize(),Zc.set(Math.cos(s),0,-Math.sin(s)),pu.crossVectors($c,Zc),mu.makeBasis(Zc.multiplyScalar(o),pu,$c.multiplyScalar(a)).setPosition(t,e+.07,i),h.setMatrixAt(f,mu),h.setColorAt(f,Jc.set(l).multiplyScalar(c)))}flush(){let t=this.mesh;t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0,t.visible=t.count>0}},E1=(n,t)=>(n.y[n.w(t+2)]-n.y[n.w(t-2)])/(4*n.st),Kc=(n,t)=>{let e=0;for(let i=-4;i<=4;i++)e+=n.tun[n.w(t+i)];return e/9},jc={value:600},ma=class{constructor(t){this.tr=t,this.pools=[],this.halos=[]}pool(t,e,i,s,r=.5,o=1){this.pools.push([this.tr.w(Math.round(t)),e,i,s,r,o])}halo(t,e,i,s,r,o=.5){this.halos.push([t,e,i,s,r,o])}build(t){let e=this.tr,i=new D;if(this.pools.length){let s=new qc(this.pools.length);for(let[r,o,a,l,c,h]of this.pools)e.at(r,o,0,i),s.put(i.x,i.y,i.z,e.head(r),E1(e,r),a,a*h,l,c);s.flush(),t.add(s.mesh)}if(this.halos.length){let s=this.halos.length,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s),l=new be;this.halos.forEach(([h,f,u,d,g,x],m)=>{r.set([h,f,u],m*3),Jc.set(g).multiplyScalar(x).toArray(o,m*3),a[m]=d}),l.setAttribute("position",new ye(r,3)),l.setAttribute("col",new ye(o,3)),l.setAttribute("size",new ye(a,1));let c=new Hs(l,new Ge({transparent:!0,depthWrite:!1,blending:es,uniforms:{h:jc},vertexShader:"attribute vec3 col; attribute float size; uniform float h; varying vec3 c; void main() { vec4 m = modelViewMatrix * vec4(position, 1.); float d = -m.z; c = col * smoothstep(3., 14., d) * (1. - smoothstep(90., 260., d)); gl_Position = projectionMatrix * m; gl_PointSize = min(size * h / max(.1, d), 200.); }",fragmentShader:`varying vec3 c; void main() { float g = max(0., 1. - 2. * length(gl_PointCoord - .5)); gl_FragColor = vec4(c * g * g, 1.);
#include <colorspace_fragment>
}`}));c.frustumCulled=!1,t.add(c)}}};var Ye=(n,t,e)=>n+(t-n)*e,th=(n,t,e)=>n<t?t:n>e?e:n,ze=(n,t,e)=>(e=th((e-n)/(t-n),0,1),e*e*(3-2*e)),kr=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Qc=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ye(Ye(kr(e,i),kr(e+1,i),o),Ye(kr(e,i+1),kr(e+1,i+1),o),a)},$n=(n,t)=>Qc(n,t)*.55+Qc(n*2.1,t*2.1)*.3+Qc(n*4.3,t*4.3)*.15,hs=[{name:"Coconut Caldera",blurb:"Sandy bends, crabs and a road through a live volcano",c1:"#0f9fc0",c2:"#ffd86b",pts:[[0,3,0],[0,3,70],[10,3,130],[60,4,165],[115,6,140],[125,9,85],[165,14,50],[225,18,60],[265,18,110],[320,12,120],[345,7,65],[310,4,10],[240,3,-20],[215,3,-75],[150,3,-105],[90,3,-70],[50,3,-95],[10,3,-70]],hw:7.5,sh:5,mount:{x:245,z:85,R:98,H:100,y0:-4},tunnel:"lava",ramps:[.905],pads:[.2,.43,.7],items:[.09,.3,.55,.78],movers:{kind:"crab",at:[.13,.66,.84],amp:5.5,sp:1.1},sky:{top:1406934,hor:11134709,bot:3121092,sun:[.35,.55,.6],sunC:16774864,sunR:.035,cloud:1},fog:[11134709,120,520],sunI:2.6,hemi:[14217983,14267002,1.6],sunCol:16773327,music:{bpm:138,root:60,minor:0,ch:[0,5,3,4],wave:"triangle"}},{name:"Moonfang Keep",blurb:"Graveyard lanes, drifting ghosts and the great hall",c1:"#3a2a78",c2:"#ffb648",pts:[[0,6,0],[0,6,80],[-20,6,140],[-80,8,165],[-130,12,130],[-120,15,75],[-165,18,40],[-225,18,60],[-270,16,20],[-255,12,-45],[-195,9,-60],[-180,6,-120],[-120,5,-150],[-60,5,-165],[-10,6,-130],[0,6,-60]],hw:7,sh:3,hall:[.335,.47],ramps:[.62],pads:[.12,.53,.8],items:[.07,.28,.5,.74],movers:{kind:"ghost",at:[.17,.4,.69,.87],amp:5,sp:.9},sky:{top:723502,hor:4930438,bot:1709112,sun:[-.45,.38,.8],sunC:16643026,sunR:.17,star:1,moon:1,cloud:.45},fog:[4010354,60,360],sunI:1.6,hemi:[9078496,3812432,1.6],sunCol:12372991,music:{bpm:126,root:57,minor:1,ch:[0,5,3,4],wave:"square"}},{name:"Frostbeard Pass",blurb:"A climb to the summit and a slippery ice cave",c1:"#2f7fd8",c2:"#e9f8ff",pts:[[0,4,0],[0,4,75],[30,6,130],[90,12,145],[130,18,105],[105,24,55],[140,30,10],[200,32,20],[240,30,70],[300,24,85],[350,16,50],[340,10,-15],[285,6,-40],[250,4,-95],[185,4,-120],[130,4,-80],[80,4,-60],[50,4,-110],[10,4,-95]],hw:7,sh:4.5,mount:{x:212,z:48,R:84,H:125,y0:0},tunnel:"ice",ramps:[.6],pads:[.15,.5,.72],items:[.1,.28,.53,.8],movers:{kind:"snowball",at:[.23,.67,.86],amp:5,sp:1.2},sky:{top:2056128,hor:16767432,bot:13625079,sun:[.6,.3,-.5],sunC:16773341,sunR:.04,cloud:.7,aurora:1},fog:[14673653,110,480],sunI:2.1,hemi:[15004159,10467037,1.7],sunCol:16769732,music:{bpm:144,root:62,minor:0,ch:[0,4,5,3],wave:"triangle"}},{name:"Starfall Circuit",blurb:"Open edges, low gravity and one very big jump",c1:"#17164a",c2:"#ff5fc4",pts:[[0,20,0],[0,20,90],[30,22,150],[95,28,170],[150,36,130],[140,44,70],[80,50,40],[10,54,45],[-60,52,60],[-120,44,30],[-130,34,-35],[-110,28,-100],[-60,22,-145],[-10,20,-125],[0,20,-60]],hw:7.5,sh:1.2,space:1,grav:19,ramps:[.49],gap:[.4995,.5125],open:[[.02,.11],[.34,.43],[.5125,.56],[.69,.76],[.93,.98]],pads:[.17,.478,.66,.86],items:[.08,.27,.44,.72],movers:{kind:"meteor",at:[.23,.6,.82],amp:5,sp:1},sky:{top:460576,hor:1709136,bot:328986,sun:[.5,.25,.7],sunC:12577279,sunR:.05,star:1.6,neb:1},fog:[1183546,200,900],sunI:2.2,hemi:[12170495,5913226,1.8],sunCol:16777215,music:{bpm:150,root:57,minor:1,ch:[0,3,6,4],wave:"sawtooth"}},{name:"Neon Jakarta",blurb:"Wet avenues, a big roundabout, a flyover and wandering bajaj",c1:"#6a2372",c2:"#ffb13a",pts:[[0,2,0],[0,2,75],[0,2,150],[12,2,200],[28,2,236],[62,2,250],[96,2,236],[110,2,200],[112,2,150],[138,2,108],[182,2,92],[214,2,52],[204,2,2],[162,2.6,-20],[114,5,8],[62,10,46],[0,12,64],[-60,12,62],[-108,8,28],[-122,3,-34],[-86,2,-84],[-32,2,-104],[-2,2,-62]],hw:7.5,sh:3,city:1,ramps:[.673],pads:[.09,.39,.84],items:[.055,.29,.5,.78],movers:{kind:"bajaj",at:[.105,.315,.62,.88],amp:5,sp:.8},sky:{top:1313844,hor:7614588,bot:2757700,sun:[-.5,.5,.7],sunC:15260927,sunR:.045,star:.5,moon:1,cloud:.8},fog:[4858466,70,420],sunI:1.3,hemi:[10783984,5910608,1.75],sunCol:12891391,music:{bpm:134,root:57,scale:[0,1,3,6,7,8,10],ch:[0,4,2,4],wave:"triangle"}},{name:"Tangled Temple",blurb:"Rolling boulders, a rope bridge and a road through a lost temple",c1:"#1f6b3a",c2:"#ffd35a",pts:[[0,6,0],[0,6,80],[20,7,135],[68,9,160],[116,12,138],[134,14,88],[172,15,50],[230,15,40],[284,14,34],[314,12,4],[312,11,-46],[276,12,-80],[216,14,-88],[130,14,-94],[74,12,-98],[30,9,-102],[4,7,-76],[0,6,-38]],hw:7,sh:3,hall:[.378,.458],mass:1,bridge:[.672,.758],ramps:[.045],pads:[.02,.35,.6],items:[.1,.3,.54,.82],movers:{kind:"boulder2",at:[.17,.5,.87],amp:4.8,sp:1},water:[-1.2,"#1f8f86","#8fe6cf"],river:[[118,-420],[172,-92],[205,-20]],sky:{top:2852536,hor:14873280,bot:5212762,sun:[.5,.6,.35],sunC:16773824,sunR:.035,cloud:.9},fog:[12903092,90,430],sunI:2.4,hemi:[14874328,6978116,1.6],sunCol:16772804,inside:[16767136,6710842,1.9],music:{bpm:128,root:55,scale:[0,2,3,5,7,9,10],ch:[0,3,0,6],wave:"square"}},{name:"Gumdrop Works",blurb:"Chocolate sea, conveyor belts, rolling donuts and crates to smash",c1:"#e2558f",c2:"#fff0a8",pts:[[0,3,0],[0,3,70],[-25,3,122],[-78,4,138],[-120,6,104],[-118,9,52],[-152,11,16],[-210,11,8],[-268,11,2],[-306,9,-34],[-298,7,-86],[-250,5,-112],[-202,5,-88],[-156,6,-66],[-112,6,-92],[-70,5,-126],[-22,3,-116],[0,3,-62]],hw:7.5,sh:3.5,hall:[.356,.448],mass:2,belt:[.362,.44],ramps:[.915],pads:[.09,.364,.405,.66],wide:[1,2],items:[.05,.27,.53,.8],crates:[.165,.335,.49,.7,.86],movers:{kind:"donut",at:[.21,.59,.76],amp:5,sp:1.05},water:[0,"#84492c","#c08552"],sky:{top:8370420,hor:16768236,bot:14256808,sun:[-.4,.6,.5],sunC:16774880,sunR:.04,cloud:1},fog:[16768236,110,480],sunI:2.1,hemi:[16773368,15771832,1.7],sunCol:16773852,inside:[16770288,16751296,2.2],music:{bpm:152,root:60,minor:0,ch:[0,3,4,0],wave:"square"}},{name:"Windmill Isles",blurb:"Floating islands, turning windmills and two leaps between the clouds",c1:"#2b7fd8",c2:"#c8f07a",pts:[[0,30,0],[0,30,85],[24,33,145],[82,38,168],[138,44,142],[154,48,86],[134,51,28],[156,49,-30],[212,45,-44],[268,41,-34],[306,38,-78],[282,36,-134],[222,35,-152],[150,34,-154],[78,32,-154],[20,31,-138],[0,30,-82]],hw:7.5,sh:3,isles:1,grav:19,ramps:[],jumps:[.69,.78],open:[[.095,.13],[.4,.45],[.865,.9]],pads:[.04,.34,.6],items:[.075,.28,.53,.84],movers:{kind:"stormlet",at:[.2,.46,.93],amp:5,sp:.85},sky:{top:2784994,hor:13824255,bot:16055295,sun:[.45,.5,.6],sunC:16776166,sunR:.04,cloud:1},fog:[14217727,160,640],sunI:2.5,hemi:[15136511,12900588,1.8],sunCol:16774362,music:{bpm:140,root:62,minor:0,ch:[0,5,3,4],wave:"triangle"}}],Qs=class{constructor(t){this.d=t,this.hw=t.hw,this.sh=t.sh;let e=new Lr(t.pts.map(a=>new D(...a)),!0,"centripetal");e.arcLengthDivisions=3e3,this.L=e.getLength();let i=this.n=Math.round(this.L/2);this.st=this.L/i;let s=e.getSpacedPoints(i);for(let a of["x","y","z","tx","tz","rx","rz","cv"])this[a]=new Float32Array(i);for(let a of["tun","open","gap","brg","alt"])this[a]=new Uint8Array(i);for(let a=0;a<i;a++)this.x[a]=s[a].x,this.y[a]=s[a].y,this.z[a]=s[a].z;for(let a=0;a<i;a++){let l=(a+i-1)%i,c=(a+1)%i,h=this.x[c]-this.x[l],f=this.z[c]-this.z[l],u=Math.hypot(h,f);this.tx[a]=h/u,this.tz[a]=f/u,this.rx[a]=-f/u,this.rz[a]=h/u}for(let a=0;a<i;a++){let l=(a+4)%i,c=(a+i-4)%i;this.cv[a]=(this.tx[c]*this.rx[l]+this.tz[c]*this.rz[l])/(8*this.st)*-1}let r=a=>Math.round(a*i)%i,o=(a,[l,c])=>{for(let h=r(l);h!==r(c);h=(h+1)%i)a[h]=1};if(t.mount)for(let a=0;a<i;a++){let l=t.mount;Math.hypot(this.x[a]-l.x,this.z[a]-l.z)<this.mr((this.y[a]+6-l.y0)/l.H)+5&&(this.tun[a]=1)}t.hall&&o(this.tun,t.hall),t.gap&&o(this.gap,t.gap),(t.open||[]).forEach(a=>o(this.open,a)),t.bridge&&(o(this.brg,t.bridge),o(this.alt,t.bridge)),t.belt&&o(this.alt,t.belt),this.ramps=t.ramps.map(a=>({s:r(a)*this.st,len:9,h:2.3})),this.pads=t.pads.map((a,l)=>({i:r(a),lat:[-3,3,0][l%3]})),t.gap&&(this.pads[1].wide=1),(t.wide||[]).forEach(a=>this.pads[a].wide=1);for(let a of t.jumps||[]){let l=r(a);this.ramps.push({s:l*this.st,len:9,h:2.3}),this.pads.push({i:l-6,lat:0,wide:1});for(let c=5;c<11;c++)this.gap[l+c]=1}}massSpots(){let[t,e]=this.d.hall.map(s=>Math.round(s*this.n)),i=[];for(let s=t-6;s<=e+6;s+=8)i.push({x:this.x[s],z:this.z[s],r:27});return i}mr(t){return this.d.mount.R*(.17+.83*Math.pow(th(1-t,0,1),1.45))}w(t){return(t%this.n+this.n)%this.n}project(t,e=9){let i=1e9,s=t.i;for(let l=-e;l<=e;l++){let c=this.w(t.i+l),h=t.x-this.x[c],f=t.z-this.z[c],u=h*h+f*f;u<i&&(i=u,s=c)}t.i=s;let r=t.x-this.x[s],o=t.z-this.z[s],a=r*this.tx[s]+o*this.tz[s];return t.lat=r*this.rx[s]+o*this.rz[s],t.s=s*this.st+a,t}yAt(t){let e=t/this.st,i=Math.floor(e),s=e-i;return Ye(this.y[this.w(i)],this.y[this.w(i+1)],s)}ground(t,e){let i=this.yAt(t);for(let s of this.ramps){let r=t-s.s;r>0&&r<s.len&&(i+=r/s.len*s.h)}return this.gap[e]?-1e3:i}at(t,e,i=0,s=new D){return t=this.w(t),s.set(this.x[t]+this.rx[t]*e,this.y[t]+i,this.z[t]+this.rz[t]*e)}head(t){return t=this.w(t),Math.atan2(this.tx[t],this.tz[t])}dist(t,e){let i=1e9;for(let s=0;s<this.n;s+=2){let r=t-this.x[s],o=e-this.z[s],a=r*r+o*o;a<i&&(i=a)}return Math.sqrt(i)}};function en(n,t,e=()=>!0,i=8,s=8){let r=t.length,o=[],a=[],l=[],c=[0];for(let f=1;f<r;f++)c[f]=c[f-1]+Math.hypot(t[f][0]-t[f-1][0],t[f][1]-t[f-1][1]);for(let f=0;f<=n.n;f++){let u=f%n.n;for(let d=0;d<r;d++)o.push(n.x[u]+n.rx[u]*t[d][0],n.y[u]+t[d][1],n.z[u]+n.rz[u]*t[d][0]),a.push(c[d]/i,f*n.st/s)}for(let f=0;f<n.n;f++)if(e(f))for(let u=0;u<r-1;u++){let d=f*r+u,g=d+1,x=d+r,m=x+1;l.push(d,g,x,g,m,x)}let h=new be;return h.setAttribute("position",new ee(o,3)),h.setAttribute("uv",new ee(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function dn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ss(i);return s.wrapS=s.wrapT=mi,s.colorSpace=ke,s.anisotropy=8,s}var ki=(n,t,e,i,s,r,o,a)=>{for(let l=0;l<s;l++){n.fillStyle=i[l%i.length];let c=r+a()*(o-r);n.beginPath(),n.ellipse(a()*t,a()*e,c*.8,c*.5,a()*3,0,7),n.fill()}},nn={road(n,t){return dn(512,512,(e,i,s)=>{if(n===5){e.fillStyle="#6f6a4c",e.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=-1;o<7;o++){let a=128+t()*34|0;e.fillStyle=`rgb(${a},${a-4},${a-34})`,e.beginPath(),e.roundRect(o*85+r%2*42+4,r*64+4,77-t()*12,56,12),e.fill()}ki(e,i,s,["#6d9a48","#58843a","#8a8462"],420,3,11,t)}if(n===6){e.fillStyle="#e9b877",e.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=0;o<8;o++)e.fillStyle="#d79f5b",e.fillRect(o*64+7,r*64+7,50,50),e.fillStyle="#e2ae6b",e.fillRect(o*64+13,r*64+13,44,44);for(let r=0;r<150;r++)e.save(),e.translate(t()*i,t()*s),e.rotate(t()*3),e.fillStyle=["#ff5f9a","#57c8ff","#fff4c0","#8fe05a"][r%4],e.fillRect(-8,-2.5,16,5),e.restore()}if(n===7){e.fillStyle="#a8bcd6",e.fillRect(0,0,i,s);for(let r=0;r<16;r++)for(let o=-1;o<9;o++){let a=t()*22|0;e.fillStyle=`rgb(${188+a},${204+a},${222+a})`,e.beginPath(),e.roundRect(o*64+r%2*32+2,r*32+2,60,28,6),e.fill()}}if(n==="plank"){e.fillStyle="#5f4128",e.fillRect(0,0,i,s);for(let r=0;r<16;r++){e.fillStyle=["#a87a48","#97693b","#b58754"][r%3],e.fillRect(4+t()*8,r*32+3,i-16,25),e.fillStyle="#6b4728";for(let o of[70,440])e.fillRect(o,r*32+8,7,14)}}if(n==="belt"){e.fillStyle="#5a4668",e.fillRect(0,0,i,s);for(let r=0;r<8;r++)e.fillStyle=r%2?"#665076":"#544061",e.fillRect(0,r*64,i,60);e.fillStyle="#ffd95a";for(let r of[60,316])for(let o of[128,384])e.beginPath(),e.moveTo(o-60,r+90),e.lineTo(o,r+30),e.lineTo(o+60,r+90),e.lineTo(o+60,r+120),e.lineTo(o,r+60),e.lineTo(o-60,r+120),e.fill();e.fillStyle="#ff8fbe",e.fillRect(0,0,14,s),e.fillRect(i-14,0,14,s)}if(n===0){e.fillStyle="#c79a5e",e.fillRect(0,0,i,s);for(let r=0;r<16;r++){e.fillStyle=r%2?"#cfa367":"#bd8f54",e.fillRect(0,r*32,i,30),e.fillStyle="#8f683a",e.fillRect(0,r*32+29,i,3);let o=t()*i;e.fillRect(o,r*32,3,30)}ki(e,i,s,["#e2bb80","#a67b45"],600,2,6,t)}if(n===1){e.fillStyle="#4a4560",e.fillRect(0,0,i,s);for(let r=0;r<12;r++)for(let o=-1;o<9;o++){let a=78+t()*34|0;e.fillStyle=`rgb(${a},${a-4},${a+26})`,e.beginPath(),e.roundRect(o*64+r%2*32+3,r*42.67+3,58,37,9),e.fill()}}if(n===2){e.fillStyle="#8fa3bd",e.fillRect(0,0,i,s),ki(e,i,s,["#a9bdd4","#7d92ae","#dfeaf5"],2600,2,7,t);for(let r of[120,210,300,390])e.fillStyle="#e9f3fb55",e.fillRect(r,0,30,s)}if(n===3){e.fillStyle="#241c66",e.fillRect(0,0,i,s);let r=["#2fd3ff","#7a5cff","#ff5fc4","#7a5cff"];for(let o=0;o<4;o++)for(let a=0;a<4;a++)e.fillStyle=(a+o)%2?"#2d2380":"#352a94",e.fillRect(a*128+4,o*128+4,120,120),e.strokeStyle=r[(a+o)%4],e.lineWidth=4,e.strokeRect(a*128+5,o*128+5,118,118);e.fillStyle="#ffffff";for(let o=0;o<40;o++)e.fillRect(t()*i,t()*s,3,3)}if(n===4){e.fillStyle="#4c4a5e",e.fillRect(0,0,i,s),ki(e,i,s,["#5a586e","#403e50","#666480"],2200,1,4,t),e.fillStyle="#ffc63a";for(let r of[44,458])e.fillRect(r,0,9,s);e.fillStyle="#f2f0ff";for(let r of[176,326])e.fillRect(r,40,9,210)}n<3&&(e.fillStyle=["#fff3d8","#cfc7f2","#ffffff"][n],e.globalAlpha=.75,e.fillRect(250,60,12,200),e.globalAlpha=1)})},kerb(n,t){return dn(8,64,e=>{e.fillStyle=n,e.fillRect(0,0,8,32),e.fillStyle=t,e.fillRect(0,32,8,32)})},side(n,t){return dn(256,256,(e,i,s)=>{let r=[["#f2d79a","#e6c583","#fff0c4"],["#3f4a3f","#34402f","#55604a"],["#f3f9ff","#dbe9f7","#ffffff"],["#ff5fc4","#ff8fd8","#ff5fc4"],["#6e6684","#625a78","#7a7292"],["#6a9a44","#588638","#86ac54"],["#ffc2dc","#ffb0d0","#fff0f6"],["#7ccc5e","#6abc50","#94da74"]][n];e.fillStyle=r[0],e.fillRect(0,0,i,s),ki(e,i,s,r,1200,2,8,t)})},liquid(n,t){let e=new It(n),i=new It(t),s=[e,i].map(r=>r.getRGB({},ke));return dn(256,256,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<a;c++)for(let h=0;h<o;h++){let f=(p,b)=>Math.abs($n(p/34+9,b/34)-.5),u=h/o,d=c/a,g=Ye(Ye(f(h,c),f(h-o,c),u),Ye(f(h,c-a),f(h-o,c-a),u),d),x=1-ze(0,.07,g),m=(c*o+h)*4;["r","g","b"].forEach((p,b)=>l.data[m+b]=255*Ye(s[0][p],s[1][p],x)),l.data[m+3]=255}r.putImageData(l,0,0)})},clouds(){return dn(512,512,(n,t,e)=>{let i=ei(9);n.fillStyle="#cfe6fa",n.fillRect(0,0,t,e);for(let s=0;s<260;s++){let r=i()*t,o=i()*e,a=20+i()*50;for(let[l,c]of[[0,0],[t,0],[-t,0],[0,e],[0,-e]]){let h=n.createRadialGradient(r+l,o+c,0,r+l,o+c,a);h.addColorStop(0,"#ffffffb0"),h.addColorStop(1,"#ffffff00"),n.fillStyle=h,n.fillRect(r+l-a,o+c-a,a*2,a*2)}}})},lava(){return dn(256,256,(n,t,e)=>{let i=n.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=(u,d)=>$n(u/28,d/28),a=r/t,l=s/e,c=Ye(Ye(o(r,s),o(r-t,s),a),Ye(o(r,s-e),o(r-t,s-e),a),l),h=ze(.42,.6,c),f=(s*t+r)*4;i.data[f]=255-h*150,i.data[f+1]=190-h*175-c*40,i.data[f+2]=40-h*25,i.data[f+3]=255}n.putImageData(i,0,0)})},water(){return dn(256,256,(n,t,e)=>{let i=n.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=(u,d)=>Math.abs($n(u/34+9,d/34)-.5),a=r/t,l=s/e,c=Ye(Ye(o(r,s),o(r-t,s),a),Ye(o(r,s-e),o(r-t,s-e),a),l),h=1-ze(0,.05,c),f=(s*t+r)*4;i.data[f]=22+h*150,i.data[f+1]=172+h*70,i.data[f+2]=200+h*45,i.data[f+3]=255}n.putImageData(i,0,0)})},wall(n,t){return dn(256,128,(e,i,s)=>{if(n===0)for(let r=0;r<8;r++)e.fillStyle=r%2?"#e0b45c":"#cf9c42",e.fillRect(0,r*16,i,15),e.fillStyle="#8a6124",e.fillRect(0,r*16+14,i,2),e.fillRect(r%2*90+40,r*16,5,14);else if(n===1){e.fillStyle="#3b3650",e.fillRect(0,0,i,s);for(let r=0;r<4;r++)for(let o=-1;o<5;o++){let a=92+t()*28|0;e.fillStyle=`rgb(${a},${a-5},${a+28})`,e.fillRect(o*64+r%2*32+2,r*32+2,60,28)}}else if(n===2)e.fillStyle="#cfe4f7",e.fillRect(0,0,i,s),ki(e,i,s,["#ffffff","#b8d3ec"],500,3,12,t);else if(n===5){e.fillStyle="#4c5238",e.fillRect(0,0,i,s);for(let r=0;r<4;r++)for(let o=-1;o<5;o++){let a=122+t()*30|0;e.fillStyle=`rgb(${a},${a+4},${a-24})`,e.fillRect(o*64+r%2*32+2,r*32+2,60,28)}ki(e,i,s,["#5f9040","#78a850"],70,5,16,t)}else if(n===6){e.fillStyle="#ffffff",e.fillRect(0,0,i,s),e.fillStyle="#ff7fa8";for(let r=-2;r<5;r++)e.beginPath(),e.moveTo(r*64,s),e.lineTo(r*64+32,s),e.lineTo(r*64+96,0),e.lineTo(r*64+64,0),e.fill()}else if(n===7){e.fillStyle="#7ab0d8",e.fillRect(0,0,i,s);for(let r=0;r<8;r++)e.fillStyle=r%2?"#ffffff":"#eef5ff",e.fillRect(r*32+4,0,24,s);e.fillStyle="#dce8f6",e.fillRect(0,26,i,14),e.fillRect(0,86,i,14)}else if(n==="tiles")for(let r=0;r<4;r++)for(let o=0;o<8;o++)e.fillStyle=(o+r)%2?"#ffd3e4":"#fff2e4",e.fillRect(o*32,r*32,31,31);else if(n===4){e.fillStyle="#8f88a8",e.fillRect(0,0,i,s),ki(e,i,s,["#9a94b2","#837c9c"],300,2,8,t);for(let r=-1;r<5;r++)e.fillStyle=r%2?"#ff8a2a":"#f4f2ff",e.beginPath(),e.moveTo(r*64,78),e.lineTo(r*64+64,78),e.lineTo(r*64+100,118),e.lineTo(r*64+36,118),e.fill()}else e.fillStyle="#57f0ff",e.fillRect(0,0,i,s),e.fillStyle="#ffffff",e.fillRect(0,50,i,28)})},ice(){return dn(512,512,(n,t,e)=>{n.fillStyle="#58b7e6",n.fillRect(0,0,t,e);let i=ei(4);for(let s=0;s<90;s++){n.fillStyle=["#7fd0f2","#48a5da","#a6e4fa","#3f97cf"][s%4],n.globalAlpha=.55,n.beginPath();let r=i()*t,o=i()*e;for(let a=0;a<5;a++)n.lineTo(r+(i()-.5)*130,o+(i()-.5)*130);n.fill()}n.globalAlpha=.8,n.strokeStyle="#e2f8ff";for(let s=0;s<26;s++){n.lineWidth=1+i()*2,n.beginPath();let r=i()*t,o=i()*e;n.moveTo(r,o);for(let a=0;a<4;a++)n.lineTo(r+=(i()-.5)*90,o+=(i()-.5)*90);n.stroke()}})},rockT(){return dn(256,256,(n,t,e)=>{let i=ei(5);n.fillStyle="#4c3230",n.fillRect(0,0,t,e);for(let s=0;s<70;s++){n.fillStyle=["#5e3f39","#3f2827","#6e4a40"][s%3],n.beginPath();let r=i()*t,o=i()*e;for(let a=0;a<5;a++)n.lineTo(r+(i()-.5)*90,o+(i()-.5)*70);n.fill()}n.strokeStyle="#ff7a24",n.lineWidth=3;for(let s=0;s<5;s++){n.beginPath();let r=i()*t,o=i()*e;n.moveTo(r,o);for(let a=0;a<5;a++)n.lineTo(r+=(i()-.5)*60,o+=i()*30);n.stroke()}})},checker(){return dn(256,32,n=>{for(let t=0;t<16;t++)for(let e=0;e<2;e++)n.fillStyle=(t+e)%2?"#fff":"#17101f",n.fillRect(t*16,e*16,16,16)})},pad(){return dn(128,128,n=>{n.fillStyle="#ff3f7a",n.fillRect(0,0,128,128),n.strokeStyle="#ffe84d",n.lineWidth=20;for(let t of[10,74])n.beginPath(),n.moveTo(14,t+50),n.lineTo(64,t),n.lineTo(114,t+50),n.stroke()})}};function A1(n,t){let e=c=>new It(c),i={top:{value:e(t.top)},hor:{value:e(t.hor)},bot:{value:e(t.bot)},sunC:{value:e(t.sunC)},sun:{value:new D(...t.sun).normalize()},sunR:{value:t.sunR},cloud:{value:t.cloud||0},star:{value:t.star||0},moon:{value:t.moon||0},aur:{value:t.aurora||0},neb:{value:t.neb||0}},s=new Ge({side:an,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,hor,bot,sunC,sun;uniform float sunR,cloud,star,moon,aur,neb;
float h(vec3 a){a=fract(a*.3183+.1);a*=17.;return fract(a.x*a.y*a.z*(a.x+a.y+a.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 x){return n(x)*.5+n(x*2.03)*.25+n(x*4.1)*.125+n(x*8.3)*.0625+n(x*16.1)*.03;}
void main(){vec3 d=normalize(p);float y=d.y;vec3 c=y>0.?mix(hor,top,pow(y,.55)):mix(hor,bot,min(1.,-y*4.));
if(neb>0.){float a=fb(d*2.4+3.),b=fb(d*3.1+9.);c+=vec3(.75,.12,.55)*smoothstep(.45,.75,a)*1.1+vec3(.08,.4,.8)*smoothstep(.48,.78,b);}
if(star>0.){vec3 g=d*95.,i=floor(g);float r=h(i);if(r>.975)c+=vec3(1.,.95,.9)*(1.-smoothstep(.0,.45,length(fract(g)-.5)))*star*(neb>0.?1.:smoothstep(-.02,.25,y));}
float a=acos(clamp(dot(d,sun),-1.,1.));
c+=sunC*exp(-a*(moon>0.?5.:7.))*.45;
if(a<sunR){vec3 m=sunC;if(moon>0.)m*=.78+.3*smoothstep(.35,.6,fb(d*14.))-.25*smoothstep(sunR*.7,sunR,a);c=mix(c,m,(1.-smoothstep(sunR*.97,sunR,a)));}
if(cloud>0.&&y>.0){vec3 q=vec3(d.xz/(y+.12)*1.1,1.7);float k=smoothstep(.47,.7,fb(q))*smoothstep(0.,.14,y)*cloud;float l=fb(q+vec3(.12,.1,0.));vec3 cc=moon>0.?mix(vec3(.1,.08,.25),vec3(.4,.36,.65),l):mix(vec3(1.),hor*.82,smoothstep(.4,.75,l));c=mix(c,cc,k*.92);}
if(aur>0.&&y>.05){float w=d.x*2.2+fb(vec3(d.xz*2.,1.))*2.4;float b=pow(max(0.,sin(w*2.4+y*2.)),7.)*smoothstep(.12,.32,y)*(1.-smoothstep(.4,.95,y));c+=mix(vec3(.1,.95,.55),vec3(.55,.3,1.),y*1.3)*b*.55;}
gl_FragColor=vec4(c,1.);}`}),r=new me(new vn(10,40,24),s),o=new Cr(1024,{type:ls,generateMipmaps:!0,minFilter:Vn}),a=new Ar(.1,50,o),l=new is;return l.add(r),a.update(n,l),r.geometry.dispose(),s.dispose(),o}function gu(n,t){let e=hs[n],i=new Qs(e),s=ei(77+n*13),r=new Je,o=[],a=e.hw+e.sh,l=i.n,c=[],h=T=>(c.push(T),T),f=(T,P,N={})=>{let C=new me(T,P);return C.receiveShadow=N.rec??!0,C.castShadow=!!N.cast,r.add(C),C},u=T=>new Wn(T),d=T=>!i.gap[T],g=h(A1(t,e.sky)),x=T=>i.tun[T],m=cu(n,g.texture),p=new ma(i),b=T=>Kc(i,T),v=T=>{let P=T.attributes.position.count/(l+1),N=new Float32Array(P*(l+1));for(let C=0;C<=l;C++)N.fill(b(C%l),C*P,(C+1)*P);return T.setAttribute("cover",new ye(N,1)),T},_=e.space||e.isles,F=(T,P)=>{let N=1e9;for(let C=1;C<e.river.length;C++){let[G,K]=e.river[C-1],[j,nt]=e.river[C],ot=th(((T-G)*(j-G)+(P-K)*(nt-K))/((j-G)**2+(nt-K)**2),0,1);N=Math.min(N,Math.hypot(T-G-ot*(j-G),P-K-ot*(nt-K)))}return N},A=e.mount,L=(T,P)=>{if(e.city)return[1.2,i.dist(T,P)];let N=0,C=0,G=1e9,K=0;for(let mt=0;mt<l;mt+=3){if(i.brg[mt])continue;let tt=T-i.x[mt],jt=P-i.z[mt],Ut=tt*tt+jt*jt;Ut<G&&(G=Ut,K=i.y[mt]);let Nt=1/(Ut*Ut*Ut+1e3);N+=Nt,C+=Nt*i.y[mt]}let j=Math.sqrt(G),nt=Ye(K,C/N,ze(a,a+12,j)),ot=$n(T/60+40,P/60+40),yt=n===0||n===6?-5+ot*3:n===1?1+ot*9+ze(60,170,j)*ot*45:2+ot*20+ze(50,170,j)*ot*90;n===5&&(yt=5+ot*14+ze(50,170,j)*ot*60,yt=Ye(-7,yt,ze(12,46,F(T,P))));let ut=ze(a+1,a+(n?34:42),j);return[Ye(nt-.7,yt,ut)+(j>a+3?($n(T/9,P/9)-.5)*1.6*Math.min(1,(j-a)/12):0),j]};if(!_){let T=1e9,P=-1e9,N=1e9,C=-1e9;for(let tt=0;tt<l;tt++)T=Math.min(T,i.x[tt]),P=Math.max(P,i.x[tt]),N=Math.min(N,i.z[tt]),C=Math.max(C,i.z[tt]);let G=n&&n!==6?170:70,K=e.city?60:130,j=e.city?60:120;T-=G,P+=G,N-=G,C+=G;let nt=new fn(P-T,C-N,K,j);nt.rotateX(-Math.PI/2),nt.translate((T+P)/2,0,(N+C)/2);let ot=nt.attributes.position,yt=new Float32Array(ot.count*3),ut=new It,mt=new It;for(let tt=0;tt<ot.count;tt++){let jt=ot.getX(tt),Ut=ot.getZ(tt),[Nt,Ve]=L(jt,Ut),Me=$n(jt/22,Ut/22);ot.setY(tt,Nt),n===0&&(ut.set(15783318),Nt>2.3&&Ve>a+4&&ut.lerp(mt.set(Me>.5?5221957:6733644),ze(2.3,4,Nt)),Nt<.3&&ut.lerp(mt.set(5884356),ze(.3,-3,Nt))),n===1&&ut.set(4018752).lerp(mt.set(2830149),Me).lerp(mt.set(5064032),ze(18,40,Nt)),n===2&&ut.set(16251903).lerp(mt.set(12900848),Me*.9).lerp(mt.set(8359854),ze(.56,.66,$n(jt/15+5,Ut/15))*ze(24,50,Nt)),n===5&&(ut.set(5940548).lerp(mt.set(3111484),Me).lerp(mt.set(8358506),ze(26,46,Nt)),Nt<1.6&&ut.lerp(mt.set(9401416),ze(1.6,-1,Nt))),n===6&&(ut.set(16760794).lerp(mt.set(12907234),ze(.46,.56,$n(jt/26+3,Ut/26))),Nt<.9&&ut.lerp(mt.set(9392176),ze(.9,-.4,Nt))),e.city&&ut.set(4012112).lerp(mt.set(2894404),Me),ut.toArray(yt,tt*3)}if(nt.setAttribute("color",new ye(yt,3)),nt.computeVertexNormals(),f(nt,u({vertexColors:!0,flatShading:n===2})),e.water){let[tt,jt,Ut]=e.water,Nt=nn.liquid(jt,Ut);Nt.repeat.set(70,70),f(new fn(2600,2600).rotateX(-Math.PI/2),new Rn({map:Nt,transparent:!0,opacity:n===6?1:.9,shininess:90,specular:8943462})).position.set(0,tt,0),o.push((Me,wn)=>{Nt.offset.x=wn*.006})}if(n===0){let tt=nn.water();tt.repeat.set(70,70);let jt=f(new fn(2600,2600).rotateX(-Math.PI/2),new Rn({map:tt,transparent:!0,opacity:.86,shininess:90,specular:8956603}));jt.position.set(170,.1,20),o.push((Ut,Nt)=>{tt.offset.x=Nt*.012,tt.offset.y=Math.sin(Nt*.3)*.03,jt.position.y=.1+Math.sin(Nt*.8)*.12})}}let U=(T,P)=>_?0:L(T,P)[0];if(e.isles){let T=nn.clouds();T.repeat.set(16,16),f(new fn(3200,3200).rotateX(-Math.PI/2),new Fe({map:T}),{rec:!1}).position.set(100,2,0)}let w=e.tunnel==="ice",M=nn.road(n,s),R=pa(new Rn({map:M,shininess:240,specular:e.space?4473958:5591626,...e.space?{emissive:16777215,emissiveMap:M,emissiveIntensity:.55}:{}}),m);if(M.repeat.set(16/(2*e.hw),1),f(v(en(i,[[-e.hw,0],[-e.hw/3,.02],[e.hw/3,.02],[e.hw,0]],T=>d(T)&&!(w&&x(T))&&!i.alt[T],16,16)),R).renderOrder=5,e.bridge||e.belt){let T=nn.road(e.bridge?"plank":"belt",s),P=e.bridge?a:e.hw;T.repeat.set(16/(2*P),1),f(v(en(i,[[-P,0],[0,.02],[P,0]],N=>i.alt[N],16,e.bridge?9:14)),pa(new Rn({map:T,shininess:200,specular:4473146}),m)).renderOrder=5,e.belt&&o.push((N,C)=>T.offset.y=-C*.7%1)}w&&(f(v(en(i,[[-e.hw,0],[e.hw,0]],x,14,14)),pa(new Rn({map:nn.ice(),shininess:260,specular:4479082}),m,.6)).renderOrder=5);let H=nn.kerb(...[["#ff4f58","#ffffff"],["#6b4fd0","#d8cfff"],["#e23b4e","#ffffff"],["#ff5fc4","#57f0ff"],["#f4f2ff","#24202f"],["#e8d9a0","#4f7a3a"],["#ff5f8a","#ffffff"],["#5aa8ea","#ffffff"]][n]),V=e.space?new Fe({map:H}):u({map:H});for(let T of[-1,1])f(en(i,T<0?[[-e.hw-.1,.04],[-e.hw+.8,.05]]:[[e.hw-.8,.05],[e.hw+.1,.04]],P=>d(P)&&!i.brg[P],1,5),V);if(!_&&!e.city){let T=u({map:nn.side(n,s)}),P=e.tunnel==="lava"?nn.lava():null;for(let N of[-1,1]){let C=[[e.hw,-.02],[a,-.02],[a+3,-2.2]].map(([G,K])=>[G*N,K]);N<0&&C.reverse(),f(en(i,C,G=>!(P&&x(G))&&!i.brg[G],9,9),T),P&&f(en(i,C,x,9,9),new Fe({map:P}))}if(P){o.push((C,G)=>P.offset.y=G*.06);let N=new Fe({map:dn(64,4,(C,G,K)=>{let j=C.createLinearGradient(0,0,G,0);j.addColorStop(0,"#000"),j.addColorStop(1,"#e0560f"),C.fillStyle=j,C.fillRect(0,0,G,K)}),blending:es,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});for(let C of[-1,1]){let K=en(i,C<0?[[-e.hw,.06],[-e.hw+5.5,.06]]:[[e.hw-5.5,.06],[e.hw,.06]],x,5.5,8);if(C<0){let j=K.attributes.uv;for(let nt=0;nt<j.count;nt++)j.setX(nt,1-j.getX(nt))}N.map.wrapS=ui,f(K,N,{rec:!1}).renderOrder=-6}}}else if(e.isles){let T=u({map:nn.side(n,s)});for(let P of[-1,1]){let N=[[e.hw*P,-.02],[a*P,-.02]];P<0&&N.reverse(),f(en(i,N,d,7,7),T)}f(en(i,[[a+.4,.02],[a+.1,-1.2],[5,-2.4],[-5,-2.4],[-a-.1,-1.2],[-a-.4,.02]],d,8,8),u({color:10123864}))}else if(e.city){let T=u({map:nn.side(n,s)});for(let N of[-1,1]){let C=[[e.hw*N,-.02],[a*N,-.02]];N<0&&C.reverse(),f(en(i,C,()=>!0,5,5),T)}f(en(i,[[a+.2,.02],[a,-1.2],[4,-1.9],[-4,-1.9],[-a,-1.2],[-a-.2,.02]],()=>!0,8,8),u({color:6972548}));let P=new Bt;for(let N=0;N<l;N+=11)if(i.y[N]>4.6){let C=1;for(let j=0;j<l;j+=2)Math.abs(i.y[j]-i.y[N])>4&&Math.hypot(i.x[j]-i.x[N],i.z[j]-i.z[N])<a+4&&(C=0);if(!C)continue;let G=i.y[N]-1.7,K=i.head(N);P.c(1.5,1.7,G,8025236,i.x[N],G/2,i.z[N],0,0,0,10).b(a*1.7,1.2,2.4,8748960,i.x[N],G-.3,i.z[N],0,K,0)}r.add(P.mesh(le.matte));for(let N of[-1,1]){let C=[[a+.1,1.16],[a+.3,1.16]].map(([G,K])=>[G*N,K]);N<0&&C.reverse(),f(en(i,C,()=>!0,1,4),new Fe({color:N<0?16736196:5232895}),{rec:!1})}}else f(en(i,[[a,.02],[a-.3,-1.4],[3,-2.4],[-3,-2.4],[-a+.3,-1.4],[-a,.02]],d,8,8),u({color:3813263,emissive:1708624}));let X=nn.wall(n,s),q=e.space?new Fe({map:X}):u({map:X,side:je}),W=[1,1.5,1.3,.9,1.1,1.3,1.1,1][n],st=[.4,.8,1.4,.3,.4,.8,.7,.25][n];for(let T of[-1,1]){let P=[[a,e.space?.3:-.2],[a+(n===2?.5:0),W],[a+st,W],[a+st+(n===2?.8:0),e.space?.3:-1.4]].map(([N,C])=>[N*T,C]);T<0&&P.reverse(),f(en(i,P,N=>!x(N)&&!i.open[N]&&d(N)&&!i.brg[N],4,6),q,{cast:!e.space})}if(e.bridge){let T=u({color:13214824});for(let N of[-1,1])for(let C of[.75,1.45]){let G=[[a-.05,C],[a+.12,C+.14],[a+.12,C-.02]].map(([K,j])=>[K*N,j]);N>0&&G.reverse(),f(en(i,[...G,G[0]],K=>i.brg[K],1,4),T,{cast:!0})}let P=new Bt;for(let N=0,C=0;N<l;N++)if(i.brg[N]){let G=i.head(N);for(let K of[-1,1]){let j=i.at(N,K*a);if(C%4===0&&P.c(.16,.2,2.4,8016432,j.x,j.y+.6,j.z,0,0,0,6),!i.brg[i.w(N-1)]||!i.brg[i.w(N+1)]){let nt=i.at(N,K*(a+1.4));P.b(2.4,9,2.4,9212024,nt.x,nt.y+1,nt.z,0,G,0).b(3,.7,3,6975578,nt.x,nt.y+5.6,nt.z,0,G,0).c(0,1.5,2,9212024,nt.x,nt.y+6.9,nt.z,0,G+Math.PI/4,0,4)}}if(C%3===0){let K=i.at(N,0,-.35);P.b(a*2,.3,.4,7030568,K.x,K.y,K.z,0,G,0)}C++}r.add(P.mesh(le.matte))}let J=[];for(let T=0;T<l;T++)if(x(T)&&!x(i.w(T-1))){let P=T;for(;x(P%l);)P++;J.push([T,P])}let ct=!!e.hall,_t=n===5?{tex:5,em:2041364,port:9212024,pil:8751728,win:[9429082,16763199,9429082,16763199],fl:16757050,pw:.32}:n===6?{tex:"tiles",em:6959176,port:16751812,pil:16777215,win:[16736138,5753087,16765503,9429082],fl:16767136,pw:.12}:{tex:1,em:2759999,port:7301772,pil:8222620,win:[16736122,5227519,16763199,8119146],fl:16757050},at=a+.5,Ht=ct?15:12;if(J.length){let T=[];if(ct)T.push([at,-.3],[at,9],[at*.72,12.6],[0,Ht],[-at*.72,12.6],[-at,9],[-at,-.3]);else for(let G=0;G<=14;G++){let K=G/14*Math.PI;T.push([Math.cos(K)*at,Math.pow(Math.sin(K),.8)*Ht-.3])}let P=ct?nn.wall(_t.tex,s):w?nn.ice():nn.rockT();if(f(en(i,T,x,ct?9:14,ct?12:14),u({map:P,side:je,emissive:w?3114680:ct?_t.em:4855816,emissiveMap:P,emissiveIntensity:w?1.2:1}),{cast:!0}),!ct){let G=[];for(let K=0;K<=10;K++){let j=K/10*Math.PI;G.push([Math.cos(j)*(at+6.5),Math.sin(j)*(Ht+5.5)-(K%10?0:3)])}f(en(i,G,x,14,14),u({color:w?12575735:5849146,side:je}))}let N=new Bt;for(let[G,K]of J){for(let[j,nt]of[[G,0],[K,Math.PI]]){let ot=new Dr,yt=at+(ct?5:8),ut=Ht+(ct?6:7),mt=new Ws;if(ct){ot.moveTo(-yt,-3),ot.lineTo(-yt,ut);for(let Ut=0;Ut<9;Ut++){let Nt=-yt+(Ut+1)*2*yt/9;ot.lineTo(Nt,Ut%2?ut:ut+2),Ut<8&&ot.lineTo(Nt,Ut%2?ut+2:ut)}ot.lineTo(yt,-3),ot.lineTo(at,-3),ot.lineTo(at,6),ot.quadraticCurveTo(at,11,0,13),ot.quadraticCurveTo(-at,11,-at,6),ot.lineTo(-at,-3)}else{for(let Ut=0;Ut<=14;Ut++){let Nt=Math.PI-Ut/14*Math.PI,Ve=1+(kr(Ut,n)-.5)*.22,Me=Math.cos(Nt)*yt*Ve,wn=Math.sin(Nt)*ut*Ve-(Ut%14?0:3);Ut?ot.lineTo(Me,wn):ot.moveTo(Me,wn)}for(let Ut=0;Ut<=14;Ut++){let Nt=Ut/14*Math.PI;ot.lineTo(Math.cos(Nt)*(at-.1),Math.pow(Math.sin(Nt),.8)*(Ht-.3)-(Ut%14?0:3))}}let tt=new na(ot,{depth:4,bevelEnabled:!1,curveSegments:10});tt.translate(0,0,-2);let jt=i.at(j,0);N.add(tt,ct?_t.port:w?12575735:5849146,jt.x,jt.y,jt.z,0,i.head(j),0)}for(let j=G+4;j<K-3;j+=ct?6:5)for(let nt of[-1,1]){let ot=i.at(j,nt*(at-.35)),yt=i.head(j);if(ct){N.b(.6,13,1,_t.pil,ot.x,ot.y+5,ot.z,0,yt,0);let ut=i.at(j+3,nt*(at-.15));N.glow=!0;let mt=_t.win[j+nt&3];N.b(.2,4,1.6,mt,ut.x,ut.y+5.5,ut.z,0,yt,0).b(.24,.16,1.7,2759999,ut.x,ut.y+5.5,ut.z,0,yt,0);let tt=i.at(j,nt*(at-1));N.c(0,.28,.8,_t.fl,tt.x,tt.y+4,tt.z),N.glow=!1,p.halo(tt.x,tt.y+4,tt.z,3.4,16751162,.55),(j-G-4)%12===0&&p.pool(j,nt*(e.hw-.5),6.5,16751162,_t.pw||.5,1.3),p.pool(j+3,nt*(e.hw+.6),2.6,mt,(_t.pw||.5)*.7,1.2)}else if(w){let ut=.5+s()*.5;N.glow=s()>.5,N.glow&&(p.halo(ot.x,ot.y+1.4,ot.z,3.6,5232895,.4),p.pool(j,nt*(e.hw-1),5,4180223,.3,1.2)),N.c(0,ut,2+s()*3,N.glow?10481919:14087935,ot.x,ot.y+1,ot.z,0,0,0,6),N.glow=!1;let mt=i.at(j+2,nt*s()*at*.6);N.c(ut*.8,0,2+s()*2.5,12578559,mt.x,mt.y+9.8,mt.z,0,0,0,6)}else N.rock(1+s(),3810338,ot.x,ot.y,ot.z,1,1+s(),1,s()*6)}}let C=N.mesh(le.rock);r.add(C)}if(e.mass){let[T,P]=J[0],N=i.w(Math.round((T+P)/2)),C=(P-T)*i.st*.82,G=new Bt,K=at+11.4,j=new Je;if(j.position.copy(i.at(N,0)),j.rotation.y=i.head(N),e.mass===1){for(let mt of[-1,1]){G.b(16,26,C,10133380,mt*K,5,0).b(17,1,C+1,6975578,mt*K,18.4,0);for(let tt=-C/2+5;tt<C/2;tt+=9)G.b(1.2,17,2,9212024,mt*(K+8.2),8,tt).b(.3,5+(tt*7&3),2.4,6065986,mt*(K+8.4),14,tt+4)}[[1,5],[.8,5],[.6,5],[.4,6]].forEach(([mt,tt],jt)=>{let Ut=18.5+jt*5.4,Nt=(K*2+14)*mt,Ve=C*mt;if(G.b(Nt,tt,Ve,jt%2?9212024:10133380,0,Ut+tt/2,0).b(Nt+1,.7,Ve+1,6975578,0,Ut+tt,0),jt<3)for(let Me of[-1,1])for(let wn=0;wn<5;wn++){let cr=(wn/4-.5)*(Ve-3);G.c(1,1.5,1.8,10133380,Me*(Nt/2-2),Ut+tt+1.2,cr,0,0,0,9).c(0,.8,1.8,6975578,Me*(Nt/2-2),Ut+tt+2.9,cr,0,0,0,7)}}),G.c(3.4,5,5,10133380,0,43,0,0,0,0,12).c(0,3,9,6975578,0,50,0,0,0,0,10);for(let mt of[-1,1]){G.b(5,9,3,9212024,0,23.5,mt*(C/2+.3)).b(9,1.6,3.6,6975578,0,28,mt*(C/2+.3)),G.glow=!0;for(let tt of[-1,1])G.b(1.2,1,.3,16763199,tt*1.3,25,mt*(C/2+1.9));G.glow=!1,G.b(2.6,.7,.4,6975578,0,21.6,mt*(C/2+1.9)).b(9,.5,3,6065986,3,19.2,mt*(C/2))}}else{for(let yt of[-1,1]){G.b(16,26,C,16757714,yt*K,5,0).b(16.6,1.4,C+.8,16775924,yt*K,17.6,0).b(16.4,1.2,C+.5,16744368,yt*K,6,0),G.glow=!0;for(let ut=-C/2+6;ut<C/2-2;ut+=8)G.c(1.7,1.7,.4,16774084,yt*(K+8.2),11.5,ut,0,0,Math.PI/2,18);G.glow=!1;for(let ut=-C/2+6;ut<C/2-2;ut+=8)G.t(1.8,.3,16775924,yt*(K+8.3),11.5,ut,0,Math.PI/2,0)}G.b(K*2+16,5,C,16757714,0,20.5,0).b(K*2+17,1.2,C+1,16775924,0,23.4,0);for(let yt=0;yt<6;yt++){let ut=(yt/6-.42)*C;G.add(new cn(4,4,K*2+14,3),yt%2?9428202:16748478,0,25.6,ut,0,0,Math.PI/2,1,1,1)}for(let[yt,ut,mt]of[[-13,-C*.3,15],[-13,0,20],[-13,C*.3,13]]){for(let tt=0;tt<mt/2;tt++)G.c(1.7,1.7,2,tt%2?16732010:16775924,yt,25+tt*2,ut,0,0,0,12);for(let[tt,jt,Ut,Nt]of[[0,2,0,2.6],[2,4.4,.6,2.9],[4.6,6.4,0,2.3]])G.s(Nt,16767466,yt+tt,25+mt+jt,ut+Ut)}for(let yt of[-1,1]){let mt=yt*(C/2-1);G.t(5,2.2,14260826,6,29,mt).t(5,2.15,16740264,6,29,mt+yt*.35);for(let tt=0;tt<26;tt++){let jt=tt*1.3,Ut=4.2+tt%4*.55;G.b(.3,1,.3,[16777215,16769101,6279423,10215498][tt%4],6+Math.cos(jt)*Ut,29+Math.sin(jt)*Ut,mt+yt*2.4,0,0,tt)}}}j.add(G.mesh(e.mass===1?le.rock:le.matte)),r.add(j)}if(A){let N=[],C=[],G=[],K=new It,j=new It;for(let ot=0;ot<=34;ot++)for(let yt=0;yt<=96;yt++){let ut=ot/34,mt=yt/96*6.2832,tt=Math.cos(mt),jt=Math.sin(mt),Ut=$n(tt*3+9+ut*2,jt*3+9+ut*3),Nt=i.mr(ut)*(1+(Ut-.5)*.35*Math.min(1,ut*3)),Ve=A.y0+ut*A.H;if(N.push(A.x+tt*Nt,Ve+(Ut-.5)*5*ut,A.z+jt*Nt),n===0){K.set(6064703).lerp(j.set(8015679),ze(.1,.32,ut+Ut*.2-.1)).lerp(j.set(4861746),ze(.5,.95,ut));let Me=Math.abs(Math.sin(mt*3.5+Ut*5));Me<.16+ut*.1&&ut>.42+Ut*.2&&K.set(Me<.08+ut*.07?16765503:16738842)}else K.set(8558264).lerp(j.set(16186367),ze(.3,.52,Ut+ut*.25));C.push(K.r,K.g,K.b)}for(let ot=0;ot<34;ot++)for(let yt=0;yt<96;yt++){let ut=ot*97+yt,mt=N[ut*3],tt=N[ut*3+1],jt=N[ut*3+2],Ut=0;for(let Nt=0;Nt<l&&!Ut;Nt+=2)Math.abs(i.tx[Nt]*(mt-i.x[Nt])+i.tz[Nt]*(jt-i.z[Nt]))<6&&Math.hypot(mt-i.x[Nt],jt-i.z[Nt])<at+5&&tt<i.y[Nt]+Ht+2&&tt>i.y[Nt]-14&&(Ut=1);Ut||G.push(ut,ut+96+1,ut+1,ut+1,ut+96+1,ut+96+2)}let nt=new be;nt.setAttribute("position",new ee(N,3)),nt.setAttribute("color",new ee(C,3)),nt.setIndex(G),nt.computeVertexNormals(),f(nt,u({vertexColors:!0,flatShading:!0}),{cast:!0}),n===0&&f(new ta(i.mr(1)*1.05,24).rotateX(-Math.PI/2),new Fe({color:16753978})).position.set(A.x,A.y0+A.H-3,A.z)}let fe=i.at(0,0),Q=i.head(0),ft=nn.checker(),Pt=f(new fn(e.hw*2,2.4).rotateX(-Math.PI/2),u({map:ft}));Pt.position.copy(fe).y+=.07,Pt.rotation.y=Q;let pt=new Bt,zt=[16731992,6117496,14826318,5763327,16736196,5208634,16736138,4884184][n];for(let T of[-1,1])pt.c(.6,.8,9,zt,T*(a+.8),4,0).s(1,16764735,T*(a+.8),9,0);pt.b(a*2+2,.4,1,zt,0,9.1,0).b(a*2+2,.4,1,zt,0,6.3,0);let Yt=pt.mesh(le.kart);Yt.position.copy(fe),Yt.rotation.y=Q,r.add(Yt);let Xt=new me(new Hn(a*2+1,2.6,.5),new Wn({map:dn(1024,128,(T,P,N)=>{for(let C=0;C<64;C++)for(let G=0;G<8;G++)(C<10||C>53)&&(T.fillStyle=(C+G)%2?"#fff":"#17101f",T.fillRect(C*16,G*16,16,16));T.fillStyle="#c8f23a",T.fillRect(160,0,704,128),T.fillStyle="#1d1233",T.font='86px "Titan One",sans-serif',T.textAlign="center",T.fillText("GRUMBLE GP",512,94,660)})}));Xt.position.y=7.7,Xt.rotation.y=Math.PI,Yt.add(Xt);let ce=nn.pad(),it=new Fe({map:ce});o.push((T,P)=>ce.offset.y=-P*1.6%1);let dt=(T,P,N,C,G,K,j)=>{let nt=[],ot=[],yt=[];for(let tt=0;tt<=6;tt++){let jt=T+P*tt/6,Ut=i.w(Math.round(jt/i.st)),Nt=i.yAt(jt)+Ye(G,K,tt/6),Ve=jt-Math.round(jt/i.st)*i.st;for(let Me of[N,C])nt.push(i.x[Ut]+i.rx[Ut]*Me+i.tx[Ut]*Ve,Nt,i.z[Ut]+i.rz[Ut]*Me+i.tz[Ut]*Ve),ot.push((Me-N)/(C-N)*Math.max(1,Math.round((C-N)/4)),tt/6*2);if(tt){let Me=tt*2;yt.push(Me-2,Me-1,Me,Me-1,Me+1,Me)}}let mt=new be;return mt.setAttribute("position",new ee(nt,3)),mt.setAttribute("uv",new ee(ot,2)),mt.setIndex(yt),mt.computeVertexNormals(),f(mt,j)};for(let T of i.pads){let P=T.wide?e.hw:2.2;T.wide&&(T.lat=0),T.w=P,p.pool(T.i,T.lat,P+3.2,16732042,n===0||n===2||n>4?.22:.36,1.1),dt(T.i*i.st-3,6,T.lat-P,T.lat+P,.1,.1,it)}for(let T of i.ramps){let P=a-.1;dt(T.s,T.len,-P,P,.06,T.h,it);let N=i.w(Math.round((T.s+T.len)/i.st)),C=i.at(N,0),G=f(new fn(P*2,T.h+.4),u({color:zt,side:je}));G.position.set(C.x,C.y+T.h/2-.2,C.z),G.rotation.y=i.head(N)}let I=au(n,i,ei(501+n*29),U,$n,a,e.mount,r),Ot=[...I.meshes],lt=(T,P,N)=>I.plots.every(C=>(C.x-T)**2+(C.z-P)**2>(C.r+N)**2),Rt=new D,bt=new Qe,Zt=new D,Ct=new ie,E=new tn,y=I.meshes.map(T=>[T,T.material.isMeshBasicMaterial&&!T.userData.glass?1:0]),z=(T,P,N=le.matte,C=1,G=0)=>{let K=T.geos();for(let j of["lit","glow"])if(K[j]&&P.length){let nt=new _n(K[j],j==="lit"?N:le.glow,P.length);P.forEach((ot,yt)=>nt.setMatrixAt(yt,Ct.compose(Rt.set(ot[0],ot[1],ot[2]),bt.setFromEuler(E.set(ot[5]||0,ot[3],0)),Zt.setScalar(ot[4])))),nt.castShadow=j==="lit"&&!e.space,nt.computeBoundingSphere(),(j==="glow"||G)&&y.push([nt,j==="glow"?1:0,j==="glow"?24:9]),nt.userData={all:P.length,low:Math.ceil(P.length*(C?.55:1)),cast:nt.castShadow},Ot.push(nt),r.add(nt)}},$=(T,P,N,C,G,K,j=-99)=>{let nt=[];for(let ot=0;ot<T*6&&nt.length<T;ot++){let yt=s()*l|0;if(x(yt))continue;let ut=s()<.5?-1:1,mt=a+P+s()*s()*(N-P),tt=i.at(yt,ut*mt);if(i.dist(tt.x,tt.z)<a+P-.8||A&&Math.hypot(tt.x-A.x,tt.z-A.z)<A.R*.9||!lt(tt.x,tt.z,1))continue;let jt=U(tt.x,tt.z);jt<j||_||nt.push([tt.x,jt-.25,tt.z,K?i.head(yt)-ut*Math.PI/2:s()*6.28,C+s()*(G-C)])}return nt},rt=(T,P,N,C)=>{for(let G=0;G<l;G+=P)if(!x(G)){let K=G%2?1:-1,j=i.at(G,K*(a+1.6)),nt=i.head(G)+(K>0?0:Math.PI);if(!lt(j.x,j.z,-1))continue;T.push([j.x,j.y-.3,j.z,nt,1.2]),p.halo(j.x+Math.cos(nt)*.74,j.y+3.1,j.z-Math.sin(nt)*.74,4.2,N,.6),p.pool(G,K*(e.hw-1.5),6.8,N,C,1.15)}};if(n===0&&(z(de.palm(),$(120,2,26,.8,1.35,0,.3),le.matte,1,1),z(de.umbrella(),$(26,2.5,12,.8,1,0,.6)),z(de.boulder(),$(40,3,30,.6,1.8,0))),n===1){z(de.tree(),$(110,2.5,40,.9,2),le.matte,1,1),z(de.grave(),$(120,2,22,.8,1.3,1)),z(de.cross(),$(50,2,22,.8,1.2,1)),z(de.pumpkin(),$(45,1.6,6,.9,1.5,1));let T=[];rt(T,13,16752704,.62),z(de.lamp(),T,le.matte,0);let P=[],[N,C]=J[0];for(let nt=N;nt<=C;nt+=14)for(let ot of[-1,1])for(let yt of[6,34]){let ut=i.at(nt,ot*(a+yt));i.dist(ut.x,ut.z)>a+5.2&&(yt<9||s()<.5)&&lt(ut.x,ut.z,7)&&P.push([ut.x,i.y[i.w(nt)]-6,ut.z,s()*6,.8+s()*.4+(yt>9?.5:0)])}z(de.tower(),P,le.matte,0,1);let G=[],K=new Bt;K.s(.3,1182752,0,0,0);for(let nt of[-1,1])K.add(new un(.5,1.5,3),1182752,nt*.9,.15,0,0,0,-nt*1.4,1,1,.1);let j=K.geos().lit;for(let nt=0;nt<7;nt++){let ot=new me(j,le.matte),yt=i.at(s()*l|0,0);ot.userData=[yt.x,yt.y+11+s()*10,yt.z,s()*6,8+s()*18],r.add(ot),G.push(ot)}o.push((nt,ot)=>G.forEach((yt,ut)=>{let mt=yt.userData,tt=mt[3]+ot*(.2+ut%3*.06);yt.position.set(mt[0]+Math.cos(tt)*mt[4],mt[1]+Math.sin(ot*2+ut)*2,mt[2]+Math.sin(tt)*mt[4]),yt.rotation.y=-tt,yt.scale.set(1,.6+Math.sin(ot*14+ut)*1.6,1)}))}if(n===2){let T=[];rt(T,21,16754248,.13),z(de.lamp(),T,le.matte,0),z(de.pine(),$(230,2,60,.9,2.1),le.matte,1,1),z(de.snowman(),$(24,1.8,9,.8,1.1,1)),z(de.crystal(),$(40,2,20,.7,1.6)),z(de.boulder(),$(30,4,40,.8,2))}if(n===3){let T=(C,G,K,j,nt)=>{let ot=[];for(let yt=0;yt<C;yt++){let ut=s()*l|0,mt=s()<.5?-1:1,tt=i.at(ut,mt*(a+G+s()*(K-G)),(s()-.6)*40);i.dist(tt.x,tt.z)>a+G*.7&&lt(tt.x,tt.z,4)&&ot.push([tt.x,tt.y,tt.z,s()*6,j+s()*(nt-j),s()*6])}return ot};z(de.asteroid(),T(110,8,90,.4,2.6),le.rock),z(de.satellite(),T(12,14,40,.8,1.3)),z(de.crystal(s,16736196,16757732),T(50,8,40,.8,2.2));for(let[C,G,K,j,nt,ot,yt]of[[330,90,260,70,"#ff8f4d","#ffd27a",1],[-330,40,120,48,"#3fc4b0","#a8f0d0",0],[60,-120,-40,62,"#7a5cff","#c39bff",0],[-210,130,-330,40,"#ff5f7a","#ffb3a0",1]]){let ut=dn(256,128,(tt,jt,Ut)=>{for(let Nt=0;Nt<Ut;Nt++)tt.fillStyle=nt,tt.fillRect(0,Nt,jt,1),tt.globalAlpha=$n(Nt/9,j)*1.2%1,tt.fillStyle=ot,tt.fillRect(0,Nt,jt,1),tt.globalAlpha=1}),mt=f(new vn(j,36,24),u({map:ut,emissive:new It(nt),emissiveIntensity:.18,fog:!1}),{rec:!1});if(mt.position.set(C,G,K),mt.rotation.z=.3,o.push(tt=>mt.rotation.y+=tt*.03),yt){let tt=f(new sa(j*1.35,j*2,64),new Fe({color:ot,side:je,transparent:!0,opacity:.6,fog:!1}),{rec:!1});tt.position.set(C,G,K),tt.rotation.set(1.25,.3,0)}}let P=new Bt;P.glow=!0,P.t(13,.35,5763327,0,0,0).t(14.2,.2,16736196,0,0,0);let N=[];for(let C=.03;C<1;C+=.083){let G=Math.round(C*l),K=i.at(G,0,3);N.push([K.x,K.y,K.z,i.head(G),1]);for(let j of[-1,1])p.pool(G,j*e.hw*.85,5.5,j<0?3528959:16732096,.5,1.3)}z(P,N,le.matte,0)}for(let[T,P,N=24]of y){let C=fu(T,i,m,P,a+N);C&&(r.add(C),Ot.push(C))}let et=(T,P,N,C,G,K,j)=>{let nt=[];for(let ot=0;ot<T*4&&nt.length<T;ot++){let yt=s()*l|0,ut=s()<.5?-1:1,mt=i.at(yt,ut*(a+P+s()*(N-P)),C+s()*(G-C));i.dist(mt.x,mt.z)>a+P*.8&&lt(mt.x,mt.z,5)&&nt.push([mt.x,mt.y,mt.z,s()*6,K+s()*(j-K)])}return nt};if(n===5&&(z(de.jungle(),$(150,3.5,60,.9,1.7,0,.6),le.rock,1,1),z(de.fern(),$(150,1.6,14,.8,1.5,0,.3)),z(de.banana(),$(50,2.4,16,.9,1.4,0,.4)),z(de.idol(),$(22,2,6,.8,1.1,1,1)),z(de.boulder(),$(40,2.5,30,.7,1.8,0))),n===6&&(z(de.lolly(),$(44,2,14,.8,1.3,1,.5),le.kart,1,1),z(de.lolly(s,5753087,16774336),$(36,2,14,.8,1.3,1,.5),le.kart),z(de.cane(),$(60,1.8,10,.8,1.3,1,.5),le.kart,1,1),z(de.gumdrop(),$(70,2,20,.7,1.6,0,.3),le.kart),z(de.cupcake(),$(26,2.6,14,.8,1.3,0,.5))),e.isles){let T=[];for(let C=4;C<l;C+=10)!i.gap[C]&&!i.gap[i.w(C+4)]&&!i.gap[i.w(C-4)]&&T.push([i.x[C],i.y[C],i.z[C],C*.7,1]);z(de.under(),T,le.rock,0),z(de.cloud(),et(70,22,150,-26,14,1,3)),z(de.tree2(),I.plots.filter((C,G)=>G%2).map(C=>[C.x+Math.cos(C.ry)*C.r*.45,C.y-.1,C.z-Math.sin(C.ry)*C.r*.45,C.ry,.7]));let P=new Bt;for(let C=0;C<4;C++){let G=C*Math.PI/2,K=Math.sin(G),j=Math.cos(G);P.b(.3,7,.2,8014380,K*3.6,j*3.6,0,0,0,-G).b(1.5,5,.08,16775920,K*4.4+j*.75,j*4.4-K*.75,0,0,0,-G)}P.s(.5,4884184,0,0,.1);let N=P.geos().lit;for(let C of I.mills){let G=new me(N,le.matte);G.castShadow=!0,G.position.set(C.x+Math.sin(C.ry)*3.1,C.y+9.6,C.z+Math.cos(C.ry)*3.1),G.rotation.y=C.ry,r.add(G),o.push(K=>G.rotation.z-=K*.35)}}if(e.city){let T=[];rt(T,12,16760944,.5),z(de.lamp(),T,le.matte,0),z(de.palm(),$(34,2,9,.7,1,0)),z(de.shrub(),$(50,1.8,4,.8,1.1,1));let P=de.monument().mesh(le.matte);P.position.set(61,1.2,203),r.add(P),p.halo(61,43,203,22,16756800,.5)}p.build(r);let Ft=e.movers.at.map((T,P)=>{let N=de[e.movers.kind]().mesh(le.matte);return N.scale.setScalar(1.1),r.add(N),{m:N,i:Math.round(T*l),amp:e.movers.amp,sp:e.movers.sp*(1+P*.12),ph:P*2,kind:e.movers.kind,x:0,z:0,y:0}}),gt=new Zs(e.sunCol,e.sunI),Tt=new D(...e.sky.sun);n===1&&Tt.set(-.5,.8,.5),e.space&&Tt.set(.5,.9,.4),Tt.normalize(),Tt.y<.5&&(Tt.y=.6,Tt.normalize()),gt.castShadow=!0,gt.shadow.mapSize.set(1536,1536);let te=gt.shadow.camera;te.left=te.bottom=-46,te.right=te.top=46,te.near=1,te.far=220,gt.shadow.bias=-6e-4,gt.shadow.normalBias=.06;let ht=new Ys(...e.hemi),Lt=ht.color.clone(),$t=ht.groundColor.clone(),[Kt,Dt,ue]=e.inside?e.inside:e.tunnel==="lava"?[16757898,16738852,1.9]:w?[12905727,6475253,2]:[16765600,8014388,1.9],ne=new It(Kt),Se=new It(Dt);r.add(gt,gt.target,ht);let O=0;return{d:e,k:n,tr:i,g:r,sky:g,sun:gt,town:I,look:m,adapt:(T,P)=>{let N=Kc(i,T);O+=(N-O)*Math.min(1,P*3),gt.intensity=e.sunI*(1-O*.7),ht.color.lerpColors(Lt,ne,O*.85),ht.groundColor.lerpColors($t,Se,O),ht.intensity=Ye(e.hemi[2],ue,O)},detail(T){for(let P of Ot){let N=P.userData;P.count=T==="low"?N.low:N.all,P.visible=P.count>0,P.castShadow=T!=="low"&&N.cast}},movers:Ft,H:U,M:A,fog:new $o(...e.fog),update(T,P,N){for(let C of o)C(T,P);gt.target.position.copy(N),gt.position.copy(N).addScaledVector(Tt,110);for(let C of Ft){let G=Math.sin(P*C.sp+C.ph),K=G*C.amp;i.at(C.i,K,C.kind==="ghost"||C.kind==="stormlet"?.5+Math.sin(P*2.4+C.ph)*.4:0,C.m.position),C.x=C.m.position.x,C.y=C.m.position.y,C.z=C.m.position.z,C.m.rotation.y=i.head(C.i)+Math.PI,(C.kind==="snowball"||C.kind==="meteor"||C.kind==="boulder2"||C.kind==="donut")&&C.m.children.forEach(j=>{j.rotation.z=K*.6,j.position.set(Math.sin(K*.6)*1.6,1.6-Math.cos(K*.6)*1.6,0)}),C.kind==="bajaj"&&(C.m.rotation.y=i.head(C.i)+Math.PI/2*-Math.tanh(Math.cos(P*C.sp+C.ph)*5)),C.kind==="crab"&&(C.m.position.y+=Math.abs(Math.sin(P*12))*.18)}},dispose(){r.traverse(T=>{T.geometry&&T.geometry.dispose(),T.isInstancedMesh&&T.dispose();let P=T.material;P&&!P.keep&&(P.map?.dispose(),P.dispose())}),c.forEach(T=>T.dispose()),gt.shadow.map?.dispose()}}}var Jn=1.9,xu=2,C1=(()=>{let n=ei(7),t=[{c:[0,0,0],s:[Jn,Jn,Jn]}];for(;t.length<12;){t.sort((o,a)=>a.s[0]*a.s[1]*a.s[2]-o.s[0]*o.s[1]*o.s[2]);let e=t.shift(),i=e.s.indexOf(Math.max(...e.s)),s=.35+n()*.3,r=e.s[i];for(let[o,a]of[[s,-1],[1-s,1]]){let l=[...e.c],c=[...e.s];c[i]=r*o,l[i]+=a*r*(1-o)/2,t.push({c:l,s:c})}}return t.sort((e,i)=>i.s[0]*i.s[1]*i.s[2]-e.s[0]*e.s[1]*e.s[2])})(),R1=[16767392,16748478,16774368,15247456],eh=96,I1=(()=>{let n=new Bt,t=Jn/2;n.p(Jn-.1,Jn-.1,Jn-.1,.12,15777144,0,t,0);for(let e of[-1,1]){n.p(Jn,.3,Jn,.06,16744368,0,t+e*(t-.15),0);for(let i of[-1,1])n.p(.3,Jn,.3,.06,16744368,e*(t-.15),t,i*(t-.15));n.b(.5,.5,.04,16777215,0,t,e*t,0,0,Math.PI/4).b(.04,.5,.5,16777215,e*t,t,0,Math.PI/4)}return n.geos().lit})(),P1=(()=>{let n=new Bt;return n.p(1,1,1,.1,16777215,0,0,0),n.geos().lit})(),ga=class{constructor(t,e,i){this.list=[],this.bits=[];let s=e.length*3;this.mesh=new _n(I1,le.kart,s),this.mesh.castShadow=!0,this.pool=new _n(P1,le.kart,eh),this.pool.count=0,this.pool.frustumCulled=this.mesh.frustumCulled=!1,this.pool.setColorAt(0,new It(16777215)),i.add(this.mesh,this.pool),this.tr=t;for(let r of e){let o=Math.round(r*t.n);[-4.4,0,4.4].forEach((a,l)=>{let c=o+(l===1?2:0),h=t.at(c,a);this.list.push({x:h.x,y:h.y,z:h.z,h:t.head(c)+.3*(l-1),t:0})})}this.place()}place(){let t=new ie,e=new Qe,i=new D(0,1,0);this.list.forEach((s,r)=>{let o=s.t>0?0:1;t.compose(new D(s.x,s.y,s.z),e.setFromAxisAngle(i,s.h),new D(o,o,o)),this.mesh.setMatrixAt(r,t)}),this.mesh.instanceMatrix.needsUpdate=!0}hit(t,e,i){t.t=6;let s=i?8:12,r=Math.sin(e.ma)*e.v,o=Math.cos(e.ma)*e.v,a=Math.cos(t.h),l=Math.sin(t.h);for(let c=0;c<s;c++){let h=C1[c],f=h.c[0]*a+h.c[2]*l,u=-h.c[0]*l+h.c[2]*a,d=c*2.4,g=i?1.12:1;this.bits.push({p:[t.x+f,t.y+Jn/2+h.c[1],t.z+u],v:[r*.55+f*5+Math.sin(d)*2,5+h.c[1]*3+c%3*1.4,o*.55+u*5+Math.cos(d)*2],s:h.s.map(x=>x*g),h:t.h,w:3+c%4*1.6,a:d,floor:t.y,t:xu,col:R1[c%4]})}this.bits.length>eh&&this.bits.splice(0,this.bits.length-eh),this.place()}step(t){let e=0;for(let i of this.list)i.t>0&&(i.t-=t)<=0&&(e=1);e&&this.place();for(let i of this.bits){i.t-=t,i.v[1]-=24*t;for(let r=0;r<3;r++)i.p[r]+=i.v[r]*t;let s=i.floor+Math.min(...i.s)/2;i.p[1]<s&&i.v[1]<0&&(i.p[1]=s,i.v[1]*=-.38,i.v[0]*=.7,i.v[2]*=.7,i.w*=.6)}this.bits.length&&this.bits[0].t<=0&&(this.bits=this.bits.filter(i=>i.t>0))}draw(){let t=new ie,e=new Qe,i=new D,s=new It;this.pool.count=this.bits.length,this.bits.forEach((r,o)=>{let a=Math.min(1,r.t/.35);e.setFromAxisAngle(i.set(Math.sin(r.a),.4,Math.cos(r.a)).normalize(),(xu-r.t)*r.w),t.compose(new D(...r.p),e,new D(...r.s).multiplyScalar(a)),this.pool.setMatrixAt(o,t),this.pool.setColorAt(o,s.set(r.col))}),this.pool.instanceMatrix.needsUpdate=this.pool.instanceColor.needsUpdate=!0}};var he,Mi,ni,Vr,_u,tr=null,er=0,nh=0,Jt={on:!0,start(){if(he){he.resume();return}let n=self.AudioContext||self.webkitAudioContext;if(!n)return;try{he=new n}catch{return}Mi=he.createGain();let t=he.createDynamicsCompressor();Mi.connect(t),t.connect(he.destination),Mi.gain.value=this.on?.7:0,ni=he.createGain(),ni.gain.value=.32,ni.connect(Mi);let e=_u=he.createBuffer(1,he.sampleRate,he.sampleRate),i=e.getChannelData(0);for(let l=0;l<i.length;l++)i[l]=Math.random()*2-1;let s=he.createOscillator(),r=he.createOscillator(),o=he.createBiquadFilter(),a=he.createGain();s.type="sawtooth",r.type="square",o.type="lowpass",o.frequency.value=500,a.gain.value=0,s.connect(o),r.connect(o),o.connect(a),a.connect(Mi),s.start(),r.start(),Vr={o:s,o2:r,f:o,g:a},he.resume()},set(n){this.on=n,he&&Mi.gain.setTargetAtTime(n?.7:0,he.currentTime,.05)},engine(n,t){if(!he)return;let e=he.currentTime,i=48+n*95;Vr.o.frequency.setTargetAtTime(i,e,.06),Vr.o2.frequency.setTargetAtTime(i*.5,e,.06),Vr.f.frequency.setTargetAtTime(260+n*900,e,.08),Vr.g.gain.setTargetAtTime(t*.09,e,.08)},tone(n,t,e,i="square",s=.2,r=0,o=Mi){if(!he)return;let a=he.currentTime+r,l=he.createOscillator(),c=he.createGain();l.type=i,l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+e),c.gain.setValueAtTime(s,a),c.gain.exponentialRampToValueAtTime(.001,a+e),l.connect(c),c.connect(o),l.start(a),l.stop(a+e+.02)},hiss(n,t,e=.2,i=0,s=Mi,r="bandpass"){if(!he)return;let o=he.currentTime+i,a=he.createBufferSource(),l=he.createBiquadFilter(),c=he.createGain();a.buffer=_u,l.type=r,l.frequency.value=t,c.gain.setValueAtTime(e,o),c.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(l),l.connect(c),c.connect(s),a.start(o,Math.random()*.5),a.stop(o+n)},fx(n){if(!he)return;let t=this;({beep:()=>t.tone(440,440,.25,"square",.16),go:()=>t.tone(880,880,.6,"square",.18),click:()=>t.tone(520,780,.08,"square",.1),boost:()=>{t.tone(180,900,.45,"sawtooth",.16),t.hiss(.5,1400,.25)},hop:()=>t.tone(260,420,.1,"square",.08),charge:()=>t.tone(700,1200,.1,"square",.08),box:()=>[0,4,7,12].forEach((e,i)=>t.tone(523*2**(e/12),523*2**(e/12),.1,"square",.1,i*.05)),got:()=>t.tone(988,1318,.18,"square",.12),hit:()=>{t.tone(500,60,.6,"sawtooth",.25),t.hiss(.3,700,.4)},bump:()=>{t.tone(150,60,.15,"square",.2),t.hiss(.08,500,.3)},shoot:()=>{t.tone(900,200,.3,"sawtooth",.14),t.hiss(.2,2200,.15)},drop:()=>t.tone(400,120,.2,"sine",.3),shield:()=>{t.tone(400,1200,.4,"sine",.25),t.tone(600,1800,.4,"sine",.12,.06)},storm:()=>{t.hiss(1.1,300,.8,0,Mi,"lowpass"),t.tone(1800,60,.5,"sawtooth",.2)},crate:()=>{t.hiss(.18,900,.5),t.tone(320,90,.16,"square",.14),t.tone(880,1320,.12,"square",.07,.05)},fall:()=>t.tone(900,90,.9,"sine",.25),lap:()=>[0,7,12].forEach((e,i)=>t.tone(660*2**(e/12),660*2**(e/12),.14,"square",.13,i*.1)),win:()=>[0,4,7,12,7,12,16].forEach((e,i)=>t.tone(523*2**(e/12),523*2**(e/12),.24,"square",.14,i*.13))})[n]?.()},play(n,t){if(!n){tr=null;return}let e=ei(t),i=[],s=4;for(let r=0;r<64;r++)s+=[-2,-1,-1,1,1,2][e()*6|0],s<0&&(s=2),s>11&&(s=8),i.push(r%4===0||e()<.42?s:null);for(let r=32;r<48;r++)i[r]=i[r-32];tr={m:n,lead:i,fast:1},nh=0,er=he?he.currentTime+.1:0},hurry(){tr&&(tr.fast=1.16)},tick(){if(!he||!tr||he.state!=="running")return;let{m:n,lead:t,fast:e}=tr,i=n.scale||(n.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]),s=(o,a)=>440*2**((n.root+i[(o%7+7)%7]+12*(Math.floor(o/7)+a)-69)/12),r=60/n.bpm/4/e;for(er<he.currentTime-.3&&(er=he.currentTime+.05);er<he.currentTime+.15;){let o=er-he.currentTime,a=nh%128,l=a%16,c=n.ch[Math.floor(a/16)%4];if((l%4===0||l===6||l===14)&&this.tone(s(c,-2),s(c,-2),r*1.7,"triangle",.5,o,ni),l%4===2)for(let h of[0,2,4])this.tone(s(c+h,0),s(c+h,0),r*1.2,"triangle",.1,o,ni);if(a%2===0){let h=t[a/2];if(h!=null){let f=h;l===0&&(f=c+[0,2,4][h%3]),this.tone(s(f,1),s(f,1),r*2.6,n.wave,n.wave==="triangle"?.3:.11,o,ni)}}l%8===0&&this.tone(150,45,.14,"sine",.7,o,ni),l%8===4&&this.hiss(.12,1800,.4,o,ni),l%2===0&&this.hiss(.03,8e3,.16,o,ni,"highpass"),er+=r,nh++}},hush(n){he&&ni.gain.setTargetAtTime(n?.1:.32,he.currentTime,.1)}};var xt=n=>document.getElementById(n),qe=(n,t,e)=>n<t?t:n>e?e:n,va=(n,t,e)=>n+(t-n)*e,Gi=n=>(n=(n+Math.PI)%(2*Math.PI),n<0?n+Math.PI:n-Math.PI),Hr=3,vu=[10,8,6,5,4,3,2,1],ch=["st","nd","rd","th","th","th","th","th"],wa=[{n:"Easy",v:27,ai:.85,rb:.05,open:0},{n:"Medium",v:32,ai:.925,rb:.06,open:1},{n:"Hard",v:37,ai:.985,rb:.07,open:1}],pn={get(n,t){try{return JSON.parse(localStorage.getItem("grumble."+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("grumble."+n,JSON.stringify(t))}catch{}}},or=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,In=new Zo({canvas:xt("gl"),antialias:!0,stencil:!0,powerPreference:"high-performance"}),Si={low:{ratio:1.15,floor:.75,shadow:1024,detail:11,cast:16,mirror:26},high:{ratio:or?1.6:1.75,floor:.85,shadow:1536,detail:34,cast:60,mirror:75}},Sn=pn.get("quality",or?"low":"high");Si[Sn]||(Sn="high");var Wr=Math.min(devicePixelRatio||1,Si[Sn].ratio);In.shadowMap.enabled=!0;In.shadowMap.type=aa;var Hi=new is,Ze=new on(66,1,.3,1500),hh=new Je,Wi=new Je;Hi.add(hh,Wi);function Kr(){In.setPixelRatio(Wr),In.setSize(innerWidth,innerHeight,!1),Ze.aspect=innerWidth/innerHeight,Ze.updateProjectionMatrix()}addEventListener("resize",Kr);Kr();function bu(n){let t=qt?.sun.shadow;t&&t.mapSize.x!==n&&(t.mapSize.set(n,n),t.map?.dispose(),t.map=null)}function fh(n){Sn=n,pn.set("quality",n),Wr=Math.min(devicePixelRatio||1,Si[n].ratio),Gr=.016,ah=0,Kr(),bu(Si[n].shadow),qt?.detail(n),document.querySelectorAll(".qual").forEach(t=>t.textContent="Graphics: "+(n==="low"?"Low":"High"))}var ii=700,Oe={p:new Float32Array(ii*3),c:new Float32Array(ii*4),s:new Float32Array(ii),v:new Float32Array(ii*3),l:new Float32Array(ii),L:new Float32Array(ii),z:new Float32Array(ii),g:new Float32Array(ii),k:0},ar=new be;ar.setAttribute("position",new ye(Oe.p,3));ar.setAttribute("col",new ye(Oe.c,4));ar.setAttribute("size",new ye(Oe.s,1));var Su=new Ge({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 col;attribute float size;uniform float h;varying vec4 c;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(size*h/max(.1,-m.z),220.);}",fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5);if(r>.5||c.a<.01)discard;gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.3,.5,r)));
#include <colorspace_fragment>
}`}),wu=new Hs(ar,Su);wu.frustumCulled=!1;Hi.add(wu);var xa=new It;function bi(n,t,e,i,s,r,o,a,l,c=0){let h=Oe.k=(Oe.k+1)%ii,f=h*3;xa.set(o),Oe.p.set([n,t,e],f),Oe.v.set([i,s,r],f),Oe.c.set([xa.r,xa.g,xa.b,1],h*4),Oe.z[h]=a,Oe.l[h]=Oe.L[h]=l,Oe.g[h]=c}var Ee=n=>(Math.random()-.5)*n;function Zr(n,t,e,i,s=24,r=12,o=.7){for(let a=0;a<s;a++)bi(n,t+1,e,Ee(r),Math.random()*r*.7,Ee(r),i[a%i.length],o*(.5+Math.random()),.5+Math.random()*.5,14)}function L1(n){for(let t=0;t<ii;t++)if(Oe.l[t]>0){let e=t*3,i=(Oe.l[t]-=n)/Oe.L[t];Oe.v[e+1]-=Oe.g[t]*n;for(let s=0;s<3;s++)Oe.p[e+s]+=Oe.v[e+s]*n;Oe.c[t*4+3]=Math.max(0,i),Oe.s[t]=i<=0?0:Oe.z[t]*(1.5-i*.5)}for(let t in ar.attributes)ar.attributes[t].needsUpdate=!0}var Tu={pepper:{n:"Dragon pepper",svg:'<path d="M22 30Q50 18 78 34 82 74 30 92 58 66 22 30" fill="#ff4f3a"/><path d="M34 34Q52 30 64 38" stroke="#ffb09a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 28Q48 12 62 8" stroke="#3fa34a" stroke-width="9" fill="none" stroke-linecap="round"/>'},triple:{n:"Triple pepper",svg:'<g fill="#ff4f3a"><path d="M8 34q20-8 32 2 2 30-28 42 14-22-4-44"/><path d="M34 22q20-8 32 2 2 30-28 42 14-22-4-44"/><path d="M60 38q20-8 32 2 2 30-28 42 14-22-4-44"/></g><path d="M24 30l4-14M50 18l4-14M76 34l4-14" stroke="#3fa34a" stroke-width="7" stroke-linecap="round"/>'},fire:{n:"Fireball",svg:'<path d="M50 4Q86 36 82 62A32 32 0 0 1 18 62Q18 44 32 32 34 44 42 44 40 22 50 4" fill="#ff6a1a"/><path d="M50 44Q68 58 64 74A15 15 0 0 1 36 74Q36 60 50 44" fill="#ffe04d"/>'},ghost:{n:"Seeker ghost",svg:'<path d="M18 90V46a32 32 0 0 1 64 0v44L70 80 60 90 50 80 40 90 30 80z" fill="#a9c8ff"/><ellipse cx="39" cy="46" rx="6" ry="9" fill="#1d1233"/><ellipse cx="61" cy="46" rx="6" ry="9" fill="#1d1233"/><ellipse cx="50" cy="65" rx="6" ry="7" fill="#1d1233"/>'},slime:{n:"Slime puddle",svg:'<path d="M10 70Q4 54 22 52 24 34 42 42 52 20 66 40 84 38 82 54 98 60 88 72 74 88 48 84 20 88 10 70" fill="#6fd12f"/><circle cx="38" cy="58" r="8" fill="#c9f58a"/><circle cx="62" cy="66" r="5" fill="#c9f58a"/>'},shield:{n:"Moon bubble",svg:'<circle cx="50" cy="50" r="42" fill="#6cc4ff"/><circle cx="50" cy="50" r="42" fill="none" stroke="#d8f1ff" stroke-width="7"/><path d="M60 24a28 28 0 1 0 12 42 24 24 0 0 1-12-42" fill="#fff6c8"/>'},storm:{n:"Thunderstorm",svg:'<path d="M14 46a16 16 0 0 1 16-18 22 22 0 0 1 42 2 14 14 0 0 1 4 28H26a12 12 0 0 1-12-12" fill="#8d86b8"/><path d="M52 44L34 72h14l-6 24 26-34H53l8-18z" fill="#ffd23f"/>'}},Eu=n=>n?`<svg class="it" viewBox="0 0 100 100">${Tu[n].svg}</svg>`:"",D1=[{slime:5,shield:4,fire:2,pepper:1},{fire:5,pepper:3,slime:3,shield:3,ghost:2},{pepper:4,ghost:5,fire:3,shield:2,triple:2},{triple:5,ghost:3,storm:3,pepper:3}],U1=n=>{let t=D1[qe(Math.floor((n-1)/2),0,3)],e=0;for(let i in t)e+=t[i];e*=Math.random();for(let i in t)if((e-=t[i])<=0)return i;return"pepper"},qt=null,xe=[],se=null,ya=[],Xr=[],ir=[],us=null,St={mode:"load"},Fn=0,Te={left:0,right:0,gas:0,brake:0,drift:0,stick:0,item:0},De={racer:pn.get("racer",0),speed:pn.get("speed",1),stage:0,best:pn.get("best",{})},N1=new ia(1.15),F1=new Rn({color:16765503,emissive:11546746,transparent:!0,opacity:.78,shininess:120,flatShading:!0}),O1=new ti(.5),z1=new Fe({color:16777215}),B1=new Bt().s(1.5,7328047,0,.02,0,1.2,.16,1).s(.9,9101386,1,.02,.7,1,.16,1).s(.5,13235594,-.3,.2,.2,1,.4,1).geos().lit,k1=(()=>{let n=new Bt;return n.glow=!0,n.s(.75,16738842,0,.9,0).s(.5,16769101,0,1.1,.35).geos().glow})(),V1=(()=>{let n=new Bt;return n.glow=!0,n.s(.75,11849983,0,1.3,0).c(.75,.3,1.3,11849983,0,1,-.6,Math.PI/2-.3).s(.15,1905203,-.28,1.45,.65).s(.15,1905203,.28,1.45,.65).geos().glow})();function Au(n){qt?.k!==n&&(qt&&(Hi.remove(qt.g),qt.dispose()),qt=gu(n,In),Hi.add(qt.g),Hi.background=qt.sky.texture,Hi.fog=qt.fog,ru(qt.sky.texture),bu(Si[Sn].shadow),qt.detail(Sn),K1())}function G1(n,t,e){let i=Hc(Mn[n]),s=Mn[n].st;return i.mir=uu(Mn[n]),i.mir.material=du(qt.look),hh.add(i.g,i.mir),{r:n,m:i,human:t,slot:e,x:0,y:0,z:0,i:0,s:0,lat:0,h:0,ma:0,v:0,vy:0,air:0,steer:0,prog:0,lap:0,dd:0,ch:0,lvl:0,boost:0,spin:0,inv:0,small:0,shield:0,item:null,cnt:0,rolling:0,aiT:0,lane:0,laneT:0,done:0,time:0,laps:[],place:e+1,safe:0,fall:0,yaw:0,slip:0,hop:0,stuck:0,trick:0,top:1+(s[0]-3)*.018,acc:17+s[1]*3,turn:1.32+s[2]*.05,wt:.6+s[3]*.22,skill:Math.random()}}function uh(n,t={}){Au(n);for(let o of xe)hh.remove(o.m.g,o.m.mir),o.m.mir.material.dispose();Wi.clear(),Xr=[],ir=[],ya=[],xe=[],Fn=0;let e=qt.tr,i=!!t.demo,s=Mn.map((o,a)=>a).filter(o=>o!==De.racer);(i?Mn.map((o,a)=>a):t.grid?t.grid:[...s.sort(()=>Math.random()-.5),De.racer]).forEach((o,a)=>{let l=G1(o,!i&&o===De.racer,a),c=-5-a*3.6;l.i=e.w(Math.round(c/e.st));let h=e.at(l.i,a%2?3:-3);l.x=h.x,l.z=h.z,l.y=h.y,l.h=l.ma=e.head(l.i),l.prog=c,e.project(l),l.lane=a%2?3:-3,xe.push(l),l.human&&(se=l)}),i&&(se=null);for(let o of qt.d.items)for(let a of[-5,-1.7,1.7,5]){let l=Math.round(o*e.n),c=new Je;c.add(new me(N1,F1),new me(O1,z1)),e.at(l,a,1.5,c.position),Wi.add(c),ya.push({g:c,x:c.position.x,y:c.position.y,z:c.position.z,t:0})}if(us=qt.d.crates?new ga(e,qt.d.crates,Wi):null,St.mode=i?"demo":"count",St.t=i?0:-4.2,St.beep=4,St.ended=0,St.k=n,St.rocket=0,St.camH=xe[0].h,St.camY=null,i)for(let o of xe)o.v=20;Jt.play(i?null:qt.d.music,11+n*7),Jt.hush(0),xt("hud").hidden=i,xt("touch").hidden=i||!or,document.body.classList.toggle("touch",or),$r={},Jr(""),xt("note").textContent="",i||ba()}function fs(n,t=1.15){return n.inv>0||n.spin>0||n.fall?!1:n.shield>0?(n.shield=0,n.inv=.8,Zr(n.x,n.y,n.z,[10475775,16777215]),n.human&&Jt.fx("shield"),!1):(n.spin=t,n.spinL=t,n.dd=0,n.ch=0,n.boost=0,Zr(n.x,n.y,n.z,[16765503,16736069,16777215]),n.human&&(Jt.fx("hit"),navigator.vibrate?.(60)),!0)}function ds(n,t){n.boost=Math.max(n.boost,t),n.human&&Jt.fx("boost")}function Cu(n){if(!n.item||n.rolling>0||n.spin>0||n.fall)return;let t=n.item,e={x:Math.sin(n.ma),z:Math.cos(n.ma)};if(t==="triple"&&--n.cnt>0){ds(n,1.1),n.human&&ba();return}if(n.item=null,(t==="pepper"||t==="triple")&&ds(n,1.3),t==="shield"&&(n.shield=9,n.human&&Jt.fx("shield")),t==="slime"){let i=new me(B1,le.kart),s={x:n.x-e.x*3.4,z:n.z-e.z*3.4,i:n.i};qt.tr.project(s),qt.tr.gap[s.i]||(i.position.set(s.x,qt.tr.ground(s.s,s.i)+.05,s.z),Wi.add(i),ir.push({m:i,x:s.x,z:s.z,y:i.position.y,t:45})),n.human&&Jt.fx("drop")}if(t==="fire"||t==="ghost"){let i=new me(t==="fire"?k1:V1,le.glow),s=t==="ghost"?xe.filter(r=>r!==n&&!r.done&&r.place<n.place).sort((r,o)=>o.place-r.place)[0]:null;Wi.add(i),Xr.push({m:i,k:t,own:n,tgt:s,x:n.x+e.x*3,z:n.z+e.z*3,y:n.y,i:n.i,h:n.ma,v:Math.max(n.v+18,50),t:t==="fire"?4:9,a:0}),n.human&&Jt.fx("shoot")}if(t==="storm"){for(let i of xe)i!==n&&i.place<n.place&&!i.done&&fs(i,.7)&&(i.small=4);xt("gl").animate?.([{filter:"brightness(1.35)"},{filter:"none"}],450),Jt.fx("storm")}n.human&&ba()}function H1(n,t,e){let i=qt.tr,s=wa[St.cls??1],r=s.v;for(let v of["boost","spin","inv","small","shield","hop"])n[v]>0&&(n[v]-=e,v==="spin"&&n.spin<=0&&(n.inv=1.6));if(n.rolling>0&&(n.rolling-=e)<=0&&(n.item=U1(n.place),n.cnt=3,n.aiT=.8+Math.random()*4,n.human&&(Jt.fx("got"),ba())),n.fall){if(n.fall-=e,n.vy-=26*e,n.y+=n.vy*e,n.x+=Math.sin(n.ma)*n.v*e*.6,n.z+=Math.cos(n.ma)*n.v*e*.6,n.fall<=0){n.fall=0;let v=n.safe;if(i.gap[i.w(v+6)]||i.gap[i.w(v+14)]||i.gap[v])for(;!i.gap[v];)v=i.w(v+1);for(;i.gap[v];)v=i.w(v+1);v=i.w(v+3);let _=i.at(v,0),F=n.s;n.x=_.x,n.z=_.z,n.y=_.y+4,n.i=v,n.vy=0,n.v=0,n.h=n.ma=i.head(v),i.project(n),n.prog+=rh(n.s-F),n.inv=1.8,n.air=.1,n.human&&(St.camH=n.h,St.camY=null)}return}let o=qt.d.tunnel==="ice"&&i.tun[n.i],a=qt.d.tunnel==="lava"&&i.tun[n.i],l=Math.abs(n.lat)>i.hw+.3&&!n.air,c=r*n.top*(n.mult||1);n.small>0&&(c*=.8),l&&n.boost<=0&&(c*=a?.42:.58),n.boost>0&&(c*=1.34),a&&l?(Math.random()<.5&&bi(n.x+Ee(2),n.y+.3,n.z+Ee(2),Ee(2),5,Ee(2),16742938,.8,.5),n.boost<=0&&(n.burn=(n.burn||0)+e)>.7&&(n.burn=0,fs(n))):n.burn=0,n.spin>0?n.v-=n.v*2.6*e:t.brake&&!t.gas?n.v=Math.max(-8,n.v-(n.v>0?42:16)*e):t.gas?n.v<c?n.v=Math.min(c,n.v+n.acc*(n.boost>0?3.4:1.05-.72*qe(n.v/c,0,1))*e):n.v=Math.max(c,n.v-(l?46:16)*e):n.v-=Math.sign(n.v)*Math.min(Math.abs(n.v),13*e);let h=n.spin>0?0:qe(t.steer,-1,1);n.steer+=(h-n.steer)*Math.min(1,e*11);let f=t.drift&&!n.wasD;if(n.wasD=t.drift,f&&n.spin<=0&&(n.air>.12?n.trick||(n.trick=1,n.trickT=0,n.human&&Jt.fx("hop")):n.v>r*.45&&(n.hop=.22,n.human&&Jt.fx("hop"))),t.drift&&!n.dd&&n.hop<=.08&&!n.air&&Math.abs(h)>.25&&n.v>r*.5&&n.spin<=0&&(n.dd=Math.sign(h),n.ch=0,n.lvl=0),n.dd){n.ch+=e*(h*n.dd>.2?1.25:.7)*(l?0:1);let v=n.ch>2.9?3:n.ch>1.7?2:n.ch>.75?1:0;v>n.lvl&&(n.lvl=v,n.human&&Jt.fx("charge")),(!t.drift||n.v<r*.42||n.spin>0)&&(n.lvl&&n.spin<=0&&!t.drift&&ds(n,[0,.55,1.05,1.7][n.lvl]),n.dd=0,n.ch=0,n.lvl=0)}let u=qe(Math.abs(n.v)/(r*.35),0,1)*Math.sign(n.v||1),d=n.turn*(r/32)*(n.air?.45:1);n.h-=(n.dd?n.dd*(.98+.55*n.steer*n.dd)*d*1:n.steer*d*.98)*u*e,n.ma+=Gi(n.h-n.ma)*Math.min(1,e*(o?n.dd?2.4:2.9:n.dd?5:10)),n.x+=Math.sin(n.ma)*n.v*e,n.z+=Math.cos(n.ma)*n.v*e;let g=n.s;i.project(n),n.prog+=rh(n.s-g);let x=i.hw+i.sh-1.05,m=i.open[n.i]&&s.open;if(Math.abs(n.lat)>x&&!m&&!i.gap[n.i]){let v=Math.sign(n.lat),_=n.lat-x*v,F=i.head(n.i),A=Gi(n.ma-F);n.x-=i.rx[n.i]*_,n.z-=i.rz[n.i]*_,n.lat=x*v;let L=Math.abs(Math.sin(A));if(Math.sin(A)*-v>0){let U=Math.cos(A)>0?F:F+Math.PI;n.ma+=Gi(U-n.ma)*.85,n.h+=Gi(U-n.h)*Math.min(1,e*7+L*.25),L>.22?(n.v*=1-L*.55,n.human&&Jt.fx("bump"),Zr(n.x,n.y,n.z,[16777215,16765503],6,6,.4)):n.v*=1-e*.8}}let p=i.ground(n.s,n.i);if(m&&Math.abs(n.lat)>i.hw+i.sh+.3&&(p=-1e3),!n.air){let v=(p-n.y)/e;p>n.y-.3-Math.abs(n.v)*e*.3?(n.vy=qe(v,-14,14),n.y=p,Math.abs(n.lat)<i.hw&&!i.gap[n.i]&&(n.safe=n.i)):n.air=.01}if(n.air)if(n.air+=e,n.vy-=(qt.d.grav||27)*e,n.y+=n.vy*e,n.trick&&(n.trickT+=e),n.y<=p&&n.y>p-4){if(n.y=p,n.vy<-9)for(let v=0;v<8;v++)bi(n.x+Ee(2),n.y+.3,n.z+Ee(2),Ee(6),2,Ee(6),16777215,.7,.4);n.air=0,n.vy=0,n.trick&&ds(n,.7),n.trick=0}else(p>-900?n.y<p-5:n.y<i.yAt(n.s)-9)&&(n.fall=1.1,n.trick=0,n.dd=0,n.air=0,n.human&&Jt.fx("fall"));if(!n.air)for(let v of i.pads)Math.abs(n.i-v.i)<2&&Math.abs(n.lat-v.lat)<v.w+.6&&n.boost<.5&&ds(n,.9);if(!n.air)for(let v of i.ramps)n.s>v.s&&n.s<v.s+v.len&&n.boost<.4&&(n.boost=.6);let b=Math.floor(n.prog/i.L);b>n.lap&&(n.lap=b,b>0&&(n.laps.push(St.t-n.laps.reduce((v,_)=>v+_,0)),b>=Hr&&!n.done?X1(n):n.human&&!n.done&&(Jt.fx("lap"),Jr(b===Hr-1?"Final lap!":"Lap "+(b+1),1.4),b===Hr-1&&Jt.hurry())))}var rh=n=>{let t=qt.tr.L;return n>t/2?n-t:n<-t/2?n+t:n};function W1(n,t){let e=qt.tr,i=wa[St.cls??1];n.laneT-=t,n.laneT<=0&&(n.laneT=1.5+Math.random()*3,n.lane=(Math.random()-.5)*e.hw*1.25);let s=5+Math.round(Math.max(6,n.v)*.2),r=e.w(n.i+s),o=n.lane,a=e.cv[e.w(n.i+s+4)];o=qe(o+qe(a*130,-4,4),-e.hw+1.6,e.hw-1.6),e.open[r]&&i.open&&(o*=.5);for(let u of ir){let d=u.x-n.x,g=u.z-n.z,x=d*Math.sin(n.ma)+g*Math.cos(n.ma);if(x>0&&x<22){let m={x:u.x,z:u.z,i:e.w(n.i+Math.round(x/e.st))};e.project(m,6),Math.abs(m.lat-o)<3&&n.skill>.25&&(o=m.lat+(m.lat>0?-4:4))}}for(let u of qt.movers){let d=rh((u.i-n.i)*e.st);if(d>0&&d<26&&n.skill>.3){let g={x:u.x,z:u.z,i:u.i};e.project(g,2),Math.abs(g.lat-o)<3.2&&(o=g.lat>0?g.lat-4.5:g.lat+4.5)}}let l=e.x[r]+e.rx[r]*o,c=e.z[r]+e.rz[r]*o,h=Gi(Math.atan2(l-n.x,c-n.z)-n.h),f=se&&!se.done?qe((se.prog-n.prog)/90,-1,1):0;if(n.mult=(n.human?.97:i.ai+(n.skill-.5)*.06-n.slot*.002)+f*i.rb,n.item&&n.rolling<=0&&!n.done&&(n.aiT-=t)<0){let u=xe.some(x=>x!==n&&x.place===n.place-1&&n.prog>x.prog-45),d=xe.some(x=>x.place===n.place+1&&x.prog>n.prog-18),g=n.item;((g==="fire"?u:g==="slime"?d:!(g==="pepper"||g==="triple")||Math.abs(e.cv[r])<.012&&!(e.open[r]&&i.open))||n.aiT<-9)&&(Cu(n),n.item&&(n.aiT=1.5))}return n.stuck=Math.abs(n.v)<3&&St.mode!=="count"&&!n.fall&&n.spin<=0?n.stuck+t:0,n.stuck>1.5&&(n.h=n.ma=e.head(n.i),n.stuck=0),{steer:qe(-h*3.2,-1,1),gas:Math.abs(h)<1.3||n.v<12,brake:Math.abs(h)>1.3&&n.v>12,drift:0}}function X1(n){if(n.done=1,n.time=St.t,!n.human)return;St.ended=St.t;let t=dh().indexOf(n)+1;n.place=t,Jr(t===1?"You win!":t+ch[t-1]+"!",3),Jt.fx("win"),xt("touch").hidden=!0;let e=St.k+"-"+St.cls;(!De.best[e]||n.time<De.best[e])&&(De.best[e]=n.time,pn.set("best",De.best),xt("note").textContent="New best time")}var dh=()=>[...xe].sort((n,t)=>n.done&&t.done?n.time-t.time:n.done?-1:t.done?1:t.prog-n.prog);function Ru(n){St.t+=n;let t=qt.tr;if(St.mode==="count"){let e=Math.ceil(-St.t);e<St.beep&&e>0&&e<=3&&(St.beep=e,Jr(e),Jt.fx("beep"));let i=Te.gas||Te.drift;if(i&&!St.held&&(St.held=1,St.rocket=St.t),i||(St.held=0),St.t>=0){St.mode="race",Jr("Go!",.9),Jt.fx("go"),St.held&&St.rocket>-1.35&&St.rocket<-.15&&(ds(se,1.4),se.v=14,xt("note").textContent="Rocket start",Yr=1.5);for(let s of xe)!s.human&&s.skill>.75&&(s.boost=.8)}return}for(let e of xe){let i;e.human&&!e.done?(i={steer:qe(Te.right-Te.left+Te.stick,-1,1),gas:or&&!Te.kb?!Te.brake:Te.gas,brake:Te.brake,drift:Te.drift},e.mult=1,Te.item&&(Te.item=0,Cu(e))):i=W1(e,n),H1(e,i,n)}for(let e=0;e<xe.length;e++)for(let i=e+1;i<xe.length;i++){let s=xe[e],r=xe[i];if(s.fall||r.fall||Math.abs(s.y-r.y)>2)continue;let o=r.x-s.x,a=r.z-s.z,l=Math.hypot(o,a);if(l<2.3&&l>.01){let c=2.3-l,h=r.wt/(s.wt+r.wt),f=o/l,u=a/l;s.x-=f*c*h,s.z-=u*c*h,r.x+=f*c*(1-h),r.z+=u*c*(1-h);let d=(Math.sin(s.ma)*f+Math.cos(s.ma)*u)*s.v-(Math.sin(r.ma)*f+Math.cos(r.ma)*u)*r.v;d>3&&(s.v-=d*h*.35,r.v+=d*(1-h)*.35,(s.human||r.human)&&Jt.fx("bump")),s.shield>0&&fs(r),r.shield>0&&fs(s)}}for(let e of xe){let i=0;if(!e.dd&&e.v>20){for(let s of xe)if(s!==e){let r=s.prog-e.prog;r>3&&r<13&&Math.abs(s.lat-e.lat)<1.8&&(i=1)}}e.slip=i?e.slip+n:Math.max(0,e.slip-n*2),e.slip>1.5&&(e.slip=0,ds(e,.8))}for(let e of ya){if(e.t>0){e.t-=n,e.g.visible=e.t<=0;continue}for(let i of xe)if(Math.abs(i.y-e.y+1.5)<3&&(i.x-e.x)**2+(i.z-e.z)**2<5){e.t=3,e.g.visible=!1,Zr(e.x,e.y-1,e.z,[16765503,16736196,5763327],14,9,.5),!i.item&&!(i.rolling>0)&&!i.done&&(i.rolling=1.2,i.human&&Jt.fx("box"));break}}if(us){for(let e of us.list)if(e.t<=0){for(let i of xe)if(Math.abs(i.y-e.y)<2&&(i.x-e.x)**2+(i.z-e.z)**2<4.4&&!i.fall){us.hit(e,i,Sn==="low"),i.boost<.35&&i.spin<=0&&(i.boost=.35),i.human&&Jt.fx("crate");break}}us.step(n)}for(let e of ir){e.t-=n;for(let i of xe)e.t>0&&!i.air&&Math.abs(i.y-e.y)<2&&(i.x-e.x)**2+(i.z-e.z)**2<4.2&&(fs(i),e.t=0);e.t<=0&&Wi.remove(e.m)}ir=ir.filter(e=>e.t>0);for(let e of Xr){if(e.t-=n,e.a+=n,e.tgt){let s=Math.hypot(e.tgt.x-e.x,e.tgt.z-e.z),r=e.tgt.x,o=e.tgt.z;if(s>18){let a=t.w(e.i+7);r=t.x[a],o=t.z[a]}e.h+=Gi(Math.atan2(r-e.x,o-e.z)-e.h)*Math.min(1,n*9)}e.x+=Math.sin(e.h)*e.v*n,e.z+=Math.cos(e.h)*e.v*n,t.project(e);let i=t.hw+t.sh-.8;if(Math.abs(e.lat)>i){let s=Math.sign(e.lat),r=e.lat-i*s;e.x-=t.rx[e.i]*r,e.z-=t.rz[e.i]*r;let o=t.head(e.i);e.h=o-Gi(e.h-o)}e.y=t.yAt(e.s),e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.k==="fire"?Fn*14:0,e.h,0),e.k==="fire"&&(e.m.rotation.x=0,e.m.position.y+=Math.abs(Math.sin(e.a*9))*.7),bi(e.x,e.y+.9,e.z,Ee(2),1.5,Ee(2),e.k==="fire"?[16738842,16765503][Math.random()*2|0]:11849983,.8,.35);for(let s of xe)if((s!==e.own||e.a>.7)&&Math.abs(s.y-e.y)<3&&(s.x-e.x)**2+(s.z-e.z)**2<4.6){fs(s)&&e.own.human&&s!==e.own&&(xt("note").textContent="You hit "+Mn[s.r].name.split(" ")[0],Yr=1.4),e.t=0;break}e.t<=0&&(Wi.remove(e.m),Zr(e.x,e.y,e.z,e.k==="fire"?[16738842,16765503]:[11849983,16777215],12,8,.5))}Xr=Xr.filter(e=>e.t>0);for(let e of qt.movers)for(let i of xe)Math.abs(i.y-e.y)<2.4&&(i.x-e.x)**2+(i.z-e.z)**2<5.4&&fs(i);dh().forEach((e,i)=>e.place=i+1)}var Y1=[16777215,5227519,16752686,14966015],Z1=new D(0,1,0),Nn=new D,nr=new D;function $1(n){us?.draw();for(let t of xe){let e=t.m,i=qt.tr,s=qt.tr.yAt(t.s+1.4),r=qt.tr.yAt(t.s-1.4),o=t.air?-qe(t.vy*.035,-.5,.5):-Math.atan2(s-r,2.8);for(let x of i.ramps)!t.air&&t.s>x.s&&t.s<x.s+x.len&&(o-=x.h/x.len);t.pitch=va(t.pitch||0,o*Math.cos(t.h-i.head(t.i)),Math.min(1,n*12)),t.yaw=va(t.yaw,t.dd?-t.dd*.42:-t.steer*.1,Math.min(1,n*9)),e.g.position.set(t.x,t.y+(t.hop>0?Math.sin(t.hop/.22*Math.PI)*.7:0),t.z),e.g.rotation.set(0,t.h+t.yaw+(t.spin>0?(1-t.spin/t.spinL)*Math.PI*4:0)+(t.trick?Math.min(1,t.trickT/.45)*Math.PI*2:0),0);let a=va(e.g.scale.x,t.small>0?.55:1,Math.min(1,n*8));e.g.scale.setScalar(a),e.g.visible=!(t.inv>0&&t.spin<=0&&Math.sin(Fn*38)>.4),e.body.rotation.set(t.pitch,0,qe((t.dd?t.dd*.1:0)+t.steer*.06,-.2,.2)),e.body.position.y=t.v>2?Math.sin(Fn*34+t.r)*.018:0,e.drv.rotation.z=t.steer*.22,e.drv.scale.set(1.05,1.05+Math.sin(Fn*9+t.r)*.02,1.05),e.drv.position.y=.62,e.wheels.forEach((x,m)=>{x.children[0].rotation.x+=t.v*n/.42,x.rotation.y=m<2?-t.steer*.42:0});let l=e.g.position.distanceToSquared(Ze.position),c=t===se||l<Si[Sn].cast**2;e.cast!==c&&(e.cast=c,e.casters.forEach(x=>x.castShadow=c)),e.detail.visible=t===se||l<Si[Sn].detail**2,e.shield.visible=t.shield>0&&(t.shield>2||Math.sin(Fn*20)>0);let h=i.gap[t.i]?-1e3:i.yAt(t.s),f=e.mir;f.visible=e.g.visible&&!t.fall&&h>-900&&t.y>h-.3&&l<Si[Sn].mirror**2,f.visible&&(f.position.set(t.x,2*h-e.g.position.y,t.z),f.rotation.y=e.g.rotation.y,f.scale.set(a,-a,a),f.material.uniforms.uY.value=h);let u=(x,m=.3)=>Nn.set(x*.95,m,-1.3).applyAxisAngle(Z1,e.g.rotation.y).add(e.g.position),d=!se||Math.hypot(t.x-se.x,t.z-se.z)<60,g=n*60;if(!(!d||t.fall)){if(t.dd&&!t.air&&Math.random()<g*.9)for(let x of[-1,1])u(x),bi(Nn.x,Nn.y,Nn.z,Ee(5),2+Math.random()*3,Ee(5),Y1[t.lvl],t.lvl?.42:.55,.28,t.lvl?9:0);if(t.boost>0)for(let x of[-.4,.4])Math.random()<g&&(u(x,.75),bi(Nn.x,Nn.y,Nn.z,Ee(1.5)-Math.sin(t.ma)*3,Ee(1.5),Ee(1.5)-Math.cos(t.ma)*3,Math.random()<.5?16765503:16734751,.75,.22));!t.air&&Math.abs(t.lat)>i.hw&&t.v>8&&Math.random()<g*.4&&(u(Math.random()<.5?-1:1),bi(Nn.x,Nn.y,Nn.z,Ee(3),2,Ee(3),[15257754,5069384,16777215,16748504,10130616,8034904,16765156,10148480][qt.k],.8,.5))}}if(ya.forEach((t,e)=>{t.t<=0&&(t.g.rotation.y=Fn*1.7+e,t.g.position.y=t.y+Math.sin(Fn*2.4+e)*.2)}),qt.k===0&&Math.random()<n*26){let t=qt.M;bi(t.x+Ee(14),t.y0+t.H,t.z+Ee(14),Ee(14),18+Math.random()*20,Ee(14),Math.random()<.6?16742938:5915720,4+Math.random()*3,2.4,14)}if(qt.k===2&&(se||xe[0])){let t=Ze.position;if(!qt.tr.tun[(se||xe[0]).i])for(let e=0;e<2;e++)bi(t.x+Ee(40)+Math.sin(St.camH)*18,t.y+8,t.z+Ee(40)+Math.cos(St.camH)*18,Ee(3),-7,Ee(3),16777215,.22,1.8)}}function J1(n){if(St.mode==="demo"){let l=xe[2];nr.set(l.x,l.y+1.5,l.z);let c=St.camY==null;St.camY=1,Nn.set(l.x+Math.sin(l.h+2.7)*11,l.y+5,l.z+Math.cos(l.h+2.7)*11),Ze.position.lerp(Nn,c?1:Math.min(1,n*4)),St.camH=l.h,Ze.fov=Ze.aspect<1?82:62,Ze.updateProjectionMatrix(),Ze.lookAt(nr),qt.update(0,Fn,nr);return}let t=se;St.camH+=Gi(t.ma+(t.dd?-t.dd*.1:0)-St.camH)*Math.min(1,n*6);let e=St.mode==="count"?qe((-St.t-2.4)/1.8,0,1):0,i=e*e,s=St.camH,r=7.2+i*5+(Ze.aspect<1?.8:0),o=3.7+i*2;St.camY=St.camY==null?t.y:St.camY+(t.y-St.camY)*Math.min(1,n*(t.fall?1:12)),St.D=va(St.D||r,r,Math.min(1,n*5)),Ze.position.set(t.x-Math.sin(s)*St.D,St.camY+o,t.z-Math.cos(s)*St.D),nr.set(t.x+Math.sin(St.camH)*5*(1-i),(t.fall?t.y:St.camY)+1.5,t.z+Math.cos(St.camH)*5*(1-i));let a=Ze.aspect<1?80:66;Ze.fov+=(a-Ze.fov)*Math.min(1,n*5),Ze.updateProjectionMatrix(),Ze.lookAt(nr)}var $r={},oh=0,Yr=0,Vi,Ma=n=>(n=Math.max(0,n),Math.floor(n/60)+":"+(n%60).toFixed(1).padStart(4,"0")),ih=(n,t,e)=>{$r[n]!==t&&($r[n]=t,e?xt(n).innerHTML=t:xt(n).textContent=t)};function Jr(n,t=1){let e=xt("msg");e.textContent=n,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"),oh=t}function ba(){let n=se.item?Eu(se.item):"";xt("slot").innerHTML=n,xt("tI").innerHTML=n,xt("tI").style.opacity=se.item?1:.55}function q1(n){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let o=0;o<n.n;o++)t=Math.min(t,n.x[o]),e=Math.max(e,n.x[o]),i=Math.min(i,n.z[o]),s=Math.max(s,n.z[o]);let r=1/Math.max(e-t,s-i);return(o,a,l)=>[l/2-(o-(t+e)/2)*r*l*.84,l/2-(a-(i+s)/2)*r*l*.84]}function ph(n,t,e,i,s,r){let o=q1(t);n.lineJoin="round";for(let[a,l]of[[i*1.9,r],[i,s]]){n.beginPath();for(let c=0;c<t.n;c+=3)n.lineTo(...o(t.x[c],t.z[c],e));n.closePath(),n.lineWidth=a,n.strokeStyle=l,n.stroke()}return o}function K1(){Vi=document.createElement("canvas"),Vi.width=Vi.height=340;let n=Vi.getContext("2d");Vi.f=ph(n,qt.tr,340,14,"#ffffff","#1d1233");let[t,e]=Vi.f(qt.tr.x[0],qt.tr.z[0],340);n.fillStyle="#ff5f45",n.fillRect(t-16,e-4,32,8)}function j1(n){if(oh>0&&(oh-=n)<=0&&(xt("msg").textContent=""),Yr>0&&(Yr-=n)<=0&&(xt("note").textContent=""),ih("pos",se.place+`<small>${ch[se.place-1]}</small>`,1),ih("lap",`Lap ${qe(se.lap+1,1,Hr)}/${Hr}`),ih("time",Ma(se.done?se.time:St.t)),se.rolling>0){let s=Object.keys(Tu),r=s[Math.floor(Fn*14)%s.length];$r.roll!==r&&($r.roll=r,xt("slot").innerHTML=xt("tI").innerHTML=Eu(r),xt("tI").style.opacity=1)}let t=xt("chg");t.style.opacity=se.dd?1:0,se.dd&&(t.firstChild.style.width=qe(se.ch/2.9,0,1)*100+"%",t.firstChild.style.background=["#fff","#4fc3ff","#ffa02e","#e45cff"][se.lvl]);let e=St.mode==="race"&&!se.done&&!se.fall&&se.v>4&&Math.cos(se.ma-qt.tr.head(se.i))<-.4;St.wrong=e?(St.wrong||0)+n:0,St.wrong>.8&&(xt("note").textContent="Wrong way! Turn around",Yr=.3);let i=xt("map").getContext("2d");i.clearRect(0,0,340,340),i.drawImage(Vi,0,0);for(let s of[...xe].reverse().sort((r,o)=>r.human-o.human)){let[r,o]=Vi.f(s.x,s.z,340);i.beginPath(),i.arc(r,o,s.human?17:11,0,7),i.fillStyle="#"+new It(Mn[s.r].col).getHexString(),i.fill(),i.lineWidth=s.human?6:3,i.strokeStyle=s.human?"#c8f23a":"#1d1233",i.stroke()}}var qr=0,Gr=0,ah=0,wi=!1,sh=0,_a=0,sr=pn.get("fps",!1);function Iu(n){Fn+=n;let t=Math.max(1,Math.ceil(n*60-.01));for(let e=0;e<t;e++)Ru(n/t)}function mh(n){$1(n),J1(n),qt.adapt((se||xe[2]).i,n);let t=se||xe[2];qt.update(n,Fn,nr.set(t.x,t.y,t.z)),L1(n),jc.value=Su.uniforms.h.value=In.domElement.height/(2*Math.tan(Ze.fov*Math.PI/360)),In.render(Hi,Ze),se&&j1(n)}function Pu(n){requestAnimationFrame(Pu);let t=(n-qr)/1e3;if(qr=n,wi||!qt||St.mode==="menu"||St.mode==="load")return;let e=qe(t,.001,.066);Iu(e),mh(e),Jt.tick();let i=se;if(Jt.engine(i?qe(Math.abs(i.v)/45,0,1.2)+(i.dd?.12:0)+(St.mode==="count"&&Te.gas?.4:0):0,i&&!i.done?1:0),se?.done&&St.t-St.ended>4&&xt("res").hidden&&Du(),t<.2&&(sh++,_a+=t,_a>.5&&(sr&&(xt("fps").textContent=Math.round(sh/_a)+" fps"),sh=_a=0)),++ah>60&&t<.2){Gr=Gr*.95+t*.05;let s=Si[Sn];ah%60===0&&Gr>(Sn==="low"?.03:.0205)&&Wr>s.floor&&(Wr=Math.max(s.floor,Wr*.85),Kr(),Gr=.016)}}var Q1=["title","pick","spick","pause","res"],ps=n=>{Q1.forEach(t=>xt(t).hidden=t!==n)},lh=["Monster Cup","Explorer Cup"],yu=n=>hs.slice(n*4,n*4+4),bn=null,Ta=!1,gh=[];function jr(){bn=null,se=null,wi=!1,ps("title"),St.cls=1,uh(0,{demo:!0});for(let n=0;n<270;n++)Ru(1/60)}function t_(n,t){xt("loadmsg").textContent=n,xt("load").hidden=!1,requestAnimationFrame(()=>setTimeout(()=>{t(),xt("load").hidden=!0,qr=performance.now()},30))}function lr(n,t){ps(""),St.mode="menu",t_(hs[n].name,()=>{St.cls=De.speed,uh(n,{grid:t})})}function Ea(){St.mode="menu",Jt.engine(0,0),ps("pick"),xh()}function xh(){let n=Mn[De.racer];xt("racers").innerHTML=Mn.map((t,e)=>`<button class="rc" id="rc${e}" aria-pressed="${e===De.racer}"><img src="${gh[e]}" alt="">${t.name.split(" ")[0]}</button>`).join(""),xt("rname").textContent=n.name,xt("rstats").innerHTML=["Top speed","Take-off","Handling","Weight"].map((t,e)=>`<div class="stat">${t}<i><b style="width:${n.st[e]*20}%"></b></i></div>`).join(""),[...xt("speed").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===De.speed)),xt("pGo").textContent=Ta?"Choose a stage":"Choose a cup"}xt("racers").onclick=n=>{let t=n.target.closest(".rc");t&&(De.racer=+t.id.slice(2),pn.set("racer",De.racer),Jt.fx("click"),xh(),xt(t.id).focus())};[...xt("speed").children].forEach((n,t)=>n.onclick=()=>{De.speed=t,pn.set("speed",t),Jt.fx("click"),xh()});xt("bGP").onclick=()=>{Jt.start(),Ta=!1,Jt.fx("click"),Ea()};xt("bOne").onclick=()=>{Jt.start(),Ta=!0,Jt.fx("click"),Ea()};xt("pBack").onclick=jr;xt("sBack").onclick=Ea;xt("pGo").onclick=()=>{Jt.fx("click"),Ta?_h():Lu()};function Lu(){ps("spick"),xt("spickT").textContent="Choose a cup",xt("stages").className="cups";let n=pn.get("trophies",{});xt("stages").innerHTML=lh.map((t,e)=>{let i=n[e+"-"+De.speed];return`<button class="cp" id="cp${e}" style="background:${["#3a2a78","#1f6b3a"][e]}"><b>${t}</b><span class="maps">${'<canvas width="150" height="150"></canvas>'.repeat(4)}</span><small>${yu(e).map(s=>s.name).join(", ")}${i?`<br>Best on ${wa[De.speed].n.toLowerCase()}: ${["gold","silver","bronze"][i-1]} trophy`:""}</small></button>`}).join(""),lh.forEach((t,e)=>{let i=xt("cp"+e);i.querySelectorAll("canvas").forEach((s,r)=>{let o=yu(e)[r];ph(s.getContext("2d"),new Qs(o),150,8,o.c2,"#1d1233")}),i.onclick=()=>{Jt.fx("click"),bn={c:e,n:0,pts:Mn.map(()=>0)},lr(e*4)}}),xt("spick").scrollTop=0}function _h(){ps("spick"),xt("spickT").textContent="Choose a stage",xt("stages").className="",xt("stages").innerHTML=hs.map((n,t)=>{let e=t%4?"":`<h3>${lh[t/4]}</h3>`,i=De.best[t+"-"+De.speed];return e+`<button class="sg" id="sg${t}" style="background:${n.c1}"><canvas width="184" height="184"></canvas><span><b>${n.name}</b><small>${n.blurb}${i?`<br>Best on ${wa[De.speed].n.toLowerCase()}: ${Ma(i)}`:""}</small></span></button>`}).join(""),hs.forEach((n,t)=>{let e=xt("sg"+t);t===2&&(e.style.color="#fff"),ph(e.querySelector("canvas").getContext("2d"),new Qs(n),184,9,n.c2,"#1d1233"),e.onclick=()=>{Jt.fx("click"),lr(t)}})}function Mu(n){xt("resL").innerHTML=n.map(t=>`<li class="${t.r===De.racer?"me":""}"><span>${t.n}</span><img src="${gh[t.r]}" alt=""><span>${Mn[t.r].name.split(" ")[0]}</span><span>${t.a}</span><span>${t.b}</span></li>`).join("")}function Du(){let n=dh(),t=se.time;xt("hud").hidden=!0,ps("res"),Jt.hush(1);let e=n.indexOf(se)+1;if(xt("resT").textContent=e===1?"You won the race":`You came ${e}${ch[e-1]}`,Mu(n.map((i,s)=>({r:i.r,n:s+1,a:i.done?Ma(i.time):Ma(t+(3*qt.tr.L-i.prog)/27),b:bn?"+"+vu[s]:""}))),!bn){xt("resGo").textContent="Race again",xt("resGo").onclick=()=>lr(St.k);let i=xt("resBack");i||(i=document.createElement("button"),i.id="resBack",i.className="btn alt",i.textContent="Other stages",xt("resGo").after(i)),i.hidden=!1,i.onclick=()=>{St.mode="menu",Jt.play(null),Jt.engine(0,0),_h()};return}xt("resBack")&&(xt("resBack").hidden=!0),n.forEach((i,s)=>bn.pts[i.r]+=vu[s]),xt("resGo").textContent="Standings",xt("resGo").onclick=()=>{Jt.fx("click");let i=Mn.map((s,r)=>({r,p:bn.pts[r]})).sort((s,r)=>r.p-s.p||(r.r===De.racer)-(s.r===De.racer));if(Mu(i.map((s,r)=>({r:s.r,n:r+1,a:s.p+" pts",b:""}))),bn.n++,bn.n<4){xt("resT").textContent=`After race ${bn.n} of 4`,xt("resGo").textContent="Next: "+hs[bn.c*4+bn.n].name;let s=i.map(r=>r.r).reverse();xt("resGo").onclick=()=>lr(bn.c*4+bn.n,s)}else{let s=i.findIndex(r=>r.r===De.racer);if(xt("resT").textContent=["Champion! Gold trophy","Silver trophy","Bronze trophy"][s]||`Grand Prix over: ${s+1}th`,s<3){Jt.fx("win");let r=pn.get("trophies",{}),o=bn.c+"-"+St.cls;(!r[o]||s+1<r[o])&&(r[o]=s+1,pn.set("trophies",r)),xt("resL").insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 100 90" style="display:block;height:120px;margin:0 auto 8px"><path d="M22 10h56v22a28 28 0 0 1-56 0z" fill="${["#ffcf3f","#d5dbe8","#d98a4e"][s]}"/><path d="M22 16H8q0 24 20 26M78 16h14q0 24-20 26" fill="none" stroke="${["#ffcf3f","#d5dbe8","#d98a4e"][s]}" stroke-width="6"/><path d="M45 56h10v14h14v12H31V70h14z" fill="${["#e0a81e","#a9b2c6","#b56b34"][s]}"/><circle cx="41" cy="28" r="5" fill="#1d1233"/><circle cx="59" cy="28" r="5" fill="#1d1233"/><path d="M38 40q12 8 24 0" stroke="#1d1233" stroke-width="4" fill="none"/></svg>`)}xt("resGo").textContent="Back to title",xt("resGo").onclick=jr}}}var Aa=n=>{n&&!(St.mode==="race"||St.mode==="count")||n&&!xt("res").hidden||(wi=n,ps(n?"pause":""),Jt.engine(0,0),n||(qr=performance.now()))};xt("bPause").onclick=()=>Aa(!0);xt("pzGo").onclick=()=>Aa(!1);xt("pzQuit").onclick=jr;xt("pzRe").onclick=()=>{wi=!1;let n=xe.sort((t,e)=>t.slot-e.slot).map(t=>t.r);lr(St.k,n)};var Uu=()=>xt("pzSnd").textContent="Sound: "+(Jt.on?"on":"off");Jt.on=pn.get("sound",!0);Uu();xt("pzSnd").onclick=()=>{Jt.set(!Jt.on),pn.set("sound",Jt.on),Uu()};document.querySelectorAll(".qual").forEach(n=>n.onclick=()=>{Jt.fx("click"),fh(Sn==="low"?"high":"low"),wi&&mh(.001)});var Nu=()=>{xt("pzFps").textContent="Show fps: "+(sr?"on":"off"),xt("fps").hidden=!sr};xt("pzFps").onclick=()=>{sr=!sr,pn.set("fps",sr),Nu()};Nu();document.addEventListener("visibilitychange",()=>{document.hidden&&!wi&&Aa(!0)});var Fu={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",Space:"drift",ShiftLeft:"drift",ShiftRight:"drift"},Ou=()=>(St.mode==="race"||St.mode==="count")&&!wi&&xt("res").hidden;addEventListener("keydown",n=>{if((n.code==="Escape"||n.code==="KeyP")&&!n.repeat){Aa(!wi);return}if(!Ou())return;let t=Fu[n.code];t&&(Te[t]=1,Te.kb=1,n.preventDefault()),["KeyE","KeyX","Enter"].includes(n.code)&&!n.repeat&&(Te.item=1,n.preventDefault())});addEventListener("keyup",n=>{let t=Fu[n.code];t&&(Te[t]=0)});addEventListener("blur",()=>{for(let n in Te)n!=="kb"&&(Te[n]=0)});var rr=null,zu=0,Sa=xt("stick"),Bu=xt("knob"),e_=xt("rail"),ku=n=>{Te.stick=qe((n.clientX-zu)/46,-1,1),Bu.style.transform=`translateX(${Te.stick*38}px)`};Sa.addEventListener("pointerdown",n=>{if(rr!==null)return;n.preventDefault(),rr=n.pointerId,Te.kb=0,Sa.setPointerCapture(rr);let t=e_.getBoundingClientRect();zu=n.clientX>t.left-10&&n.clientX<t.right+10&&n.clientY>t.top-30?t.left+t.width/2:n.clientX,ku(n)});Sa.addEventListener("pointermove",n=>{n.pointerId===rr&&ku(n)});for(let n of["pointerup","pointercancel"])Sa.addEventListener(n,t=>{t.pointerId===rr&&(rr=null,Te.stick=0,Bu.style.transform="")});var vh=(n,t)=>{let e=xt(n);e.addEventListener("pointerdown",i=>{i.preventDefault(),Te.kb=0,e.setPointerCapture(i.pointerId),e.classList.add("on"),t(1)});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>{e.classList.remove("on"),t(0)})};vh("tD",n=>Te.drift=n);vh("tB",n=>Te.brake=n);vh("tI",n=>{n&&(Te.item=1)});addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("touchmove",n=>{Ou()&&n.preventDefault()},{passive:!1});xt("help").textContent=or?"Slide to steer. Hold Drift in corners, let go for a boost.":"Arrows or WASD to drive, Space to drift, E for items, Esc to pause";function n_(){let e=new is,i=new on(21,240/208,.1,50),s=document.createElement("canvas");s.width=240,s.height=208;let r=s.getContext("2d");e.add(new Ys(16777215,8943530,2.2));let o=new Zs(16777215,2.6);o.position.set(3,6,6),e.add(o),i.position.set(2.6,3,8.2),i.lookAt(0,1.45,0),In.setPixelRatio(1),In.setSize(240,208,!1),In.setClearColor(0,0);for(let a of Mn){let l=Hc(a);l.g.rotation.y=.12,e.add(l.g),In.render(e,i),r.clearRect(0,0,240,208),r.drawImage(In.domElement,0,0,240,208),gh.push(s.toDataURL()),e.remove(l.g)}Kr()}self.kart={G:St,input:Te,save:De,advance:Iu,render:mh,race:lr,startRace:uh,title:jr,results:Du,get karts(){return xe},get S(){return qt},get crates(){return us},cups:Lu,get me(){return se},setQuality:fh,halt(){wi=!0},cam:Ze,R:In,scene:Hi,stages:_h,picks:Ea};document.fonts?.load('20px "Titan One"').catch(()=>{}).finally(()=>{fh(Sn),Au(0),n_(),jr(),xt("load").hidden=!0,requestAnimationFrame(n=>{qr=n,Pu(n)})});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
