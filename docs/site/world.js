(()=>{var Na="170";var Nc=0,iA=1,Hc=2;var fc=1,Ha=2,gn=3,Nn=0,be=1,ze=2,Gn=0,bi=1,ri=2,sA=3,rA=4,kc=5,ti=100,Oc=101,zc=102,Jc=103,Yc=104,qc=200,Vc=201,Kc=202,Wc=203,ho=204,uo=205,jc=206,Xc=207,Zc=208,$c=209,tl=210,el=211,nl=212,il=213,sl=214,fo=0,go=1,po=2,Ri=3,mo=4,Eo=5,wo=6,Bo=7,ka=0,rl=1,ol=2,Pn=0,al=1,Al=2,cl=3,ll=4,hl=5,ul=6,Oa=7;var gc=300,Li=301,Fi=302,os=303,Co=304,yr=306,Mo=1e3,ii=1001,Qo=1002,Je=1003,dl=1004;var Ms=1005;var an=1006,Tr=1007;var si=1008;var Bn=1009,pc=1010,mc=1011,as=1012,za=1013,oi=1014,An=1015,ws=1016,Ja=1017,Ya=1018,Gi=1020,Ec=35902,wc=1021,Bc=1022,tn=1023,Cc=1024,Mc=1025,Ti=1026,Pi=1027,qa=1028,Va=1029,Qc=1030,Ka=1031;var Wa=1033,js=33776,Xs=33777,Zs=33778,$s=33779,xo=35840,vo=35841,Do=35842,yo=35843,Io=36196,So=37492,bo=37496,To=37808,_o=37809,Uo=37810,Ro=37811,Lo=37812,Fo=37813,Go=37814,Po=37815,No=37816,Ho=37817,ko=37818,Oo=37819,zo=37820,Jo=37821,tr=36492,Yo=36494,qo=36495,xc=36283,Vo=36284,Ko=36285,Wo=36286;var er=2300,jo=2301,_r=2302,oA=2400,aA=2401,AA=2402;var fl=3200,gl=3201;var ja=0,pl=1,Fn="",Se="srgb",Ji="srgb-linear",Ir="linear",se="srgb";var di=7680;var cA=519,ml=512,El=513,wl=514,vc=515,Bl=516,Cl=517,Ml=518,Ql=519,lA=35044;var hA="300 es",mn=2e3,nr=2001,Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ur=Math.PI/180,Xo=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function xl(i,t){return(i%t+t)%t}function Rr(i,t,e){return(1-e)*i+e*t}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,A,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c)}set(t,e,n,s,r,o,a,A,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],h=n[7],u=n[2],f=n[5],m=n[8],C=s[0],g=s[3],d=s[6],v=s[1],M=s[4],E=s[7],L=s[2],S=s[5],T=s[8];return r[0]=o*C+a*v+A*L,r[3]=o*g+a*M+A*S,r[6]=o*d+a*E+A*T,r[1]=c*C+l*v+h*L,r[4]=c*g+l*M+h*S,r[7]=c*d+l*E+h*T,r[2]=u*C+f*v+m*L,r[5]=u*g+f*M+m*S,r[8]=u*d+f*E+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*r*l+n*a*A+s*r*c-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],h=l*o-a*c,u=a*A-l*r,f=c*r-o*A,m=e*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/m;return t[0]=h*C,t[1]=(s*c-l*n)*C,t[2]=(a*n-s*o)*C,t[3]=u*C,t[4]=(l*e-s*A)*C,t[5]=(s*r-a*e)*C,t[6]=f*C,t[7]=(n*A-c*e)*C,t[8]=(o*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+t,-s*c,s*A,-s*(-c*o+A*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lr=new Jt;function Dc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vl(){let i=As("canvas");return i.style.display="block",i}var uA={};function es(i){i in uA||(uA[i]=!0,console.warn(i))}function Dl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yl(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Il(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dA=[.64,.33,.3,.6,.15,.06],fA=[.2126,.7152,.0722],gA=[.3127,.329],pA=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mA=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ji]:{primaries:dA,whitePoint:gA,transfer:Ir,toXYZ:pA,fromXYZ:mA,luminanceCoefficients:fA,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:dA,whitePoint:gA,transfer:se,toXYZ:pA,fromXYZ:mA,luminanceCoefficients:fA,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var fi,Zo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=As("canvas")),fi.width=t.width,fi.height=t.height;let n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sl=0,ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fr(s[o].image)):r.push(Fr(s[o]))}else r=Fr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bl=0,Fe=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=an,o=si,a=tn,A=Bn,c=i.DEFAULT_ANISOTROPY,l=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=Bs(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mo:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mo:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=gc;Fe.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,c=A[0],l=A[4],h=A[8],u=A[1],f=A[5],m=A[9],C=A[2],g=A[6],d=A[10];if(Math.abs(l-u)<.01&&Math.abs(h-C)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+C)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,E=(f+1)/2,L=(d+1)/2,S=(l+u)/4,T=(h+C)/4,U=(m+g)/4;return M>E&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=T/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(h-C)*(h-C)+(u-l)*(u-l));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-C)/v,this.z=(u-l)/v,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Hn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ir(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],C=r[o+3];if(a===0){t[e+0]=A,t[e+1]=c,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=C;return}if(h!==C||A!==u||c!==f||l!==m){let g=1-a,d=A*u+c*f+l*m+h*C,v=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let L=Math.sqrt(M),S=Math.atan2(L,d*v);g=Math.sin(g*S)/L,a=Math.sin(a*S)/L}let E=a*v;if(A=A*g+u*E,c=c*g+f*E,l=l*g+m*E,h=h*g+C*E,g===1-a){let L=1/Math.sqrt(A*A+c*c+l*l+h*h);A*=L,c*=L,l*=L,h*=L}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],l=n[s+3],h=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+l*h+A*f-c*u,t[e+1]=A*m+l*u+c*h-a*f,t[e+2]=c*m+l*f+a*u-A*h,t[e+3]=l*m-a*h-A*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(s/2),h=a(r/2),u=A(n/2),f=A(s/2),m=A(r/2);switch(o){case"XYZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"YXZ":this._x=u*l*h+c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"ZXY":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h-u*f*m;break;case"ZYX":this._x=u*l*h-c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h+u*f*m;break;case"YZX":this._x=u*l*h+c*f*m,this._y=c*f*h+u*l*m,this._z=c*l*m-u*f*h,this._w=c*l*h-u*f*m;break;case"XZY":this._x=u*l*h-c*f*m,this._y=c*f*h-u*l*m,this._z=c*l*m+u*f*h,this._w=c*l*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],c=e[2],l=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-A)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(l-A)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(A+l)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(A+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+s*c-r*A,this._y=s*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-s*a,this._w=o*l-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let A=1-a*a;if(A<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(A),l=Math.atan2(c,a),h=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(EA.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(EA.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,c=2*(o*s-a*n),l=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+A*c+o*h-a*l,this.y=n+A*l+a*c-r*h,this.z=s+A*h+r*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gr=new R,EA=new kn,Mn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(r,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),xs.subVectors(this.max,Wi),gi.subVectors(t.a,Wi),pi.subVectors(t.b,Wi),mi.subVectors(t.c,Wi),bn.subVectors(pi,gi),Tn.subVectors(mi,pi),Vn.subVectors(gi,mi);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-Vn.z,Vn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,Vn.z,0,-Vn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-Vn.y,Vn.x,0];return!Pr(e,gi,pi,mi,xs)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,gi,pi,mi,xs))?!1:(vs.crossVectors(bn,Tn),e=[vs.x,vs.y,vs.z],Pr(e,gi,pi,mi,xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ln=[new R,new R,new R,new R,new R,new R,new R,new R],Xe=new R,Qs=new Mn,gi=new R,pi=new R,mi=new R,bn=new R,Tn=new R,Vn=new R,Wi=new R,xs=new R,vs=new R,Kn=new R;function Pr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Kn.fromArray(i,r);let a=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),A=t.dot(Kn),c=e.dot(Kn),l=n.dot(Kn);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}var Tl=new Mn,ji=new R,Nr=new R,On=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);let e=ji.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ji,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(Nr)),this.expandByPoint(ji.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new R,Hr=new R,Ds=new R,_n=new R,kr=new R,ys=new R,Or=new R,rr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),_n.copy(this.origin).sub(Hr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ds),a=_n.dot(this.direction),A=-_n.dot(Ds),c=_n.lengthSq(),l=Math.abs(1-o*o),h,u,f,m;if(l>0)if(h=o*A-a,u=o*a-A,m=r*l,h>=0)if(u>=-m)if(u<=m){let C=1/l;h*=C,u*=C,f=h*(h+o*u+2*a)+u*(o*h+u+2*A)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*A)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*A)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-A),r),f=-h*h+u*(u+2*A)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-A),r),f=u*(u+2*A)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-A),r),f=-h*h+u*(u+2*A)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hr).addScaledVector(Ds,u),f}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,A=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,A=(t.min.z-u.z)*h),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){kr.subVectors(e,t),ys.subVectors(n,t),Or.crossVectors(kr,ys);let o=this.direction.dot(Or),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_n.subVectors(this.origin,t);let A=a*this.direction.dot(ys.crossVectors(_n,ys));if(A<0)return null;let c=a*this.direction.dot(kr.cross(_n));if(c<0||A+c>o)return null;let l=-a*_n.dot(Or);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,A,c,l,h,u,f,m,C,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,c,l,h,u,f,m,C,g)}set(t,e,n,s,r,o,a,A,c,l,h,u,f,m,C,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=c,d[6]=l,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=C,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*l,f=o*h,m=a*l,C=a*h;e[0]=A*l,e[4]=-A*h,e[8]=c,e[1]=f+m*c,e[5]=u-C*c,e[9]=-a*A,e[2]=C-u*c,e[6]=m+f*c,e[10]=o*A}else if(t.order==="YXZ"){let u=A*l,f=A*h,m=c*l,C=c*h;e[0]=u+C*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-m,e[6]=C+u*a,e[10]=o*A}else if(t.order==="ZXY"){let u=A*l,f=A*h,m=c*l,C=c*h;e[0]=u-C*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*l,e[9]=C-u*a,e[2]=-o*c,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let u=o*l,f=o*h,m=a*l,C=a*h;e[0]=A*l,e[4]=m*c-f,e[8]=u*c+C,e[1]=A*h,e[5]=C*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let u=o*A,f=o*c,m=a*A,C=a*c;e[0]=A*l,e[4]=C-u*h,e[8]=m*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=f*h+m,e[10]=u-C*h}else if(t.order==="XZY"){let u=o*A,f=o*c,m=a*A,C=a*c;e[0]=A*l,e[4]=-h,e[8]=c*l,e[1]=u*h+C,e[5]=o*l,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*l,e[10]=C*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_l,t,Ul)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Un.crossVectors(n,ke),Un.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Un.crossVectors(n,ke)),Un.normalize(),Is.crossVectors(ke,Un),s[0]=Un.x,s[4]=Is.x,s[8]=ke.x,s[1]=Un.y,s[5]=Is.y,s[9]=ke.y,s[2]=Un.z,s[6]=Is.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],h=n[5],u=n[9],f=n[13],m=n[2],C=n[6],g=n[10],d=n[14],v=n[3],M=n[7],E=n[11],L=n[15],S=s[0],T=s[4],U=s[8],x=s[12],B=s[1],_=s[5],Y=s[9],z=s[13],W=s[2],st=s[6],j=s[10],at=s[14],V=s[3],ut=s[7],wt=s[11],Dt=s[15];return r[0]=o*S+a*B+A*W+c*V,r[4]=o*T+a*_+A*st+c*ut,r[8]=o*U+a*Y+A*j+c*wt,r[12]=o*x+a*z+A*at+c*Dt,r[1]=l*S+h*B+u*W+f*V,r[5]=l*T+h*_+u*st+f*ut,r[9]=l*U+h*Y+u*j+f*wt,r[13]=l*x+h*z+u*at+f*Dt,r[2]=m*S+C*B+g*W+d*V,r[6]=m*T+C*_+g*st+d*ut,r[10]=m*U+C*Y+g*j+d*wt,r[14]=m*x+C*z+g*at+d*Dt,r[3]=v*S+M*B+E*W+L*V,r[7]=v*T+M*_+E*st+L*ut,r[11]=v*U+M*Y+E*j+L*wt,r[15]=v*x+M*z+E*at+L*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],c=t[13],l=t[2],h=t[6],u=t[10],f=t[14],m=t[3],C=t[7],g=t[11],d=t[15];return m*(+r*A*h-s*c*h-r*a*u+n*c*u+s*a*f-n*A*f)+C*(+e*A*f-e*c*u+r*o*u-s*o*f+s*c*l-r*A*l)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*l-n*c*l)+d*(-s*a*l-e*A*h+e*a*u+s*o*h-n*o*u+n*A*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],h=t[9],u=t[10],f=t[11],m=t[12],C=t[13],g=t[14],d=t[15],v=h*g*c-C*u*c+C*A*f-a*g*f-h*A*d+a*u*d,M=m*u*c-l*g*c-m*A*f+o*g*f+l*A*d-o*u*d,E=l*C*c-m*h*c+m*a*f-o*C*f-l*a*d+o*h*d,L=m*h*A-l*C*A-m*a*u+o*C*u+l*a*g-o*h*g,S=e*v+n*M+s*E+r*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(C*u*r-h*g*r-C*s*f+n*g*f+h*s*d-n*u*d)*T,t[2]=(a*g*r-C*A*r+C*s*c-n*g*c-a*s*d+n*A*d)*T,t[3]=(h*A*r-a*u*r-h*s*c+n*u*c+a*s*f-n*A*f)*T,t[4]=M*T,t[5]=(l*g*r-m*u*r+m*s*f-e*g*f-l*s*d+e*u*d)*T,t[6]=(m*A*r-o*g*r-m*s*c+e*g*c+o*s*d-e*A*d)*T,t[7]=(o*u*r-l*A*r+l*s*c-e*u*c-o*s*f+e*A*f)*T,t[8]=E*T,t[9]=(m*h*r-l*C*r-m*n*f+e*C*f+l*n*d-e*h*d)*T,t[10]=(o*C*r-m*a*r+m*n*c-e*C*c-o*n*d+e*a*d)*T,t[11]=(l*a*r-o*h*r-l*n*c+e*h*c+o*n*f-e*a*f)*T,t[12]=L*T,t[13]=(l*C*s-m*h*s+m*n*u-e*C*u-l*n*g+e*h*g)*T,t[14]=(m*a*s-o*C*s-m*n*A+e*C*A+o*n*g-e*a*g)*T,t[15]=(o*h*s-l*a*s+l*n*A-e*h*A-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,l*a+n,l*A-s*o,0,c*A-s*a,l*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,c=r+r,l=o+o,h=a+a,u=r*c,f=r*l,m=r*h,C=o*l,g=o*h,d=a*h,v=A*c,M=A*l,E=A*h,L=n.x,S=n.y,T=n.z;return s[0]=(1-(C+d))*L,s[1]=(f+E)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(u+d))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+M)*T,s[9]=(g-v)*T,s[10]=(1-(u+C))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ei.set(s[0],s[1],s[2]).length(),o=Ei.set(s[4],s[5],s[6]).length(),a=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ze.copy(this);let c=1/r,l=1/o,h=1/a;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=l,Ze.elements[5]*=l,Ze.elements[6]*=l,Ze.elements[8]*=h,Ze.elements[9]*=h,Ze.elements[10]*=h,e.setFromRotationMatrix(Ze),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=mn){let A=this.elements,c=2*r/(e-t),l=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),f,m;if(a===mn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===nr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=h,A[12]=0,A[1]=0,A[5]=l,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=f,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mn){let A=this.elements,c=1/(e-t),l=1/(n-s),h=1/(o-r),u=(e+t)*c,f=(n+s)*l,m,C;if(a===mn)m=(o+r)*h,C=-2*h;else if(a===nr)m=r*h,C=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=2*c,A[4]=0,A[8]=0,A[12]=-u,A[1]=0,A[5]=2*l,A[9]=0,A[13]=-f,A[2]=0,A[6]=0,A[10]=C,A[14]=-m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ei=new R,Ze=new ne,_l=new R(0,0,0),Ul=new R(1,1,1),Un=new R,Is=new R,ke=new R,wA=new ne,BA=new kn,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],l=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wA,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return BA.setFromEuler(this),this.setFromQuaternion(BA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rl=0,CA=new R,wi=new kn,un=new ne,Ss=new R,Xi=new R,Ll=new R,Fl=new kn,MA=new R(1,0,0),QA=new R(0,1,0),xA=new R(0,0,1),vA={type:"added"},Gl={type:"removed"},Bi={type:"childadded",child:null},zr={type:"childremoved",child:null},Ce=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rl++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new en,n=new kn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Jt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(MA,t)}rotateY(t){return this.rotateOnAxis(QA,t)}rotateZ(t){return this.rotateOnAxis(xA,t)}translateOnAxis(t,e){return CA.copy(t).applyQuaternion(this.quaternion),this.position.add(CA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(MA,t)}translateY(t){return this.translateOnAxis(QA,t)}translateZ(t){return this.translateOnAxis(xA,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Xi,Ss,this.up):un.lookAt(Ss,Xi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(un),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vA),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gl),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vA),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,Ll),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Fl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let h=A[c];r(t.shapes,h)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),c=o(t.textures),l=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let A=[];for(let c in a){let l=a[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new R(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new R,dn=new R,Jr=new R,fn=new R,Ci=new R,Mi=new R,DA=new R,Yr=new R,qr=new R,Vr=new R,Kr=new pe,Wr=new pe,jr=new pe,ei=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$e.subVectors(s,e),dn.subVectors(n,e),Jr.subVectors(t,e);let o=$e.dot($e),a=$e.dot(dn),A=$e.dot(Jr),c=dn.dot(dn),l=dn.dot(Jr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*A-a*l)*u,m=(o*l-a*A)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,fn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,fn.x),A.addScaledVector(o,fn.y),A.addScaledVector(a,fn.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kr.setScalar(0),Wr.setScalar(0),jr.setScalar(0),Kr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,n),jr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(Wr,r.y),o.addScaledVector(jr,r.z),o}static isFrontFacing(t,e,n,s){return $e.subVectors(n,e),dn.subVectors(t,e),$e.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),$e.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ci.subVectors(s,n),Mi.subVectors(r,n),Yr.subVectors(t,n);let A=Ci.dot(Yr),c=Mi.dot(Yr);if(A<=0&&c<=0)return e.copy(n);qr.subVectors(t,s);let l=Ci.dot(qr),h=Mi.dot(qr);if(l>=0&&h<=l)return e.copy(s);let u=A*h-l*c;if(u<=0&&A>=0&&l<=0)return o=A/(A-l),e.copy(n).addScaledVector(Ci,o);Vr.subVectors(t,r);let f=Ci.dot(Vr),m=Mi.dot(Vr);if(m>=0&&f<=m)return e.copy(r);let C=f*c-A*m;if(C<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Mi,a);let g=l*m-f*h;if(g<=0&&h-l>=0&&f-m>=0)return DA.subVectors(r,s),a=(h-l)/(h-l+(f-m)),e.copy(s).addScaledVector(DA,a);let d=1/(g+C+u);return o=C*d,a=u*d,e.copy(n).addScaledVector(Ci,o).addScaledVector(Mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Xr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=xl(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xr(o,r,t+1/3),this.g=Xr(o,r,t),this.b=Xr(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=yc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Zt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(De(Ie.r*255,0,255))*65536+Math.round(De(Ie.g*255,0,255))*256+Math.round(De(Ie.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,l=(a+o)/2;if(a===o)A=0,c=0;else{let h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Se){Zt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(bs);let n=Rr(Rn.h,bs.h,e),s=Rr(Rn.s,bs.s,e),r=Rr(Rn.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Nt;Nt.NAMES=yc;var Pl=0,Qn=class extends Hn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=Bs(),this.name="",this.blending=bi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new R,Ts=new Mt,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lA,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lA&&(t.usage=this.usage),t}};var ar=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nl=0,We=new ne,Zr=new Ce,Qi=new R,Oe=new Mn,Zi=new Mn,ve=new R,fe=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dc(t)?Ar:ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return Zr.lookAt(t),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zi.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(Oe.min,Zi.min),Oe.expandByPoint(ve),ve.addVectors(Oe.max,Zi.max),Oe.expandByPoint(ve)):(Oe.expandByPoint(Zi.min),Oe.expandByPoint(Zi.max))}Oe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)ve.fromBufferAttribute(a,c),A&&(Qi.fromBufferAttribute(t,c),ve.add(Qi)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let U=0;U<n.count;U++)a[U]=new R,A[U]=new R;let c=new R,l=new R,h=new R,u=new Mt,f=new Mt,m=new Mt,C=new R,g=new R;function d(U,x,B){c.fromBufferAttribute(n,U),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,B),u.fromBufferAttribute(r,U),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,B),l.sub(c),h.sub(c),f.sub(u),m.sub(u);let _=1/(f.x*m.y-m.x*f.y);isFinite(_)&&(C.copy(l).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(_),g.copy(h).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(_),a[U].add(C),a[x].add(C),a[B].add(C),A[U].add(g),A[x].add(g),A[B].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,x=v.length;U<x;++U){let B=v[U],_=B.start,Y=B.count;for(let z=_,W=_+Y;z<W;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new R,E=new R,L=new R,S=new R;function T(U){L.fromBufferAttribute(s,U),S.copy(L);let x=a[U];M.copy(x),M.sub(L.multiplyScalar(L.dot(x))).normalize(),E.crossVectors(S,x);let _=E.dot(A[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,_)}for(let U=0,x=v.length;U<x;++U){let B=v[U],_=B.start,Y=B.count;for(let z=_,W=_+Y;z<W;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,A=new R,c=new R,l=new R,h=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),C=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,C),o.fromBufferAttribute(e,g),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,C),c.fromBufferAttribute(n,g),a.add(l),A.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(C,A.x,A.y,A.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,A){let c=a.array,l=a.itemSize,h=a.normalized,u=new c.constructor(A.length*l),f=0,m=0;for(let C=0,g=A.length;C<g;C++){a.isInterleavedBufferAttribute?f=A[C]*a.data.stride+a.offset:f=A[C]*l;for(let d=0;d<l;d++)u[m++]=c[f++]}return new we(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=t(A,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let u=c[l],f=t(u,n);A.push(f)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let c=n[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];l.push(f.toJSON(t.data))}l.length>0&&(s[A]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],h=r[c];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yA=new ne,Wn=new rr,_s=new On,IA=new R,Us=new R,Rs=new R,Ls=new R,$r=new R,Fs=new R,SA=new R,Gs=new R,ue=class extends Ce{constructor(t=new fe,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fs.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=a[A],h=r[A];l!==0&&($r.fromBufferAttribute(h,t),o?Fs.addScaledVector($r,l):Fs.addScaledVector($r.sub(e),l))}e.add(Fs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(_s.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(_s,IA)===null||Wn.origin.distanceToSquared(IA)>(t.far-t.near)**2))&&(yA.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(yA),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,C=u.length;m<C;m++){let g=u[m],d=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let E=v,L=M;E<L;E+=3){let S=a.getX(E),T=a.getX(E+1),U=a.getX(E+2);s=Ps(this,d,t,n,c,l,h,S,T,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),C=Math.min(a.count,f.start+f.count);for(let g=m,d=C;g<d;g+=3){let v=a.getX(g),M=a.getX(g+1),E=a.getX(g+2);s=Ps(this,o,t,n,c,l,h,v,M,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,C=u.length;m<C;m++){let g=u[m],d=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(A.count,Math.min(g.start+g.count,f.start+f.count));for(let E=v,L=M;E<L;E+=3){let S=E,T=E+1,U=E+2;s=Ps(this,d,t,n,c,l,h,S,T,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),C=Math.min(A.count,f.start+f.count);for(let g=m,d=C;g<d;g+=3){let v=g,M=g+1,E=g+2;s=Ps(this,o,t,n,c,l,h,v,M,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hl(i,t,e,n,s,r,o,a){let A;if(t.side===be?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===Nn,a),A===null)return null;Gs.copy(a),Gs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:i}}function Ps(i,t,e,n,s,r,o,a,A,c){i.getVertexPosition(a,Us),i.getVertexPosition(A,Rs),i.getVertexPosition(c,Ls);let l=Hl(i,t,e,n,Us,Rs,Ls,SA);if(l){let h=new R;ei.getBarycoord(SA,Us,Rs,Ls,h),s&&(l.uv=ei.getInterpolatedAttribute(s,a,A,c,h,new Mt)),r&&(l.uv1=ei.getInterpolatedAttribute(r,a,A,c,h,new Mt)),o&&(l.normal=ei.getInterpolatedAttribute(o,a,A,c,h,new R),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:A,c,normal:new R,materialIndex:0};ei.getNormal(Us,Rs,Ls,u.normal),l.face=u,l.barycoord=h}return l}var vn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],l=[],h=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2));function m(C,g,d,v,M,E,L,S,T,U,x){let B=E/T,_=L/U,Y=E/2,z=L/2,W=S/2,st=T+1,j=U+1,at=0,V=0,ut=new R;for(let wt=0;wt<j;wt++){let Dt=wt*_-z;for(let Ht=0;Ht<st;Ht++){let $t=Ht*B-Y;ut[C]=$t*v,ut[g]=Dt*M,ut[d]=W,c.push(ut.x,ut.y,ut.z),ut[C]=0,ut[g]=0,ut[d]=S>0?1:-1,l.push(ut.x,ut.y,ut.z),h.push(Ht/T),h.push(1-wt/U),at+=1}}for(let wt=0;wt<U;wt++)for(let Dt=0;Dt<T;Dt++){let Ht=u+Dt+st*wt,$t=u+Dt+st*(wt+1),tt=u+(Dt+1)+st*(wt+1),At=u+(Dt+1)+st*wt;A.push(Ht,$t,At),A.push($t,tt,At),V+=6}a.addGroup(f,V,x),f+=V,u+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function kl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Ol={clone:Ni,merge:Re},zl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zl,this.fragmentShader=Jl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=kl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},cr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new R,bA=new Mt,TA=new Mt,Le=class extends cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,bA,TA),e.subVectors(TA,bA)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xi=-90,vi=1,ea=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(xi,vi,t,e);s.layers=this.layers,this.add(s);let r=new Le(xi,vi,t,e);r.layers=this.layers,this.add(r);let o=new Le(xi,vi,t,e);o.layers=this.layers,this.add(o);let a=new Le(xi,vi,t,e);a.layers=this.layers,this.add(a);let A=new Le(xi,vi,t,e);A.layers=this.layers,this.add(A);let c=new Le(xi,vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,l]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,A),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=C,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(h,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},lr=class extends Fe{constructor(t,e,n,s,r,o,a,A,c,l){t=t!==void 0?t:[],e=e!==void 0?e:Li,super(t,e,n,s,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},na=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:Gn});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=an),new ea(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},to=new R,Yl=new R,ql=new Jt,pn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=to.subVectors(n,e).cross(Yl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(to),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ql.getNormalMatrix(t),s=this.coplanarPoint(to).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},jn=new On,Ns=new R,cs=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],A=s[3],c=s[4],l=s[5],h=s[6],u=s[7],f=s[8],m=s[9],C=s[10],g=s[11],d=s[12],v=s[13],M=s[14],E=s[15];if(n[0].setComponents(A-r,u-c,g-f,E-d).normalize(),n[1].setComponents(A+r,u+c,g+f,E+d).normalize(),n[2].setComponents(A+o,u+l,g+m,E+v).normalize(),n[3].setComponents(A-o,u-l,g-m,E-v).normalize(),n[4].setComponents(A-a,u-h,g-C,E-M).normalize(),e===mn)n[5].setComponents(A+a,u+h,g+C,E+M).normalize();else if(e===nr)n[5].setComponents(a,h,C,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ns.x=s.normal.x>0?t.max.x:t.min.x,Ns.y=s.normal.y>0?t.max.y:t.min.y,Ns.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vl(i){let t=new WeakMap;function e(a,A){let c=a.array,l=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(A,u),i.bufferData(A,c,l),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,A,c){let l=A.array,h=A.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,l);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],C=h[f];C.start<=m.start+m.count+1?m.count=Math.max(m.count,C.start+C.count-m.start):(++u,h[u]=C)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let C=h[f];i.bufferSubData(c,C.start*l.BYTES_PER_ELEMENT,l,C.start,C.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=t.get(a);A&&(i.deleteBuffer(A.buffer),t.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:s,remove:r,update:o}}var Dn=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),c=a+1,l=A+1,h=t/a,u=e/A,f=[],m=[],C=[],g=[];for(let d=0;d<l;d++){let v=d*u-o;for(let M=0;M<c;M++){let E=M*h-r;m.push(E,-v,0),C.push(0,0,1),g.push(M/a),g.push(1-d/A)}}for(let d=0;d<A;d++)for(let v=0;v<a;v++){let M=v+c*d,E=v+c*(d+1),L=v+1+c*(d+1),S=v+1+c*d;f.push(M,E,S),f.push(E,L,S)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(C,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wl=`#ifdef USE_ALPHAHASH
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
#endif`,jl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$l=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,th=`#ifdef USE_AOMAP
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
#endif`,eh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nh=`#ifdef USE_BATCHING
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
#endif`,ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ah=`#ifdef USE_IRIDESCENCE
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
#endif`,Ah=`#ifdef USE_BUMPMAP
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mh=`#define PI 3.141592653589793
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
} // validated`,Eh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wh=`vec3 transformedNormal = objectNormal;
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
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ih=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lh=`#ifdef USE_GRADIENTMAP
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
}`,Fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nh=`uniform bool receiveShadow;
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
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,kh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yh=`PhysicalMaterial material;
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
#endif`,qh=`struct PhysicalMaterial {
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
}`,Vh=`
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
#endif`,Kh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iu=`#if defined( USE_POINTS_UV )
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
#endif`,su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Au=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cu=`#ifdef USE_MORPHTARGETS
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
#endif`,lu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pu=`#ifdef USE_NORMALMAP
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
#endif`,mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_u=`float getShadowMask() {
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
}`,Uu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ru=`#ifdef USE_SKINNING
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
#endif`,Lu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fu=`#ifdef USE_SKINNING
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
#endif`,Gu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ku=`#ifdef USE_TRANSMISSION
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
#endif`,Ou=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ku=`uniform sampler2D t2D;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ju=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$u=`#include <common>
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
}`,td=`#if DEPTH_PACKING == 3200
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
}`,ed=`#define DISTANCE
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
}`,nd=`#define DISTANCE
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,od=`uniform vec3 diffuse;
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
}`,ad=`#include <common>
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
}`,Ad=`uniform vec3 diffuse;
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
}`,cd=`#define LAMBERT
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
}`,ld=`#define LAMBERT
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
}`,hd=`#define MATCAP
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
}`,ud=`#define MATCAP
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
}`,dd=`#define NORMAL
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
}`,fd=`#define NORMAL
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
}`,gd=`#define PHONG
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
}`,pd=`#define PHONG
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
}`,md=`#define STANDARD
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
}`,Ed=`#define STANDARD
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
}`,wd=`#define TOON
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
}`,Bd=`#define TOON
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
}`,Cd=`uniform float size;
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
}`,Md=`uniform vec3 diffuse;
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
}`,Qd=`#include <common>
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
}`,xd=`uniform vec3 color;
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
}`,vd=`uniform float rotation;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Kl,alphahash_pars_fragment:Wl,alphamap_fragment:jl,alphamap_pars_fragment:Xl,alphatest_fragment:Zl,alphatest_pars_fragment:$l,aomap_fragment:th,aomap_pars_fragment:eh,batching_pars_vertex:nh,batching_vertex:ih,begin_vertex:sh,beginnormal_vertex:rh,bsdfs:oh,iridescence_fragment:ah,bumpmap_pars_fragment:Ah,clipping_planes_fragment:ch,clipping_planes_pars_fragment:lh,clipping_planes_pars_vertex:hh,clipping_planes_vertex:uh,color_fragment:dh,color_pars_fragment:fh,color_pars_vertex:gh,color_vertex:ph,common:mh,cube_uv_reflection_fragment:Eh,defaultnormal_vertex:wh,displacementmap_pars_vertex:Bh,displacementmap_vertex:Ch,emissivemap_fragment:Mh,emissivemap_pars_fragment:Qh,colorspace_fragment:xh,colorspace_pars_fragment:vh,envmap_fragment:Dh,envmap_common_pars_fragment:yh,envmap_pars_fragment:Ih,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Hh,envmap_vertex:bh,fog_vertex:Th,fog_pars_vertex:_h,fog_fragment:Uh,fog_pars_fragment:Rh,gradientmap_pars_fragment:Lh,lightmap_pars_fragment:Fh,lights_lambert_fragment:Gh,lights_lambert_pars_fragment:Ph,lights_pars_begin:Nh,lights_toon_fragment:kh,lights_toon_pars_fragment:Oh,lights_phong_fragment:zh,lights_phong_pars_fragment:Jh,lights_physical_fragment:Yh,lights_physical_pars_fragment:qh,lights_fragment_begin:Vh,lights_fragment_maps:Kh,lights_fragment_end:Wh,logdepthbuf_fragment:jh,logdepthbuf_pars_fragment:Xh,logdepthbuf_pars_vertex:Zh,logdepthbuf_vertex:$h,map_fragment:tu,map_pars_fragment:eu,map_particle_fragment:nu,map_particle_pars_fragment:iu,metalnessmap_fragment:su,metalnessmap_pars_fragment:ru,morphinstance_vertex:ou,morphcolor_vertex:au,morphnormal_vertex:Au,morphtarget_pars_vertex:cu,morphtarget_vertex:lu,normal_fragment_begin:hu,normal_fragment_maps:uu,normal_pars_fragment:du,normal_pars_vertex:fu,normal_vertex:gu,normalmap_pars_fragment:pu,clearcoat_normal_fragment_begin:mu,clearcoat_normal_fragment_maps:Eu,clearcoat_pars_fragment:wu,iridescence_pars_fragment:Bu,opaque_fragment:Cu,packing:Mu,premultiplied_alpha_fragment:Qu,project_vertex:xu,dithering_fragment:vu,dithering_pars_fragment:Du,roughnessmap_fragment:yu,roughnessmap_pars_fragment:Iu,shadowmap_pars_fragment:Su,shadowmap_pars_vertex:bu,shadowmap_vertex:Tu,shadowmask_pars_fragment:_u,skinbase_vertex:Uu,skinning_pars_vertex:Ru,skinning_vertex:Lu,skinnormal_vertex:Fu,specularmap_fragment:Gu,specularmap_pars_fragment:Pu,tonemapping_fragment:Nu,tonemapping_pars_fragment:Hu,transmission_fragment:ku,transmission_pars_fragment:Ou,uv_pars_fragment:zu,uv_pars_vertex:Ju,uv_vertex:Yu,worldpos_vertex:qu,background_vert:Vu,background_frag:Ku,backgroundCube_vert:Wu,backgroundCube_frag:ju,cube_vert:Xu,cube_frag:Zu,depth_vert:$u,depth_frag:td,distanceRGBA_vert:ed,distanceRGBA_frag:nd,equirect_vert:id,equirect_frag:sd,linedashed_vert:rd,linedashed_frag:od,meshbasic_vert:ad,meshbasic_frag:Ad,meshlambert_vert:cd,meshlambert_frag:ld,meshmatcap_vert:hd,meshmatcap_frag:ud,meshnormal_vert:dd,meshnormal_frag:fd,meshphong_vert:gd,meshphong_frag:pd,meshphysical_vert:md,meshphysical_frag:Ed,meshtoon_vert:wd,meshtoon_frag:Bd,points_vert:Cd,points_frag:Md,shadow_vert:Qd,shadow_frag:xd,sprite_vert:vd,sprite_frag:Dd},gt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},on={basic:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Re([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Re([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Re([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Re([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Re([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Re([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Re([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Re([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Re([gt.common,gt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Re([gt.lights,gt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};on.physical={uniforms:Re([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Hs={r:0,b:0,g:0},Xn=new en,yd=new ne;function Id(i,t,e,n,s,r,o){let a=new Nt(0),A=r===!0?0:1,c,l,h=null,u=0,f=null;function m(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function C(v){let M=!1,E=m(v);E===null?d(a,A):E&&E.isColor&&(d(E,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,M){let E=m(M);E&&(E.isCubeTexture||E.mapping===yr)?(l===void 0&&(l=new ue(new vn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ni(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Xn.copy(M.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(Xn)),l.material.toneMapped=Zt.getTransfer(E.colorSpace)!==se,(h!==E||u!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ue(new Dn(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ni(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(E.colorSpace)!==se,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,M){v.getRGB(Hs,Ic(i)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),A=M,d(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(v){A=v,d(a,A)},render:C,addToRenderList:g}}function Sd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,_,Y,z,W){let st=!1,j=h(z,Y,_);r!==j&&(r=j,c(r.object)),st=f(B,z,Y,W),st&&m(B,z,Y,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,E(B,_,Y,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function A(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function l(B){return i.deleteVertexArray(B)}function h(B,_,Y){let z=Y.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let st=W[_.id];st===void 0&&(st={},W[_.id]=st);let j=st[z];return j===void 0&&(j=u(A()),st[z]=j),j}function u(B){let _=[],Y=[],z=[];for(let W=0;W<e;W++)_[W]=0,Y[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:Y,attributeDivisors:z,object:B,attributes:{},index:null}}function f(B,_,Y,z){let W=r.attributes,st=_.attributes,j=0,at=Y.getAttributes();for(let V in at)if(at[V].location>=0){let wt=W[V],Dt=st[V];if(Dt===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(Dt=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(Dt=B.instanceColor)),wt===void 0||wt.attribute!==Dt||Dt&&wt.data!==Dt.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function m(B,_,Y,z){let W={},st=_.attributes,j=0,at=Y.getAttributes();for(let V in at)if(at[V].location>=0){let wt=st[V];wt===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(wt=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(wt=B.instanceColor));let Dt={};Dt.attribute=wt,wt&&wt.data&&(Dt.data=wt.data),W[V]=Dt,j++}r.attributes=W,r.attributesNum=j,r.index=z}function C(){let B=r.newAttributes;for(let _=0,Y=B.length;_<Y;_++)B[_]=0}function g(B){d(B,0)}function d(B,_){let Y=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;Y[B]=1,z[B]===0&&(i.enableVertexAttribArray(B),z[B]=1),W[B]!==_&&(i.vertexAttribDivisor(B,_),W[B]=_)}function v(){let B=r.newAttributes,_=r.enabledAttributes;for(let Y=0,z=_.length;Y<z;Y++)_[Y]!==B[Y]&&(i.disableVertexAttribArray(Y),_[Y]=0)}function M(B,_,Y,z,W,st,j){j===!0?i.vertexAttribIPointer(B,_,Y,W,st):i.vertexAttribPointer(B,_,Y,z,W,st)}function E(B,_,Y,z){C();let W=z.attributes,st=Y.getAttributes(),j=_.defaultAttributeValues;for(let at in st){let V=st[at];if(V.location>=0){let ut=W[at];if(ut===void 0&&(at==="instanceMatrix"&&B.instanceMatrix&&(ut=B.instanceMatrix),at==="instanceColor"&&B.instanceColor&&(ut=B.instanceColor)),ut!==void 0){let wt=ut.normalized,Dt=ut.itemSize,Ht=t.get(ut);if(Ht===void 0)continue;let $t=Ht.buffer,tt=Ht.type,At=Ht.bytesPerElement,xt=tt===i.INT||tt===i.UNSIGNED_INT||ut.gpuType===za;if(ut.isInterleavedBufferAttribute){let mt=ut.data,St=mt.stride,Lt=ut.offset;if(mt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<V.locationSize;Gt++)d(V.location+Gt,mt.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Gt=0;Gt<V.locationSize;Gt++)g(V.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Gt=0;Gt<V.locationSize;Gt++)M(V.location+Gt,Dt/V.locationSize,tt,wt,St*At,(Lt+Dt/V.locationSize*Gt)*At,xt)}else{if(ut.isInstancedBufferAttribute){for(let mt=0;mt<V.locationSize;mt++)d(V.location+mt,ut.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let mt=0;mt<V.locationSize;mt++)g(V.location+mt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let mt=0;mt<V.locationSize;mt++)M(V.location+mt,Dt/V.locationSize,tt,wt,Dt*At,Dt/V.locationSize*mt*At,xt)}}else if(j!==void 0){let wt=j[at];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(V.location,wt);break;case 3:i.vertexAttrib3fv(V.location,wt);break;case 4:i.vertexAttrib4fv(V.location,wt);break;default:i.vertexAttrib1fv(V.location,wt)}}}}v()}function L(){U();for(let B in n){let _=n[B];for(let Y in _){let z=_[Y];for(let W in z)l(z[W].object),delete z[W];delete _[Y]}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let _=n[B.id];for(let Y in _){let z=_[Y];for(let W in z)l(z[W].object),delete z[W];delete _[Y]}delete n[B.id]}function T(B){for(let _ in n){let Y=n[_];if(Y[B.id]===void 0)continue;let z=Y[B.id];for(let W in z)l(z[W].object),delete z[W];delete Y[B.id]}}function U(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:C,enableAttribute:g,disableUnusedAttributes:v}}function bd(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];e.update(f,n,1)}function A(c,l,h,u){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,l,0,u,0,h);let m=0;for(let C=0;C<h;C++)m+=l[C]*u[C];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function Td(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let U=T===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!U)}function A(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:C,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:L,maxSamples:S}}function _d(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pn,a=new Jt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,C=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?l(null):c();else{let v=r?0:n,M=v*4,E=d.clippingState||null;A.value=E,E=l(m,u,M,f);for(let L=0;L!==M;++L)E[L]=e[L];d.clippingState=E,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=v}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(h,u,f,m){let C=h!==null?h.length:0,g=null;if(C!==0){if(g=A.value,m!==!0||g===null){let d=f+C*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,E=f;M!==C;++M,E+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(g,E),g[E+3]=o.constant}A.value=g,A.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,g}}function Ud(i){let t=new WeakMap;function e(o,a){return a===os?o.mapping=Li:a===Co&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===os||a===Co)if(t.has(o)){let A=t.get(o).texture;return e(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let c=new na(A.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let A=t.get(a);A!==void 0&&(t.delete(a),A.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hr=class extends cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ii=4,_A=[.125,.215,.35,.446,.526,.582],ni=20,eo=new hr,UA=new Nt,no=null,io=0,so=0,ro=!1,$n=(1+Math.sqrt(5))/2,Di=1/$n,RA=[new R(-$n,Di,0),new R($n,Di,0),new R(-Di,0,$n),new R(Di,0,$n),new R(0,$n,-Di),new R(0,$n,Di),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Hi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=GA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=FA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ws,format:tn,colorSpace:Ji,depthBuffer:!1},s=LA(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=LA(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rd(r)),this._blurMaterial=Ld(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,eo)}_sceneToCubeUV(t,e,n,s){let a=new Le(90,1,e,n),A=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(UA),l.toneMapping=Pn,l.autoClear=!1;let f=new xn({name:"PMREM.Background",side:be,depthWrite:!1,depthTest:!1}),m=new ue(new vn,f),C=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,C=!0):(f.color.copy(UA),C=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,A[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,A[d]),a.lookAt(0,c[d],0)):(a.up.set(0,A[d],0),a.lookAt(0,0,c[d]));let M=this._cubeSize;ks(s,v*M,d>2?M:0,M,M),l.setRenderTarget(s),C&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Li||t.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=GA()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=FA());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let A=this._cubeSize;ks(e,0,0,3*A,2*A),n.setRenderTarget(e),n.render(o,eo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=RA[(s-r-1)%RA.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new ue(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ni-1),C=r/m,g=isFinite(r)?1+Math.floor(l*C):ni;g>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ni}`);let d=[],v=0;for(let T=0;T<ni;++T){let U=T/C,x=Math.exp(-U*U/2);d.push(x),T===0?v+=x:T<g&&(v+=2*x)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;let E=this._sizeLods[s],L=3*E*(s>M-Ii?s-M+Ii:0),S=4*(this._cubeSize-E);ks(e,L,S,3*E,2*E),A.setRenderTarget(e),A.render(h,eo)}};function Rd(i){let t=[],e=[],n=[],s=i,r=i-Ii+1+_A.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let A=1/a;o>i-Ii?A=_A[o-i+Ii-1]:o===0&&(A=0),n.push(A);let c=1/(a-2),l=-c,h=1+c,u=[l,l,h,l,h,h,l,l,h,h,l,h],f=6,m=6,C=3,g=2,d=1,v=new Float32Array(C*m*f),M=new Float32Array(g*m*f),E=new Float32Array(d*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,U=S>2?0:-1,x=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];v.set(x,C*m*S),M.set(u,g*m*S);let B=[S,S,S,S,S,S];E.set(B,d*m*S)}let L=new fe;L.setAttribute("position",new we(v,C)),L.setAttribute("uv",new we(M,g)),L.setAttribute("faceIndex",new we(E,d)),t.push(L),s>Ii&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function LA(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ld(i,t,e){let n=new Float32Array(ni),s=new R(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function FA(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function GA(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function Fd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let A=a.mapping,c=A===os||A===Co,l=A===Li||A===Fi;if(c||l){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hi(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new Hi(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let A=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&A++;return A===c}function r(a){let A=a.target;A.removeEventListener("dispose",r);let c=t.get(A);c!==void 0&&(t.delete(A),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pd(i,t,e,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let C=u.morphAttributes[m];for(let g=0,d=C.length;g<d;g++)t.remove(C[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function A(h){let u=h.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let m in f){let C=f[m];for(let g=0,d=C.length;g<d;g++)t.update(C[g],i.ARRAY_BUFFER)}}function c(h){let u=[],f=h.index,m=h.attributes.position,C=0;if(f!==null){let v=f.array;C=f.version;for(let M=0,E=v.length;M<E;M+=3){let L=v[M+0],S=v[M+1],T=v[M+2];u.push(L,S,S,T,T,L)}}else if(m!==void 0){let v=m.array;C=m.version;for(let M=0,E=v.length/3-1;M<E;M+=3){let L=M+0,S=M+1,T=M+2;u.push(L,S,S,T,T,L)}}else return;let g=new(Dc(u)?Ar:ar)(u,1);g.version=C;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function l(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:A,getWireframeAttribute:l}}function Nd(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function l(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=f[d];e.update(g,n,1)}function h(u,f,m,C){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/o,f[d],C[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,C,0,m);let d=0;for(let v=0;v<m;v++)d+=f[v]*C[v];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function Hd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kd(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,A){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),C===!0&&(M=3);let E=a.attributes.position.count*M,L=1;E>t.maxTextureSize&&(L=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*L*4*h),T=new sr(S,E,L,h);T.type=An,T.needsUpdate=!0;let U=M*4;for(let B=0;B<h;B++){let _=g[B],Y=d[B],z=v[B],W=E*L*4*B;for(let st=0;st<_.count;st++){let j=st*U;f===!0&&(s.fromBufferAttribute(_,st),S[W+j+0]=s.x,S[W+j+1]=s.y,S[W+j+2]=s.z,S[W+j+3]=0),m===!0&&(s.fromBufferAttribute(Y,st),S[W+j+4]=s.x,S[W+j+5]=s.y,S[W+j+6]=s.z,S[W+j+7]=0),C===!0&&(s.fromBufferAttribute(z,st),S[W+j+8]=s.x,S[W+j+9]=s.y,S[W+j+10]=s.z,S[W+j+11]=z.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new Mt(E,L)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let C=0;C<c.length;C++)f+=c[C];let m=a.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Od(i,t,e,n){let s=new WeakMap;function r(A){let c=n.render.frame,l=A.geometry,h=t.get(A,l);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),s.get(A)!==c&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),s.set(A,c))),A.isSkinnedMesh){let u=A.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(A){let c=A.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ur=class extends Fe{constructor(t,e,n,s,r,o,a,A,c,l=Ti){if(l!==Ti&&l!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ti&&(n=oi),n===void 0&&l===Pi&&(n=Gi),super(null,s,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=A!==void 0?A:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bc=new Fe,PA=new ur(1,1),Tc=new sr,_c=new ta,Uc=new lr,NA=[],HA=[],kA=new Float32Array(16),OA=new Float32Array(9),zA=new Float32Array(4);function Yi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=NA[s];if(r===void 0&&(r=new Float32Array(s),NA[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sr(i,t){let e=HA[t];e===void 0&&(e=new Int32Array(t),HA[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Vd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Me(e,n))return;zA.set(n),i.uniformMatrix2fv(this.addr,!1,zA),Qe(e,n)}}function Kd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Me(e,n))return;OA.set(n),i.uniformMatrix3fv(this.addr,!1,OA),Qe(e,n)}}function Wd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Me(e,n))return;kA.set(n),i.uniformMatrix4fv(this.addr,!1,kA),Qe(e,n)}}function jd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Zd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function $d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function tf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ef(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function rf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(PA.compareFunction=vc,r=PA):r=bc,e.setTexture2D(t||r,s)}function of(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_c,s)}function af(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uc,s)}function Af(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tc,s)}function cf(i){switch(i){case 5126:return zd;case 35664:return Jd;case 35665:return Yd;case 35666:return qd;case 35674:return Vd;case 35675:return Kd;case 35676:return Wd;case 5124:case 35670:return jd;case 35667:case 35671:return Xd;case 35668:case 35672:return Zd;case 35669:case 35673:return $d;case 5125:return tf;case 36294:return ef;case 36295:return nf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return rf;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return af;case 36289:case 36303:case 36311:case 36292:return Af}}function lf(i,t){i.uniform1fv(this.addr,t)}function hf(i,t){let e=Yi(t,this.size,2);i.uniform2fv(this.addr,e)}function uf(i,t){let e=Yi(t,this.size,3);i.uniform3fv(this.addr,e)}function df(i,t){let e=Yi(t,this.size,4);i.uniform4fv(this.addr,e)}function ff(i,t){let e=Yi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gf(i,t){let e=Yi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pf(i,t){let e=Yi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mf(i,t){i.uniform1iv(this.addr,t)}function Ef(i,t){i.uniform2iv(this.addr,t)}function wf(i,t){i.uniform3iv(this.addr,t)}function Bf(i,t){i.uniform4iv(this.addr,t)}function Cf(i,t){i.uniform1uiv(this.addr,t)}function Mf(i,t){i.uniform2uiv(this.addr,t)}function Qf(i,t){i.uniform3uiv(this.addr,t)}function xf(i,t){i.uniform4uiv(this.addr,t)}function vf(i,t,e){let n=this.cache,s=t.length,r=Sr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bc,r[o])}function Df(i,t,e){let n=this.cache,s=t.length,r=Sr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_c,r[o])}function yf(i,t,e){let n=this.cache,s=t.length,r=Sr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uc,r[o])}function If(i,t,e){let n=this.cache,s=t.length,r=Sr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tc,r[o])}function Sf(i){switch(i){case 5126:return lf;case 35664:return hf;case 35665:return uf;case 35666:return df;case 35674:return ff;case 35675:return gf;case 35676:return pf;case 5124:case 35670:return mf;case 35667:case 35671:return Ef;case 35668:case 35672:return wf;case 35669:case 35673:return Bf;case 5125:return Cf;case 36294:return Mf;case 36295:return Qf;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return yf;case 36289:case 36303:case 36311:case 36292:return If}}var ia=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cf(e.type)}},sa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sf(e.type)}},ra=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oo=/(\w+)(\])?(\[|\.)?/g;function JA(i,t){i.seq.push(t),i.map[t.id]=t}function bf(i,t,e){let n=i.name,s=n.length;for(oo.lastIndex=0;;){let r=oo.exec(n),o=oo.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){JA(e,c===void 0?new ia(a,i,t):new sa(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ra(a),JA(e,h)),e=h}}}var Ui=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bf(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function YA(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tf=37297,_f=0;function Uf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qA=new Jt;function Rf(i){Zt._getMatrix(qA,Zt.workingColorSpace,i);let t=`mat3( ${qA.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function VA(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Uf(i.getShaderSource(t),o)}else return s}function Lf(i,t){let e=Rf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ff(i,t){let e;switch(t){case al:e="Linear";break;case Al:e="Reinhard";break;case cl:e="Cineon";break;case ll:e="ACESFilmic";break;case ul:e="AgX";break;case Oa:e="Neutral";break;case hl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Os=new R;function Gf(){Zt.getLuminanceCoefficients(Os);let i=Os.x.toFixed(4),t=Os.y.toFixed(4),e=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Nf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ns(i){return i!==""}function KA(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function WA(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kf=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(i){return i.replace(kf,zf)}var Of=new Map;function zf(i,t){let e=Yt[t];if(e===void 0){let n=Of.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oa(e)}var Jf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jA(i){return i.replace(Jf,Yf)}function Yf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function XA(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function qf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Fi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function Wf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ka:t="ENVMAP_BLENDING_MULTIPLY";break;case rl:t="ENVMAP_BLENDING_MIX";break;case ol:t="ENVMAP_BLENDING_ADD";break}return t}function jf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Xf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=qf(e),c=Vf(e),l=Kf(e),h=Wf(e),u=jf(e),f=Pf(e),m=Nf(r),C=s.createProgram(),g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ns).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ns).join(`
`),d.length>0&&(d+=`
`)):(g=[XA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),d=[XA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Ff("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Lf("linearToOutputTexel",e.outputColorSpace),Gf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),o=oa(o),o=KA(o,e),o=WA(o,e),a=oa(a),a=KA(a,e),a=WA(a,e),o=jA(o),a=jA(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===hA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=v+g+o,E=v+d+a,L=YA(s,s.VERTEX_SHADER,M),S=YA(s,s.FRAGMENT_SHADER,E);s.attachShader(C,L),s.attachShader(C,S),e.index0AttributeName!==void 0?s.bindAttribLocation(C,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function T(_){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(C).trim(),z=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(S).trim(),st=!0,j=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,C,L,S);else{let at=VA(s,L,"vertex"),V=VA(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+Y+`
`+at+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||W==="")&&(j=!1);j&&(_.diagnostics={runnable:st,programLog:Y,vertexShader:{log:z,prefix:g},fragmentShader:{log:W,prefix:d}})}s.deleteShader(L),s.deleteShader(S),U=new Ui(s,C),x=Hf(s,C)}let U;this.getUniforms=function(){return U===void 0&&T(this),U};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(C,Tf)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_f++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=L,this.fragmentShader=S,this}var Zf=0,aa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Aa(t),e.set(t,n)),n}},Aa=class{constructor(t){this.id=Zf++,this.code=t,this.usedTimes=0}};function $f(i,t,e,n,s,r,o){let a=new or,A=new aa,c=new Set,l=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,B,_,Y,z){let W=Y.fog,st=z.geometry,j=x.isMeshStandardMaterial?Y.environment:null,at=(x.isMeshStandardMaterial?e:t).get(x.envMap||j),V=at&&at.mapping===yr?at.image.height:null,ut=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let wt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Dt=wt!==void 0?wt.length:0,Ht=0;st.morphAttributes.position!==void 0&&(Ht=1),st.morphAttributes.normal!==void 0&&(Ht=2),st.morphAttributes.color!==void 0&&(Ht=3);let $t,tt,At,xt;if(ut){let te=on[ut];$t=te.vertexShader,tt=te.fragmentShader}else $t=x.vertexShader,tt=x.fragmentShader,A.update(x),At=A.getVertexShaderID(x),xt=A.getFragmentShaderID(x);let mt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Gt=z.isBatchedMesh===!0,re=!!x.map,Xt=!!x.matcap,le=!!at,H=!!x.aoMap,Te=!!x.lightMap,Wt=!!x.bumpMap,Vt=!!x.normalMap,Tt=!!x.displacementMap,oe=!!x.emissiveMap,bt=!!x.metalnessMap,D=!!x.roughnessMap,w=x.anisotropy>0,O=x.clearcoat>0,it=x.dispersion>0,nt=x.iridescence>0,Z=x.sheen>0,vt=x.transmission>0,Et=w&&!!x.anisotropyMap,Bt=O&&!!x.clearcoatMap,jt=O&&!!x.clearcoatNormalMap,ot=O&&!!x.clearcoatRoughnessMap,Qt=nt&&!!x.iridescenceMap,yt=nt&&!!x.iridescenceThicknessMap,_t=Z&&!!x.sheenColorMap,Ct=Z&&!!x.sheenRoughnessMap,Ot=!!x.specularMap,kt=!!x.specularColorMap,ee=!!x.specularIntensityMap,F=vt&&!!x.transmissionMap,pt=vt&&!!x.thicknessMap,K=!!x.gradientMap,$=!!x.alphaMap,lt=x.alphaTest>0,ht=!!x.alphaHash,It=!!x.extensions,ie=Pn;x.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ie=i.toneMapping);let xe={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:tt,defines:x.defines,customVertexShaderID:At,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ji,alphaToCoverage:!!x.alphaToCoverage,map:re,matcap:Xt,envMap:le,envMapMode:le&&at.mapping,envMapCubeUVHeight:V,aoMap:H,lightMap:Te,bumpMap:Wt,normalMap:Vt,displacementMap:u&&Tt,emissiveMap:oe,normalMapObjectSpace:Vt&&x.normalMapType===pl,normalMapTangentSpace:Vt&&x.normalMapType===ja,metalnessMap:bt,roughnessMap:D,anisotropy:w,anisotropyMap:Et,clearcoat:O,clearcoatMap:Bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ot,dispersion:it,iridescence:nt,iridescenceMap:Qt,iridescenceThicknessMap:yt,sheen:Z,sheenColorMap:_t,sheenRoughnessMap:Ct,specularMap:Ot,specularColorMap:kt,specularIntensityMap:ee,transmission:vt,transmissionMap:F,thicknessMap:pt,gradientMap:K,opaque:x.transparent===!1&&x.blending===bi&&x.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:ht,combine:x.combine,mapUv:re&&C(x.map.channel),aoMapUv:H&&C(x.aoMap.channel),lightMapUv:Te&&C(x.lightMap.channel),bumpMapUv:Wt&&C(x.bumpMap.channel),normalMapUv:Vt&&C(x.normalMap.channel),displacementMapUv:Tt&&C(x.displacementMap.channel),emissiveMapUv:oe&&C(x.emissiveMap.channel),metalnessMapUv:bt&&C(x.metalnessMap.channel),roughnessMapUv:D&&C(x.roughnessMap.channel),anisotropyMapUv:Et&&C(x.anisotropyMap.channel),clearcoatMapUv:Bt&&C(x.clearcoatMap.channel),clearcoatNormalMapUv:jt&&C(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&C(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&C(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&C(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&C(x.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&C(x.sheenRoughnessMap.channel),specularMapUv:Ot&&C(x.specularMap.channel),specularColorMapUv:kt&&C(x.specularColorMap.channel),specularIntensityMapUv:ee&&C(x.specularIntensityMap.channel),transmissionMapUv:F&&C(x.transmissionMap.channel),thicknessMapUv:pt&&C(x.thicknessMap.channel),alphaMapUv:$&&C(x.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Vt||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!st.attributes.uv&&(re||$),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:St,skinning:z.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Ht,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:re&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===be,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:It&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&x.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(x){let B=[];if(x.shaderID?B.push(x.shaderID):(B.push(x.customVertexShaderID),B.push(x.customFragmentShaderID)),x.defines!==void 0)for(let _ in x.defines)B.push(_),B.push(x.defines[_]);return x.isRawShaderMaterial===!1&&(v(B,x),M(B,x),B.push(i.outputColorSpace)),B.push(x.customProgramCacheKey),B.join()}function v(x,B){x.push(B.precision),x.push(B.outputColorSpace),x.push(B.envMapMode),x.push(B.envMapCubeUVHeight),x.push(B.mapUv),x.push(B.alphaMapUv),x.push(B.lightMapUv),x.push(B.aoMapUv),x.push(B.bumpMapUv),x.push(B.normalMapUv),x.push(B.displacementMapUv),x.push(B.emissiveMapUv),x.push(B.metalnessMapUv),x.push(B.roughnessMapUv),x.push(B.anisotropyMapUv),x.push(B.clearcoatMapUv),x.push(B.clearcoatNormalMapUv),x.push(B.clearcoatRoughnessMapUv),x.push(B.iridescenceMapUv),x.push(B.iridescenceThicknessMapUv),x.push(B.sheenColorMapUv),x.push(B.sheenRoughnessMapUv),x.push(B.specularMapUv),x.push(B.specularColorMapUv),x.push(B.specularIntensityMapUv),x.push(B.transmissionMapUv),x.push(B.thicknessMapUv),x.push(B.combine),x.push(B.fogExp2),x.push(B.sizeAttenuation),x.push(B.morphTargetsCount),x.push(B.morphAttributeCount),x.push(B.numDirLights),x.push(B.numPointLights),x.push(B.numSpotLights),x.push(B.numSpotLightMaps),x.push(B.numHemiLights),x.push(B.numRectAreaLights),x.push(B.numDirLightShadows),x.push(B.numPointLightShadows),x.push(B.numSpotLightShadows),x.push(B.numSpotLightShadowsWithMaps),x.push(B.numLightProbes),x.push(B.shadowMapType),x.push(B.toneMapping),x.push(B.numClippingPlanes),x.push(B.numClipIntersection),x.push(B.depthPacking)}function M(x,B){a.disableAll(),B.supportsVertexTextures&&a.enable(0),B.instancing&&a.enable(1),B.instancingColor&&a.enable(2),B.instancingMorph&&a.enable(3),B.matcap&&a.enable(4),B.envMap&&a.enable(5),B.normalMapObjectSpace&&a.enable(6),B.normalMapTangentSpace&&a.enable(7),B.clearcoat&&a.enable(8),B.iridescence&&a.enable(9),B.alphaTest&&a.enable(10),B.vertexColors&&a.enable(11),B.vertexAlphas&&a.enable(12),B.vertexUv1s&&a.enable(13),B.vertexUv2s&&a.enable(14),B.vertexUv3s&&a.enable(15),B.vertexTangents&&a.enable(16),B.anisotropy&&a.enable(17),B.alphaHash&&a.enable(18),B.batching&&a.enable(19),B.dispersion&&a.enable(20),B.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),B.fog&&a.enable(0),B.useFog&&a.enable(1),B.flatShading&&a.enable(2),B.logarithmicDepthBuffer&&a.enable(3),B.reverseDepthBuffer&&a.enable(4),B.skinning&&a.enable(5),B.morphTargets&&a.enable(6),B.morphNormals&&a.enable(7),B.morphColors&&a.enable(8),B.premultipliedAlpha&&a.enable(9),B.shadowMapEnabled&&a.enable(10),B.doubleSided&&a.enable(11),B.flipSided&&a.enable(12),B.useDepthPacking&&a.enable(13),B.dithering&&a.enable(14),B.transmission&&a.enable(15),B.sheen&&a.enable(16),B.opaque&&a.enable(17),B.pointsUvs&&a.enable(18),B.decodeVideoTexture&&a.enable(19),B.decodeVideoTextureEmissive&&a.enable(20),B.alphaToCoverage&&a.enable(21),x.push(a.mask)}function E(x){let B=m[x.type],_;if(B){let Y=on[B];_=Ol.clone(Y.uniforms)}else _=x.uniforms;return _}function L(x,B){let _;for(let Y=0,z=l.length;Y<z;Y++){let W=l[Y];if(W.cacheKey===B){_=W,++_.usedTimes;break}}return _===void 0&&(_=new Xf(i,B,x,r),l.push(_)),_}function S(x){if(--x.usedTimes===0){let B=l.indexOf(x);l[B]=l[l.length-1],l.pop(),x.destroy()}}function T(x){A.remove(x)}function U(){A.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:E,acquireProgram:L,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:U}}function tg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ZA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $A(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,f,m,C,g){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:C,group:g},i[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=f,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=C,d.group=g),t++,d}function a(h,u,f,m,C,g){let d=o(h,u,f,m,C,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function A(h,u,f,m,C,g){let d=o(h,u,f,m,C,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,u){e.length>1&&e.sort(h||eg),n.length>1&&n.sort(u||ZA),s.length>1&&s.sort(u||ZA)}function l(){for(let h=t,u=i.length;h<u;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:A,finish:l,sort:c}}function ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $A,i.set(n,[o])):s>=r.length?(o=new $A,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rg=0;function og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ag(i){let t=new ig,e=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new ne,o=new ne;function a(c){let l=0,h=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,C=0,g=0,d=0,v=0,M=0,E=0,L=0,S=0,T=0;c.sort(og);for(let x=0,B=c.length;x<B;x++){let _=c[x],Y=_.color,z=_.intensity,W=_.distance,st=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)l+=Y.r*z,h+=Y.g*z,u+=Y.b*z;else if(_.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(_.sh.coefficients[j],z);T++}else if(_.isDirectionalLight){let j=t.get(_);if(j.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let at=_.shadow,V=e.get(_);V.shadowIntensity=at.intensity,V.shadowBias=at.bias,V.shadowNormalBias=at.normalBias,V.shadowRadius=at.radius,V.shadowMapSize=at.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=st,n.directionalShadowMatrix[f]=_.shadow.matrix,v++}n.directional[f]=j,f++}else if(_.isSpotLight){let j=t.get(_);j.position.setFromMatrixPosition(_.matrixWorld),j.color.copy(Y).multiplyScalar(z),j.distance=W,j.coneCos=Math.cos(_.angle),j.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),j.decay=_.decay,n.spot[C]=j;let at=_.shadow;if(_.map&&(n.spotLightMap[L]=_.map,L++,at.updateMatrices(_),_.castShadow&&S++),n.spotLightMatrix[C]=at.matrix,_.castShadow){let V=e.get(_);V.shadowIntensity=at.intensity,V.shadowBias=at.bias,V.shadowNormalBias=at.normalBias,V.shadowRadius=at.radius,V.shadowMapSize=at.mapSize,n.spotShadow[C]=V,n.spotShadowMap[C]=st,E++}C++}else if(_.isRectAreaLight){let j=t.get(_);j.color.copy(Y).multiplyScalar(z),j.halfWidth.set(_.width*.5,0,0),j.halfHeight.set(0,_.height*.5,0),n.rectArea[g]=j,g++}else if(_.isPointLight){let j=t.get(_);if(j.color.copy(_.color).multiplyScalar(_.intensity),j.distance=_.distance,j.decay=_.decay,_.castShadow){let at=_.shadow,V=e.get(_);V.shadowIntensity=at.intensity,V.shadowBias=at.bias,V.shadowNormalBias=at.normalBias,V.shadowRadius=at.radius,V.shadowMapSize=at.mapSize,V.shadowCameraNear=at.camera.near,V.shadowCameraFar=at.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=_.shadow.matrix,M++}n.point[m]=j,m++}else if(_.isHemisphereLight){let j=t.get(_);j.skyColor.copy(_.color).multiplyScalar(z),j.groundColor.copy(_.groundColor).multiplyScalar(z),n.hemi[d]=j,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==C||U.rectAreaLength!==g||U.hemiLength!==d||U.numDirectionalShadows!==v||U.numPointShadows!==M||U.numSpotShadows!==E||U.numSpotMaps!==L||U.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=C,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+L-S,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,U.directionalLength=f,U.pointLength=m,U.spotLength=C,U.rectAreaLength=g,U.hemiLength=d,U.numDirectionalShadows=v,U.numPointShadows=M,U.numSpotShadows=E,U.numSpotMaps=L,U.numLightProbes=T,n.version=rg++)}function A(c,l){let h=0,u=0,f=0,m=0,C=0,g=l.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let M=c[d];if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let E=n.hemi[C];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),C++}}}return{setup:a,setupView:A,state:n}}function tc(i){let t=new ag(i),e=[],n=[];function s(l){c.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function A(l){t.setupView(e,l)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:A,pushLight:r,pushShadow:o}}function Ag(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tc(i),t.set(s,[a])):r>=o.length?(a=new tc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ca=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function hg(i,t,e){let n=new cs,s=new Mt,r=new Mt,o=new pe,a=new ca({depthPacking:gl}),A=new la,c={},l=e.maxTextureSize,h={[Nn]:be,[be]:Nn,[ze]:ze},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:cg,fragmentShader:lg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ue(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let d=this.type;this.render=function(S,T,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let x=i.getRenderTarget(),B=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Gn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=d!==gn&&this.type===gn,W=d===gn&&this.type!==gn;for(let st=0,j=S.length;st<j;st++){let at=S[st],V=at.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ut=V.getFrameExtents();if(s.multiply(ut),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ut.x),s.x=r.x*ut.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ut.y),s.y=r.y*ut.y,V.mapSize.y=r.y)),V.map===null||z===!0||W===!0){let Dt=this.type!==gn?{minFilter:Je,magFilter:Je}:{};V.map!==null&&V.map.dispose(),V.map=new Cn(s.x,s.y,Dt),V.map.texture.name=at.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let wt=V.getViewportCount();for(let Dt=0;Dt<wt;Dt++){let Ht=V.getViewport(Dt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),Y.viewport(o),V.updateMatrices(at,Dt),n=V.getFrustum(),E(T,U,V.camera,at,this.type)}V.isPointLightShadow!==!0&&this.type===gn&&v(V,U),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(x,B,_)};function v(S,T){let U=t.update(C);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Cn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,U,u,C,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,U,f,C,null)}function M(S,T,U,x){let B=null,_=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(_!==void 0)B=_;else if(B=U.isPointLight===!0?A:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let Y=B.uuid,z=T.uuid,W=c[Y];W===void 0&&(W={},c[Y]=W);let st=W[z];st===void 0&&(st=B.clone(),W[z]=st,T.addEventListener("dispose",L)),B=st}if(B.visible=T.visible,B.wireframe=T.wireframe,x===gn?B.side=T.shadowSide!==null?T.shadowSide:T.side:B.side=T.shadowSide!==null?T.shadowSide:h[T.side],B.alphaMap=T.alphaMap,B.alphaTest=T.alphaTest,B.map=T.map,B.clipShadows=T.clipShadows,B.clippingPlanes=T.clippingPlanes,B.clipIntersection=T.clipIntersection,B.displacementMap=T.displacementMap,B.displacementScale=T.displacementScale,B.displacementBias=T.displacementBias,B.wireframeLinewidth=T.wireframeLinewidth,B.linewidth=T.linewidth,U.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Y=i.properties.get(B);Y.light=U}return B}function E(S,T,U,x,B){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===gn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let z=t.update(S),W=S.material;if(Array.isArray(W)){let st=z.groups;for(let j=0,at=st.length;j<at;j++){let V=st[j],ut=W[V.materialIndex];if(ut&&ut.visible){let wt=M(S,ut,x,B);S.onBeforeShadow(i,S,T,U,z,wt,V),i.renderBufferDirect(U,null,z,wt,S,V),S.onAfterShadow(i,S,T,U,z,wt,V)}}}else if(W.visible){let st=M(S,W,x,B);S.onBeforeShadow(i,S,T,U,z,st,null),i.renderBufferDirect(U,null,z,st,S,null),S.onAfterShadow(i,S,T,U,z,st,null)}}let Y=S.children;for(let z=0,W=Y.length;z<W;z++)E(Y[z],T,U,x,B)}function L(S){S.target.removeEventListener("dispose",L);for(let U in c){let x=c[U],B=S.target.uuid;B in x&&(x[B].dispose(),delete x[B])}}}var ug={[fo]:go,[po]:wo,[mo]:Bo,[Ri]:Eo,[go]:fo,[wo]:po,[Bo]:mo,[Eo]:Ri};function dg(i,t){function e(){let F=!1,pt=new pe,K=null,$=new pe(0,0,0,0);return{setMask:function(lt){K!==lt&&!F&&(i.colorMask(lt,lt,lt,lt),K=lt)},setLocked:function(lt){F=lt},setClear:function(lt,ht,It,ie,xe){xe===!0&&(lt*=ie,ht*=ie,It*=ie),pt.set(lt,ht,It,ie),$.equals(pt)===!1&&(i.clearColor(lt,ht,It,ie),$.copy(pt))},reset:function(){F=!1,K=null,$.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,K=null,$=null,lt=null;return{setReversed:function(ht){if(pt!==ht){let It=t.get("EXT_clip_control");pt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let ie=lt;lt=null,this.setClear(ie)}pt=ht},getReversed:function(){return pt},setTest:function(ht){ht?mt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ht){K!==ht&&!F&&(i.depthMask(ht),K=ht)},setFunc:function(ht){if(pt&&(ht=ug[ht]),$!==ht){switch(ht){case fo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ht}},setLocked:function(ht){F=ht},setClear:function(ht){lt!==ht&&(pt&&(ht=1-ht),i.clearDepth(ht),lt=ht)},reset:function(){F=!1,K=null,$=null,lt=null,pt=!1}}}function s(){let F=!1,pt=null,K=null,$=null,lt=null,ht=null,It=null,ie=null,xe=null;return{setTest:function(te){F||(te?mt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(te){pt!==te&&!F&&(i.stencilMask(te),pt=te)},setFunc:function(te,He,_e){(K!==te||$!==He||lt!==_e)&&(i.stencilFunc(te,He,_e),K=te,$=He,lt=_e)},setOp:function(te,He,_e){(ht!==te||It!==He||ie!==_e)&&(i.stencilOp(te,He,_e),ht=te,It=He,ie=_e)},setLocked:function(te){F=te},setClear:function(te){xe!==te&&(i.clearStencil(te),xe=te)},reset:function(){F=!1,pt=null,K=null,$=null,lt=null,ht=null,It=null,ie=null,xe=null}}}let r=new e,o=new n,a=new s,A=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],m=null,C=!1,g=null,d=null,v=null,M=null,E=null,L=null,S=null,T=new Nt(0,0,0),U=0,x=!1,B=null,_=null,Y=null,z=null,W=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,at=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(V)[1]),j=at>=1):V.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),j=at>=2);let ut=null,wt={},Dt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),$t=new pe().fromArray(Dt),tt=new pe().fromArray(Ht);function At(F,pt,K,$){let lt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(F,ht),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<K;It++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(pt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ht}let xt={};xt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Ri),Wt(!1),Vt(iA),mt(i.CULL_FACE),H(Gn);function mt(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function St(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function Lt(F,pt){return h[F]!==pt?(i.bindFramebuffer(F,pt),h[F]=pt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Gt(F,pt){let K=f,$=!1;if(F){K=u.get(pt),K===void 0&&(K=[],u.set(pt,K));let lt=F.textures;if(K.length!==lt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,It=lt.length;ht<It;ht++)K[ht]=i.COLOR_ATTACHMENT0+ht;K.length=lt.length,$=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,$=!0);$&&i.drawBuffers(K)}function re(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let Xt={[ti]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[zc]:i.FUNC_REVERSE_SUBTRACT};Xt[Jc]=i.MIN,Xt[Yc]=i.MAX;let le={[qc]:i.ZERO,[Vc]:i.ONE,[Kc]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[tl]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[jc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Xc]:i.ONE_MINUS_DST_ALPHA,[el]:i.CONSTANT_COLOR,[nl]:i.ONE_MINUS_CONSTANT_COLOR,[il]:i.CONSTANT_ALPHA,[sl]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,pt,K,$,lt,ht,It,ie,xe,te){if(F===Gn){C===!0&&(St(i.BLEND),C=!1);return}if(C===!1&&(mt(i.BLEND),C=!0),F!==kc){if(F!==g||te!==x){if((d!==ti||E!==ti)&&(i.blendEquation(i.FUNC_ADD),d=ti,E=ti),te)switch(F){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case sA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rA:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rA:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,M=null,L=null,S=null,T.set(0,0,0),U=0,g=F,x=te}return}lt=lt||pt,ht=ht||K,It=It||$,(pt!==d||lt!==E)&&(i.blendEquationSeparate(Xt[pt],Xt[lt]),d=pt,E=lt),(K!==v||$!==M||ht!==L||It!==S)&&(i.blendFuncSeparate(le[K],le[$],le[ht],le[It]),v=K,M=$,L=ht,S=It),(ie.equals(T)===!1||xe!==U)&&(i.blendColor(ie.r,ie.g,ie.b,xe),T.copy(ie),U=xe),g=F,x=!1}function Te(F,pt){F.side===ze?St(i.CULL_FACE):mt(i.CULL_FACE);let K=F.side===be;pt&&(K=!K),Wt(K),F.blending===bi&&F.transparent===!1?H(Gn):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let $=F.stencilWrite;a.setTest($),$&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){B!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),B=F)}function Vt(F){F!==Nc?(mt(i.CULL_FACE),F!==_&&(F===iA?i.cullFace(i.BACK):F===Hc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),_=F}function Tt(F){F!==Y&&(j&&i.lineWidth(F),Y=F)}function oe(F,pt,K){F?(mt(i.POLYGON_OFFSET_FILL),(z!==pt||W!==K)&&(i.polygonOffset(pt,K),z=pt,W=K)):St(i.POLYGON_OFFSET_FILL)}function bt(F){F?mt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function D(F){F===void 0&&(F=i.TEXTURE0+st-1),ut!==F&&(i.activeTexture(F),ut=F)}function w(F,pt,K){K===void 0&&(ut===null?K=i.TEXTURE0+st-1:K=ut);let $=wt[K];$===void 0&&($={type:void 0,texture:void 0},wt[K]=$),($.type!==F||$.texture!==pt)&&(ut!==K&&(i.activeTexture(K),ut=K),i.bindTexture(F,pt||xt[F]),$.type=F,$.texture=pt)}function O(){let F=wt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(F){$t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function Ct(F){tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function Ot(F,pt){let K=c.get(pt);K===void 0&&(K=new WeakMap,c.set(pt,K));let $=K.get(F);$===void 0&&($=i.getUniformBlockIndex(pt,F.name),K.set(F,$))}function kt(F,pt){let $=c.get(pt).get(F);A.get(pt)!==$&&(i.uniformBlockBinding(pt,$,F.__bindingPointIndex),A.set(pt,$))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ut=null,wt={},h={},u=new WeakMap,f=[],m=null,C=!1,g=null,d=null,v=null,M=null,E=null,L=null,S=null,T=new Nt(0,0,0),U=0,x=!1,B=null,_=null,Y=null,z=null,W=null,$t.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:St,bindFramebuffer:Lt,drawBuffers:Gt,useProgram:re,setBlending:H,setMaterial:Te,setFlipSided:Wt,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:oe,setScissorTest:bt,activeTexture:D,bindTexture:w,unbindTexture:O,compressedTexImage2D:it,compressedTexImage3D:nt,texImage2D:Qt,texImage3D:yt,updateUBOMapping:Ot,uniformBlockBinding:kt,texStorage2D:jt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:vt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Bt,scissor:_t,viewport:Ct,reset:ee}}function ec(i,t,e,n){let s=fg(n);switch(e){case wc:return i*t;case Cc:return i*t;case Mc:return i*t*2;case qa:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case Ka:return i*t*2/s.components*s.byteLength;case Bc:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case js:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zs:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case Do:return Math.max(i,8)*Math.max(t,8)/2;case Io:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tr:case Yo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(i){switch(i){case Bn:case pc:return{byteLength:1,components:1};case as:case mc:case ws:return{byteLength:2,components:1};case Ja:case Ya:return{byteLength:2,components:4};case oi:case za:case An:return{byteLength:4,components:1};case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,l=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return f?new OffscreenCanvas(D,w):As("canvas")}function C(D,w,O){let it=1,nt=bt(D);if((nt.width>O||nt.height>O)&&(it=O/Math.max(nt.width,nt.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Z=Math.floor(it*nt.width),vt=Math.floor(it*nt.height);h===void 0&&(h=m(Z,vt));let Et=w?m(Z,vt):h;return Et.width=Z,Et.height=vt,Et.getContext("2d").drawImage(D,0,0,Z,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+vt+")."),Et}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function g(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,w,O,it,nt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=w;if(w===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),w===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let vt=nt?Ir:Zt.getTransfer(it);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=vt===se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function E(D,w){let O;return D?w===null||w===oi||w===Gi?O=i.DEPTH24_STENCIL8:w===An?O=i.DEPTH32F_STENCIL8:w===as&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===oi||w===Gi?O=i.DEPTH_COMPONENT24:w===An?O=i.DEPTH_COMPONENT32F:w===as&&(O=i.DEPTH_COMPONENT16),O}function L(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function S(D){let w=D.target;w.removeEventListener("dispose",S),U(w),w.isVideoTexture&&l.delete(w)}function T(D){let w=D.target;w.removeEventListener("dispose",T),B(w)}function U(D){let w=n.get(D);if(w.__webglInit===void 0)return;let O=D.source,it=u.get(O);if(it){let nt=it[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(D),Object.keys(it).length===0&&u.delete(O)}n.remove(D)}function x(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let O=D.source,it=u.get(O);delete it[w.__cacheKey],o.memory.textures--}function B(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let nt=0;nt<w.__webglFramebuffer[it].length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[it][nt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let O=D.textures;for(let it=0,nt=O.length;it<nt;it++){let Z=n.get(O[it]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[it])}n.remove(D)}let _=0;function Y(){_=0}function z(){let D=_;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),_+=1,D}function W(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function st(D,w){let O=n.get(D);if(D.isVideoTexture&&Tt(D),D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){let it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(O,D,w);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function j(D,w){let O=n.get(D);if(D.version>0&&O.__version!==D.version){tt(O,D,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function at(D,w){let O=n.get(D);if(D.version>0&&O.__version!==D.version){tt(O,D,w);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function V(D,w){let O=n.get(D);if(D.version>0&&O.__version!==D.version){At(O,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}let ut={[Mo]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},wt={[Je]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Dt={[ml]:i.NEVER,[Ql]:i.ALWAYS,[El]:i.LESS,[vc]:i.LEQUAL,[wl]:i.EQUAL,[Ml]:i.GEQUAL,[Bl]:i.GREATER,[Cl]:i.NOTEQUAL};function Ht(D,w){if(w.type===An&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===an||w.magFilter===Tr||w.magFilter===Ms||w.magFilter===si||w.minFilter===an||w.minFilter===Tr||w.minFilter===Ms||w.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ut[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ut[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ut[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,wt[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==Ms&&w.minFilter!==si||w.type===An&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(D,w){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",S));let it=w.source,nt=u.get(it);nt===void 0&&(nt={},u.set(it,nt));let Z=W(w);if(Z!==D.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[Z].usedTimes++;let vt=nt[D.__cacheKey];vt!==void 0&&(nt[D.__cacheKey].usedTimes--,vt.usedTimes===0&&x(w)),D.__cacheKey=Z,D.__webglTexture=nt[Z].texture}return O}function tt(D,w,O){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let nt=$t(D,w),Z=w.source;e.bindTexture(it,D.__webglTexture,i.TEXTURE0+O);let vt=n.get(Z);if(Z.version!==vt.__version||nt===!0){e.activeTexture(i.TEXTURE0+O);let Et=Zt.getPrimaries(Zt.workingColorSpace),Bt=w.colorSpace===Fn?null:Zt.getPrimaries(w.colorSpace),jt=w.colorSpace===Fn||Et===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ot=C(w.image,!1,s.maxTextureSize);ot=oe(w,ot);let Qt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),_t=M(w.internalFormat,Qt,yt,w.colorSpace,w.isVideoTexture);Ht(it,w);let Ct,Ot=w.mipmaps,kt=w.isVideoTexture!==!0,ee=vt.__version===void 0||nt===!0,F=Z.dataReady,pt=L(w,ot);if(w.isDepthTexture)_t=E(w.format===Pi,w.type),ee&&(kt?e.texStorage2D(i.TEXTURE_2D,1,_t,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,_t,ot.width,ot.height,0,Qt,yt,null));else if(w.isDataTexture)if(Ot.length>0){kt&&ee&&e.texStorage2D(i.TEXTURE_2D,pt,_t,Ot[0].width,Ot[0].height);for(let K=0,$=Ot.length;K<$;K++)Ct=Ot[K],kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Qt,yt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,_t,Ct.width,Ct.height,0,Qt,yt,Ct.data);w.generateMipmaps=!1}else kt?(ee&&e.texStorage2D(i.TEXTURE_2D,pt,_t,ot.width,ot.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Qt,yt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,_t,ot.width,ot.height,0,Qt,yt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){kt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,_t,Ot[0].width,Ot[0].height,ot.depth);for(let K=0,$=Ot.length;K<$;K++)if(Ct=Ot[K],w.format!==tn)if(Qt!==null)if(kt){if(F)if(w.layerUpdates.size>0){let lt=ec(Ct.width,Ct.height,w.format,w.type);for(let ht of w.layerUpdates){let It=Ct.data.subarray(ht*lt/Ct.data.BYTES_PER_ELEMENT,(ht+1)*lt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ht,Ct.width,Ct.height,1,Qt,It)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ot.depth,Qt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,_t,Ct.width,Ct.height,ot.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,ot.depth,Qt,yt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,_t,Ct.width,Ct.height,ot.depth,0,Qt,yt,Ct.data)}else{kt&&ee&&e.texStorage2D(i.TEXTURE_2D,pt,_t,Ot[0].width,Ot[0].height);for(let K=0,$=Ot.length;K<$;K++)Ct=Ot[K],w.format!==tn?Qt!==null?kt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,K,_t,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,Qt,yt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,_t,Ct.width,Ct.height,0,Qt,yt,Ct.data)}else if(w.isDataArrayTexture)if(kt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,_t,ot.width,ot.height,ot.depth),F)if(w.layerUpdates.size>0){let K=ec(ot.width,ot.height,w.format,w.type);for(let $ of w.layerUpdates){let lt=ot.data.subarray($*K/ot.data.BYTES_PER_ELEMENT,($+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ot.width,ot.height,1,Qt,yt,lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Qt,yt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,ot.width,ot.height,ot.depth,0,Qt,yt,ot.data);else if(w.isData3DTexture)kt?(ee&&e.texStorage3D(i.TEXTURE_3D,pt,_t,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Qt,yt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,_t,ot.width,ot.height,ot.depth,0,Qt,yt,ot.data);else if(w.isFramebufferTexture){if(ee)if(kt)e.texStorage2D(i.TEXTURE_2D,pt,_t,ot.width,ot.height);else{let K=ot.width,$=ot.height;for(let lt=0;lt<pt;lt++)e.texImage2D(i.TEXTURE_2D,lt,_t,K,$,0,Qt,yt,null),K>>=1,$>>=1}}else if(Ot.length>0){if(kt&&ee){let K=bt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,pt,_t,K.width,K.height)}for(let K=0,$=Ot.length;K<$;K++)Ct=Ot[K],kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Qt,yt,Ct):e.texImage2D(i.TEXTURE_2D,K,_t,Qt,yt,Ct);w.generateMipmaps=!1}else if(kt){if(ee){let K=bt(ot);e.texStorage2D(i.TEXTURE_2D,pt,_t,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,yt,ot)}else e.texImage2D(i.TEXTURE_2D,0,_t,Qt,yt,ot);g(w)&&d(it),vt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function At(D,w,O){if(w.image.length!==6)return;let it=$t(D,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+O);let Z=n.get(nt);if(nt.version!==Z.__version||it===!0){e.activeTexture(i.TEXTURE0+O);let vt=Zt.getPrimaries(Zt.workingColorSpace),Et=w.colorSpace===Fn?null:Zt.getPrimaries(w.colorSpace),Bt=w.colorSpace===Fn||vt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let jt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,Qt=[];for(let $=0;$<6;$++)!jt&&!ot?Qt[$]=C(w.image[$],!0,s.maxCubemapSize):Qt[$]=ot?w.image[$].image:w.image[$],Qt[$]=oe(w,Qt[$]);let yt=Qt[0],_t=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Ot=M(w.internalFormat,_t,Ct,w.colorSpace),kt=w.isVideoTexture!==!0,ee=Z.__version===void 0||it===!0,F=nt.dataReady,pt=L(w,yt);Ht(i.TEXTURE_CUBE_MAP,w);let K;if(jt){kt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ot,yt.width,yt.height);for(let $=0;$<6;$++){K=Qt[$].mipmaps;for(let lt=0;lt<K.length;lt++){let ht=K[lt];w.format!==tn?_t!==null?kt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ht.width,ht.height,_t,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Ot,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ht.width,ht.height,_t,Ct,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Ot,ht.width,ht.height,0,_t,Ct,ht.data)}}}else{if(K=w.mipmaps,kt&&ee){K.length>0&&pt++;let $=bt(Qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ot,$.width,$.height)}for(let $=0;$<6;$++)if(ot){kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Qt[$].width,Qt[$].height,_t,Ct,Qt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,Qt[$].width,Qt[$].height,0,_t,Ct,Qt[$].data);for(let lt=0;lt<K.length;lt++){let It=K[lt].image[$].image;kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,It.width,It.height,_t,Ct,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Ot,It.width,It.height,0,_t,Ct,It.data)}}else{kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_t,Ct,Qt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,_t,Ct,Qt[$]);for(let lt=0;lt<K.length;lt++){let ht=K[lt];kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,_t,Ct,ht.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Ot,_t,Ct,ht.image[$])}}}g(w)&&d(i.TEXTURE_CUBE_MAP),Z.__version=nt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function xt(D,w,O,it,nt,Z){let vt=r.convert(O.format,O.colorSpace),Et=r.convert(O.type),Bt=M(O.internalFormat,vt,Et,O.colorSpace),jt=n.get(w),ot=n.get(O);if(ot.__renderTarget=w,!jt.__hasExternalTextures){let Qt=Math.max(1,w.width>>Z),yt=Math.max(1,w.height>>Z);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Bt,Qt,yt,w.depth,0,vt,Et,null):e.texImage2D(nt,Z,Bt,Qt,yt,0,vt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,ot.__webglTexture,0,Wt(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,ot.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let it=w.depthTexture,nt=it&&it.isDepthTexture?it.type:null,Z=E(w.stencilBuffer,nt),vt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=Wt(w);Vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,Z,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,D)}else{let it=w.textures;for(let nt=0;nt<it.length;nt++){let Z=it[nt],vt=r.convert(Z.format,Z.colorSpace),Et=r.convert(Z.type),Bt=M(Z.internalFormat,vt,Et,Z.colorSpace),jt=Wt(w);O&&Vt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Bt,w.width,w.height):Vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),st(w.depthTexture,0);let nt=it.__webglTexture,Z=Wt(w);if(w.depthTexture.format===Ti)Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(w.depthTexture.format===Pi)Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(D){let w=n.get(D),O=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",nt)};it.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=it}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");St(w.__webglFramebuffer,D)}else if(O){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),mt(w.__webglDepthbuffer[it],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),mt(w.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,w,O){let it=n.get(D);w!==void 0&&xt(it.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Lt(D)}function re(D){let w=D.texture,O=n.get(D),it=n.get(w);D.addEventListener("dispose",T);let nt=D.textures,Z=D.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[Et]=[];for(let Bt=0;Bt<w.mipmaps.length;Bt++)O.__webglFramebuffer[Et][Bt]=i.createFramebuffer()}else O.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)O.__webglFramebuffer[Et]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(vt)for(let Et=0,Bt=nt.length;Et<Bt;Et++){let jt=n.get(nt[Et]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Vt(D)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Et=0;Et<nt.length;Et++){let Bt=nt[Et];O.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Et]);let jt=r.convert(Bt.format,Bt.colorSpace),ot=r.convert(Bt.type),Qt=M(Bt.internalFormat,jt,ot,Bt.colorSpace,D.isXRRenderTarget===!0),yt=Wt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Qt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,O.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(O.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)xt(O.__webglFramebuffer[Et][Bt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Bt);else xt(O.__webglFramebuffer[Et],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let Et=0,Bt=nt.length;Et<Bt;Et++){let jt=nt[Et],ot=n.get(jt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Ht(i.TEXTURE_2D,jt),xt(O.__webglFramebuffer,D,jt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,it.__webglTexture),Ht(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)xt(O.__webglFramebuffer[Bt],D,w,i.COLOR_ATTACHMENT0,Et,Bt);else xt(O.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,Et,0);g(w)&&d(Et),e.unbindTexture()}D.depthBuffer&&Lt(D)}function Xt(D){let w=D.textures;for(let O=0,it=w.length;O<it;O++){let nt=w[O];if(g(nt)){let Z=v(D),vt=n.get(nt).__webglTexture;e.bindTexture(Z,vt),d(Z),e.unbindTexture()}}}let le=[],H=[];function Te(D){if(D.samples>0){if(Vt(D)===!1){let w=D.textures,O=D.width,it=D.height,nt=i.COLOR_BUFFER_BIT,Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(D),Et=w.length>1;if(Et)for(let Bt=0;Bt<w.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Bt=0;Bt<w.length;Bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Bt]);let jt=n.get(w[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,O,it,0,0,O,it,nt,i.NEAREST),A===!0&&(le.length=0,H.length=0,le.push(i.COLOR_ATTACHMENT0+Bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(le.push(Z),H.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Bt=0;Bt<w.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Bt]);let jt=n.get(w[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&A){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Wt(D){return Math.min(s.maxSamples,D.samples)}function Vt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Tt(D){let w=o.render.frame;l.get(D)!==w&&(l.set(D,w),D.update())}function oe(D,w){let O=D.colorSpace,it=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Ji&&O!==Fn&&(Zt.getTransfer(O)===se?(it!==tn||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=j,this.setTexture3D=at,this.setTextureCube=V,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Vt}function pg(i,t){function e(n,s=Fn){let r,o=Zt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===tn)return i.RGBA;if(n===Cc)return i.LUMINANCE;if(n===Mc)return i.LUMINANCE_ALPHA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===js||n===Xs||n===Zs||n===$s)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===Do||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===So)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===_o||n===Uo||n===Ro||n===Lo||n===Fo||n===Go||n===Po||n===No||n===Ho||n===ko||n===Oo||n===zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===Yo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===Vo||n===Ko||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ha=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},En=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let C of t.hand.values()){let g=e.getJointPose(C,n),d=this._getHandJoint(c,C);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,ua=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Eg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},da=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,h=null,u=null,f=null,m=null,C=new ua,g=e.getContextAttributes(),d=null,v=null,M=[],E=[],L=new Mt,S=null,T=new Le;T.viewport=new pe;let U=new Le;U.viewport=new pe;let x=[T,U],B=new ha,_=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let At=M[tt];return At===void 0&&(At=new is,M[tt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(tt){let At=M[tt];return At===void 0&&(At=new is,M[tt]=At),At.getGripSpace()},this.getHand=function(tt){let At=M[tt];return At===void 0&&(At=new is,M[tt]=At),At.getHandSpace()};function z(tt){let At=E.indexOf(tt.inputSource);if(At===-1)return;let xt=M[At];xt!==void 0&&(xt.update(tt.inputSource,tt.frame,c||o),xt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",st);for(let tt=0;tt<M.length;tt++){let At=E[tt];At!==null&&(E[tt]=null,M[tt].disconnect(At))}_=null,Y=null,C.reset(),t.setRenderTarget(d),f=null,u=null,h=null,s=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let At={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Cn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let At=null,xt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=g.stencil?Pi:Ti,xt=g.stencil?Gi:oi);let St={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Cn(u.textureWidth,u.textureHeight,{format:tn,type:Bn,depthTexture:new ur(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function st(tt){for(let At=0;At<tt.removed.length;At++){let xt=tt.removed[At],mt=E.indexOf(xt);mt>=0&&(E[mt]=null,M[mt].disconnect(xt))}for(let At=0;At<tt.added.length;At++){let xt=tt.added[At],mt=E.indexOf(xt);if(mt===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=E.length){E.push(xt),mt=Lt;break}else if(E[Lt]===null){E[Lt]=xt,mt=Lt;break}if(mt===-1)break}let St=M[mt];St&&St.connect(xt)}}let j=new R,at=new R;function V(tt,At,xt){j.setFromMatrixPosition(At.matrixWorld),at.setFromMatrixPosition(xt.matrixWorld);let mt=j.distanceTo(at),St=At.projectionMatrix.elements,Lt=xt.projectionMatrix.elements,Gt=St[14]/(St[10]-1),re=St[14]/(St[10]+1),Xt=(St[9]+1)/St[5],le=(St[9]-1)/St[5],H=(St[8]-1)/St[0],Te=(Lt[8]+1)/Lt[0],Wt=Gt*H,Vt=Gt*Te,Tt=mt/(-H+Te),oe=Tt*-H;if(At.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(oe),tt.translateZ(Tt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),St[10]===-1)tt.projectionMatrix.copy(At.projectionMatrix),tt.projectionMatrixInverse.copy(At.projectionMatrixInverse);else{let bt=Gt+Tt,D=re+Tt,w=Wt-oe,O=Vt+(mt-oe),it=Xt*re/D*bt,nt=le*re/D*bt;tt.projectionMatrix.makePerspective(w,O,it,nt,bt,D),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ut(tt,At){At===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(At.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let At=tt.near,xt=tt.far;C.texture!==null&&(C.depthNear>0&&(At=C.depthNear),C.depthFar>0&&(xt=C.depthFar)),B.near=U.near=T.near=At,B.far=U.far=T.far=xt,(_!==B.near||Y!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),_=B.near,Y=B.far),T.layers.mask=tt.layers.mask|2,U.layers.mask=tt.layers.mask|4,B.layers.mask=T.layers.mask|U.layers.mask;let mt=tt.parent,St=B.cameras;ut(B,mt);for(let Lt=0;Lt<St.length;Lt++)ut(St[Lt],mt);St.length===2?V(B,T,U):B.projectionMatrix.copy(T.projectionMatrix),wt(tt,B,mt)};function wt(tt,At,xt){xt===null?tt.matrix.copy(At.matrixWorld):(tt.matrix.copy(xt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(At.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(At.projectionMatrix),tt.projectionMatrixInverse.copy(At.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Xo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return A},this.setFoveation=function(tt){A=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(B)};let Dt=null;function Ht(tt,At){if(l=At.getViewerPose(c||o),m=At,l!==null){let xt=l.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let mt=!1;xt.length!==B.cameras.length&&(B.cameras.length=0,mt=!0);for(let Lt=0;Lt<xt.length;Lt++){let Gt=xt[Lt],re=null;if(f!==null)re=f.getViewport(Gt);else{let le=h.getViewSubImage(u,Gt);re=le.viewport,Lt===0&&(t.setRenderTargetTextures(v,le.colorTexture,u.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(v))}let Xt=x[Lt];Xt===void 0&&(Xt=new Le,Xt.layers.enable(Lt),Xt.viewport=new pe,x[Lt]=Xt),Xt.matrix.fromArray(Gt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Gt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(re.x,re.y,re.width,re.height),Lt===0&&(B.matrix.copy(Xt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),mt===!0&&B.cameras.push(Xt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Lt=h.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&C.init(t,Lt,s.renderState)}}for(let xt=0;xt<M.length;xt++){let mt=E[xt],St=M[xt];mt!==null&&St!==void 0&&St.update(mt,At,c||o)}Dt&&Dt(tt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),m=null}let $t=new Sc;$t.setAnimationLoop(Ht),this.setAnimationLoop=function(tt){Dt=tt},this.dispose=function(){}}},Zn=new en,Bg=new ne;function Cg(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Ic(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,M,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),l(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&f(g,d,E)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),C(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?A(g,d,v,M):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===be&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===be&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),M=v.envMap,E=v.envMapRotation;M&&(g.envMap.value=M,Zn.copy(E),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),g.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Zn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function A(g,d,v,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===be&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function C(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(v,M){let E=M.program;n.uniformBlockBinding(v,E)}function c(v,M){let E=s[v.id];E===void 0&&(m(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",g));let L=M.program;n.updateUBOMapping(v,L);let S=t.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function l(v){let M=h();v.__bindingPointIndex=M;let E=i.createBuffer(),L=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,E),E}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=s[v.id],E=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,T=E.length;S<T;S++){let U=Array.isArray(E[S])?E[S]:[E[S]];for(let x=0,B=U.length;x<B;x++){let _=U[x];if(f(_,S,x,L)===!0){let Y=_.__offset,z=Array.isArray(_.value)?_.value:[_.value],W=0;for(let st=0;st<z.length;st++){let j=z[st],at=C(j);typeof j=="number"||typeof j=="boolean"?(_.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Y+W,_.__data)):j.isMatrix3?(_.__data[0]=j.elements[0],_.__data[1]=j.elements[1],_.__data[2]=j.elements[2],_.__data[3]=0,_.__data[4]=j.elements[3],_.__data[5]=j.elements[4],_.__data[6]=j.elements[5],_.__data[7]=0,_.__data[8]=j.elements[6],_.__data[9]=j.elements[7],_.__data[10]=j.elements[8],_.__data[11]=0):(j.toArray(_.__data,W),W+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,E,L){let S=v.value,T=M+"_"+E;if(L[T]===void 0)return typeof S=="number"||typeof S=="boolean"?L[T]=S:L[T]=S.clone(),!0;{let U=L[T];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return L[T]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function m(v){let M=v.uniforms,E=0,L=16;for(let T=0,U=M.length;T<U;T++){let x=Array.isArray(M[T])?M[T]:[M[T]];for(let B=0,_=x.length;B<_;B++){let Y=x[B],z=Array.isArray(Y.value)?Y.value:[Y.value];for(let W=0,st=z.length;W<st;W++){let j=z[W],at=C(j),V=E%L,ut=V%at.boundary,wt=V+ut;E+=ut,wt!==0&&L-wt<at.storage&&(E+=L-wt),Y.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=at.storage}}}let S=E%L;return S>0&&(E+=L-S),v.__size=E,v.__cache={},this}function C(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:A,update:c,dispose:d}}var dr=class{constructor(t={}){let{canvas:e=vl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),C=new Int32Array(4),g=null,d=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Pn,this.toneMappingExposure=1;let E=this,L=!1,S=0,T=0,U=null,x=-1,B=null,_=new pe,Y=new pe,z=null,W=new Nt(0),st=0,j=e.width,at=e.height,V=1,ut=null,wt=null,Dt=new pe(0,0,j,at),Ht=new pe(0,0,j,at),$t=!1,tt=new cs,At=!1,xt=!1,mt=new ne,St=new ne,Lt=new R,Gt=new pe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function le(){return U===null?V:1}let H=n;function Te(p,Q){return e.getContext(p,Q)}try{let p={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),H===null){let Q="webgl2";if(H=Te(Q,p),H===null)throw Te(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(p){throw console.error("THREE.WebGLRenderer: "+p.message),p}let Wt,Vt,Tt,oe,bt,D,w,O,it,nt,Z,vt,Et,Bt,jt,ot,Qt,yt,_t,Ct,Ot,kt,ee,F;function pt(){Wt=new Gd(H),Wt.init(),kt=new pg(H,Wt),Vt=new Td(H,Wt,t,kt),Tt=new dg(H,Wt),Vt.reverseDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),oe=new Hd(H),bt=new tg,D=new gg(H,Wt,Tt,bt,Vt,kt,oe),w=new Ud(E),O=new Fd(E),it=new Vl(H),ee=new Sd(H,it),nt=new Pd(H,it,oe,ee),Z=new Od(H,nt,it,oe),_t=new kd(H,Vt,D),ot=new _d(bt),vt=new $f(E,w,O,Wt,Vt,ee,ot),Et=new Cg(E,bt),Bt=new ng,jt=new Ag(Wt),yt=new Id(E,w,O,Tt,Z,f,A),Qt=new hg(E,Z,Vt),F=new Mg(H,oe,Vt,Tt),Ct=new bd(H,Wt,oe),Ot=new Nd(H,Wt,oe),oe.programs=vt.programs,E.capabilities=Vt,E.extensions=Wt,E.properties=bt,E.renderLists=Bt,E.shadowMap=Qt,E.state=Tt,E.info=oe}pt();let K=new da(E,H);this.xr=K,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let p=Wt.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=Wt.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(p){p!==void 0&&(V=p,this.setSize(j,at,!1))},this.getSize=function(p){return p.set(j,at)},this.setSize=function(p,Q,I=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=p,at=Q,e.width=Math.floor(p*V),e.height=Math.floor(Q*V),I===!0&&(e.style.width=p+"px",e.style.height=Q+"px"),this.setViewport(0,0,p,Q)},this.getDrawingBufferSize=function(p){return p.set(j*V,at*V).floor()},this.setDrawingBufferSize=function(p,Q,I){j=p,at=Q,V=I,e.width=Math.floor(p*I),e.height=Math.floor(Q*I),this.setViewport(0,0,p,Q)},this.getCurrentViewport=function(p){return p.copy(_)},this.getViewport=function(p){return p.copy(Dt)},this.setViewport=function(p,Q,I,b){p.isVector4?Dt.set(p.x,p.y,p.z,p.w):Dt.set(p,Q,I,b),Tt.viewport(_.copy(Dt).multiplyScalar(V).round())},this.getScissor=function(p){return p.copy(Ht)},this.setScissor=function(p,Q,I,b){p.isVector4?Ht.set(p.x,p.y,p.z,p.w):Ht.set(p,Q,I,b),Tt.scissor(Y.copy(Ht).multiplyScalar(V).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(p){Tt.setScissorTest($t=p)},this.setOpaqueSort=function(p){ut=p},this.setTransparentSort=function(p){wt=p},this.getClearColor=function(p){return p.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(p=!0,Q=!0,I=!0){let b=0;if(p){let y=!1;if(U!==null){let P=U.texture.format;y=P===Wa||P===Ka||P===Va}if(y){let P=U.texture.type,q=P===Bn||P===oi||P===as||P===Gi||P===Ja||P===Ya,X=yt.getClearColor(),rt=yt.getClearAlpha(),et=X.r,dt=X.g,ct=X.b;q?(m[0]=et,m[1]=dt,m[2]=ct,m[3]=rt,H.clearBufferuiv(H.COLOR,0,m)):(C[0]=et,C[1]=dt,C[2]=ct,C[3]=rt,H.clearBufferiv(H.COLOR,0,C))}else b|=H.COLOR_BUFFER_BIT}Q&&(b|=H.DEPTH_BUFFER_BIT),I&&(b|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Bt.dispose(),jt.dispose(),bt.dispose(),w.dispose(),O.dispose(),Z.dispose(),ee.dispose(),F.dispose(),vt.dispose(),K.dispose(),K.removeEventListener("sessionstart",In),K.removeEventListener("sessionend",ui),Ye.stop()};function $(p){p.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let p=oe.autoReset,Q=Qt.enabled,I=Qt.autoUpdate,b=Qt.needsUpdate,y=Qt.type;pt(),oe.autoReset=p,Qt.enabled=Q,Qt.autoUpdate=I,Qt.needsUpdate=b,Qt.type=y}function ht(p){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function It(p){let Q=p.target;Q.removeEventListener("dispose",It),ie(Q)}function ie(p){xe(p),bt.remove(p)}function xe(p){let Q=bt.get(p).programs;Q!==void 0&&(Q.forEach(function(I){vt.releaseProgram(I)}),p.isShaderMaterial&&vt.releaseShaderCache(p))}this.renderBufferDirect=function(p,Q,I,b,y,P){Q===null&&(Q=re);let q=y.isMesh&&y.matrixWorld.determinant()<0,X=N(p,Q,I,b,y);Tt.setMaterial(b,q);let rt=I.index,et=1;if(b.wireframe===!0){if(rt=nt.getWireframeAttribute(I),rt===void 0)return;et=2}let dt=I.drawRange,ct=I.attributes.position,Pt=dt.start*et,zt=(dt.start+dt.count)*et;P!==null&&(Pt=Math.max(Pt,P.start*et),zt=Math.min(zt,(P.start+P.count)*et)),rt!==null?(Pt=Math.max(Pt,0),zt=Math.min(zt,rt.count)):ct!=null&&(Pt=Math.max(Pt,0),zt=Math.min(zt,ct.count));let Ut=zt-Pt;if(Ut<0||Ut===1/0)return;ee.setup(y,b,X,I,rt);let Rt,Ft=Ct;if(rt!==null&&(Rt=it.get(rt),Ft=Ot,Ft.setIndex(Rt)),y.isMesh)b.wireframe===!0?(Tt.setLineWidth(b.wireframeLinewidth*le()),Ft.setMode(H.LINES)):Ft.setMode(H.TRIANGLES);else if(y.isLine){let ft=b.linewidth;ft===void 0&&(ft=1),Tt.setLineWidth(ft*le()),y.isLineSegments?Ft.setMode(H.LINES):y.isLineLoop?Ft.setMode(H.LINE_LOOP):Ft.setMode(H.LINE_STRIP)}else y.isPoints?Ft.setMode(H.POINTS):y.isSprite&&Ft.setMode(H.TRIANGLES);if(y.isBatchedMesh)if(y._multiDrawInstances!==null)Ft.renderMultiDrawInstances(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount,y._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{let ft=y._multiDrawStarts,me=y._multiDrawCounts,qt=y._multiDrawCount,ae=rt?it.get(rt).bytesPerElement:1,ge=bt.get(b).currentProgram.getUniforms();for(let Ee=0;Ee<qt;Ee++)ge.setValue(H,"_gl_DrawID",Ee),Ft.render(ft[Ee]/ae,me[Ee])}else if(y.isInstancedMesh)Ft.renderInstances(Pt,Ut,y.count);else if(I.isInstancedBufferGeometry){let ft=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,me=Math.min(I.instanceCount,ft);Ft.renderInstances(Pt,Ut,me)}else Ft.render(Pt,Ut)};function te(p,Q,I){p.transparent===!0&&p.side===ze&&p.forceSinglePass===!1?(p.side=be,p.needsUpdate=!0,qn(p,Q,I),p.side=Nn,p.needsUpdate=!0,qn(p,Q,I),p.side=ze):qn(p,Q,I)}this.compile=function(p,Q,I=null){I===null&&(I=p),d=jt.get(I),d.init(Q),M.push(d),I.traverseVisible(function(y){y.isLight&&y.layers.test(Q.layers)&&(d.pushLight(y),y.castShadow&&d.pushShadow(y))}),p!==I&&p.traverseVisible(function(y){y.isLight&&y.layers.test(Q.layers)&&(d.pushLight(y),y.castShadow&&d.pushShadow(y))}),d.setupLights();let b=new Set;return p.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;let P=y.material;if(P)if(Array.isArray(P))for(let q=0;q<P.length;q++){let X=P[q];te(X,I,y),b.add(X)}else te(P,I,y),b.add(P)}),M.pop(),d=null,b},this.compileAsync=function(p,Q,I=null){let b=this.compile(p,Q,I);return new Promise(y=>{function P(){if(b.forEach(function(q){bt.get(q).currentProgram.isReady()&&b.delete(q)}),b.size===0){y(p);return}setTimeout(P,10)}Wt.get("KHR_parallel_shader_compile")!==null?P():setTimeout(P,10)})};let He=null;function _e(p){He&&He(p)}function In(){Ye.stop()}function ui(){Ye.start()}let Ye=new Sc;Ye.setAnimationLoop(_e),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(p){He=p,K.setAnimationLoop(p),p===null?Ye.stop():Ye.start()},K.addEventListener("sessionstart",In),K.addEventListener("sessionend",ui),this.render=function(p,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(Q),Q=K.getCamera()),p.isScene===!0&&p.onBeforeRender(E,p,Q,U),d=jt.get(p,M.length),d.init(Q),M.push(d),St.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),tt.setFromProjectionMatrix(St),xt=this.localClippingEnabled,At=ot.init(this.clippingPlanes,xt),g=Bt.get(p,v.length),g.init(),v.push(g),K.enabled===!0&&K.isPresenting===!0){let P=E.xr.getDepthSensingMesh();P!==null&&zn(P,Q,-1/0,E.sortObjects)}zn(p,Q,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(ut,wt),Xt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xt&&yt.addToRenderList(g,p),this.info.render.frame++,At===!0&&ot.beginShadows();let I=d.state.shadowsArray;Qt.render(I,p,Q),At===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=g.opaque,y=g.transmissive;if(d.setupLights(),Q.isArrayCamera){let P=Q.cameras;if(y.length>0)for(let q=0,X=P.length;q<X;q++){let rt=P[q];qi(b,y,p,rt)}Xt&&yt.render(p);for(let q=0,X=P.length;q<X;q++){let rt=P[q];Jn(g,p,rt,rt.viewport)}}else y.length>0&&qi(b,y,p,Q),Xt&&yt.render(p),Jn(g,p,Q);U!==null&&(D.updateMultisampleRenderTarget(U),D.updateRenderTargetMipmap(U)),p.isScene===!0&&p.onAfterRender(E,p,Q),ee.resetDefaultState(),x=-1,B=null,M.pop(),M.length>0?(d=M[M.length-1],At===!0&&ot.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function zn(p,Q,I,b){if(p.visible===!1)return;if(p.layers.test(Q.layers)){if(p.isGroup)I=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(Q);else if(p.isLight)d.pushLight(p),p.castShadow&&d.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||tt.intersectsSprite(p)){b&&Gt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(St);let q=Z.update(p),X=p.material;X.visible&&g.push(p,q,X,I,Gt.z,null)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||tt.intersectsObject(p))){let q=Z.update(p),X=p.material;if(b&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Gt.copy(p.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),Gt.copy(q.boundingSphere.center)),Gt.applyMatrix4(p.matrixWorld).applyMatrix4(St)),Array.isArray(X)){let rt=q.groups;for(let et=0,dt=rt.length;et<dt;et++){let ct=rt[et],Pt=X[ct.materialIndex];Pt&&Pt.visible&&g.push(p,q,Pt,I,Gt.z,ct)}}else X.visible&&g.push(p,q,X,I,Gt.z,null)}}let P=p.children;for(let q=0,X=P.length;q<X;q++)zn(P[q],Q,I,b)}function Jn(p,Q,I,b){let y=p.opaque,P=p.transmissive,q=p.transparent;d.setupLightsView(I),At===!0&&ot.setGlobalState(E.clippingPlanes,I),b&&Tt.viewport(_.copy(b)),y.length>0&&Yn(y,Q,I),P.length>0&&Yn(P,Q,I),q.length>0&&Yn(q,Q,I),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function qi(p,Q,I,b){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[b.id]===void 0&&(d.state.transmissionRenderTarget[b.id]=new Cn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ws:Bn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let P=d.state.transmissionRenderTarget[b.id],q=b.viewport||_;P.setSize(q.z,q.w);let X=E.getRenderTarget();E.setRenderTarget(P),E.getClearColor(W),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),Xt&&yt.render(I);let rt=E.toneMapping;E.toneMapping=Pn;let et=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),d.setupLightsView(b),At===!0&&ot.setGlobalState(E.clippingPlanes,b),Yn(p,I,b),D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ct=0,Pt=Q.length;ct<Pt;ct++){let zt=Q[ct],Ut=zt.object,Rt=zt.geometry,Ft=zt.material,ft=zt.group;if(Ft.side===ze&&Ut.layers.test(b.layers)){let me=Ft.side;Ft.side=be,Ft.needsUpdate=!0,Vi(Ut,I,b,Rt,Ft,ft),Ft.side=me,Ft.needsUpdate=!0,dt=!0}}dt===!0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P))}E.setRenderTarget(X),E.setClearColor(W,st),et!==void 0&&(b.viewport=et),E.toneMapping=rt}function Yn(p,Q,I){let b=Q.isScene===!0?Q.overrideMaterial:null;for(let y=0,P=p.length;y<P;y++){let q=p[y],X=q.object,rt=q.geometry,et=b===null?q.material:b,dt=q.group;X.layers.test(I.layers)&&Vi(X,Q,I,rt,et,dt)}}function Vi(p,Q,I,b,y,P){p.onBeforeRender(E,Q,I,b,y,P),p.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),y.onBeforeRender(E,Q,I,b,p,P),y.transparent===!0&&y.side===ze&&y.forceSinglePass===!1?(y.side=be,y.needsUpdate=!0,E.renderBufferDirect(I,Q,b,y,p,P),y.side=Nn,y.needsUpdate=!0,E.renderBufferDirect(I,Q,b,y,p,P),y.side=ze):E.renderBufferDirect(I,Q,b,y,p,P),p.onAfterRender(E,Q,I,b,y,P)}function qn(p,Q,I){Q.isScene!==!0&&(Q=re);let b=bt.get(p),y=d.state.lights,P=d.state.shadowsArray,q=y.state.version,X=vt.getParameters(p,y.state,P,Q,I),rt=vt.getProgramCacheKey(X),et=b.programs;b.environment=p.isMeshStandardMaterial?Q.environment:null,b.fog=Q.fog,b.envMap=(p.isMeshStandardMaterial?O:w).get(p.envMap||b.environment),b.envMapRotation=b.environment!==null&&p.envMap===null?Q.environmentRotation:p.envMapRotation,et===void 0&&(p.addEventListener("dispose",It),et=new Map,b.programs=et);let dt=et.get(rt);if(dt!==void 0){if(b.currentProgram===dt&&b.lightsStateVersion===q)return G(p,X),dt}else X.uniforms=vt.getUniforms(p),p.onBeforeCompile(X,E),dt=vt.acquireProgram(X,rt),et.set(rt,dt),b.uniforms=X.uniforms;let ct=b.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(ct.clippingPlanes=ot.uniform),G(p,X),b.needsLights=J(p),b.lightsStateVersion=q,b.needsLights&&(ct.ambientLightColor.value=y.state.ambient,ct.lightProbe.value=y.state.probe,ct.directionalLights.value=y.state.directional,ct.directionalLightShadows.value=y.state.directionalShadow,ct.spotLights.value=y.state.spot,ct.spotLightShadows.value=y.state.spotShadow,ct.rectAreaLights.value=y.state.rectArea,ct.ltc_1.value=y.state.rectAreaLTC1,ct.ltc_2.value=y.state.rectAreaLTC2,ct.pointLights.value=y.state.point,ct.pointLightShadows.value=y.state.pointShadow,ct.hemisphereLights.value=y.state.hemi,ct.directionalShadowMap.value=y.state.directionalShadowMap,ct.directionalShadowMatrix.value=y.state.directionalShadowMatrix,ct.spotShadowMap.value=y.state.spotShadowMap,ct.spotLightMatrix.value=y.state.spotLightMatrix,ct.spotLightMap.value=y.state.spotLightMap,ct.pointShadowMap.value=y.state.pointShadowMap,ct.pointShadowMatrix.value=y.state.pointShadowMatrix),b.currentProgram=dt,b.uniformsList=null,dt}function Cs(p){if(p.uniformsList===null){let Q=p.currentProgram.getUniforms();p.uniformsList=Ui.seqWithValue(Q.seq,p.uniforms)}return p.uniformsList}function G(p,Q){let I=bt.get(p);I.outputColorSpace=Q.outputColorSpace,I.batching=Q.batching,I.batchingColor=Q.batchingColor,I.instancing=Q.instancing,I.instancingColor=Q.instancingColor,I.instancingMorph=Q.instancingMorph,I.skinning=Q.skinning,I.morphTargets=Q.morphTargets,I.morphNormals=Q.morphNormals,I.morphColors=Q.morphColors,I.morphTargetsCount=Q.morphTargetsCount,I.numClippingPlanes=Q.numClippingPlanes,I.numIntersection=Q.numClipIntersection,I.vertexAlphas=Q.vertexAlphas,I.vertexTangents=Q.vertexTangents,I.toneMapping=Q.toneMapping}function N(p,Q,I,b,y){Q.isScene!==!0&&(Q=re),D.resetTextureUnits();let P=Q.fog,q=b.isMeshStandardMaterial?Q.environment:null,X=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ji,rt=(b.isMeshStandardMaterial?O:w).get(b.envMap||q),et=b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,dt=!!I.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ct=!!I.morphAttributes.position,Pt=!!I.morphAttributes.normal,zt=!!I.morphAttributes.color,Ut=Pn;b.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ut=E.toneMapping);let Rt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Ft=Rt!==void 0?Rt.length:0,ft=bt.get(b),me=d.state.lights;if(At===!0&&(xt===!0||p!==B)){let Ue=p===B&&b.id===x;ot.setState(b,p,Ue)}let qt=!1;b.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==me.state.version||ft.outputColorSpace!==X||y.isBatchedMesh&&ft.batching===!1||!y.isBatchedMesh&&ft.batching===!0||y.isBatchedMesh&&ft.batchingColor===!0&&y.colorTexture===null||y.isBatchedMesh&&ft.batchingColor===!1&&y.colorTexture!==null||y.isInstancedMesh&&ft.instancing===!1||!y.isInstancedMesh&&ft.instancing===!0||y.isSkinnedMesh&&ft.skinning===!1||!y.isSkinnedMesh&&ft.skinning===!0||y.isInstancedMesh&&ft.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&ft.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&ft.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&ft.instancingMorph===!1&&y.morphTexture!==null||ft.envMap!==rt||b.fog===!0&&ft.fog!==P||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==ot.numPlanes||ft.numIntersection!==ot.numIntersection)||ft.vertexAlphas!==et||ft.vertexTangents!==dt||ft.morphTargets!==ct||ft.morphNormals!==Pt||ft.morphColors!==zt||ft.toneMapping!==Ut||ft.morphTargetsCount!==Ft)&&(qt=!0):(qt=!0,ft.__version=b.version);let ae=ft.currentProgram;qt===!0&&(ae=qn(b,Q,y));let ge=!1,Ee=!1,qe=!1,Ae=ae.getUniforms(),Ve=ft.uniforms;if(Tt.useProgram(ae.program)&&(ge=!0,Ee=!0,qe=!0),b.id!==x&&(x=b.id,Ee=!0),ge||B!==p){Tt.buffers.depth.getReversed()?(mt.copy(p.projectionMatrix),yl(mt),Il(mt),Ae.setValue(H,"projectionMatrix",mt)):Ae.setValue(H,"projectionMatrix",p.projectionMatrix),Ae.setValue(H,"viewMatrix",p.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(H,Lt.setFromMatrixPosition(p.matrixWorld)),Vt.logarithmicDepthBuffer&&Ae.setValue(H,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Ae.setValue(H,"isOrthographic",p.isOrthographicCamera===!0),B!==p&&(B=p,Ee=!0,qe=!0)}if(y.isSkinnedMesh){Ae.setOptional(H,y,"bindMatrix"),Ae.setOptional(H,y,"bindMatrixInverse");let Ue=y.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ae.setValue(H,"boneTexture",Ue.boneTexture,D))}y.isBatchedMesh&&(Ae.setOptional(H,y,"batchingTexture"),Ae.setValue(H,"batchingTexture",y._matricesTexture,D),Ae.setOptional(H,y,"batchingIdTexture"),Ae.setValue(H,"batchingIdTexture",y._indirectTexture,D),Ae.setOptional(H,y,"batchingColorTexture"),y._colorsTexture!==null&&Ae.setValue(H,"batchingColorTexture",y._colorsTexture,D));let Ke=I.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&_t.update(y,I,ae),(Ee||ft.receiveShadow!==y.receiveShadow)&&(ft.receiveShadow=y.receiveShadow,Ae.setValue(H,"receiveShadow",y.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(Ve.envMap.value=rt,Ve.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&Q.environment!==null&&(Ve.envMapIntensity.value=Q.environmentIntensity),Ee&&(Ae.setValue(H,"toneMappingExposure",E.toneMappingExposure),ft.needsLights&&k(Ve,qe),P&&b.fog===!0&&Et.refreshFogUniforms(Ve,P),Et.refreshMaterialUniforms(Ve,b,V,at,d.state.transmissionRenderTarget[p.id]),Ui.upload(H,Cs(ft),Ve,D)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Ui.upload(H,Cs(ft),Ve,D),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Ae.setValue(H,"center",y.center),Ae.setValue(H,"modelViewMatrix",y.modelViewMatrix),Ae.setValue(H,"normalMatrix",y.normalMatrix),Ae.setValue(H,"modelMatrix",y.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let Ue=b.uniformsGroups;for(let rn=0,Sn=Ue.length;rn<Sn;rn++){let nA=Ue[rn];F.update(nA,ae),F.bind(nA,ae)}}return ae}function k(p,Q){p.ambientLightColor.needsUpdate=Q,p.lightProbe.needsUpdate=Q,p.directionalLights.needsUpdate=Q,p.directionalLightShadows.needsUpdate=Q,p.pointLights.needsUpdate=Q,p.pointLightShadows.needsUpdate=Q,p.spotLights.needsUpdate=Q,p.spotLightShadows.needsUpdate=Q,p.rectAreaLights.needsUpdate=Q,p.hemisphereLights.needsUpdate=Q}function J(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(p,Q,I){bt.get(p.texture).__webglTexture=Q,bt.get(p.depthTexture).__webglTexture=I;let b=bt.get(p);b.__hasExternalTextures=!0,b.__autoAllocateDepthBuffer=I===void 0,b.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),b.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(p,Q){let I=bt.get(p);I.__webglFramebuffer=Q,I.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(p,Q=0,I=0){U=p,S=Q,T=I;let b=!0,y=null,P=!1,q=!1;if(p){let rt=bt.get(p);if(rt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(H.FRAMEBUFFER,null),b=!1;else if(rt.__webglFramebuffer===void 0)D.setupRenderTarget(p);else if(rt.__hasExternalTextures)D.rebindTextures(p,bt.get(p.texture).__webglTexture,bt.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let ct=p.depthTexture;if(rt.__boundDepthTexture!==ct){if(ct!==null&&bt.has(ct)&&(p.width!==ct.image.width||p.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(p)}}let et=p.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(q=!0);let dt=bt.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(dt[Q])?y=dt[Q][I]:y=dt[Q],P=!0):p.samples>0&&D.useMultisampledRTT(p)===!1?y=bt.get(p).__webglMultisampledFramebuffer:Array.isArray(dt)?y=dt[I]:y=dt,_.copy(p.viewport),Y.copy(p.scissor),z=p.scissorTest}else _.copy(Dt).multiplyScalar(V).floor(),Y.copy(Ht).multiplyScalar(V).floor(),z=$t;if(Tt.bindFramebuffer(H.FRAMEBUFFER,y)&&b&&Tt.drawBuffers(p,y),Tt.viewport(_),Tt.scissor(Y),Tt.setScissorTest(z),P){let rt=bt.get(p.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,rt.__webglTexture,I)}else if(q){let rt=bt.get(p.texture),et=Q||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,rt.__webglTexture,I||0,et)}x=-1},this.readRenderTargetPixels=function(p,Q,I,b,y,P,q){if(!(p&&p.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=bt.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&q!==void 0&&(X=X[q]),X){Tt.bindFramebuffer(H.FRAMEBUFFER,X);try{let rt=p.texture,et=rt.format,dt=rt.type;if(!Vt.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=p.width-b&&I>=0&&I<=p.height-y&&H.readPixels(Q,I,b,y,kt.convert(et),kt.convert(dt),P)}finally{let rt=U!==null?bt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(p,Q,I,b,y,P,q){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=bt.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&q!==void 0&&(X=X[q]),X){let rt=p.texture,et=rt.format,dt=rt.type;if(!Vt.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=p.width-b&&I>=0&&I<=p.height-y){Tt.bindFramebuffer(H.FRAMEBUFFER,X);let ct=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.bufferData(H.PIXEL_PACK_BUFFER,P.byteLength,H.STREAM_READ),H.readPixels(Q,I,b,y,kt.convert(et),kt.convert(dt),0);let Pt=U!==null?bt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(H.FRAMEBUFFER,Pt);let zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Dl(H,zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,P),H.deleteBuffer(ct),H.deleteSync(zt),P}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(p,Q=null,I=0){p.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,p=arguments[1]);let b=Math.pow(2,-I),y=Math.floor(p.image.width*b),P=Math.floor(p.image.height*b),q=Q!==null?Q.x:0,X=Q!==null?Q.y:0;D.setTexture2D(p,0),H.copyTexSubImage2D(H.TEXTURE_2D,I,0,0,q,X,y,P),Tt.unbindTexture()},this.copyTextureToTexture=function(p,Q,I=null,b=null,y=0){p.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),b=arguments[0]||null,p=arguments[1],Q=arguments[2],y=arguments[3]||0,I=null);let P,q,X,rt,et,dt,ct,Pt,zt,Ut=p.isCompressedTexture?p.mipmaps[y]:p.image;I!==null?(P=I.max.x-I.min.x,q=I.max.y-I.min.y,X=I.isBox3?I.max.z-I.min.z:1,rt=I.min.x,et=I.min.y,dt=I.isBox3?I.min.z:0):(P=Ut.width,q=Ut.height,X=Ut.depth||1,rt=0,et=0,dt=0),b!==null?(ct=b.x,Pt=b.y,zt=b.z):(ct=0,Pt=0,zt=0);let Rt=kt.convert(Q.format),Ft=kt.convert(Q.type),ft;Q.isData3DTexture?(D.setTexture3D(Q,0),ft=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(D.setTexture2DArray(Q,0),ft=H.TEXTURE_2D_ARRAY):(D.setTexture2D(Q,0),ft=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let me=H.getParameter(H.UNPACK_ROW_LENGTH),qt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ae=H.getParameter(H.UNPACK_SKIP_PIXELS),ge=H.getParameter(H.UNPACK_SKIP_ROWS),Ee=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ut.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,rt),H.pixelStorei(H.UNPACK_SKIP_ROWS,et),H.pixelStorei(H.UNPACK_SKIP_IMAGES,dt);let qe=p.isDataArrayTexture||p.isData3DTexture,Ae=Q.isDataArrayTexture||Q.isData3DTexture;if(p.isRenderTargetTexture||p.isDepthTexture){let Ve=bt.get(p),Ke=bt.get(Q),Ue=bt.get(Ve.__renderTarget),rn=bt.get(Ke.__renderTarget);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Sn=0;Sn<X;Sn++)qe&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bt.get(p).__webglTexture,y,dt+Sn),p.isDepthTexture?(Ae&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bt.get(Q).__webglTexture,y,zt+Sn),H.blitFramebuffer(rt,et,P,q,ct,Pt,P,q,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ae?H.copyTexSubImage3D(ft,y,ct,Pt,zt+Sn,rt,et,P,q):H.copyTexSubImage2D(ft,y,ct,Pt,zt+Sn,rt,et,P,q);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ae?p.isDataTexture||p.isData3DTexture?H.texSubImage3D(ft,y,ct,Pt,zt,P,q,X,Rt,Ft,Ut.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(ft,y,ct,Pt,zt,P,q,X,Rt,Ut.data):H.texSubImage3D(ft,y,ct,Pt,zt,P,q,X,Rt,Ft,Ut):p.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,y,ct,Pt,P,q,Rt,Ft,Ut.data):p.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,y,ct,Pt,Ut.width,Ut.height,Rt,Ut.data):H.texSubImage2D(H.TEXTURE_2D,y,ct,Pt,P,q,Rt,Ft,Ut);H.pixelStorei(H.UNPACK_ROW_LENGTH,me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ae),H.pixelStorei(H.UNPACK_SKIP_ROWS,ge),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ee),y===0&&Q.generateMipmaps&&H.generateMipmap(ft),Tt.unbindTexture()},this.copyTextureToTexture3D=function(p,Q,I=null,b=null,y=0){return p.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),I=arguments[0]||null,b=arguments[1]||null,p=arguments[2],Q=arguments[3],y=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(p,Q,I,b,y)},this.initRenderTarget=function(p){bt.get(p).__webglFramebuffer===void 0&&D.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?D.setTextureCube(p,0):p.isData3DTexture?D.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?D.setTexture2DArray(p,0):D.setTexture2D(p,0),Tt.unbindTexture()},this.resetState=function(){S=0,T=0,U=null,Tt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var fr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fa=class extends Fe{constructor(t=null,e=1,n=1,s,r,o,a,A,c=Je,l=Je,h,u){super(null,o,a,A,c,l,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yi=new ne,nc=new ne,zs=[],ic=new Mn,Qg=new ne,$i=new ue,ts=new On,ai=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),ic.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(ic)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),ts.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($i.geometry=this.geometry,$i.material=this.material,$i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),t.ray.intersectsSphere(ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yi),nc.multiplyMatrices(n,yi),$i.matrixWorld=nc,$i.raycast(t,zs);for(let o=0,a=zs.length;o<a;o++){let A=zs[o];A.instanceId=r,A.object=this,e.push(A)}zs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,qa,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;r[A]=a,r.set(n,A+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ls=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sc=new ne,ga=new rr,Js=new On,Ys=new R,mr=class extends Ce{constructor(t=new fe,e=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;sc.copy(s).invert(),ga.copy(t.ray).applyMatrix4(sc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,C=f;m<C;m++){let g=c.getX(m);Ys.fromBufferAttribute(h,g),rc(Ys,g,A,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=u,C=f;m<C;m++)Ys.fromBufferAttribute(h,m),rc(Ys,m,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rc(i,t,e,n,s,r,o){let a=ga.distanceSqToPoint(i);if(a<e){let A=new R;ga.closestPointToPoint(i,A),A.applyMatrix4(n);let c=s.ray.origin.distanceTo(A);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends Fe{constructor(t,e,n,s,r,o,a,A,c){super(t,e,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},je=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let l=n[s],u=n[s+1]-l,f=(o-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=e||(o.isVector2?new Mt:new R);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,A=new ne;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(De(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(A.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(De(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(A.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hs=class extends je{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=A-this.aX,f=c-this.aY;A=u*l-f*h+this.aX,c=u*h+f*l+this.aY}return n.set(A,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends hs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Za(){let i=0,t=0,e=0,n=0;function s(r,o,a,A){i=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,h){let u=(o-r)/c-(a-r)/(c+l)+(a-o)/l,f=(a-o)/l-(A-o)/(l+h)+(A-a)/h;u*=l,f*=l,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var qs=new R,ao=new Za,Ao=new Za,co=new Za,ma=class extends je{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(qs.subVectors(s[0],s[1]).add(s[0]),c=qs);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(qs.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=qs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),C=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f);C<1e-4&&(C=1),m<1e-4&&(m=C),g<1e-4&&(g=C),ao.initNonuniformCatmullRom(c.x,h.x,u.x,l.x,m,C,g),Ao.initNonuniformCatmullRom(c.y,h.y,u.y,l.y,m,C,g),co.initNonuniformCatmullRom(c.z,h.z,u.z,l.z,m,C,g)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,h.x,u.x,l.x,this.tension),Ao.initCatmullRom(c.y,h.y,u.y,l.y,this.tension),co.initCatmullRom(c.z,h.z,u.z,l.z,this.tension));return n.set(ao.calc(A),Ao.calc(A),co.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function oc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,A=i*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*i+e}function xg(i,t){let e=1-i;return e*e*t}function vg(i,t){return 2*(1-i)*i*t}function Dg(i,t){return i*i*t}function ss(i,t,e,n){return xg(i,t)+vg(i,e)+Dg(i,n)}function yg(i,t){let e=1-i;return e*e*e*t}function Ig(i,t){let e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function bg(i,t){return i*i*i*t}function rs(i,t,e,n,s){return yg(i,t)+Ig(i,e)+Sg(i,n)+bg(i,s)}var Er=class extends je{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rs(t,s.x,r.x,o.x,a.x),rs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends je{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rs(t,s.x,r.x,o.x,a.x),rs(t,s.y,r.y,o.y,a.y),rs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends je{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends je{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends je{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ss(t,s.x,r.x,o.x),ss(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends je{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ss(t,s.x,r.x,o.x),ss(t,s.y,r.y,o.y),ss(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(oc(a,A.x,c.x,l.x,h.x),oc(a,A.y,c.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:Er,CubicBezierCurve3:Ea,EllipseCurve:hs,LineCurve:wr,LineCurve3:wa,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Ba,SplineCurve:Cr}),Ca=class extends je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,A=o.getPoints(a);for(let c=0;c<A.length;c++){let l=A[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this}},Ma=class extends Ca{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wr(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Br(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Er(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(t+a,e+A,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,o,a,A),this}absellipse(t,e,n,s,r,o,a,A){let c=new hs(t,e,n,s,r,o,a,A);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qa=class i extends fe{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],A=[],c=[],l=1/e,h=new R,u=new Mt,f=new R,m=new R,C=new R,g=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,f.x=d*1,f.y=-g,f.z=d*0,C.copy(f),f.normalize(),A.push(f.x,f.y,f.z);break;case t.length-1:A.push(C.x,C.y,C.z);break;default:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.x+=C.x,f.y+=C.y,f.z+=C.z,f.normalize(),A.push(f.x,f.y,f.z),C.copy(m)}for(let v=0;v<=e;v++){let M=n+v*l*s,E=Math.sin(M),L=Math.cos(M);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*E,h.y=t[S].y,h.z=t[S].x*L,o.push(h.x,h.y,h.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let T=A[3*S+0]*E,U=A[3*S+1],x=A[3*S+0]*L;c.push(T,U,x)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let E=M+v*t.length,L=E,S=E+t.length,T=E+t.length+1,U=E+1;r.push(L,S,U),r.push(T,U,S)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},us=class i extends Qa{constructor(t=1,e=1,n=4,s=8){let r=new Ma;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var nn=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],u=[],f=[],m=0,C=[],g=n/2,d=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function v(){let E=new R,L=new R,S=0,T=(e-t)/n;for(let U=0;U<=r;U++){let x=[],B=U/r,_=B*(e-t)+t;for(let Y=0;Y<=s;Y++){let z=Y/s,W=z*A+a,st=Math.sin(W),j=Math.cos(W);L.x=_*st,L.y=-B*n+g,L.z=_*j,h.push(L.x,L.y,L.z),E.set(st,T,j).normalize(),u.push(E.x,E.y,E.z),f.push(z,1-B),x.push(m++)}C.push(x)}for(let U=0;U<s;U++)for(let x=0;x<r;x++){let B=C[x][U],_=C[x+1][U],Y=C[x+1][U+1],z=C[x][U+1];(t>0||x!==0)&&(l.push(B,_,z),S+=3),(e>0||x!==r-1)&&(l.push(_,Y,z),S+=3)}c.addGroup(d,S,0),d+=S}function M(E){let L=m,S=new Mt,T=new R,U=0,x=E===!0?t:e,B=E===!0?1:-1;for(let Y=1;Y<=s;Y++)h.push(0,g*B,0),u.push(0,B,0),f.push(.5,.5),m++;let _=m;for(let Y=0;Y<=s;Y++){let W=Y/s*A+a,st=Math.cos(W),j=Math.sin(W);T.x=x*j,T.y=g*B,T.z=x*st,h.push(T.x,T.y,T.z),u.push(0,B,0),S.x=st*.5+.5,S.y=j*.5*B+.5,f.push(S.x,S.y),m++}for(let Y=0;Y<s;Y++){let z=L+Y,W=_+Y;E===!0?l.push(W,W+1,z):l.push(W+1,W,z),U+=3}c.addGroup(d,U,E===!0?1:2),d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xa=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new R,E=new R,L=new R;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],E),f(e[S+2],L),A(M,E,L,v)}function A(v,M,E,L){let S=L+1,T=[];for(let U=0;U<=S;U++){T[U]=[];let x=v.clone().lerp(E,U/S),B=M.clone().lerp(E,U/S),_=S-U;for(let Y=0;Y<=_;Y++)Y===0&&U===S?T[U][Y]=x:T[U][Y]=x.clone().lerp(B,Y/_)}for(let U=0;U<S;U++)for(let x=0;x<2*(S-U)-1;x++){let B=Math.floor(x/2);x%2===0?(u(T[U][B+1]),u(T[U+1][B]),u(T[U][B])):(u(T[U][B+1]),u(T[U+1][B+1]),u(T[U+1][B]))}}function c(v){let M=new R;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(v),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function l(){let v=new R;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let E=g(v)/2/Math.PI+.5,L=d(v)/Math.PI+.5;o.push(E,1-L)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],E=o[v+2],L=o[v+4],S=Math.max(M,E,L),T=Math.min(M,E,L);S>.9&&T<.1&&(M<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),L<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let E=v*3;M.x=t[E+0],M.y=t[E+1],M.z=t[E+2]}function m(){let v=new R,M=new R,E=new R,L=new R,S=new Mt,T=new Mt,U=new Mt;for(let x=0,B=0;x<r.length;x+=9,B+=6){v.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),E.set(r[x+6],r[x+7],r[x+8]),S.set(o[B+0],o[B+1]),T.set(o[B+2],o[B+3]),U.set(o[B+4],o[B+5]),L.copy(v).add(M).add(E).divideScalar(3);let _=g(L);C(S,B+0,v,_),C(T,B+2,M,_),C(U,B+4,E,_)}}function C(v,M,E,L){L<0&&v.x===1&&(o[M]=v.x-1),E.x===0&&E.z===0&&(o[M]=L/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Tg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rc(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c,l,h,u,f;if(n&&(r=Fg(i,t,r,e)),i.length>80*e){a=c=i[0],A=l=i[1];for(let m=e;m<s;m+=e)h=i[m],u=i[m+1],h<a&&(a=h),u<A&&(A=u),h>c&&(c=h),u>l&&(l=u);f=Math.max(c-a,l-A),f=f!==0?32767/f:0}return ds(r,o,e,a,A,f,0),o}};function Rc(i,t,e,n,s){let r,o;if(s===Vg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ac(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ac(r,i[r],i[r+1],o);return o&&br(o,o.next)&&(gs(o),o=o.next),o}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||de(e.prev,e,e.next)===0)){if(gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ds(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kg(i,n,s,r);let a=i,A,c;for(;i.prev!==i.next;){if(A=i.prev,c=i.next,r?Ug(i,n,s,r):_g(i)){t.push(A.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),gs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rg(Ai(i),t,e),ds(i,t,e,n,s,r,2)):o===2&&Lg(i,t,e,n,s,r):ds(Ai(i),t,e,n,s,r,1);break}}}function _g(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,A=e.y,c=n.y,l=s<r?s<o?s:o:r<o?r:o,h=a<A?a<c?a:c:A<c?A:c,u=s>r?s>o?s:o:r>o?r:o,f=a>A?a>c?a:c:A>c?A:c,m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=u&&m.y>=h&&m.y<=f&&Si(s,a,r,A,o,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ug(i,t,e,n){let s=i.prev,r=i,o=i.next;if(de(s,r,o)>=0)return!1;let a=s.x,A=r.x,c=o.x,l=s.y,h=r.y,u=o.y,f=a<A?a<c?a:c:A<c?A:c,m=l<h?l<u?l:u:h<u?h:u,C=a>A?a>c?a:c:A>c?A:c,g=l>h?l>u?l:u:h>u?h:u,d=va(f,m,t,e,n),v=va(C,g,t,e,n),M=i.prevZ,E=i.nextZ;for(;M&&M.z>=d&&E&&E.z<=v;){if(M.x>=f&&M.x<=C&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Si(a,l,A,h,c,u,M.x,M.y)&&de(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=f&&E.x<=C&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Si(a,l,A,h,c,u,E.x,E.y)&&de(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=d;){if(M.x>=f&&M.x<=C&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Si(a,l,A,h,c,u,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=C&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Si(a,l,A,h,c,u,E.x,E.y)&&de(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Rg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!br(s,r)&&Lc(s,n,n.next,r)&&fs(s,r)&&fs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gs(n),gs(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function Lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jg(o,a)){let A=Fc(o,a);o=Ai(o,o.next),A=Ai(A,A.next),ds(o,t,e,n,s,r,0),ds(A,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fg(i,t,e,n){let s=[],r,o,a,A,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,A=r<o-1?t[r+1]*n:i.length,c=Rc(i,a,A,n,!1),c===c.next&&(c.steiner=!0),s.push(zg(c));for(s.sort(Gg),r=0;r<s.length;r++)e=Pg(s[r],e);return e}function Gg(i,t){return i.x-t.x}function Pg(i,t){let e=Ng(i,t);if(!e)return t;let n=Fc(e,i);return Ai(n,n.next),Ai(e,e.next)}function Ng(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,A=s.x,c=s.y,l=1/0,h;e=s;do r>=e.x&&e.x>=A&&r!==e.x&&Si(o<c?r:n,o,A,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),fs(e,i)&&(h<l||h===l&&(e.x>s.x||e.x===s.x&&Hg(s,e)))&&(s=e,l=h)),e=e.next;while(e!==a);return s}function Hg(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=va(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(i){let t,e,n,s,r,o,a,A,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(A=c;a>0||A>0&&n;)a!==0&&(A===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function va(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Si(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yg(i,t)&&(fs(i,t)&&fs(t,i)&&qg(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||br(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function Lc(i,t,e,n){let s=Ks(de(i,t,e)),r=Ks(de(i,t,n)),o=Ks(de(e,n,i)),a=Ks(de(e,n,t));return!!(s!==r&&o!==a||s===0&&Vs(i,e,t)||r===0&&Vs(i,n,t)||o===0&&Vs(e,i,n)||a===0&&Vs(e,t,n))}function Vs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ks(i){return i>0?1:i<0?-1:0}function Yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fs(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fc(i,t){let e=new Da(i.i,i.x,i.y),n=new Da(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ac(i,t,e,n){let s=new Da(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Da(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cc(t),lc(n,t);let o=t.length;e.forEach(cc);for(let A=0;A<e.length;A++)s.push(o),o+=e[A].length,lc(n,e[A]);let a=Tg.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function cc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ps=class i extends xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,l=[],h=new R,u=new R,f=[],m=[],C=[],g=[];for(let d=0;d<=n;d++){let v=[],M=d/n,E=0;d===0&&o===0?E=.5/e:d===n&&A===Math.PI&&(E=-.5/e);for(let L=0;L<=e;L++){let S=L/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),C.push(u.x,u.y,u.z),g.push(S+E,1-M),v.push(c++)}l.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let M=l[d][v+1],E=l[d][v],L=l[d+1][v],S=l[d+1][v+1];(d!==0||o>0)&&f.push(M,E,S),(d!==n-1||A<Math.PI)&&f.push(E,L,S)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(C,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class extends Qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cn=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ws(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oA,endingEnd:oA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case aA:r=t,a=2*e-n;break;case AA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case aA:o=t,A=2*n-e;break;case AA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(A-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),C=m*m,g=C*m,d=-u*g+2*u*C-u*m,v=(1+u)*g+(-1.5-2*u)*C+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*C+.5*m,E=f*g-f*C;for(let L=0;L!==a;++L)r[L]=d*o[l+L]+v*o[c+L]+M*o[A+L]+E*o[h+L];return r}},Ia=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=(n-e)/(s-e),h=1-l;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[A+u]*l;return r}},Sa=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case _r:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return _r}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&Kg(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_r,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(s)A=!0;else{let h=a*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){let C=e[h+m];if(C!==e[u+m]||C!==e[f+m]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)e[A+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=jo;var li=class extends sn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=er;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends sn{};ba.prototype.ValueTypeName="color";var Ta=class extends sn{};Ta.prototype.ValueTypeName="number";var _a=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),c=t*a;for(let l=c+a;c!==l;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,A);return r}},Mr=class extends sn{InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends sn{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=er;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends sn{};Ua.prototype.ValueTypeName="vector";var hc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},Wg=new Ra,Es=class{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends Es{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=hc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=As("img");function A(){l(),hc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){l(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",A,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Qr=class extends Es{constructor(t){super(t)}load(t,e,n,s){let r=new Fe,o=new La(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},xr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vr=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lo=new ne,uc=new R,dc=new R,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(uc),dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dc),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ga=class extends Fa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ga}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $a="\\[\\]\\.:\\/",jg=new RegExp("["+$a+"]","g"),tA="[^"+$a+"]",Xg="[^"+$a.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",tA),$g=/(WCOD+)?/.source.replace("WCOD",Xg),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tA),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tA),np=new RegExp("^"+Zg+$g+tp+ep+"$"),ip=["material","materials","bones","map"],Pa=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Pa;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);var Gc={car:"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mEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAz3X6AJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAA/4EBAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAP+BAQCYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAP+BAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAACYSQAAmEkAAP+BAACYSQAAmEkAAJhJAACYSQAAmEkAAJhJAAD/gQAA/4EAAJlJ9gCqVt0A7onYAO6J2ADuidgAgvELAIruKwDUCncA/33sAACFIAAAhSAAnRSzAIrW6wDu9YMAlOfDAIEAAADhh+sAnRSzAILtAACppAEAgvQAAIEAAADvmLoAgQAAAIEAAACBAAAA7oTsAIPrCACdsxQAgvAAAIEAAACB/gAAgQAAAIL0AACsoQAAgvEAAO2DDwCC9wsAv7hSAO6JKACdsxQAraAAAIEAAACU4zwAjs4ZAO6JKACC8gAAmbscAK6fAADNdAQApVgEAK+eAACg1UgAr54AAIH+AACj4VEAsJ0AAKwjWQCwnQAAsJ0AALCdAACCAA8Aj/M4AIL1DgCxnQAAoNVIAJVEAQCCAxIAlOM8AIIAEACj4VEAj/M4AIIDEgCCAA8AggAQAJZGAACXSAAAlkYAAJdIAAAAgQAAlkYAAJdIAACWRgAAl0gAAJdIAAD/gQAAjC3oAJ9C0ACrUtEAi/fQAIv30ACk2bEA5tOMAIH2AACsoQAAoKwAAKyhAADrp6gAgvT1AIEAAACgrAAArKEAAIEAAACBAAAAgQAAAKCsAACC9PUArKEAAIH2AACftOEA75LCAKCsAACBAAAArKEAAIEAAACgrAAA4YX6AKyhAACgrAAAgvMAAKKu6wDuidgA5YjhAKyhAACB9gAAlb0RAJ+04QCgrAAAgQAAAAR//wCsoQAAoKwAAIL2DgCN2CQAgvMAAKyhAACC8QsAgvYHAIfdEQCB9gAAoawAAKyhAADugwoAlb0RAKGsAACBAAAArKEAAOOJIwChrAAAltQ2AKyhAAChrAAArqAOAKyhAACBAAAAjdgkAJbUNgC3/GgAiu4rAIXyGwC2wFEAtsBRAIP6GACF8hsAgvYOALiXBACuoA4Ag/oYALiXBACzAJsAswCbALMAmwCzAJsAswCbALMAmwCzAJsAswCbALMAmwCzAJsAswCbALMAmwDKG5AAyhuQALMAmwCzAJsAswCbALMAmwCzAJsAswCbALMAmwCzAJsAswCbALUAmgAW3XgAAIEKAPx+8QABgQoAAIUgAACFIAD6gQEABoEBAKmkAQDqgwEAtWYKALFjCgDKcwgA6oMBAI01BwD5gQEAxJAAAMSQAACsoQAAu5UAAPiBAAC7lQAAuJcAALiXAACVRAAAtZkAALCdAAC1mQAAtJoAALCdAAC0mgAAs5sAALGdAACzmwAAspwAALGdAACynAAAlkYAAJZGAAD/gQAAlUQAAKha7QDNb90AvEy1AKyhAADGl9YArKEAAPaBAACsoQAArKEAAPaBAACsoQAArKEAAKyhAACsoQAArKEAAKyhAAD2gQAArKEAAKyhAACsoQAAAHzkAPx85QAJfesAuJcEAACB/wCz9ZwAyMubALcAmADc93kAxjdjAPh+9gDGN2MA/H/4APx+8QAAmkwAAIUgAACFIAC1ZgoACoEBAACBAAAAgQEAlUQAAJVEAACVRAAA/4EAAJVEAAAAgQAAAYEAAACBAAAAdc8A8FGgAMjLmwDmBnwA5fR7AACPOQAAhSAAAIUgAACFIAAAhSAAlUIQANh4BACbTQsAmEUWAAeBAQCTQQAAlUQAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAAAAgQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAAIEAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAAAAgQAAk0EAAJNBAAAAgQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACVRAAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAACBAACTQQAAk0EAAJNBAACTQQAAAIEAAKBT9ADYctoAvWjlANhy2gDedNcAmUn2AN501wDwcckAvEy1AKtS0QAAfOMA4Px7AADRdgAAhSAAAIUgAACFIACVQhAAu2oJAKhaCwCjVgYAk0EAAJNBAACTQQAAkDwAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAlEMAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0AAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAlEMAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAlEMAAJNBAAAAgQAAAIEBAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACYSQAAk0EAAJNBAACTQQAAk0EAAJRDAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJRDAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNAAAAAgQAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACSPwAAk0EAAJNBAACTQQAAk0EAAJNBAACTQQAAk0EAAJNBAACRPv8Ak0EAAJNBAACTQQAAk0EAAJNBAACTQQAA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AQAXAAIAFwAYAAIAGQABABYAFwAaABgAFgAAABsAGAAaAAUAGgADAAUAGgAKAAMAHAAYAAUABQAEABwAHQAeAB8AHwAgAB0ACgAIAAMAIQAIACIACQAiAAgACgANAAkADQAKACMAIwALAA0ADAAkAA0ACwAlAAwADgAkAAwAJQAOAAwAJQAmAA4AJwAoACkAJgAPAA4ADwASABAAFAAqACsAEQASABUAEwAqABQALAAtAC4ALAAvAC0AMAAvACwALgAtADEAMgAtADMAMQAtADIANAAxADIANQA0ADIANgA1ADIANwA4ADUANwA1ADYAOQA4ADcAOQA3ADoAOwA5ADoAPAA9AD4APQA8AD8APwA7ADoAPQA/AEAAQAA/ADoAQQBCAEMAQQBDAEQAQQBFAEIARgAaABcARwBIAEkASgBIAEcASwBHAEwAAgAYABsATQBOABoATgAKABoATwBQAFEATwBSAFAACgBTACMAVAALACMAJQALAFUAKABWACkAEgAPAFcAWABZAFoAWwATABIALwBcAC0AXQBeAF8ALQBgADMAYQBdAGIAMwBjADIAZABlAGYAMgBnADYAaABpAGoANwA2AGsAawBsADcAbQBuAG8ANwBsADoAcABxAHIAcwB0AHEAdAByAHEAOgB1AEAAPQBAAD4AdgB3AHgAeQAXAHoASwBKAEcAUQBQAHsAIQB8AAgAfQAnAH4AJwApAH8AgABWACgADwCBAFcAggCDAIQAEwCFACoAhgCFABMAhwCIAIkAhwCKAIsAigCMAIsAjQCOAI8AkAAyAGMAZwAyAJAAZwCRADYAkgCTAJQAOgBsAJUAcACWAHEAcwBxAJYAcwCWAJcAlwCYAHMAcwCYAHQAmAByAHQAeQBGABcAmQCaAJsAGwAAAAIARgBNABoATACcAJ0AnQCcAJ4AnwCeAJwATQCgAE4AoQBRAHsAoQBPAFEAogCjACAApACjAKIAVAAjAFMADQClAAkApgCnAKgAqQALAFQAqQBVAAsAgQAmACUAgQAPACYAhACDACgAgAAoAIMAWgCqAKsArACtAK4AWwASAFcAhQCvACoAEwBbAIYAsACJAIgAigCxAIwAXwCyALMAXgBdAGEAtAC1ADMAtgBjADMAtQC2ADMAtgCQAGMAZQC3AGYAcAC4AJYAuQC4AHAAlwCWALgAlwC4ALoAbgByALsAugCYAJcAOgCVALwAdQA6ALwAeAC9AHYAvgB4AHcAQwBCAL8AQgDAAMEAQwC/AEQAFwDCAMMAFwDDAHoAQgBFAMAARgDEAE0AnwCcAB4AnwAeAB0AHQAgAKMAxQCgAFMAxgCjAKQAxgDHAMgAxwDJAMgAygDJAMcAywBUAFMAzACmAKgAJwDNAH4AgQAlAFUAzgBWAIAAzwBbAFcAiQDQAIcAhwDRAIoA0gDTANQA0wAzANQAMwDTANUA1QDWADMA1wDYALMAtAAzANYAswCyANcA2QDaANsAZgC3ANwA3AC3AN0AZQDdALcAkgDeAJMA3wDgAOEAawDiAGwAuQDjALgAugC4AOMAugDjAOQA5QC7AHIA5ACYALoA5gC+AOcAvgB3AOcA6ADpAMIAwgDpAMMAQgDBAL8AwgDqAOgAegDEAOsAegBGAHkARgB6AOsA6wDEAEYATQDEAOwA7QDsAO4A7ADtAE0ATACdAO8ATQDtAKAAnQCeAO8A7wCeAJ8AxgDIAPAAyQDwAMgA8QCpAFQAgADyAM4A8gBWAM4A8wCBAFUAgQDzAPQAgQDPAFcAzwCBAPQAWQCqAFoAqgD1AKsA9gCGAFsAWwDPAPYAhQD3APgAhQD5APcAhgD5AIUA+QCGAPoA+gCGAPYA+wDPAPwAXAD9AP4A/gDSANQA1QDTALQA1QC0ANYA/wC0AAAB/wC1ALQAtQD/ALYAtgD/AJAAYgBeAGEAAQFiAGYAZgACAQEBAwECAWYAAwFmANwA3ADdAAMBAwHdAAQBZQAEAd0AagAFAQYBkgCUANoAbQAHAQgBbQBvAAcB3wAJAeAAvABsAOIACgELAQwBDQG5AHAAuQAOAeMA5ADjAA4B5AAOAQ8BDwGYAOQAdQC8ABABEQF4AL4AEgETARQBFQEUARYBEgEUARUBEgEVAewAFQEWAewA6AAXARgBxAASAewA7AAWARkB6AAYAekAegASAcQAegAaARIBwwDpABgBwwAYARoBwwAaAXoA6gAXAegAwAAbAcEAGwHAABwB7gDsABkBSgAdAUgA7wCfAB4B7QBTAKAAHwFTAO0AxgAgAaMAxgDwACEBIQHwACIByQAiAfAAfwDNACcA8wBVAKkAfwApAFYAIwEkAfIAIwHyAIAAJAFWAPIAJQEmAVkA9QAnAasAggCrACcB9ADzACgBzwD0ACkBKgH0ACgB+ACvAIUArwD4ACsB+wD2AM8A/ADPACkB/AD2APsALAH5APoALAH3APkA+gD2AC0B/AApAS4BLwEpAfQALwH0ADABLQH2APwAMQH4APcAMgEsAfoALgEpAS8BMwH4ADEBNAEyAfoANQExAfcANAH6AC0BLgEvATYBLQH8ADcBNwH8AC4BOAH3ACwBOQE0AS0BOgEtATcBOQEtAToBNwEuAToBOwE8AT0BPgE/AUABQQFCAUMBPgFDAT8BPQFCAUEBQQFDAUQBRQE7AT0BPgFEAUMBRgFHATsBSAE+AUABRQE9AUkBSgFBAUQBSgFEAT4BSgE+AUgBSgFIAUsBSQE9AUEBTAFJAUEB0gA7AUUBTQFFAUkBtABMAUEBtABBAQABAAFBAUoB/QBOAUcB/QBHAUYBRgE7AdIAtABJAUwBTQG0ANMATQFJAbQASwEAAUoBTwFQAU4BRQFNAdMAAAFLAVEBUgFTAYkA/gD9ANIA0gD9AEYB0wDSAEUBTwFOAf0AsABSAYkA/wAAAVEBXgBiAFQBkAD/AFEBVQFUAWIAVgHZANsAAQFVAWIAVwECAQMBAwEEAVcBVwEEAVgBZQBYAQQBkgDaANkAbwBuAFkBcABaAQ0BuQBbAQ4BDwEOAVsBDwFbAVwBXAGYAA8BXQFyAJgAXgFfAWABXwFeAWEBvQB4ABEBYgFjAWQBGAFlAWYBGAFmARMBEwFjARQBFAFjARYBFgFjAWIBFgFiAWQBZAFnARYBGAETARoBGgETARIBGQEWAWcBZwFoARkBFwFlARgB7gAZAWgBaQFqAWsBHAFsARsBbQHtAO4AbgFLAEwA7wBuAUwAbwFKAEsA7wAeAXABcAEeAXEBbQEfAe0AcgFxAR4BcgEeAZ8AHQCjAHMBUwAfAXQBxgB1ASABdgHGACEBIQEiAXYBdgEiAXcByQB3ASIBeAFUAMsAeAHxAFQAeAGpAPEAqQB4AXkBKAHzAKkAKAGpAHoBewF8ASQBewEkASMBJAF9AVYAfAF9ASQBfwBWAH0BIwGAAHsBgACDAH4BKgEwAfQAMAEqASgB+AAzASsBfwGAAYEBMAEoAYIBMAE2AS8BNQGDATEBhAEzATEBOAE1AfcAhQEzAYQBhgEuATYBhwGEATEBOQEsATIBOQEyATQBhgE6AS4BiAGFAYQBiAGEAYcBhgE2ATABiQGFAYgBigE4ASwBiwGMAYkBjQGOAYsBiQGNAYsBiAGNAYkBjQGIAYcBigEsATkBjwE5AToBkAGGATABkAEwAZEBjgGNAZIBkwGNAYcBkwGHATEBNQE4AYoBlAGGAZABkgGNAZMBgwGTATEBlQE5AY8BlAE6AYYBlQGPAToBkgGTAZYBlwGKAZgBlQE6AZABgwE1AYoBmQGKATkBkAE6AZQBgwGKAZcBmgGTAYMBmgGDAZsBmAGKAZkBnAGZATkBmwGDAZcBnAE5AZUBnQGZAZwBngGVAZABnAGVAZ4BngGQAZEBkwGaAZ8BmgGbAZcBlwGYAZkBnQGcAZ4BoAGhAZcBogGXAZkBoQGaAZcBogGgAZcBogGZAZ0BowGTAZ8BngGkAaUBpgGTAaMBpQGiAZ0BpQGdAZ4BmgGhAacBoAGiAagBpwGhAakBqgGiAaUBpwGfAZoBowGfAacBqwGhAaABqwGgAagBqAGiAaoBrAGmAaMBrQGqAaUBrgGjAacBqQGhAasBqwGoAaoBpQGvAa0BsAGpAasBsQGjAa4BqQGuAacBqwGqAa0BrQGvAbIBrAGjAbEBswGmAawBtAGuAakBtQGrAa0BOwGxAa4BPwGpAbYBtwGtAbIBuAG0AakBQAGpAbABtgGpAUABtQGwAasBQwG4AakBQwGpAT8BtAG4AUMBPwG2AUABQAGwAUgBSAGwAbUBuQE7Aa4BtQGtAbcBPAG5Aa4BPAGuAboBugGuAbsBQgG7Aa4BQgG0AUMBOwG5ATwBPAG6AT0BPQG6AbsBPQG7AUIBQgGuAbQBSAG1AbcBUAGzAawBUAGsAU4BRwGsAbEBOwFHAbEBrAFHAU4BSAG3AUsBtwG8AUsBvAFRAUsBvQFfAF4AXgBUAb4BvwHbAMABVgHbAL8BwQECAVcBVwFYAcEBwQFYAcIBZQDCAVgBZQDDAcIBxAHDAWUABwHFAQgBbwDGAQcBuwBZAW4AxwG8AOIAuQDIAVsBXAFbAcgBXAHIAckByQGYAFwBygEQAbwAEwHLAWMBYwHLAcwBYwHMAc0BYwHNAWQBZAHNAWcBzgHPAdABGwHRAc8BbQHuANIB0wHUAW0B1QHUAdMB1AHVAdYB1gHVAdMB1wHvAHABcAFxAdcB1wFxAdgB1AEfAW0B1AHZAR8BcgHYAXEBHQByAZ8AcwFyAR0AdQFzAaMAdQGjACAB2gHGAHYBdgF3AdoB2gF3AdsBywBTAHQByQDbAXcB3AGnAN0BeQF6AakAfwDeAc0A3wHgAXwB3wF8AXsB4AF9AXwBewGAAN8B3wGAAH4BgwCCACcB4QGqAFkArAB/AeIB4wEoAXoBggEoAeMBMAGCAeQBjAGFAYkBjAGLAeUBhQGMAeUBjgHlAYsBhQHlAeYBhQHmAecBkgHmAY4BjgHmAeUB5wHmAZIB5wGSAZYBMAHkAZEBpAGeAZEBkwHoAZYBkwGmAegBswHoAaYB6QHqAesB6QHsAeoB7QHAAe4B7wHsAY4AvQGyAF8AvQFeAPABvgHwAV4A8QECAcEBwQHCAfEB8QHCAfIBwwHyAcIBuQDzAcgByQHIAfMByQHzAfQB9AFdAckByQFdAZgAcgBdAfUBxwHKAbwAEQH2Ab0A9wH2AREB9wERAfgBywETAWYBywH5AcwBzAH6Ac0B+wFoAWcBaAH7Ae4A0wFtAdIB/AFLAG4B0wH9AdYB7wD8AW4B/QHUAdYB/gHvANcB1wHYAf4B/gHYAf8B/QHZAdQBcgH/AdgBHwHZAQACxgABAnUBAAJ0AR8BAgLGANoB2gHbAQICAgLbAQMCyQADAtsBeAHLAHQBdAEAAngBeAEAAgQCBQJ5AXgBBgIHAggCfwAJAt4BBQJ6AXkBCgILAuABCgLgAd8BCwJ9AeAB3wF+AQoCJgHhAVkAfwEMAuIBDQIOAg8CgAEQAoEBEQIOAg0CgAESAhAChQETAjMBFAISAhUCFgIXAhECFAIYAhICFAIZAhgCkQEaAqQBGwIcAhkCGwIdAhwCHgKlAaQBGwIfAh0CGwIgAh8CHgKvAaUBIQIiAiMCJAKyAa8BIQIlAiYCJwK/AcABKAICAfEB8QHyASgCKALyASkCwwEpAvIBKgKSANkACAHFASsC5QBZAbsALALHAeIAuQAtAvMB9AHzAS0C9AEtAi4CcgAvAuUALgJdAfQBvgDmADACMQIyAjMCMAIRAb4AywE0AvkBNQI2AjcC+QE4AvoB+gE4AjkC+gE5AjoC+gE6AjsC+gE7AvsB+QH6AcwBzQH6AWcBZwH6AfsB+wE8Aj0CPgI/AkACQQJCAs4B0AFBAs4BQwLuAPsB+wFEAkMCRQJGAkcCRwJIAkUCSQJvAUsASgLvAP4B/gH/AUoCSgL/AUsCcgFLAv8BRwJMAkgCTQIBAsYATQLGAAICAgIDAk0CTQIDAk4CyQBOAgMCpwBPAt0BpwBQAk8CfQB+AFECfwBSAgkC3gEJAlMCUwIJAlICVAJVAgsCVAILAgoCVQJ9AQsCCgJ+AVQCVgJXAg8CCAJXAlYCfwGBAQwCWAINAg8CWQIRAg0CHAJaAhkC6wEgAhsC6wFbAiACXALAAe0BXQJeAo4AvgFUAV8CVQFfAlQBvwHZAFYBAgFVAQEBYAICASgCKAIpAmACYAIpAmECwwFhAikCYgKSAGMCxgFvAFkBZAIJAd8AZQIJAWYCuQBnAi0CLgItAmcCLgJnAmgCaAJdAS4CaQJqAmUCxwFrAmwCbQIQAcoBbQLKAccBbgJvAnACzgFCAnECcQJCAjYCcgLuAEMCcgLSAe4ARgJzAnQCmQB1ApoASwD8AUkCdgL8Ae8AdwLvAEoCdwJ2Au8ASgJLAncCdwJLAngCHQFKAG8BcgF4AksCeQJMAkcCeQJ6AkwCewIBAk0CTQJOAnsCewJOAnwCyQB8Ak4CfQJ6AnkCfQJ+AnoCfgIHAnoCCAIHAn4C3gF/As0AfwCAAlICUwJSAoACgQKCAlUCgQJVAlQCggJ9AVUCVAJ+AYECJwF+AYMA9QB+AScBWAIPAlcCWQINAlgCWQIWAhECgwIWAlkCGQJaAhgChAIWAoUCHQJaAhwCsgCGAtcAhgKHAtcAiAICAWACYAJhAogCiAJhAokCwwGJAmECKgLZAIoCYgKLApIAxgFZAYwCuQCNAmcCaAJnAo0CaAKNAo4CjgJdAWgCbAJtAscBEAFtAjEC9wGPAvYBkAKRAjICkgJtAmwCkwKUApUClQKWAm4ClQJuApcCOwKYAvsB+wGYAjwCzwGZAtABzwHRAZkCRwJGAnQCSACaApsCHQGaAkgAnAJ2AncCdwJ4ApwCnAJ4Ap0CcgGdAngCAQJzAXUBngKfAgECngIBAnsCewJ8Ap4CngJ8AqACyQCgAnwCyQChAqACUAKnAKYAfgDNAKIC3gFTAn8CowKkAoACowKAAn8AUwKAAqUCpQKAAqQCfwB9AaMCVwIIAqYCpwKoAoICpwKCAoECqAJ9AYICgQJ+AacC6wHqAVsCqQIlAqoCqQLuASUC7AGrAuoBrAKyAL0BVQGtAr4BvgFfAlUBrgICAYgCiAKJAq4CrgKJAq8CwwGvAokCsAJkAt8ALwJZAeUAsQKyAg0BuQCzAo0CtAKzArkAjgKNArMCjgKzArUCLwJyAPUBtQJdAY4CkQK2ArcCNgK4AjcCPgJwArkCcwJHAnQCugJ2ApwCnAKdAroCugKdArsCcgG7Ap0CvAJ5AkcCvQKfAp4CngKgAr0CvQKgAr4CoQK+AqACvwLAAqYApgIIAn4CpQLBAlMCowLCAqQCpQKkAsECwQKkAsICowJ9AcMCxALFAqgCxAKoAqcCxQJ9AagCpwJ+AcQCxgLHAiYB4QHIAqoAyQL1AKoAWAJXAsoCywLMAhICEgLNAssCGALNAhICgwJZAs4CWgLPAhgCHQLQAloC0QIjAoQCHwLSAh0C0wIhAiMCIALSAh8C0wIlAiECqgIlAtQCqwLVAuoB1gLtAe4B7wHXAuwB8AG+Aa0C2AICAa4CrgKvAtgC2AKvAtkCwwHZAq8CZgIJAWQCDQGyAtoCtALbArMCtQKzAtsCtQLbAtwC3AJdAbUCaQLdAt4CMgIxApACMQLfAuACbQKSAjEC4QKSAmwC3wIxApICkwI3ApQClQKUApYCbwLiAnACcALiArkCcwLjAuQCmQLlAtAB5gIdAW8BbwFJAuYC5wJ2AroCugK7AucC5wK7AugCcgHoArsCcwEBAukC6gJ9AnkC6wKfAr0CvQK+AusC6wK+AuwCoQLsAr4CyQDtAqECpgDuAlACfgCiAu8CzQB/AqICwQLwAlMCwQLCAvAC8ALCAqMC8QLyAsUC8QLFAsQC8gJ9AcUCxAJ+AfECyQJ+AfUAyQKqAPMC9AL1AlgCGAL2As0CzwL2AhgChQIWAvcC0gLQAh0CWwLSAiAC1QJbAuoB7AHXAqsCXALtAdYCjgBeAu8BJwLAAVwCrAKGArIA+AKsAr0B+QJVAQIB+gICAdgC2ALZAvoC+gLZAvsCwwH7AtkC/AL9AmMCLwL+AlkBjAJZAf4C/wINAdoCuQANAbQCtAIAA9sC3ALbAgAD3AIAAwEDAQMCA9wC3AICA10BAgMDA10BkQIEA7YCMQLgAgUDuAIGAzcCNwIGA5QClAIGA5YClgIHA24CBwNvAm4CuAI2AgYDNgIIAwYDNgJCAggDQQIJA0ICwAAKAxwBcwILA0cCDANJAvwBDQN2AucC5wLoAg0DDQPoAg4DcgEOA+gCcgFzAekCnwIPAwECEAOfAusC6wLsAhADEAPsAqECEQPtAskAEgN+An0CwALuAqYApgJ+AhMD8AIUA1MC8AKjAhQDFQMWA/ICFQPyAvEC8gLDAn0BFgPDAvIC8QJ+ARUDFQN+AckCDAIXA+IBGAPhASYBGQPIAuEByALzAqoAGgNYAsoCgQEbAwwC9AJYAhwDEgIdAxACHgNZAlgCzQLMAssCzgJZAh4D0ALPAloC0wIjAtECWwIfA9ICWwLVAh8D1AIlAtMCqwIgA9UCqwIhAyAD1wIhA6sC8AH4Ar0BVQH5AiIDIwMkAwIBIwMCAfoC+gL7AiMDIwP7AiUDwwElA/sCwwHEASUDJgOKAtkAJwOLAmIC2gKyAigDtAIpAwADAQMAAykDAQMpAwIDKgMrA10B9QFdASsDAwMqA10BkAIEA5ECkAIsAwQDMQIFA5AC3wIFA+ACLQOQAgUDLgNzAuQCagEvAzADMQMyA2kBMwMLA3MCCgPAADQDNQN2Ag0DDQMOAzUDNQMOAzYDcgE2Aw4DEAOhAp8CNwOmAjgDFAM5A1MCFAOjAjkDowLDAjoDOwPDAhYDOwMWAxUDFQPJAjsDGgPKAlcCDAI8AxcDGgMcA1gCEAIdA4EBHgNYAvUCzQI9A8wCPgM9A80CzQI/Az4D9wIWAoMC9gI/A80ChQLRAoQC0AJAA88C0gJAA9AC1ALTAkEDIAMhA9UCqQJCA+4BQgPWAu4BJAP5AgIBQwMkAyMDIwMlA0MDQwMlA0QDxAFEAyUDaABFA2kARgNFA2gA/QJiAmMC/wK0Ag0BAgMpA7QC3QJpAkcD3wKSAkgDPwI+ArkC0AEJA0ECMgN1AkkDSACbAkoDSwMMA/wBdgJLA/wBNQM2A3YCTAMdAeYCeQK8Ak0D6QIBAg8DnwKhAk4DOQNPA1MCNwNXAqYCUAPDAjsDOwPJAlADUQMaA1cCxwJSAyYBGAMZA+EBHQMbA4EBzAIdAxICUwPOAh4DVAOFAvcChQJUA9EC0gJVA0ADVgPTAtEC0QJUA1YDVgNBA9MC0gJXA1UD0gJYA1cD0gIfA1gDQQOqAtQCqQKqAkED1wJZAyED1gInAlwC1gJaAycCWwP4AvABXAO/AScC8AGtAlsDrQJVAVsDXAPZAL8BIgNbA1UBXQMkA0MDQwNEA10DXQNEA14DxAFeA0QDJgMqAooCRQNfA2kAKgJjApIAxgGMAmADAgO0AmED3QJiA2MDYgNkA2MDSAMFA98CBgMIA2UDMwNzAi4DagFmAy8DZwNoA2kDZwNpAzQDCgNpA2gDagNnAzQDNANrA2oDbANtA3UC5gJJAgwDHQFMA5oCbgOfAk4DTgOhAm4DEgMTA34CUQNXAjcDowI6A28DbwM6A8MCUgMYAyYBHQM9A3ADzAI9Ax0DcQNyA3MDdAODAs4CdAP3AoMC9gI+Az8DdQN2A3cDQAP2As8CeAN5A3YDeAN6A3kD1QJYAx8DewN6A3wD1QJ9A34D1QJ/A30D1QIhA38DewN8A4ADgQOGAqwC+AKBA6wC+QJbAyIDggNbA/kCJAOCA/kCgwMkA10DXQNeA4MDgwNeA4QDxAGEA14DaQBfA2oA/AJjAioCxQEHASsCLwL1ASsDtAKFA2EDhgOFA7QCAgNhA4UDsQIoA7IChwOIA2EBiQOKA4sDjAONA44DLAOQAo8DSAOSApADBAMsA48DjwOQAi0DBgORA5YCkQOSA5YCkgMHA5YCBwO5Am8CbwK5AuICLgPkApMDCQOUA0IClQOWA2gDlQNoA2cDCgNoA5YDagOVA2cDNgNLA3YCDwM2A3IB6QIPA3IBlwN5Ak0DlwPqAnkCEgN9ApgDfgDvApkDowJvA5oDmwPDAlADbwPDApsDUAPJApsDyAKcA/MCnQOeAwwCHQNwA58DUwMeA/UCdQN3A6AD9gKhAz4DogN1A6ADogN2A3UDowN2A6IDpAN2A6MDVQP2AkADpAN4A3YDVQOlA/YCpgN4A6QDVwNYA1UDpgN6A3gDpgN8A3oD1QJ+A1gDIQN9A38DgAN8A6cDIQOoA30DqQOqA4ADWQOoAyEDWQPXAqgDqwOsA60D+AJbA64D2QCvAyYDJAOwA7EDsgOwAyQDsgMkA4MDgwOEA7IDsgOEA7MDxAGzA4QDxAG0A7MDtQNiAv0CBwHGASsCxgG2AysCYAO2A8YBjAL+ArcDAgOFA4YDjgO4A48CiQO5A4oDBgO6A5EDkgO7AwcDBwO8A7kCvQO8AwcDBgNlA74DBgO+A7oDlAMIA0ICvwPAA5YDvwOWA5UDCgOWA8ADwQNHAgsDagO/A5UDnwLCAw8DwwPCA58CxAPDA58C7QLEA58C7QKfAm4DbgOhAu0COAOmAhMDUwJPA38COANRAzcDowKaAzkDmwPJAvMCGQOcA8gCxQPGA8cDUgMZAxgDGwOdAwwCyAPJA8oDygPLA8gDzAP1AvQCcQOgA3IDWAOlA1UDzQOmA6QDfgPOA1gDfgN9A84DzwN8A6YD0AN8A88D0AOnA3wD0QOAA6cD0QOpA4AD7wHSA9cC0wOwA7IDsgOzA9MD0wOzA9QDtAPUA7MDagBfAwUB/AIqAiYDtQPVA2ICJwNiAtUD/wKGA7QCAgOGA9YD1gMDAwIDaQJlAkcDhwOLA4gD1wPYA90CYgPdAtgDjAPZA40D2gNkA9sD3AMEA90DuwO9AwcD5QLeA9AB3wPQAd4DaQFmA2oB4APhA8AD4APAA78DCgPAA+EDagPgA78DvAJHAsED4gNsA+MDwALkA+4C5QMcAxoDxgPmA8gDyAPmA8kDyQPmA+cD6APJA+cD5wPmA+gD6QPJA+gD6APmA+oD6APqA+kD6wPJA+kD6QPqA+wD6QPsA+sD7QPJA+sDygPJA+0D6wPsA+4D6wPuA+0DHQOfAxsD7wPKA+0D7QPuA/AD7QPwA+8D8QPKA+8D7wPwA/ID7wPyA/ED8wPKA/ED8QPyA/QD8QP0A/MD9QPKA/MD8wP0A/YD8wP2A/UD9wPKA/UD9QP2A/gD9QP4A/cD+QPKA/cD+gPKA/kD9wP4A/sD9wP7A/kD/AP6A/kD+QP7A/0D+QP9A/wD/gP6A/wD/AP9A/8D/AP/A/4DAAT6A/4D/gP/AwEE/gMBBAAEAgT6AwAEcwP6AwIEAAQBBAMEAAQDBAIEBARzAwIEAgQDBAUEAgQFBAQEBgRwAz0DBwRzAwQEBAQFBAgEBAQIBAcECQRzAwcEBwQIBAoEBwQKBAkECwRzAwkECQQKBAwECQQMBAsEDQRzAwsECwQMBA4ECwQOBA0EDwRzAw0EcQNzAw8EDQQOBBAEDQQQBA8EEQRxAw8EDwQQBBIEDwQSBBEEEwRxAxEEEQQSBBQEEQQUBBMEFQRxAxMEEwQUBBYEEwQWBBUEFwRxAxUEFQQWBBgEFQQYBBcEGQRxAxcEFwQYBBoEFwQaBBkEGwRxAxkEGQQaBBwEGQQcBBsEHQRxAxsEGwQcBB4EGwQeBB0EPgMfBD0DIARxAx0EoANxAyAEHQQeBCEEHQQhBCAEIgSgAyAEIAQhBCMEIAQjBCIEJASgAyIEIgQjBCUEIgQlBCQEJgSgAyQEJAQlBCcEJAQnBCYEKASgAyYEJgQnBCkEJgQpBCgEKgSgAygEKAQpBCsEKAQrBCoELASgAyoEKgQrBC0EKgQtBCwELgSgAywELAQtBC8ELAQvBC4EMASgAy4ELgQvBDEELgQxBDAEMgSgAzAEMAQxBDMEMAQzBDIENASgAzIEMgQzBDUEMgQ1BDQENgSgAzQENAQ1BDcENAQ3BDYEOASgAzYENgQ3BDkENgQ5BDgEOgSgAzgEOAQ5BDsEOAQ7BDoEPASgAzoEogOgAzwEOgQ7BD0EOgQ9BDwEPgSiAzwEPAQ9BD8EPAQ/BD4EQASiAz4EPgQ/BEEEPgRBBEAEQgSiA0AEQARBBEMEQARDBEIERASiA0IEQgRDBEUEQgRFBEQERgSiA0QERARFBEcERARHBEYESASiA0YEowOiA0gERgRHBEkERgRJBEgESgSjA0gESARJBEsESARLBEoE9gJMBKEDTQSjA0oESgRLBE4ESgROBE0ETwSjA00ETQROBFAETQRQBE8EUQSjA08ETwRQBFIETwRSBFEEUwSjA1EEUQRSBFQEUQRUBFMEVQSjA1MEpAOjA1UEUwRUBFYEUwRWBFUEVwSkA1UEVQRWBFgEVQRYBFcE9gKlA0wEWQSkA1cEVwRYBFoEVwRaBFkEWwSkA1kEWQRaBFwEWQRcBFsEXQSkA1sEWwRcBF4EWwReBF0EXwSkA10EXQReBGAEXQRgBF8EYQSkA18EXwRgBGIEXwRiBGEEYwSkA2EEYQRiBGQEYQRkBGMEZQSkA2MEzQOkA2UEYwRkBGYEYwRmBGUEZwTNA2UEZQRmBGgEZQRoBGcEaQTNA2cEZwRoBGoEZwRqBGkEawTNA2kEaQRqBGwEaQRsBGsEbQTNA2sEawRsBG4EawRuBG0EbwTNA20EbQRuBHAEbQRwBG8EcQTNA28EbwRwBHIEbwRyBHEEcwTNA3EEcQRyBHQEcQR0BHMEdQTNA3MEpgPNA3UEcwR0BHYEcwR2BHUEdwSmA3UEdQR2BHgEdQR4BHcEWAPOA6UDeQSmA3cEdwR4BHoEdwR6BHkEewSmA3kEeQR6BHwEeQR8BHsEfQSmA3sEewR8BH4EewR+BH0EfwSmA30EfQR+BIAEfQSABH8EgQSmA38EfwSABIIEfwSCBIEEgwSmA4EEgQSCBIQEgQSEBIMEfQOFBM4DhgSmA4MEzwOmA4YEgwSEBIcEgwSHBIYEiATPA4YEhgSHBIkEhgSJBIgEigTPA4gEiASJBIsEiASLBIoEfQOMBIUEjQSMBH0DzwOnA9ADqAONBH0D1wKNBKgD0QOOBKkDqQOPBKoDsQOCAyQDsAOQBLEDkQSQBLADkQSwA9MD0wPUA5EEkQTUA5IEtAOSBNQDjAKTBGADjAK3A5ME/gIvAisDZgJHA2UCKwMqA5QEZANiA9sDBAOPA90DBQNIAy0DvAOVBLkClgQzAy4DlwSYBOEDlwThA+ADCgPhA5gEagOXBOAD5gKZBEwDmgSbBJwEDwNLAzYDnQSeBJ8EngSgBKEEwwNLAw8DwgPDAw8DogSfBJsEowSdBJ8EmgScBKQEmQTmAgwDpQSbBJoEnQSgBJ4EpgSgBKcE6gKYA30CpwSgBJ0EqASlBJoEogSbBKUEEQPEA+0CqQSjBJ8EqQSfBKoEogSlBKgEoQSgBKsEqgSfBKIErASgBKYEqwSgBKwErQSdBKME5ANQAu4CrgSnBJ0ErwRQAuQDoQSrBLAEwAKvBOQDrQSuBJ0EsASrBLEEsgSqBKIErASmBLMErQS0BK4ErQSjBKkEtQS2BMACsASxBLcEuASrBLkEuQSrBLMEswSrBKwEswSmBKcEugStBKkEqQSqBLsEtwSxBLwEsQSrBLgEswSnBK4EugSpBL0EuwS9BKkEtwS8BL4ExQO/BMAEvgS8BMEEwgS5BLMEwQS8BMMExAR/AjkDOQN/Ak8DOQOaA8QExQS4BLkEmwPEBJoDwwS8BMYEswSuBLQExgS8BMcEyATHAskEbwObA5oDyQTHAsoExwS8BMsEzASxBLgEtATNBLMEygTHAs4EvASxBMwE8wLPBJsDwgTNBLQEwgSzBM0EzgTHAsYC0ATGA8UD0QTHBMsE0gTPBPMC0wTLBLwEzAS4BMUE8wLUBNIE0wS8BMwEGQPVBNQEGQPUBJwDnAPUBPMCUgPHAtYEUgPWBBkDGQPWBNcEGQPXBNgEGQPYBNUEDAKeAzwDxgPZBOYD6gPuA+wD6gPwA+4D6gPyA/AD6gP0A/ID6gP2A/QD6gP4A/YD2gT7A+oD6gP7A/gD2gT9A/sD2gT/A/0D2gQBBP8D2gQDBAEE2gQFBAME2gQIBAUE2gQKBAgE2wQMBNoE2gQMBAoE2wQOBAwE2wQQBA4E2wQSBBAE2wQUBBIE2wQWBBQE2wQYBBYE2wQaBBgE3AQcBNsE2wQcBBoE3AQeBBwE3AQhBB4E3AQjBCEE3AQlBCME3AQnBCUE3QQfBD4D3AQpBCcE3AQrBCkE3gQtBNwE3AQtBCsE3gQvBC0E3gQxBC8E3gQzBDEE3gQ1BDME3gQ3BDUE3gQ5BDcE3gQ7BDkE3wQ9BN4E3gQ9BDsE3wQ/BD0E3wRBBD8E3wRDBEEE3wRFBEME3wRHBEUE3wRJBEcE3wRLBEkE4AROBN8E3wROBEsE4ARQBE4E4ARSBFAE4ARUBFIE4ARWBFQE4ARYBFYE4ARaBFgE4ARcBFoE4QReBOAE4AReBFwE4QRgBF4E4QRiBGAE4QRkBGIE4QRmBGQE4QRoBGYE4QRqBGgE4QRsBGoE4QRuBGwE4QRwBG4E4QRyBHAE4QR0BHIE4QR2BHQE4QR4BHYE4QR6BHgE4QR8BHoE4gR+BOEE4QR+BHwE4gSABH4E4gSCBIAE4gSEBIIE4gSHBIQE4gSJBIcE4gSLBIkE4gSKBIsEpwPPA+IE4gTPA4oEjgTRA6cD1wLjBI0EjgTkBKkDXgLSA+8BqQPlBI8EqQPkBOYEXAMnAloDqwPnBKwD+ALoBIED6QTnBOoE6wTsBK0D7QTsBOsE7ATtBO4E6QTvBPAErQOsA/EE7gTtBPIE8gTtBOsE5wTpBPAE7gTyBPME6wStA/EE8QSsA/QE9ASsA/UE9gSsA+cE8wTyBPcE9wTyBOsEggP4BFsD8wT3BPkE+gT3BOsE+wTwBPwE+QT3BP0E/QT3BPoE+gTrBPEE9QSsA/4E/gSsA/YE9gTnBPAE+QT9BP8EAAX2BPAE/wT9BAEFAQX9BPoEAgXwBPsE/wQBBQMFAgUABfAE9gQABQIFkgSQBJEEAwUBBQQFBAUBBfoEBQX2BAIFBgX7BAcFkgS0A5AEBQX+BPYECAX7BAYFAwUEBQkFCgUEBfoECwX+BAUFBQFfAwwFCQUEBQ0FDQUEBQoFDgX6BPEEDwX8AiYDCQUNBRAFEAUNBREFEQUNBQoFEgX6BBMFFAVfA0UDEAURBRUFEwX6BA4FFgUXBfEEGAX1BP4EGQURBQoFFQURBRoFGgURBRkFFQUaBRsFEwUOBfEEEwXxBBcFFgXxBPQEGAX+BAsFHAULBQUFRgMdBUUDGwUaBR4FHgUaBRkFHwUZBQoF9AT1BBgFGwUeBSAFGAULBSEFIAUeBSIFIgUeBRkFEgUTBSMFtgNgAysCIAUiBSQFEgUKBfoEFgX0BBgFJAUiBSUFJQUiBRkFJgUlBRkFJAUlBScFHwUKBSgFKQWTBP4CEwUXBRYF/gKTBLcDJwUlBSYFKAUKBRIFKgUpBf4CKwUmBRkFLAUfBS0FLQUoBRIFLgUqBf4CLwUSBSMFGQUfBTAFMAUfBSwFLQUfBSgFMQUyBSsDKwMyBS4FKwMuBf4CMwU0BSgDKAM0BdoCKwUZBTAFlAQxBSsDNAX/AtoC/wI0BQMD/wIDA4YDhgMDA9YDKgMDAzUFKgM1BZQEiAOKAzYF1wPdAkcDjwM3BTgFjwM5BTcFLQM6BY8DjwM6BTkFLQM7BToFLQM8BTsFLQM9BTwFLQM+BT0FLQM/BT4FSANABS0DLQNABUEFSANCBUAFQwVCBUgDRAXaA9sDRQXdA48DRQWPA0YFRgWPAzgFRgU4BUcFRwU4BTcFRwU3BUgFSAU3BTkFSAU5BUkFSQU5BToFSQU6BUoFSgU6BTsFSgU7BUsFSwU7BTwFSwU8BUwFTAU8BT0FTAU9BU0FTQU9BT4FTQU+BU4FTgU+BT8FTgU/BS0DTgUtA0EFTgVBBUAFTgVABUIFTgVCBUMFvQO7A7wDCANPBWUDaQFQBWYDUQULAzMDMgNSBWkBUwVUBZgEUwWYBJcECgOYBFQFagNTBZcE4gNVBVYFVwVVBeIDVwVYBVUFWQVaBVsFsARcBaEEvwRaBV0FXgVYBV8FtwRgBbAEYQVfBVgFvgRgBbcEXQXABL8EXgVfBWIFXgViBWMFwQRkBb4EvgRkBWAFwwRkBcEEYwViBWUFwwRmBWQFxgRmBcMEXQVnBcAEYwVlBWgFaQVqBcYExgRqBWYF0ATFA8AEwARnBdAEYwVoBWsFbAVtBWkFaQVtBWoFYwVrBW4FbwVwBWwFbAVwBW0FYwVuBXEFYwVxBRcDFwNxBXIFbwVzBXAFdAXGA9AE2QTGA3QFdQXqA+YD5gPZBHUF6gN1BdoEHwQGBD0DoQPdBD4DoQNMBN0EpQN2BUwEpQPOA3YFdwXiBOEE5gSOBHgF5gTkBI4E5QSpA+YEeQWPBOUE5QTmBHoFewVeAnwFfQV+BXsFfwV+BX0FgAV+BX8FgAWBBX4FggWBBYAFgwWBBYIFhAWBBYMFhQWBBYQFhgWBBYUFhwWBBYYFhwWIBYEFiQWIBYcFigWIBYkFiwWIBYoFjAWNBY4FJgWPBScFiwOKA4gDuQOQBYoDkQWSBdkDkwXdA0UFkwVFBUYFkwVGBUcFkwVHBUgFkwVIBUkFkwVJBUoFkwVKBUsFkwVLBUwFTgVMBU0FTgWTBUwFkQO7A5IDuwOUBbwDlQSVBbkClQWWBbkClwWYBS4DmQUuA5gFCAOUA5oF3wMJA9ABmwWcBVQFmwVUBVMFCgNUBZwFagObBVMFVgVsA+IDTQPqApcD6gISA5gD6gKdBRIDWAWeBVUFXgWeBVgFdAXQBGcFPAOeAxcDGwOfBZ0DnwNwA6AFBgQfBHAD2wShBdwE3gSiBd8E4ASjBeEEpAV2Bc4D4QSlBXcFjATOA4UE4gR3BacD1wKmBeME0gOmBdcCfgVeAnsFgQWnBX4FiAWoBYEFqQViA9gDRAXbA6oFkwWrBd0DTgVDBZMFkQOsBbsDuwOtBZQFvAOVBZUElAMJA64FlgQuA5kFrwWwBZwFrwWcBZsFMgOxBVIFUgWxBbIFagOvBZsFagNrA68FswVZBbQFVQWeBVYFtQVZBbYFtQVaBVkFXQVaBbUFXgW3BZ4FYwW3BV4FuAVnBV0FYwUXA7cFuQV0BWcFuQW6BXQFdAW6BbsFdAW7BbwFdAW8Bb0FdAW9BdkE2QS9Bb4F2QS+Bb8F2QS/BcAF2QTABcEF2QTBBcIF2QTCBcMF2QTDBcQFGwOfA58F2QTEBcUF2QTFBXUFdQXFBcYFdQXGBccFdQXHBcgFdQXIBckFdQXJBcoFdQXKBcsFdQXLBcwFdQXMBc0FdQXNBdoE2gTNBc4F2gTOBc8F2gTPBdAF2gTQBdEF2gTRBdIF2gTSBdMF2gTTBdQF2gTUBdUF2gTVBdsE2wTVBdYF2wTWBdcF2wTXBdgF2wTYBdkF2wTZBdoF2wTaBdsF2wTbBdwF2wTcBd0F2wTdBaEFoQXdBd4FoQXeBd8FoQXfBeAFoQXgBeEF3QTiBR8EoQXhBeMFoQXjBeQFoQXkBeUF3gTcBKEFoQXlBeYFoQXmBd4E3gTmBecF3gTnBegF3gToBekF3gTpBeoF3gTqBesF3QRMBOwF3gTrBe0F3gTtBe4F3gTuBe8F3gTvBaIFogXvBfAFogXwBfEFogXxBfIFogXyBfMFogXzBfQFogX0BfUFogX1BfYF4ATfBKIFogX2BfcFogX3BeAE4AT3BfgF4AT4BfkF4AT5BfoF4AT6BfsF4AT7BfwFdgX9BUwE4AT8Bf4F4AT+Bf8FdgUABv0F4AT/BQEG4AQBBqMFowUBBgIGowUCBgMGowUDBgQGowUEBgUGowUFBgYGowUGBgcGowUHBggGCQbhBKMFowUIBgoGowUKBgkGCQYKBgsGCQYLBgwGCQYMBg0GCQYNBg4GCQYOBg8GCQYPBhAGpAURBnYFCQYQBhIGpQXhBAkGCQYSBhMGCQYTBqUFpQUTBhQGpQUUBhUGzgMWBqQFpQUXBncFjAQWBs4DjQQWBowEdwWOBKcDGAaOBBkGGgYbBhwGjgQdBngFHQbmBHgFHgYfBiAGrwPZAFwDpwVeAn4FgQWoBacFiwWoBYgFjQUhBicDugO+AyIGugMiBpEDmgUjBggDIwZPBQgDmQLeA+UCUgVQBWkBJAYlBrAFJAawBa8FUgWyBSYGawMkBq8FJwa8AigGJwZNA7wCJwbqAk0DswW2BVkFKQZdBbUFKQa4BV0FKgZnBbgFKwZnBSoGFwOeA7cFLAZnBSsGLAYrBioGLQa5BSwGLAa5BWcFLgYsBioGLQYsBi4GLwa6BS0GLQa6BbkFLwYtBi4GMAa6BS8GMAYvBi4GMQa7BTAGMAa7BboFMQYwBi4GMga8BTEGMQa8BbsFMgYxBi4GMwa9BTIGMga9BbwFMwYyBi4GNAa+BTMGMwa+Bb0FNAYzBi4GNQa/BTQGNAa/Bb4FNQY0Bi4GNgbABTUGNQbABb8FNwY1Bi4GNgY1BjcGOAbBBTYGNgbBBcAFOAY2BjcGOQbCBTgGOAbCBcEFOQY4BjcGOgbDBTkGOQbDBcIFOgY5BjcGOwbEBToGOgbEBcMFOwY6BjcGPAbFBTsGOwbFBcQFPAY7BjcGPQbGBTwGPAbGBcUFPQY8BjcGPgbHBT0GPQbHBcYFPgY9BjcGPwbIBT4GPgbIBccFQAY+BjcGPwY+BkAGQQbJBT8GPwbJBcgFQQY/BkAGQgbKBUEGQQbKBckFQgZBBkAGQwbLBUIGQgbLBcoFQwZCBkAGRAbMBUMGQwbMBcsFRAZDBkAGRQbNBUQGRAbNBcwFRQZEBkAGRgbOBUUGRQbOBc0FRgZFBkAGRwbPBUYGRgbPBc4FRwZGBkAGcAMfBKAFSAbQBUcGRwbQBc8FSQZHBkAGSAZHBkkGSgbRBUgGSAbRBdAFSgZIBkkGSwbSBUoGSgbSBdEFSwZKBkkGTAbTBUsGSwbTBdIFTAZLBkkGTQbUBUwGTAbUBdMFTQZMBkkGTgbVBU0GTQbVBdQFTgZNBkkGTwbWBU4GTgbWBdUFTwZOBkkGUAbXBU8GTwbXBdYFUAZPBkkGUQbYBVAGUAbYBdcFUgZQBkkGUQZQBlIGUwbZBVEGUQbZBdgFUwZRBlIGHwRUBlUGVgbaBVMGUwbaBdkFVgZTBlIGVwbbBVYGVgbbBdoFVwZWBlIGWAbcBVcGVwbcBdsFWAZXBlIGWQbdBVgGWAbdBdwFWQZYBlIGWgbeBVkGWQbeBd0FWgZZBlIGWwbfBVoGWgbfBd4FWwZaBlIGXAbgBVsGWwbgBd8FXQZbBlIGXAZbBl0GHwTiBVQGXgbhBVwGXAbhBeAFXgZcBl0GXwbjBV4GXgbjBeEFXwZeBl0GYAbkBV8GXwbkBeMFYAZfBl0GYQblBWAGYAblBeQFYgZgBl0GYQZgBmIGYwbmBWEGYQbmBeUFYwZhBmIGZAbnBWMGYwbnBeYFZAZjBmIGZQboBWQGZAboBecFZQZkBmIGZgbpBWUGZQbpBegFZgZlBmIGZwbqBWYGZgbqBekFZwZmBmIGaAbrBWcGZwbrBeoFaAZnBmIGaQbtBWgGaAbtBesFaQZoBmIGagbuBWkGaQbuBe0FawZpBmIGagZpBmsGbAbvBWoGagbvBe4FbAZqBmsGbQbwBWwGbAbwBe8FbQZsBmsGbgbxBW0GbQbxBfAFbgZtBmsGbwbyBW4GbgbyBfEFbwZuBmsGcAbzBW8GbwbzBfIFcAZvBmsGcQb0BXAGcAb0BfMFcQZwBmsGcgb1BXEGcQb1BfQFcgZxBmsGcwb2BXIGcgb2BfUFdAZyBmsGcwZyBnQGTAQABnUGdgb3BXMGcwb3BfYFdgZzBnQGdwb4BXYGdgb4BfcFdwZ2BnQGeAb5BXcGdwb5BfgFeAZ3BnQGeQb6BXgGeAb6BfkFeQZ4BnQGegb7BXkGeQb7BfoFegZ5BnQGewb8BXoGegb8BfsFewZ6BnQGfAb+BXsGewb+BfwFfAZ7BnQGfQb/BXwGfAb/Bf4FfgZ8BnQGfQZ8Bn4GfwYBBn0GfQYBBv8FfwZ9Bn4GgAYCBn8GfwYCBgEGgAZ/Bn4GgQYDBoAGgAYDBgIGgQaABn4GggYEBoEGgQYEBgMGggaBBn4GgwYFBoIGggYFBgQGgwaCBn4GhAYGBoMGgwYGBgUGhAaDBn4GhQYHBoQGhAYHBgYGhQaEBn4GhgYIBoUGhQYIBgcGhwaFBn4GhgaFBocGiAYKBoYGhgYKBggGiAaGBocGiQYLBogGiAYLBgoGiQaIBocGigYMBokGiQYMBgsGigaJBocGiwYNBooGigYNBgwGiwaKBocGjAYOBosGiwYOBg0GjAaLBocGjQYPBowGjAYPBg4GjQaMBocGEQYABnYFjgYQBo0GjQYQBg8GjgaNBocGjwYSBo4GjgYSBhAGkAaOBocGjwaOBpAGjwYTBhIGkAYUBo8GjwYUBhMGkAYVBhQGFwYVBpAGFQYXBqUFjQTjBBYGGQaOBHcFGQZ3BZEGpgWSBuMEIAYbBpMGIAaTBh4GXgKUBtIDegV5BeUElQaWBh8GXgKnBZQGqAWXBqcFmAa1A/0CiwWZBqgFNgWKA4sFmgZiA6kFmwaqBdsD2wNiA5wG2wOcBpsGkgWdBkQFngaSBUQFrQW8A5QFnwagBpUFlAOuBZoFCwNRBcEDoQaiBiUGoQYlBiQGUgUmBqMGbQOkBqUGKAa8AsEDswWmBqcGpwa2BbMFngWoBlYFqQaoBp4FtwWpBp4FKga4BSkGngOpBrcFKgaqBi4GoAWrBp8DHwSsBqAFawatBnQG/QUABkwEpAUWBhEGkQZ3BRcGHwauBpUGpwWXBpQGmQaXBqgFmAbVA7UDiwWKA5kGjgWNBScDkAWvBooDqQXYA9cDsAaxBrkDvAOyBpUFIgazBpEDrQW7A7QGrAW0BrsDtQYzA5YEtgbBA1EFpAa3BqMGtwa4BqMGuAZSBaMGuQa6BrcGpAa5BrcGbQO5BqQGtwa6BrgGbAO6Bm0DuwamBrMFuwa8BqYGVgW6BmwDVgW9BroGvga9BlYFpwamBrYFvwbABsEGwga2BcMGqAa+BlYFqAbEBr4GxQYpBrUFqQbEBqgGqQbGBsQGnQPGBqkGngOdA6kGxwZABjcGyAZSBkkGdQbJBkwEhwbKBpAGEQbLBgAGFgbMBhEG4wTNBhYGzgYbBs8GzgaTBhsGlAbQBtIDDwUmA68DlwbRBpQGlwbSBtEGDwX9AvwCmQbSBpcGmAYnA9UDmQbTBtIGigPTBpkGigPUBtMG1QaSBZ4G1QaeBkQF1gbVBkQF1wa8A7QG1wayBrwDvgOzBiIGkQO0BqwFrQW0BrwD2Aa+A2UDTwXYBmUDugZSBbgGbQO6BrkGwQbZBtoG2wa2BcIG2wa1BbYF3AbdBt4G3wbgBt0G4QYqBikGnQPiBsYGNwYuBqoGqgbjBjcGnwPkBp8FqwbkBp8DQAblBkkGHwRVBqwG4gXmBlQG3QTmBuIFYgbnBmsGTATJBuwFdAatBn4GrQaHBn4GhwatBsoGAAbLBugGkAbKBukG6QYXBpAG6gbrBuwG4wSSBs0G7QbOBs8GzwYbBu4GzwbuBu0GHgaTBs4G7wYfBh4GlAbwBtAGrgYfBu8G0QbxBpQGmAYPBfIGmAb9Ag8F8wYnA5gG8waOBScDjgX0BowF9QaMBfQG9Qb2BowFrwbUBooDnAZiA5oGkgX3BtkDRAWqBfgG+QaSBfoG+Qb3BpIF+AbWBkQF+wYjBpoFCQOaBa4FUQUzA7UG/AYoBsEDtgb8BsED/Ab9BigG2ga/BsEG3wb+Bv8GAAeqBioGAQfiBp0D4wYCBzcGAgfHBjcGxwblBkAGyAZJBuUG7AUDB90EXQbnBmIGBAdrBucGrQZrBgQHAAYFBwYH6AYFBwAGBwfKBq0GGgYIBwkHCgcIBxoGGgYLBxsGCwfuBhsGDAfuBgsHDQcOB+0G7QYOB84G7QbuBgwH7QYMBw0H8QbwBpQGrgYPB5UG0gYQB9EG1AavBhEHEgfXA0cD1Qb6BpIFsgafBpUFswa+A9gGmgUTB/sGFAeWBJkFLwMVBzADFgfZBhcHFgfaBtkGvQYYB7oGGQcaBxsHxgYcB8QGAAfjBqoGHQceBx8HIAfHBgIHIQfHBiAHIQflBscG5QYhByIHXQZSBsgG3QQDB+YG5wYjBwQHBAckB60GJQcmBycHywYoB+gGFgbNBswGKQcMBwsHKgcOBw0HDQcMBykHDQcpByoH8AYrB9AG8gYsB5gG0wYQB9IGLQeOBfMGLgeOBS0H9AaOBS4HrwYvBxEHMAcSB0cDuQOxBpAFsAYxB7EGMgcxB7AGkQMzB7QGswbYBjQHEweaBQkDUAU1B2YDvgY2B70GNwc4BxoHGwcaBzgHGwc4BzkHOQcZBxsHHAc6B8QGHwf/Bv4GoAU7B6sGIgfIBuUGIgddBsgGIgfnBl0GIwfnBiIHAAY8B3UGPQcEByMHPgc/B0AHJgfsBkEHCQcIB0IHkgZDB80GpgVEB5IG0gNFB6YFRgcpBwsH0gPQBkUHRwcOByoHKgcpB0YHKgdGB0cHEAdIB9EG8waYBkkHkAVKB68G+AaqBUsH1wa0BjMHswZMB5EDTAczB5EDIwZNB08FvQY2B04HGgdPB1AHxAZRB74GNwcaB1IHNwdTBzgHOQc4B1MHOQdTB1QHVAcZBzkHnwUBB50DqwZVB+QGqwY7B1UHVgcdB1cHWAdZB1oHWwdcB1kHyQZdB+wFPAdeB3UGPgclBz8HXwdGBwsHYAcOB0cHRwdGB18HRwdfB2AHDgceBs4G7wYeBmEHYgfvBmEHYweuBu8G8AbxBmQHrgZlBw8H0QZmB/EG0QZnB2YHaAdpB2UHEQfTBtQGrwZKBy8HEgeaBqkFmwacBpoG9wZqB9kDawf6BtUGbAdMB7MGTwVtB9gGZgM1By8DbgdvB3AHNwdxB1MHVAdTB3EHVAdxB3IHcgcZB1QHHQcfB3MHdAdYB1oHVAZ1B1UGdgdZB1gH5gZ3B1QGWQd2B1sHXgd4B3UGJgclBz4HzAZ5B3oHRQd7B6YFfAdfBwsHfQcOB2AHYAdfB3wHYAd8B30H7wZiB34H7wZ+B38HaAeuBmMH7wZoB2MHfwdoB+8GaAdlB64GSAeAB9EG0waBB4IHawfVBtYGawfWBoMHhAeyBtcGNAdsB7MGTQdtB08FhQcUB5kFhgeHB5kCiAduB3AHiAeJB24HbgeJB28HxAaKB1EHNweLB3EHcgdxB4sHcgeLB4wHjAcZB3IH3QaNB98GxgaOBxwHVwdaB1YHVAZ3B3UHdQaPB8kGAAZeBzwHBgeQBwAGPgdAB5EHkgeTB5QHzAZ6BxEGlQeTB5IHzQaWB3kHQweWB80GCQcLBxoGlwd8BwsHmAcOB30HfQd8B5cHfQeXB5gHmQeYBiwHmAaZB0kHggeaB9MGEgepBdcDqgWbBpsH1gb4BksH+gacB/kG2AadBzQHngeZBZgFmQKHB94Dnwf8BrYGoAeIB3AHoQeIB6AHoQeiB4gHiAeiB4kHbweJB6IHbweiB6MHvgakBzYHUAdPB78GUgelBzcHNwelB4sHjAeLB6UHjAelB6YHpgcZB4wHpwcZB6YH4gaoB6kH4gYBB6gHqgcdB6sHqgdXBx0HrAasB6AFVQatB6wGdAd2B1gHdAdbB3YH7AWuBwMHBQeQBwYHJgc+B68HlQdCB5MHzAbNBnkHsAcJB0IHsQcLBwkHsgeXBwsHswcOB5gHmAeXB7IHmAeyB7MHDgdhBx4G0wa0BxAH0wa1B4EHmwaaBhIHqgWbB0sHnwayBrYHlgQUB4UH3wMTBwkDtQaWBLcHLwM1BxUHGAdSBboGuAehB6AHuAe5B6EHoQe5B6IHoweiB7kHTge6B70GOgeKB8QGUge7B6UHpgelB7sHpge7B7wHvAenB6YHxgbiBo4HcwcfB70HvQcdB3MHvQerBx0H5AZVB74HvwdaB1cHwAdbB3QHQAdcB1sHKAcFB+gGQwd5B5YHkgZEB0MHewfBB6YFwgeyBwsHwwcOB7MHsweyB8IHswfCB8MH8AbEBysHgAfFB9EG0wYRB7UH9Qb0Bi4HsQbGB5AFSweDB9YGawecB/oGhAe2B7IGxwdsBzQHyAdMB2wHyQczB0wHUgXKB1AF/AagB3AHywe4B6AHywfMB7gHuAfMB7kHowe5B8wHUgfNB7sHvAe7B80HvAfNB84HzgenB7wHzwcfB/4GAQfQB6gHnwXRBwEH0gdXB6oHOwfTB1UHvwd0B1oH1Ad0B78HAwfVB+YG1gfXB0AHkQdAB9cHAAZ4B14HywbYBygHEQZ6B8sGlQfZB0IH2gfCBwsH2wfCB9oH0AbcB0UH3QfeB8MHwwfeBw4HwwfCB9sHwwfbB90HDgdiB2EH8AZkB8QHfgdiB38HxQdnB9EG3weZBywH0waaB7QH4AdLB5sHgwdLB+EH4gf3BvkGnQfHBzQHyAfjB0wHhQe3B5YE3wPeA4cH5AfLB6AH5AflB8sHywflB8wHowfMB+UHvQbmBxgHvgbnB6QHUgfoB80HzgfNB+gHzgfoB+kH6QenB84H4gbqB44HnwXkBtEHrAc7B6AFdQfrB1UGQAdbB8AHXQfsB+wFBQftB5AHPgeRB68HCwexB9oH7gfbB9oH7wfeB90H3QfbB+4H3QfuB+8H8QZmB/AH8QfyBxEHMQfGB7EG9wbzB2oH4QdLB+AHMwfJB9cG4wfJB0wH2Ab0B50HIwb7BvUH9gfkB6AH9gf3B+QH5Af3B+UHowflB/cH+AdvB6MHUAdSBxoHUgf5B+gH6QfoB/kH6Qf5B/oH+genB+kHHAf7BzoH0wf8B1UH6wf9B1UGrweRB/4H/wdCB9kHAAiwB0IHQwcBCHkHRAcCCEMHAwjuB9oHBAjeB+8H7wfuBwMI7wcDCAQItAcFCBAHEQfyB7UHEgcwBwYIkAUHCEoH+QacBwgIyQeEB9cGbAcJCMgHbQf0B9gGCgiFB5kFCwhRBbUGGAcMCFIFDQj2B6AHDQgOCPYH9gcOCPcHowf3Bw4IvQYPCOYHEAi/BtoGUgcRCPkH+gf5BxEI+gcRCBIIEginB/oHHAcTCPsHHAcUCBMIjgcUCBwHzwcVCB8HFghXB9IHVQb9B60HwAd0B9QH1gdABxcI7AcYCOwF/geRB9cHBQcZCO0HGggmB68HGwiUB5MH/wcACEIHCQewBwAIHAixBwkHwQcdCKYF2gexBxwIHggDCNoHHwjeBwQIBAgDCB4IBAgeCB8IKwcgCNAGIQhiByIIIQh/B2IHIwhpB2gHSQeZB/MGJAgtB/MGJAguBy0HJQj2BvUGLwcmCBEHJwgoCJsGmwYSBycIKAibB5sG4QfgBykI4gfzB/cG9AcqCJ0HKwhNByMGUAXKBzUH5gcPCBgHLAgNCKAHLAgtCA0IDQgtCA4IowcOCC0IUAe/Bi4ITgc2B6QHUgcvCBEIEggRCC8IEggvCDAIMAinBxIIMQinBzIIzwf+Bt8GqQfqB+IGFQi9Bx8H5gYzCHcHNAjAB9QHwAcXCEAHeAePB3UGAAaQB3gHKAcZCAUHNQiVB5IHAQg2CHkHpgUCCEQHNwgeCNoHOAjeBx8IHwgeCDcIHwg3CDgI0AYgCNwHgQc5CIIHJwgSBygIOgjGBzIH+QYICDsI4gf5BjsIPAiDB+EHawc9CJwHnQc+CMcHKgg+CJ0HngeYBT8IKwhtB00HEwdACPsGNQdBCBUHCwi2BlEFDwhCCBgHQwgsCKAHQwhECCwILAhECC0IowctCEQIvQa6Bw8IUQfnB74GUgdFCC8IMAgvCEUIMAhFCEYIRginBzAIRwgyCKcHVwcWCEgISAi/B1cHSQjUB78HdwczCHUH5gbVBzMIAwdKCNUHAweuB0oI7AUYCK4HNQiSB5QHQwdLCAEIQwcdCEwIHAgJBwAIAggdCEMHpgUdCAIITQg3CNoHTgjeBzgIOAg3CE0IOAhNCE4I8gZPCCwHEAdQCEgHtAdRCAUItAeaB1EIJQj1Bi4HSgcmCC8HUggSBwYIKAgSB1IIxgcHCJAFxgcxBzIHyQdTCIQHCQhUCMgH4wfIB1QIIwZVCCsIhgdWCIcHygdBCDUHVwj8Bp8HGAdCCAwIWAhDCKAHWQhDCFgIWQhaCEMIQwhaCEQIowdECFoIowdaCPgH5wdbCKQHUAdcCFIHXAhdCFIHUgddCEUIRghFCF0IRghdCF4IXginB0YIXwinB14IOwf8B9MHYAhhCGIIYAivB2EIYwgaCK8HlQc1CNkHZAhNCNoH3AdlCEUHZgjeB04ITghNCGQITghkCGYI3gdiBw4HZwgjCGgHBQhQCBAHtQdoCIEHaQglCC4HOghqCMYH4QcpCGsIPQhsCJwH+wZACPUHbQhZCFgIbQhuCFkIWQhuCFoI+AdaCG4IXAhvCF0IXghdCG8IXghvCHAIcAhfCF4IFQirB70H1gdxCNcHcghzCGIIYghzCGAIYghhCHIIcwivB2AIYwivB3MIdAiUBxsIeQd1CHoH2gccCHYIdwhkCNoHeAjeB2YIZghkCHcIZgh3CHgIZwhoB38HLAdPCHkIUAiAB0gHaQguByQI4AebBykIawg8COEHPAhrB4MHbAgICJwHyQfjB1QIPghsB8cHbAd6CAkIbQd7CPQHVQhtBysI9Qd8CCMGfAhVCCMGCgiZBZ4HtweFBwoIVgh9CIcHfgi2BgsIfwhtCFgIfwiACG0IbQiACG4I+AduCIAIugeBCA8Iigc6B1EHOgeCCIMIXAiECG8IcAhvCIQIcAiECIUI+weCCDoHhQhfCHAI0AeGCKgHhwiqB6sHNAjUB0kINAgXCMAHGAjsB64HiAjXB4kIiAj+B9cHigiLCHIIcgiLCHMIcghhCIoIiwhjCHMINQiUB3QINgiMCHkHjQh3CNoHjgh3CI0IjwiQCHgIeAiQCN4HeAh3CI4IeAiOCI8I3geQCGIHkAgiCGIHKwfEByAIfwchCGcIkQhpByMIeQjfBywH8waZB5IIggc5CJoHEQcmCPEHmwcoCJMItgeEB1MI9AeUCCoIlAg+CCoIfgifB7YGUgWVCMoHoAf8BlcIDAhCCFIFlgh/CFgIlgiXCH8IfwiXCIAI+AeACJcIOgeDCFEHXAiYCIQIhQiECJgIhQiYCJkImQhfCIUIEwiaCPsH0QebCAEH5AacCJ0IvgecCOQGrAeeCDsHdQczCJ8IoAihCIoIigihCIsIighhCKIIigiiCKAIoQhjCIsIRQdlCHsHowiOCI0IpAiQCI8IjwiOCKMIjwijCKQIIAilCNwHZwghCKYIZgenCPAHSgeoCCYIqQibB5MIqgirCMYHKQibB6kIrAgICGwIPAg9CGsHeghUCAkIewitCPQHQgiVCFIFrgiWCFgIrgivCJYIlgivCJcI+AeXCK8IXAiwCJgImQiYCLAImQiwCLEIsQhfCJkI6gcUCI4HsggyCLMIOweeCPwHtAgXCDQI1ge1CHEIjwe2CMkGeAe3CI8HkAe4CHgH7Qe4CJAHiAivB/4HiAhhCK8HuQi6CKAIoAi6CKEIoAiiCLkIughjCKEIywa7CNgHjAh1CHkHHAgACP8Hdgi8CNoHvQijCI0IvgiQCKQIpAijCL0IpAi9CL4IpgghCL8IZwfACGYHZwjBCCMIgAfCCMUHkgiZB8MIwwjzBpIIwwgkCPMGmgfECFEI8gdoCLUH8QfFCPIHxggGCDAHxgdqCKoIawgpCMcIOwgICOIHrAjICAgIyQhTCMkHygiuCFgIygjLCK4IrgjLCK8I+AevCMsILghcCFAHXAjMCLAIsQiwCMwIsQjMCM0IzQhfCLEIswhHCM4IswgyCEcIzwhJCL8HtAg0CNAIeAfRCNIIuAjRCHgH0wjUCLkIuQjUCLoIuQiiCNMI1AhjCLoIGQjVCO0HKAe7CNYI2Ae7CCgHywZ6B7sI1wi9CI0I2AiQCL4Ivgi9CNcIvgjXCNgIvwghCCIIxgfZCAcIUgiTCCgIqwjZCMYHxwg8CGsI4gcICMgI4gfaCPMHVAjJCMkHlAjbCD4IPgh6CGwH3Ah8CPUH9QdACNwItwcLCLUG3QjKCFgI3gjKCN0IDwjfCOAI3gjhCMoIygjhCMsI+AfLCOEIpAdbCE4HgwjnB1EH4gjjCFwIXAjjCMwIzQjMCOMIzQjjCOQI5AhfCM0IqQflCOoHqAeGCKkH5girBxUI/AfnCFUH6AisB6wGdQfpCOsHnwjqCHUHzwg0CEkI7AddB64H6wjWBxcI6wi1CNYHtQjXB3EI0gi3CHgH7AjtCNMI0wjtCNQI0wiiCOwI7QhjCNQIdggcCO4IvAiNCNoH7wjXCI0I8AiQCNgI2AjXCO8I2AjvCPAIZAfxCMQH8QbxCGQHUQjyCAUI8QcmCMUIUggGCPMISgf0CKgIKQipCPUI9gjHCCkItgdTCMkI9AetCJQIfQj3CIcH3wOHB/cI+Ah+CAsIoAdXCFgI+QjeCN0I+Qj6CN4I3gj6COEI+AfhCPoIgQjfCA8Iggj7B4MI4gj7COMI5AjjCPsI5Aj7CPwI/AhfCOQI/QinB18I/QhHCKcHAQebCNAHVQecCL4H/gjSB6oHSAgWCNIHdQf/COkI6gj/CHUH0Ag0CM8IXQcACa4HtghdB8kGAQkCCewI7AgCCe0I7AiiCAEJAgljCO0IAwk1CHQIAwnZBzUIBAn/B9kHBQnvCI0IBgmQCPAI8AjvCAUJ8AgFCQYJBQjyCFAI9QipCPYIagg6CKoI9Qj2CCkIPAjHCAcJCAk8CAcJCQlsCD0IPAgICT0I2wh6CD4IVAh6CAoJbQcLCXsIDAm3BwoIDAkNCbcHDglBCMoHDwn5CN0IDwkQCfkI+QgQCfoI+Af6CBAJTgdbCBEJ4ggSCfsI/Aj7CBIJ/AgSCRMJEwlfCPwI/QhfCBMJ5AadCNEHFAlICNIH1QdKCDMIrgcVCUoItAjrCBcItwi2CI8HFgmICIkIFwkYCQEJAQkYCQIJAQmiCBcJGAljCAIJKAfWCBkIdQi7CHoH7ggcCP8HTAhLCEMHGQkFCY0IGgmQCAYJBgkFCRkJBgkZCRoJIgimCL8I8QYbCfEI8AcbCfEGHAnBCGcIUAgdCYAHxAjyCFEIgQdoCDkI8gfFCGgIBwjZCEoHqgg6CKsIHgmfBrYHrQgfCZQItwf4CAsIlQgOCcoH4AhCCA8IIAkPCd0IIAkhCQ8JDwkhCRAJ+AcQCSEJvwYQCCIJIgkuCL8GWwjnByMJ4ggkCRIJEwkSCSQJEwkkCSUJJQn9CBMJhgjlCKkHVQfnCJwI6AgmCawHJwkoCRcJFwkoCRgJFwmiCCcJKAljCBgJAwl0CBsIKQkZCY0IKgmQCBoJGgkZCSkJGgkpCSoJIgiQCCsJZwimCBwJwQgsCSMILAmRCCMIgActCcIImgcuCcQIaQgvCSUIJgioCMUIMAn2BiUIOggxCasIBwnHCDIJCwmtCHsIMwkKCJ4HEwc0CUAINQkgCd0INQk2CSAJIAk2CSEJ+AchCTYJNwkuCCIJ+weaCIMI4gg4CSQJJQkkCTgJJQk4CTkJOQn9CCUJOgkUCOoH0AebCDsJ7QfRCLgI1Qg8Ce0Hogg9CScJJwk9CSgJPQljCCgJ1gg+CRkIPwnZBwMJHQhACUwIwQdACR0IQQkpCY0IQgkpCUEJQwlECSoJKglECZAIKgkpCUIJKglCCUMJ3AelCGUI8QhFCcQHLAnBCEYJgAcdCS0JRwmZB98HOQguCZoHMAklCEgJqQiTCEkJSQn2CKkI2ghKCfMHSwnHCPYIxwhLCTIJ4gfICEwJCAkJCT0ITQkeCbYHTgkzCZ4HTwk1Cd0ITwlQCTUJNQlQCTYJ+Ac2CVAJEQm6B04H4ghRCTgJOQk4CVEJOQlRCVIJUgn9CDkJ/QjOCEcIUwmHCKsHVAm/B0gIiQjXB7UIVQlhCIgIVQmiCGEIVgmiCFUJVglXCaIIoghXCT0JVwljCD0JdQhYCbsITAhZCUsIWgm8CHYIWwlCCUEJXAlECUMJQwlCCVsJQwlbCVwJxAddCSAIXgnfB3kIaQgkCMMITAnaCOIHHwlfCZQIYAnbCJQIYQkTB98DYgl9CFYIYwlPCd0IZAlPCWMJZAllCU8JTwllCVAJ+AdQCWUJgwhmCecH4ghnCVEJUglRCWcJUglnCWgJaAn9CFIJhgg7CWkJagnmCBUI0Ac7CYYIUwmrB+YInghrCfwH7Qc8CdEIVgljCFcJbAnZBz8JjQi8CFoJbQlbCUEJbglECVwJXAlbCW0JXAltCW4JpQhvCWUIcAkrCZAIxAdFCV0JIghxCaYIZgfACKcIHAlGCcEIcgksCUYJRgkcCXIJxQfACGcHcwlHCd8HSgd0CfQIVAi2B8kIdQm2B1QIrQh2CR8JDQn4CLcHdwndCFgIeAlkCWMJeAl5CWQJZAl5CWUJ+AdlCXkJegkuCDcJeglcCC4I4gh7CWcJaAlnCXsJaAl7CXwJfAn9CGgJfQmyCLMIfgmHCFMJfwmHCH4JrQfoCKwG/QfoCK0HtggACV0HAwkbCIAJdQiMCFgJgQl2CO4IWgl2CIEJQQmNCIIJgwltCUEJhAlECW4JbgltCYMJbgmDCYQJcAmQCEQJpwgbCfAHXgmFCd8HaAjFCDkISQmTCIYJBwkJCQgJCgmHCVQIXwlgCZQIbQeICQsJYQnfA/cIfQhiCfcIDgmJCUEIdwlYCFcIigl4CWMJigmLCXgJeAmLCXkJ+Ad5CYsJjAn4B40JWwgjCREJXAh6CeIIjgmPCeII4giPCXsJfAl7CY8JfAmPCZAJkAn9CHwJFAg6CRMInQiRCdEHnAiSCZ0IrAeTCZ4IlAlICBQJJgmTCawHzwi/B1QJ0AjPCFQJlQm0CNAIFQmWCUoIrgeXCRUJAAmXCa4HtwiYCbYIbAk/CQMJSwiZCQEIewdACcEHmglvCXsHZQiaCXsHZQhvCZoJmwmDCUEJnAlECYQJhAmDCZsJhAmbCZwJXQmlCCAIKwlxCSIIpwjACBsJnQksCXIJwgjACMUHwggtCcAIqAieCcUIqwifCdkIqwigCZ8JoQlLCfYIMQmgCasIBwkyCaIJowlsCAkJBwmjCQkJCwl2Ca0IpAltB1UIQAg0CdwIpQmfB34IQgimCZUIpwmKCWMJpwmoCYoJigmoCYsJ+AeLCagJjgmpCY8JkAmPCakJkAmpCaoJqgn9CJAJSgifCDMIlgmrCUoIVQmICBYJrAlWCVUJrQlsCQMJBAnZB2wJewdvCUAJrgmbCUEJrwlECZwJnAmbCa4JnAmuCa8J8QgbCUUJwAiwCRsJsQlyCRwJnQlyCbEJsgleCXkIwAizCbQJLQmzCcAILQkdCbMJ8ggdCVAI8gi1CR0JxAi1CfIILgm2CcQIhgmTCFIIoQn2CEkJtwnICKwIuAmsCGwIogmjCQcJhwl1CVQIdgm5CR8JiAm6CQsJuwkKCDMJuwkMCQoIpgkOCZUIvAmnCWMJvAm9CacJpwm9CagJ+AeoCb0J+Ae9CY0JugcRCYEImgi+CYMIjgm/CakJqgmpCb8Jqgm/CcAJwAn9CKoJOgnBCRMI6gfBCToJswjOCP0I/giqB4cI/AdrCecI/ggUCdIHngiTCWsJiQi1CMIJ0gjDCbcIxAnDCdII1QgZCMUJuwjGCdYIgQnuCP8HWQmZCUsIWgmCCY0IxwmuCUEJyAlECa8JrwmuCccJrwnHCcgJHAmmCHEJyQksCZ0JygmRCCwJtQnLCR0JwwhHCWkIzAnNCWkIOQjOCS4JzQkvCWkISgfZCHQJtwlMCcgIuAm3CawIowm4CWwItgd1CYcJTQm2B4cJNAl8CNwIYQk0CRMHzwn4CA0JQQjQCdEJQQiJCdAJ0glXCJ8H0wm8CWMJ0wnUCbwJvAnUCb0JjQm9CdQJEQnVCYEI1gk3CdcJ1gl6CTcJ5wdmCdgJgwi+CWYJjgniCNkJjgnaCb8JwAm/CdoJwAnaCdsJ2wn9CMAJswj9CNwJ5QjBCeoH3Ql9CbMI3glTCeYIlAlUCUgI3wm1COsIrAljCFYJPgnFCRkIrAngCWMI1gjGCT4JrQkDCeEJWAniCbsI4wnHCUEJ5AlECcgJyAnHCeMJyAnjCeQJpQhdCW8JKwlwCeUJcQkrCeYJ5wnoCRwJsQkcCegJ6QnKCckJyQnKCSwJyQmdCbEJyQmxCekJywnqCR0JzAlpCEcJxQjOCTkISAnrCTAJogkyCewJhwntCU0JuQlfCR8J7gkzCU4JQgjgCKYJYwndCHcJ7wnTCWMJ7wnwCdMJ0wnwCdQJjQnUCfAJ2AkjCecHjgnxCdoJ2wnaCfEJ2wnxCfIJ8gn9CNsJEwi+CZoI8wlpCTsJfglTCd4J6wfpCP0H9AnQCFQJSgirCZ8I9QmVCdAIwgm1CN8JFgmJCMIJ1QjFCTwJAwmACfYJuwjiCcYJAQiZCVkJ9wnjCUEJ+AnjCfcJ+QlwCeQJ5AlwCUQJ5AnjCfgJ5An4CfkJGwn6CUUJsAn6CRsJ5wkcCXEJwAj7CbAJ/AnKCekJ6QmxCf0J6Qn9CfwJ/glzCd8HxAjLCbUJMglLCf8JAAoyCf8JAArsCTIJCwm6CXYJugkBCnYJDQm7CTMJfAgCClUIDQkMCbsJAwrvCWMJAwoECu8J7wkECvAJjQnwCQQKEQkFCtUJ2QniCHoJjgkGCvEJ8gnxCQYK8gkGCgcKBwr9CPIJCArdCbMIhwh/Cf4IfwkUCf4IFAlUCZQJFAn0CVQJ9QnQCPQJtAiVCfUJ3wnrCLQI3wm0CPUJVQkWCcIJWQk2CAEITAgJClkJCgoLCkwIQAkKCkwIDAr4CfcJDQpwCfkJ+Qn4CQwK+QkMCg0KDgrKCfwJ/An9CQ4K/gnfB4UJRwnDCJkHzgm2CS4JDwolCC8JDwpICSUISwmhCUkJ/wlLCQAKEAqiCewJtwm4CREKEAoSCqIJogkSCqMJEwoKCXoIFArbCGAJbQcVCogJAgqkCVUIFgoCCnwIdwlXCNIJ4AgXCqYJGAoDCmMJGAoZCgMKAwoZCgQKjQkEChkKIwnYCREJjgkaCgYKBwoGChoKBwoaChsKGwr9CAcKHAoICrMIkwkdCmsJtwjDCZgJHgqBCf8HTAgLCgkKWglBCYIJbwkKCkAJHwoMCvcJIApwCQ0KDQoMCh8KDQofCiAK5QnmCSsJ5gnnCXEJIQr9CbEJIgrKCQ4KDgr9CSEKDgohCiIKIwpSCPMIIwqGCVIIJApLCUkJMQklCqAJ2ghMCUoJJgoVCm0HpAkmCm0HfAg0CScKzwkoCvgIKQoYCmMJKQoqChgKGAoqChkKjQkZCioKjgkrChoKGwoaCisKGworCiwKLAr9CBsKaQnzCS0KLgp+Cd4J0QcvCpsIkQkvCtEHnQiSCZEJMAr0CTEKMAr1CfQJ9QkyCt8J3wkyCsIJVQnCCTMK0Qg0CtIINQpVCTMKNQqsCVUJNgoDCfYJNgrhCQMJNgg3CowIWQk4CjYIOQo6Cm8JOwofCvcJPApwCSAKIAofCjsKIAo7CjwKPQohCrEJPgrKCSIKIgohCj0KIgo9Cj4KtAn7CcAItgnLCcQIqAg/Cp4J9Ag/CqgIQArrCUgJQQq4CaMJeghCChMKAQpfCXYJuQl2CV8JFAp6CNsIFQq6CYgJJwoWCnwIQwopCmMJ3whECuAIQwpFCikKKQpFCioKjQkqCkUKvglGCmYJRwpICo4JjglICisKLAorCkgKLApICkkKSQr9CCwKEwjBCUoKHAqzCNwJMQoUCUsKPAk0CtEIbAmtCeEJTAo7CvcJTQpwCTwKPAo7CkwKPApMCk0KcAnmCeUJTgrnCeYJ5wmxCegJTwo9CrEJUArKCT4KPgo9Ck8KPgpPClAKswkdCbQJdAk/CvQIUQrzCAYIJApJCVIKUgpLCSQKUwrsCQAKEQpMCbcJuAlUChEKEgpBCqMJVQpCCnoIzwkNCTMJVgr4CCgKVgp+CPgIVwpjCXcJWApDCmMJWApZCkMKQwpZCkUKjQlFClkK2AkFChEJRwpaCkgKSQpICloKSQpaClsKWwr9CEkKXArcCf0IawldCucIJgnoCJMJMQr0CRQJNgr2CV4KOAo3CjYIXwr3CUEJYApMCvcJYQpwCU0KTQpMCmAKTQpgCmEKbwliCjkKXQliCm8JYwpiCl0JTgrmCWQKsAn7CfoJZQpPCrEJZgpPCmUKZwrKCVAKUApPCmYKUApmCmcKngnOCcUInwl0CdkIAApLCVIKoAklCp8JMQloCiUKEwqHCQoJaQpqCgEKFApgCV8JJwo0CWsKbArRCdAJVgqlCX4I4AhEChcKbQpYCmMJbQpuClgKWApuClkKjQlZCm4KjQluCowJZglvCtgJRwpwCloKWwpaCnAKWwpwCnEKcQr9CFsKXAr9CHEKHArdCQgKhghpCeUIOwlyCvMJ/QdzCugIFQmXCZYJdArCCTIKdQrgCawJCQo4ClkJWglfCkEJbwk6CgoKdgpgCvcJOQpiCjoKdwpwCWEKYQpgCnYKYQp2CncKXQl4CmMKRQl4Cl0J+gl4CkUJZArnCU4KeQpmCmUKegrKCWcKZwpmCnkKZwp5CnoKHQl7CrQJ6gl7Ch0Jywl8CuoJUgpJCYYJEArsCX0Kugl+CgEKfwqACu0JpgmBCg4JggptCmMJggqDCm0KbQqDCm4KjAluCoMKNwkiCdcJZglGCoQKEwiFCr4JRwqGCnAKcQpwCoYKcQqGCocKhwpcCnEKiAouCt4JmwiJCjsJLwqJCpsI5whdCpwIigowCjEKigqLCjAKiwr1CTAKiwoyCvUJlgmMCqsJtgiYCQAJ0giNCsQJPAmOCjQKNQqPCqwJPgmQCsUJNwqRCowIWgmBCZIKCgqTCgsKlAp2CvcJlQpwCXcKdwp2CpQKdwqUCpUKsQnnCWUKlgp5CmUKlwqYCnoKegqYCsoJegp5CpYKegqWCpcK6gl8CnsKzgmZCrYJmgoPCi8JdAmbCj8KnwmcCnQJJQqdCp8JQQqeCrgJFApVCnoIAQpqCl8JYgmfCvcIoAqfCmIJ0gmfB6UJgQqhCg4JogqCCmMJogqjCoIKggqjCoMKjAmDCqMKbwqkCtgJvgmlCkYKRwqmCoYKhwqGCqYKhwqmCqcKSgqFChMIpwpcCocKaQmoCuUInAhdCpIJkwmpCh0KkwnoCKkKcwqqCugIqwqsCsIJjwp1CqwJrQo+CcYJxgniCa0KgQkeCpIKrgqUCvcJrwqUCq4KsAqxCpUKlQqxCnAJlQqUCq8KlQqvCrAK5glwCbEKsQqyCuYJZArmCbMKtAqWCmUKtQqYCpcKlwqWCrQKlwq0CrUKzgm2CpkKLwnNCZoKPwqbCp4JtwqbCnQJ7AlTCrgKVAq4CZ4KuQpBChIKugq5ChIKQgqHCRMKhwl/Cu0JFQp+CroJuwqiCmMJuwq8CqIKogq8CqMKjAmjCrwKBQrYCdUJRwqOCdkJhQqlCr4JRwq9CqYKpwqmCr0Kpwq9Cr4KvgpcCqcK5QioCsEJvwreCeYIwAp/CX4JHQpdCmsJ6QhzCv0Hiwp0CjIKrAozCsIJNAqOCtIIwQqPCjUKwQo1CsIKwQp1Co8KXwpaCZIKwwqvCq4KxAqxCrAKsAqvCsMKsArDCsQKswrnCWQKxQrnCbMKZQrnCcUKxgq0CmUKxwqYCrUKtQq0CsYKtQrGCscKXgmyCcgKtgnJCssJzgnKCrYKUwoAClIKywq6ChIKEgoQCssKVQqHCUIKfgrMCgEKzQppCgEKJgrOChUKzwozCdAKzwrPCTMJDgmhCokJVwp3CdIJ0Qq7CmMJ0gq7CtEK0grTCrsKuwrTCrwKjAm8CtMKgQjUCt8IRwrVCr0Kvgq9CtUKvgrVCtYK1gpcCr4KiAreCb8KAAnXCpcJwwnYCpgJ2Qo1CjMKwgo1CtoKwgp1CsEKPgmtCtsKWAmMCOIJbAnhCdwK3QoECWwJ3gr/BwQJkgoeCv8HCgo6CpMK3wr3CV8K4ArDCq4K4QqxCsQKxArDCuAKxArgCuEKeApiCmMKswrmCbIK+gniCngK4wrGCmUK5AqYCscKxwrGCuMKxwrjCuQKzAlHCXMJmQq2CrYJmgrNCcwJ5QrzCFEK5QrmCvMI7Am4Cn0K5wolCmgKEQroCkwJ6QpBCrkK6gqHCVUK6wqACn8KYQlrCjQJ7AqfCqAK1ApECt8I7QrSCtEK7QruCtIK0gruCtMKjAnTCu4KZgmECm8K7wrZCXoJRwrwCtUK1grVCvAK1grwCvEK8QpcCtYK8grdCRwK8wlyCi0K8woxCksKdAqrCsIJmAn0CgAJjQr1CsQJxQmQCjwJ9gr3CtoK2gr3CsIK2go1CtkK2grZCvYK9wp1CsIK3gqSCv8HCwqTCvgK+QrfCl8K+grgCq4K+wqxCuEK4QrgCvoK4Qr6CvsK/ArjCmUK/QrjCvwK/gqYCuQK5ArjCv0K5Ar9Cv4Kewr7CbQJngn/Cs4Jmwr/Cp4JdAmcCrcKUgqGCSMKnQqcCp8JuApTClIKEAp9CgALTAnoCgELywoQCroKAgtVChQKzArNCgEKaQpfCWoKAwsUCl8JBAsWCicKawoFCycKBgvtCtEKBgsHC+0K7QoHC+4KjAnuCgcLCAsJC0cKRwoJC/AK8QrwCgkL8QoJCwoLCgtcCvEKaQktCqgKwAoUCX8JlwkLC5YJMwqsCgwLPAmQCo4KDQsOC/YK9goOC/cK9grZCg0LDgt1CvcK3ArhCTYK3QpsCdwKDwsQCzoKEQv6Cq4KEguxCvsK+wr6ChEL+woRCxILEwv9CvwKFAuYCv4K/gr9ChML/goTCxQLewoVC/sJywkWC3wKtgnKCskKtgrKCrYJDwqaCswJFwtICQ8KGAtAChcLGQu4ClIKVQoCC+oK6goCC4cJfwqHCQILFQrOCn4KzgoaC34KnwobC/cIYQn3CBsLVgooCs8JiQkcC9AJHQsGC9EKHQseCwYLBgseCwcLjAkHCx4L1gnXCSIJCAsfCwkLCgsJCx8LCgsfCyALIAtcCgoLIQvcCVwKwAp+CSIL9ArXCgAJIwskCw0LDQskCw4LDQvZCiMLJAt1Cg4LJQsECd0KNwo4CpEKOgomC5MKYgoPCzoKJwsRC64KKAuxChILEgsRCycLEgsnCygLKQsTC/wKKguYChQLFAsTCykLFAspCyoLyQoWC8sJAAu4ChkLfQq4CgALKwu6ChAK6QqeCkEKugrpCrkKLAtfCWkKLQvPCc8KBAsCChYKLgtWCs8JLwulCVYKMAsdC9EKMAsxCx0LHQsxCx4LjAkeCzELjAkxCzILMgszC4wJ2AmkCtUJCAs0Cx8LIAsfCzQLIAs0CzULNQtcCiALIQtcCjULwQk2CzcLqAo2C8EJXQo4C5IJqQpdCh0KOQuKCjEKxAn1CsMJOgs7CyMLIws7CyQLIwvZCjoLOwt1CiQL4gk8C60KPQsnC64KPguxCigLKAsnCz0LKAs9Cz4LsgqxCrMK+gk/C+IK+wlAC/oJQQspC/wKQguYCioLKgspC0ELKgtBC0ILQwvMCXMJQwtEC8wJSAkXC0AKGQtSCiMKEAoACysLRQstC88KJwpGCwQLRQtHCy0LJwoFC0YLLwvSCaUJSAswC9EKSAtJCzALMAtJCzELMgsxC0kL1QlKC4EISwuMCTMLTAvvCnoJCAtNCzQLNQs0C00LNQtNC04LTgshCzULIQscCtwJTwscClALcgpRCy0Kkgk4C5EJXQpSCzgLUwtLChQJUwtUC0sK8wpLClQLVQuLCooKVgsLC5cJVwtYCzoLOgtYCzsLOgvZClcLWAt1CjsLNgpeClkLWQvcCjYKkQriCYwIrgr3Cd8KWgs9C64KWwuxCj4LPgs9C1oLPgtaC1sLeApcC2IK4gpcC3gK/AplCsUKXQtBC/wK+wleC0ALXwtgC0ILQgtgC5gKQgtBC10LQgtdC18LFQteC/sJfAoWC3sKYQtiC8wJzgn/CsoKmwpjC/8KZAueCukKGgvNCn4KzAp+Cs0KLAsDC18JZQvOCiYKZgsCCgQL7AobC58K7ApnCxsLRApoCxcKVwrRCmMJaQtIC9EKagtIC2kLagtrC0gLSAtrC0kLMgtJC2sLgQhKC9QKbAvWCW0LhApuC28KRgpvC4QKRgpwC28LpQpwC0YKCAtxC00LTgtNC3ELTgtxC3ILcgshC04LTwvyChwKcwsuCogKUwsUCcAKqQroCHQL6gifCP8ICwuMCpYJVQt0CosK0gh1C40KDAvZCjMKdgt3C1cLVwt3C1gLVwvZCnYLdwt1ClgLrQp4C9sKOAp5C5EKXwqSCnoLJgt7C5MK3wr5Cq4KfAtaC64KfQtaC3wLfgt/C1sLWwt/C7EKWwtaC30LWwt9C34LYgqACw8L+gmBCz8LQAuBC/oJggtdC/wKXwtdC4ILXwuCC2ALewqDCxULRAthC8wJhAsPCswJhQsPCoQLhQsXCw8KnAqGC7cKhwsACxkLnQolCogLiQvpCroKZgukCQIK0AmKC4sLFwqMC6YJjQtqC2kLjQuOC2oLaguOC2sLMgtrC44LpAqPC9UJ1glsC3oJhQqQC6UKCAuRC3ELcgtxC5ELcguRC5ILkgshC3ILSgqQC4UKkwvyCk8LLQqUC6gKvwpzC4gKqQqVC10KqQp0C5YLlwsxCvMKrAqYCwwLPgmZC5AKmgubC3YLdgubC3cLdgvZCpoLmwt1CncL+AqcCwsKOgqdCyYLEAudCzoKngt9C3wLnwt/C34Lfgt9C54LfgueC58LXAugC2IKPwuhC+IKogvFCrMKowvFCqIL/ArFCqMLYAuCC/wKFgukC3sKpQvJCsoKhAvMCWILtwqmC5sKpwvzCOYKnQqIC5wKqAupC7oKugorC6gLqQuJC7oKiQtkC+kKqgvNChoLLAtpCs0KRgurCwQLLgvPCS0LiQmKCxwLiQmhCooL0QpXCtIJrAuNC2kLrAutC40LjQutC44LMguOC60LCAuuC5ELkguRC64LkguuC68LrwshC5ILSgrBCZALkQmwCy8KXQqVC1ILqgp0C+gIjgp1C9II2QoMC5gL2QqxC5oLmguxC5sLsQt1CpsLsguzC3UKrQq0C3gLPAu0C60K3QrcCrULkQq2C+IJeguSCt4KfAuuCvkKtwueC3wLuAt/C58LnwueC7cLnwu3C7gLoAuAC2IKuQuiC7MKPwuBC6ELYAv8CroLewqkC4ML/wqlC8oKuwsCCxQKzgq8CxoLHAuKC9AJSgtECtQKvQusC2kLvQu+C6wLrAu+C60LMgutC74LCAu/C64LrwuuC78Lrwu/C8ALwAshC68LUQvBCy0KcgrBC1ELiQrCCzsJqQqWC5ULVAuXC/MKlws5CzEKwwt0ClUL2QqyC7ELsgt1CrELeQu2C5EKOArEC3kLXwp6C94Kewv4CpMKxQu3C3wLxgt/C7gLuAu3C8ULuAvFC8YLuQuzCrEK4grHC8gLoQvHC+IKyQv8CsoLyQu6C/wKYAu6C8kLyQrLCxYLmwqmC2MLnArMC4YLGQsjCs0LzQuHCxkLiAvOC5wKAAvPCysL6ArQCwELEQpUCtELEQrQC+gKfwoCC+sKaQvRCtIJ0gu9C2kL0gvTC70LvQvTC74LMgu+C9MLeglsC0wL7wpHCtkJkAvUC6UKCAvVC78LwAu/C9ULwAvVC9YL1gshC8ALqAo3CzYLqArXCzcLLgpzC78KIgt+CdgLOAvZC5EJ6QjaC3MKjArbC6sJwwurCnQK3AurCsMLqwrdC6wKjQreC/UK3wu1C9wKXwreCuAL4QvFC3wL4gt/C8YLxgvFC+ELxgvhC+ILowvKC/wKyQrjC8sLyQrkC+MLnArOC8wLiAslCs4LqAsrC88L5QtUCp4K5QueCmQLAwu7CxQK5gu8C84K5wtpC9IJ6AvSC2kL6AvpC9IL0gvpC9MLMgvTC+kLCAtHCu8KCAvqC9UL1gvVC+oL1gvqC+sL6wshC9YL7AscCiELwQuUCy0K2At+CS4K1wpWC5cJwwn1CtgKkAp1C44KsgvZCpgLeAvtC9sK4gnuCzwL4gm2C+4LBAklC+8L8AveCgQJCQrxCzgKCwrxCwkKXwrgC/kK8gvhC3wL8wt/C+IL4gvhC/IL4gvyC/MLYAvJC/QL9QteCcgK9QuFCV4JzQsjCvYLzwsAC4cLJQrnCs4LqQuoC/cL0QvQCxEKqQv3C4kL+AtkC4kL6woCC7sL+QuqCxoLRwvPCtAKRgv6C6sL+wtWCi4LpgmMC4EK/AvoC2kL/Av9C+gL6Av9C+kLMgvpC/0LMgv9CzMLhAr+C24LCAv/C+oL6wvqC/8L6wv/CwAMAAwhC+sL7AshCwAMwQk3C5ALlAsBDKgKAgwuCr8K2Ar0CpgJ3wvcClkL3Qq1CyUL4At8C/kKDwuACxALAwzyC3wLBAx/C/ML8wvyCwMM8wsDDAQM4goFDFwLuQujC6ILBgyYCmALQwtzCf4JtwqGC6YLzwv3C6gLYQkFC2sKBwyLC4oLCAz8C2kLCAwJDPwL/AsJDP0LMwv9CwkMbwoKDKQKCwzvCkwLCAsMDP8LAAz/CwwMAAwMDA0MDQzsCwAMDgzyCpMLOwnCC3IKDwzYCy4K2QuwC5EJdAsQDJYLEQyKCjkLEQxVC4oK/wjaC+kIdQsSDI0KJQu1C98LeQvEC7YLEwx8C+ALEwwUDHwLFQwDDHwLFgx/CwQMBAwDDBUMBAwVDBYMsQp/CxcMuQuxChcM9AvJC8oLQAteC4EL9AsGDGALpQsYDMkK/woZDKULYwsaDP8KGwwcDBgL9guHC80LHQzOC+cKHgzRC1QKHwxUCuULIAzlC2QLIAxkC/gLvAv5CxoLIQwsC80K+gsEC6sLIgxhCRsLZwsjDBsL+wsvC1YKoQoHDIoLJAwIDGkLJAwlDAgMCAwlDAkMMwsJDCUMCAsmDAwMDQwMDCYMDQwmDCcMJwzsCw0MUAscCigMcgopDMELnwgqDP8ImAuzC7IL7wvwCwQJKwwVDHwLLAwVDCsMLQwXDBYMFgwXDH8LFgwVDCwMFgwsDC0MXAsFDKALzgsuDMwLzgsvDC4MiQv3C/gLHwweDFQK6wq7CzAMMQwyDGULZQsyDM4KMgzmC84KBAszDGYLRwtFC88KNAwkDGkLNAw1DCQMJAw1DCUMMwslDDUM1Qk2DEoLbwpuCwoMpQrUC3ALCAs3DCYMJwwmDDcMJww3DDgMkAs5DNQLOAzsCycMKAwcCuwLNws6DJALwAoiC9gLlQs7DFILlwtUC1MLPAyrCtwLPAzdC6sKPAysCt0LPQyYC6wKPgzfC1kLOAo/DMQL8Qs/DDgKQAwsDCsMQQwXDC0MLQwsDEAMLQxADEEMoQvIC8cLQgyjC7kLygujC0IMXgsVC4ELywtDDBYLRAxEC0MLhgvMC6YLzwuHC/cLRQz4C/cLHwzlCyAMLAu7CwMLLAtGDEcMIQzNCqoLJgpIDGULMQxlC0gMMwykCWYL+gtJDAQLSQwzDAQLSgwuCy0LSgs2DEQKSww0DGkLSwxMDDQMNAxMDDUMMws1DEwMCgyPC6QKhApvC/4LCAtNDDcMOAw3DE0MOAxNDE4MTgzsCzgMkwtPCw4MEQw5C5cLmAs9DE8MEgzeC40KTwxQDJgLmQsSDJAKUQyzC5gL4AsUDBMMUgx8CxQMUwxADCsMVAwXDEEMQQxADFMMQQxTDFQMoAsFDFUMyAtWDOIKFgtXDKQL/woaDBkMGwwYCxcLzAtYDKYLRQz3C4cL+AtFDFkMRwy7CywLIQxGDCwLpAlIDCYK+gtGC0kM+wsuC0oMaQtaDEsMSwxaDEwMMwtMDFoMCAtbDE0MTgxNDFsMTgxbDFwMXAzsC04MXQxPC1ALLwrCC4kKsAvCCy8KUwvACl4MXwxVCxEMXwzDC1UL2wtgDKsJPQysCjwMUAxRDJgLUQxhDLML8AtiDN4KCwqcC/ELUgwUDOALgAudCxALYwx8C1IMKwx8C2MMZAxTDCsMZQwXDFQMVAxTDGQMVAxkDGUMZgwGDPQLyQoYDOQLpgsaDGMLZwyHC/YL+AtZDGgMHwwgDPgLaQxqDEcLRwtKDC0LBQtrDEYLoQpsDAcMgQptDKEKbgxvDGkLaQtvDFoMMwtaDG8Mjws2DNUJ/gtvC24LcAxxDAgLCAtxDFsMXAxbDHEMXAxxDOwLqApyDNcLcgrCCykMcwxTC14Mlgt0DJULqwlgDJ8IPAzcC8MLEgx1C5AK7gu0CzwL7wslC98LxAt1DLYLdgzeCmIM4AveCnYMewucC/gKdwxkDCsMeAwXDGUMZQxkDHcMZQx3DHgM4gp5DAUMoQuBC8gLFQt6DIELewz+CYUJfAwbDBcLpgtYDBoMfQwvDM4LHQx+DM4L+At/DB8MgAz4C2gMgAx/DPgLgQxHC9AKRgtrDEkMLwvnC9IJaAuMCxcKggxpC+cLRAqDDGgLMwtvDG4MbAsLDEwLhAwIC+8K7AtxDHAMDwwCDIUMAQxyDKgKDwwuCgIMcwyXC1MLEQyXC3MMcwraC6oKhgzDC18M3guHDPUKtguIDO4LxAuJDHUMPwyJDMQL4AtjDFIMoAtVDIALigx3DCsMiwwXDHgMeAx3DIoMeAyKDIsMuQsXDIwMjQxCDLkLhQn1C3sMpAuODIMLewxDC/4J4wvkC8sLYQuEC2ILYQuFC4QLGQwaDKULzAsuDFgMZwz2CyMKjwyHC5AMRQyHC48MWQxFDGgM5gv5C7wLSAyRDDEMgQzQCpIMIgxrDGEJawwFC2EJIwyTDBsLlAyVDJYMbQuUDJcMcAvUC28L7AtwDJgMNws5DDoM1wtyDDcLwQuZDJQLwguaDCkMEAx0DJYLqgqbDHQLKgzaC/8IYAwqDJ8IwwucDDwMTww8DJwMTww9DDwM2wqZCz4JnQyeDJ8M3wugDO8LYgzgC3YMoQyKDCsMogwXDIsMiwyKDKEMiwyhDKIMjAyNDLkLgQtWDMgLowwGDGYMywukDEMMGgylDKULpgx8DBcLkAyHC2cMzgt+DH0M0AvRC6cMHgyoDNELRwypDLsLuwupDDAMqQzrCjAMqQyqDOsKSgxHC2oMRAo2DIMMbQuXDKsMbAttC6sMbwusDG4LhAxwDAgL7AuYDCgMOgw5DJALrQwPDK4MKQyZDMELXgzACtgLEQxzDF8MnAzDC4YMVguvDAsLnwxRDFAM3ws+DLAM7guIDLQLsQzgC2IMYwzgC7EMKwxjDLIMswyhDCsMtAwXDKIMogyhDLMMogyzDLQMjAwXDLUMygtCDI0MRAtEDGELFwuFC6YMWAy2DBoMtwweDB8MtwwfDLgMkQwyDDEMuQzmCzIM+QshDKoLpAm6DEgMSQy7DLwMSQxrDLsMkwwiDBsLBwxsDL0MbQy+DKEKaAuDDIwLbgusDAoMKAyYDHAMKAxwDIQMNwu/DDkMlAuZDAEMmgyZDCkMdAubDBAMwAyGDF8MwQzCDMMMwQzEDMIMjAoLC9sLUAxPDJwMUQyfDJ4MxQzwC+8LnAs/DPELxgyyDGMMsgyzDCsMxwyzDLIMyAy1DLQMtAy1DBcMtAyzDMcMtAzHDMgMVgx5DOIK9AvKC2YMFgtDDFcMRAxDC3sMpgyFC2ELIwrzCKcLyQxFDI8MyQxoDEUMtwyoDB4MHwx/DLgMqQxHDEYMMwy6DKQJlwyUDJYMbAurDJcMOQy/DNQLhAxQCygMcgy/DDcLmgzKDJkMywzYCw8MywxeDNgLlQt0DDsMzAxfDHMMwwzNDMEMzQzEDMEMzgzEDM0M9ApWC9cK2wrtC5kLnwzPDJ0M0AzHDLIM0Qy1DMgMyAzHDNAMyAzQDNEMVwyODKQLpAzkC0MMywvkC6QMtgylDBoM0QuoDKcMRgwhDNIM5gshDPkLkgxHC4EM+wvnCy8LoQq+DGwMhAzvCgsM1Au/DG8LrQyuDNMMAQy/DHIM1AzVDNYMXgzLDHMM2Qs4C7AL1wzDDNgMwwzXDNkMwwzZDNoM2wzDDNoMqgraC9wM3QzDDNsMzQzDDN0M3gzEDM4M3wzEDN4M9QqHDNgK4AzEDN8M4QziDMQM4QzEDOAM4wzFDO8LYgzwC8UMnAt7Cz8MsQzkDGMMxgxjDOQMgAsmC50LVQwmC4ALVQzlDCYL5gzQDLIM5wy1DNEM0QzQDOYM0QzmDOcMgQvoDFYMyguNDOkM6QxmDMoLgQt6DOgMgwtXDBULjgxXDIMLpQwYDKUL6gwcDBsMpwvmCusMWAwuDLYMpwtnDCMK0gypDEYMkQzsDDIMSAztDJEMkgxpDEcL7gyCDOcL7wyXDJYM8AwPDK0M1wzxDNQMsAvKDMILmwzyDBAM8wz0DM0M9QzODM0M2AqHDPYM4Qz3DOIM4Qz4DPcM+QzPDJ8M+Qz6DM8MdQz7DLYL4wxiDMUMewsmCz8M/AzmDLIM5wzmDPwM5wz8DLUMeQxWDAUMjQyMDP0M6Ax6DFYM/gx7DP8M5AtXDEMMkAxnDAANAA2PDJAMMgzsDLkMkwwBDSIMAg3nC/sLAg3uDOcLgwwDDYwLNgyPC4MMCgysDI8LAQzKDL8MmQzKDAEMwgvKDJoMsAs4C8oMBA3XDAUNBg3XDAQNBg3ZDNcMEAzyDHQMqgrcDJsMCwtgDNsL9Az1DM0M9QzeDM4MVgv2DK8M9Ar2DFYL2Ar2DPQKeAu0C+0LBw20C4gMtgsHDYgMtgv7DAcNCA36DAkNPwx1DIkM5AyxDGIMCg38DLIMtQz8DAoNtQwKDQsNVgwMDQUMjAy1DP0MjQz9DA0NVgx6DAwN6QyNDA0NFQtXDHoM5AsYDFcMewxhC0QMDg2mDGELfAymDA4NDw3JDI8MEA1oDMkM0AunDBENgAxoDBANEA1/DIAMqgypDBINEw37C0oMEw0UDfsLFQ37CxQNjwsDDYMMFg0XDRgNGQ1sC5cMrAwaDY8LbAsZDQsMbwsbDawMhAwLDBwNbwsdDRsNvwwdDW8L0wweDa0MvwwfDR0NygwfDb8MIA3UDNYMIQ0fDcoMIg3XDNQMOAshDcoMBQ3XDCINOAtSCyENBA3ZDAYN2gzZDCMN2wzaDCMNIw0kDdsM8wzNDN0MrwxgDAsL4AzfDCUN4AwmDeEMmQvtCxIMJw3hDCYNKA3hDCcNtAspDe0L+AzhDCgN+AwqDfcMKw0IDQkNLA3kDGIMPwwtDXUMJgstDT8M5QwtDSYLLg3GDOQMsgzGDC4NDA1VDAUM/Qy1DC8NegwwDQwNMQ0yDWYMVwwwDXoMewz+DDMNYQt7DDMNNA01DWELYQs1DQ4NGAw2DVcMfAwODTcNpQw2DRgMtgw2DaUMtgw4DTYNLgw4DbYMLww5DS4MOg1nDKcLAA1nDDoNqAw7DacMqAy3DLgMEg2pDNIMIQzmC7kMuQzSDCEMPA0zDEkMSQy8DDwNuww8DbwMgQq+DG0MjAsDDYEKPQ3uDD4NPw0WDRgNjwtADQMNQQ0XDRYNjwsaDUANrAwbDRoNHg3TDEIN1gxDDUQNRQ0gDdYMRQ3UDCANIg3UDEUNRQ0FDSINRg0EDQUNRg0FDUUNIQ1SCzsM2QwEDUYNRg0jDdkMRw0jDUYNJA0jDUcN2wwkDUcN8wzbDEcN8wzdDNsMSA31DPQMJQ3eDPUM3gsSDIcM7QspDRIMJg3gDCcNBw0pDbQLKA0qDfgMKA1JDSoNKA1KDUkNdQwHDfsMdQxLDQcNTA1NDUkNTA1ODU8N5QxQDVENCg2yDAsNCw0vDbUMDA0wDVUMMQ1mDOkMUg1TDVQNVwxVDTANYQszDTQNNg1VDVcMVg24DH8MVw2oDFYNqAy4DFgNWQ3sDJEM7QxZDZEM7AzSDLkMugztDEgMuwxaDTwNuwxrDFoNgQoDDb4MFg1bDUENWw1cDUENWw1dDVwNXQ1eDVwNXw1DDV0NYA1DDV8NYA1EDUMNYA1hDUQNYg3WDEQNRA1jDWINYw1kDWUNZQ1kDWYNYw1lDWINZQ1mDWcNZw1mDWgNZQ1nDWINZw1oDWkNaQ1oDWoNZw1pDWINYg1FDdYMaQ1qDWsNaw1qDWwNaQ1rDWINaw1sDW0NbQ1sDW4Naw1tDWINbQ1uDW8Nbw1uDXANbQ1vDWINbw1wDXENcQ1wDXINbw1zDWINbw1xDXMNcw1FDWINcQ1yDXQNdA1yDXUNcQ10DXMNdA11DXYNdg11DXcNdA12DXMNdg13DXgNeA13DXkNdg14DXMNeA15DXoNeg15DXsNeA16DXMNeg17DXwNfA17DX0Neg18DXMNfA19DX4Nfg19DX8NfA1+DXMNfg1/DYANgA1/DYENfg2ADXMNgA2BDYINgg2BDYMNgA1FDXMNgA2CDUUNgg2DDYQNhA2DDYUNgg2EDUUNhA2FDYYNhg2FDYcNhA2GDUUNhg2HDYgNiA2HDYkNhg2IDUUNiA2JDYoNig2JDYsNiA1GDUUNiA2KDUYNig2LDYwNjA2LDY0Nig2MDUYNjA2NDY4Njg2NDY8NjA2ODUYNjg2PDZANkA2PDZENjg2QDUYNkA2RDZINkg2RDZMNkA2SDUYNkg2TDZQNlA2TDZUNkg2UDUYNlA2VDZYNlg2VDZcNlA2WDUYNlg2XDZgNmA2XDZkNlg2YDUYNmA2ZDZoNmg2ZDZsNmA2cDUYNmA2aDZwNmg2bDZ0NnQ2bDZ4Nmg2dDZwNnQ2eDZ8Nnw2eDaANnQ2fDZwNnw2gDaENoQ2gDaINnw2hDZwNoQ2iDaMNow2iDaQNoQ2jDZwNow2kDaUNpQ2kDaYNow2lDZwNnA1HDUYNpQ2mDacNpw2mDagNpQ2nDZwNpw2oDakNqQ2oDaoNpw2pDZwNmwyrDfIMqQ2qDawNrA2qDa0NqQ1HDZwNqQ2sDUcN3AyrDZsMrA2tDa4Nrg2tDa8NrA2uDUcNrg2vDbANsA2vDbENrg2wDUcNsA2xDbINsg2xDbMNsA2yDUcNsg2zDbQNtA2zDbUNsg20DUcN2gurDdwMtA21DbYNtg21DbcNtA22DUcNtg23DbgNuA23DbkNtg24DUcNuA25DboNug25DbsNuA26DUcNug27DbwNvA27Db0Nug30DEcNug28DfQMvA29Db4Nvg29Db8NvA2+DfQM9AzzDEcNvg2/DcANwA2/DcENvg3ADfQMwA3BDcINwg3BDcMNwA3CDfQMwg3DDcQNxA3DDcUNwg3EDfQMxA3FDcYNxg3FDccNxA3GDfQMxg3HDcgNyA3HDckNxg3IDfQMyA3JDcoNyg3JDcsNyA3KDfQMyg3LDcwNzA3LDc0Nyg1IDfQMyg3MDUgNzA3NDc4Nzg3NDc8NzA3ODUgNzg3PDdAN0A3PDdENzg3QDUgN0A3RDdIN0g3RDdMN0A3SDUgN0g3TDdQN1A3TDdUN0g3UDUgN1A3VDdYN1g3VDdcN1A3WDUgN1g3XDdgN2A3XDdkN1g3YDUgN2A3ZDdoN2g3ZDdsN2A3aDUgNrwzcDWAM2g3bDd0N3Q3bDd4N2g0lDUgN2g3dDSUNJQ31DEgN3Q3eDd8N3w3eDeAN3Q3fDSUN9gzcDa8M3w3gDeEN4Q3gDeIN3w3hDSUN4Q3iDeMN4w3iDeQN4Q3jDSUN4w3kDeUN5Q3kDeYN4w3lDSUNJQ3fDN4M5Q3mDecN5w3mDegN5Q3nDSUN5w3oDekN6Q3oDeoN5w3pDSUN6Q3qDesN6w3qDewN6Q3rDSUN6w3sDe0N7Q3sDe4N6w3tDSUN7Q3uDe8N7w3uDfAN7Q3vDSUN7w3wDfEN8Q3wDfIN7w3xDSUN8Q3yDfMN8w3yDfQN8Q3zDSUN8w30DfUN9Q30DfYN8w31DSUNEgz2DIcM9Q32DfcN9w32DfgN9Q33DSUNJQ0nDeAM9w34DfkN+Q34DfoN9w35DSUNEgz7DfYM+Q36DfwN/A36Df0N+Q38DSUN/A39Df4N/g39Df8N/A0nDSUN/A3+DScNEgwADvsN/g3/DQEOAQ7/DQIO/g0BDicNAQ4CDgMOAw4CDgQOAQ4DDicNAw4EDgUOBQ4EDgYOAw4FDicNBQ4GDgcOBw4GDggOBQ4HDicNBw4IDgkOCQ4IDgoOBw4JDicNCQ4KDgsOCw4KDgwOCQ4LDicNCw4MDg0ODQ4MDg4OCw4NDicNDQ4ODg8ODw4ODhAODQ4RDicNDQ4PDhEODw4QDhIOEg4QDhMODw4SDhEOEg4TDhQOFA4TDhUOEg4UDhEOFA4VDhYOFg4VDhcOFA4WDhEOFg4XDhgOGA4XDhkOFg4YDhEOEQ4oDScNGA4ZDhoOGg4ZDhsOGA4aDhEOGg4bDhwOHA4bDh0OGg4cDhEOHA4dDh4OHg4dDh8OHA4eDhEOHg4fDiAOIA4fDiEOHg4oDREOHg4gDigNIA4hDiIOIg4hDiMOIA4iDigNIg4jDiQOJA4jDiUOIg4kDigNJA4lDiYOJg4lDicOJA4mDigNJg4nDigOKA4nDikOJg4oDigNKA4pDioOKg4pDisOKA4qDigNKg4rDiwOLA4rDi0OKg4sDigNLA4tDi4OLg4tDi8OLA4uDigNLg4vDjAOMA4vDjEOLg5KDSgNLg4wDkoNMA4xDjIOMg4xDjMOMA4yDkoNMg4zDjQONA4zDjUOMg40DkoNNA41DjYONg41DjcONA42DkoNNg43DjgOOA43DjkONg5MDUoNNg44DkwNOA45DjoOOg45DjsOOA46DkwNOg47DjwOPA47Dj0OOg48DkwNTA1JDUoNPA49Dj4OPg49Dj8OPA4+DkwNPg4/DkAOQA4/DkEOPg5ADkwNLQ1RDXUMQA5BDk4NQA5ODUwNQg5PDU4N5QxRDS0NVQxDDkQOLw0NDf0MMA1DDlUMRQ4bDHwMRQ7qDBsMAA06DY8MfQw5DS8MfwwQDVYNVg2oDFgNVg1YDbgMRg6qDBINMww8DboMSgxqDEcOAQ1IDiIMAg37CxUNSQ5KDhYNSg5bDRYNYQ1jDUQNYQ1kDWMNSw5mDWQNSw5kDWENSw5oDWYNSw5qDWgNSw5sDWoNSw5uDWwNSw5wDW4NSw5yDXANSw51DXINTA53DXUNTA51DUsOTA55DXcNTA57DXkNTA59DXsNTA5/DX0NTA6BDX8NTA6DDYENTA6FDYMNTQ6HDYUNTQ6FDUwOTQ6JDYcNTQ6LDYkNTQ6NDYsNTQ6PDY0NTQ6RDY8NTg6TDZENTg6RDU0OTg6VDZMNTg6XDZUNTg6ZDZcN8gxPDnQMTg6bDZkNTg6eDZsNUA6gDZ4NUA6eDU4OUA6iDaANUA6kDaINUA6mDaQNUA6oDaYNUA6qDagNUQ6tDaoNUQ6qDVAOUQ6vDa0NUQ6xDa8NUQ6zDbENUQ61DbMN2gtSDqsNUQ63DbUNKgxSDtoLUw65DbcNUw63DVEOUw67DbkNUw69DbsNUw6/Db0NUw7BDb8NUw7DDcENVA7FDcMNVA7DDVMOVA7HDcUNVA7JDccNVA7LDckNVA7NDcsNVA7PDc0NVQ7RDc8NVQ7PDVQOYAzcDSoMVQ7TDdENVQ7VDdMNVQ7XDdUNVQ7ZDdcNVQ7bDdkNVg7eDdsNVg7bDVUOVg7gDd4NVg7iDeANVg7kDeINVg7mDeQNVg7oDeYNVw7qDegNVw7oDVYOVw7sDeoNVw7uDewNVw7wDe4NVw7yDfANVw70DfINWA72DfQNWA70DVcOWA74DfYNWA76DfgNWA79DfoNWA7/Df0NWA4CDv8NEgxZDgAOWg4EDgIOWg4CDlgOWg4GDgQOKQ1ZDhIMWg4IDgYOWg4KDggOWg4MDgoOWg4ODgwOWg4QDg4OWg4TDhAOWg4VDhMOWg4XDhUOWg4ZDhcOWg4bDhkOWw4dDhsOWw4bDloOWw4fDh0OWw4hDh8OWw4jDiEOWw4lDiMOWw4nDiUOWw4pDicOWw4rDikOWw4tDisOWw4vDi0OWw4xDi8OWw4zDjEOXA41DjMOXA4zDlsOXA43DjUOXA45DjcOXA47DjkOXA49DjsOXA4/Dj0OXA5BDj8OUQ1LDXUMUQ1dDksNQg5eDl8OYA4LDbIMYQ5SDVQNYg5TDVINMA1jDmQOVQ1jDjANVQ1lDmMODw2PDGYOpwxnDhENaA7sDFkN0gzsDGgOaQxHDmoMawxpDloNawxqDmkOFQ3uDAINAw1rDr4MQA0aDQMNHQ1sDhsNbQ5bDUoObQ5dDVsNbQ5fDV0NHQ1uDmwOHw1uDh0NbQ5gDV8NHw1vDm4OYA1LDmENcA5vDh8NcQ5LDmANcQ5MDksOIQ1wDh8NOwxyDiENdAxyDjsMTw5yDnQM+w0ADvYMKQ1zDlkOKQ1LDXMOBw1LDSkNdA5ODUEOdA5CDk4NVQx1DuUMCw1gDi8NYg5SDXYOdg5SDWEOdw54DnkOZA5DDjANNg1lDlUNeg46DacLjww6DXoOpwx7DmcOpww7DXsOfA47DagMfQ5WDRANfg5ZDe0Mfw6ADtIMgQ6CDu0MaA5/DtIMgw5GDhINPA3tDLoMIgyEDmsMvgyFDmwMhg7uDBUN7gyGDj4NvgxrDocOiA4bDWwOiA5sDokObg6JDmwOig6LDowOjQ6ODo8OYA1tDpAOkQ5gDZAObg6SDokOkw6JDpIObw6SDm4Ojw6UDpUObw6WDpIOlQ6UDpcOkQ5xDmANlQ6XDpgObw6ZDpYOmA6XDpoOmA6aDpsObw6cDpkOmw6aDp0Obw6eDpwOmw6dDp8Onw6dDqAOcA6hDp4OcA6eDm8Onw6gDqIOog6gDqMOcA6kDqEOog6jDqUOpQ6jDqYOpQ6mDqcOqA6kDnAOcA6pDqgOqg5MDnEOqg5NDkwOIQ1yDqsO8gxyDk8O8gysDnIOqw1SDvIMKgytDlIO3A2uDioM9gwADtwNrw5cDlsOsA5BDlwOsQ5hDl4OsQ52DmEOsg5iDnYOZA6zDkMOZA60DrMOZA61DrQOYw61DmQOYw62DrUOYw63DrYOYw64DrcOYw5lDrgOuQ66DrsOuQ68DroONg29DmUONg2+Dr0Ovw6nC+sMEA3JDMAOwQ7CDsMOxA7DDsUOxA7BDsMOxg7EDsUOxw7GDsUOyA7HDsUOyQ7IDsUOyg7JDsUOyw7KDsUOzA7LDsUOzQ7FDs4OzQ7MDsUOzw7NDs4O0A7PDs4O0Q7QDs4O0g7RDs4O0w59DhAN7QyCDn4OWQ1+DoIOgg5oDlkN7Qw8DVoNRw4TDUoMvgzUDtUO1g7XDtgO1g7YDtkOvgyHDtQO2g7WDtkOGg3bDgMN3A7dDt4O3w7gDuEO4g7jDuQO5Q7mDucO4A7oDukO4A7qDugO5Q7rDuYO5Q7cDusO4A7sDu0O3w7uDuAO6A7vDvAO4A7uDuwO6A7xDu8O7w7yDvAO5g7rDvMOjQ7uDt8O4A7tDuoO7g70DuwO7g71DvQO7Q7sDuoO7A72DuoO7w73DvIO9A74DuwO+Q76DvsO7g78DvUO7A74Dv0O8g73Dv4O7A7/DvYOjw7uDo0O7g4AD/wO6g72DugOjw4BD+4O7A79Dv8O9g7/DugO7g4BDwIP6A7/DvEO9Q78DvQO9A78DgMPBA/6DvkOAg8AD+4OlQ4BD48OlQ4FDwEPmA4FD5UO9A4DD/gO/Q4GD/8OBw8IDwkPBQ8KDwEPCA8HDwsPmw4FD5gOAA8MD/wO+A4DD/0ODQ9xDpEOnw4FD5sOAQ8ODwIPAQ8KDw4PBw8PDxAPog4FD58OEQ8SDxMP/A4MDwMPpQ4FD6IOpw4UDwUPpw4FD6UOFQ8WDxcPAg8YDwAPFw8WDxkPIQ2pDnAOGg8TDxIPGg8SDxsPDQ+qDnEOHA8dDxUPEg8XDxkPHg9NDqoOHg9ODk0OTg4eDx8PTg4fDyAPTg4gDyEPTg4hDyIPTg4iD1AOUA4iDyMPUA4jDyQPUA4kDyUPUA4lDyYP8gxSDicPUA4mDygPUA4oDykPUA4pD1EOUQ4pDyoPUQ4qDysPUQ4rDywPUQ4sDy0PUQ4tDy4PUQ4uDy8PUQ4vD1MOUw4vDzAPUw4wDzEPUw4xDzIPUw4yDzMPUw4zDzQPUw40DzUPUw41D1QOVA41DzYPVA42DzcPVA43DzgPVA44DzkPVA45DzoPVA46DzsPVA47D1UOVQ47DzwPVQ48Dz0PVQ49Dz4PVQ4+Dz8PVQ4/D0APVQ5AD0EPVQ5BD1YOVg5BD0IPVg5CD0MPVg5DD0QPVg5ED0UPVg5FD0YPVg5GD0cPVg5HD1cOVw5HD0gPVw5ID0kPVw5JD0oPVw5KD0sPVw5LD0wPVw5MD00PVw5ND1gOWA5ND04PWA5OD08PWA5PD1APWA5QD1EPWA5RD1IPWA5SD1MPWA5TD1oOWg5TD1QPWg5UD1UPWg5VD1YPWg5WD1cPWg5XD1gPWg5YD1kPWg5ZD1oPWg5aD1sPWg5bD1wPXA9bD10PXA9dD14PXA9bDloOXA9eD18PXA9fD2APXA9gD1sOWw5gD2EPWw5hD2IPWw5iD68Orw5iD2MPrw5jD2QPrw5kD2UPrw5lD2YPrw5mD2cPrw5nD2gPrw5oD1wOXA5oD2kPSw1qD2sPXA5pD2wPSw1tD2oPXA5sD24PXA5uD28PXA5vD3APXA5wD3EPXA5xD7AOsA5xD3IPUQ1tD10OdA5BDrAOcw9CDnQOXg5CDnMPsQ5eDnQPdQ5QDeUMVQx1D3UORA51D1UMdg93D3gPeQ96D3gPew98D3kPfA99D3kPdg9+D38PgA+BD3wPgA98D3sPfA+BD30PeQ99D4IPgw+ED4UPeA9+D3YPgw+FD4YPeQ+CD3oPgA+HD4EPgQ+HD30Pfw9+D4gPhA+JD4UPfw+ID4oPiw+MD4cPiw+HD4APhw+ND30Phw+MD40Pjg+MD4sPfQ+ND48PfQ+PD4IPfg+QD4gPjg+RD4wPjA+RD40PeA96D34Pkg+RD44Peg+TD34PiA+UD4oPkg+VD5EPkQ+WD40PkQ+VD5YPgg+XD3oPmA+ZD5oPjw+bD4IPfg+TD5wPnQ+eD5UPnQ+VD5IPlQ+eD5YPgg+bD5cPfg+cD5APmA+aD58PoA+eD50Plg+hD40PoA+iD54Png+jD5YPng+iD6MPlg+kD6UPow+kD5YPeg+mD5MPpw+oD6kPqg80DTMNlg+lD6EPkw+rD5wPoA+sD6IPog+sD6MPuQ6sD6APjQ+hD48Pmw+PD5cPlw+tD3oPuQ6uD6wPrA+uD6MPjw+tD5cPmQ+vD7APuw6uD7kOeg+xD6YPuw6yD64Prg+yD6MPoQ+zD48PpQ+zD6EPug6yD7sOtA+1D7YPow+3D7gPug65D7IPtA+6D7UPpA+4D6UPjw+7D60Peg+tD7EPvA+9D74PvA65D7oOvw/AD6MPrQ+7D7EPow/AD8EPwg+1D7oPow/BD7cPow+4D6QPww+1D8IPxA/FD8YPxw/ID8kPxw/JD70Pyg/LD8MPOA3MDzYNww/ND7UPzg/PD9APzg/QD8gPLgw5DTgNeg7RD48M0Q9mDo8MfgzSD30M0w/UD8IO1Q/WD9MP0w/WD9QP1w/WD9UP2A/WD9cP2Q/WD9gP2g/WD9kP2w/WD9oP3A/WD9sP3Q/WD9wP3g/fD90P3Q/fD9YP4A/fD94PwA7TDhAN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rxT9E7AUsBRYFP4TsBT+E64U/RMqFLAUsBQqFFgUWRQrFFoUWhRfFFkUWxQsFFkUXBRaFAQUWhRcFF4UWhReFF8UWRQGFFsUXhRgFF8UXxRiFFkUZRQGFFkUsRRjFAYUWRRiFGUUBhRlFLEUsRQuFGMUsRRmFC4UsRQvFGYUsRRlFGQUsRRnFC8UshSxFGQUsxSxFLIUsRSzFLQUsRS1FGcUtRQzFGcUsRQ5FLUUsRS0FDkUNxQzFLUUORQ3FLUUthQ5FLQUthS3FDkUtxRwFDkUuBRwFLcUcBS4FLkUbxQ5FHAUbRRwFLkUbRS5FG4UcBQ7FG8UcBS6FDsUcBRsFLsUcBS7FLoUuhRxFDsUuxRyFLoUuhRyFA0UuhQNFHEUvBRyFLsUchR3FEAUvRS+FL8UvhTAFL8UvhS8FMAUvBR3FHIUvRTBFL4UvBS+FHcUvhTBFHcUwRR1FHcUwRTCFEUUwRRFFHUUQxTDFMQUxRTGFMIUxRTCFMEUwxRDFEIUwxRCFMYUwxTGFMUUwhRGFEUUxhRCFEYUxhRGFMIUgRQXFHoUfhQXFIEUeRSAFHoUehR/FIEUfhSHFBgUfhSBFIcUhxSIFBgUiBSFFBgUiBSHFIQUiBSLFIUUhRSLFMcUyBSLFIwUixTIFMcUxxRKFIUUyRTIFIwUxxTIFMkUyRSMFI8UyhTJFI8UxxTJFMoUxxTKFMsUxxTLFEwUkBTKFI8UyhSQFJMUyxTKFJMUzBROFEoUxxTMFEoUTBTLFJMUxxRMFMwUzBRMFE4UTBTNFE4UTBSVFM0UlRTvE80U7xNOFM0UzhROFO8T7hPOFO8TzhRQFE4UzhTuE1AU7hOXFFAUlhRQFJcUlhSZFFAUlhTyE5kUlhSbFPITmhSbFJYUmhSeFJsUnhTPFJsUzxSeFFEUzxRRFJsUnhSdFFEU0BRRFJ0U0BRTFFEUnRQjFFMUnRRTFNAUoBSiFJ0UnRSiFCMUohShFKQUoRSnFKQUoRSmFKcUphQnFKcUrhTRFK0U0RSuFKYUphSuFCcUqhSsFKsUrRSwFK4UqhRWFP0TrRSsFK8UVhT8E/0TqhT9E6wUrBT9E68UrxSwFK0U",car_s:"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AHTMAAB8GgAAfBoAAHseAAB7IQAAeyEAN3IMAAB0zAAAdMwAAHwaAAB8GgAAeyEAAHshAAB0zAAAdMwAAH/8AABzyQAAfBoAAHwaAAB7IQAAeyEAAHTMAAB0zAAAfBoAAHwaAAB7IQAAeyEAAHXQAOt9+gAAdMwAAHTMAAB8GgAAfBoAAHshAAB7IQAAdMwAAHTMAAB8GgAAeyEAAHshAAB0zAAAdMwAAHwaAAB7IQAAdMwAAHTMAAB7IQAAdMwAAHTMAAB7IQAAdMwAAHTMAAB0zAAAdMwAAHPLAAB//AAAdMwAAHTMAAB0zAAAdMwAJnbmAAB10AAAdMwAAHTMAAB0zAAAdMwAAHTMADlx+gBj2UUAaEkAADlx+gBoSQAAN3IMAF1W+gBuPwAAAIH/AG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABvPgAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAHA8AABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAAbUEAAG1BAABtQQAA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x30bv/p7eakcy6erWkMSzhE+es3A/CRZtvffUyAs2MMFStjDwSyhtuVXB6loWMOo/1ahttGFEMKqi5u6s3cDqMh84adXK6yockasqPWGxsaBzJu6TIU2xdf7TMHM+8axFvwnxNr7U8Eo/FPBlISWwpGEd8Io/A7CKPwNwjiFZsLmhHfC5YR3wgAAAQACAAMABAAFAAAAAgAGAAcACAAJAAoACwAMAA0ADgAPABAAEQASABMAAAAGABAAEgAUABUAFgABABcAFgAVABgAGQAXABoAGwAYABcAGgAYABUAGgAXABsAGgAcAB0AGgAVABUAAQAAABwAGgAdAB0AFQAAAB4AHQAAAB8AHgAAABkAFgAXABkAGAAgABYAGQAgABsAIAAYABYAIAAhABYAIQAiABwAIQAbABsAIQAgACIAIQAcACIAHAAdACMADgANACQADgAjACQAJQAOACUACQAOAAIAJgAGACcAKAApACoABwArACwAAwAFAC0ALgAUAC8AAAAwAAcACgAxADIACgAHADMAAAAvADQAAAAzADUAKgArADYANwA4ADIABwAqADkAOgA7ADwAMwAvADcAPQA+ADEACgA/AC0AFAASACoANQBAADYAQQBCADEAPwBDAD8ARABDAEUARgApAEcAQQA2ADYASABHAEcASABJAEoASQBIAEsADAALAEwATQBOAC8ATwA8AFAAPABPAE8AUQBQAFIAPABQAFAAUQBTAFAAUwBSAFQAPABSADMAPABUAFIAUwBVAFIAVQBUAFYAMwBUAFQAVQBXAFQAVwBWAFgAMwBWAFYAVwBZAFYAWQBYAFoAMwBYAFgAWQBbAFgAWwBaAFwAMwBaAFoAWwBdAFoAXQBcAF4AMwBcAFwAXQBfAFwAXwBeAGAAMwBeAF4AXwBhAF4AYQBgAGIAMwBgAGAAYQBjAGAAYwBiAGQAMwBiAGIAYwBlAGIAZQBkAGYAMwBkAGQAZQBnAGQAZwBmAGgAMwBmAGYAZwBpAGYAaQBoAGoAMwBoAGgAaQBrAGgAawBqAGwAMwBqAGoAawBtAGoAbQBsAG4AMwBsAGwAbQBvAGwAbwBuAHAAMwBuADQAMwBwAG4AbwBxAG4AcQBwAHIANABwAHAAcQBzAHAAcwByAHQANAByAHIAcwB1AHIAdQB0AHYANAB0AHQAdQB3AHQAdwB2AHgANAB2AHYAdwB5AHYAeQB4AHoANAB4AHgAeQB7AHgAewB6AHwANAB6AHoAewB9AHoAfQB8AH4ANAB8AHwAfQB/AHwAfwB+AIAANAB+AH4AfwCBAH4AgQCAAIIANACAAIAAgQCDAIAAgwCCAIQANACCAIIAgwCFAIIAhQCEAIYANACEAIQAhQCHAIQAhwCGAIgANACGAIkANACIAIYAhwCKAIYAigCIAIsAiQCIAIgAigCMAIgAjACLAI0AiQCLAIsAjACOAIsAjgCNAI8AiQCNAI0AjgCQAI0AkACPAI8AkACRAI8AkQCJAEIANwA2AEEAkgBCAJMAkgBBAJMAQQBHAEcASQCTAJMASQCUAEoAlABJAA4AAwAsAA8ADgAsAFEAVQBTAFEAVwBVAFEAWQBXAFEAWwBZAFEAXQBbAFEAXwBdAJUAYQBRAFEAYQBfAJUAYwBhAJUAZQBjAJUAZwBlAJUAaQBnAJUAawBpAJUAbQBrAJUAbwBtAJYAcQCVAJUAcQBvAJYAcwBxAJYAdQBzAJYAdwB1AJYAeQB3AJYAewB5AJYAfQB7AJYAfwB9AJcAgQCWAJYAgQB/AJcAgwCBAJcAhQCDAJcAhwCFAJcAigCHAJcAjACKAJcAjgCMAJcAkACOAJgAkQCXAJcAkQCQAJgAiQCRAJkAKgBAAJoAmwCcAJ0AmwCaAJsAnQCeAJ4AnQCfAJ8AnQCaAJ4AnwCgAKAAnwChAKEAnwCaAKAAoQCiAKMAoQCaAKIAoQCkAKQAoQCjAKUAPQA3AKIApACmAKYApACnAKcApACjAKUANwBCAKYApwCoAJQAkgCTAKgApwCpAKkApwCjAKoAqwCsAJQASgCSAEYAqwCqAKgAqQCtADoArgCvAK0AqQCwALEArgA6AK0AsACyALIAsACzALQAsQA6ALIAswC1ADsAOgC2ALUAswC3ALgAtAA6ALUAtwC5ALoAowCaAEUAmgCcALkAtwC7ALwAuAA6AL0APwC+ALkAuwC/AL8AuwDAAMEAvAA6AL8AwADCAMMAwQA6AMMAOgDEAEwAxQDGAC0AxwDIAMkAygDLAMwAygDJAM0AygDMAM0AzgDKAM8AzgDNANAAzgDPANEAzgDQANIAzgDRANMAzgDSANQAzgDTANQA1QDOANYA1QDUANcA1QDWAEsA1QDXAMoAvQDLANgATQDZAC8A2gDbAC8A2wDcAC8A3ADdAC8A3QDeAC8A3gDfAC8A3wDgAC8A4ABPAE8A4ADhAE8A4QDiAE8A4gDjAE8A4wDkAE8A5ADlAE8A5QDmAE8A5gDnAE8A5wDoAE8A6ABRAFEA6ADpAFEA6QDqAFEA6gDrAFEA6wDsAFEA7ADtAFEA7QDuAFEA7gDvAFEA7wDwAFEA8ACVAJUA8ADxAJUA8QDyAJUA8gDzAJUA8wD0AJUA9AD1AJUA9QD2AJUA9gD3AJUA9wD4AJUA+ACWAJYA+AD5AJYA+QD6AJYA+gD7AJYA+wD8AJYA/AD9AJYA/QD+AJYA/gD/AJYA/wAAAZYAAAGXAJcAAAEBAZcAAQECAZcAAgEDAZcAAwEEAZcABAEFAZcABQEGAb0ABwEJANkATQAIAU4ATQDYABIACQEtAAoBCwEMAQoBLwALAQoB2gAvAA0B2gAKAQ4B2wANAQ0B2wDaAA8BDQEKAQ4BDQEPARAB3AAOAQ4B3ADbABABDgEPAREB3QAQARAB3QDcABEBEAEPARIB3gARAREB3gDdABIBEQEPARMB3wASARIB3wDeABMBEgEPARQB4AATARMB4ADfABQBEwEPARUB4QAUARQB4QDgABUBFAEPARYB4gAVARUB4gDhABYBFQEPARcB4wAWARYB4wDiABcBFgEPARgB5AAXARcB5ADjABgBFwEPARkB5QAYARgB5QDkABkBGAEPARoB5gAZARkB5gDlABoBGQEPARsB5wAaARoB5wDmABsBGgEPARwB6AAbARsB6ADnABwBGwEPAR0B6QAcARwB6QDoAB0BHAEPAR4B6gAdAR0B6gDpAB4BHQEPAR8B6wAeAR4B6wDqACABHgEPAR8BHgEgASEB7AAfAR8B7ADrACEBHwEgASIB7QAhASEB7QDsACIBIQEgASMB7gAiASIB7gDtACMBIgEgASQB7wAjASMB7wDuACQBIwEgASUB8AAkASQB8ADvACUBJAEgASYB8QAlASUB8QDwACYBJQEgAScB8gAmASYB8gDxACcBJgEgASgB8wAnAScB8wDyACgBJwEgASkB9AAoASgB9ADzACkBKAEgASoB9QApASkB9QD0ACoBKQEgASsB9gAqASoB9gD1ACsBKgEgASwB9wArASsB9wD2AC0BKwEgASwBKwEtAS4B+AAsASwB+AD3AC4BLAEtAS8B+QAuAS4B+QD4AC8BLgEtATAB+gAvAS8B+gD5ADABLwEtATEB+wAwATAB+wD6ADEBMAEtATIB/AAxATEB/AD7ADIBMQEtATMB/QAyATIB/QD8ADMBMgEtATQB/gAzATMB/gD9ADQBMwEtATUB/wA0ATQB/wD+ADUBNAEtATYBAAE1ATUBAAH/ADYBNQEtATcBAQE2ATYBAQEAATcBNgEtATgBAgE3ATcBAgEBATgBNwEtATkBAwE4ATgBAwECATkBOAEtAToBBAE5ATkBBAEDAToBOQEtATsBBQE6AToBBQEEATsBOgEtATwBBgE7ATsBBgEFATwBOwEtATwBlwAGAS0BmAA8ATwBmACXAAcBDgAJAE0APQEIAQoBLQEPAU0ATADGAAQAAwA+AT8BQAFBAUIBQwFEAS0BIAEPAUUBmQBAAcUARgFHAUgBRAFDAUMBSQFIAUoBRAFIAUgBSQFKAQ4ASwEDAEwBRAFKAUoBSQFMAQkBTQEtAE4BTwE/AVABRAFMAUwBSQFRAUwBUQFQAVIBUQFJAVMBRAFQAVABUQFSAVABUgFTAVQBUgFJAVUBRAFTAVMBUgFUAVMBVAFVAVYBVwESAD8BTwFYAVgBWQE/AVoBVAFJAVsBXAFVAVUBXAFEAVUBVAFaAVUBWgFbASoAXQEyAE0BXgEtAF8BYAFhAWIBWgFJAWMBXAFbAVsBWgFiAVsBYgFjAWQBYAFfAWUBYgFJAWYBXAFjAWMBYgFlAWMBZQFmAWQBXwFnAWQBZwFoAWgBYAFkAWkBZQFJAWoBXAFmAWYBZQFpAWYBaQFqAUcBRAFcAV8BawFnAWgBZwFrAWgBawFsAWwBYAFoAW0BaQFJAW4BXAFqAWoBaQFtAWoBbQFuAccALQBvAV8BcAFrAWwBawFwAWwBcAFxAXEBYAFsAXIBPwFZAXMBbQFJAXQBXAFuAW4BbQFzAW4BcwF0AcUAdQHGAHYBTgF3AV8BeAFwAXEBcAF4AXEBeAF5AXkBYAFxAXoBYAF5AXsBcwFJAXwBXAF0AXQBcwF7AXQBewF8AU4BdgF9AV8BfgF4AXkBeAF+AXkBfgF/AX8BegF5AYABewFJAYEBXAF8AXwBewGAAXwBgAGBAYIBdgF3AV8BgwF+AX8BfgGDAX8BgwGEAYQBegF/AYUBgAFJAYYBgAGFAYcBiAGBAYEBiAFcAYEBgAGGAYEBhgGHAYkBggF3AYkBigGCAYIBigF2AV8BiwGDAYQBgwGLAYQBiwGMAYwBegGEAY0BhgGFAY4BiAGHAYcBhgGNAYcBjQGOAY8BiQF3AZABiQGPAZABkQGJAYkBkQGKAXYBigGRAV8BkgGLAYwBiwGSAYwBkgGTAZMBegGMAZQBjQGFAZUBiAGOAY4BjQGUAY4BlAGVAVwBiAFHAZYBkAGPAZYBlwGQAZABlwGRAXYBkQGXAX0BTwFOAV8BmAGSAZMBkgGYAZMBmAGZAZkBegGTAZoBlAGFAZsBiAGVAZUBlAGaAZUBmgGbAcoAnAG9AJ0BdwGeAZ8BlgGPAZ8BoAGWAZYBoAGXAXYBlwGgAX0BdgGhAaIBowFfAV8BowGYAZkBmAGjAZkBowGkAaQBegGZAaUBmgGFAaYBiAGbAZsBmgGlAZsBpQGmAacBnwGPAacBqAGfAZ8BqAGgAXYBoAGoAaIBqQGjAaQBowGpAaQBqQGqAaoBegGkAasBpQGFAawBiAGmAaYBpQGrAaYBqwGsAa0BpwGPAa0BrgGnAacBrgGoAXYBqAGuAXYBrgGhAaIBrwGpAaoBqQGvAaoBrwGwAbABegGqAbEBqwGFAbIBiAGsAawBqwGxAawBsQGyAbMBrQGPAbMBtAGtAa0BtAGuAaEBrgG0AaIBXwG1AaIBtgGvAbABrwG2AbABtgG3AbcBegGwAT8BcgG4AbkBsQGFAboBiAGyAbIBsQG5AbIBuQG6AY8BdwGdAbsBswGPAbsBvAGzAbMBvAG0AaEBtAG8AaIBvQG2AbcBtgG9AbcBvQG+Ab4BegG3AUABPwG4Ab8BuQGFAcABiAG6AboBuQG/AboBvwHAAcEBMgDCAcMBuwGPAcMBxAG7AbsBxAG8AaEBvAHEAaIBxQG9Ab4BvQHFAb4BxQHGAcYBegG+AccBvwGFAcgBiAHAAcABvwHHAcABxwHIAckBwwGPAckBygHDAcMBygHEAaEBxAHKAaIBywHFAcYBxQHLAcYBywHMAcwBegHGAc0BSQHOAc8BxwGFAdABiAHIAcgBxwHPAcgBzwHQAdEByQGPAdEB0gHJAckB0gHKAaEBygHSAaIB0wHLAcwBywHTAcwB0wHUAdQBegHMAdUBzwGFAdYBiAHQAdABzwHVAdAB1QHWAY8B1wHRAdEB1wHSAaEB0gHXAbUB2AGiAaIB2AHTAdQB0wHYAdQB2AHZAdkBegHUAdoB1QGFAdsBiAHWAdYB1QHaAdYB2gHbAY8B3AHXAaEB1wHcAbUB3QHYAdkB2AHdAdkB3QF6Ad4B2gGFAd8BiAHbAdsB2gHeAdsB3gHfAaEB3AF9AbUB4AHdAXoB3QHgAUkBzQGFAeEB3gGFAeIBiAHfAd8B3gHhAd8B4QHiAY8BnQHcAX0B3AGdAXIB4wG4AeQB4QGFAeUBiAHiAeIB4QHkAeIB5AHlAbgB4wF9Ac0B5AGFAeYB5AHNAecB6AHlAeUB6AGIAeUB5AHmAeUB5gHnAekBiAHoAeoB5gHNAesB6AHnAecB5gHqAecB6gHrAewB6gHNAe0B6AHrAesB6gHsAesB7AHtAe4B7wFAAfAB7AHNAfEB6AHtAe0B7AHwAe0B8AHxAfIB8AHNAfMB6AHxAfEB8AHyAfEB8gHzAfQB8gHNAfMB8gH0AfMB9AHoAegB9AHNAfUB7gFAAegBzQHpAcUARwHpAQMASwH2AX0BnQG4AfUBQAG4AU0AxgB1ARIAVwEJAe4BwQHvAfcB+AH5AfgB+gH5AfsB7gH1AfkB+gH8AQ4A/QFLAQcB/QEOAP4B/wEAAgAC/wEBAv4BAAL6AQACAQICAgICAQIDAgACAgL6AQICAwIEAgQCAwIFAgICBAL6AQQCBQIGAgYCBQIHAgQCBgL6AQYCBwIIAggCBwIJAgYCCAL6AQgCCQIKAgoCCQILAggCCgL6AQoCCwIMAgwCCwINAgoCDAL6AQwCDQIOAg4CDQIPAgwCDgL6AQ4CDwIQAhACDwIRAg4CEAL6ARACEQISAhICEQITAhACEgL6ARICEwIUAhQCEwIVAhICFAL6ARQCFQIWAhYCFQIXAhQCFgL6ARYCFwIYAhgCFwIZAhYC/AH6ARYCGAL8ARgCGQIaAhoCGQIbAhgCGgL8ARoCGwIcAhwCGwIdAhoCHAL8ARwCHQIeAh4CHQIfAhwCHgL8AR4CHwIgAiACHwIhAh4CIAL8ASACIQIiAiICIQIjAiACIgL8ASICIwIkAiQCIwIlAiICJAL8ASQCJQImAiYCJQInAiQCJgL8ASYCJwIoAigCJwIpAiYCKAL8ASgCKQIqAioCKQIrAigCKgL8ASoCKwIsAiwCKwItAioCLAL8ASwCLQIuAi4CLQIvAiwCLgL8AS4CLwIwAjACLwIxAi4CMgL8AS4CMAIyAjACMQIzAjMCMQI0AjACMwIyAjMCNAI1AjUCNAI2AjMCNQIyAjUCNgI3AjcCNgI4AjUCNwIyAjcCOAI5AjkCOAI6AjcCOQIyAjkCOgI7AjsCOgI8AjkCOwIyAjIC+QH8ATsCPAI9Aj0CPAI+AjsCPQIyAj0CPgI/Aj8CPgJAAj0CPwIyAj8CQAJBAkECQAJCAj8C+QEyAj8CQQL5AUECQgJDAkMCQgJEAkECQwL5AUMCRAJFAkUCRAJGAkMCRQL5AUUCRgJHAkcCRgJIAkUCRwL5AUcCSAJJAkkCSAJKAkcCSQL5AUkCSgJLAksCSgJMAkkCSwL5AUsCTAJNAk0CTAJOAksCTQL5AU0CTgJPAk8CTgJQAk0CTwL5AU8CUAJRAlECUAJSAk8CUQL5AVECUgJTAlMCUgJUAlECUwL5AVMCVAJVAlUCVAJWAlMCVQL5AVUCVgJXAlcCVgJYAlUCVwL5AVcCWAJZAlkCWAJaAlcCWQL5AVkCWgJbAlsCWgJcAlkCWwL5AVsCXAJdAl0CXAJeAlsCXQL5AV0CXgJfAl8CXgJgAl0CXwL5AV8CYAJhAmECYAJiAl8C9wH5AV8CYQL3AWECYgJjAmMCYgJkAmECYwL3AWMCZAJlAmUCZAJmAmMCZQL3AWUCZgJnAmcCZgJoAmUCZwL3AWcCaAJpAmkCaAJqAmcCaQL3AWkCagJrAmsCagJsAmkCawL3AWsCbAJtAm0CbAJuAmsCbQL3AW0CbgJvAm8CbgJwAm0CbwL3AW8CcAJxAnECcAJyAm8CcwL3AW8CcQJzAnECcgJ0AnQCcgJ1AnECdAJzAnQCdQJ2AnYCdQJ3AnQCdgJzAnYCdwJ4AngCdwJ5AnYCeAJzAngCeQJ6AnoCeQJ7AngCegJzAnMC+AH3AXoCewJ8AnwCewJ9AnoCfAJzAnwCfQJ+An4CfQJ/AnwCfgJzAn4CfwKAAoACfwKBAn4CgAJzAoACgQKCAoICgQKDAoACggJzAoICgwKEAoQCgwKFAoIChAJzAoQChQKGAoYChQKHAoQChgJzAoYChwKIAogChwKJAoYCiAJzAogCiQKKAooCiQKLAogCigJzAooCiwKMAowCiwKNAooCjAJzAowCjQKOAo4CjQKPAowCjgJzAo4CjwKQApACjwKRAo4CkAJzApACkQKSApICkQKTApAC+AFzApACkgL4AZICkwKUApQCkwKVApIClAL4AZQClQKWApYClQKXApQClgL4AZYClwKYApgClwKZApYCmAL4AZgCmQKaApoCmQKbApgCmgL4AZoCmwKcApwCmwKdApoCnAL4AZwCnQKeAp4CnQKfApwCngL4AZ4CnwKgAqACnwKhAp4CoAL4AaACoQKiAqICoQKjAqACpAL4AaACogKkAqICowKlAqUCowKmAqICpQKkAqUCpgKnAqcCpgKoAqUCpwKkAqcCqAKpAqkCqAKqAqcCqQKkAqkCqgKrAqsCqgKsAqkCqwKkAqsCrAKtAq0CrAKuAqsCrQKkAq0CrgKvAq8CrgKwAq0CrwKkAq8CsAKxArECsAKyAq8CsQKkArECsgKzArMCsgK0ArECswKkArMCtAK1ArUCtAK2ArMCtQKkArUCtgK3ArcCtgK4ArUCtwKkArcCuAK5ArkCuAK6ArcCuQKkArkCugK7ArsCugK8ArkCuwKkArsCvAK9Ar0CvAK+ArsCvQKkAr0CvgK/Ar8CvgLAAr0CvwKkAr8CwALBAsECwALCAr8CwQKkAsECwgLDAsMCwgLEAsECxQKkAsECwwLFAsMCxALGAsYCxALHAsMCxgLFAsYCxwLIAsgCxwLJAsYCyALFAsgCyQLKAsoCyQLLAsgCygLFAsoCywLMAswCywLNAsoCzALFAswCzQLOAs4CzQLPAswCzgLFAs4CzwLQAtACzwLRAs4C0ALFAtAC0QLSAtIC0QLTAtAC0gLFAtIC0wLFAu4B1ALBAZ0B1QK4AdYC1QKdAdcC/wH+AdcCAQL/AdcCAwIBAtcCBQIDAtcCBwIFAtcCCQIHAtcCCwIJAtcCDQILAtcCDwINAtcCEQIPAtcCEwIRAtcCFQITAtcCFwIVAtcCGQIXAtcCGwIZAtcCHQIbAtcCHwIdAtcCIQIfAtcCIwIhAtcCJQIjAtcCJwIlAtgCKQInAtgCJwLXAtgCKwIpAtgCLQIrAtgCLwItAtgCMQIvAtgCNAIxAtgCNgI0AtgCOAI2AtgCOgI4AtgCPAI6AtgCPgI8AtgCQAI+AtkCQgJAAtkCQALYAtkCRAJCAtkCRgJEAtkCSAJGAtkCSgJIAtkCTAJKAtoCTgJMAtoCTALZAtoCUAJOAtoCUgJQAtoCVAJSAtoCVgJUAtoCWAJWAtsCWgJYAtsCWALaAtsCXAJaAtsCXgJcAtsCYAJeAtsCYgJgAtsCZAJiAtwCZgJkAtwCZALbAtwCaAJmAtwCagJoAtwCbAJqAtwCbgJsAtwCcAJuAt0CcgJwAt0CcALcAt0CdQJyAt0CdwJ1At0CeQJ3At0CewJ5At0CfQJ7At4CfwJ9At4CfQLdAt4CgQJ/At4CgwKBAt4ChQKDAt4ChwKFAt4CiQKHAt8CiwKJAt8CiQLeAt8CjQKLAt8CjwKNAt8CkQKPAt8CkwKRAt8ClQKTAuAClwKVAuAClQLfAuACmQKXAuACmwKZAuACnQKbAuACnwKdAuACoQKfAuACowKhAuACpgKjAuACqAKmAuACqgKoAuACrAKqAuACrgKsAuECsAKuAuECrgLgAuECsgKwAuECtAKyAuECtgK0AuECuAK2AuECugK4AuECvAK6AuECvgK8AuECwAK+AuECwgLAAuECxALCAuECxwLEAuICyQLHAuICxwLhAuICywLJAuICzQLLAuICzwLNAuIC0QLPAuIC0wLRAr0A4wLkAr0A5QLjAr0A5gIHAeQC5gK9AJwB5QK9AEsB5wL2AeQC6ALmAuQC6QLoAuQC6gLpAuMC6gLkAuMC6wLqAuMC7ALrAuMC7QLsAuMC5QLtAu4C7wLwAu4C8QLvApwB8gLlApwB8wLyAksB/QH0AvQC/QH1AtkC2ALaAtoC2ALbAtsC2AL2AtsC9gL3AtsC9wL4AtsC+AL5AtsC+QLcAtwC+QL6AtwC+gL7AtwC+wL8AtwC/AL9AtwC/QL+AtwC/gL/AtwC/wLdAt0C/wIAA90CAAMBA90CAQMCA90CAgMDA90CAwMEA90CBAMFA90CBQPeAt4CBQMGA94CBgMHA94CBwMIA94CCAMJA94CCQMKA94CCgMLA94CCwPfAt8CCwMMA98CDAMNA98CDQMOA98CDgMPA98CDwMQA98CEAMRA98CEQPgAuACEQMSA+ACEgMTA+ACEwMUAxUDFgMXAxgDGQMaAxsDGQMYAxwDGQMbAxwDHQMZAxkDHQMaAx4DHQMcAx4DHwMdAx0DHwMaAyADIQMfAyADHwMeAx8DIQMaAyIDIQMgAyIDIwMhAyQDJQMmAycDKAMpAyIDKgMjAygDKwMpA+4CKgMiA+4CLAMqAysDLQMpA/ACLAPuAvACLgMsAy0DLwMpA+8CLgPwAjADKQMvAzEDKQMwAzIDKQMxAzMDxQDpAU0ANAM9ATUDNgM3AzgDOQM6AzgDOgM1AzUDOgM2AzYDOgM5AzUDOwM4AzwD9gLYAjwD9wL2AjwD+AL3Aj0D+QL4Aj0D+AI8AzwDPgM9Az4D+gL5Aj4D+QI9AzwDPwM+Az8D+wL6Aj8D+gI+AzwDQAM/A0AD/AL7AkAD+wI/AzwDQQNAA0ED/QL8AkED/AJAAzwDQgNBAzwDQwNCA0ID/gL9AkID/QJBA0MDRANCA0QD/wL+AkQD/gJCA0MDRQNEA0UDAAP/AkUD/wJEA0MDRgNFA0YDAQMAA0YDAANFA0MDRwNGA0cDAgMBA0cDAQNGA0MDSANHA0gDAwMCA0gDAgNHA0MDSQNIA0kDBAMDA0kDAwNIA0MDSgNJA0oDBQMEA0oDBANJA0MDSwNKA0sDBgMFA0sDBQNKA0MDTANLA0wDBwMGA0wDBgNLA0MDTQNMA00DCAMHA00DBwNMA0MDTgNNA04DCQMIA04DCANNA0MDTwNOA08DCgMJA08DCQNOA0MDUANPA1ADCwMKA1ADCgNPA0MDUQNQA1EDDAMLA1EDCwNQA0MDUgNRA1IDDQMMA1IDDANRA0MDUwNSA0MDVANTA1MDDgMNA1MDDQNSA1QDVQNTA1UDDwMOA1UDDgNTA1QDVgNVA1YDEAMPA1YDDwNVA1QDVwNWA1cDEQMQA1cDEANWA1QDWANXA1gDEgMRA1gDEQNXA1QDWQNYA1kDEwMSA1kDEgNYA1QDWgNZA1oDFAMTA1oDEwNZA1QDWwNaA1sD4AIUA1sDFANaA1QDXANbA1wD4AJbA1QD4QJcA+EC4AJcA+IC4QJUA10DwQFeA9MC4gJfAyUDYAMmA3UBxQAzAzYDYQM3AzgDYgM5AzYDOQNhA2EDOQNiAzgDOwNiA2MDSwH0AmEDYgM3A1QDQwM8A2QDTQEJAWQDXgFNAdYCnQFlAxcDFgNmA2cD2ALXAmgDJQPzAgcBaQP9ATwD2AJnA2oDwQFdAxoDawNsA00AdQFtA2cDbgNvA/0BcANxA00AbQM0AzcDYgNyA1cBZAMJAWcDVAM8A2cDbwNzA3IDYgN0A3UDdgN3A3gDGgN5A2wDegN7A2gDYAMlA1cBfANkAzMDbQN1AWkDBwFdA3YDVANnA3oDawNUA30DcwNvA3oDbANrA2sDfgNUA0sBYwPnAjMDfwNtA3cDdgNnA34DawOAAyYDgQOCAyYDgwOBA4QDhQOBA4YDawOHA4gDiQOEA4EDiAOEA4MDiAOBA4QDiQOFA3gDigOLA3gDgAOKA4YDgANrA4ADhgOMA4oDgAOMA4oDjAOLA4ADeAN5A4ADeQN+A3MDdwNnAw=="};var yn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ge=(i,t,e)=>i+(t-i)*e,eA=i=>(i=yn(i),i*i*(3-2*i)),Pc=7,ce=()=>(Pc=Pc*16807%2147483647)/2147483647;window.makeWorld=async function(i,t,e){let n=matchMedia("(pointer:coarse)").matches,s=new dr({canvas:i,antialias:!n||devicePixelRatio<2.5,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Ha,s.toneMapping=Oa,s.toneMappingExposure=1;let r=new gr,o=new Le(42,1,2,3600);r.fog=new fr("#d9608c",150,620);let a=G=>{let N=[];for(let k=0;k<G.length;k+=2)N.push([G[k],G[k+1]]);return N},A=a(t.r),c=[];{let G=0;for(let N=1;N<A.length;N++){let[k,J]=[A[N-1],A[N]],p=Math.hypot(J[0]-k[0],J[1]-k[1]),Q=G;for(;Q<p;Q+=1)c.push([k[0]+(J[0]-k[0])*Q/p,k[1]+(J[1]-k[1])*Q/p]);G=Q-p}}let l=(G,N)=>{let k=Math.ceil(N*2.6),J=[];for(let p=-k;p<=k;p++)J.push(Math.exp(-p*p/2/N/N));return G.map((p,Q)=>{let I=G[0].map(()=>0),b=0;for(let y=-k;y<=k;y++){let P=Q+y;if(P<0||P>=G.length)continue;let q=J[y+k];b+=q;for(let X=0;X<I.length;X++)I[X]+=G[P][X]*q}return I.map(y=>y/b)})},h=l(c,5.5),u=h.length,f=[];{let G=0;for(let N=0;N<u;N++){let k=h[Math.max(0,N-1)],J=h[Math.min(u-1,N+1)],p=Math.atan2(J[0]-k[0],J[1]-k[1]);for(;p-G>Math.PI;)p-=2*Math.PI;for(;p-G<-Math.PI;)p+=2*Math.PI;G=p,f.push([p])}}let m=l(f,3),C=l(f,17),g=(G,N)=>{let k=yn(N,0,u-1.001),J=k|0,p=k-J;return G[J].map((Q,I)=>Q+(G[J+1][I]-Q)*p)},d=l(f.map((G,N)=>{let k=f[Math.max(0,N-9)][0],J=f[Math.min(u-1,N+9)][0];return[Ge(54,23,eA(Math.abs(J-k)*1.25))]}),20),v=l(f.map((G,N)=>{let k=f[Math.max(0,N-9)][0],J=f[Math.min(u-1,N+9)][0];return[Math.abs(J-k)>.5?1:0]}),34).map(G=>[eA(G[0]*2.6)]),M=(G,N=0)=>new R(G[0],N,-G[1]),E=new R(-.72,.4,.52).normalize(),L=new Dr("#ffbd86",3.1);L.castShadow=!0,L.shadow.mapSize.set(n?1024:2048,n?1024:2048);let S=135;Object.assign(L.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:10,far:700}),L.shadow.bias=-6e-4,L.shadow.normalBias=.6,r.add(L,L.target,new vr("#d8b8ff","#a8607e",1.75));let T=new ue(new ci(3e3,32,20),new Ne({side:be,depthWrite:!1,fog:!1,uniforms:{sd:{value:E}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 sd;void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(vec3(1.,.56,.32),vec3(.93,.27,.50),smoothstep(-.02,.16,h));c=mix(c,vec3(.46,.12,.56),smoothstep(.12,.42,h));c=mix(c,vec3(.13,.04,.33),smoothstep(.36,.85,h));vec3 s=normalize(vec3(sd.x,.09,sd.z));float a=max(0.,dot(n,s));c+=vec3(1.,.62,.28)*pow(a,14.)*.55+vec3(1.,.86,.6)*smoothstep(.9985,.9991,a);gl_FragColor=vec4(c,1.);}"}));T.renderOrder=-20,r.add(T);let U=(G,N,k,J={})=>{let p=new ue(G,new cn({color:N,depthWrite:!1,depthTest:!1,...J}));return p.renderOrder=k,p.receiveShadow=!0,p.frustumCulled=!1,r.add(p),p},x=new Dn(5200,5200).rotateX(-Math.PI/2);U(x,"#9c6cb8",-19);let B=G=>{let N=[],k=[];for(let p of G){if(p.length<3)continue;let Q=p.map(y=>new Mt(y[0],y[1])),I=N.length/3;Oi.isClockWise(Q)&&Q.reverse();let b;try{b=Oi.triangulateShape(Q,[])}catch{continue}Q.forEach(y=>N.push(y.x,0,-y.y)),b.forEach(y=>k.push(I+y[0],I+y[1],I+y[2]))}let J=new fe;return J.setAttribute("position",new Kt(N,3)),J.setIndex(k),J.computeVertexNormals(),J},_={value:0};U(B(t.g.map(a)),"#5cae7e",-18);let Y=U(B(t.s.map(a)),"#2a7fc0",-17);Y.material.onBeforeCompile=G=>{G.uniforms.wt=_,G.vertexShader=`varying vec3 vw;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vw=(modelMatrix*vec4(position,1.)).xyz;`),G.fragmentShader=`varying vec3 vw;uniform float wt;
`+G.fragmentShader.replace("#include <dithering_fragment>","float w=sin(vw.x*.35+wt*1.3+sin(vw.z*.21+wt))*sin(vw.z*.5-wt*.9+sin(vw.x*.17));gl_FragColor.rgb+=vec3(1.,.55,.45)*smoothstep(.55,1.,w)*.5;")};let z=(G,N)=>{let k=[],J=[];for(let I of G){let b=a(I.slice(1)),y=I[0]/2+N;for(let P=1;P<b.length;P++){let q=b[P-1],X=b[P],rt=Math.hypot(X[0]-q[0],X[1]-q[1]);if(rt<.3)continue;let et=(X[0]-q[0])/rt*y,dt=(X[1]-q[1])/rt*y,ct=k.length/3;k.push(q[0]-dt,0,-(q[1]+et),q[0]+dt,0,-(q[1]-et),X[0]+dt,0,-(X[1]-et),X[0]-dt,0,-(X[1]+et)),J.push(ct,ct+1,ct+2,ct,ct+2,ct+3)}for(let P of b){let q=k.length/3;k.push(P[0],0,-P[1]);for(let X=0;X<10;X++){let rt=X/10*2*Math.PI;k.push(P[0]+Math.cos(rt)*y,0,-(P[1]+Math.sin(rt)*y)),J.push(q,q+1+X,q+1+(X+1)%10)}}}let p=new fe;p.setAttribute("position",new Kt(k,3)),p.setIndex(J);let Q=new Float32Array(k.length);for(let I=1;I<Q.length;I+=3)Q[I]=1;return p.setAttribute("normal",new we(Q,3)),p},W=t.w.concat([[13,...t.r]]);U(z(W,2.6),"#d9b3e0",-16),U(z(W,2.2),"#a581bd",-15),U(z(W,0),"#55467c",-14);{let G=[],N=[],k=(Q,I,b,y)=>{let P=g(h,Q),q=g(h,I),X=g(m,Q)[0],rt=g(m,I)[0],et=G.length/3;for(let[dt,ct,Pt]of[[P,X,b],[P,X,y],[q,rt,y],[q,rt,b]])G.push(dt[0]+Math.cos(ct)*Pt,0,-(dt[1]-Math.sin(ct)*Pt));N.push(et,et+1,et+2,et,et+2,et+3)};for(let Q=4;Q<u-6;Q+=9)k(Q,Q+4,-3.2,-2.9);for(let Q of[424,456,888,918,1180,1330,1560,260,620,760])for(let I=-6;I<6;I++)k(Q,Q+3.4,I*1.08,I*1.08+.6);let J=new fe;J.setAttribute("position",new Kt(G,3)),J.setIndex(N);let p=new Float32Array(G.length);for(let Q=1;Q<p.length;Q+=3)p[Q]=1;J.setAttribute("normal",new we(p,3)),U(J,"#f3e4ff",-13,{side:ze})}let st={s0:{value:0},wt:_};{let G=[],N=[],k=[];for(let Q=0;Q<u;Q+=2){let I=h[Q],b=m[Q][0];for(let P of[-1,1])G.push(I[0]+Math.cos(b)*P*2.6,0,-(I[1]-Math.sin(b)*P*2.6)),N.push(Q,P);let y=Q;Q+2<u&&k.push(y,y+1,y+3,y,y+3,y+2)}let J=new fe;J.setAttribute("position",new Kt(G,3)),J.setAttribute("a",new Kt(N,2)),J.setIndex(k);let p=new ue(J,new Ne({uniforms:st,transparent:!0,depthWrite:!1,side:ze,vertexShader:"attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float s0,wt;void main(){float d=v.x-s0,e=abs(v.y);if(d<0.)discard;float body=smoothstep(.62,.5,e),glow=(1.-e)*.4;float w=smoothstep(.0,.9,fract(d/46.-wt*.8))*smoothstep(1.,.92,fract(d/46.-wt*.8));vec3 c=mix(vec3(1.,.42,.12),vec3(1.,.86,.5),w*.9+.15*smoothstep(.4,0.,e));gl_FragColor=vec4(c*1.15,max(body*.96,glow)*smoothstep(360.,210.,d)*smoothstep(0.,7.,d));}"}));p.renderOrder=-12,p.frustumCulled=!1,r.add(p)}let j=[-483,-699],at=[];for(let G of t.b){let N=a(G.slice(1)),k=0;N.forEach((Q,I)=>{let b=N[(I+1)%N.length];k+=Q[0]*b[1]-b[0]*Q[1]}),k<0&&N.reverse();let J=N.reduce((Q,I)=>Q+I[0],0)/N.length,p=N.reduce((Q,I)=>Q+I[1],0)/N.length;Math.hypot(J-j[0],p-j[1])<15||at.push({h:Math.max(8,Math.min(G[0],46)),p:N,x:J,y:p,r:Math.max(...N.map(Q=>Math.hypot(Q[0]-J,Q[1]-p)))})}let V=(G,N,k=0)=>at.some(J=>{if(Math.hypot(J.x-G,J.y-N)>J.r+k)return!1;let p=!1,Q=J.p;for(let I=0,b=Q.length-1;I<Q.length;b=I++){Q[I][1]>N!=Q[b][1]>N&&G<(Q[b][0]-Q[I][0])*(N-Q[I][1])/(Q[b][1]-Q[I][1])+Q[I][0]&&(p=!p);let y=Q[b][0]-Q[I][0],P=Q[b][1]-Q[I][1],q=yn(((G-Q[I][0])*y+(N-Q[I][1])*P)/(y*y+P*P||1));if(Math.hypot(G-Q[I][0]-y*q,N-Q[I][1]-P*q)<k)return!0}return p});{let G=[],N=[],k=[],J=[],p=[],Q=["#f6c9a4","#efb0ac","#e2aed2","#fbdcb8","#cfb0ea","#f3c0c8","#eab893"].map(P=>new Nt(P));for(let P of at){let q=Q[ce()*Q.length|0].clone().multiplyScalar(.78+ce()*.3),X=P.p,rt=Math.round(ce()*90),et=0;for(let Ut=0;Ut<X.length;Ut++){let Rt=X[Ut],Ft=X[(Ut+1)%X.length],ft=Math.hypot(Ft[0]-Rt[0],Ft[1]-Rt[1]);if(ft<.1)continue;let me=(Ft[1]-Rt[1])/ft,qt=-(Ft[0]-Rt[0])/ft,ae=G.length/3;for(let[ge,Ee,qe]of[[Rt,0,et],[Ft,0,et+ft],[Ft,P.h,et+ft],[Rt,P.h,et]])G.push(ge[0],Ee,-ge[1]),N.push(me,0,-qt),k.push(q.r,q.g,q.b),J.push(qe,Ee,rt,P.h);p.push(ae,ae+1,ae+2,ae,ae+2,ae+3),et+=ft}let dt=X.map(Ut=>new Mt(Ut[0],Ut[1])),ct=G.length/3,Pt=Oi.triangulateShape(dt,[]),zt=q.clone().lerp(new Nt("#ffd9c4"),.35);dt.forEach(Ut=>{G.push(Ut.x,P.h,-Ut.y),N.push(0,1,0),k.push(zt.r,zt.g,zt.b),J.push(0,-9,rt,P.h)}),Pt.forEach(Ut=>p.push(ct+Ut[0],ct+Ut[1],ct+Ut[2]));for(let Ut=P.r>26?5:P.r>9?2:0;Ut--;){let Rt=(Ut?.8:2)+ce()*(Ut?1.2:2.2),Ft=1.6+ce()*2,ft=P.x+(ce()-.5)*(Ut?P.r*1.2:5),me=P.y+(ce()-.5)*(Ut?P.r*1.2:5);if(![[0,0],[Rt,Rt],[-Rt,Rt],[Rt,-Rt],[-Rt,-Rt]].every(ge=>V(ft+ge[0],me+ge[1])))continue;let qt=[[ft-Rt,me-Rt],[ft+Rt,me-Rt],[ft+Rt,me+Rt],[ft-Rt,me+Rt]];for(let ge=0;ge<4;ge++){let Ee=qt[ge],qe=qt[(ge+1)%4],Ae=(qe[1]-Ee[1])/(2*Rt),Ve=-(qe[0]-Ee[0])/(2*Rt),Ke=G.length/3;for(let[Ue,rn]of[[Ee,P.h],[qe,P.h],[qe,P.h+Ft],[Ee,P.h+Ft]])G.push(Ue[0],rn,-Ue[1]),N.push(Ae,0,-Ve),k.push(zt.r,zt.g,zt.b),J.push(0,-9,rt,P.h);p.push(Ke,Ke+1,Ke+2,Ke,Ke+2,Ke+3)}let ae=G.length/3;qt.forEach(ge=>{G.push(ge[0],P.h+Ft,-ge[1]),N.push(0,1,0),k.push(1,.8,.7),J.push(0,-9,rt,P.h)}),p.push(ae,ae+1,ae+2,ae,ae+2,ae+3)}}let I=new fe;I.setAttribute("position",new Kt(G,3)),I.setAttribute("normal",new Kt(N,3)),I.setAttribute("color",new Kt(k,3)),I.setAttribute("w4",new Kt(J,4)),I.setIndex(p);let b=new cn({vertexColors:!0});b.onBeforeCompile=P=>{P.vertexShader=`attribute vec4 w4;varying vec4 vq;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vq=w4;`),P.fragmentShader=`varying vec4 vq;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
`+P.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float isw=step(-1.,vq.y);vec2 cell=vec2(vq.x/3.1,(vq.y-1.)/3.4),fc=fract(cell),ic=floor(cell);vec2 aa=fwidth(cell);float near=1.-smoothstep(.25,.6,max(aa.x,aa.y));float win=smoothstep(.24,.24+aa.x+.02,fc.x)*smoothstep(.78,.78-aa.x-.02,fc.x)*smoothstep(.22,.22+aa.y+.02,fc.y)*smoothstep(.80,.80-aa.y-.02,fc.y)*isw*step(1.,vq.y)*step(vq.y,vq.w-.8);float lit=step(.62,hs(ic+floor(vq.z+.5)));
diffuseColor.rgb*=mix(1.,mix(.66,1.06,smoothstep(0.,vq.w,vq.y)),isw);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.12,.34),win*.75*mix(.45,1.,near));float glowW=win*lit*mix(.35,1.,near);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.28)*glowW*.95;`)};let y=new ue(I,b);y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,r.add(y)}let ut=G=>{let N=[],k=[],J=[];for(let[Q,I]of G){let b=Q.index?Q.toNonIndexed():Q,y=new Nt(I),P=b.attributes.position.array,q=b.attributes.normal.array;for(let X=0;X<P.length;X++)N.push(P[X]),k.push(q[X]);for(let X=0;X<P.length/3;X++)J.push(y.r,y.g,y.b)}let p=new fe;return p.setAttribute("position",new Kt(N,3)),p.setAttribute("normal",new Kt(k,3)),p.setAttribute("color",new Kt(J,3)),p},wt=(G,N,k,J=!0)=>{let p=new ai(G,k,N.length),Q=new Ce;return N.forEach((I,b)=>{Q.position.copy(I.p),Q.rotation.set(0,I.r||0,0),Q.scale.setScalar(I.s||1),Q.updateMatrix(),p.setMatrixAt(b,Q.matrix)}),p.castShadow=J,p.receiveShadow=!1,p.frustumCulled=!1,r.add(p),p},Dt=()=>{let G=new cn({vertexColors:!0,side:ze});return G.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},G},Ht=(G,N)=>{let k=g(h,G),J=g(m,G)[0];return[k[0]+Math.cos(J)*N,k[1]-Math.sin(J)*N]},$t=(G,N,k)=>t.w.some(J=>{if(J[0]<6)return!1;let p=J;for(let Q=3;Q<p.length;Q+=2){let I=p[Q-2],b=p[Q-1],y=p[Q]-I,P=p[Q+1]-b,q=yn(((G-I)*y+(N-b)*P)/(y*y+P*P||1));if(Math.hypot(G-I-y*q,N-b-P*q)<J[0]/2-k)return!0}return!1}),tt=(()=>{let G=[];for(let N=0;N<4;N++){let k=new nn(.2-.02*N,.23-.02*N,1.9,6);k.translate(Math.pow(N/3,2)*.5,.95+N*1.85,0),G.push([k,N%2?"#8a5a4e":"#9b685a"])}for(let N=0;N<9;N++){let k=new fe,J=[],p=N/9*6.283+.2,Q=5;for(let b=0;b<Q;b++){let y=X=>{let rt=X/Q,et=rt*3.5,dt=7.5+Math.sin(rt*2.3)*1.15-rt*rt*2.5,ct=.62*Math.sin(Math.PI*yn(rt*.93+.07));return[[Math.cos(p)*et-Math.sin(p)*ct+.5,dt-.25*ct,Math.sin(p)*et+Math.cos(p)*ct],[Math.cos(p)*et+.5,dt+.12,Math.sin(p)*et],[Math.cos(p)*et+Math.sin(p)*ct+.5,dt-.25*ct,Math.sin(p)*et-Math.cos(p)*ct]]},P=y(b),q=y(b+1);for(let[X,rt]of[[0,1],[1,2]])J.push(...P[X],...P[rt],...q[rt],...P[X],...q[rt],...q[X])}k.setAttribute("position",new Kt(J,3)),k.computeVertexNormals();let I=k.attributes.normal.array;for(let b=0;b<I.length;b+=3)I[b+1]<0&&(I[b]*=-1,I[b+1]*=-1,I[b+2]*=-1);G.push([k,N%2?"#6cc07a":"#4fa872"])}return ut(G)})(),At=ut([[new ps(1.7,1).translate(0,3.6,0),"#4d9a6c"],[new ps(1.25,1).translate(.9,4.6,.3),"#62b07a"],[new nn(.18,.24,2.6,6).translate(0,1.3,0),"#7a4d4a"]]),xt=ut([[new nn(.09,.14,6.4,6).translate(0,3.2,0),"#2a1c44"],[new vn(1.7,.1,.1).translate(.8,6.35,0),"#2a1c44"]]),mt=new ci(.34,10,8).translate(1.6,6.15,0),St=[],Lt=[],Gt=[];for(let G=10;G<u-4;G+=1)for(let N of[-1,1]){if(G%17==(N>0?3:11)){let k=Ht(G,N*8.7);!V(...k,1.6)&&!$t(...k,-.4)&&(G%3?St:Lt).push({p:M(k),r:ce()*6,s:.9+ce()*.35})}if(G%34==(N>0?20:3)){let k=Ht(G,N*7.9);!V(...k,.6)&&!$t(...k,-.2)&&Gt.push({p:M(k),r:-g(m,G)[0]+(N>0?Math.PI:0)})}}for(let G of t.g){let N=a(G),k=N.map(P=>P[0]),J=N.map(P=>P[1]),p=Math.min(...k),Q=Math.max(...k),I=Math.min(...J),b=Math.max(...J),y=Math.min(26,(Q-p)*(b-I)/160);for(let P=0;P<y;P++){let q=Ge(p,Q,ce()),X=Ge(I,b,ce()),rt=!1;for(let et=0,dt=N.length-1;et<N.length;dt=et++)N[et][1]>X!=N[dt][1]>X&&q<(N[dt][0]-N[et][0])*(X-N[et][1])/(N[dt][1]-N[et][1])+N[et][0]&&(rt=!rt);rt&&!V(q,X,2)&&!$t(q,X,-1)&&h.every((et,dt)=>dt%6||Math.hypot(et[0]-q,et[1]-X)>9)&&(ce()<.45?St:Lt).push({p:M([q,X]),r:ce()*6,s:.9+ce()*.5})}}wt(tt,St,Dt()),wt(At,Lt,Dt()),wt(xt,Gt,Dt(),!1),wt(mt,Gt,new xn({color:"#ffe2a6"}),!1);let re=(()=>{let G=document.createElement("canvas");G.width=G.height=128;let N=G.getContext("2d"),k=N.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"#fff"),k.addColorStop(.35,"#ffffff70"),k.addColorStop(1,"#ffffff00"),N.fillStyle=k,N.fillRect(0,0,128,128);let J=new ki(G);return J.colorSpace=Se,J})(),Xt=new Dn(12,12).rotateX(-Math.PI/2);{let G=wt(Xt,Gt.map(N=>({p:N.p.clone().add(new R(Math.cos(N.r)*1.8,.04,-Math.sin(N.r)*1.8)),r:0})),new xn({map:re,color:"#ff9d4a",transparent:!0,opacity:.5,blending:ri,depthWrite:!1,fog:!1}),!1);G.renderOrder=-11}let le=(G,N,k,J)=>{let p=new fe;p.setAttribute("position",new Kt(G.flat(),3));let Q=new mr(p,new ls({map:re,size:N,color:k,transparent:!0,opacity:J,blending:ri,depthWrite:!1,fog:!1,sizeAttenuation:!0}));return Q.frustumCulled=!1,Q.renderOrder=5,Q};r.add(le(Gt.map(G=>[G.p.x+Math.cos(G.r)*1.6,6.1,G.p.z-Math.sin(G.r)*1.6]),16,"#ffb45e",.9));{let G=ut([[new nn(8,8.6,27,28).translate(0,13.5,0),"#e8b184"],[new nn(8.5,8.5,1.2,28).translate(0,27.4,0),"#d79a72"],[new vn(7,25,9).translate(10,12.5,0),"#dca377"],...[4,8,12,16,20].map(k=>[new nn(8.62,8.66,.35,28).translate(0,k,0),"#c98a66"])]),N=new ue(G,new cn({vertexColors:!0}));N.position.copy(M(j)),N.castShadow=!0,r.add(N)}let H=[];for(let[G,N,k,J,p]of[[-930,-1040,250,.42,.3],[-1035,-1e3,215,-.4,2.2],[-1010,-1120,225,.36,4.1]]){let Q=[],I=[],b=[];for(let rt=0;rt<=26;rt++){let et=rt/26,dt=30*Math.pow(Math.cos(et*Math.PI*.5),.62)*(1+.32*Math.sin(et*Math.PI)),ct=Math.pow(et,2.1)*J*62;for(let Pt=0;Pt<=20;Pt++){let zt=Pt/20*2*Math.PI;Q.push(Math.cos(zt)*dt+ct,et*k,Math.sin(zt)*dt*.62),I.push(Pt/20,et)}}for(let rt=0;rt<26;rt++)for(let et=0;et<20;et++){let dt=rt*21+et;b.push(dt,dt+20+1,dt+1,dt+1,dt+20+1,dt+20+2)}let q=new fe;q.setAttribute("position",new Kt(Q,3)),q.setAttribute("uv",new Kt(I,2)),q.setIndex(b),q.computeVertexNormals();let X=new ue(q,new Ne({uniforms:{wt:_,sd:{value:E}},vertexShader:"varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 n;uniform float wt;uniform vec3 sd;void main(){float l=.5+.5*dot(normalize(n),sd);vec3 c=mix(vec3(.45,.13,.42),vec3(1.,.52,.42),l);float f=sin(u.x*38.+sin(u.y*9.-wt*2.2)*2.)*.5+.5,r=smoothstep(.0,1.,fract(u.y*1.3-wt*.16+.12*sin(u.x*19.+wt)));c+=vec3(1.,.38,.10)*r*(.35+.4*f);c*=.86+.14*step(.25,fract(u.y*44.));c=mix(vec3(.90,.36,.50),c,smoothstep(-.05,.35,u.y)*.85);gl_FragColor=vec4(c,1.);}"}));X.position.set(G,0,-N),X.rotation.y=p,r.add(X),H.push(X)}let Te=G=>{let N=Uint8Array.from(atob(Gc[G]),q=>q.charCodeAt(0)).buffer,k=new Uint32Array(N,0,2),J=8,p=new Int16Array(N,J,k[0]*3);J+=k[0]*6,J%4&&(J+=2);let Q=new Int8Array(N,J,k[0]*4);J+=k[0]*4;let I=new Uint16Array(N,J,k[0]*2);J+=k[0]*4;let b=new Uint16Array(N,J,k[1]),y=new fe,P=new Float32Array(p.length);for(let q=0;q<P.length;q++)P[q]=p[q]/1e4;return y.setAttribute("position",new we(P,3)),y.setAttribute("normal",new we(Q,4,!0)),y.setAttribute("uv",new we(I,2,!0)),y.setIndex(new we(b,1)),y},Wt=new Qr,Vt=async(G,N=1)=>{let k=await Wt.loadAsync(e+G);return N&&(k.colorSpace=Se),k.anisotropy=4,k},[Tt,oe,bt,D,w]=await Promise.all([Te("car"),Te("car_s"),Vt("car.webp"),Vt("car_w.webp"),Vt("car_e.webp")]),O=(()=>{let G=document.createElement("canvas");G.width=128,G.height=64;let N=G.getContext("2d"),k=N.createLinearGradient(0,0,0,64);k.addColorStop(0,"#4a2a90"),k.addColorStop(.38,"#d86aa0"),k.addColorStop(.49,"#ffd9a8"),k.addColorStop(.52,"#6a3a80"),k.addColorStop(1,"#241040"),N.fillStyle=k,N.fillRect(0,0,128,64),N.fillStyle="#fff6e0",N.fillRect(20,20,14,9),N.fillRect(70,8,30,4);let J=new ki(G);J.mapping=os,J.colorSpace=Se;let p=new Hi(s),Q=p.fromEquirectangular(J).texture;return p.dispose(),Q})(),it=G=>ut([[new nn(G,G,.29,22).rotateZ(Math.PI/2),"#15101f"],[new nn(G*.68,G*.68,.31,16).rotateZ(Math.PI/2),"#3a3448"],...[0,1,2,3,4].map(N=>[new vn(.33,G*1.25,.055).rotateX(N*Math.PI/5),"#d9d4e4"])]),nt=new En,Z=new ue(Tt,new ms({map:bt,emissiveMap:w,emissive:"#fff",emissiveIntensity:2.6,metalness:.1,roughness:.38,envMap:O,envMapIntensity:.75}));Z.castShadow=!0,nt.add(Z);let vt=[],Et=it(.355),Bt=new cn({vertexColors:!0});for(let G of[-.86,.86])for(let N of[1.26,-1.4]){let k=new En,J=new ue(Et,Bt);k.position.set(G,.355,N),k.add(J),nt.add(k),vt.push([k,J,N<0])}let jt=2.05;nt.scale.setScalar(jt),nt.add(le([[-.68,.83,2.36],[.68,.83,2.36]],9,"#ff2a3a",.9)),r.add(nt);let ot=new ue(new Dn(1,1).rotateX(-Math.PI/2),new xn({map:re,color:"#ffa24d",transparent:!0,opacity:.75,blending:ri,depthWrite:!1,fog:!1}));ot.scale.set(26,1,30),ot.renderOrder=-10,r.add(ot);let Qt=(()=>{let G=document.createElement("canvas");G.width=64,G.height=128;let N=G.getContext("2d"),k=N.createImageData(64,128);for(let J=0;J<128;J++)for(let p=0;p<64;p++){let Q=1-J/127,I=.1+Q*.36,b=Math.abs(p/63-.5)/I,y=yn(1-b*b)*(1-Q)**1.4*(Q<.04?Q/.04:1),P=(J*64+p)*4;k.data[P]=255,k.data[P+1]=232,k.data[P+2]=184,k.data[P+3]=y*255}return N.putImageData(k,0,0),new ki(G)})(),yt=new ue(new Dn(20,34).rotateX(-Math.PI/2).translate(0,.05,-21.5),new xn({map:Qt,transparent:!0,opacity:.55,blending:ri,depthWrite:!1,fog:!1}));yt.renderOrder=-9,r.add(yt);let _t=[],Ct=["#7fd3ff","#ffffff","#c9b8ff","#ff8fb0","#ffe08a","#9fe3c4"];for(let G=0;G<13;G++)_t.push({s:60+G*128,o:G%4==3?3.4:-5.6,d:G%4==3?1:-1,v:9+ce()*4});let Ot=new ai(oe,new ms({map:D,emissiveMap:w,emissive:"#fff",emissiveIntensity:1.6,metalness:.2,roughness:.4,envMap:O}),_t.length);_t.forEach((G,N)=>Ot.setColorAt(N,new Nt(Ct[N%Ct.length]))),Ot.castShadow=!0,Ot.frustumCulled=!1,r.add(Ot);let kt="#f2c09a",ee=n?90:150,F=["#ff6f61","#ffd166","#5ad1c8","#f7f3ff","#7aa2ff","#ff9ecb","#8be28b","#ffb14a"],pt=(()=>{let G=[[new us(.24,.42,3,8).translate(0,1.12,0),"#ffffff"],[new ci(.21,10,8).translate(0,1.78,0),"#ffffff"],[new ci(.225,10,6,0,6.3,0,1.5).translate(0,1.82,.02),"#ffffff"]],N=ut(G),k=N.attributes.position.count,J=new Float32Array(k),p=G[0][0].toNonIndexed().attributes.position.count,Q=p+G[1][0].toNonIndexed().attributes.position.count;for(let I=0;I<k;I++)J[I]=I<p?0:I<Q?1:2;return N.setAttribute("part",new we(J,1)),N})(),K=new cn;K.onBeforeCompile=G=>{G.vertexShader=`attribute float part;varying float vp;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vp=part;`),G.fragmentShader=`varying float vp;
`+G.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vp>1.5)diffuseColor.rgb=vec3(.16,.09,.12);else if(vp>.5)diffuseColor.rgb=vec3(.92,.62,.45);`)};let $=new ai(pt,K,ee),lt=new ai(new us(.095,.55,2,6).translate(0,-.36,0),new cn,ee*4);$.castShadow=lt.castShadow=!0,$.frustumCulled=lt.frustumCulled=!1,r.add($,lt);let ht=[];for(let G=0;ht.length<ee&&G<9e3;G++){let N=20+ce()*(u-40),k=ce()<.5?-1:1,J=k*(9.6+ce()*1.5);if([-12,-6,0,6,12].some(Q=>{let I=Ht(yn(N+Q,0,u-2),J);return V(...I,.3)||$t(...I,.1)}))continue;let p=ce()<.3;for(let Q=0;Q<(p?2:1)&&ht.length<ee;Q++)ht.push({s:N,o:J+k*Q*.75*-1,d:p&&ht.at(-1)&&Q?ht.at(-1).d:ce()<.5?-1:1,v:1.1+ce()*.7,f:ce()*6,z:.95+ce()*.25})}{let G=new Nt;ht.forEach((N,k)=>{$.setColorAt(k,G.set(F[ce()*F.length|0]));let J=G.clone();lt.setColorAt(k*4,J.set(k%3?"#2b2350":"#4a3a78")),lt.setColorAt(k*4+1,J),lt.setColorAt(k*4+2,J.set(kt)),lt.setColorAt(k*4+3,J)})}let It=new Ce,ie=new Ce,xe=new ne,te=new ne().makeScale(0,0,0);function He(G,N){for(let k=0;k<ht.length;k++){let J=ht[k],p=28,Q=(J.v*G+J.f*9)%(2*p),I=Q<p?Q:2*p-Q,b=(Q<p?1:-1)*J.d,y=yn(J.s+J.d*(I-p/2),1,u-2);if(y<N-70||y>N+300){$.setMatrixAt(k,te);for(let et=0;et<4;et++)lt.setMatrixAt(k*4+et,te);continue}let P=Ht(y,J.o),q=g(m,y)[0]+(b<0?Math.PI:0),X=G*J.v*4.6+J.f;It.position.set(P[0],Math.abs(Math.sin(X))*.07,-P[1]),It.rotation.set(0,-q,0),It.scale.setScalar(1.4*J.z),It.updateMatrix(),$.setMatrixAt(k,It.matrix);let rt=Math.sin(X)*.62;for(let et=0;et<4;et++)ie.position.set((et%2?1:-1)*(et<2?.12:.33),et<2?.86:1.42,0),ie.rotation.set((et==0||et==3?1:-1)*rt*(et<2?1:.8),0,et<2?0:et%2?.12:-.12),ie.scale.setScalar(et<2?1:.86),ie.updateMatrix(),lt.setMatrixAt(k*4+et,xe.multiplyMatrices(It.matrix,ie.matrix))}$.instanceMatrix.needsUpdate=lt.instanceMatrix.needsUpdate=!0}let _e=0,In=0,ui=Math.min(n?1.75:1.5,devicePixelRatio||1),Ye=0,zn=0,Jn=0,qi=new R,Yn=new R,Vi=new R,qn=()=>{let G=i.clientWidth,N=i.clientHeight;(G!=_e||N!=In)&&(_e=G,In=N,s.setPixelRatio(ui),s.setSize(G,N,!1))},Cs={len:u,END:u-60,speed:G=>g(d,G)[0],pose:G=>({car:g(m,G)[0],cam:g(C,G+4)[0]}),draw(G,N,k,J,p,Q=0){qn();let I=k;k=k+(1-k)*g(v,G)[0]*.92,_.value=N,st.s0.value=G+5.5;let b=g(h,G),y=g(m,G)[0],P=g(C,G+4)[0]+Q;nt.position.set(b[0]+Math.cos(y)*1.4,.02+Math.sin(N*9)*.012,-(b[1]-Math.sin(y)*1.4));let q=g(m,G+5)[0]-g(m,G-3)[0];nt.rotation.set(0,-y-q*.12,q*.05);for(let[Rt,Ft,ft]of vt)Ft.rotation.x=-G/.355/jt*1.4,Rt.rotation.y=ft?-yn(q*1.1,-.5,.5):0;ot.position.set(nt.position.x,0,nt.position.z),yt.position.copy(nt.position).setY(0),yt.rotation.y=-y;let X=g(h,Math.max(0,G-30)),rt=Ge(30,58,k),et=Ge(11.5,66,k);Vi.set(b[0]-Math.sin(P)*rt,et,-(b[1]-Math.cos(P)*rt)),qi.set(X[0]+Math.cos(P)*Ge(3,0,k),et,-(X[1]-Math.sin(P)*Ge(3,0,k))).lerp(Vi,eA(k*1.3)*.999+(Q?.001:0)),o.position.copy(qi);let dt=Ge(26,I>.5?Ge(17,8,I*2-1):17,k);Yn.set(b[0]+Math.sin(P)*dt,Ge(5.5,0,k),-(b[1]+Math.cos(P)*dt)),o.up.set(0,1,0),o.lookAt(Yn),o.fov=Ge(44,46,k),o.aspect=J.w/J.h,o.aspect<.8&&k<.5&&(o.fov=Ge(58,46,k*2)),o.setViewOffset(J.w,J.h,-J.x,-J.y,_e,In),o.updateProjectionMatrix(),r.fog.near=Ge(190,150,k),r.fog.far=Ge(760,520,k),T.position.copy(o.position);let ct=b[0]+Math.sin(P)*60,Pt=-(b[1]+Math.cos(P)*60),zt=2;L.target.position.set(Math.round(ct/zt)*zt,0,Math.round(Pt/zt)*zt),L.position.copy(L.target.position).addScaledVector(E,330),_t.forEach((Rt,Ft)=>{let ft=u-40,me=20+((Rt.s+Rt.d*Rt.v*N)%ft+ft)%ft,qt=Ht(me,Rt.o),ae=g(m,me)[0]+(Rt.d<0?Math.PI:0),ge=Rt.d>0&&Math.abs(me-G)<16;It.position.set(qt[0],0,-qt[1]),It.rotation.set(0,-ae,0),It.scale.setScalar(ge?0:1.95),It.updateMatrix(),Ot.setMatrixAt(Ft,It.matrix)}),Ot.instanceMatrix.needsUpdate=!0,He(N,G);let Ut=J.w>=_e-1&&J.h>=In-1;s.setScissorTest(!Ut),Ut||s.setScissor(Math.max(0,J.x-2),Math.max(0,In-J.y-J.h-2),J.w+4,J.h+4),s.render(r,o),p&&(zn++,Ye=Ge(Ye||p,p,.06),zn>50&&Ye>.0215&&Jn<3&&(Jn++,zn=0,Ye=0,Jn==2?L.castShadow=!1:ui*=.78,_e=0))},info:()=>({calls:s.info.render.calls,tris:s.info.render.triangles,dpr:ui,lvl:Jn,PA:St.length,LA:Gt.length,PE:ht.length})};return qn(),Cs};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
