var Tres=(()=>{var Nd=Object.defineProperty;var Zx=Object.getOwnPropertyDescriptor;var Kx=Object.getOwnPropertyNames;var Jx=Object.prototype.hasOwnProperty;var nm=(s,t)=>{for(var e in t)Nd(s,e,{get:t[e],enumerable:!0})},Qx=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Kx(t))!Jx.call(s,i)&&i!==e&&Nd(s,i,{get:()=>t[i],enumerable:!(n=Zx(t,i))||n.enumerable});return s};var tv=s=>Qx(Nd({},"__esModule",{value:!0}),s);var rE={};nm(rE,{THREE:()=>pn,escena:()=>Je,figuras:()=>Hp,maniqui:()=>Hr,soporta:()=>Ke,util:()=>sE});var pn={};nm(pn,{ACESFilmicToneMapping:()=>Ja,AddEquation:()=>Us,AddOperation:()=>tp,AdditiveAnimationBlendMode:()=>Xh,AdditiveBlending:()=>Dh,AgXToneMapping:()=>to,AlphaFormat:()=>Vh,AlwaysCompare:()=>$h,AlwaysDepth:()=>ko,AlwaysStencilFunc:()=>op,AmbientLight:()=>Rl,AnimationAction:()=>Fl,AnimationClip:()=>Is,AnimationLoader:()=>ju,AnimationMixer:()=>ah,AnimationObjectGroup:()=>rh,AnimationUtils:()=>Yu,ArcCurve:()=>rl,ArrayCamera:()=>Dl,ArrowHelper:()=>Th,AttachedBindMode:()=>Ru,Audio:()=>Nl,AudioAnalyser:()=>sh,AudioContext:()=>qa,AudioListener:()=>nh,AudioLoader:()=>th,AxesHelper:()=>Ah,BackSide:()=>Ze,BasicDepthPacking:()=>rp,BasicShadowMap:()=>y0,BatchedMesh:()=>Qo,BezierInterpolant:()=>wl,Bone:()=>Ta,BooleanKeyframeTrack:()=>Ri,Box2:()=>Ol,Box3:()=>we,Box3Helper:()=>wh,BoxGeometry:()=>de,BoxHelper:()=>Sh,BufferAttribute:()=>xe,BufferGeometry:()=>se,BufferGeometryLoader:()=>Ll,ByteType:()=>zh,Cache:()=>mi,Camera:()=>Tr,CameraHelper:()=>Mh,CanvasTexture:()=>gr,CapsuleGeometry:()=>hn,CatmullRomCurve3:()=>al,CineonToneMapping:()=>Ka,CircleGeometry:()=>Jn,ClampToEdgeWrapping:()=>Pn,Clock:()=>hh,Color:()=>Ct,ColorKeyframeTrack:()=>ka,ColorManagement:()=>ue,Compatibility:()=>ag,CompressedArrayTexture:()=>Vu,CompressedCubeTexture:()=>Wu,CompressedTexture:()=>mr,CompressedTextureLoader:()=>$u,ConeGeometry:()=>Ai,ConstantAlphaFactor:()=>Kf,ConstantColorFactor:()=>$f,Controls:()=>Ch,CubeCamera:()=>Cr,CubeDepthTexture:()=>Ca,CubeReflectionMapping:()=>Ii,CubeRefractionMapping:()=>Os,CubeTexture:()=>Ts,CubeTextureLoader:()=>Zu,CubicBezierCurve:()=>Ia,CubicBezierCurve3:()=>ol,CubicInterpolant:()=>Ml,CullFaceBack:()=>Lh,CullFaceFront:()=>Df,CullFaceFrontBack:()=>_0,CullFaceNone:()=>Lf,Curve:()=>Vn,CurvePath:()=>cl,CustomBlending:()=>Uf,CustomToneMapping:()=>Qa,CylinderGeometry:()=>ke,Cylindrical:()=>fh,Data3DTexture:()=>ur,DataArrayTexture:()=>cr,DataTexture:()=>un,DataTextureLoader:()=>Va,DataUtils:()=>Ji,DecrementStencilOp:()=>B0,DecrementWrapStencilOp:()=>k0,DefaultLoadingManager:()=>vp,DepthFormat:()=>wi,DepthStencilFormat:()=>Li,DepthTexture:()=>Ti,DetachedBindMode:()=>ep,DirectionalLight:()=>Ds,DirectionalLightHelper:()=>bh,DiscreteInterpolant:()=>Sl,DodecahedronGeometry:()=>il,DoubleSide:()=>fn,DstAlphaFactor:()=>Wf,DstColorFactor:()=>qf,DynamicCopyUsage:()=>tg,DynamicDrawUsage:()=>Zh,DynamicReadUsage:()=>K0,EdgesGeometry:()=>sl,EllipseCurve:()=>xr,EqualCompare:()=>up,EqualDepth:()=>Ho,EqualStencilFunc:()=>W0,EquirectangularReflectionMapping:()=>Bs,EquirectangularRefractionMapping:()=>eo,Euler:()=>Hn,EventDispatcher:()=>Gn,ExternalTexture:()=>Pa,ExtrudeGeometry:()=>ns,FileLoader:()=>ri,Float16BufferAttribute:()=>Bu,Float32BufferAttribute:()=>Ht,FloatType:()=>Qe,Fog:()=>$o,FogExp2:()=>jo,FramebufferTexture:()=>Hu,FrontSide:()=>os,Frustum:()=>Ei,FrustumArray:()=>Aa,GLBufferAttribute:()=>uh,GLSL1:()=>ng,GLSL3:()=>Kh,GreaterCompare:()=>hp,GreaterDepth:()=>Wo,GreaterEqualCompare:()=>jh,GreaterEqualDepth:()=>Vo,GreaterEqualStencilFunc:()=>j0,GreaterStencilFunc:()=>q0,GridHelper:()=>_h,Group:()=>ie,HTMLTexture:()=>Xu,HalfFloatType:()=>Ge,HemisphereLight:()=>Tl,HemisphereLightHelper:()=>vh,IcosahedronGeometry:()=>fl,ImageBitmapLoader:()=>Qu,ImageLoader:()=>Ls,ImageUtils:()=>Yo,IncrementStencilOp:()=>O0,IncrementWrapStencilOp:()=>z0,InstancedBufferAttribute:()=>ts,InstancedBufferGeometry:()=>Rr,InstancedInterleavedBuffer:()=>as,InstancedMesh:()=>En,Int16BufferAttribute:()=>Fu,Int32BufferAttribute:()=>Ou,Int8BufferAttribute:()=>Du,IntType:()=>zl,InterleavedBuffer:()=>fr,InterleavedBufferAttribute:()=>wn,Interpolant:()=>ss,InterpolateBezier:()=>Cu,InterpolateDiscrete:()=>va,InterpolateLinear:()=>qo,InterpolateSmooth:()=>No,InterpolationSamplingMode:()=>rg,InterpolationSamplingType:()=>sg,InvertStencilOp:()=>G0,KeepStencilOp:()=>Uo,KeyframeTrack:()=>Nn,LOD:()=>Zo,LatheGeometry:()=>_r,Layers:()=>hr,LessCompare:()=>cp,LessDepth:()=>Go,LessEqualCompare:()=>Yh,LessEqualDepth:()=>or,LessEqualStencilFunc:()=>X0,LessStencilFunc:()=>V0,Light:()=>xi,LightProbe:()=>Pl,LightShadow:()=>Er,Line:()=>gi,Line3:()=>Ya,LineBasicMaterial:()=>ln,LineCurve:()=>La,LineCurve3:()=>ll,LineDashedMaterial:()=>bl,LineLoop:()=>tl,LineSegments:()=>Kn,LinearFilter:()=>Te,LinearInterpolant:()=>za,LinearMipMapLinearFilter:()=>E0,LinearMipMapNearestFilter:()=>w0,LinearMipmapLinearFilter:()=>Xn,LinearMipmapNearestFilter:()=>no,LinearSRGBColorSpace:()=>Ms,LinearToneMapping:()=>$a,LinearTransfer:()=>ya,Loader:()=>dn,LoaderUtils:()=>Xa,LoadingManager:()=>Ha,LoopOnce:()=>np,LoopPingPong:()=>sp,LoopRepeat:()=>ip,MOUSE:()=>x0,Material:()=>$e,MaterialBlending:()=>b0,MaterialLoader:()=>Il,MathUtils:()=>Ur,Matrix2:()=>ph,Matrix3:()=>re,Matrix4:()=>te,MaxEquation:()=>zf,Mesh:()=>Yt,MeshBasicMaterial:()=>Ln,MeshDepthMaterial:()=>Ps,MeshDistanceMaterial:()=>Ba,MeshLambertMaterial:()=>Mr,MeshMatcapMaterial:()=>yl,MeshNormalMaterial:()=>_l,MeshPhongMaterial:()=>xl,MeshPhysicalMaterial:()=>si,MeshStandardMaterial:()=>Ce,MeshToonMaterial:()=>vl,MinEquation:()=>Bf,MirroredRepeatWrapping:()=>xa,MixOperation:()=>Qf,MultiplyBlending:()=>Uh,MultiplyOperation:()=>ja,NearestFilter:()=>Ie,NearestMipMapLinearFilter:()=>S0,NearestMipMapNearestFilter:()=>M0,NearestMipmapLinearFilter:()=>Dr,NearestMipmapNearestFilter:()=>Bh,NeutralToneMapping:()=>Fs,NeverCompare:()=>lp,NeverDepth:()=>zo,NeverStencilFunc:()=>H0,NoBlending:()=>ai,NoColorSpace:()=>Ni,NoNormalPacking:()=>L0,NoToneMapping:()=>vi,NormalAnimationBlendMode:()=>bc,NormalBlending:()=>Lr,NormalGAPacking:()=>N0,NormalRGPacking:()=>D0,NotEqualCompare:()=>dp,NotEqualDepth:()=>Xo,NotEqualStencilFunc:()=>Y0,NumberKeyframeTrack:()=>Sr,Object3D:()=>ve,ObjectLoader:()=>Ju,ObjectSpaceNormalMap:()=>ap,OctahedronGeometry:()=>Oa,OneFactor:()=>Gf,OneMinusConstantAlphaFactor:()=>Jf,OneMinusConstantColorFactor:()=>Zf,OneMinusDstAlphaFactor:()=>Xf,OneMinusDstColorFactor:()=>Yf,OneMinusSrcAlphaFactor:()=>Oh,OneMinusSrcColorFactor:()=>Vf,OrthographicCamera:()=>rs,PCFShadowMap:()=>Ns,PCFSoftShadowMap:()=>Nf,PMREMGenerator:()=>Or,Path:()=>As,PerspectiveCamera:()=>Xe,Plane:()=>zn,PlaneGeometry:()=>tn,PlaneHelper:()=>Eh,PointLight:()=>Ar,PointLightHelper:()=>xh,Points:()=>el,PointsMaterial:()=>Ra,PolarGridHelper:()=>yh,PolyhedronGeometry:()=>es,PositionalAudio:()=>ih,PropertyBinding:()=>Se,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>Da,QuadraticBezierCurve3:()=>Na,Quaternion:()=>Oe,QuaternionKeyframeTrack:()=>wr,QuaternionLinearInterpolant:()=>El,R11_EAC_Format:()=>Jl,RED_GREEN_RGTC2_Format:()=>co,RED_RGTC1_Format:()=>vc,REVISION:()=>If,RG11_EAC_Format:()=>lo,RGBADepthPacking:()=>qh,RGBAFormat:()=>In,RGBAIntegerFormat:()=>Wl,RGBA_ASTC_10x10_Format:()=>dc,RGBA_ASTC_10x5_Format:()=>cc,RGBA_ASTC_10x6_Format:()=>uc,RGBA_ASTC_10x8_Format:()=>hc,RGBA_ASTC_12x10_Format:()=>fc,RGBA_ASTC_12x12_Format:()=>pc,RGBA_ASTC_4x4_Format:()=>ec,RGBA_ASTC_5x4_Format:()=>nc,RGBA_ASTC_5x5_Format:()=>ic,RGBA_ASTC_6x5_Format:()=>sc,RGBA_ASTC_6x6_Format:()=>rc,RGBA_ASTC_8x5_Format:()=>ac,RGBA_ASTC_8x6_Format:()=>oc,RGBA_ASTC_8x8_Format:()=>lc,RGBA_BPTC_Format:()=>mc,RGBA_ETC2_EAC_Format:()=>Kl,RGBA_PVRTC_2BPPV1_Format:()=>jl,RGBA_PVRTC_4BPPV1_Format:()=>Yl,RGBA_S3TC_DXT1_Format:()=>ro,RGBA_S3TC_DXT3_Format:()=>ao,RGBA_S3TC_DXT5_Format:()=>oo,RGBDepthPacking:()=>P0,RGBFormat:()=>Wh,RGBIntegerFormat:()=>T0,RGB_BPTC_SIGNED_Format:()=>gc,RGB_BPTC_UNSIGNED_Format:()=>xc,RGB_ETC1_Format:()=>$l,RGB_ETC2_Format:()=>Zl,RGB_PVRTC_2BPPV1_Format:()=>ql,RGB_PVRTC_4BPPV1_Format:()=>Xl,RGB_S3TC_DXT1_Format:()=>so,RGDepthPacking:()=>I0,RGFormat:()=>ls,RGIntegerFormat:()=>Vl,RawShaderMaterial:()=>Cs,Ray:()=>Qi,Raycaster:()=>Pi,RectAreaLight:()=>Cl,RedFormat:()=>Hl,RedIntegerFormat:()=>io,ReinhardToneMapping:()=>Za,RenderObjectRefreshType:()=>og,RenderTarget:()=>Sa,RenderTarget3D:()=>oh,RepeatWrapping:()=>bs,ReplaceStencilOp:()=>F0,ReverseSubtractEquation:()=>Of,RingGeometry:()=>Rs,SIGNED_R11_EAC_Format:()=>Ql,SIGNED_RED_GREEN_RGTC2_Format:()=>yc,SIGNED_RED_RGTC1_Format:()=>_c,SIGNED_RG11_EAC_Format:()=>tc,SRGBColorSpace:()=>Fe,SRGBTransfer:()=>be,Scene:()=>Ki,ShaderChunk:()=>le,ShaderLib:()=>An,ShaderMaterial:()=>qe,ShadowMaterial:()=>Dn,Shape:()=>Wn,ShapeGeometry:()=>yr,ShapePath:()=>Rh,ShapeUtils:()=>ii,ShortType:()=>kh,Skeleton:()=>Jo,SkeletonHelper:()=>gh,SkinnedMesh:()=>Ko,Source:()=>Pu,Sphere:()=>Le,SphereGeometry:()=>en,Spherical:()=>dh,SphericalHarmonics3:()=>Wa,SplineCurve:()=>Ua,SpotLight:()=>Al,SpotLightHelper:()=>mh,Sprite:()=>pr,SpriteMaterial:()=>Es,SrcAlphaFactor:()=>Fh,SrcAlphaSaturateFactor:()=>jf,SrcColorFactor:()=>Hf,StaticCopyUsage:()=>Q0,StaticDrawUsage:()=>Mc,StaticReadUsage:()=>Z0,StereoCamera:()=>eh,StreamCopyUsage:()=>eg,StreamDrawUsage:()=>$0,StreamReadUsage:()=>J0,StringKeyframeTrack:()=>Ci,SubtractEquation:()=>Ff,SubtractiveBlending:()=>Nh,TOUCH:()=>v0,TangentSpaceNormalMap:()=>Di,TetrahedronGeometry:()=>pl,Texture:()=>Be,TextureLoader:()=>Ku,TextureSource:()=>Zn,TextureUtils:()=>Ph,Timer:()=>Pr,TimestampQuery:()=>ig,TorusGeometry:()=>is,TorusKnotGeometry:()=>ml,Triangle:()=>pi,TriangleFanDrawMode:()=>C0,TriangleStripDrawMode:()=>R0,TrianglesDrawMode:()=>A0,TubeGeometry:()=>gl,UVMapping:()=>Bl,Uint16BufferAttribute:()=>wa,Uint32BufferAttribute:()=>Ea,Uint8BufferAttribute:()=>Nu,Uint8ClampedBufferAttribute:()=>Uu,Uniform:()=>lh,UniformsGroup:()=>ch,UniformsLib:()=>Ut,UniformsUtils:()=>qn,UnsignedByteType:()=>Un,UnsignedInt101111Type:()=>Hh,UnsignedInt248Type:()=>zs,UnsignedInt5999Type:()=>Gh,UnsignedIntType:()=>Qn,UnsignedShort4444Type:()=>kl,UnsignedShort5551Type:()=>Gl,UnsignedShortType:()=>Nr,VSMShadowMap:()=>Ir,Vector2:()=>Et,Vector3:()=>z,Vector4:()=>ge,VectorKeyframeTrack:()=>Ga,VideoFrameTexture:()=>Gu,VideoTexture:()=>nl,WebGL3DRenderTarget:()=>Lu,WebGLArrayRenderTarget:()=>Iu,WebGLCoordinateSystem:()=>kn,WebGLCubeRenderTarget:()=>ho,WebGLRenderTarget:()=>ze,WebGLRenderer:()=>Ec,WebGLUtils:()=>ex,WebGPUCoordinateSystem:()=>Ss,WebXRController:()=>dr,WireframeGeometry:()=>br,WrapAroundEnding:()=>_a,ZeroCurvatureEnding:()=>_s,ZeroFactor:()=>kf,ZeroSlopeEnding:()=>ys,ZeroStencilOp:()=>U0,createCanvasElement:()=>fp,error:()=>Jt,getConsoleFunction:()=>ug,log:()=>Ma,setConsoleFunction:()=>cg,warn:()=>Bt,warnOnce:()=>Si});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var If="187",x0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},v0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,Lh=1,Df=2,_0=3,y0=0,Ns=1,Nf=2,Ir=3,os=0,Ze=1,fn=2,ai=0,Lr=1,Dh=2,Nh=3,Uh=4,Uf=5,b0=6,Us=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Gf=201,Hf=202,Vf=203,Fh=204,Oh=205,Wf=206,Xf=207,qf=208,Yf=209,jf=210,$f=211,Zf=212,Kf=213,Jf=214,zo=0,ko=1,Go=2,or=3,Ho=4,Vo=5,Wo=6,Xo=7,ja=0,Qf=1,tp=2,vi=0,$a=1,Za=2,Ka=3,Ja=4,Qa=5,to=6,Fs=7,Ru="attached",ep="detached",Bl=300,Ii=301,Os=302,Bs=303,eo=304,bs=1e3,Pn=1001,xa=1002,Ie=1003,Bh=1004,M0=1004,Dr=1005,S0=1005,Te=1006,no=1007,w0=1007,Xn=1008,E0=1008,Un=1009,zh=1010,kh=1011,Nr=1012,zl=1013,Qn=1014,Qe=1015,Ge=1016,kl=1017,Gl=1018,zs=1020,Gh=35902,Hh=35899,Vh=1021,Wh=1022,In=1023,wi=1026,Li=1027,Hl=1028,io=1029,ls=1030,Vl=1031,T0=1032,Wl=1033,so=33776,ro=33777,ao=33778,oo=33779,Xl=35840,ql=35841,Yl=35842,jl=35843,$l=36196,Zl=37492,Kl=37496,Jl=37488,Ql=37489,lo=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,_c=36284,co=36285,yc=36286,np=2200,ip=2201,sp=2202,va=2300,qo=2301,No=2302,Cu=2303,_s=2400,ys=2401,_a=2402,bc=2500,Xh=2501,A0=0,R0=1,C0=2,rp=3200,qh=3201,P0=3202,I0=3203,Di=0,ap=1,Ni="",Fe="srgb",Ms="srgb-linear",ya="linear",be="srgb",L0="",D0="rg",N0="ga",U0=0,Uo=7680,F0=7681,O0=7682,B0=7683,z0=34055,k0=34056,G0=5386,H0=512,V0=513,W0=514,X0=515,q0=516,Y0=517,j0=518,op=519,lp=512,cp=513,up=514,Yh=515,hp=516,dp=517,jh=518,$h=519,Mc=35044,Zh=35048,$0=35040,Z0=35045,K0=35049,J0=35041,Q0=35046,tg=35050,eg=35042,ng="100",Kh="300 es",kn=2e3,Ss=2001,ig={COMPUTE:"compute",RENDER:"render"},sg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},rg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ag={TEXTURE_COMPARE:"depthTextureCompare"},og={NONE:0,SHARED:1,FULL:2};function ev(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var nv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function pa(s,t){return new nv[s](t)}function lg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ba(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fp(){let s=ba("canvas");return s.style.display="block",s}var im={},ws=null;function cg(s){ws=s}function ug(){return ws}function Ma(...s){let t="THREE."+s.shift();ws?ws("log",t,...s):console.log(t,...s)}function hg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=hg(s);let t="THREE."+s.shift();if(ws)ws("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=hg(s);let t="THREE."+s.shift();if(ws)ws("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Si(...s){let t=s.join(" ");t in im||(im[t]=!0,Bt(...s))}function dg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fg={[zo]:zo,[Go]:Wo,[Ho]:Ho,[or]:Vo,[ko]:ko,[Wo]:Go,[Xo]:Xo,[Vo]:or},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sm=1234567,ar=Math.PI/180,lr=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function pp(s,t){return(s%t+t)%t}function iv(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function sv(s,t,e){return s!==t?(e-s)/(t-s):0}function Fo(s,t,e){return(1-e)*s+e*t}function rv(s,t,e,n){return Fo(s,t,1-Math.exp(-e*n))}function av(s,t=1){return t-Math.abs(pp(s,t*2)-t)}function ov(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function lv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function cv(s,t){return s+Math.floor(Math.random()*(t-s+1))}function uv(s,t){return s+Math.random()*(t-s)}function hv(s){return s*(.5-Math.random())}function dv(s){s!==void 0&&(sm=s);let t=sm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fv(s){return s*ar}function pv(s){return s*lr}function mv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function gv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xv(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rr(s,t){if(t.constructor===Float32Array)return s;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Sn(s,t){if(t.constructor===Float32Array)return s;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ur={DEG2RAD:ar,RAD2DEG:lr,generateUUID:oi,clamp:ne,euclideanModulo:pp,mapLinear:iv,inverseLerp:sv,lerp:Fo,damp:rv,pingpong:av,smoothstep:ov,smootherstep:lv,randInt:cv,randFloat:uv,randFloatSpread:hv,seededRandom:dv,degToRad:fv,radToDeg:pv,isPowerOfTwo:mv,ceilPowerOfTwo:gv,floorPowerOfTwo:mp,setQuaternionFromProperEuler:xv,normalize:Sn,denormalize:rr},bp=class bp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bp.prototype.isVector2=!0;var Et=bp,Oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mp=class Mp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ud.copy(this).projectOnVector(t),this.sub(Ud)}reflect(t){return this.sub(Ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mp.prototype.isVector3=!0;var z=Mp,Ud=new z,rm=new Oe,Sp=class Sp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],b=i[7],E=i[2],w=i[5],_=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*w,r[6]=a*g+o*b+l*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*M+u*w,r[7]=c*g+h*b+u*_,r[2]=d*x+f*v+p*E,r[5]=d*m+f*M+p*w,r[8]=d*g+f*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fd.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fd.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sp.prototype.isMatrix3=!0;var re=Sp,Fd=new re,am=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),om=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vv(){let s={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(i.r=ga(i.r),i.g=ga(i.g),i.b=ga(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ms]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:am,fromXYZ:om,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:am,fromXYZ:om,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}var ue=vv();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ga(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var jr,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jr===void 0&&(jr=ba("canvas")),jr.width=t.width,jr.height=t.height;let i=jr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_v=0,Zn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Od(i[a].image)):r.push(Od(i[a]))}else r=Od(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Od(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Pu=class extends Zn{constructor(t=null){Si('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},yv=0,Bd=new z,Be=class s extends Gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=Te,a=Xn,o=In,l=Un,c=s.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=oi(),this.name="",this.source=new Zn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bd).x}get height(){return this.source.getSize(Bd).y}get depth(){return this.source.getSize(Bd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Bl;Be.DEFAULT_ANISOTROPY=1;var wp=class wp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,E=(g+1)/2,w=(h+d)/4,_=(u+x)/4,y=(p+m)/4;return M>b&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=_/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=y/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wp.prototype.isVector4=!0;var ge=wp,Sa=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Zn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Iu=class extends ze{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new cr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ur=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Lu=class extends ze{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ur(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ih=class Ih{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ih().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),a=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bv,t,Mv)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),fs.crossVectors(n,jn),fs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),fs.crossVectors(n,jn)),fs.normalize(),zc.crossVectors(jn,fs),i[0]=fs.x,i[4]=zc.x,i[8]=jn.x,i[1]=fs.y,i[5]=zc.y,i[9]=jn.y,i[2]=fs.z,i[6]=zc.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],b=n[11],E=n[15],w=i[0],_=i[4],y=i[8],A=i[12],R=i[1],C=i[5],I=i[9],D=i[13],S=i[2],T=i[6],L=i[10],F=i[14],U=i[3],k=i[7],Y=i[11],H=i[15];return r[0]=a*w+o*R+l*S+c*U,r[4]=a*_+o*C+l*T+c*k,r[8]=a*y+o*I+l*L+c*Y,r[12]=a*A+o*D+l*F+c*H,r[1]=h*w+u*R+d*S+f*U,r[5]=h*_+u*C+d*T+f*k,r[9]=h*y+u*I+d*L+f*Y,r[13]=h*A+u*D+d*F+f*H,r[2]=p*w+x*R+m*S+g*U,r[6]=p*_+x*C+m*T+g*k,r[10]=p*y+x*I+m*L+g*Y,r[14]=p*A+x*D+m*F+g*H,r[3]=v*w+M*R+b*S+E*U,r[7]=v*_+M*C+b*T+E*k,r[11]=v*y+M*I+b*L+E*Y,r[15]=v*A+M*D+b*F+E*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*d,M=o*f-c*u,b=o*d-l*u,E=a*f-c*h,w=a*d-l*h,_=a*u-o*h;return e*(x*v-m*M+g*b)-n*(p*v-m*E+g*w)+i*(p*M-x*E+g*_)-r*(p*b-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-i*a,b=e*c-r*a,E=n*l-i*o,w=n*c-r*o,_=i*c-r*l,y=h*x-u*p,A=h*m-d*p,R=h*g-f*p,C=u*m-d*x,I=u*g-f*x,D=d*g-f*m,S=v*D-M*I+b*C+E*R-w*A+_*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=(o*D-l*I+c*C)*T,t[1]=(i*I-n*D-r*C)*T,t[2]=(x*_-m*w+g*E)*T,t[3]=(d*w-u*_-f*E)*T,t[4]=(l*R-a*D-c*A)*T,t[5]=(e*D-i*R+r*A)*T,t[6]=(m*b-p*_-g*M)*T,t[7]=(h*_-d*b+f*M)*T,t[8]=(a*I-o*R+c*y)*T,t[9]=(n*R-e*I-r*y)*T,t[10]=(p*w-x*b+g*v)*T,t[11]=(u*b-h*w-f*v)*T,t[12]=(o*A-a*C-l*y)*T,t[13]=(e*C-n*A+i*y)*T,t[14]=(x*M-p*E-m*v)*T,t[15]=(h*E-u*M+d*v)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,b=l*u,E=n.x,w=n.y,_=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+b)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+g))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+M)*_,i[9]=(m-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$r.set(i[0],i[1],i[2]).length(),o=$r.set(i[4],i[5],i[6]).length(),l=$r.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ih.prototype.isMatrix4=!0;var te=Ih,$r=new z,ui=new te,bv=new z(0,0,0),Mv=new z(1,1,1),fs=new z,zc=new z,jn=new z,lm=new te,cm=new Oe,Hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sv=0,um=new z,Zr=new Oe,Vi=new te,kc=new z,bo=new z,wv=new z,Ev=new Oe,hm=new z(1,0,0),dm=new z(0,1,0),fm=new z(0,0,1),pm={type:"added"},Tv={type:"removed"},Kr={type:"childadded",child:null},zd={type:"childremoved",child:null},ve=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Hn,n=new Oe,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new re}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(hm,t)}rotateY(t){return this.rotateOnAxis(dm,t)}rotateZ(t){return this.rotateOnAxis(fm,t)}translateOnAxis(t,e){return um.copy(t).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hm,t)}translateY(t){return this.translateOnAxis(dm,t)}translateZ(t){return this.translateOnAxis(fm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kc.copy(t):kc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(bo,kc,this.up):Vi.lookAt(kc,bo,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),Zr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pm),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tv),zd.child=t,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pm),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,wv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Ev,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ve.DEFAULT_UP=new z(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function kd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=pp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kd(a,r,t+1/3),this.g=kd(a,r,t),this.b=kd(a,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=pg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ue.workingToColorSpace(bn.copy(this),t),Math.round(ne(bn.r*255,0,255))*65536+Math.round(ne(bn.g*255,0,255))*256+Math.round(ne(bn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,r=bn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Fe){ue.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Gc);let n=Fo(ps.h,Gc.h,e),i=Fo(ps.s,Gc.s,e),r=Fo(ps.l,Gc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ct;Ct.NAMES=pg;var jo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$o=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new z,Wi=new z,Gd=new z,Xi=new z,Jr=new z,Qr=new z,mm=new z,Hd=new z,Vd=new z,Wd=new z,Xd=new ge,qd=new ge,Yd=new ge,pi=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hi.subVectors(i,e),Wi.subVectors(n,e),Gd.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Wi),l=hi.dot(Gd),c=Wi.dot(Wi),h=Wi.dot(Gd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Xd.setScalar(0),qd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(t,e),qd.fromBufferAttribute(t,n),Yd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Xd,r.x),a.addScaledVector(qd,r.y),a.addScaledVector(Yd,r.z),a}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),Wi.subVectors(t,e),hi.cross(Wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),hi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Jr.subVectors(i,n),Qr.subVectors(r,n),Hd.subVectors(t,n);let l=Jr.dot(Hd),c=Qr.dot(Hd);if(l<=0&&c<=0)return e.copy(n);Vd.subVectors(t,i);let h=Jr.dot(Vd),u=Qr.dot(Vd);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Jr,a);Wd.subVectors(t,r);let f=Jr.dot(Wd),p=Qr.dot(Wd);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Qr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return mm.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(mm,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Jr,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},we=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),Vc.subVectors(this.max,Mo),ta.subVectors(t.a,Mo),ea.subVectors(t.b,Mo),na.subVectors(t.c,Mo),ms.subVectors(ea,ta),gs.subVectors(na,ea),js.subVectors(ta,na);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-js.z,js.y,ms.z,0,-ms.x,gs.z,0,-gs.x,js.z,0,-js.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-js.y,js.x,0];return!jd(e,ta,ea,na,Vc)||(e=[1,0,0,0,1,0,0,0,1],!jd(e,ta,ea,na,Vc))?!1:(Wc.crossVectors(ms,gs),e=[Wc.x,Wc.y,Wc.z],jd(e,ta,ea,na,Vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new z,new z,new z,new z,new z,new z,new z,new z],di=new z,Hc=new we,ta=new z,ea=new z,na=new z,ms=new z,gs=new z,js=new z,Mo=new z,Vc=new z,Wc=new z,$s=new z;function jd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$s.fromArray(s,r);let o=i.x*Math.abs($s.x)+i.y*Math.abs($s.y)+i.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $i=Rv();function Rv(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Bn(s){Math.abs(s)>65504&&Bt("DataUtils.toHalfFloat(): Value out of range."),s=ne(s,-65504,65504),$i.floatView[0]=s;let t=$i.uint32View[0],e=t>>23&511;return $i.baseTable[e]+((t&8388607)>>$i.shiftTable[e])}function Lo(s){let t=s>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[t]+(s&1023)]+$i.exponentTable[t],$i.floatView[0]}var Ji=class{static toHalfFloat(t){return Bn(t)}static fromHalfFloat(t){return Lo(t)}},je=new z,Xc=new Et,Cv=0,xe=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xc.fromBufferAttribute(this,e),Xc.applyMatrix3(t),this.setXY(e,Xc.x,Xc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rr(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sn(t,this.array)}},Du=class extends xe{constructor(t,e,n){super(new Int8Array(t),e,n)}},Nu=class extends xe{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Uu=class extends xe{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Fu=class extends xe{constructor(t,e,n){super(new Int16Array(t),e,n)}},wa=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ou=class extends xe{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ea=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Bu=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Lo(this.array[t*this.itemSize]);return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=Bn(e),this}getY(t){let e=Lo(this.array[t*this.itemSize+1]);return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=Bn(e),this}getZ(t){let e=Lo(this.array[t*this.itemSize+2]);return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=Bn(e),this}getW(t){let e=Lo(this.array[t*this.itemSize+3]);return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=Bn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array)),this.array[t+0]=Bn(e),this.array[t+1]=Bn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),i=Sn(i,this.array)),this.array[t+0]=Bn(e),this.array[t+1]=Bn(n),this.array[t+2]=Bn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[t+0]=Bn(e),this.array[t+1]=Bn(n),this.array[t+2]=Bn(i),this.array[t+3]=Bn(r),this}},Ht=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pv=new we,So=new z,$d=new z,Le=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pv.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(So,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($d.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add($d)),this.expandByPoint(So.copy(t.center).sub($d))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iv=0,ni=new te,Zd=new ve,ia=new z,$n=new we,wo=new we,on=new z,se=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ev(t)?Ea:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Zd.lookAt(t),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors($n.min,wo.min),$n.expandByPoint(on),on.addVectors($n.max,wo.max),$n.expandByPoint(on)):($n.expandByPoint(wo.min),$n.expandByPoint(wo.max))}$n.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(t,c),on.add(ia)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new z,l[A]=new z;let h=new z,u=new z,d=new z,f=new Et,p=new Et,x=new Et,m=new z,g=new z;function v(A,R,C){c[A]=c[R]=c[C]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),o[A].add(m),o[R].add(m),o[C].add(m),l[A].add(g),l[R].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){let C=M[A],I=C.start,D=C.count;for(let S=I,T=I+D;S<T;S+=3)v(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let b=new z,E=new z,w=new z,_=new z;function y(A){w.fromBufferAttribute(i,A),_.copy(w);let R=o[A];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(_,R);let I=E.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,R=n.count;A<R;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=oi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new z,wn=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Jh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rr(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sn(t,this.data.array)}},Kd=new z,Lv=new z,Dv=new re,zn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Kd.subVectors(n,e).cross(Lv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Kd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dv.getNormalMatrix(t),i=this.coplanarPoint(Kd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nv=0,$e=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Lr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=class extends $e{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sa,Eo=new z,ra=new z,aa=new z,oa=new Et,To=new Et,mg=new te,qc=new z,Ao=new z,Yc=new z,xm=new Et,Jd=new Et,vm=new Et,pr=class extends ve{constructor(t=new Es){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fr(e,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new wn(n,3,0,!1)),sa.setAttribute("uv",new wn(n,2,3,!1))}this.geometry=sa,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),mg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-aa.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;jc(qc.set(-.5,-.5,0),aa,a,ra,i,r),jc(Ao.set(.5,-.5,0),aa,a,ra,i,r),jc(Yc.set(.5,.5,0),aa,a,ra,i,r),xm.set(0,0),Jd.set(1,0),vm.set(1,1);let o=t.ray.intersectTriangle(qc,Ao,Yc,!1,Eo);if(o===null&&(jc(Ao.set(-.5,.5,0),aa,a,ra,i,r),Jd.set(0,1),o=t.ray.intersectTriangle(qc,Yc,Ao,!1,Eo),o===null))return;let l=t.ray.origin.distanceTo(Eo);l<t.near||l>t.far||e.push({distance:l,point:Eo.clone(),uv:pi.getInterpolation(Eo,qc,Ao,Yc,xm,Jd,vm,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function jc(s,t,e,n,i,r){oa.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(To.x=r*oa.x-i*oa.y,To.y=i*oa.x+r*oa.y):To.copy(oa),s.copy(t),s.x+=To.x,s.y+=To.y,s.applyMatrix4(mg)}var $c=new z,_m=new z,Zo=class extends ve{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){$c.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo($c);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){$c.setFromMatrixPosition(t.matrixWorld),_m.setFromMatrixPosition(this.matrixWorld);let n=$c.distanceTo(_m)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Yi=new z,Qd=new z,Zc=new z,Kc=new z,Qi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qd.copy(t).add(e).multiplyScalar(.5),Zc.copy(e).sub(t).normalize(),Kc.copy(this.origin).sub(Qd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zc),o=Kc.dot(this.direction),l=-Kc.dot(Zc),c=Kc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qd).addScaledVector(Zc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(h),_,y,A,R,C,I,D,S,T,L,F,U;if(b>=E&&b>=w?(A=l,I=u,T=p,U=g,l>=0?(_=c,y=h,R=d,C=f,D=x,S=m,L=v,F=M):(_=h,y=c,R=f,C=d,D=m,S=x,L=M,F=v)):E>=w?(A=c,I=d,T=x,U=v,c>=0?(_=h,y=l,R=f,C=u,D=m,S=p,L=M,F=g):(_=l,y=h,R=u,C=f,D=p,S=m,L=g,F=M)):(A=h,I=f,T=m,U=M,h>=0?(_=l,y=c,R=u,C=d,D=p,S=x,L=g,F=v):(_=c,y=l,R=d,C=u,D=x,S=p,L=v,F=g)),A===0)return null;let k=_/A,Y=y/A,H=1/A,q=R-k*I,j=C-Y*I,G=D-k*T,it=S-Y*T,nt=L-k*U,Q=F-Y*U,rt=nt*it-Q*G,St=q*Q-j*nt,mt=G*j-it*q;if(i){if(rt<0||St<0||mt<0)return null}else if((rt<0||St<0||mt<0)&&(rt>0||St>0||mt>0))return null;let at=rt+St+mt;if(at===0)return null;let _t=H*(rt*I+St*T+mt*U);return(at>0?_t<0:_t>0)?null:this.at(_t/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends $e{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ym=new te,Zs=new Qi,Jc=new Le,bm=new z,Qc=new z,tu=new z,eu=new z,tf=new z,nu=new z,Mm=new z,iu=new z,Yt=class extends ve{constructor(t=new se,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){nu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(tf.fromBufferAttribute(u,t),a?nu.addScaledVector(tf,h):nu.addScaledVector(tf.sub(e),h))}e.add(nu)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Jc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Jc,bm)===null||Zs.origin.distanceToSquared(bm)>(t.far-t.near)**2))&&(ym.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(ym),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=M;b<E;b+=3){let w=o.getX(b),_=o.getX(b+1),y=o.getX(b+2);i=su(this,g,t,n,c,h,u,w,_,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);i=su(this,a,t,n,c,h,u,v,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=M;b<E;b+=3){let w=b,_=b+1,y=b+2;i=su(this,g,t,n,c,h,u,w,_,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,b=m+2;i=su(this,a,t,n,c,h,u,v,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Uv(s,t,e,n,i,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===os,o),l===null)return null;iu.copy(o),iu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(iu);return c<e.near||c>e.far?null:{distance:c,point:iu.clone(),object:s}}function su(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Qc),s.getVertexPosition(l,tu),s.getVertexPosition(c,eu);let h=Uv(s,t,e,n,Qc,tu,eu,Mm);if(h){let u=new z;pi.getBarycoord(Mm,Qc,tu,eu,u),i&&(h.uv=pi.getInterpolatedAttribute(i,o,l,c,u,new Et)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,u,new Et)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};pi.getNormal(Qc,tu,eu,d.normal),h.face=d,h.barycoord=u}return h}var Ro=new ge,Sm=new ge,wm=new ge,Fv=new ge,Em=new te,ru=new z,ef=new Le,Tm=new te,nf=new Qi,Ko=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new we),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ru),this.boundingBox.expandByPoint(ru)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Le),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ru),this.boundingSphere.expandByPoint(ru)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(i),t.ray.intersectsSphere(ef)!==!1&&(Tm.copy(i).invert(),nf.copy(t.ray).applyMatrix4(Tm),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,nf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Sm.fromBufferAttribute(i.attributes.skinIndex,t),wm.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ro.copy(e),e.set(0,0,0,0)):(Ro.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wm.getComponent(r);if(a!==0){let o=Sm.getComponent(r);Em.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fv.copy(Ro).applyMatrix4(Em),a)}}return e.isVector4&&(e.w=Ro.w),e.applyMatrix4(this.bindMatrixInverse)}},Ta=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},un=class extends Be{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ie,h=Ie,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Am=new te,Ov=new te,Jo=class s{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ov;Am.multiplyMatrices(o,e[r]),Am.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new un(e,t,t,In,Qe);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new Ta),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},ts=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},la=new te,Rm=new te,au=[],Cm=new we,Bv=new te,Co=new Yt,Po=new Le,En=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new we),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,la),Cm.copy(t.boundingBox).applyMatrix4(la),this.boundingBox.union(Cm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Le),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,la),Po.copy(t.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,la),Rm.multiplyMatrices(n,la),Co.matrixWorld=Rm,Co.raycast(t,au);for(let a=0,o=au.length;a<o;a++){let l=au[a];l.instanceId=r,l.object=this,e.push(l)}au.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(i*this.count),i,this.count,Hl,Qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Le,zv=new Et(.5,.5),ou=new z,Ei=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],b=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,g-p,E-v).normalize(),i[1].setComponents(c+a,f+h,g+p,E+v).normalize(),i[2].setComponents(c+o,f+u,g+x,E+M).normalize(),i[3].setComponents(c-o,f-u,g-x,E-M).normalize(),n)i[4].setComponents(l,d,m,b).normalize(),i[5].setComponents(c-l,f-d,g-m,E-b).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-b).normalize(),e===kn)i[5].setComponents(c+l,f+d,g+m,E+b).normalize();else if(e===Ss)i[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=zv.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ou.x=i.normal.x>0?t.max.x:t.min.x,ou.y=i.normal.y>0?t.max.y:t.min.y,ou.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ou)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pm=new te,Aa=class s{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ei),n[i].setFromProjectionMatrix(Pm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ei),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function sf(s,t){return s-t}function kv(s,t){return s.z-t.z}function Gv(s,t){return t.z-s.z}var _f=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},On=new te,Hv=new Ct(1,1,1),Vv=new Ei,Wv=new Aa,lu=new we,Js=new Le,rf=new z,Im=new z,Lm=new z,Xv=new z,af=new _f,Mn=new Yt,cu=[];function qv(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function bi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Qo=class extends Yt{constructor(t,e,n=e*2,i){super(new se,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new un(e,t,t,In,Qe);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new un(e,t,t,io,Qn);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new un(e,t,t,In,Qe);n.colorSpace=ue.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new xe(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingBoxAt(r,lu).applyMatrix4(On),t.union(lu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingSphereAt(r,Js).applyMatrix4(On),t.union(Js)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(sf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;On.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Hv.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(sf),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);qv(u,d,l);let f=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)d.setComponent(m,g,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,x=t-u;for(let m=h;m<h+d;m++)p[m]=p[m]+x;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new we,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(rf.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Le;this.getBoundingBoxAt(t,lu),lu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),rf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(rf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(sf);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);bi(this._multiDrawCounts,i),bi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);bi(this._mergedDrawCounts,a),bi(this._mergedDrawStarts,o),bi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),bi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),bi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),bi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new se,this._initializeGeometry(r));let a=this.geometry;r.index&&bi(r.index.array,a.index.array);for(let o in r.attributes)bi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Mn.material=this.material,Mn.geometry.index=a.index,Mn.geometry.attributes=a.attributes,Mn.geometry.boundingBox===null&&(Mn.geometry.boundingBox=new we),Mn.geometry.boundingSphere===null&&(Mn.geometry.boundingSphere=new Le);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Mn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Mn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Mn.geometry.boundingBox),this.getBoundingSphereAt(c,Mn.geometry.boundingSphere),Mn.raycast(t,cu);for(let u=0,d=cu.length;u<d;u++){let f=cu[u];f.object=this,f.batchId=o,e.push(f)}cu.length=0}Mn.material=null,Mn.geometry.index=null,Mn.geometry.attributes={},Mn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,v=t.isArrayCamera?Wv:Vv;x&&(t.isArrayCamera?v.setFromArrayCamera(t):(On.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(On,t.coordinateSystem,t.reversedDepth)));let M=0,b=0;if(this.sortObjects){On.copy(this.matrixWorld).invert(),Im.setFromMatrixPosition(t.matrixWorld).applyMatrix4(On),Lm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(On);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let A=l[_].geometryIndex;this.getMatrixAt(_,On),this.getBoundingSphereAt(A,Js).applyMatrix4(On);let R=!1;if(x&&(R=!v.intersectsSphere(Js)),!R){let C=p[A],I=Xv.subVectors(Js.center,Im).dot(Lm);af.push(C.start,C.count,I,_)}}let E=af.list,w=this.customSort;w===null?E.sort(n.transparent?Gv:kv):w.call(this,E,t);for(let _=0,y=E.length;_<y;_++){let A=E[_],R=A.start*a*o,C=A.count*o;i==="merged"?b>0&&u[b-1]===R&&d[b-1]===C?f[b-1]++:(u[b]=R,d[b]=C,f[b]=1,b++):(c[M]=R,h[M]=C),g[M]=A.index,M++}af.reset()}else for(let E=0,w=l.length;E<w;E++)if(l[E].visible&&l[E].active){let _=l[E].geometryIndex,y=!1;if(x&&(this.getMatrixAt(E,On),this.getBoundingSphereAt(_,Js).applyMatrix4(On),y=!v.intersectsSphere(Js)),!y){let A=p[_],R=A.start*a*o,C=A.count*o;i==="merged"?b>0&&u[b-1]===R&&d[b-1]===C?f[b-1]++:(u[b]=R,d[b]=C,f[b]=1,b++):(c[M]=R,h[M]=C),g[M]=E,M++}}m.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=b,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},ln=class extends $e{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zu=new z,ku=new z,Dm=new te,Io=new Qi,uu=new Le,of=new z,Nm=new z,gi=class extends ve{constructor(t=new se,e=new ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zu.fromBufferAttribute(e,i-1),ku.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zu.distanceTo(ku);t.setAttribute("lineDistance",new Ht(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(i),uu.radius+=r,t.ray.intersectsSphere(uu)===!1)return;Dm.copy(i).invert(),Io.copy(t.ray).applyMatrix4(Dm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=hu(this,t,Io,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=hu(this,t,Io,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=hu(this,t,Io,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=hu(this,t,Io,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hu(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(zu.fromBufferAttribute(o,i),ku.fromBufferAttribute(o,r),e.distanceSqToSegment(zu,ku,of,Nm)>n)return;of.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(of);if(!(c<t.near||c>t.far))return{distance:c,point:Nm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Um=new z,Fm=new z,Kn=class extends gi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Um.fromBufferAttribute(e,i),Fm.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Um.distanceTo(Fm);t.setAttribute("lineDistance",new Ht(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tl=class extends gi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ra=class extends $e{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Om=new te,yf=new Qi,du=new Le,fu=new z,el=class extends ve{constructor(t=new se,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),du.radius+=r,t.ray.intersectsSphere(du)===!1)return;Om.copy(i).invert(),yf.copy(t.ray).applyMatrix4(Om);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);fu.fromBufferAttribute(u,m),Bm(fu,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)fu.fromBufferAttribute(u,p),Bm(fu,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bm(s,t,e,n,i,r,a){let o=yf.distanceSqToPoint(s);if(o<e){let l=new z;yf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var nl=class extends Be{constructor(t,e,n,i,r=Te,a=Te,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Gu=class extends nl{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},Hu=class extends Be{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ie,this.minFilter=Ie,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Zn(Object.assign({},t.image)),this}},mr=class extends Be{constructor(t=[],e,n,i,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Vu=class extends mr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Pn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wu=class extends mr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ts=class extends Be{constructor(t=[],e=Ii,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gr=class extends Be{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xu=class extends Be{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Ti=class extends Be{constructor(t,e,n=Qn,i,r,a,o=Ie,l=Ie,c,h=wi,u=1){if(h!==wi&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends Ti{constructor(t,e=Qn,n=Ii,i,r,a=Ie,o=Ie,l,c=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},de=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(x,m,g,v,M,b,E,w,_,y,A){let R=b/_,C=E/y,I=b/2,D=E/2,S=w/2,T=_+1,L=y+1,F=0,U=0,k=new z;for(let Y=0;Y<L;Y++){let H=Y*C-D;for(let q=0;q<T;q++){let j=q*R-I;k[x]=j*v,k[m]=H*M,k[g]=S,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(q/_),u.push(1-Y/y),F+=1}}for(let Y=0;Y<y;Y++)for(let H=0;H<_;H++){let q=d+H+T*Y,j=d+H+T*(Y+1),G=d+(H+1)+T*(Y+1),it=d+(H+1)+T*Y;l.push(q,j,it),l.push(j,G,it),U+=6}o.addGroup(f,U,A),f+=U,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hn=class s extends se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,x=i+1,m=new z,g=new z;for(let v=0;v<=p;v++){let M=0,b=0,E=0,w=0;if(v<=n){let A=v/n,R=A*Math.PI/2;b=-h-t*Math.cos(R),E=t*Math.sin(R),w=-t*Math.cos(R),M=A*u}else if(v<=n+r){let A=(v-n)/r;b=-h+A*e,E=t,w=0,M=u+A*d}else{let A=(v-n-r)/n,R=A*Math.PI/2;b=h+t*Math.sin(R),E=t*Math.cos(R),w=t*Math.sin(R),M=u+d+A*u}let _=Math.max(0,Math.min(1,M/f)),y=0;v===0?y=.5/i:v===p&&(y=-.5/i);for(let A=0;A<=i;A++){let R=A/i,C=R*Math.PI*2,I=Math.sin(C),D=Math.cos(C);g.x=-E*D,g.y=b,g.z=E*I,o.push(g.x,g.y,g.z),m.set(-E*D,w,E*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+y,_)}if(v>0){let A=(v-1)*x;for(let R=0;R<i;R++){let C=A+R,I=A+R+1,D=v*x+R,S=v*x+R+1;a.push(C,I,D),a.push(I,S,D)}}}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jn=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function v(){let b=new z,E=new z,w=0,_=(e-t)/n;for(let y=0;y<=r;y++){let A=[],R=y/r,C=R*(e-t)+t;for(let I=0;I<=i;I++){let D=I/i,S=D*l+o,T=Math.sin(S),L=Math.cos(S);E.x=C*T,E.y=-R*n+m,E.z=C*L,u.push(E.x,E.y,E.z),b.set(T,_,L).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-R),A.push(p++)}x.push(A)}for(let y=0;y<i;y++)for(let A=0;A<r;A++){let R=x[A][y],C=x[A+1][y],I=x[A+1][y+1],D=x[A][y+1];(t>0||A!==0)&&(h.push(R,C,D),w+=3),(e>0||A!==r-1)&&(h.push(C,I,D),w+=3)}c.addGroup(g,w,0),g+=w}function M(b){let E=p,w=new Et,_=new z,y=0,A=b===!0?t:e,R=b===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let C=p;for(let I=0;I<=i;I++){let S=I/i*l+o,T=Math.cos(S),L=Math.sin(S);_.x=A*L,_.y=m*R,_.z=A*T,u.push(_.x,_.y,_.z),d.push(0,R,0),w.x=T*.5+.5,w.y=L*.5*R+.5,f.push(w.x,w.y),p++}for(let I=0;I<i;I++){let D=E+I,S=C+I;b===!0?h.push(S,S+1,D):h.push(S+1,S,D),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class s extends ke{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class s extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new z,b=new z,E=new z;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],b),f(e[w+2],E),l(M,b,E,v)}function l(v,M,b,E){let w=E+1,_=[];for(let y=0;y<=w;y++){_[y]=[];let A=v.clone().lerp(b,y/w),R=M.clone().lerp(b,y/w),C=w-y;for(let I=0;I<=C;I++)I===0&&y===w?_[y][I]=A:_[y][I]=A.clone().lerp(R,I/C)}for(let y=0;y<w;y++)for(let A=0;A<2*(w-y)-1;A++){let R=Math.floor(A/2);A%2===0?(d(_[y][R+1]),d(_[y+1][R]),d(_[y][R])):(d(_[y][R+1]),d(_[y+1][R+1]),d(_[y+1][R]))}}function c(v){let M=new z;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(v),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let v=new z;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let b=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(b,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],b=a[v+2],E=a[v+4],w=Math.max(M,b,E),_=Math.min(M,b,E);w>.9&&_<.1&&(M<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let b=v*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function p(){let v=new z,M=new z,b=new z,E=new z,w=new Et,_=new Et,y=new Et;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),E.copy(v).add(M).add(b).divideScalar(3);let C=m(E);x(w,R+0,v,C),x(_,R+2,M,C),x(y,R+4,b,C)}}function x(v,M,b,E){E<0&&v.x===1&&(a[M]=v.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},il=class s extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},pu=new z,mu=new z,lf=new z,gu=new pi,sl=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ar*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=gu;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),gu.getNormal(lf),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,b=u[v],E=u[M],w=gu[h[v]],_=gu[h[M]],y=`${b}_${E}`,A=`${E}_${b}`,R=d.get(A);R?(lf.dot(R.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(_.x,_.y,_.z)),d.set(A,null)):d.has(y)||d.set(y,{index0:c[v],index1:c[M],normal:lf.clone()})}}for(let p of d.values())if(p){let{index0:x,index1:m}=p;pu.fromBufferAttribute(o,x),mu.fromBufferAttribute(o,m),f.push(pu.x,pu.y,pu.z),f.push(mu.x,mu.y,mu.z)}this.setAttribute("position",new Ht(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Et:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new te;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends xr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var zm=new z,km=new z,cf=new gp,uf=new gp,hf=new gp,al=class extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(km.subVectors(i[0],i[1]).add(i[0]),c=km);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(zm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=zm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),cf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),uf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),hf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(cf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(cf.calc(l),uf.calc(l),hf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gm(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Yv(s,t){let e=1-s;return e*e*t}function jv(s,t){return 2*(1-s)*s*t}function $v(s,t){return s*s*t}function Oo(s,t,e,n){return Yv(s,t)+jv(s,e)+$v(s,n)}function Zv(s,t){let e=1-s;return e*e*e*t}function Kv(s,t){let e=1-s;return 3*e*e*s*t}function Jv(s,t){return 3*(1-s)*s*s*t}function Qv(s,t){return s*s*s*t}function Bo(s,t,e,n,i){return Zv(s,t)+Kv(s,e)+Jv(s,n)+Qv(s,i)}var Ia=class extends Vn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bo(t,i.x,r.x,a.x,o.x),Bo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Vn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bo(t,i.x,r.x,a.x,o.x),Bo(t,i.y,r.y,a.y,o.y),Bo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Vn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Vn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Vn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Oo(t,i.x,r.x,a.x),Oo(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Vn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Oo(t,i.x,r.x,a.x),Oo(t,i.y,r.y,a.y),Oo(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Gm(o,l.x,c.x,h.x,u.x),Gm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},qu=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:Ia,CubicBezierCurve3:ol,EllipseCurve:xr,LineCurve:La,LineCurve3:ll,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:Ua}),cl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new qu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},As=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Da(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Ia(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new xr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wn=class extends As{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new As().fromJSON(i))}return this}};function t_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=gg(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=r_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ul(r,a,e,o,l,c,0),a}function gg(s,t,e,n,i){let r;if(i===g_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hm(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hm(a/n|0,s[a],s[a+1],r);return r&&Fa(r,r.next)&&(dl(r),r=r.next),r}function vr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Fa(e,e.next)||Ne(e.prev,e,e.next)===0)){if(dl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ul(s,t,e,n,i,r,a){if(!s)return;!a&&r&&u_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?n_(s,n,i,r):e_(s)){t.push(l.i,s.i,c.i),dl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=i_(vr(s),t),ul(s,t,e,n,i,r,2)):a===2&&s_(s,t,e,n,i,r):ul(vr(s),t,e,n,i,r,1);break}}}function e_(s){let t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Do(i,o,r,l,a,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ne(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=bf(f,p,t,e,n),v=bf(x,m,t,e,n),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=g&&b&&b.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Do(o,h,l,u,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Do(o,h,l,u,c,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Do(o,h,l,u,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Do(o,h,l,u,c,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function i_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Fa(n,i)&&vg(n,e,e.next,i)&&hl(n,i)&&hl(i,n)&&(t.push(n.i,e.i,i.i),dl(e),dl(e.next),e=s=i),e=e.next}while(e!==s);return vr(e)}function s_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f_(a,o)){let l=_g(a,o);a=vr(a,a.next),l=vr(l,l.next),ul(a,t,e,n,i,r,0),ul(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function r_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=gg(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(d_(c))}i.sort(a_);for(let r=0;r<i.length;r++)e=o_(i[r],e);return e}function a_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function o_(s,t){let e=l_(s,t);if(!e)return t;let n=_g(e,s);return vr(n,n.next),vr(e,e.next)}function l_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Fa(s,e))return e;do{if(Fa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xg(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);hl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&c_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function c_(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function u_(s,t,e,n){let i=s;do i.z===0&&(i.z=bf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h_(i)}function h_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function bf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function d_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xg(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Do(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&xg(s,t,e,n,i,r,a,o)}function f_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!p_(s,t)&&(hl(s,t)&&hl(t,s)&&m_(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||Fa(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fa(s,t){return s.x===t.x&&s.y===t.y}function vg(s,t,e,n){let i=vu(Ne(s,t,e)),r=vu(Ne(s,t,n)),a=vu(Ne(e,n,s)),o=vu(Ne(e,n,t));return!!(i!==r&&a!==o||i===0&&xu(s,e,t)||r===0&&xu(s,n,t)||a===0&&xu(e,s,n)||o===0&&xu(e,t,n))}function xu(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function vu(s){return s>0?1:s<0?-1:0}function p_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vg(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function hl(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function m_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _g(s,t){let e=Mf(s.i,s.x,s.y),n=Mf(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hm(s,t,e,n){let i=Mf(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mf(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Sf=class{static triangulate(t,e,n=2){return t_(t,e,n)}},ii=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Vm(t),Wm(n,t);let a=t.length;e.forEach(Vm);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Wm(n,e[l]);let o=Sf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vm(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Wm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ns=class s extends se{constructor(t=new Wn([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:x_,M,b=!1,E,w,_,y;if(g){M=g.getSpacedPoints(h),b=!0,d=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ft),w=new z,_=new z,y=new z}d||(m=0,f=0,p=0,x=0);let A=o.extractPoints(c),R=A.shape,C=A.holes;if(!ii.isClockWise(R)){R=R.reverse();for(let ft=0,vt=C.length;ft<vt;ft++){let pt=C[ft];ii.isClockWise(pt)&&(C[ft]=pt.reverse())}}function D(ft){let pt=10000000000000001e-36,ct=ft[0];for(let tt=1;tt<=ft.length;tt++){let X=tt%ft.length,ot=ft[X],Mt=ot.x-ct.x,It=ot.y-ct.y,kt=Mt*Mt+It*It,J=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(ct.x),Math.abs(ct.y)),ce=pt*J*J;if(kt<=ce){ft.splice(X,1),tt--;continue}ct=ot}}D(R),C.forEach(D);let S=C.length,T=R;for(let ft=0;ft<S;ft++){let vt=C[ft];R=R.concat(vt)}function L(ft,vt,pt){return vt||Jt("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(vt,pt)}let F=R.length;function U(ft,vt,pt){let ct,tt,X,ot=ft.x-vt.x,Mt=ft.y-vt.y,It=pt.x-ft.x,kt=pt.y-ft.y,J=ot*ot+Mt*Mt,ce=ot*kt-Mt*It;if(Math.abs(ce)>Number.EPSILON){let jt=Math.sqrt(J),ee=Math.sqrt(It*It+kt*kt),Pt=vt.x-Mt/jt,he=vt.y+ot/jt,zt=pt.x-kt/ee,Gt=pt.y+It/ee,W=((zt-Pt)*kt-(Gt-he)*It)/(ot*kt-Mt*It);ct=Pt+ot*W-ft.x,tt=he+Mt*W-ft.y;let P=ct*ct+tt*tt;if(P<=2)return new Et(ct,tt);X=Math.sqrt(P/2)}else{let jt=!1;ot>Number.EPSILON?It>Number.EPSILON&&(jt=!0):ot<-Number.EPSILON?It<-Number.EPSILON&&(jt=!0):Math.sign(Mt)===Math.sign(kt)&&(jt=!0),jt?(ct=-Mt,tt=ot,X=Math.sqrt(J)):(ct=ot,tt=Mt,X=Math.sqrt(J/2))}return new Et(ct/X,tt/X)}let k=[];for(let ft=0,vt=T.length,pt=vt-1,ct=ft+1;ft<vt;ft++,pt++,ct++)pt===vt&&(pt=0),ct===vt&&(ct=0),k[ft]=U(T[ft],T[pt],T[ct]);let Y=[],H,q=k.concat();for(let ft=0,vt=S;ft<vt;ft++){let pt=C[ft];H=[];for(let ct=0,tt=pt.length,X=tt-1,ot=ct+1;ct<tt;ct++,X++,ot++)X===tt&&(X=0),ot===tt&&(ot=0),H[ct]=U(pt[ct],pt[X],pt[ot]);Y.push(H),q=q.concat(H)}let j;if(m===0)j=ii.triangulateShape(T,C);else{let ft=[],vt=[];for(let pt=0;pt<m;pt++){let ct=pt/m,tt=f*Math.cos(ct*Math.PI/2),X=p*Math.sin(ct*Math.PI/2)+x;for(let ot=0,Mt=T.length;ot<Mt;ot++){let It=L(T[ot],k[ot],X);St(It.x,It.y,-tt),ct===0&&ft.push(It)}for(let ot=0,Mt=S;ot<Mt;ot++){let It=C[ot];H=Y[ot];let kt=[];for(let J=0,ce=It.length;J<ce;J++){let jt=L(It[J],H[J],X);St(jt.x,jt.y,-tt),ct===0&&kt.push(jt)}ct===0&&vt.push(kt)}}j=ii.triangulateShape(ft,vt)}let G=j.length,it=p+x;for(let ft=0;ft<F;ft++){let vt=d?L(R[ft],q[ft],it):R[ft];b?(_.copy(E.normals[0]).multiplyScalar(vt.x),w.copy(E.binormals[0]).multiplyScalar(vt.y),y.copy(M[0]).add(_).add(w),St(y.x,y.y,y.z)):St(vt.x,vt.y,0)}for(let ft=1;ft<=h;ft++)for(let vt=0;vt<F;vt++){let pt=d?L(R[vt],q[vt],it):R[vt];b?(_.copy(E.normals[ft]).multiplyScalar(pt.x),w.copy(E.binormals[ft]).multiplyScalar(pt.y),y.copy(M[ft]).add(_).add(w),St(y.x,y.y,y.z)):St(pt.x,pt.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let vt=ft/m,pt=f*Math.cos(vt*Math.PI/2),ct=p*Math.sin(vt*Math.PI/2)+x;for(let tt=0,X=T.length;tt<X;tt++){let ot=L(T[tt],k[tt],ct);St(ot.x,ot.y,u+pt)}for(let tt=0,X=C.length;tt<X;tt++){let ot=C[tt];H=Y[tt];for(let Mt=0,It=ot.length;Mt<It;Mt++){let kt=L(ot[Mt],H[Mt],ct);b?St(kt.x,kt.y+M[h-1].y,M[h-1].x+pt):St(kt.x,kt.y,u+pt)}}}nt(),Q();function nt(){let ft=i.length/3;if(d){let vt=0,pt=F*vt;for(let ct=0;ct<G;ct++){let tt=j[ct];mt(tt[2]+pt,tt[1]+pt,tt[0]+pt)}vt=h+m*2,pt=F*vt;for(let ct=0;ct<G;ct++){let tt=j[ct];mt(tt[0]+pt,tt[1]+pt,tt[2]+pt)}}else{for(let vt=0;vt<G;vt++){let pt=j[vt];mt(pt[2],pt[1],pt[0])}for(let vt=0;vt<G;vt++){let pt=j[vt];mt(pt[0]+F*h,pt[1]+F*h,pt[2]+F*h)}}n.addGroup(ft,i.length/3-ft,0)}function Q(){let ft=i.length/3,vt=0;rt(T,vt),vt+=T.length;for(let pt=0,ct=C.length;pt<ct;pt++){let tt=C[pt];rt(tt,vt),vt+=tt.length}n.addGroup(ft,i.length/3-ft,1)}function rt(ft,vt){let pt=ft.length;for(;--pt>=0;){let ct=pt,tt=pt-1;tt<0&&(tt=ft.length-1);for(let X=0,ot=h+m*2;X<ot;X++){let Mt=F*X,It=F*(X+1),kt=vt+ct+Mt,J=vt+tt+Mt,ce=vt+tt+It,jt=vt+ct+It;at(kt,J,ce,jt)}}}function St(ft,vt,pt){l.push(ft),l.push(vt),l.push(pt)}function mt(ft,vt,pt){_t(ft),_t(vt),_t(pt);let ct=i.length/3,tt=v.generateTopUV(n,i,ct-3,ct-2,ct-1);Lt(tt[0]),Lt(tt[1]),Lt(tt[2])}function at(ft,vt,pt,ct){_t(ft),_t(vt),_t(ct),_t(vt),_t(pt),_t(ct);let tt=i.length/3,X=v.generateSideWallUV(n,i,tt-6,tt-3,tt-2,tt-1);Lt(X[0]),Lt(X[1]),Lt(X[3]),Lt(X[1]),Lt(X[2]),Lt(X[3])}function _t(ft){i.push(l[ft*3+0]),i.push(l[ft*3+1]),i.push(l[ft*3+2])}function Lt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return v_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new qu[i.type]().fromJSON(i)),new s(n,t.options)}},x_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,a),new Et(o,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-u),new Et(d,1-p),new Et(x,1-g)]:[new Et(o,1-l),new Et(h,1-u),new Et(f,1-p),new Et(m,1-g)]}};function v_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fl=class s extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},_r=class s extends se{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new z,d=new Et,f=new z,p=new z,x=new z,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,b=Math.sin(M),E=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let _=l[3*w+0]*b,y=l[3*w+1],A=l[3*w+0]*E;c.push(_,y,A)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let b=M+v*t.length,E=b,w=b+t.length,_=b+t.length+1,y=b+1;r.push(E,w,y),r.push(_,y,w)}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("uv",new Ht(o,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Oa=class s extends es{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},tn=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let b=M*u-r;p.push(b,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,b=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;f.push(M,b,w),f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Rs=class s extends se{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new z,p=new Et;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,b=v+n+1,E=v+n+2,w=v+1;o.push(M,b,w),o.push(b,E,w)}}this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yr=class s extends se{constructor(t=new Wn([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ii.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=ii.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],M=v[0]+u,b=v[1]+u,E=v[2]+u;n.push(M,b,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return __(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function __(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var en=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,d=new z,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,b=a+M*o,E=t*Math.cos(b),w=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let A=y/e,R=i+A*r;u.x=-w*Math.cos(R),u.y=E,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],b=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&f.push(M,b,w),(g!==n-1||l<Math.PI)&&f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pl=class s extends es{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},is=class s extends se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new z,f=new z,p=new z;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,b=(i+1)*x+m;l.push(g,v,b),l.push(v,M,b)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ml=class s extends se{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new z,d=new z,f=new z,p=new z,x=new z,m=new z,g=new z;for(let M=0;M<=n;++M){let b=M/n*r*Math.PI*2;v(b,r,a,t,f),v(b+.01,r,a,t,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let E=0;E<=i;++E){let w=E/i*Math.PI*2,_=-e*Math.cos(w),y=e*Math.sin(w);u.x=f.x+(_*g.x+y*x.x),u.y=f.y+(_*g.y+y*x.y),u.z=f.z+(_*g.z+y*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(M/n),h.push(E/i)}}for(let M=1;M<=n;M++)for(let b=1;b<=i;b++){let E=(i+1)*(M-1)+(b-1),w=(i+1)*M+(b-1),_=(i+1)*M+b,y=(i+1)*(M-1)+b;o.push(E,w,y),o.push(w,_,y)}this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2));function v(M,b,E,w,_){let y=Math.cos(M),A=Math.sin(M),R=E/b*M,C=Math.cos(R);_.x=w*(2+C)*.5*y,_.y=w*(2+C)*A*.5,_.z=w*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},gl=class s extends se{constructor(t=new Na(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Et,h=new z,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let b=a.normals[M],E=a.binormals[M];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,y=Math.sin(_),A=-Math.cos(_);l.x=A*b.x+y*E.x,l.y=A*b.y+y*E.y,l.z=A*b.z+y*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let b=1;b<=i;b++){let E=(i+1)*(M-1)+(b-1),w=(i+1)*M+(b-1),_=(i+1)*M+b,y=(i+1)*(M-1)+b;p.push(E,w,y),p.push(w,_,y)}}function v(){for(let M=0;M<=e;M++)for(let b=0;b<=i;b++)c.x=M/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new qu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},br=class extends se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new z,r=new z;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,x=d+f;p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Xm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Xm(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ht(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Xm(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var qm=Object.freeze({__proto__:null,BoxGeometry:de,CapsuleGeometry:hn,CircleGeometry:Jn,ConeGeometry:Ai,CylinderGeometry:ke,DodecahedronGeometry:il,EdgesGeometry:sl,ExtrudeGeometry:ns,IcosahedronGeometry:fl,LatheGeometry:_r,OctahedronGeometry:Oa,PlaneGeometry:tn,PolyhedronGeometry:es,RingGeometry:Rs,ShapeGeometry:yr,SphereGeometry:en,TetrahedronGeometry:pl,TorusGeometry:is,TorusKnotGeometry:ml,TubeGeometry:gl,WireframeGeometry:br}),Dn=class extends $e{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ct(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Fr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ym(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ym(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Tn(s){let t={};for(let e=0;e<s.length;e++){let n=Fr(s[e]);for(let i in n)t[i]=n[i]}return t}function Ym(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function y_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var qn={clone:Fr,merge:Tn},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends $e{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=y_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cs=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends $e{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},si=class extends Ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},xl=class extends $e{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends $e{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ct(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_l=class extends $e{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Mr=class extends $e{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ps=class extends $e{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends $e{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yl=class extends $e{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ct(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Di,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},bl=class extends ln{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function fi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ma(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function yg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function wf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function bg(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function S_(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){u.push(c.times[f]);for(let x=0;x<h;++x)d.push(c.values[f*h+x])}}u.length!==0&&(c.times=fi(u,c.times.constructor),c.values=fi(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function w_(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[p]){let g=p*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new Oe().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let v=g*f+d;if(l==="quaternion")Oe.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let M=f-d*2;for(let b=0;b<M;++b)c.values[v+b]-=x[b]}}}return s.blendMode=Xh,s}var Yu=class{static convertArray(t,e){return fi(t,e)}static isTypedArray(t){return lg(t)}static hasTangents(t){return ma(t)}static getKeyframeOrder(t){return yg(t)}static sortedArray(t,e,n){return wf(t,e,n)}static flattenJSON(t,e,n,i){bg(t,e,n,i)}static subclip(t,e,n,i,r=30){return S_(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return w_(t,e,n,i)}},ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ys:r=t,o=2*e-n;break;case _a:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ys:a=t,l=2*n-e;break;case _a:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+b*a[u+E];return r}},za=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sl=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],b=t*d+p*2,E=h[b],w=h[b+1],_=T_(n,e,v,E,i);r[p]=Mg(_,x,M,w,m)}return r}};function Mg(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function E_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function T_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Mg(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=E_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fi(e,this.TimeBufferType),this.values=fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fi(t.times,Array),values:fi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ma(t.settings)&&(n.settings={inTangents:fi(t.settings.inTangents,Array),outTangents:fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break;case Cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ma(this.settings)&&(jm(this.settings.inTangents,t),jm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ma(this.settings)&&($m(this.settings.inTangents,t),$m(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&lg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ma(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function jm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function $m(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=qo;var Ri=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=va;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};ka.prototype.ValueTypeName="color";var Sr=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};Sr.prototype.ValueTypeName="number";var El=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=va;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};Ga.prototype.ValueTypeName="vector";var Is=class{constructor(t="",e=-1,n=[],i=bc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(R_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=yg(l);l=wf(l,1,h),c=wf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Sr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function A_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return Ga;case"color":return ka;case"quaternion":return wr;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function R_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=A_(s.type);if(s.times===void 0){let n=[],i=[];bg(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ma(s.settings)&&(e.settings={inTangents:fi(s.settings.inTangents,Float32Array),outTangents:fi(s.settings.outTangents,Float32Array)}),e}var mi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Zm(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Zm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zm(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ha=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Ha,dn=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},Ef=class extends Error{constructor(t,e){super(t),this.response=e}},ri=class extends dn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=mi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ji[t]!==void 0){ji[t].push({onLoad:e,onProgress:n,onError:i});return}ji[t]=[],ji[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:b})=>{if(M)g.close();else{x+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){let y=h[w];y.onProgress&&y.onProgress(E)}g.enqueue(b),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Ef(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{mi.add(`file:${t}`,c);let h=ji[t];delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ju=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Jt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Is.parse(t[n]);e.push(i)}return e}},$u=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new mr,l=new ri(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(d){let f=r.parse(d,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Te),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let x=0;x<d.mipmapCount;x++)a[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+x]),a[p].format=d.format,a[p].width=d.width,a[p].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Te),o.format=d.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},ca=new WeakMap,Ls=class extends dn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=mi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ca.get(a);u===void 0&&(u=[],ca.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=ba("img");function l(){h(),e&&e(this);let u=ca.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ca.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),mi.remove(`image:${t}`);let d=ca.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ca.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Zu=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=new Ts;r.colorSpace=Fe;let a=new Ls(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Va=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new un,o=new ri(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Jt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new un;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Pn,t.wrapT=e.wrapT!==void 0?e.wrapT:Pn,t.magFilter=e.magFilter!==void 0?e.magFilter:Te,t.minFilter=e.minFilter!==void 0?e.minFilter:Te,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Xn),e.mipmapCount===1&&(t.minFilter=Te),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Ku=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=new Be,a=new Ls(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},xi=class extends ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tl=class extends xi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},df=new te,Km=new z,Jm=new z,Er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Km.setFromMatrixPosition(t.matrixWorld),e.position.copy(Km),Jm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(df,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(df)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_u=new z,yu=new Oe,Mi=new z,Tr=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_u,yu,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,yu,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_u,yu,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,yu,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new z,Qm=new Et,t0=new Et,Xe=class extends Tr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Qm,t0),e.subVectors(t0,Qm)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tf=class extends Er{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=lr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Al=class extends xi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Af=class extends Er{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Ar=class extends xi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rs=class extends Tr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rf=class extends Er{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Rf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Rl=class extends xi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Cl=class extends xi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Wa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new z)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Pl=class extends xi{constructor(t=new Wa,e=1){super(void 0,e),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},e0={},Il=class s extends dn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Jt(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Dn,SpriteMaterial:Es,RawShaderMaterial:Cs,ShaderMaterial:qe,PointsMaterial:Ra,MeshPhysicalMaterial:si,MeshStandardMaterial:Ce,MeshPhongMaterial:xl,MeshToonMaterial:vl,MeshNormalMaterial:_l,MeshLambertMaterial:Mr,MeshDepthMaterial:Ps,MeshDistanceMaterial:Ba,MeshBasicMaterial:Ln,MeshMatcapMaterial:yl,LineDashedMaterial:bl,LineBasicMaterial:ln,Material:$e,...e0}[t],i;return n===void 0?(Si(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new $e):i=new n,i}static registerMaterial(t,e){e0[t]=e}},Xa=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Rr=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ll=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):Jt(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),v=pa(m.type,g),M=new fr(v,m.stride);return M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),e[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new Rr:new se,o=t.data.index;if(o!==void 0){let f=pa(o.type,o.array);a.setIndex(new xe(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new wn(m,p.itemSize,p.offset,p.normalized)}else{let m=pa(p.type,p.array),g=p.isInstancedBufferAttribute?ts:xe;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(f,x)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let v=p[m],M;if(v.isInterleavedBufferAttribute){let b=i(t.data,v.data);M=new wn(b,v.itemSize,v.offset,v.normalized)}else{let b=pa(v.type,v.array);M=new xe(b,v.itemSize,v.normalized)}v.name!==void 0&&(M.name=v.name),v.usage!==void 0&&M.setUsage(v.usage),v.gpuType!==void 0&&(M.gpuType=v.gpuType),x.push(M)}a.morphAttributes[f]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let x=u[f];a.addGroup(x.start,x.count,x.materialIndex)}let d=t.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new Le().fromJSON(d)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},ff={},Ju=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Xa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),Jt("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),Jt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Xa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new ri(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){ff[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Wn().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Jo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Ll;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in qm?o=qm[l.type].fromJSON(l,e):l.type in ff?o=ff[l.type].fromJSON(l,e):Bt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Il;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Is.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:pa(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ha(e);r=new Ls(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new un(g.data,g.width,g.height)))}i[u.uuid]=new Zn(f)}else{let f=o(u.url);i[u.uuid]=new Zn(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:pa(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ls(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new un(p.data,p.width,p.height)))}n[l.uuid]=new Zn(h)}else{let h=await r(l.url);n[l.uuid]=new Zn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Bt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Bt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Bt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Ts,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new un:h=new Be,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,C_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],n0),h.wrapT=n(o.wrap[1],n0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,i0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,i0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(d){return e[d]===void 0&&Bt("ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let m=d[p];n[m]===void 0&&Bt("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[d]===void 0&&Bt("ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&Bt("ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(t.type){case"Scene":a=new Ki,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Ct(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new $o(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new jo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Xe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new rs(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new Rl(t.color,t.intensity);break;case"DirectionalLight":a=new Ds(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Ar(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Cl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Al(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Tl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let d=new Wa().fromArray(t.sh);a=new Pl(d,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new Ko(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Yt(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let f=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new En(h,u,f),a.instanceMatrix=new ts(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new ts(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Qo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new we().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Le().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds,a._availableGeometryIds=t.availableGeometryIds,a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Le().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new we().fromJSON(t.boundingBox));break;case"LOD":a=new Zo;break;case"Line":a=new gi(o(t.geometry),l(t.material));break;case"LineLoop":a=new tl(o(t.geometry),l(t.material));break;case"LineSegments":a=new Kn(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new el(o(t.geometry),l(t.material));break;case"Sprite":a=new pr(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new ie;break;case"Bone":a=new Ta;break;default:a=new ve}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new z().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],e,n,i,r))}if(t.animations!==void 0){let d=t.animations;for(let f=0;f<d.length;f++){let p=d[f];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let d=t.levels;for(let f=0;f<d.length;f++){let p=d[f],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Bt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ve}})}},C_={UVMapping:Bl,CubeReflectionMapping:Ii,CubeRefractionMapping:Os,EquirectangularReflectionMapping:Bs,EquirectangularRefractionMapping:eo},n0={RepeatWrapping:bs,ClampToEdgeWrapping:Pn,MirroredRepeatWrapping:xa},i0={NearestFilter:Ie,NearestMipmapNearestFilter:Bh,NearestMipmapLinearFilter:Dr,LinearFilter:Te,LinearMipmapNearestFilter:no,LinearMipmapLinearFilter:Xn},pf=new WeakMap,Qu=class extends dn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=mi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{pf.has(a)===!0?(i&&i(pf.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),pf.set(l,c),mi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});mi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bu,qa=class{static getContext(){return bu===void 0&&(bu=new(window.AudioContext||window.webkitAudioContext)),bu}static setContext(t){bu=t}},th=class extends dn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=qa.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){e(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Jt(l),r.manager.itemError(t)}}},s0=new te,r0=new te,Qs=new te,eh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Xe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Xe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Qs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(ar*e.fov*.5)/e.zoom,o,l;r0.elements[12]=-i,s0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,Qs.elements[0]=2*e.near/(l-o),Qs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Qs),o=-a*e.aspect-r,l=a*e.aspect-r,Qs.elements[0]=2*e.near/(l-o),Qs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Qs)}this.cameraL.matrix.copy(t.matrixWorld).multiply(r0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(s0),this.cameraR.matrixWorldNeedsUpdate=!0}},ua=-90,ha=1,Cr=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(ua,ha,t,e);i.layers=this.layers,this.add(i);let r=new Xe(ua,ha,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ua,ha,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ua,ha,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ua,ha,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ua,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Pr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=P_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function P_(){this._document.hidden===!1&&this.reset()}var tr=new z,mf=new Oe,I_=new z,er=new z,nr=new z,nh=class extends ve{constructor(){super(),this.type="AudioListener",this.context=qa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Pr}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(tr,mf,I_),er.set(0,0,-1).applyQuaternion(mf),nr.set(0,1,0).applyQuaternion(mf),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(tr.x,n),e.positionY.linearRampToValueAtTime(tr.y,n),e.positionZ.linearRampToValueAtTime(tr.z,n),e.forwardX.linearRampToValueAtTime(er.x,n),e.forwardY.linearRampToValueAtTime(er.y,n),e.forwardZ.linearRampToValueAtTime(er.z,n),e.upX.linearRampToValueAtTime(nr.x,n),e.upY.linearRampToValueAtTime(nr.y,n),e.upZ.linearRampToValueAtTime(nr.z,n)}else e.setPosition(tr.x,tr.y,tr.z),e.setOrientation(er.x,er.y,er.z,nr.x,nr.y,nr.z)}},Nl=class extends ve{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Bt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Bt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Bt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Bt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Bt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Bt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Bt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Bt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},ir=new z,a0=new Oe,L_=new z,sr=new z,ih=class extends Nl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ir,a0,L_),sr.set(0,0,1).applyQuaternion(a0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(ir.x,n),e.positionY.linearRampToValueAtTime(ir.y,n),e.positionZ.linearRampToValueAtTime(ir.z,n),e.orientationX.linearRampToValueAtTime(sr.x,n),e.orientationY.linearRampToValueAtTime(sr.y,n),e.orientationZ.linearRampToValueAtTime(sr.z,n)}else e.setPosition(ir.x,ir.y,ir.z),e.setOrientation(sr.x,sr.y,sr.z)}},sh=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Ul=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Oe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;Oe.multiplyQuaternionsFlat(t,a,t,e,t,n),Oe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},_p="\\[\\]\\.:\\/",D_=new RegExp("["+_p+"]","g"),yp="[^"+_p+"]",N_="[^"+_p.replace("\\.","")+"]",U_=/((?:WC+[\/:])*)/.source.replace("WC",yp),F_=/(WCOD+)?/.source.replace("WCOD",N_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yp),B_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yp),z_=new RegExp("^"+U_+F_+O_+B_+"$"),k_=["material","materials","bones","map"],Cf=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D_,"")}static parseTrackName(t){let e=z_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Cf;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=oi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(d);for(let x=0,m=a;x!==m;++x)r[x].push(new Se(d,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[f]=x,t[x]=d;for(let g=0,v=a;g!==v;++g){let M=r[g],b=M[x],E=M[p];M[p]=b,E===void 0&&(E=new Se(d,n[g],i[g])),M[x]=E}}else t[p]!==o&&Jt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let f=0,p=i;f!==p;++f){let x=n[f],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let d=--r,f=t[d],p=--a,x=t[p];u!==d&&(e[f.uuid]=u),t[u]=f,d!==p&&(e[x.uuid]=d),t[d]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],M=v[d],b=v[p];v[u]=M,v[d]=b,v.pop()}}else{let d=--a,f=t[d];u!==d&&(e[f.uuid]=u),t[u]=f,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[u]=m[d],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new Se(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Fl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:_s,endingEnd:_s};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ip,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Xh:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case bc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===sp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===np){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=ys,i.endingEnd=ys):(t?i.endingStart=this.zeroSlopeAtStart?ys:_s:i.endingStart=_a,e?i.endingEnd=this.zeroSlopeAtEnd?ys:_s:i.endingEnd=_a)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},G_=new Float32Array(1),ah=class extends Gn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Ul(Se.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new za(new Float32Array(2),new Float32Array(2),1,G_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Is.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=bc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Is.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},oh=class extends Sa{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ur(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},lh=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},H_=0,ch=class extends Gn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:H_++}),this.name="",this.usage=Mc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},as=class extends fr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},uh=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},o0=new te,Pi=class{constructor(t,e,n=0,i=1/0){this.ray=new Qi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return o0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(o0),this}intersectObject(t,e=!0,n=[]){return Pf(t,this,n,e),n.sort(l0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pf(t[i],this,n,e);return n.sort(l0),n}};function l0(s,t){return s.distance-t.distance}function Pf(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Pf(r[a],t,e,!0)}}var hh=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Bt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},dh=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},fh=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Ep=class Ep{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ep.prototype.isMatrix2=!0;var ph=Ep,c0=new Et,Ol=class{constructor(t=new Et(1/0,1/0),e=new Et(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=c0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,c0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},u0=new z,Mu=new z,da=new z,fa=new z,gf=new z,V_=new z,W_=new z,Ya=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){u0.subVectors(t,this.start),Mu.subVectors(this.end,this.start);let n=Mu.dot(Mu);if(n===0)return 0;let r=Mu.dot(u0)/n;return e&&(r=ne(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=V_,n=W_){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;da.subVectors(c,o),fa.subVectors(h,l),gf.subVectors(o,l);let u=da.dot(da),d=fa.dot(fa),f=fa.dot(gf);if(u<=i&&d<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=f/d,a=ne(a,0,1);else{let p=da.dot(gf);if(d<=i)a=0,r=ne(-p/u,0,1);else{let x=da.dot(fa),m=u*d-x*x;m!==0?r=ne((x*f-p*d)/m,0,1):r=0,a=(x*r+f)/d,a<0?(a=0,r=ne(-p/u,0,1)):a>1&&(a=1,r=ne((x-p)/u,0,1))}}return e.copy(o).addScaledVector(da,r),n.copy(l).addScaledVector(fa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},h0=new z,mh=class extends ve{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new se,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ht(i,3));let r=new ln({fog:!1,toneMapped:!1});this.cone=new Kn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),h0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(h0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},vs=new z,Su=new te,xf=new te,gh=class extends Kn{constructor(t){let e=Sg(t),n=new se,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ht(i,3)),n.setAttribute("color",new Ht(r,3));let a=new ln({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ct(255),l=new Ct(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");xf.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Su.multiplyMatrices(xf,o.matrixWorld),vs.setFromMatrixPosition(Su),i.setXYZ(a,vs.x,vs.y,vs.z),Su.multiplyMatrices(xf,o.parent.matrixWorld),vs.setFromMatrixPosition(Su),i.setXYZ(a+1,vs.x,vs.y,vs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Sg(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...Sg(s.children[e]));return t}var xh=class extends Yt{constructor(t,e,n){let i=new en(e,4,2),r=new Ln({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},X_=new z,d0=new Ct,f0=new Ct,vh=class extends ve{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Oa(e);i.rotateY(Math.PI*.5),this.material=new Ln({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new xe(a,3)),this.add(new Yt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");d0.copy(this.light.color),f0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?d0:f0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(X_.setFromMatrixPosition(this.light.matrixWorld).negate())}},_h=class extends Kn{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ct(n),i=new Ct(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=e;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=d===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new se;h.setAttribute("position",new Ht(l,3)),h.setAttribute("color",new Ht(c,3));let u=new ln({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},yh=class extends Kn{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Ct(r),a=new Ct(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let d=u/e*(Math.PI*2),f=Math.sin(d)*t,p=Math.cos(d)*t;o.push(0,0,0),o.push(f,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let d=u&1?r:a,f=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;o.push(m,0,g),l.push(d.r,d.g,d.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,o.push(m,0,g),l.push(d.r,d.g,d.b)}}let c=new se;c.setAttribute("position",new Ht(o,3)),c.setAttribute("color",new Ht(l,3));let h=new ln({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},p0=new z,wu=new z,m0=new z,bh=class extends ve{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new se;i.setAttribute("position",new Ht([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new ln({fog:!1,toneMapped:!1});this.lightPlane=new gi(i,r),this.add(this.lightPlane),i=new se,i.setAttribute("position",new Ht([0,0,0,0,0,1],3)),this.targetLine=new gi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),p0.setFromMatrixPosition(this.light.matrixWorld),wu.setFromMatrixPosition(this.light.target.matrixWorld),m0.subVectors(wu,p0),this.lightPlane.lookAt(wu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(wu),this.targetLine.scale.z=m0.length()}},Eu=new z,Ue=new Tr,Mh=class extends Kn{constructor(t){let e=new se,n=new ln({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new Ht(i,3)),e.setAttribute("color",new Ht(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ct(16755200),h=new Ct(16711680),u=new Ct(43775),d=new Ct(16777215),f=new Ct(3355443);this.setColors(c,h,u,d,f)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(Ue.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===kn)r=-1,a=1;else if(this.camera.coordinateSystem===Ss)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);We("c",e,t,Ue,0,0,r),We("t",e,t,Ue,0,0,a),We("n1",e,t,Ue,-n,-i,r),We("n2",e,t,Ue,n,-i,r),We("n3",e,t,Ue,-n,i,r),We("n4",e,t,Ue,n,i,r),We("f1",e,t,Ue,-n,-i,a),We("f2",e,t,Ue,n,-i,a),We("f3",e,t,Ue,-n,i,a),We("f4",e,t,Ue,n,i,a),We("u1",e,t,Ue,n*.7,i*1.1,r),We("u2",e,t,Ue,-n*.7,i*1.1,r),We("u3",e,t,Ue,0,i*2,r),We("cf1",e,t,Ue,-n,0,a),We("cf2",e,t,Ue,n,0,a),We("cf3",e,t,Ue,0,-i,a),We("cf4",e,t,Ue,0,i,a),We("cn1",e,t,Ue,-n,0,r),We("cn2",e,t,Ue,n,0,r),We("cn3",e,t,Ue,0,-i,r),We("cn4",e,t,Ue,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function We(s,t,e,n,i,r,a){Eu.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Eu.x,Eu.y,Eu.z)}}var Tu=new we,Sh=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new se;r.setIndex(new xe(n,1)),r.setAttribute("position",new xe(i,3)),super(r,new ln({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Tu.setFromObject(this.object),Tu.isEmpty())return;let t=Tu.min,e=Tu.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wh=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new se;r.setIndex(new xe(n,1)),r.setAttribute("position",new Ht(i,3)),super(r,new ln({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Eh=class extends gi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new se;a.setAttribute("position",new Ht(r,3)),a.computeBoundingSphere(),super(a,new ln({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new se;l.setAttribute("position",new Ht(o,3)),l.computeBoundingSphere(),this.add(new Yt(l,new Ln({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},g0=new z,Au,vf,Th=class extends ve{constructor(t=new z(0,0,1),e=new z(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Au===void 0&&(Au=new se,Au.setAttribute("position",new Ht([0,0,0,0,1,0],3)),vf=new Ai(.5,1,5,1),vf.translate(0,-.5,0)),this.position.copy(e),this.line=new gi(Au,new ln({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Yt(vf,new Ln({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{g0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(g0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ah=class extends Kn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new se;i.setAttribute("position",new Ht(e,3)),i.setAttribute("color",new Ht(n,3));let r=new ln({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Ct,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Rh=class{constructor(){this.type="ShapePath",this.color=new Ct,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new As,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Et);if(t(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);d.push(g)}}return d.length>1&&(d.sort((p,x)=>p-x),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Bt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ii.area(c);if(h===0)continue;let u=new Ol;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Wn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new As;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Ch=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function q_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Y_(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function j_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Qh(s,t,e,n){let i=$_(n);switch(e){case Vh:return s*t;case Hl:return s*t/i.components*i.byteLength;case io:return s*t/i.components*i.byteLength;case ls:return s*t*2/i.components*i.byteLength;case Vl:return s*t*2/i.components*i.byteLength;case Wh:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case Wl:return s*t*4/i.components*i.byteLength;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:case jl:return Math.max(s,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(s,8)*Math.max(t,8)/2;case $l:case Zl:case Jl:case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kl:case lo:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case co:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $_(s){switch(s){case Un:case zh:return{byteLength:1,components:1};case Nr:case kh:case Ge:return{byteLength:2,components:1};case kl:case Gl:return{byteLength:2,components:4};case Qn:case zl:case Qe:return{byteLength:4,components:1};case Gh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Ph=class{static contain(t,e){return q_(t,e)}static cover(t,e){return Y_(t,e)}static fill(t){return j_(t)}static getByteLength(t,e,n,i){return Qh(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xg(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Z_(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var K_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,Q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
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
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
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
#endif`,ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yy=`#define PI 3.141592653589793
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
} // validated`,by=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,jy=`uniform sampler2D dfgLUT;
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
}`,$y=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ab=`#if defined( USE_POINTS_UV )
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
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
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
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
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
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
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
#endif`,yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ub=`float getShadowMask() {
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
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kb=`uniform sampler2D t2D;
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`uniform float backgroundBlurriness;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,sM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,hM=`uniform vec3 diffuse;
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
}`,dM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,xM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,yM=`#define STANDARD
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
}`,bM=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,SM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,EM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,RM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:K_,alphahash_pars_fragment:J_,alphamap_fragment:Q_,alphamap_pars_fragment:ty,alphatest_fragment:ey,alphatest_pars_fragment:ny,aomap_fragment:iy,aomap_pars_fragment:sy,batching_pars_vertex:ry,batching_vertex:ay,begin_vertex:oy,beginnormal_vertex:ly,bsdfs:cy,iridescence_fragment:uy,bumpmap_pars_fragment:hy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:py,clipping_planes_vertex:my,color_fragment:gy,color_pars_fragment:xy,color_pars_vertex:vy,color_vertex:_y,common:yy,defaultnormal_vertex:by,displacementmap_pars_vertex:My,displacementmap_vertex:Sy,emissivemap_fragment:wy,emissivemap_pars_fragment:Ey,colorspace_fragment:Ty,colorspace_pars_fragment:Ay,envmap_fragment:Ry,envmap_common_pars_fragment:Cy,envmap_pars_fragment:Py,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Hy,envmap_vertex:Ly,fog_vertex:Dy,fog_pars_vertex:Ny,fog_fragment:Uy,fog_pars_fragment:Fy,gradientmap_pars_fragment:Oy,lightmap_pars_fragment:By,lights_lambert_fragment:zy,lights_lambert_pars_fragment:ky,lights_pars_begin:Gy,lights_toon_fragment:Vy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:jy,lights_fragment_begin:$y,lights_fragment_maps:Zy,lights_fragment_end:Ky,lightprobes_pars_fragment:Jy,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:sb,map_particle_fragment:rb,map_particle_pars_fragment:ab,metalnessmap_fragment:ob,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:hb,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:xb,normal_vertex:vb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:yb,clearcoat_normal_fragment_maps:bb,clearcoat_pars_fragment:Mb,iridescence_pars_fragment:Sb,opaque_fragment:wb,packing:Eb,premultiplied_alpha_fragment:Tb,project_vertex:Ab,dithering_fragment:Rb,dithering_pars_fragment:Cb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Db,shadowmap_vertex:Nb,shadowmask_pars_fragment:Ub,skinbase_vertex:Fb,skinning_pars_vertex:Ob,skinning_vertex:Bb,skinnormal_vertex:zb,specularmap_fragment:kb,specularmap_pars_fragment:Gb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Vb,transmission_fragment:Wb,transmission_pars_fragment:Xb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:jb,worldpos_vertex:$b,background_vert:Zb,background_frag:Kb,backgroundCube_vert:Jb,backgroundCube_frag:Qb,cube_vert:tM,cube_frag:eM,depth_vert:nM,depth_frag:iM,distance_vert:sM,distance_frag:rM,equirect_vert:aM,equirect_frag:oM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:uM,meshbasic_frag:hM,meshlambert_vert:dM,meshlambert_frag:fM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:xM,meshphong_vert:vM,meshphong_frag:_M,meshphysical_vert:yM,meshphysical_frag:bM,meshtoon_vert:MM,meshtoon_frag:SM,points_vert:wM,points_frag:EM,shadow_vert:TM,shadow_frag:AM,sprite_vert:RM,sprite_frag:CM},Ut={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},An={basic:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Tn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Tn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Tn([Ut.points,Ut.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Tn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Tn([Ut.common,Ut.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Tn([Ut.sprite,Ut.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Tn([Ut.common,Ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Tn([Ut.lights,Ut.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};An.physical={uniforms:Tn([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var td={r:0,b:0,g:0},PM=new te,qg=new re;qg.set(-1,0,0,0,1,0,0,0,1);function IM(s,t,e,n,i,r){let a=new Ct(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let b=v.backgroundBlurriness>0;M=t.get(M,b)}return M}function p(v){let M=!1,b=f(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let b=f(M);b&&b.isCubeTexture?(c===void 0&&(c=new Yt(new de(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Fr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qg),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Yt(new tn(2,2),new qe({name:"BackgroundMaterial",uniforms:Fr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(td,xp(s)),e.buffers.color.setClear(td.r,td.g,td.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function LM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(C,I,D,S,T){let L=!1,F=u(C,S,D,I);r!==F&&(r=F,c(r.object)),L=f(C,S,D,T),L&&p(C,S,D,T),T!==null&&t.update(T,s.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,b(C,I,D,S),T!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,I,D,S){let T=S.wireframe===!0,L=n[I.id];L===void 0&&(L={},n[I.id]=L);let F=C.isInstancedMesh===!0?C.id:0,U=L[F];U===void 0&&(U={},L[F]=U);let k=U[D.id];k===void 0&&(k={},U[D.id]=k);let Y=k[T];return Y===void 0&&(Y=d(l()),k[T]=Y),Y}function d(C){let I=[],D=[],S=[];for(let T=0;T<e;T++)I[T]=0,D[T]=0,S[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:S,object:C,attributes:{},index:null}}function f(C,I,D,S){let T=r.attributes,L=I.attributes,F=0,U=D.getAttributes();for(let k in U)if(U[k].location>=0){let H=T[k],q=L[k];if(q===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;F++}return r.attributesNum!==F||r.index!==S}function p(C,I,D,S){let T={},L=I.attributes,F=0,U=D.getAttributes();for(let k in U)if(U[k].location>=0){let H=L[k];H===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let q={};q.attribute=H,H&&H.data&&(q.data=H.data),T[k]=q,F++}r.attributes=T,r.attributesNum=F,r.index=S}function x(){let C=r.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let D=r.newAttributes,S=r.enabledAttributes,T=r.attributeDivisors;D[C]=1,S[C]===0&&(s.enableVertexAttribArray(C),S[C]=1),T[C]!==I&&(s.vertexAttribDivisor(C,I),T[C]=I)}function v(){let C=r.newAttributes,I=r.enabledAttributes;for(let D=0,S=I.length;D<S;D++)I[D]!==C[D]&&(s.disableVertexAttribArray(D),I[D]=0)}function M(C,I,D,S,T,L,F){F===!0?s.vertexAttribIPointer(C,I,D,T,L):s.vertexAttribPointer(C,I,D,S,T,L)}function b(C,I,D,S){x();let T=S.attributes,L=D.getAttributes(),F=I.defaultAttributeValues;for(let U in L){let k=L[U];if(k.location>=0){let Y=T[U];if(Y===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let H=Y.normalized,q=Y.itemSize,j=t.get(Y);if(j===void 0)continue;let G=j.buffer,it=j.type,nt=j.bytesPerElement,Q=it===s.INT||it===s.UNSIGNED_INT||Y.gpuType===zl;if(Y.isInterleavedBufferAttribute){let rt=Y.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,mt=Y.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)g(k.location+at,rt.meshPerAttribute);C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<k.locationSize;at++)m(k.location+at);s.bindBuffer(s.ARRAY_BUFFER,G);for(let at=0;at<k.locationSize;at++)M(k.location+at,q/k.locationSize,it,H,St*nt,(mt+q/k.locationSize*at)*nt,Q)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt,Y.meshPerAttribute);C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);s.bindBuffer(s.ARRAY_BUFFER,G);for(let rt=0;rt<k.locationSize;rt++)M(k.location+rt,q/k.locationSize,it,H,q*nt,q/k.locationSize*rt*nt,Q)}}else if(F!==void 0){let H=F[U];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(k.location,H);break;case 3:s.vertexAttrib3fv(k.location,H);break;case 4:s.vertexAttrib4fv(k.location,H);break;default:s.vertexAttrib1fv(k.location,H)}}}}v()}function E(){A();for(let C in n){let I=n[C];for(let D in I){let S=I[D];for(let T in S){let L=S[T];for(let F in L)h(L[F].object),delete L[F];delete S[T]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let D in I){let S=I[D];for(let T in S){let L=S[T];for(let F in L)h(L[F].object),delete L[F];delete S[T]}}delete n[C.id]}function _(C){for(let I in n){let D=n[I];for(let S in D){let T=D[S];if(T[C.id]===void 0)continue;let L=T[C.id];for(let F in L)h(L[F].object),delete L[F];delete T[C.id]}}}function y(C){for(let I in n){let D=n[I],S=C.isInstancedMesh===!0?C.id:0,T=D[S];if(T!==void 0){for(let L in T){let F=T[L];for(let U in F)h(F[U].object),delete F[U];delete T[L]}delete D[S],Object.keys(D).length===0&&delete n[I]}}}function A(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function DM(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function NM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==In&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Qe&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:w}}function UM(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,b=g.clippingState||null;l.value=b,b=h(p,d,M,f);for(let E=0;E!==M;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==x;++M,b+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ho=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ts(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new de(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ai});r.uniforms.tEquirect.value=e;let a=new Yt(i,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Te),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},wg=256,FM=3,OM=20,Yg=256,jg=16,BM=3,zM=new z,kM=new Ct,Or=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Yt(new de(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=zM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(kM));let m=new Cr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wg,mp(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===Os?this._setSize(t.image.length===0?wg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Eg(t,!1,!1),n=Math.log2(t)-FM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ii||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=GM(),this._integrationMaterial=HM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-BM)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=VM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Eg(s,t,e){return new ho(s,{minFilter:Xn,generateMipmaps:t,type:Ge,colorSpace:Ms,depthBuffer:e})}function Tc(s,t,e){return new qe({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Ze,blending:ai,depthTest:!1,depthWrite:!1})}function GM(){return Tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yg}u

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
	`)}function HM(){return Tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jg}},`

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
	`)}function VM(){return Tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OM}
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
	`)}function Tg(){return Tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ag(){return Tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function WM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Bs||f===eo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ho(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Bs||f===eo,x=f===Ii||f===Os;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Or(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Or(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Bs?d.mapping=Ii:f===eo&&(d.mapping=Os),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function XM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Si("WebGLRenderer: "+n+" extension not supported."),i}}}function qM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ea:wa,b=new M(Math.ceil(v/3)*6,1),E=b.array;if(x!==null){let _=x.array;g=x.version;for(let y=0,A=0;y<v;y+=3){let R=_[y+0],C=_[y+1],I=_[y+2];E[A++]=R,E[A++]=C,E[A++]=C,E[A++]=I,E[A++]=I,E[A++]=R}}else{g=m.version;for(let _=0,y=0;_<v;_+=3){let A=_+0,R=_+1,C=_+2;E[y++]=A,E[y++]=R,E[y++]=R,E[y++]=C,E[y++]=C,E[y++]=A}}b.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function YM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $M(s,t,e){let n=new WeakMap,i=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*E*4*u),_=new cr(w,b,E,u);_.type=Qe,_.needsUpdate=!0;let y=M*4;for(let R=0;R<u;R++){let C=m[R],I=g[R],D=v[R],S=b*E*4*R;for(let T=0;T<C.count;T++){let L=T*y;f===!0&&(i.fromBufferAttribute(C,T),w[S+L+0]=i.x,w[S+L+1]=i.y,w[S+L+2]=i.z,w[S+L+3]=0),p===!0&&(i.fromBufferAttribute(I,T),w[S+L+4]=i.x,w[S+L+5]=i.y,w[S+L+6]=i.z,w[S+L+7]=0),x===!0&&(i.fromBufferAttribute(D,T),w[S+L+8]=i.x,w[S+L+9]=i.y,w[S+L+10]=i.z,w[S+L+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Et(b,E)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ZM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var KM={[$a]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Ka]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[to]:"AGX_TONE_MAPPING",[Fs]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function JM(s,t,e,n,i,r){let a=new ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new se;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new Cs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(h,u),f=new rs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],b=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<M.length;_++){let y=M[_];y.setSize&&y.setSize(E,w)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&o===null&&(o=new ze(w,_,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),l=new ze(w,_,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let y=i===!0&&M.some(A=>A.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ti(w,_),r===!0&&(c.format=Li,c.type=zs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(w,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(m||E.toneMapping===vi&&M.length===0)return!1;if(v=w,w!==null){let _=w.width,y=w.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(E,w){E.toneMapping=g,m=!0;let _=a,y=o;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(E,y,_,w),R.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},ue.getTransfer(p)===be&&(u.defines.SRGB_TRANSFER="");let A=KM[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $g=new Be,Zg=new Ti(1,1),Kg=new Ca(1),Jg=new cr,Qg=new ur,tx=new Ts,Rg=[],Cg=[],Pg=new Float32Array(16),Ig=new Float32Array(9),Lg=new Float32Array(4);function fo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Rg[i];if(r===void 0&&(r=new Float32Array(i),Rg[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nd(s,t){let e=Cg[t];e===void 0&&(e=new Int32Array(t),Cg[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function QM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function eS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function nS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function iS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Lg.set(n),s.uniformMatrix2fv(this.addr,!1,Lg),sn(e,n)}}function sS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ig.set(n),s.uniformMatrix3fv(this.addr,!1,Ig),sn(e,n)}}function rS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Pg.set(n),s.uniformMatrix4fv(this.addr,!1,Pg),sn(e,n)}}function aS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function oS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function lS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function cS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function uS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function dS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function fS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function id(s){return s.version===0&&(s.compareFunction=$h,s.needsUpdate=!0),s}function pS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=id(Zg):r=$g,e.setTexture2D(t||r,i)}function mS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qg,i)}function gS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=id(Kg):r=tx,e.setTextureCube(t||r,i)}function xS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jg,i)}function vS(s){switch(s){case 5126:return QM;case 35664:return tS;case 35665:return eS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return aS;case 35667:case 35671:return oS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return uS;case 36294:return hS;case 36295:return dS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return xS}}function _S(s,t){s.uniform1fv(this.addr,t)}function yS(s,t){let e=fo(t,this.size,2);s.uniform2fv(this.addr,e)}function bS(s,t){let e=fo(t,this.size,3);s.uniform3fv(this.addr,e)}function MS(s,t){let e=fo(t,this.size,4);s.uniform4fv(this.addr,e)}function SS(s,t){let e=fo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wS(s,t){let e=fo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ES(s,t){let e=fo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function TS(s,t){s.uniform1iv(this.addr,t)}function AS(s,t){s.uniform2iv(this.addr,t)}function RS(s,t){s.uniform3iv(this.addr,t)}function CS(s,t){s.uniform4iv(this.addr,t)}function PS(s,t){s.uniform1uiv(this.addr,t)}function IS(s,t){s.uniform2uiv(this.addr,t)}function LS(s,t){s.uniform3uiv(this.addr,t)}function DS(s,t){s.uniform4uiv(this.addr,t)}function NS(s,t,e){let n=this.cache,i=t.length,r=nd(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=id(Zg):a=$g;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function US(s,t,e){let n=this.cache,i=t.length,r=nd(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Qg,r[a])}function FS(s,t,e){let n=this.cache,i=t.length,r=nd(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=id(Kg):a=tx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function OS(s,t,e){let n=this.cache,i=t.length,r=nd(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Jg,r[a])}function BS(s){switch(s){case 5126:return _S;case 35664:return yS;case 35665:return bS;case 35666:return MS;case 35674:return SS;case 35675:return wS;case 35676:return ES;case 5124:case 35670:return TS;case 35667:case 35671:return AS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return IS;case 36295:return LS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return NS;case 35679:case 36299:case 36307:return US;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return OS}}var Rp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vS(e.type)}},Cp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BS(e.type)}},Pp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Tp=/(\w+)(\])?(\[|\.)?/g;function Dg(s,t){s.seq.push(t),s.map[t.id]=t}function zS(s,t,e){let n=s.name,i=n.length;for(Tp.lastIndex=0;;){let r=Tp.exec(n),a=Tp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Dg(e,c===void 0?new Rp(o,s,t):new Cp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Pp(o),Dg(e,u)),e=u}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ng(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var kS=37297,GS=0;function HS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ug=new re;function VS(s){ue._getMatrix(Ug,ue.workingColorSpace,s);let t=`mat3( ${Ug.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case ya:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Fg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+HS(s.getShaderSource(t),o)}else return r}function WS(s,t){let e=VS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XS={[$a]:"Linear",[Za]:"Reinhard",[Ka]:"Cineon",[Ja]:"ACESFilmic",[to]:"AgX",[Fs]:"Neutral",[Qa]:"Custom"};function qS(s,t){let e=XS[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ed=new z;function YS(){ue.getLuminanceCoefficients(ed);let s=ed.x.toFixed(4),t=ed.y.toFixed(4),e=ed.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wc).join(`
`)}function $S(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wc(s){return s!==""}function Og(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var KS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(s){return s.replace(KS,JS)}function JS(s,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ip(e)}var QS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(s){return s.replace(QS,t1)}function t1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kg(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var e1={[Ns]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function n1(s){return e1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[Os]:"ENVMAP_MODE_REFRACTION"};function s1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[ja]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function a1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":r1[s.combine]||"ENVMAP_BLENDING_NONE"}function o1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=n1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s1(e),u=a1(e),d=jS(e),f=$S(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wc).join(`
`),m.length>0&&(m+=`
`)):(x=[kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wc).join(`
`),m=[kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?le.tonemapping_pars_fragment:"",e.toneMapping!==vi?qS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,WS("linearToOutputTexel",e.outputColorSpace),YS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wc).join(`
`)),a=Ip(a),a=Og(a,e),a=Bg(a,e),o=Ip(o),o=Og(o,e),o=Bg(o,e),a=zg(a),o=zg(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,b=Ng(i,i.VERTEX_SHADER,v),E=Ng(i,i.FRAGMENT_SHADER,M);i.attachShader(p,b),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(b)||"",D=i.getShaderInfoLog(E)||"",S=C.trim(),T=I.trim(),L=D.trim(),F=!0,U=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,E);else{let k=Fg(i,b,"vertex"),Y=Fg(i,E,"fragment");Jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+S+`
`+k+`
`+Y)}else S!==""?Bt("WebGLProgram: Program Info Log:",S):(T===""||L==="")&&(U=!1);U&&(R.diagnostics={runnable:F,programLog:S,vertexShader:{log:T,prefix:x},fragmentShader:{log:L,prefix:m}})}i.deleteShader(b),i.deleteShader(E),_=new uo(i,p),y=ZS(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,kS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=GS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var l1=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dp(t),e.set(t,n)),n}},Dp=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(s){return s===ls||s===lo||s===co}function u1(s,t,e,n,i,r){let a=new hr,o=new Lp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,A,R,C,I){let D=R.fog,S=C.geometry,T=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||T,L),U=d[_.type],k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let Y=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,H=Y!==void 0?Y.length:0,q=0;S.morphAttributes.position!==void 0&&(q=1),S.morphAttributes.normal!==void 0&&(q=2),S.morphAttributes.color!==void 0&&(q=3);let j,G,it,nt;if(U){let Nt=An[U];j=Nt.vertexShader,G=Nt.fragmentShader}else{j=_.vertexShader,G=_.fragmentShader;let Nt=o.getVertexShaderStage(_),_e=o.getFragmentShaderStage(_);o.update(_,Nt,_e),it=Nt.id,nt=_e.id}let Q=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),St=C.isInstancedMesh===!0,mt=C.isBatchedMesh===!0,at=!!_.map,_t=!!_.matcap,Lt=!!F,ft=Lt&&F.isPMREMTexture===!0,vt=!!_.aoMap,pt=!!_.lightMap,ct=!!_.bumpMap&&_.wireframe===!1,tt=!!_.normalMap,X=!!_.displacementMap,ot=!!_.emissiveMap,Mt=!!_.metalnessMap,It=!!_.roughnessMap,kt=_.anisotropy>0,J=_.clearcoat>0,ce=_.diffuseRoughness>0,jt=_.dispersion>0,ee=_.retroreflectivity>0,Pt=_.iridescence>0,he=_.sheen>0,zt=_.transmission>0,Gt=kt&&!!_.anisotropyMap,W=J&&!!_.clearcoatMap,P=J&&!!_.clearcoatNormalMap,ht=J&&!!_.clearcoatRoughnessMap,At=ce&&!!_.diffuseRoughnessMap,lt=Pt&&!!_.iridescenceMap,yt=Pt&&!!_.iridescenceThicknessMap,wt=he&&!!_.sheenColorMap,$=he&&!!_.sheenRoughnessMap,N=!!_.specularMap,Z=!!_.specularColorMap,O=!!_.specularIntensityMap,V=zt&&!!_.transmissionMap,K=zt&&!!_.thicknessMap,ut=!!_.gradientMap,st=!!_.alphaMap,dt=_.alphaTest>0,Dt=!!_.alphaHash,Vt=!!_.extensions,Rt=vi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let Xt=ft?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Qt={shaderID:U,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:G,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:mt,batchingColor:mt&&C._colorsTexture!==null,instancing:St,instancingColor:St&&C.instanceColor!==null,instancingMorph:St&&C.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:_t,envMap:Lt,envMapMode:Lt&&F.mapping,envMapPMREM:ft,envMapMaxLod:ft?Xt.length-1:null,envMapSize:ft?Xt[0].width:null,aoMap:vt,lightMap:pt,bumpMap:ct,normalMap:tt,displacementMap:X,emissiveMap:ot,normalMapObjectSpace:tt&&_.normalMapType===ap,normalMapTangentSpace:tt&&_.normalMapType===Di,packedNormalMap:tt&&_.normalMapType===Di&&c1(_.normalMap.format),metalnessMap:Mt,roughnessMap:It,anisotropy:kt,anisotropyMap:Gt,clearcoat:J,clearcoatMap:W,clearcoatNormalMap:P,clearcoatRoughnessMap:ht,diffuseRoughness:ce,diffuseRoughnessMap:At,dispersion:jt,retroreflection:ee,iridescence:Pt,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:he,sheenColorMap:wt,sheenRoughnessMap:$,specularMap:N,specularColorMap:Z,specularIntensityMap:O,transmission:zt,transmissionMap:V,thicknessMap:K,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Lr&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:Dt,combine:_.combine,mapUv:at&&f(_.map.channel),aoMapUv:vt&&f(_.aoMap.channel),lightMapUv:pt&&f(_.lightMap.channel),bumpMapUv:ct&&f(_.bumpMap.channel),normalMapUv:tt&&f(_.normalMap.channel),displacementMapUv:X&&f(_.displacementMap.channel),emissiveMapUv:ot&&f(_.emissiveMap.channel),metalnessMapUv:Mt&&f(_.metalnessMap.channel),roughnessMapUv:It&&f(_.roughnessMap.channel),anisotropyMapUv:Gt&&f(_.anisotropyMap.channel),clearcoatMapUv:W&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:N&&f(_.specularMap.channel),specularColorMapUv:Z&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:V&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(tt||kt),vertexNormals:!!S.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!S.attributes.uv&&(at||st),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||S.attributes.normal===void 0&&tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===be,decodeVideoTextureEmissive:ot&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(y,_),g(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let y=d[_.type],A;if(y){let R=An[y];A=qn.clone(R.uniforms)}else A=_.uniforms;return A}function M(_,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new o1(s,y,_,i),c.push(A),h.set(y,A)),A}function b(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function h1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function d1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||d1),n.length>1&&n.sort(f||Gg),i.length>1&&i.sort(f||Gg)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function f1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Hg,s.set(n,[a])):i>=r.length?(a=new Hg,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function p1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ct};break;case"SpotLight":e={position:new z,direction:new z,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function m1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var g1=0;function x1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function v1(s){let t=new p1,e=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,r=new te,a=new te;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,b=0,E=0,w=0,_=0,y=0,A=0,R=0;c.sort(x1);for(let I=0,D=c.length;I<D;I++){let S=c[I],T=S.color,L=S.intensity,F=S.distance,U=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===ls?U=S.shadow.map.texture:U=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=T.r*L,u+=T.g*L,d+=T.b*L;else if(S.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(S.sh.coefficients[k],L);R++}else if(S.isSunLight){let k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Y=S.shadow,H=e.get(S);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=U;let q=Y.getViewportCount();for(let j=0;j<q;j++)n.sunShadowMatrix[x+j]=Y.getMatrix(j),n.sunShadowCascade[x+j]=Y._cascadeData[j];x+=q,p++}n.sun[f]=k,f++}else if(S.isDirectionalLight){let k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Y=S.shadow,H=e.get(S);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=S.shadow.matrix,E++}n.directional[m]=k,m++}else if(S.isSpotLight){let k=t.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(T).multiplyScalar(L),k.distance=F,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,n.spot[v]=k;let Y=S.shadow;if(S.map&&(n.spotLightMap[y]=S.map,y++,Y.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,S.castShadow){let H=e.get(S);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=U,_++}v++}else if(S.isRectAreaLight){let k=t.get(S);k.color.copy(T).multiplyScalar(L),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),n.rectArea[M]=k,M++}else if(S.isPointLight){let k=t.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){let Y=S.shadow,H=e.get(S);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=S.shadow.matrix,w++}n.point[g]=k,g++}else if(S.isHemisphereLight){let k=t.get(S);k.skyColor.copy(S.color).multiplyScalar(L),k.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[b]=k,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=R,n.version=g1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let b=c[v];if(b.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Vg(s){let t=new v1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Vg(s),t.set(i,[o])):r>=a.length?(o=new Vg(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`,M1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],S1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Wg=new te,Sc=new z,Ap=new z;function w1(s,t,e){let n=new Ei,i=new Et,r=new Et,a=new ge,o=new Ps,l=new Ba,c={},h=e.maxTextureSize,u={[os]:Ze,[Ze]:os,[fn]:fn},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:y1,fragmentShader:b1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let g=this.type;this.render=function(w,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Nf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ai),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(T=>T.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,T=w.length;S<T;S++){let L=w[S],F=L.shadow;if(F===void 0){Bt("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let U=F.getFrameExtents();i.multiply(U),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,F.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ir){if(L.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ze(i.x,i.y,{format:ls,type:Ge,minFilter:Te,magFilter:Te,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new Ti(i.x,i.y,Qe),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=wi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ie,F.map.depthTexture.magFilter=Ie}else L.isPointLight?(F.map=new ho(i.x),F.map.depthTexture=new Ca(i.x,Qn)):(F.map=new ze(i.x,i.y),F.map.depthTexture=new Ti(i.x,i.y,Qn)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=wi,this.type===Ns?(F.map.depthTexture.compareFunction=k?jh:Yh,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ie,F.map.depthTexture.magFilter=Ie);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,y);let H=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let q=0;q<Y;q++){let j=F.getCamera(q);if(L.isPointLight){let G=F.camera,it=F.matrix,nt=L.distance||G.far;nt!==G.far&&(G.far=nt,G.updateProjectionMatrix()),Sc.setFromMatrixPosition(L.matrixWorld),G.position.copy(Sc),Ap.copy(G.position),Ap.add(M1[q]),G.up.copy(S1[q]),G.lookAt(Ap),G.updateMatrixWorld(),it.makeTranslation(-Sc.x,-Sc.y,-Sc.z),Wg.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Wg,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,q),s.clear();else{q===0&&(s.setRenderTarget(F.map),s.clear());let G=F.getViewport(q);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}n=F.getFrustum(q),b(_,y,j,L,H,this.type)}F.isPointLightShadow!==!0&&this.type===Ir&&v(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,R,C)};function v(w,_){let y=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ze(i.x,i.y,{format:ls,type:Ge}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,y,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,y,f,x,null)}function M(w,_,y,A){let R=null,C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)R=C;else if(R=y.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=R.uuid,D=_.uuid,S=c[I];S===void 0&&(S={},c[I]=S);let T=S[D];T===void 0&&(T=R.clone(),S[D]=T,_.addEventListener("dispose",E)),R=T}if(R.visible=_.visible,R.wireframe=_.wireframe,A===Ir?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=s.properties.get(R);I.light=y}return R}function b(w,_,y,A,R,C){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ir)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let S=t.update(w),T=w.material;if(Array.isArray(T)){let L=S.groups;for(let F=0,U=L.length;F<U;F++){let k=L[F],Y=T[k.materialIndex];if(Y&&Y.visible){let H=M(w,Y,A,C);w.onBeforeShadow(s,w,_,y,S,H,k),s.renderBufferDirect(y,null,S,H,w,k),w.onAfterShadow(s,w,_,y,S,H,k)}}}else if(T.visible){let L=M(w,T,A,C);w.onBeforeShadow(s,w,_,y,S,L,null),s.renderBufferDirect(y,null,S,L,w,null),w.onAfterShadow(s,w,_,y,S,L,null)}}let D=w.children;for(let S=0,T=D.length;S<T;S++)b(D[S],_,y,A,R,C)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let A=c[y],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function E1(s,t){function e(){let O=!1,V=new ge,K=null,ut=new ge(0,0,0,0);return{setMask:function(st){K!==st&&!O&&(s.colorMask(st,st,st,st),K=st)},setLocked:function(st){O=st},setClear:function(st,dt,Dt,Vt,Rt){Rt===!0&&(st*=Vt,dt*=Vt,Dt*=Vt),V.set(st,dt,Dt,Vt),ut.equals(V)===!1&&(s.clearColor(st,dt,Dt,Vt),ut.copy(V))},reset:function(){O=!1,K=null,ut.set(-1,0,0,0)}}}function n(){let O=!1,V=!1,K=null,ut=null,st=null;return{setReversed:function(dt){if(V!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),V=dt;let Vt=st;st=null,this.setClear(Vt)}},getReversed:function(){return V},setTest:function(dt){dt?rt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(dt){K!==dt&&!O&&(s.depthMask(dt),K=dt)},setFunc:function(dt){if(V&&(dt=fg[dt]),ut!==dt){switch(dt){case zo:s.depthFunc(s.NEVER);break;case ko:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case Ho:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=dt}},setLocked:function(dt){O=dt},setClear:function(dt){st!==dt&&(st=dt,V&&(dt=1-dt),s.clearDepth(dt))},reset:function(){O=!1,K=null,ut=null,st=null,V=!1}}}function i(){let O=!1,V=null,K=null,ut=null,st=null,dt=null,Dt=null,Vt=null,Rt=null;return{setTest:function(Xt){O||(Xt?rt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Xt){V!==Xt&&!O&&(s.stencilMask(Xt),V=Xt)},setFunc:function(Xt,Qt,Nt){(K!==Xt||ut!==Qt||st!==Nt)&&(s.stencilFunc(Xt,Qt,Nt),K=Xt,ut=Qt,st=Nt)},setOp:function(Xt,Qt,Nt){(dt!==Xt||Dt!==Qt||Vt!==Nt)&&(s.stencilOp(Xt,Qt,Nt),dt=Xt,Dt=Qt,Vt=Nt)},setLocked:function(Xt){O=Xt},setClear:function(Xt){Rt!==Xt&&(s.clearStencil(Xt),Rt=Xt)},reset:function(){O=!1,V=null,K=null,ut=null,st=null,dt=null,Dt=null,Vt=null,Rt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,b=null,E=null,w=null,_=null,y=new Ct(0,0,0),A=0,R=!1,C=null,I=null,D=null,S=null,T=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,U=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=U>=1):k.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=U>=2);let Y=null,H={},q=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),G=new ge().fromArray(q),it=new ge().fromArray(j);function nt(O,V,K,ut){let st=new Uint8Array(4),dt=s.createTexture();s.bindTexture(O,dt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<K;Dt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(V,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(V+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return dt}let Q={};Q[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(or),ct(!1),tt(Lh),rt(s.CULL_FACE),vt(ai);function rt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function St(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function mt(O,V){return d[O]!==V?(s.bindFramebuffer(O,V),d[O]=V,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=V),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=V),!0):!1}function at(O,V){let K=p,ut=!1;if(O){K=f.get(V),K===void 0&&(K=[],f.set(V,K));let st=O.textures;if(K.length!==st.length||K[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Dt=st.length;dt<Dt;dt++)K[dt]=s.COLOR_ATTACHMENT0+dt;K.length=st.length,ut=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ut=!0);ut&&s.drawBuffers(K)}function _t(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let Lt={[Us]:s.FUNC_ADD,[Ff]:s.FUNC_SUBTRACT,[Of]:s.FUNC_REVERSE_SUBTRACT};Lt[Bf]=s.MIN,Lt[zf]=s.MAX;let ft={[kf]:s.ZERO,[Gf]:s.ONE,[Hf]:s.SRC_COLOR,[Fh]:s.SRC_ALPHA,[jf]:s.SRC_ALPHA_SATURATE,[qf]:s.DST_COLOR,[Wf]:s.DST_ALPHA,[Vf]:s.ONE_MINUS_SRC_COLOR,[Oh]:s.ONE_MINUS_SRC_ALPHA,[Yf]:s.ONE_MINUS_DST_COLOR,[Xf]:s.ONE_MINUS_DST_ALPHA,[$f]:s.CONSTANT_COLOR,[Zf]:s.ONE_MINUS_CONSTANT_COLOR,[Kf]:s.CONSTANT_ALPHA,[Jf]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(O,V,K,ut,st,dt,Dt,Vt,Rt,Xt){if(O===ai){m===!0&&(St(s.BLEND),m=!1);return}if(m===!1&&(rt(s.BLEND),m=!0),O!==Uf){if(O!==g||Xt!==R){if((v!==Us||E!==Us)&&(s.blendEquation(s.FUNC_ADD),v=Us,E=Us),Xt)switch(O){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dh:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",O);break}else switch(O){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",O);break}M=null,b=null,w=null,_=null,y.set(0,0,0),A=0,g=O,R=Xt}return}st=st||V,dt=dt||K,Dt=Dt||ut,(V!==v||st!==E)&&(s.blendEquationSeparate(Lt[V],Lt[st]),v=V,E=st),(K!==M||ut!==b||dt!==w||Dt!==_)&&(s.blendFuncSeparate(ft[K],ft[ut],ft[dt],ft[Dt]),M=K,b=ut,w=dt,_=Dt),(Vt.equals(y)===!1||Rt!==A)&&(s.blendColor(Vt.r,Vt.g,Vt.b,Rt),y.copy(Vt),A=Rt),g=O,R=!1}function pt(O,V){O.side===fn?St(s.CULL_FACE):rt(s.CULL_FACE);let K=O.side===Ze;V&&(K=!K),ct(K),O.blending===Lr&&O.transparent===!1?vt(ai):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ut=O.stencilWrite;o.setTest(ut),ut&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(O){C!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),C=O)}function tt(O){O!==Lf?(rt(s.CULL_FACE),O!==I&&(O===Lh?s.cullFace(s.BACK):O===Df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),I=O}function X(O){O!==D&&(F&&s.lineWidth(O),D=O)}function ot(O,V,K){O?(rt(s.POLYGON_OFFSET_FILL),(S!==V||T!==K)&&(S=V,T=K,a.getReversed()&&(V=-V,K=-K),s.polygonOffset(V,K))):St(s.POLYGON_OFFSET_FILL)}function Mt(O){O?rt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function It(O){O===void 0&&(O=s.TEXTURE0+L-1),Y!==O&&(s.activeTexture(O),Y=O)}function kt(O,V,K){K===void 0&&(Y===null?K=s.TEXTURE0+L-1:K=Y);let ut=H[K];ut===void 0&&(ut={type:void 0,texture:void 0},H[K]=ut),(ut.type!==O||ut.texture!==V)&&(Y!==K&&(s.activeTexture(K),Y=K),s.bindTexture(O,V||Q[O]),ut.type=O,ut.texture=V)}function J(){let O=H[Y];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function jt(){try{s.compressedTexImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function ee(){try{s.texSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Pt(){try{s.texSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function he(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Gt(){try{s.texStorage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function W(){try{s.texStorage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function P(){try{s.texImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function ht(){try{s.texImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function At(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function lt(O,V){u[O]!==V&&(s.pixelStorei(O,V),u[O]=V)}function yt(O){G.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),G.copy(O))}function wt(O){it.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function $(O,V){let K=c.get(V);K===void 0&&(K=new WeakMap,c.set(V,K));let ut=K.get(O);ut===void 0&&(ut=s.getUniformBlockIndex(V,O.name),s.uniformBlockBinding(V,ut,ut),K.set(O,ut))}function N(O,V,K){let st=c.get(V).get(O);l[st]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,K),l[st]=K)}function Z(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,H={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,b=null,E=null,w=null,_=null,y=new Ct(0,0,0),A=0,R=!1,C=null,I=null,D=null,S=null,T=null,G.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:St,bindFramebuffer:mt,drawBuffers:at,useProgram:_t,setBlending:vt,setMaterial:pt,setFlipSided:ct,setCullFace:tt,setLineWidth:X,setPolygonOffset:ot,setScissorTest:Mt,activeTexture:It,bindTexture:kt,unbindTexture:J,compressedTexImage2D:ce,compressedTexImage3D:jt,texImage2D:P,texImage3D:ht,pixelStorei:lt,getParameter:At,updateUBOMapping:$,uniformBlockBinding:N,texStorage2D:Gt,texStorage3D:W,texSubImage2D:ee,texSubImage3D:Pt,compressedTexSubImage2D:he,compressedTexSubImage3D:zt,scissor:yt,viewport:wt,reset:Z}}function T1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(W=>p.delete(W)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,P){return m?new OffscreenCanvas(W,P):ba("canvas")}function v(W,P,ht){let At=1,lt=Gt(W);if((lt.width>ht||lt.height>ht)&&(At=ht/Math.max(lt.width,lt.height)),At<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let yt=Math.floor(At*lt.width),wt=Math.floor(At*lt.height);d===void 0&&(d=g(yt,wt));let $=P?g(yt,wt):d;return $.width=yt,$.height=wt,$.getContext("2d").drawImage(W,0,0,yt,wt),Bt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+wt+")."),$}else return"data"in W&&Bt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),W;return W}function M(W){return W.generateMipmaps}function b(W){s.generateMipmap(W)}function E(W){return W.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?s.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(W,P,ht,At,lt,yt=!1){if(W!==null){if(s[W]!==void 0)return s[W];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let wt;At&&(wt=t.get("EXT_texture_norm16"),wt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=P;if(P===s.RED&&(ht===s.FLOAT&&($=s.R32F),ht===s.HALF_FLOAT&&($=s.R16F),ht===s.UNSIGNED_BYTE&&($=s.R8),ht===s.UNSIGNED_SHORT&&wt&&($=wt.R16_EXT),ht===s.SHORT&&wt&&($=wt.R16_SNORM_EXT)),P===s.RED_INTEGER&&(ht===s.UNSIGNED_BYTE&&($=s.R8UI),ht===s.UNSIGNED_SHORT&&($=s.R16UI),ht===s.UNSIGNED_INT&&($=s.R32UI),ht===s.BYTE&&($=s.R8I),ht===s.SHORT&&($=s.R16I),ht===s.INT&&($=s.R32I)),P===s.RG&&(ht===s.FLOAT&&($=s.RG32F),ht===s.HALF_FLOAT&&($=s.RG16F),ht===s.UNSIGNED_BYTE&&($=s.RG8),ht===s.UNSIGNED_SHORT&&wt&&($=wt.RG16_EXT),ht===s.SHORT&&wt&&($=wt.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(ht===s.UNSIGNED_BYTE&&($=s.RG8UI),ht===s.UNSIGNED_SHORT&&($=s.RG16UI),ht===s.UNSIGNED_INT&&($=s.RG32UI),ht===s.BYTE&&($=s.RG8I),ht===s.SHORT&&($=s.RG16I),ht===s.INT&&($=s.RG32I)),P===s.RGB_INTEGER&&(ht===s.UNSIGNED_BYTE&&($=s.RGB8UI),ht===s.UNSIGNED_SHORT&&($=s.RGB16UI),ht===s.UNSIGNED_INT&&($=s.RGB32UI),ht===s.BYTE&&($=s.RGB8I),ht===s.SHORT&&($=s.RGB16I),ht===s.INT&&($=s.RGB32I)),P===s.RGBA_INTEGER&&(ht===s.UNSIGNED_BYTE&&($=s.RGBA8UI),ht===s.UNSIGNED_SHORT&&($=s.RGBA16UI),ht===s.UNSIGNED_INT&&($=s.RGBA32UI),ht===s.BYTE&&($=s.RGBA8I),ht===s.SHORT&&($=s.RGBA16I),ht===s.INT&&($=s.RGBA32I)),P===s.RGB&&(ht===s.UNSIGNED_SHORT&&wt&&($=wt.RGB16_EXT),ht===s.SHORT&&wt&&($=wt.RGB16_SNORM_EXT),ht===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),ht===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),P===s.RGBA){let N=yt?ya:ue.getTransfer(lt);ht===s.FLOAT&&($=s.RGBA32F),ht===s.HALF_FLOAT&&($=s.RGBA16F),ht===s.UNSIGNED_BYTE&&($=N===be?s.SRGB8_ALPHA8:s.RGBA8),ht===s.UNSIGNED_SHORT&&wt&&($=wt.RGBA16_EXT),ht===s.SHORT&&wt&&($=wt.RGBA16_SNORM_EXT),ht===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),ht===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(W,P){let ht;return W?P===null||P===Qn||P===zs?ht=s.DEPTH24_STENCIL8:P===Qe?ht=s.DEPTH32F_STENCIL8:P===Nr&&(ht=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Qn||P===zs?ht=s.DEPTH_COMPONENT24:P===Qe?ht=s.DEPTH_COMPONENT32F:P===Nr&&(ht=s.DEPTH_COMPONENT16),ht}function y(W,P){return M(W)===!0||W.isFramebufferTexture&&W.minFilter!==Ie&&W.minFilter!==Te?Math.log2(Math.max(P.width,P.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?P.mipmaps.length:1}function A(W){let P=new WeakRef(W);n.get(W).__ref=P,p.add(P),x.register(W,P,P)}function R(W){let P=n.get(W).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function C(W){D(W.target)}function I(W){S(W.target)}function D(W){W.removeEventListener("dispose",C),R(W),L(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&u.delete(W)}function S(W){W.removeEventListener("dispose",I),R(W),U(W)}function T(){for(let W of p){let P=W.deref();P!==void 0&&(P.isRenderTarget===!0?S(P):D(P))}p.clear(),u.clear()}function L(W){let P=n.get(W);if(P.__webglInit===void 0)return;let ht=W.source,At=f.get(ht);if(At){let lt=At[P.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&F(W),Object.keys(At).length===0&&f.delete(ht)}n.remove(W)}function F(W){let P=n.get(W);s.deleteTexture(P.__webglTexture);let ht=W.source,At=f.get(ht);delete At[P.__cacheKey],a.memory.textures--}function U(W){let P=n.get(W);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ht=W.depthTexture;if(ht&&ht.renderTarget===W&&D(ht),W.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(P.__webglFramebuffer[lt]))for(let yt=0;yt<P.__webglFramebuffer[lt].length;yt++)s.deleteFramebuffer(P.__webglFramebuffer[lt][yt]);else s.deleteFramebuffer(P.__webglFramebuffer[lt]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[lt])}else{if(Array.isArray(P.__webglFramebuffer))for(let lt=0;lt<P.__webglFramebuffer.length;lt++)s.deleteFramebuffer(P.__webglFramebuffer[lt]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let lt=0;lt<P.__webglColorRenderbuffer.length;lt++)P.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[lt]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let At=W.textures;for(let lt=0,yt=At.length;lt<yt;lt++){let wt=n.get(At[lt]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(At[lt])}n.remove(W)}let k=0;function Y(){k=0}function H(){return k}function q(W){k=W}function j(){let W=k;return W>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,W}function G(W){let P=[];return P.push(W.wrapS),P.push(W.wrapT),P.push(W.wrapR||0),P.push(W.magFilter),P.push(W.minFilter),P.push(W.anisotropy),P.push(W.internalFormat),P.push(W.format),P.push(W.type),P.push(W.generateMipmaps),P.push(W.mipmapsAutoUpdate),P.push(W.premultiplyAlpha),P.push(W.flipY),P.push(W.unpackAlignment),P.push(W.colorSpace),P.join()}function it(W,P){let ht=n.get(W);if(W.isVideoTexture&&he(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ht.__version!==W.version){let At=W.image;if(At===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(ht,W,P);return}}else W.isExternalTexture&&(ht.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture,s.TEXTURE0+P)}function nt(W,P){let ht=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ht.__version!==W.version){pt(ht,W,P);return}else W.isExternalTexture&&(ht.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,ht.__webglTexture,s.TEXTURE0+P)}function Q(W,P){let ht=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ht.__version!==W.version){pt(ht,W,P);return}e.bindTexture(s.TEXTURE_3D,ht.__webglTexture,s.TEXTURE0+P)}function rt(W,P){let ht=n.get(W);if(W.version>0&&ht.__version!==W.version){ct(ht,W,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture,s.TEXTURE0+P)}let St={[bs]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},mt={[Ie]:s.NEAREST,[Bh]:s.NEAREST_MIPMAP_NEAREST,[Dr]:s.NEAREST_MIPMAP_LINEAR,[Te]:s.LINEAR,[no]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},at={[lp]:s.NEVER,[$h]:s.ALWAYS,[cp]:s.LESS,[Yh]:s.LEQUAL,[up]:s.EQUAL,[jh]:s.GEQUAL,[hp]:s.GREATER,[dp]:s.NOTEQUAL};function _t(W,P){if(P.type===Qe&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Te||P.magFilter===no||P.magFilter===Dr||P.magFilter===Xn||P.minFilter===Te||P.minFilter===no||P.minFilter===Dr||P.minFilter===Xn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(W,s.TEXTURE_WRAP_S,St[P.wrapS]),s.texParameteri(W,s.TEXTURE_WRAP_T,St[P.wrapT]),(W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY)&&s.texParameteri(W,s.TEXTURE_WRAP_R,St[P.wrapR]),s.texParameteri(W,s.TEXTURE_MAG_FILTER,mt[P.magFilter]),s.texParameteri(W,s.TEXTURE_MIN_FILTER,mt[P.minFilter]),P.compareFunction&&(s.texParameteri(W,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(W,s.TEXTURE_COMPARE_FUNC,at[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ie||P.minFilter!==Dr&&P.minFilter!==Xn||P.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");s.texParameterf(W,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Lt(W,P){let ht=!1;W.__webglInit===void 0&&(W.__webglInit=!0,P.addEventListener("dispose",C),A(P));let At=P.source,lt=f.get(At);lt===void 0&&(lt={},f.set(At,lt));let yt=G(P);if(yt!==W.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ht=!0),lt[yt].usedTimes++;let wt=lt[W.__cacheKey];wt!==void 0&&(lt[W.__cacheKey].usedTimes--,wt.usedTimes===0&&F(P)),W.__cacheKey=yt,W.__webglTexture=lt[yt].texture}return ht}function ft(W,P,ht){return Math.floor(Math.floor(W/ht)/P)}function vt(W,P,ht,At){let yt=W.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,ht,At,P.data);else{yt.sort((O,V)=>O.start-V.start);let wt=0;for(let O=1;O<yt.length;O++){let V=yt[wt],K=yt[O],ut=V.start+V.count,st=ft(K.start,P.width,4),dt=ft(V.start,P.width,4);K.start<=ut+1&&st===dt&&ft(K.start+K.count-1,P.width,4)===st?V.count=Math.max(V.count,K.start+K.count-V.start):(++wt,yt[wt]=K)}yt.length=wt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),N=e.getParameter(s.UNPACK_SKIP_PIXELS),Z=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let O=0,V=yt.length;O<V;O++){let K=yt[O],ut=Math.floor(K.start/4),st=Math.ceil(K.count/4),dt=ut%P.width,Dt=Math.floor(ut/P.width),Vt=st,Rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,dt,Dt,Vt,Rt,ht,At,P.data)}W.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,N),e.pixelStorei(s.UNPACK_SKIP_ROWS,Z)}}function pt(W,P,ht){let At=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(At=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(At=s.TEXTURE_3D);let lt=Lt(W,P),yt=P.source;e.bindTexture(At,W.__webglTexture,s.TEXTURE0+ht);let wt=n.get(yt);if(yt.version!==wt.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+ht),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Rt=ue.getPrimaries(ue.workingColorSpace),Xt=P.colorSpace===Ni?null:ue.getPrimaries(P.colorSpace),Qt=P.colorSpace===Ni||Rt===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let N=v(P.image,!1,i.maxTextureSize);N=zt(P,N);let Z=r.convert(P.format,P.colorSpace),O=r.convert(P.type),V=w(P.internalFormat,Z,O,P.normalized,P.colorSpace,P.isVideoTexture);_t(At,P);let K,ut=P.mipmaps,st=P.isVideoTexture!==!0,dt=wt.__version===void 0||lt===!0,Dt=yt.dataReady,Vt=y(P,N);if(P.isDepthTexture)V=_(P.format===Li,P.type),dt&&(st?e.texStorage2D(s.TEXTURE_2D,1,V,N.width,N.height):e.texImage2D(s.TEXTURE_2D,0,V,N.width,N.height,0,Z,O,null));else if(P.isDataTexture)if(ut.length>0){st&&dt&&e.texStorage2D(s.TEXTURE_2D,Vt,V,ut[0].width,ut[0].height);for(let Rt=0,Xt=ut.length;Rt<Xt;Rt++)K=ut[Rt],st?Dt&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,K.width,K.height,Z,O,K.data):e.texImage2D(s.TEXTURE_2D,Rt,V,K.width,K.height,0,Z,O,K.data);P.generateMipmaps=!1}else st?(dt&&e.texStorage2D(s.TEXTURE_2D,Vt,V,N.width,N.height),Dt&&vt(P,N,Z,O)):e.texImage2D(s.TEXTURE_2D,0,V,N.width,N.height,0,Z,O,N.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){st&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,V,ut[0].width,ut[0].height,N.depth);for(let Rt=0,Xt=ut.length;Rt<Xt;Rt++)if(K=ut[Rt],P.format!==In)if(Z!==null)if(st){if(Dt)if(P.layerUpdates.size>0){let Qt=Qh(K.width,K.height,P.format,P.type);for(let Nt of P.layerUpdates){let _e=K.data.subarray(Nt*Qt/K.data.BYTES_PER_ELEMENT,(Nt+1)*Qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,Nt,K.width,K.height,1,Z,_e)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,K.width,K.height,N.depth,Z,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Rt,V,K.width,K.height,N.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Rt,0,0,0,K.width,K.height,N.depth,Z,O,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Rt,V,K.width,K.height,N.depth,0,Z,O,K.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(s.TEXTURE_2D,Vt,V,ut[0].width,ut[0].height);for(let Rt=0,Xt=ut.length;Rt<Xt;Rt++)K=ut[Rt],P.format!==In?Z!==null?st?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Rt,0,0,K.width,K.height,Z,K.data):e.compressedTexImage2D(s.TEXTURE_2D,Rt,V,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Dt&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,K.width,K.height,Z,O,K.data):e.texImage2D(s.TEXTURE_2D,Rt,V,K.width,K.height,0,Z,O,K.data)}else if(P.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,V,N.width,N.height,N.depth),Dt)if(P.layerUpdates.size>0){let Rt=Qh(N.width,N.height,P.format,P.type);for(let Xt of P.layerUpdates){let Qt=N.data.subarray(Xt*Rt/N.data.BYTES_PER_ELEMENT,(Xt+1)*Rt/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,N.width,N.height,1,Z,O,Qt)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,Z,O,N.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,V,N.width,N.height,N.depth,0,Z,O,N.data);else if(P.isData3DTexture)st?(dt&&e.texStorage3D(s.TEXTURE_3D,Vt,V,N.width,N.height,N.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,Z,O,N.data)):e.texImage3D(s.TEXTURE_3D,0,V,N.width,N.height,N.depth,0,Z,O,N.data);else if(P.isFramebufferTexture){if(dt)if(st)e.texStorage2D(s.TEXTURE_2D,Vt,V,N.width,N.height);else{let Rt=N.width,Xt=N.height;for(let Qt=0;Qt<Vt;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,V,Rt,Xt,0,Z,O,null),Rt>>=1,Xt>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in s){let Rt=s.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),N.parentNode!==Rt){Rt.appendChild(N),u.add(P),Rt.onpaint=Xt=>{let Qt=Xt.changedElements;for(let Nt of u)Qt.includes(Nt.image)&&(Nt.needsUpdate=!0)},Rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,N);else{let Qt=s.RGBA,Nt=s.RGBA,_e=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Qt,Nt,_e,N)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(st&&dt){let Rt=Gt(ut[0]);e.texStorage2D(s.TEXTURE_2D,Vt,V,Rt.width,Rt.height)}for(let Rt=0,Xt=ut.length;Rt<Xt;Rt++)K=ut[Rt],st?Dt&&e.texSubImage2D(s.TEXTURE_2D,Rt,0,0,Z,O,K):e.texImage2D(s.TEXTURE_2D,Rt,V,Z,O,K);P.generateMipmaps=!1}else if(st){if(dt){let Rt=Gt(N);e.texStorage2D(s.TEXTURE_2D,Vt,V,Rt.width,Rt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Z,O,N)}else e.texImage2D(s.TEXTURE_2D,0,V,Z,O,N);M(P)&&P.mipmapsAutoUpdate===!0&&b(At),wt.__version=yt.version,P.onUpdate&&P.onUpdate(P)}W.__version=P.version}function ct(W,P,ht){if(P.image.length!==6)return;let At=Lt(W,P),lt=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+ht);let yt=n.get(lt);if(lt.version!==yt.__version||At===!0){e.activeTexture(s.TEXTURE0+ht);let wt=ue.getPrimaries(ue.workingColorSpace),$=P.colorSpace===Ni?null:ue.getPrimaries(P.colorSpace),N=P.colorSpace===Ni||wt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let Z=P.isCompressedTexture||P.image[0].isCompressedTexture,O=P.image[0]&&P.image[0].isDataTexture,V=[];for(let Nt=0;Nt<6;Nt++)!Z&&!O?V[Nt]=v(P.image[Nt],!0,i.maxCubemapSize):V[Nt]=O?P.image[Nt].image:P.image[Nt],V[Nt]=zt(P,V[Nt]);let K=V[0],ut=r.convert(P.format,P.colorSpace),st=r.convert(P.type),dt=w(P.internalFormat,ut,st,P.normalized,P.colorSpace),Dt=P.isVideoTexture!==!0,Vt=yt.__version===void 0||At===!0,Rt=lt.dataReady,Xt=y(P,K);_t(s.TEXTURE_CUBE_MAP,P);let Qt;if(P.isDepthTexture){if(dt=_(P.format===Li,P.type),Vt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,K.width,K.height,0,ut,st,null)}else if(Z){Dt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,dt,K.width,K.height);for(let Nt=0;Nt<6;Nt++){Qt=V[Nt].mipmaps;for(let _e=0;_e<Qt.length;_e++){let Ve=Qt[_e];P.format!==In?ut!==null?Dt?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,Ve.width,Ve.height,ut,Ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,dt,Ve.width,Ve.height,0,Ve.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,0,0,Ve.width,Ve.height,ut,st,Ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e,dt,Ve.width,Ve.height,0,ut,st,Ve.data)}}}else{if(Qt=P.mipmaps,Dt&&Vt){Qt.length>0&&Xt++;let Nt=Gt(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,dt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(O){Dt?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,V[Nt].width,V[Nt].height,ut,st,V[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,V[Nt].width,V[Nt].height,0,ut,st,V[Nt].data);for(let _e=0;_e<Qt.length;_e++){let ei=Qt[_e].image[Nt].image;Dt?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,ei.width,ei.height,ut,st,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,dt,ei.width,ei.height,0,ut,st,ei.data)}}else{Dt?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ut,st,V[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,dt,ut,st,V[Nt]);for(let _e=0;_e<Qt.length;_e++){let Ve=Qt[_e];Dt?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,0,0,ut,st,Ve.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,_e+1,dt,ut,st,Ve.image[Nt])}}}M(P)&&P.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),yt.__version=lt.version,P.onUpdate&&P.onUpdate(P)}W.__version=P.version}function tt(W,P,ht,At,lt,yt){let wt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),N=w(ht.internalFormat,wt,$,ht.normalized,ht.colorSpace),Z=n.get(P),O=n.get(ht);if(O.__renderTarget=P,!Z.__hasExternalTextures){let V=Math.max(1,P.width>>yt),K=Math.max(1,P.height>>yt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,N,V,K,P.depth,0,wt,$,null):e.texImage2D(lt,yt,N,V,K,0,wt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,W),Pt(P)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,lt,O.__webglTexture,0,ee(P)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,At,lt,O.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function X(W,P,ht){if(s.bindRenderbuffer(s.RENDERBUFFER,W),P.depthBuffer){let At=P.depthTexture,lt=At&&At.isDepthTexture?At.type:null,yt=_(P.stencilBuffer,lt),wt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Pt(P)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(P),yt,P.width,P.height):ht?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(P),yt,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,W)}else{let At=P.textures;for(let lt=0;lt<At.length;lt++){let yt=At[lt],wt=r.convert(yt.format,yt.colorSpace),$=r.convert(yt.type),N=w(yt.internalFormat,wt,$,yt.normalized,yt.colorSpace);Pt(P)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(P),N,P.width,P.height):ht?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(P),N,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,N,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ot(W,P,ht){let At=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,W),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(P.depthTexture);lt.__renderTarget=P;let yt=At?P.depthTexture.image[0]:P.depthTexture.image;(!lt.__webglTexture||yt.width!==P.width||yt.height!==P.height)&&(yt.width=P.width,yt.height=P.height,P.depthTexture.needsUpdate=!0),At?rt(P.depthTexture,0):it(P.depthTexture,0);let wt=lt.__webglTexture,$=ee(P),N=At?s.TEXTURE_CUBE_MAP_POSITIVE_X+ht:s.TEXTURE_2D,Z=P.depthTexture.format===Li?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===wi)Pt(P)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,N,wt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,Z,N,wt,0);else if(P.depthTexture.format===Li)Pt(P)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,N,wt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,Z,N,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(W){let P=n.get(W),ht=W.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==W.depthTexture){let At=W.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),At){let lt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,At.removeEventListener("dispose",lt)};At.addEventListener("dispose",lt),P.__depthDisposeCallback=lt}P.__boundDepthTexture=At}if(W.depthTexture&&!P.__autoAllocateDepthBuffer)if(ht)for(let At=0;At<6;At++)ot(P.__webglFramebuffer[At],W,At);else W.texture.mipmaps.length>0?ot(P.__webglFramebuffer[0],W,0):ot(P.__webglFramebuffer,W,0);else if(ht){P.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[At]),P.__webglDepthbuffer[At]===void 0)P.__webglDepthbuffer[At]=s.createRenderbuffer(),X(P.__webglDepthbuffer[At],W,!1);else{let lt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer[At];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),X(P.__webglDepthbuffer,W,!1);else{let lt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(W,P,ht){let At=n.get(W);P!==void 0&&tt(At.__webglFramebuffer,W,W.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ht!==void 0&&Mt(W)}function kt(W){let P=W.texture,ht=n.get(W),At=n.get(P);W.addEventListener("dispose",I),A(W);let lt=W.textures,yt=W.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture()),At.__version=P.version,a.memory.textures++),yt){ht.__webglFramebuffer=[];for(let $=0;$<6;$++)if(P.mipmaps.length>0){ht.__webglFramebuffer[$]=[];for(let N=0;N<P.mipmaps.length;N++)ht.__webglFramebuffer[$][N]=s.createFramebuffer()}else ht.__webglFramebuffer[$]=s.createFramebuffer()}else{if(P.mipmaps.length>0){ht.__webglFramebuffer=[];for(let $=0;$<P.mipmaps.length;$++)ht.__webglFramebuffer[$]=s.createFramebuffer()}else ht.__webglFramebuffer=s.createFramebuffer();if(wt)for(let $=0,N=lt.length;$<N;$++){let Z=n.get(lt[$]);Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture(),a.memory.textures++)}if(W.samples>0&&Pt(W)===!1){ht.__webglMultisampledFramebuffer=s.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let $=0;$<lt.length;$++){let N=lt[$];ht.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ht.__webglColorRenderbuffer[$]);let Z=r.convert(N.format,N.colorSpace),O=r.convert(N.type),V=w(N.internalFormat,Z,O,N.normalized,N.colorSpace,W.isXRRenderTarget===!0),K=ee(W);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,V,W.width,W.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,ht.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),W.depthBuffer&&(ht.__webglDepthRenderbuffer=s.createRenderbuffer(),X(ht.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,At.__webglTexture),_t(s.TEXTURE_CUBE_MAP,P);for(let $=0;$<6;$++)if(P.mipmaps.length>0)for(let N=0;N<P.mipmaps.length;N++)tt(ht.__webglFramebuffer[$][N],W,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,N);else tt(ht.__webglFramebuffer[$],W,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(P)?b(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let $=0,N=lt.length;$<N;$++){let Z=lt[$],O=n.get(Z),V=s.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(V=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,O.__webglTexture),_t(V,Z),tt(ht.__webglFramebuffer,W,Z,s.COLOR_ATTACHMENT0+$,V,0),M(Z)&&b(V)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&($=W.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,At.__webglTexture),_t($,P),P.mipmaps.length>0)for(let N=0;N<P.mipmaps.length;N++)tt(ht.__webglFramebuffer[N],W,P,s.COLOR_ATTACHMENT0,$,N);else tt(ht.__webglFramebuffer,W,P,s.COLOR_ATTACHMENT0,$,0);M(P)?b($):P.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&Mt(W)}function J(W){let P=W.textures;for(let ht=0,At=P.length;ht<At;ht++){let lt=P[ht];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let yt=E(W),wt=n.get(lt).__webglTexture;e.bindTexture(yt,wt),b(yt),e.unbindTexture()}}}let ce=[];function jt(W){if(W.samples>0){if(Pt(W)===!1){let P=W.textures,ht=W.width,At=W.height,lt=s.COLOR_BUFFER_BIT,yt=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(W),$=P.length>1;if($)for(let Z=0;Z<P.length;Z++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Z=0;Z<P.length;Z++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Z]);let O=n.get(P[Z]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,ht,At,0,0,ht,At,lt,s.NEAREST),l===!0&&(ce.length=0,ce.push(s.COLOR_ATTACHMENT0+Z),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&ce.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let Z=0;Z<P.length;Z++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Z]);let O=n.get(P[Z]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let P=W.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function ee(W){return Math.min(i.maxSamples,W.samples)}function Pt(W){let P=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function he(W){let P=a.render.frame;h.get(W)!==P&&(h.set(W,P),W.update())}function zt(W,P){let ht=W.colorSpace,At=W.format,lt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ht!==Ms&&ht!==Ni&&(ue.getTransfer(ht)===be?(At!==In||lt!==Un)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",ht)),P}function Gt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.getTextureUnits=H,this.setTextureUnits=q,this.setTexture2D=it,this.setTexture2DArray=nt,this.setTexture3D=Q,this.setTextureCube=rt,this.rebindTextures=It,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Pt,this.dispose=T}function ex(s,t){function e(n,i=Ni){let r,a=ue.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return s.BYTE;if(n===kh)return s.SHORT;if(n===Nr)return s.UNSIGNED_SHORT;if(n===zl)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===Qe)return s.FLOAT;if(n===Ge)return s.HALF_FLOAT;if(n===Vh)return s.ALPHA;if(n===Wh)return s.RGB;if(n===In)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Li)return s.DEPTH_STENCIL;if(n===Hl)return s.RED;if(n===io)return s.RED_INTEGER;if(n===ls)return s.RG;if(n===Vl)return s.RG_INTEGER;if(n===Wl)return s.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Zl||n===Kl||n===Jl||n===Ql||n===lo||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Zl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===_c||n===co||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,Np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:A1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Up=class extends Gn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Np,g={},v=e.getContextAttributes(),M=null,b=null,E=[],w=[],_=new Et,y=null,A=null,R=new Xe;R.viewport=new ge;let C=new Xe;C.viewport=new ge;let I=[R,C],D=new Dl,S=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let it=E[G];return it===void 0&&(it=new dr,E[G]=it),it.getTargetRaySpace()},this.getControllerGrip=function(G){let it=E[G];return it===void 0&&(it=new dr,E[G]=it),it.getGripSpace()},this.getHand=function(G){let it=E[G];return it===void 0&&(it=new dr,E[G]=it),it.getHandSpace()};function L(G){let it=w.indexOf(G.inputSource);if(it===-1)return;let nt=E[it];nt!==void 0&&(nt.update(G.inputSource,G.frame,c||a),nt.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",U);for(let G=0;G<E.length;G++){let it=w[G];it!==null&&(w[G]=null,E[G].disconnect(it))}S=null,T=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(M),f=null,d=null,u=null,i=null,b=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",F),i.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Q=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Li:wi,Q=v.stencil?zs:Qn);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ze(d.textureWidth,d.textureHeight,{format:In,type:Un,depthTexture:new Ti(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ze(f.framebufferWidth,f.framebufferHeight,{format:In,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(G){for(let it=0;it<G.removed.length;it++){let nt=G.removed[it],Q=w.indexOf(nt);Q>=0&&(w[Q]=null,E[Q].disconnect(nt))}for(let it=0;it<G.added.length;it++){let nt=G.added[it],Q=w.indexOf(nt);if(Q===-1){for(let St=0;St<E.length;St++)if(St>=w.length){w.push(nt),Q=St;break}else if(w[St]===null){w[St]=nt,Q=St;break}if(Q===-1)break}let rt=E[Q];rt&&rt.connect(nt)}}function k(G,it){it===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(it.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let it=G.near,nt=G.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),D.near=C.near=R.near=it,D.far=C.far=R.far=nt,(S!==D.near||T!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),S=D.near,T=D.far),D.layers.mask=G.layers.mask|6,R.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let Q=G.parent,rt=D.cameras;k(D,Q);for(let St=0;St<rt.length;St++)k(rt[St],Q);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Y(G,D,Q)};function Y(G,it,nt){nt===null?G.matrix.copy(it.matrixWorld):(G.matrix.copy(nt.matrixWorld),G.matrix.invert(),G.matrix.multiply(it.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=lr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(G){return g[G]};let H=null;function q(G,it){if(h=it.getViewerPose(c||a),p=it,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Q=!1;nt.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let at=0;at<nt.length;at++){let _t=nt[at],Lt=null;if(f!==null)Lt=f.getViewport(_t);else{let vt=u.getViewSubImage(d,_t);Lt=vt.viewport,at===0&&(t.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(b))}let ft=I[at];ft===void 0&&(ft=new Xe,ft.layers.enable(at),ft.viewport=new ge,I[at]=ft),ft.matrix.fromArray(_t.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(_t.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),at===0&&(D.matrix.copy(ft.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(ft)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let at=u.getDepthInformation(nt[0]);at&&at.isValid&&at.texture&&m.init(at,i.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<nt.length;at++){let _t=nt[at].camera;if(_t){let Lt=g[_t];Lt||(Lt=new Pa,g[_t]=Lt);let ft=u.getCameraImage(_t);Lt.sourceTexture=ft}}}}for(let nt=0;nt<E.length;nt++){let Q=w[nt],rt=E[nt];Q!==null&&rt!==void 0&&rt.update(Q,it,c||a)}H&&H(G,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let j=new Xg;j.setAnimationLoop(q),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}},C1=new te,nx=new re;nx.set(-1,0,0,0,1,0,0,0,1);function P1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,xp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,b=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I1(s,t,e,n){let i={},r={};function a(v,M){let b=M.program;n.uniformBlockBinding(v,b,i[v.id])}function o(v,M){let b=i[v.id];b===void 0&&(p(v),b=l(v),i[v.id]=b,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=s.createBuffer(),b=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],b=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,_=b.length;w<_;w++){let y=b[w];if(Array.isArray(y))for(let A=0,R=y.length;A<R;A++)h(y[A],w,A,E);else h(y,w,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,b,E){if(d(v,M,b,E)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let A=0;A<_.length;A++){let R=_[A],C=x(R,!0);u(R,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,b){typeof v=="number"||typeof v=="boolean"?M[b]=v:v.isMatrix3?(M[b]=v.elements[0],M[b+1]=v.elements[1],M[b+2]=v.elements[2],M[b+3]=0,M[b+4]=v.elements[3],M[b+5]=v.elements[4],M[b+6]=v.elements[5],M[b+7]=0,M[b+8]=v.elements[6],M[b+9]=v.elements[7],M[b+10]=v.elements[8],M[b+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-b),b):v.toArray(M,b)}function d(v,M,b,E){let w=v.value,_=M+"_"+b;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let y=E[_],A=!1;for(let R=0;R<w.length;R++)f(w[R],y,R)===!0&&(A=!0);return A}return f(w,E,_)}function f(v,M,b){if(M[b]===void 0)return typeof v=="number"||typeof v=="boolean"?M[b]=v:ArrayBuffer.isView(v)?M[b]=v.slice():M[b]=v.clone(),!0;{let E=M[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,b=0,E=16;for(let _=0,y=M.length;_<y;_++){let A=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,C=A.length;R<C;R++){let I=A[R],D=Array.isArray(I.value)?I.value:[I.value],S=Array.isArray(M[_])||Array.isArray(I.value),T=b;for(let F=0,U=D.length;F<U;F++){let k=D[F],Y=x(k,S),H=b%E,q=H%Y.boundary,j=H+q;b+=q,j!==0&&E-j<Y.storage&&(b+=E-j),F===0&&(T=b),b+=Y.storage}let L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((b-T)/Float32Array.BYTES_PER_ELEMENT),I.__offset=T}}let w=b%E;return w>0&&(b+=E-w),v.__size=b,v.__cache={},this}function x(v,M){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function D1(){return Ui===null&&(Ui=new un(L1,16,16,ls,Ge),Ui.name="DFG_LUT",Ui.minFilter=Te,Ui.magFilter=Te,Ui.wrapS=Pn,Ui.wrapT=Pn,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Ec=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Wl,Vl,io]),g=new Set([Un,Qn,Nr,zs,kl,Gl]),v=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,w=null,_=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,I=null,D=null,S=null,T=null;this._outputColorSpace=Fe;let L=0,F=0,U=null,k=-1,Y=null,H=new ge,q=new ge,j=null,G=new Ct(0),it=0,nt=e.width,Q=e.height,rt=1,St=null,mt=null,at=new ge(0,0,nt,Q),_t=new ge(0,0,nt,Q),Lt=!1,ft=new Ei,vt=new Aa,pt=!1,ct=!1,tt=new te,X=new z,ot=new ge,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function kt(){return U===null?rt:1}let J=n;function ce(B,et){return e.getContext(B,et)}let jt,ee,Pt,he,zt,Gt,W,P,ht,At,lt,yt,wt,$,N,Z,O,V,K,ut,st,dt,Dt;try{let B={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),J===null){let et="webgl2";if(J=ce(et,B),J===null)throw ce(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(B){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Jt("WebGLRenderer: "+B.message),B}function Vt(){jt=new XM(J),jt.init(),st=new ex(J,jt),ee=new NM(J,jt,t,st),Pt=new E1(J,jt),ee.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),D=J.createFramebuffer(),S=J.createFramebuffer(),T=J.createFramebuffer(),he=new jM(J),zt=new h1,Gt=new T1(J,jt,Pt,zt,ee,st,he),W=new WM(R),P=new Z_(J),dt=new LM(J,P),ht=new qM(J,P,he,dt),At=new ZM(J,ht,P,dt,he),V=new $M(J,ee,Gt),N=new UM(zt),lt=new u1(R,W,jt,ee,dt,N),yt=new P1(R,zt),wt=new f1,$=new _1(jt),O=new IM(R,W,Pt,At,p,l),Z=new w1(R,At,ee),Dt=new I1(J,he,ee,Pt),K=new DM(J,jt,he),ut=new YM(J,jt,he),he.programs=lt.programs,R.capabilities=ee,R.extensions=jt,R.properties=zt,R.renderLists=wt,R.shadowMap=Z,R.state=Pt,R.info=he}x!==Un&&(A=new JM(x,e.width,e.height,o,i,r));let Rt=new Up(R,J);this.xr=Rt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let B=jt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=jt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(B){B!==void 0&&(rt=B,this.setSize(nt,Q,!1))},this.getSize=function(B){return B.set(nt,Q)},this.setSize=function(B,et,bt=!0){if(Rt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=B,Q=et,e.width=Math.floor(B*rt),e.height=Math.floor(et*rt),bt===!0&&(e.style.width=B+"px",e.style.height=et+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,B,et)},this.getDrawingBufferSize=function(B){return B.set(nt*rt,Q*rt).floor()},this.setDrawingBufferSize=function(B,et,bt){nt=B,Q=et,rt=bt,e.width=Math.floor(B*bt),e.height=Math.floor(et*bt),this.setViewport(0,0,B,et)},this.setEffects=function(B){if(x===Un){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let et=0;et<B.length;et++)if(B[et].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(H)},this.getViewport=function(B){return B.copy(at)},this.setViewport=function(B,et,bt,gt){B.isVector4?at.set(B.x,B.y,B.z,B.w):at.set(B,et,bt,gt),Pt.viewport(H.copy(at).multiplyScalar(kt()).round())},this.getScissor=function(B){return B.copy(_t)},this.setScissor=function(B,et,bt,gt){B.isVector4?_t.set(B.x,B.y,B.z,B.w):_t.set(B,et,bt,gt),Pt.scissor(q.copy(_t).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(B){Pt.setScissorTest(Lt=B)},this.setOpaqueSort=function(B){St=B},this.setTransparentSort=function(B){mt=B},this.getClearColor=function(B){return B.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(B=!0,et=!0,bt=!0){let gt=0;if(B){let xt=!1;if(U!==null){let Ot=U.texture.format;xt=m.has(Ot)}if(xt){let Ot=U.texture.type,qt=g.has(Ot),Ft=O.getClearColor(),Wt=O.getClearAlpha(),Kt=Ft.r,ae=Ft.g,pe=Ft.b;qt?(v[0]=Kt,v[1]=ae,v[2]=pe,v[3]=Wt,J.clearBufferuiv(J.COLOR,0,v)):(M[0]=Kt,M[1]=ae,M[2]=pe,M[3]=Wt,J.clearBufferiv(J.COLOR,0,M))}else gt|=J.COLOR_BUFFER_BIT}et&&(gt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),bt&&(gt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&J.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),I=B},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),O.dispose(),wt.dispose(),$.dispose(),Gt.dispose(),zt.dispose(),W.dispose(),At.dispose(),ht.dispose(),dt.dispose(),Dt.dispose(),lt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Ws),Rt.removeEventListener("sessionend",Yp),Xs.stop()};function Xt(B){B.preventDefault(),Ma("WebGLRenderer: Context Lost."),C=!0}function Qt(){Ma("WebGLRenderer: Context Restored."),C=!1;let B=he.autoReset,et=Z.enabled,bt=Z.autoUpdate,gt=Z.needsUpdate,xt=Z.type;Vt(),he.autoReset=B,Z.enabled=et,Z.autoUpdate=bt,Z.needsUpdate=gt,Z.type=xt}function Nt(B){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function _e(B){let et=B.target;et.removeEventListener("dispose",_e),Ve(et)}function Ve(B){ei(B),zt.remove(B)}function ei(B){let et=zt.get(B).programs;et!==void 0&&(et.forEach(function(bt){lt.releaseProgram(bt)}),B.isShaderMaterial&&lt.releaseShaderCache(B))}this.renderBufferDirect=function(B,et,bt,gt,xt,Ot){et===null&&(et=Mt);let qt=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,Ft=Yx(B,et,bt,gt,xt);Pt.setMaterial(gt,qt);let Wt=bt.index,Kt=1;if(gt.wireframe===!0){if(Wt=ht.getWireframeAttribute(bt),Wt===void 0)return;Kt=2}let ae=bt.drawRange,pe=bt.attributes.position,$t=ae.start*Kt,me=(ae.start+ae.count)*Kt;Ot!==null&&($t=Math.max($t,Ot.start*Kt),me=Math.min(me,(Ot.start+Ot.count)*Kt)),Wt!==null?($t=Math.max($t,0),me=Math.min(me,Wt.count)):pe!=null&&($t=Math.max($t,0),me=Math.min(me,pe.count));let Ye=me-$t;if(Ye<0||Ye===1/0)return;dt.setup(xt,gt,Ft,bt,Wt);let Pe,Re=K;if(Wt!==null&&(Pe=P.get(Wt),Re=ut,Re.setIndex(Pe)),xt.isMesh)gt.wireframe===!0?(Pt.setLineWidth(gt.wireframeLinewidth*kt()),Re.setMode(J.LINES)):Re.setMode(J.TRIANGLES);else if(xt.isLine){let vn=gt.linewidth;vn===void 0&&(vn=1),Pt.setLineWidth(vn*kt()),xt.isLineSegments?Re.setMode(J.LINES):xt.isLineLoop?Re.setMode(J.LINE_LOOP):Re.setMode(J.LINE_STRIP)}else xt.isPoints?Re.setMode(J.POINTS):xt.isSprite&&Re.setMode(J.TRIANGLES);if(xt.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Re.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let vn=xt._multiDrawStarts,Zt=xt._multiDrawCounts,Rn=xt._multiDrawCount,Me=Wt?P.get(Wt).bytesPerElement:1,qs=zt.get(gt).currentProgram.getUniforms();for(let _n=0;_n<Rn;_n++)qs.setValue(J,"_gl_DrawID",_n),Re.render(vn[_n]/Me,Zt[_n])}else if(xt.isInstancedMesh)Re.renderInstances($t,Ye,xt.count);else if(bt.isInstancedBufferGeometry){let vn=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,Zt=Math.min(bt.instanceCount,vn);Re.renderInstances($t,Ye,Zt)}else Re.render($t,Ye)};function Yr(B,et,bt,gt){I!==null&&B.isNodeMaterial&&I.setObject(gt,B),pt===!0&&N.setState(B,bt,!1),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=Ze,B.needsUpdate=!0,yo(B,et,gt),B.side=os,B.needsUpdate=!0,yo(B,et,gt),B.side=fn):yo(B,et,gt)}this.compile=function(B,et,bt=null){bt===null&&(bt=B),I!==null&&I.renderStart(B,et,bt),w=$.get(bt),w.init(et),y.push(w),bt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(et.layers)&&(w.pushLight(xt),xt.castShadow&&w.pushShadow(xt))}),B!==bt&&B.traverseVisible(function(xt){xt.isLight&&xt.layers.test(et.layers)&&(w.pushLight(xt),xt.castShadow&&w.pushShadow(xt))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),ct=this.localClippingEnabled,pt=N.init(this.clippingPlanes,ct),pt===!0&&N.setGlobalState(this.clippingPlanes,et),I!==null&&Z.render(w.state.shadowsArray,bt,et);let gt=new Set;return B.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Ot=xt.material;if(Ot)if(Array.isArray(Ot))for(let qt=0;qt<Ot.length;qt++){let Ft=Ot[qt];Yr(Ft,bt,et,xt),gt.add(Ft)}else Yr(Ot,bt,et,xt),gt.add(Ot)}),w=y.pop(),I!==null&&I.renderEnd(),gt},this.compileAsync=function(B,et,bt=null){let gt=this.compile(B,et,bt);return new Promise(xt=>{function Ot(){if(gt.forEach(function(qt){let Wt=zt.get(qt).currentProgram;(Wt===void 0||Wt.isReady())&&gt.delete(qt)}),gt.size===0){xt(B);return}setTimeout(Ot,10)}jt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Vs=null;function _o(B){Vs&&Vs(B)}function Ws(){Xs.stop()}function Yp(){Xs.start()}let Xs=new Xg;Xs.setAnimationLoop(_o),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(B){Vs=B,Rt.setAnimationLoop(B),B===null?Xs.stop():Xs.start()},Rt.addEventListener("sessionstart",Ws),Rt.addEventListener("sessionend",Yp),this.render=function(B,et){if(et!==void 0&&et.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(B,et);let bt=Rt.enabled===!0&&Rt.isPresenting===!0,gt=A!==null&&(U===null||bt)&&A.begin(R,U);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(et),et=Rt.getCamera()),B.isScene===!0&&B.onBeforeRender(R,B,et,U),w=$.get(B,y.length),w.init(et),w.state.textureUnits=Gt.getTextureUnits(),y.push(w),tt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?vt.setFromArrayCamera(et):ft.setFromProjectionMatrix(tt,kn,et.reversedDepth),ct=this.localClippingEnabled,pt=N.init(this.clippingPlanes,ct),E=wt.get(B,_.length),E.init(),_.push(E),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let qt=R.xr.getDepthSensingMesh();qt!==null&&Dd(qt,et,-1/0,R.sortObjects)}Dd(B,et,0,R.sortObjects),E.finish(),I!==null&&I.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(St,mt),It=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,It&&O.addToRenderList(E,B),this.info.autoReset===!0&&this.info.reset(),pt===!0&&N.beginShadows();let xt=w.state.shadowsArray;if(Z.render(xt,B,et),pt===!0&&N.endShadows(),(gt&&A.hasRenderPass())===!1){let qt=E.opaque,Ft=E.transmissive;if(w.setupLights(),et.isArrayCamera){let Wt=et.cameras;if(Ft.length>0)for(let Kt=0,ae=Wt.length;Kt<ae;Kt++){let pe=Wt[Kt];$p(qt,Ft,B,pe)}It&&O.render(B);for(let Kt=0,ae=Wt.length;Kt<ae;Kt++){let pe=Wt[Kt];jp(E,B,pe,pe.viewport)}}else Ft.length>0&&$p(qt,Ft,B,et),It&&O.render(B),jp(E,B,et)}U!==null&&F===0&&(Gt.updateMultisampleRenderTarget(U),Gt.updateRenderTargetMipmap(U)),gt&&A.end(R),B.isScene===!0&&B.onAfterRender(R,B,et),dt.resetDefaultState(),k=-1,Y=null,y.pop(),y.length>0?(w=y[y.length-1],Gt.setTextureUnits(w.state.textureUnits),pt===!0&&N.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,I!==null&&I.renderEnd()};function Dd(B,et,bt,gt){if(B.visible===!1)return;if(B.layers.test(et.layers)){if(B.isGroup)bt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(et);else if(B.isLight)w.pushLight(B),B.castShadow&&w.pushShadow(B);else if(B.isSprite){let qt=et.isArrayCamera?vt:ft;if(!B.frustumCulled||B.intersectsFrustum(qt)){gt&&ot.setFromMatrixPosition(B.matrixWorld).applyMatrix4(tt);let Ft=At.update(B),Wt=B.material;Wt.visible&&E.push(B,Ft,Wt,bt,ot.z,null,et)}}else if(B.isMesh||B.isLine||B.isPoints){let qt=et.isArrayCamera?vt:ft;if(!B.frustumCulled||B.intersectsFrustum(qt)){let Ft=At.update(B),Wt=B.material;if(gt&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ot.copy(B.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),ot.copy(Ft.boundingSphere.center)),ot.applyMatrix4(B.matrixWorld).applyMatrix4(tt)),Array.isArray(Wt)){let Kt=Ft.groups;for(let ae=0,pe=Kt.length;ae<pe;ae++){let $t=Kt[ae],me=Wt[$t.materialIndex];me&&me.visible&&E.push(B,Ft,me,bt,ot.z,$t,et)}}else Wt.visible&&E.push(B,Ft,Wt,bt,ot.z,null,et)}}}let Ot=B.children;for(let qt=0,Ft=Ot.length;qt<Ft;qt++)Dd(Ot[qt],et,bt,gt)}function jp(B,et,bt,gt){let{opaque:xt,transmissive:Ot,transparent:qt}=B;w.setupLightsView(bt),pt===!0&&N.setGlobalState(R.clippingPlanes,bt),gt&&Pt.viewport(H.copy(gt)),xt.length>0&&Oc(xt,et,bt),Ot.length>0&&Oc(Ot,et,bt),qt.length>0&&Oc(qt,et,bt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function $p(B,et,bt,gt){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[gt.id]===void 0){let $t=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[gt.id]=new ze(1,1,{generateMipmaps:!0,type:$t?Ge:Un,minFilter:Xn,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Ot=w.state.transmissionRenderTarget[gt.id],qt=gt.viewport||H;Ot.setSize(qt.z*R.transmissionResolutionScale,qt.w*R.transmissionResolutionScale);let Ft=R.getRenderTarget(),Wt=R.getActiveCubeFace(),Kt=R.getActiveMipmapLevel();R.setRenderTarget(Ot),R.getClearColor(G),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),It&&O.render(bt);let ae=R.toneMapping;R.toneMapping=vi;let pe=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),w.setupLightsView(gt),pt===!0&&N.setGlobalState(R.clippingPlanes,gt),Oc(B,bt,gt),Gt.updateMultisampleRenderTarget(Ot),Gt.updateRenderTargetMipmap(Ot),jt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let me=0,Ye=et.length;me<Ye;me++){let Pe=et[me],{object:Re,geometry:vn,material:Zt,group:Rn}=Pe;if(Zt.side===fn&&Re.layers.test(gt.layers)){let Me=Zt.side;Zt.side=Ze,Zt.needsUpdate=!0,Zp(Re,bt,gt,vn,Zt,Rn),Zt.side=Me,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(Gt.updateMultisampleRenderTarget(Ot),Gt.updateRenderTargetMipmap(Ot))}R.setRenderTarget(Ft,Wt,Kt),R.setClearColor(G,it),pe!==void 0&&(gt.viewport=pe),R.toneMapping=ae}function Oc(B,et,bt){let gt=et.isScene===!0?et.overrideMaterial:null;for(let xt=0,Ot=B.length;xt<Ot;xt++){let qt=B[xt],{object:Ft,geometry:Wt,group:Kt}=qt,ae=qt.material;ae.allowOverride===!0&&gt!==null&&(ae=gt),Ft.layers.test(bt.layers)&&Zp(Ft,et,bt,Wt,ae,Kt)}}function Zp(B,et,bt,gt,xt,Ot){I!==null&&xt.isNodeMaterial&&I.setObject(B,xt),B.onBeforeRender(R,et,bt,gt,xt,Ot),B.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),xt.onBeforeRender(R,et,bt,gt,B,Ot),xt.transparent===!0&&xt.side===fn&&xt.forceSinglePass===!1?(xt.side=Ze,xt.needsUpdate=!0,R.renderBufferDirect(bt,et,gt,xt,B,Ot),xt.side=os,xt.needsUpdate=!0,R.renderBufferDirect(bt,et,gt,xt,B,Ot),xt.side=fn):R.renderBufferDirect(bt,et,gt,xt,B,Ot),B.onAfterRender(R,et,bt,gt,xt,Ot)}function Kp(B){let et=0;for(let bt of B)bt.texture!==null&&et++;return et}function yo(B,et,bt){et.isScene!==!0&&(et=Mt);let gt=zt.get(B),xt=w.state.lights,Ot=w.state.shadowsArray,qt=xt.state.version,Ft=lt.getParameters(B,xt.state,Ot,et,bt,w.state.lightProbeGridArray),Wt=lt.getProgramCacheKey(Ft),Kt=gt.programs;gt.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?et.environment:null,gt.fog=et.fog;let ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;gt.envMap=W.get(B.envMap||gt.environment,ae),gt.envMapRotation=gt.environment!==null&&B.envMap===null?et.environmentRotation:B.envMapRotation,Kt===void 0&&(B.addEventListener("dispose",_e),Kt=new Map,gt.programs=Kt,gt.programVariants=new Map);let pe=Kt.get(Wt);if(pe!==void 0){if(gt.currentProgram===pe&&gt.lightsStateVersion===qt)return Qp(B,Ft),pe}else Ft.uniforms=lt.getUniforms(B),I!==null&&B.isNodeMaterial&&I.build(B,bt,Ft),B.onBeforeCompile(Ft,R),pe=lt.acquireProgram(Ft,Wt),Kt.set(Wt,pe),gt.uniforms=Ft.uniforms;let $t=gt.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&($t.clippingPlanes=N.uniform),Qp(B,Ft),gt.needsLights=$x(B),gt.lightsStateVersion=qt,gt.needsLights&&($t.ambientLightColor.value=xt.state.ambient,$t.lightProbe.value=xt.state.probe,$t.sunLights.value=xt.state.sun,$t.sunLightShadows.value=xt.state.sunShadow,$t.directionalLights.value=xt.state.directional,$t.directionalLightShadows.value=xt.state.directionalShadow,$t.spotLights.value=xt.state.spot,$t.spotLightShadows.value=xt.state.spotShadow,$t.rectAreaLights.value=xt.state.rectArea,$t.ltc_1.value=xt.state.rectAreaLTC1,$t.ltc_2.value=xt.state.rectAreaLTC2,$t.pointLights.value=xt.state.point,$t.pointLightShadows.value=xt.state.pointShadow,$t.hemisphereLights.value=xt.state.hemi,$t.sunShadowMatrix.value=xt.state.sunShadowMatrix,$t.sunShadowCascade.value=xt.state.sunShadowCascade,$t.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,$t.spotLightMatrix.value=xt.state.spotLightMatrix,$t.spotLightMap.value=xt.state.spotLightMap,$t.pointShadowMatrix.value=xt.state.pointShadowMatrix),gt.numLightProbeGrids=Kp(w.state.lightProbeGridArray),gt.currentProgram=pe,gt.uniformsList=null,pe}function qx(B,et,bt,gt,xt){let Ot=zt.get(B),qt=Ot.currentProgram.id+","+gt+","+xt,Ft=Ot.programVariants.get(qt);return Ft===void 0?(Ft=yo(B,et,bt),Ot.programVariants.set(qt,Ft)):(Ot.currentProgram=Ft,Ot.uniformsList=null,Ot.outputColorSpace=gt,Ot.toneMapping=xt),Ft}function Jp(B){if(B.uniformsList===null){let et=B.currentProgram.getUniforms();B.uniformsList=uo.seqWithValue(et.seq,B.uniforms)}return B.uniformsList}function Qp(B,et){let bt=zt.get(B);bt.outputColorSpace=et.outputColorSpace,bt.batching=et.batching,bt.batchingColor=et.batchingColor,bt.instancing=et.instancing,bt.instancingColor=et.instancingColor,bt.instancingMorph=et.instancingMorph,bt.skinning=et.skinning,bt.morphTargets=et.morphTargets,bt.morphNormals=et.morphNormals,bt.morphColors=et.morphColors,bt.morphTargetsCount=et.morphTargetsCount,bt.numClippingPlanes=et.numClippingPlanes,bt.numIntersection=et.numClipIntersection,bt.vertexAlphas=et.vertexAlphas,bt.vertexTangents=et.vertexTangents,bt.toneMapping=et.toneMapping}function Yx(B,et,bt,gt,xt){et.isScene!==!0&&(et=Mt),Gt.resetTextureUnits();let Ot=et.fog,qt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?et.environment:null,Ft=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ue.workingColorSpace,Wt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,Kt=W.get(gt.envMap||qt,Wt),ae=gt.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,pe=!!bt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),$t=!!bt.morphAttributes.position,me=!!bt.morphAttributes.normal,Ye=!!bt.morphAttributes.color,Pe=vi;gt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Re=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,vn=Re!==void 0?Re.length:0,Zt=zt.get(gt),Rn=w.state.lights;if(pt===!0&&(ct===!0||B!==Y)){let De=B===Y&&gt.id===k;N.setState(gt,B,De)}let Me=!1,qs=!1;gt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Rn.state.version||xt.isBatchedMesh&&Zt.batching===!1||!xt.isBatchedMesh&&Zt.batching===!0||xt.isBatchedMesh&&Zt.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&Zt.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&Zt.instancing===!1||!xt.isInstancedMesh&&Zt.instancing===!0||xt.isSkinnedMesh&&Zt.skinning===!1||!xt.isSkinnedMesh&&Zt.skinning===!0||xt.isInstancedMesh&&Zt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Zt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Zt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Zt.instancingMorph===!1&&xt.morphTexture!==null||Zt.envMap!==Kt||gt.fog===!0&&Zt.fog!==Ot||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==N.numPlanes||Zt.numIntersection!==N.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==pe||Zt.morphTargets!==$t||Zt.morphNormals!==me||Zt.morphColors!==Ye||Zt.morphTargetsCount!==vn||Zt.numLightProbeGrids!==Kp(w.state.lightProbeGridArray)?Me=!0:(Zt.outputColorSpace!==Ft||Zt.toneMapping!==Pe)&&(qs=!0):(Me=!0,Zt.__version=gt.version);let _n=Zt.currentProgram;(Me===!0||qs===!0)&&(_n=qs===!0?qx(gt,et,xt,Ft,Pe):yo(gt,et,xt),I&&gt.isNodeMaterial&&I.onUpdateProgram(gt,_n,Zt));let Bc=!1,ds=!1,Ys=!1,ye=_n.getUniforms(),cn=Zt.uniforms;if(Pt.useProgram(_n.program)&&(Bc=!0,ds=!0,Ys=!0),gt.id!==k&&(k=gt.id,ds=!0),Bc||Y!==B){Pt.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),ye.setValue(J,"projectionMatrix",B.projectionMatrix),ye.setValue(J,"viewMatrix",B.matrixWorldInverse);let an=ye.map.cameraPosition;an!==void 0&&an.setValue(J,X.setFromMatrixPosition(B.matrixWorld)),ee.logarithmicDepthBuffer&&ye.setValue(J,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&ye.setValue(J,"isOrthographic",B.isOrthographicCamera===!0),Y!==B&&(Y=B,ds=!0,Ys=!0)}if(Zt.needsLights&&(Rn.state.sunShadowMap.length>0&&ye.setValue(J,"sunShadowMap",Rn.state.sunShadowMap,Gt),Rn.state.directionalShadowMap.length>0&&ye.setValue(J,"directionalShadowMap",Rn.state.directionalShadowMap,Gt),Rn.state.spotShadowMap.length>0&&ye.setValue(J,"spotShadowMap",Rn.state.spotShadowMap,Gt),Rn.state.pointShadowMap.length>0&&ye.setValue(J,"pointShadowMap",Rn.state.pointShadowMap,Gt)),xt.isSkinnedMesh){ye.setOptional(J,xt,"bindMatrix"),ye.setOptional(J,xt,"bindMatrixInverse");let De=xt.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ye.setValue(J,"boneTexture",De.boneTexture,Gt))}xt.isBatchedMesh&&(ye.setOptional(J,xt,"batchingTexture"),ye.setValue(J,"batchingTexture",xt._matricesTexture,Gt),ye.setOptional(J,xt,"batchingIdTexture"),ye.setValue(J,"batchingIdTexture",xt._indirectTexture,Gt),ye.setOptional(J,xt,"batchingColorTexture"),xt._colorsTexture!==null&&ye.setValue(J,"batchingColorTexture",xt._colorsTexture,Gt));let ci=bt.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&V.update(xt,bt,_n),(ds||Zt.receiveShadow!==xt.receiveShadow)&&(Zt.receiveShadow=xt.receiveShadow,ye.setValue(J,"receiveShadow",xt.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&et.environment!==null&&(cn.envMapIntensity.value=et.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=D1()),ds){if(ye.setValue(J,"toneMappingExposure",R.toneMappingExposure),Zt.needsLights&&jx(cn,Ys),Ot&&gt.fog===!0&&yt.refreshFogUniforms(cn,Ot),yt.refreshMaterialUniforms(cn,gt,rt,Q,w.state.transmissionRenderTarget[B.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let De=b,an=0;for(let Hi of w.state.lightProbeGridArray)Hi.texture!==null&&(De.textures[an]=Hi.texture,De.min[an]=Hi.boundingBox.min,De.max[an]=Hi.boundingBox.max,De.resolution[an]=Hi.resolution,an++);for(let Hi in De)De[Hi].length=an;cn.probesSH.value=De.textures,cn.probesMin.value=De.min,cn.probesMax.value=De.max,cn.probesResolution.value=De.resolution}uo.upload(J,Jp(Zt),cn,Gt)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(uo.upload(J,Jp(Zt),cn,Gt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&ye.setValue(J,"center",xt.center),ye.setValue(J,"modelViewMatrix",xt.modelViewMatrix),ye.setValue(J,"normalMatrix",xt.normalMatrix),ye.setValue(J,"modelMatrix",xt.matrixWorld),gt.uniformsGroups!==void 0){let De=gt.uniformsGroups;for(let an=0,Hi=De.length;an<Hi;an++){let em=De[an];Dt.update(em,_n),Dt.bind(em,_n)}}return _n}function jx(B,et){B.ambientLightColor.needsUpdate=et,B.lightProbe.needsUpdate=et,B.sunLights.needsUpdate=et,B.sunLightShadows.needsUpdate=et,B.directionalLights.needsUpdate=et,B.directionalLightShadows.needsUpdate=et,B.pointLights.needsUpdate=et,B.pointLightShadows.needsUpdate=et,B.spotLights.needsUpdate=et,B.spotLightShadows.needsUpdate=et,B.rectAreaLights.needsUpdate=et,B.hemisphereLights.needsUpdate=et}function $x(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(B,et,bt){let gt=zt.get(B);gt.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),zt.get(B.texture).__webglTexture=et,zt.get(B.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:bt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,et){let bt=zt.get(B);bt.__webglFramebuffer=et,bt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(B,et=0,bt=0){U=B,L=et,F=bt;let gt=null,xt=!1,Ot=!1;if(B){let Ft=zt.get(B);if(Ft.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(J.FRAMEBUFFER,Ft.__webglFramebuffer),H.copy(B.viewport),q.copy(B.scissor),j=B.scissorTest,Pt.viewport(H),Pt.scissor(q),Pt.setScissorTest(j),k=-1;return}else if(Ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(B);else if(Ft.__hasExternalTextures)Gt.rebindTextures(B,zt.get(B.texture).__webglTexture,zt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ae=B.depthTexture;if(Ft.__boundDepthTexture!==ae){if(ae!==null&&zt.has(ae)&&(B.width!==ae.image.width||B.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(B)}}let Wt=B.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let Kt=zt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Kt[et])?gt=Kt[et][bt]:gt=Kt[et],xt=!0):B.samples>0&&Gt.useMultisampledRTT(B)===!1?gt=zt.get(B).__webglMultisampledFramebuffer:Array.isArray(Kt)?gt=Kt[bt]:gt=Kt,H.copy(B.viewport),q.copy(B.scissor),j=B.scissorTest}else H.copy(at).multiplyScalar(rt).floor(),q.copy(_t).multiplyScalar(rt).floor(),j=Lt;if(bt!==0&&(gt=D),Pt.bindFramebuffer(J.FRAMEBUFFER,gt)&&Pt.drawBuffers(B,gt),Pt.viewport(H),Pt.scissor(q),Pt.setScissorTest(j),xt){let Ft=zt.get(B.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ft.__webglTexture,bt)}else if(Ot){let Ft=et;for(let Wt=0;Wt<B.textures.length;Wt++){let Kt=zt.get(B.textures[Wt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Wt,Kt.__webglTexture,bt,Ft)}}else if(B!==null&&bt!==0){let Ft=zt.get(B.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ft.__webglTexture,bt)}k=-1};function tm(B){let et=zt.get(B);return(et.__readFormat!==B.format||et.__readType!==B.type)&&(et.__readFormat=B.format,et.__readType=B.type,et.__formatReadable=ee.textureFormatReadable(B.format),et.__typeReadable=ee.textureTypeReadable(B.type)),et}this.readRenderTargetPixels=function(B,et,bt,gt,xt,Ot,qt,Ft=0){if(!(B&&B.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=zt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qt!==void 0&&(Wt=Wt[qt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){Pt.bindFramebuffer(J.FRAMEBUFFER,Wt);try{let Kt=B.textures[Ft],ae=Kt.format,pe=Kt.type;B.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let $t=tm(Kt);if($t.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=B.width-gt&&bt>=0&&bt<=B.height-xt&&J.readPixels(et,bt,gt,xt,st.convert(ae),st.convert(pe),Ot)}finally{let Kt=U!==null?zt.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(B,et,bt,gt,xt,Ot,qt,Ft=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=zt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qt!==void 0&&(Wt=Wt[qt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(et>=0&&et<=B.width-gt&&bt>=0&&bt<=B.height-xt){Pt.bindFramebuffer(J.FRAMEBUFFER,Wt);let Kt=B.textures[Ft],ae=Kt.format,pe=Kt.type;B.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let $t=tm(Kt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,me),J.bufferData(J.PIXEL_PACK_BUFFER,Ot.byteLength,J.STREAM_READ),J.readPixels(et,bt,gt,xt,st.convert(ae),st.convert(pe),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Ye=U!==null?zt.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,Ye);let Pe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await dg(J,Pe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,me),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ot),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(me),J.deleteSync(Pe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,et=null,bt=0){let gt=Math.pow(2,-bt),xt=Math.floor(B.image.width*gt),Ot=Math.floor(B.image.height*gt),qt=et!==null?et.x:0,Ft=et!==null?et.y:0;Gt.setTexture2D(B,0),J.copyTexSubImage2D(J.TEXTURE_2D,bt,0,0,qt,Ft,xt,Ot),Pt.unbindTexture()},this.copyTextureToTexture=function(B,et,bt=null,gt=null,xt=0,Ot=0){let qt,Ft,Wt,Kt,ae,pe,$t,me,Ye,Pe=B.isCompressedTexture?B.mipmaps[Ot]:B.image;if(bt!==null)qt=bt.max.x-bt.min.x,Ft=bt.max.y-bt.min.y,Wt=bt.isBox3?bt.max.z-bt.min.z:1,Kt=bt.min.x,ae=bt.min.y,pe=bt.isBox3?bt.min.z:0;else{let ye=Math.pow(2,-xt);qt=Math.floor(Pe.width*ye),Ft=Math.floor(Pe.height*ye),B.isDataArrayTexture?Wt=Pe.depth:B.isData3DTexture?Wt=Math.floor(Pe.depth*ye):Wt=1,Kt=0,ae=0,pe=0}gt!==null?($t=gt.x,me=gt.y,Ye=gt.z):($t=0,me=0,Ye=0);let Re=st.convert(et.format),vn=st.convert(et.type),Zt;et.isData3DTexture?(Gt.setTexture3D(et,0),Zt=J.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(Gt.setTexture2DArray(et,0),Zt=J.TEXTURE_2D_ARRAY):(Gt.setTexture2D(et,0),Zt=J.TEXTURE_2D),Pt.activeTexture(J.TEXTURE0),Pt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,et.flipY),Pt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Pt.pixelStorei(J.UNPACK_ALIGNMENT,et.unpackAlignment);let Rn=Pt.getParameter(J.UNPACK_ROW_LENGTH),Me=Pt.getParameter(J.UNPACK_IMAGE_HEIGHT),qs=Pt.getParameter(J.UNPACK_SKIP_PIXELS),_n=Pt.getParameter(J.UNPACK_SKIP_ROWS),Bc=Pt.getParameter(J.UNPACK_SKIP_IMAGES);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,Pe.width),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Pe.height),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,Kt),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,ae),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,pe);let ds=B.isDataArrayTexture||B.isData3DTexture,Ys=et.isDataArrayTexture||et.isData3DTexture;if(B.isDepthTexture){let ye=zt.get(B),cn=zt.get(et),ci=zt.get(ye.__renderTarget),De=zt.get(cn.__renderTarget);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,ci.__webglFramebuffer),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let an=0;an<Wt;an++)ds&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,xt,pe+an),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,zt.get(et).__webglTexture,Ot,Ye+an)),J.blitFramebuffer(Kt,ae,Kt+qt,ae+Ft,$t,me,$t+qt,me+Ft,J.DEPTH_BUFFER_BIT,J.NEAREST);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(xt!==0||B.isRenderTargetTexture||zt.has(B)){let ye=zt.get(B),cn=zt.get(et);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,S),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,T);for(let ci=0;ci<Wt;ci++)ds?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ye.__webglTexture,xt,pe+ci):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ye.__webglTexture,xt),Ys?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,cn.__webglTexture,Ot,Ye+ci):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,cn.__webglTexture,Ot),xt!==0?J.blitFramebuffer(Kt,ae,Kt+qt,ae+Ft,$t,me,$t+qt,me+Ft,J.COLOR_BUFFER_BIT,J.NEAREST):Ys?J.copyTexSubImage3D(Zt,Ot,$t,me,Ye+ci,Kt,ae,qt,Ft):J.copyTexSubImage2D(Zt,Ot,$t,me,Kt,ae,qt,Ft);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ys?B.isDataTexture||B.isData3DTexture?J.texSubImage3D(Zt,Ot,$t,me,Ye,qt,Ft,Wt,Re,vn,Pe.data):et.isCompressedArrayTexture?J.compressedTexSubImage3D(Zt,Ot,$t,me,Ye,qt,Ft,Wt,Re,Pe.data):J.texSubImage3D(Zt,Ot,$t,me,Ye,qt,Ft,Wt,Re,vn,Pe):B.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ot,$t,me,qt,Ft,Re,vn,Pe.data):B.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ot,$t,me,Pe.width,Pe.height,Re,Pe.data):J.texSubImage2D(J.TEXTURE_2D,Ot,$t,me,qt,Ft,Re,vn,Pe);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,Rn),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Me),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,qs),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,_n),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,Bc),Ot===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&J.generateMipmap(Zt),Pt.unbindTexture()},this.initRenderTarget=function(B){zt.get(B).__webglFramebuffer===void 0&&Gt.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Gt.setTextureCube(B,0):B.isData3DTexture?Gt.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Gt.setTexture2DArray(B,0):Gt.setTexture2D(B,0),Pt.unbindTexture()},this.resetState=function(){L=0,F=0,U=null,Pt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var sd=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new de;t.deleteAttribute("uv");let e=new Ce({side:Ze}),n=new Ce,i=new Ar(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new En(t,n,6),o=new ve;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Yt(t,po(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Yt(t,po(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Yt(t,po(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Yt(t,po(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Yt(t,po(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Yt(t,po(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function po(s){return new Mr({color:0,emissive:16777215,emissiveIntensity:s})}var ix={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N1=new rs(-1,1,1,-1,0,1),Fp=class extends se{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}},U1=new Fp,ks=class{constructor(t){this._mesh=new Yt(U1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var rd=class extends ti{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ks(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ac=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},ad=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var od=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rd(ix),this.copyPass.material.blending=ai,this.timer=new Pr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ac!==void 0&&(a instanceof Ac?n=!0:a instanceof ad&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ld=class extends ti{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ct}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var Rc={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var cd=class extends ti{constructor(t,e,n){super(),this.scene=t,this.camera=e;let i=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,a=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new ze(1,1,{minFilter:Ie,magFilter:Ie,type:Ge}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Ps,this._materialDepth.depthPacking=qh,this._materialDepth.blending=ai;let o=qn.clone(Rc.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=i,o.aspect.value=e.aspect,o.aperture.value=r,o.maxblur.value=a,o.nearClip.value=e.near,o.farClip.value=e.far,this.materialBokeh=new qe({defines:Object.assign({},Rc.defines),uniforms:o,vertexShader:Rc.vertexShader,fragmentShader:Rc.fragmentShader}),this.uniforms=o,this._fsQuad=new ks(this.materialBokeh),this._oldClearColor=new Ct}render(t,e,n){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);let i=t.getClearAlpha(),r=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(i),t.autoClear=r}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};var Cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ud=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=qn.clone(Cc.uniforms),this.material=new Cs({name:Cc.name,uniforms:this.uniforms,vertexShader:Cc.vertexShader,fragmentShader:Cc.fragmentShader}),this._fsQuad=new ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===to?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hd=class extends Va{constructor(t){super(t),this.type=Ge}parse(t){let a=function(y,A){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},u=function(y,A,R){A=A||1024;let I=y.pos,D=-1,S=0,T="",L=String.fromCharCode.apply(null,new Uint16Array(y.subarray(I,I+128)));for(;0>(D=L.indexOf(`
`))&&S<A&&I<y.byteLength;)T+=L,S+=L.length,I+=128,L=String.fromCharCode.apply(null,new Uint16Array(y.subarray(I,I+128)));return-1<D?(R!==!1&&(y.pos+=S+D+1),T+L.slice(0,D)):!1},d=function(y){let A=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,S={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},T,L;for((y.pos>=y.byteLength||!(T=u(y)))&&a(1,"no header found"),(L=T.match(A))||a(3,"bad initial token"),S.valid|=1,S.programtype=L[1],S.string+=T+`
`;T=u(y),T!==!1;){if(S.string+=T+`
`,T.charAt(0)==="#"){S.comments+=T+`
`;continue}if((L=T.match(R))&&(S.gamma=parseFloat(L[1])),(L=T.match(C))&&(S.exposure=parseFloat(L[1])),(L=T.match(I))&&(S.valid|=2,S.format=L[1]),(L=T.match(D))&&(S.valid|=4,S.height=parseInt(L[1],10),S.width=parseInt(L[2],10)),S.valid&2&&S.valid&4)break}return S.valid&2||a(3,"missing format specifier"),S.valid&4||a(3,"missing image size specifier"),S},f=function(y,A,R){let C=A;if(C<8||C>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);C!==(y[2]<<8|y[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*A*R);I.length||a(4,"unable to allocate buffer space");let D=0,S=0,T=4*C,L=new Uint8Array(4),F=new Uint8Array(T),U=R;for(;U>0&&S<y.byteLength;){S+4>y.byteLength&&a(1),L[0]=y[S++],L[1]=y[S++],L[2]=y[S++],L[3]=y[S++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=C)&&a(3,"bad rgbe scanline format");let k=0,Y;for(;k<T&&S<y.byteLength;){Y=y[S++];let q=Y>128;if(q&&(Y-=128),(Y===0||k+Y>T)&&a(3,"bad scanline data"),q){let j=y[S++];for(let G=0;G<Y;G++)F[k++]=j}else F.set(y.subarray(S,S+Y),k),k+=Y,S+=Y}let H=C;for(let q=0;q<H;q++){let j=0;I[D]=F[q+j],j+=C,I[D+1]=F[q+j],j+=C,I[D+2]=F[q+j],j+=C,I[D+3]=F[q+j],D+=4}U--}return I},p=function(y,A,R,C){let I=y[A+3],D=Math.pow(2,I-128)/255;R[C+0]=y[A+0]*D,R[C+1]=y[A+1]*D,R[C+2]=y[A+2]*D,R[C+3]=1},x=function(y,A,R,C){let I=y[A+3],D=Math.pow(2,I-128)/255;R[C+0]=Ji.toHalfFloat(Math.min(y[A+0]*D,65504)),R[C+1]=Ji.toHalfFloat(Math.min(y[A+1]*D,65504)),R[C+2]=Ji.toHalfFloat(Math.min(y[A+2]*D,65504)),R[C+3]=Ji.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),v=g.width,M=g.height,b=f(m.subarray(m.pos),v,M),E,w,_;switch(this.type){case Qe:_=b.length/4;let y=new Float32Array(_*4);for(let R=0;R<_;R++)p(b,R*4,y,R*4);E=y,w=Qe;break;case Ge:_=b.length/4;let A=new Uint16Array(_*4);for(let R=0;R<_;R++)x(b,R*4,A,R*4);E=A,w=Ge;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:M,data:E,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w,colorSpace:Ms,minFilter:Te,magFilter:Te,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var dd=class{constructor(t,e={}){this.enabled=!0;let n=e.defaultThickness!==void 0?e.defaultThickness:.003,i=new Ct().fromArray(e.defaultColor!==void 0?e.defaultColor:[0,0,0]),r=e.defaultAlpha!==void 0?e.defaultAlpha:1,a=e.defaultKeepAlive!==void 0?e.defaultKeepAlive:!1,o={},l=60,c={},h={},u={outlineThickness:{value:n},outlineColor:{value:i},outlineAlpha:{value:r}},d=["#include <common>","#include <uv_pars_vertex>","#include <displacementmap_pars_vertex>","#include <fog_pars_vertex>","#include <morphtarget_pars_vertex>","#include <skinning_pars_vertex>","#include <logdepthbuf_pars_vertex>","#include <clipping_planes_pars_vertex>","uniform float outlineThickness;","vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {","	float thickness = outlineThickness;","	const float ratio = 1.0;","	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );","	vec4 norm = normalize( pos - pos2 );","	return pos + norm * thickness * pos.w * ratio;","}","void main() {","	#include <uv_vertex>","	#include <beginnormal_vertex>","	#include <morphnormal_vertex>","	#include <skinbase_vertex>","	#include <skinnormal_vertex>","	#include <begin_vertex>","	#include <morphtarget_vertex>","	#include <skinning_vertex>","	#include <displacementmap_vertex>","	#include <project_vertex>","	vec3 outlineNormal = - objectNormal;","	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );","	#include <logdepthbuf_vertex>","	#include <clipping_planes_vertex>","	#include <fog_vertex>","}"].join(`
`),f=["#include <common>","#include <fog_pars_fragment>","#include <logdepthbuf_pars_fragment>","#include <clipping_planes_pars_fragment>","uniform vec3 outlineColor;","uniform float outlineAlpha;","void main() {","	#include <clipping_planes_fragment>","	#include <logdepthbuf_fragment>","	gl_FragColor = vec4( outlineColor, outlineAlpha );","	#include <tonemapping_fragment>","	#include <colorspace_fragment>","	#include <fog_fragment>","	#include <premultiplied_alpha_fragment>","}"].join(`
`);function p(){return new qe({type:"OutlineEffect",uniforms:qn.merge([Ut.fog,Ut.displacementmap,u]),vertexShader:d,fragmentShader:f,side:Ze})}function x(y){let A=o[y.uuid];return A===void 0&&(A={material:p(),used:!0,keepAlive:a,count:0},o[y.uuid]=A),A.used=!0,A.material}function m(y){let A=x(y);return c[A.uuid]=y,w(A,y),A}function g(y){let A=y.geometry,R=A!==void 0&&A.attributes.normal!==void 0;return y.isMesh===!0&&y.material!==void 0&&R===!0}function v(y){if(g(y)!==!1){if(Array.isArray(y.material))for(let A=0,R=y.material.length;A<R;A++)y.material[A]=m(y.material[A]);else y.material=m(y.material);h[y.uuid]=y.onBeforeRender,y.onBeforeRender=b}}function M(y){if(g(y)!==!1){if(Array.isArray(y.material))for(let A=0,R=y.material.length;A<R;A++)y.material[A]=c[y.material[A].uuid];else y.material=c[y.material.uuid];y.onBeforeRender=h[y.uuid]}}function b(y,A,R,C,I){let D=c[I.uuid];D!==void 0&&E(I,D)}function E(y,A){let R=A.userData.outlineParameters;y.uniforms.outlineAlpha.value=A.opacity,R!==void 0&&(R.thickness!==void 0&&(y.uniforms.outlineThickness.value=R.thickness),R.color!==void 0&&y.uniforms.outlineColor.value.fromArray(R.color),R.alpha!==void 0&&(y.uniforms.outlineAlpha.value=R.alpha)),A.displacementMap&&(y.uniforms.displacementMap.value=A.displacementMap,y.uniforms.displacementScale.value=A.displacementScale,y.uniforms.displacementBias.value=A.displacementBias)}function w(y,A){if(y.name==="invisible")return;let R=A.userData.outlineParameters;y.fog=A.fog,y.toneMapped=A.toneMapped,y.premultipliedAlpha=A.premultipliedAlpha,y.displacementMap=A.displacementMap,R!==void 0?(A.visible===!1?y.visible=!1:y.visible=R.visible!==void 0?R.visible:!0,y.transparent=R.alpha!==void 0&&R.alpha<1?!0:A.transparent,R.keepAlive!==void 0&&(o[A.uuid].keepAlive=R.keepAlive)):(y.transparent=A.transparent,y.visible=A.visible),(A.wireframe===!0||A.depthTest===!1)&&(y.visible=!1),A.clippingPlanes&&(y.clipping=!0,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.clipShadows=A.clipShadows),y.version=A.version}function _(){let y;y=Object.keys(c);for(let A=0,R=y.length;A<R;A++)c[y[A]]=void 0;y=Object.keys(h);for(let A=0,R=y.length;A<R;A++)h[y[A]]=void 0;y=Object.keys(o);for(let A=0,R=y.length;A<R;A++){let C=y[A];o[C].used===!1?(o[C].count++,o[C].keepAlive===!1&&o[C].count>l&&delete o[C]):(o[C].used=!1,o[C].count=0)}}this.render=function(y,A){if(this.enabled===!1){t.render(y,A);return}let R=t.autoClear;t.autoClear=this.autoClear,t.render(y,A),t.autoClear=R,this.renderOutline(y,A)},this.renderOutline=function(y,A){let R=t.autoClear,C=y.matrixWorldAutoUpdate,I=y.background,D=t.shadowMap.enabled;y.matrixWorldAutoUpdate=!1,y.background=null,t.autoClear=!1,t.shadowMap.enabled=!1,y.traverse(v),t.render(y,A),y.traverse(M),_(),y.matrixWorldAutoUpdate=C,y.background=I,t.autoClear=R,t.shadowMap.enabled=D},this.setSize=function(y,A){t.setSize(y,A)}}};var sx="http://www.w3.org/2000/svg",Tt=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),fe=s=>(s=Tt(s),s*s*(3-2*s)),Ae=s=>1-Math.pow(1-Tt(s),3),Yn=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},fd=()=>window.Motor||{},F1=new URLSearchParams(location.search),rx=(()=>{let s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^/]*$/,""):""})(),ox=rx&&!F1.has("sinfoto")?rx+"estudio-hdri.js":"",O1=.6,Br={ms:16.7};(()=>{if(typeof requestAnimationFrame!="function")return;let s=[],t=0,e=n=>{t&&s.push(n-t),t=n,s.length<20?requestAnimationFrame(e):(s.sort((i,r)=>i-r),Br.ms=s[10])};requestAnimationFrame(e)})();var Op={};function B1(s,t){return Op[t]||(Op[t]=new Promise((e,n)=>{if(window[t])return e(window[t]);let i=document.createElement("script");i.src=s,i.onload=()=>window[t]?e(window[t]):n(new Error(s)),i.onerror=n,document.head.appendChild(i)}))}var ax=null,z1=()=>ax||(ax=B1(ox,"__HDRI_ESTUDIO").then(s=>new hd().loadAsync(s)).then(s=>(s.mapping=Bs,s))),Pc=null;function Ke(){if(Pc!==null)return Pc;try{let s=document.createElement("canvas"),t=window.WebGL2RenderingContext&&s.getContext("webgl2");Pc=!!t,t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{Pc=!1}return Pc}function Je(s,t={}){let e=t.fov??28,n=t.margen??.55,i=t.borde??.12,r=()=>!!fd().lectura;s.classList.add("tres"),s.setAttribute("data-interactivo","");let a=document.createElement("canvas"),o=document.createElementNS(sx,"svg");o.setAttribute("class","rotulos"),o.setAttribute("aria-hidden","true"),s.append(a,o);let l=new Ec({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"});l.setClearColor(0,0),l.outputColorSpace=Fe,l.toneMapping=Fs,l.toneMappingExposure=1,l.shadowMap.enabled=!0,l.shadowMap.type=Ns;let c=t.contorno?new dd(l,{defaultThickness:t.contorno.grosor??.0032,defaultAlpha:t.contorno.alfa??.5,defaultKeepAlive:!0}):null,h=()=>{l.render(d,x),c&&c.renderOutline(d,x)},u=[0,0,0],d=new Ki,f=new Or(l),p=new sd;d.environment=f.fromScene(p,.04).texture,p.dispose(),f.dispose();let x=new Xe(e,1.3,.1,200),m=new od(l,new ze(1,1,{type:Ge,samples:4}));m.addPass(new ld(d,x));let g=new cd(d,x,{focus:10,aperture:0,maxblur:.011});g.materialBokeh.fragmentShader=g.materialBokeh.fragmentShader.replace("gl_FragColor.a = 1.0;",""),g.materialBokeh.needsUpdate=!0,m.addPass(g),m.addPass(new ud);let v=t.apertura??.008,M=new Ds(16777215,2.6);M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-4e-4,M.shadow.normalBias=.02,M.shadow.radius=4;let b=new Ds(16777215,.5);d.add(M,M.target,b,b.target);let E=new ie;d.add(E);let w={dolly:1,zoom:0},_=null,y=!0,A=!0,R=null,C=()=>{fd().instantaneo&&(y=!0)},I=()=>document.documentElement.dataset.tema==="oscuro",D=lt=>new Ct().setStyle(fd().color?.(lt)||"#888"),S=[];function T(lt,yt,wt,$=()=>1){let N=document.createElementNS(sx,"text");yt&&N.setAttribute("class",yt),N.textContent=lt,o.appendChild(N);let Z={e:N,p:wt.isVector3?wt:new z(...wt),alfa:$,_x:NaN,_y:NaN,_a:NaN};return S.push(Z),Z}function L(){let lt=I();if(d.environmentIntensity=R?lt?.8:1.15:lt?.45:.55,d.environmentRotation.set(0,O1,0),M.intensity=R?lt?1.6:2.2:lt?1.9:2.6,_?.pintar?.(lt),c){let yt=D("tinta").lerp(D("fondo"),lt?.55:.35).toArray();u=yt,d.traverse(wt=>{wt.isMesh&&(Array.isArray(wt.material)?wt.material:[wt.material]).forEach($=>{$.userData.outlineParameters=$.isShadowMaterial?{visible:!1}:Object.assign({},$.userData.outlineParameters,{color:yt})})})}A=!0}let F=1,U=1,k=1,Y=20,H=[1,.84,.7,.58],q=lt=>{let yt=Math.tan(Ur.degToRad(e/2));return Math.max((lt.alto/2+n)/yt,(lt.ancho/2+n)/(yt*x.aspect))};function j(){F=s.offsetWidth||900,U=s.offsetHeight||680;let lt=s.getBoundingClientRect().width/F||1,yt=document.documentElement.classList.contains("imprimir");l.setPixelRatio(yt?2:Tt((window.devicePixelRatio||1)*lt*H[Math.min(3,k-1)],.5,2)),l.setSize(F,U,!1),m.setPixelRatio(l.getPixelRatio()),m.setSize(F,U),x.aspect=F/U,x.updateProjectionMatrix(),o.setAttribute("viewBox",`0 0 ${F} ${U}`),_?.medir?.(F,U);let wt=_?.caja||{ancho:10,alto:10},$=Math.tan(Ur.degToRad(e/2));Y=Math.max((wt.alto/2+n)/$,(wt.ancho/2+n)/($*x.aspect)),A=!0}let G={x:0,y:0,tx:0,ty:0},it=0,nt=0,Q=null,rt=0,St=t.giro??.44;function mt(){s.addEventListener("pointermove",yt=>{A=!0;let wt=s.getBoundingClientRect();G.tx=(yt.clientX-wt.left)/wt.width*2-1,G.ty=(yt.clientY-wt.top)/wt.height*2-1,Q&&(nt=Tt(Q.g+(yt.clientX-Q.x)/wt.width*1.6,-St,St),Math.abs(yt.clientX-Q.x)>6&&s.classList.add("arrastrando"))}),s.addEventListener("pointerleave",()=>{G.tx=G.ty=0,A=!0}),s.addEventListener("pointerdown",yt=>{r()||(Q={x:yt.clientX,y:yt.clientY,g:nt,t:performance.now()},s.setPointerCapture(yt.pointerId))});let lt=yt=>{if(!Q)return;let wt=Math.hypot(yt.clientX-Q.x,yt.clientY-Q.y)<6&&performance.now()-Q.t<400;Q=null,rt=performance.now(),s.classList.remove("arrastrando"),wt&&yt.type==="pointerup"&&(t.alClic||fd().siguiente)?.()};s.addEventListener("pointerup",lt),s.addEventListener("pointercancel",lt)}let at=new z,_t=new z,Lt=new z,ft=new z,vt=new z,pt=new z,ct="",tt=0,X=()=>{if(!tt){h();return}l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,m.render(),l.shadowMap.autoUpdate=!0};function ot(lt){let yt=_.actualizar?_.actualizar(lt):!1;t.vuelve!==!1&&!Q&&performance.now()-rt>700&&(nt=Math.abs(nt)<1e-4?0:nt*Math.exp(-lt*2.2)),it+=(nt-it)*(1-Math.exp(-lt*9)),E.rotation.y=it,E.updateMatrixWorld(),G.x+=(G.tx-G.x)*(1-Math.exp(-lt*3)),G.y+=(G.ty-G.y)*(1-Math.exp(-lt*3));let wt=fe(w.zoom),$=_.caja,N=_.foco?.();Lt.set($.x||0,$.y||0,0),N&&Lt.lerp(N.mira,wt);let Z=_.camara?.();Z&&Lt.copy(Z.mira);let O=(Z?q(Z):Y)*(1-.42*wt)*(1+.22*w.dolly),V=(9*wt).toFixed(1);V!==ct&&(ct=V,s.style.maskImage=s.style.webkitMaskImage=wt>.01?`linear-gradient(to right, transparent, black ${V}%, black ${100-V}%, transparent), linear-gradient(to bottom, transparent, black ${V}%, black ${100-V}%, transparent)`:"",s.style.maskComposite="intersect",s.style.webkitMaskComposite="source-in");let K=(Z?Z.yaw:.13)+.22*wt+.32*w.dolly+G.x*.05,ut=(Z?Z.pitch:.05)+.07*wt+.06*w.dolly-G.y*.035;if(ft.set(Lt.x+O*Math.sin(K)*Math.cos(ut),Lt.y+O*Math.sin(ut),Lt.z+O*Math.cos(K)*Math.cos(ut)),y)vt.copy(ft),pt.copy(Lt),y=!1;else{let st=1-Math.exp(-lt*4.5);vt.lerp(ft,st),pt.lerp(Lt,st)}x.position.copy(vt),x.lookAt(pt),x.updateMatrixWorld(),tt=k<3&&wt>.02?wt:0,tt&&(_t.copy(N?N.nitido:Lt).applyMatrix4(E.matrixWorld),g.uniforms.focus.value=x.position.distanceTo(_t),g.uniforms.aperture.value=v*tt);for(let st of S){let dt=st.alfa();if(dt>.002){at.copy(st.p).applyMatrix4(E.matrixWorld).project(x);let Rt=Math.min(1,(1-Math.abs(at.x))/i),Xt=Math.min(1,(1-Math.abs(at.y))/i);dt*=Tt(Math.min(Rt,Xt))}if(dt<=.002){st._a!==0&&(st.e.style.opacity=0,st._a=0);continue}let Dt=(at.x+1)/2*F,Vt=(1-at.y)/2*U;Math.abs(Dt-st._x)<=.05&&Math.abs(Vt-st._y)<=.05||(st.e.setAttribute("x",Dt.toFixed(1)),st.e.setAttribute("y",Vt.toFixed(1)),st._x=Dt,st._y=Vt),Math.abs(dt-st._a)<=.01||(st.e.style.opacity=dt.toFixed(2),st._a=dt)}return yt||!!Q||nt!==0||Math.abs(it-nt)>1e-4||Math.abs(G.tx-G.x)>.001||Math.abs(G.ty-G.y)>.001||vt.distanceToSquared(ft)>1e-6||pt.distanceToSquared(Lt)>1e-6}let Mt=!1,It=0,kt=16,J=0,ce=!0,jt="",ee=!1,Pt={dibujados:0,saltados:0,cpu:0},he=()=>`${w.dolly},${w.zoom},${_.firma?_.firma():""}`;function zt(lt){let yt=lt-It,wt=Math.min(.05,Math.max(0,yt/1e3));It=lt;let $=he();if(!A&&!ce&&$===jt){ee&&yt>5&&yt<100&&(Br.ms=Br.ms*.9+yt*.1),ee=!0,Pt.saltados++;return}ee=!1,jt=$,A=!1;let N=performance.now();ce=ot(wt),X(),Pt.cpu+=performance.now()-N,Pt.dibujados++;let Z=Math.max(21,Br.ms*1.3);kt=kt*.94+wt*1e3*.06,J=kt>Z?J+wt:0,J>1.2&&k<4&&(k++,J=0,kt=Br.ms,j())}function Gt(){if(_){if(j(),y=!0,A=!0,r()){s.classList.add("lectura"),requestAnimationFrame(()=>{ot(0),h()});return}Mt||(Mt=!0,It=performance.now(),l.setAnimationLoop(zt))}}function W(){Mt=!1,l.setAnimationLoop(null)}function P(){r()||!ox||t.foto===!1||z1().then(lt=>{let yt=d.environment;return d.environment=R=lt,yt&&yt!==lt&&yt.dispose(),L(),l.compileAsync(d,x)}).then(()=>{A=!0}).catch(()=>{})}function ht(lt){_=lt;let yt=lt.caja,wt=lt.sombra||{},$=Math.hypot(yt.ancho/2,yt.alto/2)+1,N=new z(...wt.objetivo||[yt.x||0,yt.y||0,0]);return M.position.copy(N).add(new z(-7,13,6)),M.target.position.copy(N),b.position.copy(N).add(new z(8,2,9)),b.target.position.copy(N),Object.assign(M.shadow.camera,{left:wt.left??-$,right:wt.right??$,top:wt.top??$,bottom:wt.bottom??-$,near:1,far:40+$}),M.shadow.camera.updateProjectionMatrix(),k=1,j(),L(),new MutationObserver(L).observe(document.documentElement,{attributes:!0,attributeFilter:["data-tema"]}),document.addEventListener("motor:apariencia",()=>L()),addEventListener("resize",()=>{j(),y=!0}),mt(),l.compileAsync(d,x).then(()=>{ot(0),!r()&&t.desenfoque!==!1&&(g.uniforms.aperture.value=v,m.render()),h(),A=!0,(window.requestIdleCallback||(Z=>setTimeout(Z,200)))(P)}).catch(()=>{}),At}let At={THREE:pn,grupo:E,escena:d,camara:x,renderer:l,sol:M,relleno:b,vista:w,rotulo:T,color:D,oscuro:I,figura:ht,activar:Gt,pausar:W,marcar:()=>{A=!0},ajustar(){_&&(j(),y=!0,ot(0),h(),A=!0)},contornoColor:()=>u,reiniciar(){Object.assign(w,{dolly:1,zoom:0}),nt=it=0,y=!0,A=!0},entrada(lt,yt=0){C(),lt.fromTo(w,{dolly:1},{dolly:0,duration:2.1,ease:"power3.out"},yt)},paso:lt=>(yt,wt=0)=>{C();let $=window.gsap.timeline();lt($),yt.add($,wt)},info:()=>({llamadas:l.info.render.calls,triangulos:l.info.render.triangles,programas:l.info.programs?.length,geometrias:l.info.memory.geometries,texturas:l.info.memory.textures,...Pt,calidad:k,pixelRatio:l.getPixelRatio(),cadencia:+Br.ms.toFixed(1),foto:!!R}),_tres:{composer:m,bokeh:g,cadencia:Br}};return At}var lx=new we,pd=new z,mo=class extends Rr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ht(t,3)),this.setAttribute("uv",new Ht(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new as(e,6,1);return this.setAttribute("instanceStart",new wn(n,3,0)),this.setAttribute("instanceEnd",new wn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new as(e,6,1);return this.setAttribute("instanceColorStart",new wn(n,3,0)),this.setAttribute("instanceColorEnd",new wn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new br(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),lx.setFromBufferAttribute(e),this.boundingBox.union(lx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)pd.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pd)),pd.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(pd));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ut.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Et},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};An.line={uniforms:qn.merge([Ut.common,Ut.fog,Ut.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Gs=class extends qe{constructor(t){super({type:"LineMaterial",uniforms:qn.clone(An.line.uniforms),vertexShader:An.line.vertexShader,fragmentShader:An.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Bp=new ge,cx=new z,ux=new z,mn=new ge,gn=new ge,Fi=new ge,zp=new z,kp=new te,xn=new Ya,hx=new z,md=new we,gd=new Le,Oi=new ge,Bi,zr;function dx(s,t,e){return Oi.set(0,0,-t,1).applyMatrix4(s.projectionMatrix),Oi.multiplyScalar(1/Oi.w),Oi.x=zr/e.width,Oi.y=zr/e.height,Oi.applyMatrix4(s.projectionMatrixInverse),Oi.multiplyScalar(1/Oi.w),Math.abs(Math.max(Oi.x,Oi.y))}function k1(s,t){let e=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let o=0,l=a;o<l;o++){xn.start.fromBufferAttribute(i,o),xn.end.fromBufferAttribute(r,o),xn.applyMatrix4(e);let c=new z,h=new z;Bi.distanceSqToSegment(xn.start,xn.end,h,c),h.distanceTo(c)<zr*.5&&t.push({point:h,pointOnLine:c,distance:Bi.origin.distanceTo(h),object:s,face:null,faceIndex:o,uv:null,uv1:null})}}function G1(s,t,e){let n=t.projectionMatrix,r=s.material.resolution,a=s.matrixWorld,o=s.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;Bi.at(1,Fi),Fi.w=1,Fi.applyMatrix4(t.matrixWorldInverse),Fi.applyMatrix4(n),Fi.multiplyScalar(1/Fi.w),Fi.x*=r.x/2,Fi.y*=r.y/2,Fi.z=0,zp.copy(Fi),kp.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(mn.fromBufferAttribute(l,d),gn.fromBufferAttribute(c,d),mn.w=1,gn.w=1,mn.applyMatrix4(kp),gn.applyMatrix4(kp),mn.z>u&&gn.z>u)continue;if(mn.z>u){let M=mn.z-gn.z,b=(mn.z-u)/M;mn.lerp(gn,b)}else if(gn.z>u){let M=gn.z-mn.z,b=(gn.z-u)/M;gn.lerp(mn,b)}mn.applyMatrix4(n),gn.applyMatrix4(n),mn.multiplyScalar(1/mn.w),gn.multiplyScalar(1/gn.w),mn.x*=r.x/2,mn.y*=r.y/2,gn.x*=r.x/2,gn.y*=r.y/2,xn.start.copy(mn),xn.start.z=0,xn.end.copy(gn),xn.end.z=0;let x=xn.closestPointToPointParameter(zp,!0);xn.at(x,hx);let m=Ur.lerp(mn.z,gn.z,x),g=m>=-1&&m<=1,v=zp.distanceTo(hx)<zr*.5;if(g&&v){xn.start.fromBufferAttribute(l,d),xn.end.fromBufferAttribute(c,d),xn.start.applyMatrix4(a),xn.end.applyMatrix4(a);let M=new z,b=new z;Bi.distanceSqToSegment(xn.start,xn.end,b,M),e.push({point:b,pointOnLine:M,distance:Bi.origin.distanceTo(b),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}var xd=class extends Yt{constructor(t=new mo,e=new Gs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)cx.fromBufferAttribute(e,a),ux.fromBufferAttribute(n,a),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+cx.distanceTo(ux);let r=new as(i,2,1);return t.setAttribute("instanceDistanceStart",new wn(r,1,0)),t.setAttribute("instanceDistanceEnd",new wn(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,i=t.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Bi=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;zr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),gd.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=zr*.5;else{let u=Math.max(i.near,gd.distanceToPoint(Bi.origin));c=dx(i,u,l.resolution)}if(gd.radius+=c,Bi.intersectsSphere(gd)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),md.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=zr*.5;else{let u=Math.max(i.near,md.distanceToPoint(Bi.origin));h=dx(i,u,l.resolution)}md.expandByScalar(h),Bi.intersectsBox(md)!==!1&&(n?k1(this,e):G1(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Bp),this.material.uniforms.resolution.value.set(Bp.z,Bp.w))}};var go=class extends mo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let i=0;i<e;i++)n[6*i]=t[i].x,n[6*i+1]=t[i].y,n[6*i+2]=t[i].z||0,n[6*i+3]=t[i+1].x,n[6*i+4]=t[i+1].y,n[6*i+5]=t[i+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var vd=class extends xd{constructor(t=new go,e=new Gs({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var Hp={},H1=(s,t)=>{let e=1;for(let n=1;n<=t;n++)e=e*(s-t+n)/n;return e},V1=(s,t,e)=>H1(t,s)*e**s*(1-e)**(t-s),W1=(s,t=0,e=1)=>Math.exp(-.5*((s-t)/e)**2)/(e*Math.sqrt(2*Math.PI));function mx(s){let t=Array.from({length:11},(r,a)=>V1(a,10,s)),e=t.slice(1).map((r,a)=>r-t[a]),n=t.map((r,a)=>a===0?e[0]:a===10?e[9]:e[a-1]*e[a]<=0?0:(e[a-1]+e[a])/2);for(let r=0;r<10;r++){if(e[r]===0){n[r]=n[r+1]=0;continue}let a=n[r]/e[r],o=n[r+1]/e[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);n[r]=c*a*e[r],n[r+1]=c*o*e[r]}}let i=[];for(let r=0;r<10;r++)for(let a=0;a<12;a++){let o=a/12,l=o*o,c=l*o,h=(2*c-3*l+1)*t[r]+(c-2*l+o)*n[r]+(-2*c+3*l)*t[r+1]+(c-l)*n[r+1];i.push([r+o,Math.max(h,0)])}return i.push([10,t[10]]),i}var gx=()=>{let s=Math.sqrt(2.5),t=[];for(let e=-.5;e<=10.5001;e+=.05)t.push([e,W1(e,5,s)]);return t},cs=1,kr=.41,us=10,xx=.055,Gp=.05,Gr=.2,X1=3,Ic=s=>(s-5)*cs;function q1(s){let t=cs-Gp,e=Math.ceil(s*1e3),n=Math.sqrt(X1*t/(3.464*e)),i=Math.max(2,Math.floor((t-2*n)/(2*n)+.5)),r=(t-2*n)/(i-.5),a=Math.sqrt(Math.max(4*n*n-(r/2)**2,(n*1.15)**2)),o=Math.ceil(e/i),l=-(us-1)*kr,c=l-.42,h=c-(o*a+2*n+.2);return{W:t,r:n,porFila:i,s:r,filaH:a,yUltimo:l,yTecho:c,yPiso:h}}function _d(s,t,e,n=new z){let i=Math.floor(e/s.porFila),r=e%s.porFila,a=Ic(t)-s.W/2,o=(t*7919+e*104729)%997/997-.5;return n.set(a+s.r+r*s.s+(i%2?s.s/2:0)+o*s.r*.1,s.yPiso+s.r+i*s.filaH,Gr)}var Y1=(s,t)=>s.yPiso+s.r*.6+t/s.porFila*s.filaH;function fx(s,t,e,n,i){let r=[new z(i,1.05,Gr)],a=0;for(let d=0;d<us;d++)r.push(new z((a-d/2)*cs,-d*kr+xx+s.r,Gr)),a+=t[d];let o=new z(Ic(a),s.yTecho+.12,Gr);r.push(o,e.clone());let l=(d,f)=>n*Math.sqrt(Math.max(d.y-f.y,.02)/kr),c=[l(r[0],r[1])],h=["cae"];for(let d=1;d<us;d++)c.push(n),h.push("salta");c.push(n*Math.max(1,Math.sqrt((r[us].y-o.y)/kr)*.85)),h.push("salta"),c.push(l(o,e)*.72),h.push("cae");let u=[0];return c.forEach(d=>u.push(u[u.length-1]+d)),{pts:r,dur:c,tipo:h,t:u,total:u[u.length-1],k:a}}function px(s,t,e){if(t<=0)return e.copy(s.pts[0]);if(t>=s.total)return e.copy(s.pts[s.pts.length-1]);let n=0;for(;t>s.t[n+1];)n++;let i=(t-s.t[n])/s.dur[n],r=s.pts[n],a=s.pts[n+1];if(e.z=Gr,s.tipo[n]==="cae")e.x=r.x+(a.x-r.x)*fe(i),e.y=r.y+(a.y-r.y)*i*i;else{let o=r.y-a.y,l=.1,c=2*l+2*Math.sqrt(l*l+l*o),h=c+o;e.x=r.x+(a.x-r.x)*i,e.y=r.y+c*i-h*i*i}return e}function j1(s,t){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.fillStyle=s,n.fillRect(0,0,1024,1024);let i=Yn(7);n.strokeStyle=t;for(let a=0;a<240;a++){let o=i()*1100-40,l=2+i()*10,c=160+i()*460,h=i()*6.28;n.globalAlpha=.04+i()*.1,n.lineWidth=.6+i()*2.6,n.beginPath();for(let u=0;u<=1024;u+=12){let d=o+Math.sin(u/c*6.28+h)*l+Math.sin(u/53+h*3)*l*.12;u?n.lineTo(u,d):n.moveTo(u,d)}n.stroke()}n.fillStyle=t;for(let a=0;a<6e3;a++)n.globalAlpha=i()*.045,n.fillRect(i()*1024,i()*1024,1.3,1.3);let r=new gr(e);return r.colorSpace=Fe,r.anisotropy=8,r}function $1(s,t){let e=q1(t.PMAX),n=t.caminos.length,i=3,r=Je(s,{fov:28,margen:.55}),{grupo:a,vista:o}=r,l=new ie,c=-(us-1)*kr/2;l.position.set(0,c,0);let h=new ie;h.position.set(0,-c,0),l.add(h),a.add(l);let u=1.45,d=e.yPiso-1.32,f=11*cs+.7,p=u-d,x=(u+d)/2,m=new Ce({roughness:.74,metalness:0}),g=new si({roughness:.42,metalness:0,clearcoat:.7,clearcoatRoughness:.25}),v=new Ce({roughness:.22,metalness:1}),M=new si({roughness:.12,metalness:0,transparent:!0,opacity:.55,clearcoat:1,clearcoatRoughness:.08}),b=new si({roughness:.03,metalness:0,transparent:!0,opacity:.06,depthWrite:!1,clearcoat:1,envMapIntensity:1.6}),E=new si({roughness:.26,metalness:.04,clearcoat:.9,clearcoatRoughness:.12}),w=new Gs({linewidth:5,worldUnits:!1,depthTest:!1,transparent:!0}),_=$=>($.matrixAutoUpdate=!1,$.updateMatrix(),$),y=new Yt(new de(f,p,.3),m);y.position.set(0,x,-.15),y.receiveShadow=!0,a.add(_(y));let A=new ie,R=($,N,Z,O)=>{let V=new Yt(new de($,N,.66),g);V.position.set(Z,O,.15),V.castShadow=V.receiveShadow=!0,A.add(_(V))},C=.3;R(f+2*C,C,0,u+C/2),R(f+2*C,C,0,d-C/2),R(C,p,-f/2-C/2,x),R(C,p,f/2+C/2,x),a.add(A);let I=us*(us+1)/2,D=new En(new hn(xx,.44,6,20).rotateX(Math.PI/2),v,I);D.castShadow=!0;let S=[];for(let $=0;$<us;$++)for(let N=0;N<=$;N++)S.push({x:(N-$/2)*cs,y:-$*kr,f:$,j:N});h.add(D);let T=new ie;[-1,1].forEach($=>{let N=new Et($*1.55,1.3),Z=new Et($*.24,.34),O=new Yt(new de(N.distanceTo(Z),.07,.5),g);O.position.set((N.x+Z.x)/2,(N.y+Z.y)/2,.25),O.rotation.z=Math.atan2(Z.y-N.y,Z.x-N.x),O.castShadow=!0,T.add(O)}),h.add(T);let L=new ie,F=e.yTecho+.06-e.yPiso,U=new En(new de(Gp,F,.48),M,12),k=new te;for(let $=0;$<12;$++)U.setMatrixAt($,k.makeTranslation(Ic($)-cs/2,e.yPiso+F/2,.24));U.castShadow=!0;let Y=new Yt(new de(11*cs+Gp,.14,.52),g);Y.position.set(0,e.yPiso-.07,.26),Y.receiveShadow=Y.castShadow=!0,L.add(U,Y),a.add(L);let H=new Yt(new tn(f,p),b);H.position.set(0,x,.53),H.renderOrder=5,a.add(_(H));let q=new En(new en(e.r,12,9),E,i+n);q.castShadow=!0,q.receiveShadow=!0,q.instanceMatrix.setUsage(Zh),q.frustumCulled=!1,a.add(q);let j=(()=>{let $=document.createElement("canvas");$.width=$.height=128;let N=$.getContext("2d"),Z=N.createRadialGradient(64,64,0,64,64,64);return Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(.35,"rgba(255,255,255,.55)"),Z.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=Z,N.fillRect(0,0,128,128),new gr($)})(),G=Array.from({length:i},()=>{let $=new pr(new Es({map:j,transparent:!0,depthWrite:!1,opacity:0}));return $.scale.setScalar(e.r*9),$.renderOrder=4,a.add($),$}),it=new go,nt=new vd(it,w);nt.renderOrder=10,nt.frustumCulled=!1,a.add(nt);let Q=0;function rt($){let N=[];(t.curva==="normal"?gx():mx($)).forEach(([Z,O])=>N.push(Ic(Z),Y1(e,1e3*O)+e.r*.4,Gr+.3)),it.setPositions(N),Q=N.length/3,nt.computeLineDistances()}let St=$=>$.reduce((N,Z)=>N+Z,0),mt=Yn(99),at=t.caminos.map(St),_t=(()=>{let $=Array(11).fill(0);return at.map(N=>_d(e,N,$[N]++))})(),Lt=t.caminos.map(($,N)=>fx(e,$,_t[N],N<100?.085:.07,(mt()-.5)*.5)),ft=$=>$<100?.3+$*.035:.15+($-100)*.0036,vt=ft(99)+Math.max(...Lt.slice(0,100).map($=>$.total))+.05,pt=ft(n-1)+Math.max(...Lt.slice(100).map($=>$.total))+.05,ct=t.solos.map($=>({camino:t.caminos[$],k:at[$],R:null,seg:0})),tt=($,N)=>{let Z=ct[$];return(!Z.R||Z.seg!==N)&&(Z.R=fx(e,Z.camino,_d(e,Z.k,0),N,0),Z.seg=N),Z.R},X={aparece:0,activa:-1,reloj:[-1,-1,-1],atenua:[0,0,0],salenSolos:0,reloj4:-1,reloj5:-1,curva:0,p:.5,inclina:0},ot=!0,Mt=Array.from({length:n},($,N)=>_t[N].clone()),It=Mt.map($=>$.clone()),kt=new Float32Array(n*3),J=Mt.map($=>$.clone()),ce=new z;function jt($,N=!1){X.p=$,r.marcar();let Z=Array(11).fill(0),O=performance.now()/1e3;for(let V=0;V<n;V++){let K=0;for(let st=0;st<us;st++)K+=t.u[V][st]<$?1:0;let ut=_d(e,K,Z[K]++,ce);if(N){It[V].copy(ut),Mt[V].copy(ut),kt[V*3+1]=0;continue}ut.distanceToSquared(It[V])<1e-8||(J[V].copy(Mt[V]),It[V].copy(ut),kt[V*3]=O+V%50*.006,kt[V*3+1]=.5+V*37%17/17*.25,kt[V*3+2]=.25+Math.abs(ut.x-J[V].x)*.35)}t.curva!=="normal"&&rt($)}for(let $=0;$<=10;$++)r.rotulo(t.numero($),"",[Ic($),e.yPiso-.5,.05],()=>Tt((X.aparece-.62-$*.012)/.3));r.rotulo(t.rotulo,"rot",[0,e.yPiso-1,.05],()=>Tt((X.aparece-.75)/.25)),ct.forEach(($,N)=>{let Z=0;$.camino.forEach((V,K)=>{let ut=(Z-K/2)*cs,st=-K*kr;Z+=V,r.rotulo(V?t.marcas[0]:t.marcas[1],"letra-gal "+(V?"l-si":"l-no"),[ut+(V?.42:-.42),st+.1,.45],()=>{let dt=$.R;if(!dt||X.reloj[N]<0)return 0;let Dt=X.reloj[N]-.3,Vt=dt.t[K+1]+.3*dt.dur[K+1];return Tt((Dt-Vt)/.15)*(1-X.atenua[N])*(1-X.salenSolos)})});let O=_d(e,$.k,0);r.rotulo(t.resultado($.k),"res-gal",[O.x,O.y+.95,.45],()=>{let V=$.R;return!V||X.reloj[N]<0?0:Tt((X.reloj[N]-.3-V.total)/.35)*(1-X.atenua[N])*(1-X.salenSolos)})});let ee,Pt;function he($){let N=r.color,Z=N("fondo"),O=N("linea"),V=N("tinta-2"),K=N("tinta"),ut=N("principal-medio");ee=N("principal"),Pt=ee.clone().lerp(Z,.62);let st=Vt=>"#"+Vt.getHexString(Fe),dt=$?O.clone().lerp(ut,.25):O.clone().lerp(ut,.28).lerp(Z,.15),Dt=$?Z.clone():O.clone().lerp(V,.55).lerp(ut,.3);m.map?.dispose(),m.map=j1(st(dt),st(Dt)),m.color.set(16777215),m.needsUpdate=!0,g.color.copy($?V.clone().lerp(Z,.55):K.clone().lerp(V,.25)),v.color.copy($?K:O.clone().lerp(V,.35)),M.color.copy(Z.clone().lerp(O,.4)),b.color.copy(Z),E.color.set(16777215),w.color.copy(ee),G.forEach(Vt=>Vt.material.color.copy(N("principal-relleno")));for(let Vt=0;Vt<n;Vt++)q.setColorAt(i+Vt,ee);ot=!0}let zt=new z,Gt=new te,W=new z,P=new Oe,ht=new Ct,At=new z(0,0,Gr),lt=new z,yt={mira:lt,nitido:At};function wt($){for(let V=0;V<I;V++){let K=S[V],ut=Ae((X.aparece-K.f/9*.5-K.j/(K.f+1)*.08)/.28);D.setMatrixAt(V,Gt.compose(zt.set(K.x,K.y,.25),P.identity(),W.set(ut,ut,ut||1e-4)))}D.instanceMatrix.needsUpdate=!0;let N=Ae((X.aparece-.45)/.4);L.scale.set(1,Math.max(N,1e-4),1),L.position.y=e.yPiso*(1-Math.max(N,1e-4)),T.scale.setScalar(Math.max(Ae((X.aparece-.05)/.3),1e-4)),X.inclina+=(-(X.p-.5)*.22-X.inclina)*(1-Math.exp(-$*7)),l.rotation.z=X.inclina;for(let V=0;V<i;V++){let K=ct[V].R,ut=0;K&&X.reloj[V]>=0&&(px(K,X.reloj[V]-.3,zt),ut=Tt((X.reloj[V]-.3)/.12)*(1-fe(X.salenSolos)),V===X.activa&&At.copy(zt)),q.setMatrixAt(V,Gt.compose(zt,P.identity(),W.setScalar(ut||1e-4))),q.setColorAt(V,ht.copy(ee).lerp(Pt,X.atenua[V])),G[V].position.set(zt.x,zt.y,zt.z-.02),G[V].material.opacity=ut*.42*(1-X.atenua[V]),G[V].visible=G[V].material.opacity>.005}let Z=performance.now()/1e3,O=!1;for(let V=0;V<n;V++){let K=V<100?X.reloj4:X.reloj5,ut=0;if(K>=0){let st=K-ft(V);if(st>=0)if(ut=Tt(st/.08),st<Lt[V].total)px(Lt[V],st,zt);else{let dt=kt[V*3+1];if(dt>0){let Dt=Tt((Z-kt[V*3])/dt),Vt=fe(Dt);Mt[V].lerpVectors(J[V],It[V],Vt),Mt[V].y+=Math.sin(Math.PI*Vt)*kt[V*3+2],Dt>=1?(kt[V*3+1]=0,Mt[V].copy(It[V])):O=!0}zt.copy(Mt[V])}}q.setMatrixAt(i+V,Gt.compose(zt,P.identity(),W.setScalar(ut||1e-4)))}return q.instanceMatrix.needsUpdate=!0,ot||q.instanceColor.addUpdateRange(0,i*3),ot=!1,q.instanceColor.needsUpdate=!0,it.instanceCount=Math.max(0,Math.floor((Q-1)*Tt(X.curva))),nt.visible=X.curva>.001,lt.set(At.x*.6,Tt(At.y+.35,e.yPiso+1.3,.2),0),O||Math.abs(X.inclina+(X.p-.5)*.22)>1e-4}return rt(.5),r.figura({caja:{x:0,y:x,ancho:f,alto:p},sombra:{objetivo:[0,-4,0],left:-8,right:8,top:4,bottom:-11},actualizar:wt,pintar:he,foco:()=>yt,medir:($,N)=>w.resolution.set($,N),firma:()=>`${X.aparece},${X.activa},${X.reloj},${X.atenua},${X.salenSolos},${X.reloj4},${X.reloj5},${X.curva},${X.p}`}),{reiniciar(){Object.assign(X,{aparece:0,activa:-1,salenSolos:0,reloj4:-1,reloj5:-1,curva:0}),X.reloj=[-1,-1,-1],X.atenua=[0,0,0],jt(.5,!0),X.inclina=0,rt(.5),r.reiniciar()},entrada($,N){r.entrada($,N),r.paso(Z=>Z.fromTo(X,{aparece:0},{aparece:1,duration:1.5,ease:"none"},.15))($,N),r.activar()},persona:($,N)=>r.paso(Z=>{let O=tt($,N);Z.set(X,{activa:$},0);for(let V=0;V<$;V++)Z.to(X.atenua,{[V]:1,duration:.3},0);$===0&&Z.to(o,{zoom:1,duration:1.1,ease:"power2.inOut"},0),Z.fromTo(X.reloj,{[$]:0},{[$]:.3+O.total+.4,duration:.3+O.total+.4,ease:"none"},0)}),cien:()=>r.paso($=>{$.to(X,{salenSolos:1,duration:.35},0),$.to(o,{zoom:0,duration:1.3,ease:"power2.inOut"},0),$.fromTo(X,{reloj4:0},{reloj4:vt,duration:vt,ease:"none"},.1)}),mil:()=>r.paso($=>{$.fromTo(X,{reloj5:0},{reloj5:pt,duration:pt,ease:"none"},0),$.fromTo(X,{curva:0},{curva:1,duration:1.3,ease:"power2.inOut"},pt+.1)}),prob($){jt($)},detener:r.pausar,info:r.info,estado:X,escena:r,conteos:()=>{let $=Array(11).fill(0);return It.forEach(N=>{$[Math.round(N.x/cs+5)]++}),$}}}function Z1(s,t){let e=window.Motor,n=e.anim,i=e.svg,r=(C,I,D,S,T="")=>{let L=i("text",{x:I,y:D,class:T},C);return L.textContent=e.t(String(S)),L},a=C=>C.map(([I,D],S)=>(S?"L":"M")+I.toFixed(1)+" "+D.toFixed(1)).join(" ");s.classList.add("plano");let o=i("svg",{class:"fig galton",viewBox:"380 0 880 670",role:"img","aria-label":s.getAttribute("aria-label")||""},s),l=820,c=72,h=40,u=30,d=10,f=600,p=352,x=t.PMAX,m=t.curva==="normal"?210:236,g=C=>l+(C-5)*c,v={};v.clavos=[];for(let C=0;C<d;C++)for(let I=0;I<=C;I++)v.clavos.push(i("circle",{cx:l+(I-C/2)*c,cy:h+C*u,r:5,class:"clavo"},o));v.divisores=Array.from({length:12},(C,I)=>i("path",{d:`M${g(I)-c/2} ${p-24} V${p+16}`,class:"divisor"},o)),v.eje=i("path",{d:`M${g(0)-c/2} ${f} H${g(10)+c/2}`,class:"eje"},o),v.barras=Array.from({length:11},(C,I)=>i("rect",{x:g(I)-26,y:f,width:52,height:0,class:"barra"},o)),v.nums=Array.from({length:11},(C,I)=>r(o,g(I),f+28,I)),v.nums.push(r(o,l,f+58,t.rotulo,"rot"));let M=C=>a((t.curva==="normal"?gx():mx(C)).map(([I,D])=>[g(I),f-D/x*m]));v.campana=i("path",{d:M(.5),class:"campana"},o),v.capa=i("g",{},o);let b=C=>C.reduce((I,D)=>I+D,0),E=(C,I)=>{let D=Array(11).fill(0);return t.caminos.slice(C,I).forEach(S=>D[b(S)]++),D},w=E(0,100).map(C=>C/100),_=E(0,1e3).map(C=>C/1e3),y=C=>C.forEach((I,D)=>{let S=I/x*m;v.barras[D].setAttribute("y",(f-S).toFixed(1)),v.barras[D].setAttribute("height",S.toFixed(1))});function A(C,I,D,S,T){let L=[],F=0;C.forEach((k,Y)=>{L.push([l+(F-Y/2)*c,h+Y*u-16]),F+=k}),L.push([g(F),p]);let U=i("circle",{cx:l,cy:h-44,r:10,class:"bola"},v.capa);return I.fromTo(U,{opacity:0},{opacity:1,duration:.1},D),I.to(U,{keyframes:L.map(([k,Y])=>({attr:{cx:k,cy:Y},duration:S,ease:"power1.in"}))},D),T&&I.to(U,{opacity:0,duration:.15},D+L.length*S),F}let R=C=>(I,D=0)=>{let S=window.gsap.timeline();C(S),I.add(S,D)};return{reiniciar(){v.capa.innerHTML="",y(Array(11).fill(0)),v.campana.setAttribute("d",M(.5)),n.ocultarTrazo(v.campana)},entrada:(C,I)=>R(D=>{D.fromTo(v.clavos,{opacity:0},{opacity:1,duration:.3,stagger:.006},.3),D.fromTo([...v.divisores,...v.nums],{opacity:0},{opacity:1,duration:.4},.7),n.dibujar(v.eje,D,.6,.8)})(C,I),persona:(C,I)=>R(D=>{C>0&&(D.to(v.capa.querySelectorAll(".letra-gal, .res-gal"),{opacity:0,duration:.3},0),D.to(v.capa.querySelectorAll(".bola"),{opacity:.35,duration:.3},0));let S=t.caminos[t.solos[C]],T=.3,L=A(S,D,T,I,!1),F=0;S.forEach((k,Y)=>{let H=l+(F-Y/2)*c,q=h+Y*u,j=r(v.capa,H+(k?30:-30),q-6,k?t.marcas[0]:t.marcas[1],"letra-gal "+(k?"l-si":"l-no"));D.fromTo(j,{opacity:0},{opacity:1,duration:.15},T+(Y+1)*I-.1),F+=k});let U=r(v.capa,g(L),p+46,t.resultado(L),"res-gal");D.fromTo(U,{opacity:0,y:-8},{opacity:1,y:0,duration:.35},T+(d+1)*I)}),cien:()=>R(C=>{C.to(v.capa.children,{opacity:0,duration:.3},0);let I=Array(11).fill(0);for(let D=0;D<100;D++){let S=.3+D*.035,T=.085,L=A(t.caminos[D],C,S,T,!0);C.call(()=>{I[L]++,y(I.map(F=>F/100))},null,S+(d+1)*T)}C.call(()=>y(w),null,.3+99*.035+(d+1)*.085+.01)}),mil:()=>R(C=>{for(let D=0;D<160;D++)A(t.caminos[100+D],C,D*.016,.07,!0);let I={t:0};C.to(I,{t:1,duration:3.2,ease:"none",onUpdate:()=>y(w.map((D,S)=>D+(_[S]-D)*I.t))},0),n.dibujar(v.campana,C,3.3,1.2)}),prob(C){let I=Array(11).fill(0);t.u.forEach(D=>{I[D.reduce((S,T)=>S+(T<C?1:0),0)]++}),y(I.map(D=>D/1e3)),v.campana.setAttribute("d",M(C)),v.campana.style.strokeDasharray="none",v.campana.style.strokeDashoffset=0}}}function vx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano");s.componente(".galton3d",(e,n)=>{let i=e.dataset,r=i.curva==="binomial"?"binomial":"normal",a=+i.pmax||(r==="normal"?.27:.4),[o="C",l="S"]=(i.marcas||"C S").trim().split(/\s+/),c=(i.unidad||"cara caras").trim().split(/\s+/),h=+i.pasosDesde||1,u=Yn(+i.semilla||2026),d=Array.from({length:1e3},()=>Array.from({length:10},()=>u())),f=d.map(_=>_.map(y=>y<.5?1:0)),p=_=>_.reduce((y,A)=>y+A,0),x=[],m=new Set;for(let _=0;_<1e3&&x.length<3;_++){let y=p(f[_]);m.has(y)||(m.add(y),x.push(_))}let g=_=>s.t(`${_} ${_===1?c[0]:c[c.length-1]}`);n.querySelectorAll("[data-resultado]").forEach(_=>{_.textContent=g(p(f[x[+_.dataset.resultado]]))});let v={u:d,caminos:f,solos:x,curva:r,PMAX:a,marcas:[s.t(o),s.t(l)],rotulo:i.rotulo||"",resultado:g,numero:_=>s.t(String(_))},M=null;if(!t&&Ke())try{M=$1(e,v)}catch(_){console.warn("galton3d: sin 3D, va la versi\xF3n SVG.",_),e.replaceChildren(),e.classList.remove("tres"),e.removeAttribute("data-interactivo")}M&&e.hasAttribute("aria-label")&&e.setAttribute("role","img"),M||(M=Z1(e,v)),Hp[n.id]=M;let b=i.deslizador&&n.querySelector(i.deslizador),E=i.cifra&&n.querySelector(i.cifra);b&&(b.addEventListener("input",()=>{let _=+b.value;E&&(E.textContent=s.fmt(_,2)),M.prob(_)}),b.addEventListener("change",()=>b.blur()));let w=[M.persona(0,.36),M.persona(1,.24),M.persona(2,.24),M.cien(),M.mil()];return{reset(){M.reiniciar(),b&&(b.value=.5,E&&(E.textContent=s.fmt(.5,2)))},entrada:(_,y)=>M.entrada(_,y),pasos:()=>w.map((_,y)=>({paso:h+y,entrar:_})),detener:()=>M.detener?.()}})}var K1="http://www.w3.org/2000/svg",yd=null;function J1(){if(yd)return yd;let s=(t,e,n,i)=>new ke(t,e,n,40,1,!1,i?Math.PI/2:-Math.PI/2,Math.PI);return yd={cabeza:new en(.52,40,28),cuello:new ke(.2,.22,.4,24),nariz:new en(.11,16,12),pecho:s(.98,.76,1.45,!1),vientre:s(.76,.86,.95,!1),espaldaAlta:s(.98,.76,1.45,!0),espaldaBaja:s(.76,.86,.95,!0),hombro:new en(.27,24,18),brazo:new hn(.2,.95,8,20),antebrazo:new hn(.17,.9,8,20),mano:new en(.2,20,14),muslo:new hn(.3,1.2,8,24),pierna:new hn(.23,1.25,8,24),pie:new de(.4,.2,.8)},yd}function Q1(){let s=J1(),t=[["cabeza",0,s.cabeza,0,6.45],["cuello",0,s.cuello,0,5.84],["cabeza",0,s.nariz,0,6.4,.52],["pecho",0,s.pecho,0,4.95,0,1,.55],["vientre",0,s.vientre,0,3.75,0,1,.55],["espalda-alta",0,s.espaldaAlta,0,4.95,0,1,.55],["espalda-baja",0,s.espaldaBaja,0,3.75,0,1,.55]];return[-1,1].forEach(e=>t.push(["hombros",e,s.hombro,e*1.16,5.42],["brazos",e,s.brazo,e*1.3,4.72],["antebrazos",e,s.antebrazo,e*1.34,3.5],["manos",e,s.mano,e*1.36,2.78],["muslos",e,s.muslo,e*.42,2.4],["piernas",e,s.pierna,e*.42,.95],["pies",e,s.pie,e*.42,.1,.2])),t}var tw={"-1":"der",1:"izq"};function Hr(s={}){let t=new ie,e=[],n=typeof s.material=="function"?s.material:()=>s.material||new Ce({roughness:.6,metalness:0});return Q1().forEach(([i,r,a,o,l,c=0,h=1,u=1])=>{let d=tw[r]||"",f=new Yt(a,n(i,d));f.position.set(o,l,c),f.scale.set(h,1,u),f.castShadow=f.receiveShadow=!0,f.userData.parte=i,f.userData.lado=d,t.add(f),e.push(f)}),{grupo:t,mallas:e}}var _x={cabeza:{partes:"cabeza cuello",lado:"der",rotulo:[1,6.45],ySvg:78},espalda:{partes:"espalda-alta espalda-baja",lado:"izq",rotulo:[-1.85,4.3],ySvg:270},abdomen:{partes:"pecho vientre",lado:"izq",rotulo:[-1.85,4.3],ySvg:270},brazos:{partes:"hombros brazos antebrazos manos",lado:"der",rotulo:[1.85,4.3],ySvg:200},piernas:{partes:"muslos piernas pies",lado:"der",rotulo:[1.15,1.7],ySvg:460}},yx={cabeza:"Cabeza",espalda:"Espalda",abdomen:"Abdomen",brazos:"Brazos",piernas:"Piernas"},bx={tronco:"pecho vientre espalda-alta espalda-baja","tronco-frente":"pecho vientre","tronco-atras":"espalda-alta espalda-baja","brazo-entero":"hombros brazos antebrazos manos","pierna-entera":"muslos piernas pies"},Vp=["hombros","brazos","antebrazos","manos","muslos","piernas","pies"],ew=["cabeza","cuello","pecho","vientre","espalda-alta","espalda-baja"];function nw(s){let t=window;for(let e of s.replace(/\[(\d+)\]/g,".$1").split(".")){if(t==null)return;t=t[e]}return t}function iw(s){let t=String(s||"").trim();if(!t)return;if(/^[[{]/.test(t))try{return JSON.parse(t)}catch{console.warn(`cuerpo3d: JSON inv\xE1lido: \xAB${t.slice(0,50)}\xBB`);return}let e=nw(t);return e===void 0&&console.warn(`cuerpo3d: no encuentro los datos \xAB${t}\xBB (\xBFse carg\xF3 datos/*.js?)`),e}function sw(s){return(Array.isArray(s)?s:String(s||"").trim().split(/[\s,]+/).filter(Boolean)).flatMap(e=>{let n=e.match(/^(.*)-(izq|der)$/),i=n&&(bx[n[1]]||Vp.includes(n[1]))?n[1]:e,r=i===e?"":n[2];return(bx[i]||i).split(" ").map(o=>!Vp.includes(o)&&!ew.includes(o)?(console.warn(`cuerpo3d: no hay una parte \xAB${o}\xBB`),null):r&&Vp.includes(o)?o+"-"+r:o).filter(Boolean)})}function rw(s,t){let e=s.dataset.zonas?iw(s.dataset.zonas):null;(!Array.isArray(e)||!e.length)&&(e=Object.keys(_x).map(a=>({clave:a,nombre:yx[a]})));let n=e.map(a=>{let o=_x[a.clave]||{},l=t(a.nombre||yx[a.clave]||a.clave);return{clave:String(a.clave),nombre:l,registro:a.registro?t(a.registro):l.toLocaleLowerCase(),partes:sw(a.partes||o.partes||""),lado:a.lado==="izq"||a.lado==="der"?a.lado:o.lado||"der",rotulo:Array.isArray(a.rotulo)?a.rotulo:!a.partes&&!a.lado&&o.rotulo||null,ySvg:!a.partes&&o.ySvg?o.ySvg:null}}),i={};return n.forEach(a=>a.partes.forEach(o=>{i[o]=a.clave})),{zonas:n,zonaDe:(a,o)=>o&&i[a+"-"+o]||i[a]||null}}function aw(s,t){let e=t.map(l=>l.clave),n=(l,c)=>/^(no|ninguna|ninguno)?$/.test(l)?[]:l.split(/[\s,]+/).filter(Boolean).filter(h=>(e.includes(h)||console.warn(`cuerpo3d: ${c}: no hay una zona \xAB${h}\xBB`),e.includes(h))),i=(l,c)=>{let h=Object.assign({},l),u=null,d=null;return String(c||"").split(";").forEach(f=>{let p=f.indexOf("=");if(p<0)return;let x=f.slice(0,p).trim(),m=f.slice(p+1).trim();x==="foco"?d=n(m,"foco"):x==="nombres"?u=n(m,"nombres"):x==="vuelta"?h.vuelta=parseFloat(m.replace(",","."))||0:x==="atenuar"?h.dim=m==="resto"||m==="si"?1:0:x==="registra"?h.registra=e.includes(m)?m:null:x==="tocar"?h.tocar=m==="si":console.warn(`cuerpo3d: no conozco \xAB${x}\xBB en data-estados`)}),d&&(h.foco=d,h.nombres=d),u&&(h.nombres=u),h},r=i({foco:[],nombres:[],vuelta:0,dim:0,registra:null,tocar:!1},s.dataset.inicial),a=[],o=r;return String(s.dataset.estados||"").split("|").map(l=>l.trim()).filter(Boolean).forEach(l=>{o=i(o,l),a.push(o)}),{inicial:r,lista:a}}var bd=(s,t,e)=>e.zona?{lit:s===e.zona?1:0,dim:s===e.zona?0:1,nom:s===e.zona?1:0}:{lit:t["l_"+s],dim:t.dim*(1-t["l_"+s]),nom:t["n_"+s]};function ow(s,t,e,n,i,r){let a=null,o=Je(s,{margen:.3,giro:0,vuelve:!1,alClic:()=>i(a?g(a):null)}),l=new ie;o.grupo.add(l);let c=()=>new Ce({roughness:.6,metalness:0}),h=Object.fromEntries(t.zonas.map(_=>[_.clave,c()])),u=c(),{grupo:d,mallas:f}=Hr({material:(_,y)=>h[t.zonaDe(_,y)]||u});f.forEach(_=>{_.userData.zona=t.zonaDe(_.userData.parte,_.userData.lado)}),l.add(d);let p=new Yt(new tn(30,30),new Dn({opacity:.16}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,o.grupo.add(p),t.zonas.forEach(_=>{let y=_.rotulo;if(!y){let A=f.filter(I=>I.userData.zona===_.clave);if(!A.length)return;let R=A.reduce((I,D)=>I+D.position.y,0)/A.length,C=R>2.5&&R<5.7?1.85:Math.max(...A.map(I=>Math.abs(I.position.x)))+.75;y=[_.lado==="izq"?-C:C,R]}o.rotulo(_.nombre,y[0]<0?"c3-izq":"c3-der",[y[0],y[1],0],()=>bd(_.clave,e,n).nom*Tt(e.llega*2-1))});let x=new Pi,m=new Et;function g(_){let y=s.getBoundingClientRect();m.set((_.x-y.left)/y.width*2-1,-((_.y-y.top)/y.height*2-1)),x.setFromCamera(m,o.camara);let A=x.intersectObjects(f,!1)[0];return A?A.object.userData.zona:null}let v=null,M=0;s.addEventListener("pointerdown",_=>{a={x:_.clientX,y:_.clientY},r.lectura||(v={x:_.clientX,g:n.giro})}),s.addEventListener("pointermove",_=>{v&&(n.giro=v.g+(_.clientX-v.x)/s.getBoundingClientRect().width*4.2,o.marcar())}),["pointerup","pointercancel"].forEach(_=>s.addEventListener(_,()=>{v=null}));let b={},E=new Ct,w=new Ct;return o.figura({caja:{x:0,y:3.5,ancho:6.4,alto:7.2},pintar(){["fondo","tinta","principal"].forEach(_=>{b[_]=o.color(_)}),E.copy(b.tinta).lerp(b.fondo,.42)},actualizar(_){let y=e.vuelta*Math.PI+n.giro;M=r.instantaneo||r.lectura||!_?y:M+(y-M)*(1-Math.exp(-_*12)),Math.abs(y-M)<1e-4&&(M=y),l.rotation.y=M,l.scale.setScalar(Math.max(1e-4,Ae(e.llega))),t.zonas.forEach(R=>{let C=bd(R.clave,e,n);w.copy(E).lerp(b.principal,C.lit).lerp(b.fondo,.4*C.dim),h[R.clave].color.copy(w)});let A=n.zona?1:e.dim;return u.color.copy(w.copy(E).lerp(b.fondo,.4*A)),!!v||M!==y},firma:()=>Object.values(e).join(",")+"|"+n.giro+"|"+n.zona}),{reiniciar(){M=0,o.reiniciar()},entrada(_,y){o.entrada(_,y),o.activar()},paso:_=>o.paso(_),dibujar:()=>o.marcar(),detener:()=>o.pausar()}}function lw(s,t,e,n,i,r){s.setAttribute("data-interactivo","");let a=(m,g,v)=>{let M=document.createElementNS(K1,m);for(let b in g)M.setAttribute(b,g[b]);return v?.appendChild(M),M},o=a("svg",{class:"c3-plano",viewBox:"0 0 640 665","aria-hidden":"true"},s),l=[],c={},h=(m,g,v,M)=>{let b=a(g,Object.assign({class:"c3-z"+(m?"":" c3-libre")},v),o);m&&(b.dataset.zona=m,(c[m]=c[m]||[]).push(M)),l.push({zona:m,e:b})},u=(m,g,v,M,b,E,w)=>{if(m===g)return h(m,"rect",{x:v,y:M,width:b,height:E,rx:w},M+E/2);h(m,"rect",{x:v,y:M,width:b,height:E/2,rx:w},M+E/4),h(g,"rect",{x:v,y:M+E/2,width:b,height:E/2,rx:w},M+3*E/4)},d=(m,g,v)=>{h(t.zonaDe("cabeza",""),"circle",{cx:m,cy:78,r:40},78),u(t.zonaDe(g?"espalda-alta":"pecho",""),t.zonaDe(g?"espalda-baja":"vientre",""),m-54,128,108,200,24),[-1,1].forEach(b=>{let E=b<0!==g?"der":"izq";u(t.zonaDe("brazos",E),t.zonaDe("antebrazos",E),m+b*76-16,132,32,196,16),u(t.zonaDe("muslos",E),t.zonaDe("piernas",E),m+b*28-22,336,44,250,20)});let M=a("text",{class:"c3-pie",x:m,y:630},o);M.textContent=r.t(v)};d(150,!1,"De frente"),d(490,!0,"De espaldas");let f=[],p=t.zonas.filter(m=>c[m.clave]).map(m=>{let g=m.ySvg;if(g==null){for(g=c[m.clave].reduce((M,b)=>M+b,0)/c[m.clave].length;f.some(M=>Math.abs(M-g)<40);)g+=40;f.push(g)}let v=a("text",{class:"c3-nom",x:320,y:g},o);return v.textContent=m.nombre,{k:m.clave,t:v}});s.addEventListener("click",m=>i(m.target.dataset&&m.target.dataset.zona||null));let x=()=>{o.style.opacity=Tt(e.llega).toFixed(3);let m=n.zona?1:e.dim;l.forEach(g=>{if(!g.zona){g.e.style.opacity=(1-.4*m).toFixed(3);return}let v=bd(g.zona,e,n);g.e.style.setProperty("--lit",v.lit.toFixed(3)),g.e.style.opacity=(1-.4*v.dim).toFixed(3)}),p.forEach(g=>{g.t.style.opacity=bd(g.k,e,n).nom.toFixed(3)})};return x(),{reiniciar:x,entrada(){},paso:m=>(g,v=0)=>{let M=window.gsap.timeline();m(M),g.add(M,v)},dibujar:x,detener(){}}}function Mx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano"),e=[];s.componente("figure.cuerpo3d",n=>{let i=rw(n,s.t),r=aw(n,i.zonas),a=i.zonas.map(w=>w.clave),l=Object.assign({llega:0},(w=>{let _={vuelta:w.vuelta,dim:w.dim,cas:w.registra?1:0,libre:w.tocar?1:0};return a.forEach(y=>{_["l_"+y]=+w.foco.includes(y),_["n_"+y]=+w.nombres.includes(y)}),_})(r.inicial)),c=Object.assign({},l),h=r.inicial.registra,u={giro:0,zona:null},d=Object.fromEntries(i.zonas.map(w=>[w.clave,w])),f=null,p=null;if(n.dataset.registra!==void 0){f=document.createElement("div"),f.className="c3-registra";let w=document.createElement("span");w.className="c3-rot",w.textContent=s.t(n.dataset.registra||"Se registra");let _=document.createElement("span");_.className="c3-caja",p=document.createElement("b"),p.className="c3-valor",_.appendChild(p),f.append(w,_),n.appendChild(f)}let x=null,m=()=>{if(!f)return;let w=u.zona||(c.cas>0?h:null);f.style.opacity=(u.zona?1:c.cas).toFixed(3);let _=w&&d[w]?d[w].registro:"";p.textContent!==_&&(p.textContent=_)},g=()=>{m(),x.dibujar()},v=w=>{if(c.libre<.5||!w)return s.siguiente();u.zona=w,g()};if(!t&&Ke())try{x=ow(n,i,c,u,v,s)}catch(w){console.warn("cuerpo3d: sin 3D, va la versi\xF3n SVG.",w),n.querySelectorAll("canvas, svg").forEach(_=>_.remove()),n.classList.remove("tres")}x||(n.classList.add("plano"),x=lw(n,i,c,u,v,s)),n.hasAttribute("aria-label")&&n.setAttribute("role","img"),e.push(()=>{!u.giro&&!u.zona||(u.giro=0,u.zona=null,g())});let M=(w,_,y=.6,A=0,R="power2.inOut")=>w.to(c,Object.assign({duration:y,ease:R,onUpdate:g},_),A),b=r.inicial,E=r.lista.map(w=>{let _=b;return b=w,x.paso(y=>{let A={},R=w.vuelta!==_.vuelta;a.forEach(I=>{_.foco.includes(I)&&!w.foco.includes(I)&&(A["l_"+I]=0),_.nombres.includes(I)&&!w.nombres.includes(I)&&(A["n_"+I]=0)}),Object.keys(A).length&&M(y,A,.5,0),R&&M(y,{vuelta:w.vuelta},1.4,.2);let C=0;a.filter(I=>w.foco.includes(I)||w.nombres.includes(I)).sort((I,D)=>(w.foco.indexOf(I)+1||99)-(w.foco.indexOf(D)+1||99)).forEach(I=>{let D={};w.foco.includes(I)&&!_.foco.includes(I)&&(D["l_"+I]=1),w.nombres.includes(I)&&!_.nombres.includes(I)&&(D["n_"+I]=1),Object.keys(D).length&&M(y,D,R?.6:.5,(R?1.2:0)+C++*.55)}),w.dim!==_.dim&&M(y,{dim:w.dim},.5,0),w.registra!==_.registra&&(w.registra&&y.call(()=>{h=w.registra},null,0),M(y,{cas:w.registra?1:0},.5,.3)),w.tocar!==_.tocar&&M(y,{libre:w.tocar?1:0},.01,0,"none")})});return{reset(){Object.assign(c,l),h=r.inicial.registra,u.giro=0,u.zona=null,x.reiniciar(),m()},entrada(w,_=0){x.entrada(w,_),w.fromTo(c,{llega:0},{llega:1,duration:1.2,ease:"none",onUpdate:g},_)},pasos:()=>E.map(w=>({entrar:w})),detener:()=>x.detener()}}),document.addEventListener("motor:cambio",()=>e.forEach(n=>n()))}var cw="http://www.w3.org/2000/svg",Lc=4;function uw(s,t){let e=(a,o)=>{let l=Object.assign({},a);return String(o||"").split(";").forEach(c=>{let h=c.indexOf("=");if(h<0)return;let u=c.slice(0,h).trim(),d=c.slice(h+1).trim();u==="atenuar"?l.atenuar=d==="conteo"||d==="medida"?d:"no":u==="contar"?l.contar=Math.round(Tt(parseInt(d,10)||0,0,t)):u==="medir"?l.medir=d==="si":u==="acercar"?l.acercar=d!=="no":console.warn(`conteo-medida3d: no conozco \xAB${u}\xBB en data-estados`)}),l},n=e({atenuar:"no",contar:0,medir:!1,acercar:!0},s.dataset.inicial),i=[],r=n;return String(s.dataset.estados||"").split("|").map(a=>a.trim()).filter(Boolean).forEach(a=>{r=e(r,a),i.push(r)}),{inicial:n,lista:i}}function hw(s,t,e){let n=Je(s,{fov:12,margen:.3}),i=new ie;n.grupo.add(i);let r=()=>new Ce({roughness:.6,metalness:0}),a=(F,U,k,Y,H,q=0,j=1,G=1)=>{let it=new Yt(U,k);return it.position.set(Y,H,q),it.scale.set(j,1,G),it.castShadow=it.receiveShadow=!0,F.add(it),it},o=new Yt(new tn(60,30),new Dn({opacity:.16}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.grupo.add(o);let l=(F,U,k)=>{let{grupo:Y}=Hr({material:F});return Y.position.x=U,Y.scale.setScalar(k),i.add(Y),Y},c=-15,h=r(),u=[],d=[],f=[],p=new ie;p.position.set(c,3.6,0),i.add(p),a(p,new de(2.1,2.2,.62),h,0,0),a(p,new ke(.62,.7,1.3,24),h,0,-1.7,0,1,.5);let x=new ie;x.position.set(-1,-.45,.5),x.rotation.z=-1.2,a(x,new hn(.25,1,6,16),h,0,.6),p.add(x),[1.5,1.75,1.6,1.2].forEach((F,U)=>{let k=r(),Y=new ie;Y.position.set(-.78+U*.52,1.1,.3),a(Y,new hn(.22,F,6,16),k,0,F/2+.1),p.add(Y),f.push(Y),u.push(k)});for(let F=0;F<e;F++){let U=r();d.push(U),l(U,-11.6+F*3,.9)}let m=6.6,g=6.75,v=7.9,M=r(),b=r(),E=r(),w=r(),_=new ie;_.position.set(m,0,0),i.add(_),a(_,new de(.62,8.3,.14),M,0,4.15);let y=[new de(.3,.05,.03),new de(.48,.07,.03)];for(let F=1;F<=16;F++){let U=F%2===0,k=a(_,y[+U],b,U?.07:.16,F*.5,.08);k.castShadow=!1}let A=new ie;a(A,new de(3,.14,1.1),E,1.35,.07,.1),a(A,new de(.9,.7,.4),E,0,.35,0),_.add(A),l(w,m+1.9,g/6.97);let R=new z(m+.9,6.5,0),C=new z(m,g,.1),I={},D=new Ct,S=new Ct,T=new Ct,L=(F,U,k,Y)=>{T.copy(U).lerp(I.principal,k).lerp(I.fondo,.4*Y),F.color.copy(T)};return n.figura({caja:{x:0,y:3.95,ancho:33,alto:8.5},foco:()=>({mira:R,nitido:C}),pintar(){["fondo","tinta","principal"].forEach(F=>{I[F]=n.color(F)}),D.copy(I.tinta).lerp(I.fondo,.42),S.copy(I.tinta).lerp(I.fondo,.6)},actualizar(){i.scale.setScalar(Math.max(1e-4,Ae(t.llega))),n.vista.zoom=t.zoom,L(h,D,0,t.dimI);for(let F=0;F<Lc;F++)f[F].rotation.x=2.45*(1-t["d"+F]),L(u[F],D,t["d"+F],t.dimI),d[F]&&L(d[F],D,t["p"+F],t.dimI);return L(M,S,0,t.dimD),L(b,I.tinta,0,t.dimD),L(E,I.principal,1,t.dimD),L(w,D,0,t.dimD),A.position.y=v+(g-v)*t.esc,!1},firma:()=>Object.values(t).join(",")}),{reiniciar(){n.reiniciar()},entrada(F,U){n.entrada(F,U),n.activar()},paso:F=>n.paso(F),dibujar:()=>n.marcar(),detener:()=>n.pausar()}}function dw(s,t,e){let n=(m,g,v)=>{let M=document.createElementNS(cw,m);for(let b in g)M.setAttribute(b,g[b]);return v?.appendChild(M),M},i=n("svg",{class:"cm3-plano",viewBox:"0 0 1640 430","aria-hidden":"true"},s),r=n("g",{},i),a=n("g",{},i),o=(m,g,v)=>n(g,Object.assign({class:"cm3-z"},v),m),l=(m,g,v,M)=>{let b=(M-v)/324,E=n("g",{},m);return o(E,"circle",{cx:g,cy:v+27*b,r:27*b}),o(E,"rect",{x:g-36*b,y:v+60*b,width:72*b,height:125*b,rx:16*b}),[-1,1].forEach(w=>{o(E,"rect",{x:g+w*50*b-10*b,y:v+62*b,width:20*b,height:120*b,rx:10*b}),o(E,"rect",{x:g+w*18*b-14*b,y:v+189*b,width:28*b,height:135*b,rx:12*b})}),E},c=n("g",{},r);o(c,"rect",{x:150,y:370,width:70,height:50,rx:10}),o(c,"rect",{x:118,y:232,width:134,height:150,rx:22}),o(c,"rect",{x:84,y:262,width:30,height:86,rx:15,transform:"rotate(-24 99 348)"});let h=[104,122,110,84],u=h.map((m,g)=>o(c,"rect",{x:122+g*33,y:204,width:27,height:40,rx:13})),d=Array.from({length:e},(m,g)=>l(r,395+g*125,130,420)),f=n("g",{},a);n("rect",{class:"cm3-regla",x:1065,y:24,width:34,height:396,rx:4},f);for(let m=1;m<=16;m++)n("line",{class:"cm3-tic",x1:1066,x2:m%2?1082:1094,y1:420-m*24,y2:420-m*24},f);l(a,1180,96,420);let p=n("rect",{class:"cm3-escuadra",x:1058,y:30,width:200,height:9,rx:3},a),x=()=>{i.style.opacity=Tt(t.llega).toFixed(3),r.style.opacity=((1-.4*t.dimI)*(1-Tt(t.zoom))).toFixed(3),a.style.opacity=(1-.4*t.dimD).toFixed(3);for(let m=0;m<Lc;m++){let g=t["d"+m],v=40+h[m]*g;u[m].setAttribute("y",(244-v).toFixed(1)),u[m].setAttribute("height",v.toFixed(1)),u[m].style.setProperty("--lit",g.toFixed(3)),d[m]&&d[m].style.setProperty("--lit",t["p"+m].toFixed(3))}p.setAttribute("y",(30+57*t.esc).toFixed(1)),a.setAttribute("transform",`translate(1150 96) scale(${(1+1.1*Tt(t.zoom)).toFixed(3)}) translate(-1150 -96)`)};return x(),{reiniciar:x,entrada(){},paso:m=>(g,v=0)=>{let M=window.gsap.timeline();m(M),g.add(M,v)},dibujar:x,detener(){}}}function Sx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano");s.componente("figure.conteo-medida3d",e=>{let n=Math.round(Tt(parseInt(e.dataset.personas,10)||Lc,1,Lc)),i=uw(e,n),r=f=>{let p={dimI:+(f.atenuar==="conteo"),dimD:+(f.atenuar==="medida"),esc:+f.medir,zoom:0};for(let x=0;x<Lc;x++)p["d"+x]=p["p"+x]=+(x<f.contar);return p},a=Object.assign({llega:0},r(i.inicial)),o=Object.assign({},a),l=null;if(!t&&Ke())try{l=hw(e,o,n)}catch(f){console.warn("conteo-medida3d: sin 3D, va la versi\xF3n SVG.",f),e.querySelectorAll("canvas, svg").forEach(p=>p.remove()),e.classList.remove("tres")}l||(e.classList.add("plano"),l=dw(e,o,n)),e.hasAttribute("aria-label")&&e.setAttribute("role","img");let c=()=>l.dibujar(),h=(f,p,x=.6,m=0,g="power2.inOut")=>f.to(o,Object.assign({duration:x,ease:g,onUpdate:c},p),m),u=i.inicial,d=i.lista.map(f=>{let p=u;return u=f,l.paso(x=>{let m=r(p),g=r(f);g.dimI!==m.dimI&&h(x,{dimI:g.dimI},.5),g.dimD!==m.dimD&&h(x,{dimD:g.dimD},.5);for(let v=p.contar,M=0;v<f.contar;v++,M++)h(x,{["p"+v]:1},.4,M*.8),h(x,{["d"+v]:1},.55,M*.8+.1,"back.out(1.6)");for(let v=f.contar;v<p.contar;v++)h(x,{["p"+v]:0,["d"+v]:0},.4);f.medir&&!p.medir&&(h(x,{esc:1},1.3,0),f.acercar&&(h(x,{zoom:1},1.2,.7),h(x,{zoom:0},1.1,4.2))),!f.medir&&p.medir&&h(x,{esc:0},.6)})});return{reset(){Object.assign(o,a),l.reiniciar(),l.dibujar()},entrada(f,p=0){l.entrada(f,p),f.fromTo(o,{llega:0},{llega:1,duration:1.2,ease:"none",onUpdate:c},p)},pasos:()=>d.map(f=>({entrar:f})),detener:()=>l.detener()}})}var fw="http://www.w3.org/2000/svg",wx=2.6,Md=6.4,Wp=8.7,pw=.62,mw=["bloques","personas","fuerzas","nombres","exterior","recorrer"];function gw(s){let t=(r,a)=>{let o=Object.assign({},r);return String(a||"").split(";").forEach(l=>{let c=l.indexOf("=");if(c<0)return;let h=l.slice(0,c).trim(),u=l.slice(c+1).trim();mw.includes(h)?o[h]=u==="si":console.warn(`contextos3d: no conozco \xAB${h}\xBB en data-estados`)}),o},e=t({bloques:!0,personas:!1,fuerzas:!1,nombres:!1,exterior:!1,recorrer:!1},s.dataset.inicial),n=[],i=e;return String(s.dataset.estados||"").split("|").map(r=>r.trim()).filter(Boolean).forEach(r=>{i=t(i,r),n.push(i)}),{inicial:e,lista:n}}function xw(s,t,e){let n=e.sectores.length,i=Je(s,{fov:14,margen:.4}),r=new ie;r.rotation.x=pw,i.grupo.add(r),r.updateMatrix();let a=r.matrix.clone(),o=(ct,tt,X)=>new z(ct,tt,X).applyMatrix4(a),l=()=>new Ce({roughness:.6,metalness:0}),c=(ct,tt,X,ot=0,Mt=0,It=0)=>{let kt=new Yt(tt,X);return kt.position.set(ot,Mt,It),kt.castShadow=kt.receiveShadow=!0,ct.add(kt),kt},h=new Yt(new tn(40,40),new Dn({opacity:.14}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,r.add(h);let u=ct=>Math.PI/2+(ct+.5)*2*Math.PI/n,d=[];for(let ct=0;ct<n;ct++){let tt=l();d.push(tt);let X=u(ct)-Math.PI/n+.03,ot=u(ct)+Math.PI/n-.03,Mt=new Wn;Mt.absarc(0,0,Md,X,ot,!1),Mt.absarc(0,0,wx,ot,X,!0);let It=new ns(Mt,{depth:.18,bevelEnabled:!1,curveSegments:40}),kt=c(r,It,tt);kt.rotation.x=-Math.PI/2}let f=ct=>new z(Math.cos(u(ct)),0,-Math.sin(u(ct))),p=l(),{grupo:x}=Hr({material:p});x.scale.setScalar(.52),r.add(x);let m=(ct,tt,X=0,ot=0)=>new z(tt*Math.cos(u(ct)+X),ot,-tt*Math.sin(u(ct)+X)),g=l(),v=[],M=new de(.75,.75,.75),b=new Ai(.45,.95,28);for(let ct=0;ct<n;ct++)[[M,.7,.375],[b,-.7,.475]].forEach(([tt,X,ot])=>{let Mt=new ie;Mt.position.copy(m(ct,4.5,X,.18)),Mt.rotation.y=u(ct)*1.3,c(Mt,tt,g,0,ot),r.add(Mt),v.push(Mt)});let E=l(),w=l(),_=[],y=[],A=new Ai(.42,1.3,28),R=new en(.3,24,16),C=new ke(.05,.05,1,10);C.translate(0,.5,0);for(let ct=0;ct<n;ct++){let tt=new ie;tt.position.copy(m(ct,4.7,0,.18)),c(tt,A,E,0,.65),c(tt,R,E,0,1.55),r.add(tt),_.push(tt);let X=c(r,C,w);X.castShadow=!1,y.push(X)}let I=new z(0,1,0),D=new z,S=new z,T=[new z];for(let ct=0;ct<n;ct++)T.push(m(ct,3.5,0,.18));T.push(new z);let L=(ct,tt)=>{let X=Tt(ct)*(T.length-1),ot=Math.min(T.length-2,Math.floor(X)),Mt=X-ot,It=Mt*Mt*(3-2*Mt);return tt.copy(T[ot]).lerp(T[ot+1],It)},F=new z,U=new ie;r.add(U);let k=l(),Y=l(),H=[],q=new ke(.1,.1,1.9,16),j=new Ai(.3,.6,24),G=new de(1.1,.5,.18),it=.75;for(let ct=0;ct<n;ct++)[[.42,!0],[-.42,!1]].forEach(([tt,X])=>{let ot=new ie,Mt=u(ct)+tt;if(ot.position.set(3.2*Math.cos(Mt),it,-3.2*Math.sin(Mt)),ot.quaternion.setFromUnitVectors(I,new z(-Math.cos(Mt),0,Math.sin(Mt))),c(ot,q,X?k:Y,0,.95),X)c(ot,j,k,0,2.15);else{let It=c(ot,G,Y,0,1.95);It.rotation.x=Math.PI/2}U.add(ot),H.push(ot)});let nt=l();nt.transparent=!0;let Q=c(r,new is(Wp,.09,12,120),nt,0,.12);Q.rotation.x=Math.PI/2,Q.castShadow=!1,e.sectores.forEach((ct,tt)=>{let X=m(tt,Md+1.05,0,0);i.rotulo(ct,"cx3-nom",o(X.x,X.y,X.z),()=>t.nom*Tt(t.llega))});let rt=o((Wp+.9)*Math.cos(-.5),0,-(Wp+.9)*Math.sin(-.5));e.exterior&&i.rotulo(e.exterior,"cx3-ext",rt,()=>t.ext);let St=(ct,tt)=>m(1,tt,ct,it+.2),mt=[];e.recursos&&mt.push([i.rotulo(e.recursos,"cx3-rec",new z),St(.72,3.4)]),e.inhibidores&&mt.push([i.rotulo(e.inhibidores,"cx3-inh",new z),St(-.72,3.4)]),mt.forEach(([ct])=>{ct.alfa=()=>t.fuer});let at={},_t=new Ct,Lt=new Ct,ft=new Ct,vt=(ct,tt,X)=>ct.copy(tt).convertLinearToSRGB().lerp(_t.copy(at.fondo).convertLinearToSRGB(),X).convertSRGBToLinear(),pt=(ct,tt,X=0)=>{vt(ct.color,tt,.4*X)};return i.figura({caja:{x:0,y:.2,ancho:20,alto:13.5},sombra:{objetivo:[0,0,0],left:-11,right:11,top:11,bottom:-11},pintar(){["fondo","tinta","tinta-2","principal","secundario"].forEach(ct=>{at[ct]=i.color(ct)}),vt(Lt,at.tinta,.45),vt(ft,at.tinta,.86)},actualizar(){r.scale.setScalar(Math.max(1e-4,Ae(t.llega))),pt(p,at.principal),d.forEach(ot=>pt(ot,ft)),L(t.rec,F),x.position.set(F.x,F.y,F.z),t.rec>0&&t.rec<1?(L(t.rec+.01,D),D.distanceToSquared(F)>1e-6&&(x.rotation.y=Math.atan2(D.x-F.x,D.z-F.z))):x.rotation.y=0;let ct=Math.max(1e-4,Ae(t.bloq));v.forEach(ot=>ot.scale.setScalar(ct)),pt(g,Lt,t.dimB);let tt=Math.max(1e-4,Ae(t.pers));_.forEach((ot,Mt)=>{ot.scale.setScalar(tt),S.copy(ot.position).setY(.9),D.set(F.x,1.6,F.z).sub(S);let It=Math.max(0,D.length()-.7)*Tt(t.pers*1.4-.4),kt=y[Mt];kt.visible=It>.01,kt.position.copy(S),kt.quaternion.setFromUnitVectors(I,D.normalize()),kt.scale.set(1,Math.max(1e-4,It),1)}),pt(E,at.tinta,t.dimP),pt(w,at["tinta-2"],t.dimP),U.position.set(F.x,0,F.z);let X=Ae(t.fuer);return H.forEach(ot=>{ot.scale.setScalar(Math.max(1e-4,X))}),pt(k,at.principal),pt(Y,at.secundario),mt.forEach(([ot,Mt])=>{ot.p.copy(Mt).add(new z(F.x,0,F.z)).applyMatrix4(a)}),Q.visible=t.ext>.01,Q.scale.setScalar(.92+.08*Ae(t.ext)),nt.opacity=Tt(t.ext),pt(nt,at["tinta-2"]),!1},firma:()=>Object.values(t).join(",")}),{reiniciar(){i.reiniciar()},entrada(ct,tt){i.entrada(ct,tt),i.activar()},paso:ct=>i.paso(ct),dibujar:()=>i.marcar(),detener:()=>i.pausar()}}function vw(s,t,e){let n=e.sectores.length,i=(D,S,T)=>{let L=document.createElementNS(fw,D);for(let F in S)L.setAttribute(F,S[F]);return T?.appendChild(L),L},r=i("svg",{class:"cx3-plano",viewBox:"0 0 1100 640","aria-hidden":"true"},s),a=50,o=.56,l=550,c=350,h=(D,S,T=0)=>[l+D*a,c+S*a*o-T*a*.8],u=D=>Math.PI/2+(D+.5)*2*Math.PI/n,d=(D,S,T=0,L=0)=>h(S*Math.cos(u(D)+T),-S*Math.sin(u(D)+T),L),f=D=>D.toFixed(1),p=D=>i("g",D?{class:D}:{},r),x=p(),m=p(),g=p(),v=p(),M=p(),b=p(),E=p();if(i("ellipse",{class:"cx3-aro",cx:l,cy:c,rx:8.7*a,ry:8.7*a*o},x),e.exterior){let[D,S]=h(10.1*Math.cos(-.5),10.1*Math.sin(.5));i("text",{class:"cx3-ext",x:f(D),y:f(S)},x).textContent=e.exterior}for(let D=0;D<n;D++){let S=-Math.PI/n+.03,T=Math.PI/n-.03,L=[];for(let j=0;j<=24;j++)L.push(d(D,Md,S+(T-S)*j/24));for(let j=24;j>=0;j--)L.push(d(D,wx,S+(T-S)*j/24));i("path",{class:"cx3-sec",d:"M"+L.map(j=>j.map(f).join(" ")).join("L")+"Z"},m);let[F,U]=d(D,4.5,.7),[k,Y]=d(D,4.5,-.7);i("rect",{class:"cx3-bloq",x:f(F-17),y:f(U-34),width:34,height:34,rx:3},g),i("path",{class:"cx3-bloq",d:`M${f(k-20)} ${f(Y)}L${f(k+20)} ${f(Y)}L${f(k)} ${f(Y-44)}Z`},g);let[H,q]=d(D,Md+1.05);i("text",{class:"cx3-nom",x:f(H),y:f(q)},E).textContent=e.sectores[D]}let w=[],_=[];for(let D=0;D<n;D++){let[S,T]=d(D,4.7);_.push(i("line",{class:"cx3-linea",x1:f(S),y1:f(T-40)},v)),i("path",{class:"cx3-pers",d:`M${f(S-19)} ${f(T)}L${f(S+19)} ${f(T)}L${f(S)} ${f(T-58)}Z`},v),i("circle",{class:"cx3-pers",cx:f(S),cy:f(T-66),r:14},v),w.push([S,T])}let y=i("g",{},M);i("circle",{class:"cx3-apr",cx:0,cy:-158,r:18},y),i("rect",{class:"cx3-apr",x:-22,y:-136,width:44,height:70,rx:9},y),[-1,1].forEach(D=>{i("rect",{class:"cx3-apr",x:D*31-6,y:-134,width:12,height:66,rx:6},y),i("rect",{class:"cx3-apr",x:D*11-8,y:-64,width:16,height:64,rx:7},y)});let A=i("g",{},b);for(let D=0;D<n;D++)[[.42,!0],[-.42,!1]].forEach(([S,T])=>{let L=u(D)+S,F=[Math.cos(L),-Math.sin(L)],U=j=>[F[0]*j*a,F[1]*j*a*o-.75*a*.8],[k,Y]=U(3.2),[H,q]=U(1.25);if(T){i("line",{class:"cx3-rec",x1:f(k),y1:f(Y),x2:f(H),y2:f(q)},A);let j=H-k,G=q-Y,it=Math.hypot(j,G)||1,nt=j/it,Q=G/it;i("path",{class:"cx3-rec-p",d:`M${f(H+nt*14)} ${f(q+Q*14)}L${f(H-nt*14-Q*15)} ${f(q-Q*14+nt*15)}L${f(H-nt*14+Q*15)} ${f(q-Q*14-nt*15)}Z`},A)}else{i("line",{class:"cx3-inh",x1:f(k),y1:f(Y),x2:f(H),y2:f(q)},A);let j=q-Y,G=-(H-k),it=Math.hypot(j,G)||1,nt=24;i("line",{class:"cx3-inh cx3-tope",x1:f(H-j/it*nt),y1:f(q-G/it*nt),x2:f(H+j/it*nt),y2:f(q+G/it*nt)},A)}});let R=[];[[e.recursos,"cx3-rec",.72],[e.inhibidores,"cx3-inh",-.72]].forEach(([D,S,T])=>{if(!D)return;let L=u(1%n)+T,F=Math.cos(L)*3.4*a,U=-Math.sin(L)*3.4*a*o-.95*a*.8;i("text",{class:S,x:f(F),y:f(U)},A).textContent=D});let C=[[0,0]];for(let D=0;D<n;D++)C.push([3.5*Math.cos(u(D)),-3.5*Math.sin(u(D))]);C.push([0,0]);let I=()=>{r.style.opacity=Tt(t.llega).toFixed(3);let D=Tt(t.rec)*(C.length-1),S=Math.min(C.length-2,Math.floor(D)),T=D-S,L=T*T*(3-2*T),F=C[S][0]+(C[S+1][0]-C[S][0])*L,U=C[S][1]+(C[S+1][1]-C[S][1])*L,[k,Y]=h(F,U);y.setAttribute("transform",`translate(${f(k)} ${f(Y)})`),A.setAttribute("transform",`translate(${f(k)} ${f(Y)})`),_.forEach((H,q)=>{let[j,G]=w[q],it=Tt(t.pers*1.4-.4);H.setAttribute("x2",f(j+(k-j)*it)),H.setAttribute("y2",f(G-40+(Y-110-G+40)*it))}),g.style.opacity=(Tt(t.bloq)*(1-.4*t.dimB)).toFixed(3),v.style.opacity=(Tt(t.pers)*(1-.4*t.dimP)).toFixed(3),b.style.opacity=Tt(t.fuer).toFixed(3),E.style.opacity=Tt(t.nom).toFixed(3),x.style.opacity=Tt(t.ext).toFixed(3)};return I(),{reiniciar:I,entrada(){},paso:D=>(S,T=0)=>{let L=window.gsap.timeline();D(L),S.add(L,T)},dibujar:I,detener(){}}}function Ex(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano");s.componente("figure.contextos3d",e=>{let i={sectores:((p,x)=>String(p||x).split("|").map(m=>m.trim()).filter(Boolean))(e.dataset.sectores,"A|B|C").slice(0,6),exterior:e.dataset.exterior||"",recursos:e.dataset.recursos||"",inhibidores:e.dataset.inhibidores||""};for(;i.sectores.length<2;)i.sectores.push("");let r=gw(e),a=p=>({bloq:+p.bloques,dimB:+(p.personas||p.fuerzas),pers:+p.personas,dimP:+p.fuerzas,fuer:+p.fuerzas,nom:+p.nombres,ext:+p.exterior,rec:0}),o=Object.assign({llega:0},a(r.inicial)),l=Object.assign({},o),c=null;if(!t&&Ke())try{c=xw(e,l,i)}catch(p){console.warn("contextos3d: sin 3D, va la versi\xF3n SVG.",p),e.querySelectorAll("canvas, svg").forEach(x=>x.remove()),e.classList.remove("tres")}c||(e.classList.add("plano"),c=vw(e,l,i)),e.hasAttribute("aria-label")&&e.setAttribute("role","img");let h=()=>c.dibujar(),u=(p,x,m=.6,g=0,v="power2.inOut")=>p.to(l,Object.assign({duration:m,ease:v,onUpdate:h},x),g),d=r.inicial,f=r.lista.map(p=>{let x=d;return d=p,c.paso(m=>{let g=a(x),v=a(p),M=v.dimB>g.dimB||v.dimP>g.dimP?.35:0;["dimB","dimP"].forEach(b=>{v[b]!==g[b]&&u(m,{[b]:v[b]},.5)}),["bloq","pers","fuer","nom","ext"].forEach(b=>{v[b]>g[b]?u(m,{[b]:1},.8,M,"power2.out"):v[b]<g[b]&&u(m,{[b]:0},.5)}),p.recorrer&&!x.recorrer&&m.fromTo(l,{rec:0},{rec:1,duration:1.3*(i.sectores.length+1),ease:"none",onUpdate:h},0),!p.recorrer&&x.recorrer&&u(m,{rec:0},.01)})});return{reset(){Object.assign(l,o),c.reiniciar(),c.dibujar()},entrada(p,x=0){c.entrada(p,x),p.fromTo(l,{llega:0},{llega:1,duration:1.2,ease:"none",onUpdate:h},x)},pasos:()=>f.map(p=>({entrar:p})),detener:()=>c.detener()}})}var Dc=new z;function li(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Dc.copy(t),Dc[n]=0,Dc.normalize();let c=.5*a/(a+o),h=1-Dc.angleTo(s)/l;return Math.sign(Dc[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Sd=class s extends de{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new z,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=li(x,c,"z","y",r,n),f[v+1]=1-li(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-li(x,c,"z","y",r,n),f[v+1]=1-li(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-li(x,c,"x","z",r,t),f[v+1]=li(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-li(x,c,"x","z",r,t),f[v+1]=1-li(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-li(x,c,"x","y",r,t),f[v+1]=1-li(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=li(x,c,"x","y",r,t),f[v+1]=1-li(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var _w="http://www.w3.org/2000/svg",wd=.34,Tx=1.5,Nc=.45,yw=1.15,Uc=2.3,bw=.3,Mw=.82,oe=(s,t,e)=>s+(t-s)*e,Ax=s=>parseFloat(String(s).replace("\u2212","-").replace(",",".")),Vr=s=>console.warn("distancias3d: "+s),Sw=["escena","entra","media","varillas","cifras","juntar","cuadros","repartir","queda","lado","banda","vista","separar","foco","atenuar"];function ww(s,t){let e=t.length,n=t.map((u,d)=>d),i=(u,d=[])=>{if(u==="si"||u==="todas")return n;if(u==="no"||u==="")return[];if(u==="izquierda"||u==="derecha")return n.filter(p=>d.includes(p)||(u==="izquierda"?t[p]<0:t[p]>0));let f=u.split(/[\s,]+/).map(p=>parseInt(p,10)-1);return f.some(p=>!(p>=0&&p<e))&&Vr(`\xAB${u}\xBB no son personas (1 a ${e})`),f.filter(p=>p>=0&&p<e)},r=(u,d)=>{let f=Object.assign({},u);return String(d||"").split(";").forEach(p=>{let x=p.indexOf("=");if(x<0)return;let m=p.slice(0,x).trim(),g=p.slice(x+1).trim();if(!Sw.includes(m))return Vr(`no conozco \xAB${m}\xBB en data-estados`);m==="entra"||m==="cuadros"?f[m]=i(g):m==="varillas"?f[m]=i(g,u.varillas):m==="foco"?f[m]=g==="no"||g==="grupo"?g:i(g):m==="repartir"?f[m]=g==="no"?0:Math.max(1,parseInt(g,10)||e-1):m==="separar"?f[m]=g==="perilla"?g:Tt(Ax(g)||0,0,3):m==="cifras"||m==="juntar"||m==="lado"||m==="vista"?f[m]=g:f[m]=g==="si"}),f.cuadros.length||(f.juntar==="cuadritos"&&(f.juntar="no"),f.repartir=0,f.queda=!1),f},a=String(s.dataset.estados||""),o=u=>u.test(a),l=r({escena:!o(/\bescena\s*=\s*si/),entra:o(/\bentra\s*=/)?[]:n,media:!1,varillas:[],cifras:"no",juntar:"no",cuadros:[],repartir:0,queda:!1,lado:"no",banda:!1,vista:"arriba",separar:1,foco:"no",atenuar:!1},s.dataset.inicial),c=[],h=l;return a.split("|").map(u=>u.trim()).filter(Boolean).forEach(u=>{h=r(h,u),c.push(h)}),{inicial:l,lista:c}}function Ew(s,t,e,n,i,r){let a=s.length,o=window.Motor,l=s.map(j=>j<0?-1:1),c=s.map(Math.abs),h=Math.sqrt(s.reduce((j,G)=>j+G*G,0)/Math.max(1,a-1)),u=[],d=[],f=[],p={};[-1,1].forEach(j=>{let G=0,it=0,nt=0;s.forEach((Q,rt)=>{l[rt]===j&&(u[rt]=-G*Tx,d[rt]=-it,f[rt]=nt,G++,it+=Math.max(Tx,Nc+c[rt]+Nc),nt+=c[rt])}),p[j]=nt});let x=Math.max(...u.map(j=>-j))+1.2,m=Math.max(...d.map((j,G)=>-j+Nc+c[G]))+.7,g=c.every(j=>Math.abs(j-Math.round(j))<1e-9),v=[];g&&c.forEach((j,G)=>{for(let it=0;it<j;it++)for(let nt=0;nt<j;nt++)v.push({i:G,a:it,b:nt})});let M=v.length,b=Math.max(1,Math.ceil(M/n)),E=Math.ceil(Math.sqrt(b)),w=Math.ceil(Math.sqrt(n)),_=Math.ceil(n/w);v.forEach((j,G)=>{j.n=G,j.g=Math.floor(G/b);let it=G%b;j.cx=Math.floor(j.g/_)-(w-1)/2,j.cz=j.g%_-(_-1)/2,j.dx=it%E-(E-1)/2,j.dz=Math.floor(it/E)-(E-1)/2});let y=-(_*E+.9)/2-.1,A=-.5-E/2,R=(j,G)=>Array.from({length:j},(it,nt)=>G(nt)),C={N:a,total:M,grupos:n,s0:h,enteras:g,personas:R(a,()=>({})),varillas:R(a,()=>({})),celdas:v.map(()=>({})),barras:[{},{}],banda:{},plano:{},rotulos:{},cam:{}},I=j=>(j>0?"+":j<0?"\u2212":"")+o.fmt(Math.abs(j),Math.min(2,o.decimales(String(+Math.abs(j).toFixed(2))))),D=j=>o.fmt(j,Math.min(2,o.decimales(String(+j.toFixed(2))))),S=(j,G,it,nt,Q,rt,St,mt=0)=>{var _t;let at=(_t=C.rotulos)[j]||(_t[j]={});Object.assign(at,{txt:G,cls:it,x:nt,y:Q,z:rt,a:St,sube:mt})},T=[],L=Math.min(...s),F=Math.max(...s),U=j=>[Math.min(e[0],Math.floor(t+j*L)),Math.max(e[1],Math.ceil(t+j*F))],[k,Y]=i>1?U(i):e,H=Math.min(e[0],t-p[-1]),q=Math.max(e[1],t+p[1]);for(let j=Math.floor(Math.min(k,H));j<=Math.max(Y,q);j++)T.push(j);return C.marcas=T,function(G){let it=G.k,nt=G.fr,Q=it*h,[rt,St]=U(it);C.lo=Math.min(rt,oe(oe(e[0],H,G.jv),k,nt)),C.hi=Math.max(St,oe(oe(e[1],q,G.jv),Y,nt)),C.atras=oe(oe(x,m,G.ab),1.1,nt),C.frente=oe(yw,.7,nt),C.pis=Tt(G.pis),C.fr=nt;let mt=s.map(tt=>t+tt*it),at=G.pv*G.pis;for(let tt=0;tt<a;tt++){let X=0;for(let W=0;W<tt;W++)X+=2.06*wd*Math.sqrt(Math.max(0,1-((mt[tt]-mt[W])/(2*wd))**2));let ot=C.personas[tt],Mt=Tt(G["e"+tt]);ot.x=mt[tt],ot.z=oe(oe(u[tt],d[tt],G.ab),0,nt),ot.y0=wd+X*nt,ot.y=ot.y0+(1-Mt)*3.2,ot.r=wd*Ae(Tt(Mt*2.5))*Tt(at),ot.dim=G["d"+tt];let It=C.varillas[tt],kt=Tt(G["v"+tt]),J=c[tt]*it,ce=l[tt],jt=fe(G.jv),ee=ce*f[tt]*it,Pt=Math.max(0,J*kt-.14*jt);It.x1=oe(mt[tt]-ce*J*kt,t+ee+ce*.07,jt),It.x0=It.x1+ce*Pt,It.z=oe(ot.z,.78,jt),It.y=oe(ot.y0,.13,jt),It.ver=kt>.002&&Pt>.01?Tt(at):0,It.dim=ot.dim,It.jv=jt;let he=Tt(G["q"+tt]);S("dis"+tt,I(s[tt]*it),"dis",J<1.6?mt[tt]:mt[tt]-ce*J/2,ot.y0,ot.z,G.cif*Tt(kt*2-1)*(1-G.jv)*Tt(1-he*2)*at*(1-.4*ot.dim),J<1.6?.66:.52);let zt=d[tt]-Nc-c[tt]/2,Gt=G.cue>.5?`${D(c[tt])} \xD7 ${D(c[tt])} = ${D(c[tt]**2)}`:D(c[tt]**2);S("area"+tt,Gt,"area",t+ce*c[tt]/2,.2,zt,g&&c[tt]?G.cif*Tt(he*3-2)*(1-Tt(G.jun*4))*G.pis*(1-.4*ot.dim):0)}[-1,1].forEach(tt=>S("suma"+tt,`${D(p[tt]*it)}${r.unidad?" "+r.unidad:""}`,"dis",t+tt*p[tt]*it/2,.13,.78,Tt(G.jv*3-2)*at,-.95));let _t=C.plano,Lt=Tt(G.med);_t.x=t,_t.alto=oe(oe(Uc,.9,G.ab),4.1,nt)*Ae(Lt),_t.z0=oe(.75,-.38,nt),_t.z1=oe(-(C.atras-.45),-.5,nt),_t.ver=Lt*G.pis,S("media",`${r.media} = ${D(t)}`,"med",t,_t.alto,oe(_t.z1,0,nt),Tt(Lt*2-1)*G.pis,.45);let ft=Math.max(1,M);v.forEach((tt,X)=>{let ot=C.celdas[X],Mt=l[tt.i],It=Tt(G["q"+tt.i]),kt=fe(Tt(It*1.25-.25)),J=t+Mt*(tt.a+.5),ce=oe(u[tt.i],d[tt.i],Math.max(G.ab,G.jun))-Nc-.5-tt.b*kt,jt=fe(Tt(G.jun*1.5-.5*X/ft)),ee=.9*fe(G.rep),Pt=fe(G.que),he=t+tt.cx*(E+ee)+tt.dx,zt=y-tt.cz*(E+ee)-tt.dz;tt.g===0&&(he=oe(he,t+tt.dx,Pt),zt=oe(zt,A-tt.dz,Pt)),ot.x=oe(J,he,jt),ot.z=oe(ce,zt,jt),ot.y=.09+1.1*Math.sin(Math.PI*jt)+(1-kt)*.004*(c[tt.i]-tt.b),ot.esc=Ae(Tt(It*4))*(tt.g?1-Pt:1)*Tt(G.pis),ot.dim=Math.max(G.jun<.5?G["d"+tt.i]:0,tt.g?G.dg:0)});let vt=Tt(G.jun*4-3)*Tt(G.vc)*G.pis;S("total",D(M),"area",t,.25,y,G.cif*vt*(1-Tt(G.rep*3)));for(let tt=0;tt<n;tt++){let X=Math.floor(tt/_)-(w-1)/2,ot=tt%_-(_-1)/2,Mt=E+.9,It=tt?0:fe(G.que);S("grupo"+tt,D(M/n),"area",t+X*Mt*(1-It),.25,oe(y-ot*Mt,A,It),G.cif*vt*Tt(G.rep*3-2)*(tt?(1-.4*G.dg)*(1-G.que):1))}r.grupos&&S("grupos",r.grupos,"nota",t,0,y-_*(E+.9)/2+.45,vt*Tt(G.rep*3-2)*(1-G.que)*(1-.4*G.dg),1.1);let pt=fe(G.lar);C.barras.forEach((tt,X)=>{let ot=X?-1:1,Mt=oe(E,Q,pt);tt.x=oe(t,t+ot*Mt/2,pt),tt.largo=Mt*Ae(Tt(G.lad))-.04*pt,tt.z=oe(A+E/2+.05,oe(.28,-.42,nt),pt),tt.y=oe(.15,.09,pt)+.7*Math.sin(Math.PI*pt),tt.ver=(X&&pt<.001?0:1)*(G.lad>.002&&tt.largo>.01?1:0)*Tt(G.pis),S("lado"+X,D(Mt),"dis",tt.x,tt.y,tt.z,(X?pt:1)*Tt(G.lad*2-1)*(1-Tt(G.ban*2))*G.pis,oe(-.52,-.36,pt))});let ct=C.banda;return ct.a=t-Q,ct.b=t+Q,ct.alto=Uc*Ae(Tt(G.ban)),ct.gira=1-nt,ct.ver=G.ban>.002&&Q>.004?Tt(G.pis):0,S("de",`${r.de} = ${D(Q)}`,"dis",t+Math.max(Q/2,1.75),oe(.02,Uc,nt),oe(-Uc,0,nt),Tt(G.ban*2-1)*G.pis,.42),T.forEach(tt=>{let X=Tt((Math.min(tt-C.lo,C.hi-tt)+.35)/.3);S("n"+tt,D(tt),"num",tt,0,oe(C.frente,.4,nt),X*G.num*Tt(G.pis*2-1),-.6)}),C.num=Tt(G.num),C}}function Rx(s,t,e){let n=e?0:oe(bw,0,t.fr)+.42*(1-fe(t.pis)),i=oe(e?Math.PI/2:Mw,e?0:.035,t.fr),r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=s.lo-.75,h=s.hi+.75,u=s.frente+.1,d=-s.atras,f=oe(e?0:oe(Uc,.9,t.ab),4.1,t.fr)+.7,p=s.plano.x,x=[[c,0,u],[h,0,u],[c,0,d],[h,0,d],[p,f,d*(1-t.fr)],[s.lo,-.95*o,u+.95*l],[s.hi+.35,-.95*o,u+.95*l]];e&&x.push([p,0,d-.9*(1-t.fr)]);let m=1/0,g=-1/0,v=1/0,M=-1/0;x.forEach(([w,_,y])=>{let A=w*r-y*a,R=-w*a*l+_*o-y*r*l;m=Math.min(m,A),g=Math.max(g,A),v=Math.min(v,R),M=Math.max(M,R)});let b=(m+g)/2,E=(v+M)/2;return{yaw:n,pitch:i,cy:r,sy:a,cp:o,sp:l,r:b,u:E,ancho:g-m,alto:M-v,x:b*r-E*a*l,y:E*o,z:-b*a-E*r*l}}function Tw(s,t,e){let n=Je(s,{fov:14,margen:.12,borde:.01,desenfoque:!1}),i=e(t),r=n.grupo,a=new ie;a.position.set(-i.plano.x,0,1.4),r.add(a);let o=(rt={})=>new Ce(Object.assign({roughness:.55,metalness:0},rt)),l=new de(1,1,1),c=(rt,St,mt=!0)=>{let at=new Yt(rt,St);return at.castShadow=mt,at.receiveShadow=!0,a.add(at),at},h=(rt,St,mt,at,_t,Lt,ft)=>{rt.position.set(St,mt,at),rt.scale.set(Math.max(1e-4,_t),Math.max(1e-4,Lt),Math.max(1e-4,ft))},u=o({roughness:.95}),d=o({roughness:1}),f=o({roughness:.8}),p=c(l,u,!1),x=c(l,f,!1),m=i.marcas.map(()=>c(l,d,!1)),g=new en(1,48,32),v=new ke(1,1,1,24);v.rotateZ(Math.PI/2);let M=i.personas.map(()=>c(g,o({roughness:.38}))),b=i.varillas.map(()=>c(v,o({roughness:.45}))),E=o({transparent:!0,opacity:.26,depthWrite:!1,side:fn,roughness:.3}),w=o({roughness:.5}),_=c(l,E,!1),y=[0,1,2,3].map(()=>c(l,w,!1));_.receiveShadow=!1,_.renderOrder=2;let A=o({roughness:.6}),R=new En(new Sd(.93,.18,.93,3,.045),A,Math.max(1,i.total));R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,a.add(R);let C=new Ct,I=new te;for(let rt=0;rt<Math.max(1,i.total);rt++)R.setColorAt(rt,C.set(1,1,1));let D=o({roughness:.4}),S=i.barras.map(()=>c(l,D)),T=new ie;a.add(T);let L=o({transparent:!0,opacity:.3,depthWrite:!1,roughness:.8}),F=new Yt(l,L),U=o({roughness:.5}),k=[0,1].map(()=>new Yt(l,U));T.add(F,...k),F.renderOrder=1;let Y={};for(let rt in i.rotulos){let St=i.rotulos[rt];Y[rt]=n.rotulo(St.txt,"di3-"+St.cls,new z,()=>i.rotulos[rt].a)}let H={},q=new Ct,j=(rt,St,mt)=>rt.copy(St).convertLinearToSRGB().lerp(q.copy(H.fondo).convertLinearToSRGB(),mt).convertSRGBToLinear(),G=s.querySelector("svg.rotulos"),it=s.querySelector("canvas"),nt=new z,Q=null;return n.figura({caja:{x:0,y:0,ancho:11,alto:9},sombra:{objetivo:[0,0,-1.5],left:-10,right:10,top:9,bottom:-9},pintar(rt){["fondo","tinta","tinta-2","principal","secundario"].forEach(St=>{H[St]=n.color(St)}),j(u.color,H.tinta,rt?.84:.9),j(d.color,H.tinta,rt?.62:.55),j(f.color,H.tinta,.35),E.color.copy(H.principal),w.color.copy(H.principal),D.color.copy(H.secundario),L.color.copy(H.secundario),U.color.copy(H.secundario)},camara:()=>Q&&Object.assign(Q,{mira:nt.set(Q.x+a.position.x,Q.y,Q.z+a.position.z)}),actualizar(){e(t),Q=Rx(i,t,!1);let rt=Ae(i.pis),St=(i.hi-i.lo+1.3)*rt,mt=(i.lo+i.hi)/2,at=i.atras+i.frente;p.visible=x.visible=rt>.002,h(p,mt,-.1,(i.frente-i.atras)/2,St,.2,at),h(x,mt,0,i.frente-.03,St,.07,.07),i.marcas.forEach((X,ot)=>{let Mt=Tt((Math.min(X-i.lo,i.hi-X)+.35)/.3)*i.num*rt;m[ot].visible=Mt>.01,h(m[ot],mt+(X-mt)*rt,.004,i.frente-at*Mt/2,.035,.012,at*Mt)}),i.personas.forEach((X,ot)=>{let Mt=M[ot];Mt.visible=X.r>.002,h(Mt,X.x,X.y,X.z,X.r,X.r,X.r),j(Mt.material.color,H.tinta,.4*X.dim)}),i.varillas.forEach((X,ot)=>{let Mt=b[ot],It=oe(.085,.12,X.jv);Mt.visible=X.ver>.002,h(Mt,(X.x0+X.x1)/2,X.y,X.z,Math.abs(X.x0-X.x1),It*X.ver,It*X.ver),j(Mt.material.color,H.secundario,.4*X.dim)});let _t=i.plano,Lt=(_t.z0+_t.z1)/2,ft=_t.z0-_t.z1,vt=oe(.05,.1,i.fr);_.visible=_t.ver>.002&&_t.alto>.01,y.forEach(X=>{X.visible=_.visible}),h(_,_t.x,_t.alto/2,Lt,.02,_t.alto,ft),h(y[0],_t.x,_t.alto,Lt,vt,vt,ft+vt),h(y[1],_t.x,.02,Lt,vt,vt,ft+vt),h(y[2],_t.x,_t.alto/2,_t.z0,vt,_t.alto,vt),h(y[3],_t.x,_t.alto/2,_t.z1,vt,_t.alto,vt);let pt=!1;i.celdas.forEach((X,ot)=>{let Mt=Math.max(1e-4,X.esc);pt||(pt=X.esc>.002),R.setMatrixAt(ot,I.makeScale(Mt,Mt,Mt).setPosition(X.x,X.y,X.z)),R.setColorAt(ot,j(C,H.secundario,oe(.28,.57,X.dim)))}),R.visible=pt,R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0,i.barras.forEach((X,ot)=>{S[ot].visible=X.ver>.002,h(S[ot],X.x,X.y,X.z,X.largo,.17,.17)});let ct=i.banda;T.visible=ct.ver>.002,T.position.set((ct.a+ct.b)/2,oe(0,.03,ct.gira),oe(-.42,0,ct.gira)),T.rotation.x=-Math.PI/2*ct.gira,h(F,0,ct.alto/2,0,ct.b-ct.a,ct.alto,.02),k.forEach((X,ot)=>h(X,(ot?1:-1)*(ct.b-ct.a)/2,ct.alto/2,0,.05,ct.alto,.03));for(let X in i.rotulos){let ot=i.rotulos[X],Mt=Y[X];Mt.e.textContent!==ot.txt&&(Mt.e.textContent=ot.txt),Mt.p.set(ot.x-ot.sube*Q.sp*Q.sy+a.position.x,ot.y+ot.sube*Q.cp,ot.z-ot.sube*Q.sp*Q.cy+a.position.z)}let tt=(1-.4*t.at).toFixed(3);return it.style.opacity!==tt&&(it.style.opacity=G.style.opacity=tt),!1},firma:()=>Object.values(t).join(",")}),{reiniciar(){n.reiniciar()},entrada(rt,St){n.entrada(rt,St),n.activar()},paso:rt=>n.paso(rt),dibujar:()=>n.marcar(),ajustar:()=>n.ajustar(),detener:()=>n.pausar(),modelo:i,escena:n}}function Aw(s,t,e){let n=(M,b,E)=>{let w=document.createElementNS(_w,M);return b&&w.setAttribute("class",b),E?.appendChild(w),w},i=(M,b)=>{for(let E in b){let w=typeof b[E]=="number"?b[E].toFixed(2):b[E];M.getAttribute(E)!==w&&M.setAttribute(E,w)}},r=e(t),a=n("svg","di3-planta",s);a.setAttribute("aria-hidden","true");let o=n("rect","di3-piso",a),l=r.marcas.map(()=>n("line","di3-linea",a)),c=n("line","di3-recta",a),h=n("rect","di3-banda",a),u=r.celdas.map(()=>n("rect","di3-cel",a)),d=n("line","di3-lamina",a),f=n("line","di3-plano",a),p=r.varillas.map(()=>n("line","di3-var",a)),x=r.barras.map(()=>n("line","di3-barra",a)),m=r.personas.map(()=>n("circle","di3-esf",a)),g={};for(let M in r.rotulos)g[M]=n("text","di3-"+r.rotulos[M].cls,a);let v=()=>{e(t);let M=s.offsetWidth||1100,b=s.offsetHeight||800,E=Rx(r,t,!0),w=Math.min(M/(E.ancho+.2),b/(E.alto+.2));i(a,{viewBox:`0 0 ${M} ${b}`});let _=T=>M/2+(T-E.r)*w,y=(T,L)=>b/2-(T*E.cp-L*E.sp-E.u)*w;a.style.opacity=(Ae(r.pis)*(1-.4*t.at)).toFixed(3);let A=y(0,-r.atras),R=y(0,r.frente);i(o,{x:_(r.lo-.65),y:A,width:(r.hi-r.lo+1.3)*w,height:Math.max(0,R-A)}),i(c,{x1:_(r.lo-.65),x2:_(r.hi+.65),y1:R,y2:R}),r.marcas.forEach((T,L)=>i(l[L],{x1:_(T),x2:_(T),y1:A-1,y2:R+8*r.fr,opacity:Tt((Math.min(T-r.lo,r.hi-T)+.35)/.3)*r.num}));let C=r.banda;i(h,{x:_(C.a),y:y(0,0)-C.alto*w,width:Math.max(0,C.b-C.a)*w,height:C.alto*w,opacity:C.ver}),r.celdas.forEach((T,L)=>{let F=.93*T.esc*w;i(u[L],{x:_(T.x)-F/2,y:y(0,T.z)-F*E.sp/2,width:F,height:F*E.sp,rx:4,opacity:T.esc>.002?1-.4*T.dim:0})});let I=r.plano,D=y(0,I.z0),S=y(I.alto,I.z1);[d,f].forEach(T=>i(T,{x1:_(I.x),x2:_(I.x),y1:D,y2:oe(D,S,Tt(I.ver)),opacity:I.ver>.002?1:0})),r.varillas.forEach((T,L)=>i(p[L],{x1:_(T.x0),x2:_(T.x1),y1:y(T.y,T.z),y2:y(T.y,T.z),opacity:T.ver*(1-.4*T.dim)})),r.barras.forEach((T,L)=>i(x[L],{x1:_(T.x-T.largo/2),x2:_(T.x+T.largo/2),y1:y(T.y,T.z),y2:y(T.y,T.z),opacity:T.ver})),r.personas.forEach((T,L)=>i(m[L],{cx:_(T.x),cy:y(T.y0,T.z),r:T.r*w,opacity:1-.4*T.dim}));for(let T in r.rotulos){let L=r.rotulos[T],F=g[T];F.textContent!==L.txt&&(F.textContent=L.txt);let U=T==="media"?oe(-r.atras,0,r.fr):L.z;i(F,{x:_(L.x),y:y(L.y,U)-L.sube*w,opacity:Tt(L.a)})}};return v(),{reiniciar:v,entrada(){v()},paso:M=>(b,E=0)=>{let w=window.gsap.timeline();M(w),b.add(w,E)},dibujar:v,ajustar:v,detener(){},modelo:r}}function Cx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano"),e=n=>{if(!/^DATOS\./.test(n))return n.split(/[\s;]+/).filter(Boolean).map(Ax);let i=n.split(".").slice(1).reduce((r,a)=>r?.[a],window.DATOS);return Array.isArray(i)?i.map(Number):typeof i=="number"?[i]:[]};s.componente("figure.distancias3d",n=>{let i=n.dataset,r=e(String(i.valores||"").trim()).filter(Number.isFinite);if(r.length<2)return Vr("data-valores necesita dos n\xFAmeros o m\xE1s"),null;let a=i.media?e(i.media.trim())[0]:r.reduce((S,T)=>S+T,0)/r.length,o=r.map(S=>+(S-a).toFixed(6)),l=o.length,c=i.dominio?e(i.dominio.trim()):[Math.floor(Math.min(...r))-1,Math.ceil(Math.max(...r))],h=ww(n,o),u=[h.inicial,...h.lista],d=Math.max(0,...u.map(S=>S.repartir))||l-1,f=u.some(S=>S.separar==="perilla"),p=1,x=h.inicial,m=Math.max(1,f?1.5:1,...u.map(S=>S.separar==="perilla"?1:S.separar)),g={media:s.t(i.rotuloMedia||"Media"),de:s.t(i.rotuloDe||"DE"),unidad:i.unidad?s.t(i.unidad):"",grupos:i.rotuloGrupos?s.t(i.rotuloGrupos):""},v=S=>S.separar==="perilla"?p:S.separar,M=S=>{let T=S.juntar==="cuadritos",L=Array.isArray(S.foco)?S.foco:null,F={pis:+S.escena,pv:+!T,med:+(S.media&&!T),num:+(S.juntar==="no"),cif:+(S.cifras!=="no"),cue:+(S.cifras==="cuenta"),jv:+(S.juntar==="varillas"),ab:+(S.cuadros.length>0&&!S.queda),jun:+T,rep:+(S.repartir>0),que:+S.queda,vc:+(S.cuadros.length>0),dg:+(S.foco==="grupo"),lad:+(S.lado!=="no"),lar:+(S.lado==="recta"),ban:+S.banda,fr:+(S.vista==="frente"),k:v(S),at:+S.atenuar};for(let U=0;U<l;U++)F["e"+U]=+S.entra.includes(U),F["v"+U]=+S.varillas.includes(U),F["q"+U]=+S.cuadros.includes(U),F["d"+U]=+(!!L&&L.length>0&&!L.includes(U));return F},b=()=>Object.assign(M(h.inicial),{pis:0}),E=b(),w=Ew(o,a,c,d,m,g),_=null;if(!t&&Ke())try{_=Tw(n,E,w)}catch(S){Vr("sin 3D, va la versi\xF3n SVG. "+S),n.querySelectorAll("canvas, svg").forEach(T=>T.remove()),n.classList.remove("tres")}_||(n.classList.add("plano"),_=Aw(n,E,w)),u.some(S=>S.cuadros.length)&&!_.modelo.enteras&&Vr("los cuadritos piden distancias enteras"),u.some(S=>S.repartir)&&_.modelo.total%d&&Vr(`${_.modelo.total} cuadritos no se reparten en ${d} grupos iguales`),n.hasAttribute("aria-label")&&n.setAttribute("role","img");let y=()=>_.dibujar(),A=0,R=0;new ResizeObserver(()=>{let S=n.offsetWidth,T=n.offsetHeight;if(!S||!T||S===A&&T===R)return;let L=!A;A=S,R=T,(!L||!_.escena||s.lectura||n.closest(".on"))&&_.ajustar()}).observe(n),f&&(s.perilla?s.perilla.escuchar(n,S=>{p=Tt(+S||0,0,3),x.separar==="perilla"&&(E.k=p,y())}):Vr("separar=perilla necesita motor/interaccion.js"));let C=n.closest(".escenario")?[]:String(i.pasosEn||"").trim().split(/\s+/).filter(Boolean).map(Number).map(S=>S>0?S:null),I=h.inicial,D=h.lista.map(S=>{let T=I;return I=S,(L,F)=>{_.paso(U=>{let k=M(T),Y=M(S),H=(nt,Q,rt=0,St="power2.inOut")=>{Y[nt]!==k[nt]&&U.to(E,{[nt]:Y[nt],duration:Q,ease:St,onUpdate:y},rt)},q=nt=>Y[nt]>k[nt];U.call(()=>{x=S},null,0);let j=(nt,Q,rt,St,mt)=>{let at=0;for(let _t=0;_t<l;_t++)Y[nt+_t]!==k[nt+_t]&&H(nt+_t,q(nt+_t)?Q:.5,q(nt+_t)?rt+St*at++:0,q(nt+_t)?mt:void 0);return at?rt+St*(at-1)+Q:0};H("at",.6),H("dg",.5),H("pis",q("pis")?1.4:.5,0,"power2.out");for(let nt=0;nt<l;nt++)H("d"+nt,.5);let G=k.vc&&!Y.vc;if(j("e",.8,q("pis")?.8:0,.22,"power2.in"),H("med",q("med")?1.1:.5,q("med")&&G?1.1:0,"power3.out"),j("v",.9,.05,.28,"power2.inOut"),H("jv",1.5),H("ab",.9,Y.que&&!k.que?.3:0),G){for(let nt=0;nt<l;nt++)H("q"+nt,.6,.5);["jun","rep","que","vc"].forEach(nt=>{Y[nt]!==k[nt]&&U.set(E,{[nt]:Y[nt],onComplete:y},1.12)})}else j("q",1.2,Y.ab&&!k.ab?.45:0,.25,"power2.inOut"),H("vc",.4),H("jun",2,q("jun")?.35:0,"power1.inOut"),H("rep",1.2),H("que",1.1);H("pv",q("pv")?.7:.45,q("pv")?1.15:0),H("num",.5,q("num")?.6:0),Y.cif!==k.cif&&H("cif",.5,q("cif")?.5:0),Y.cue!==k.cue&&U.set(E,{cue:Y.cue},0),H("lad",.8),H("lar",1.2);let it=q("lar")||q("pv")?1.3:0;if(H("fr",1.8,it,"power2.inOut"),H("ban",.9,q("ban")?Y.fr!==k.fr?it+1.2:q("lar")?1.2:0:0,"power2.out"),S.separar!==T.separar){let nt=v(S),Q=v(T);nt!==Q&&U.to(E,{k:nt,duration:.8,ease:"power2.inOut",onUpdate:y},0)}U.call(y)})(L,F)}});return{reset(){x=h.inicial,Object.assign(E,b()),_.reiniciar(),_.dibujar()},entrada(S,T=0){_.entrada(S,T),h.inicial.escena&&S.fromTo(E,{pis:0},{pis:1,duration:1.4,ease:"power2.out",onUpdate:y},T)},pasos:()=>D.map((S,T)=>({paso:C[T],entrar:S})),detener:()=>_.detener(),calculo:()=>({media:a,de:_.modelo.s0*E.k,k:E.k,valores:o.map(S=>a+S*E.k)})}})}var Px="http://www.w3.org/2000/svg",Wr=.46,Td=.2,Ix=14,Ad=Math.tan(Ix*Math.PI/360),ki=-2.9,Gi=-.45,Ee=(s,t,e)=>s+(t-s)*e,He=(s,t,e)=>Tt((s-t)/(e-t)),Fc=s=>console.warn("bolsa3d: "+s),Rw=["agitar","sacar","ordenar","recuadro","abrir","rotulos"];function Cw(s,t){let e=(a,o)=>{let l=Object.assign({},a);return String(o||"").split(";").forEach(c=>{let h=c.indexOf("=");if(h<0)return;let u=c.slice(0,h).trim(),d=c.slice(h+1).trim();if(!Rw.includes(u))return Fc(`no conozco \xAB${u}\xBB en data-estados`);u==="agitar"?l[u]=d==="si"?1:parseInt(d,10)||0:u==="sacar"?(l[u]=d==="si"?t:parseInt(d,10)||0,l[u]>t&&(Fc(`data-orden solo tiene ${t} fichas`),l[u]=t)):u==="recuadro"?l[u]=d:l[u]=d==="si"}),l.sacar||(l.ordenar=!1,l.cifra=!1),l.recuadro==="muestra"&&(l.cifra=!0),l},n=e({agitar:0,sacar:0,ordenar:!1,recuadro:"no",cifra:!1,abrir:!1,rotulos:!0},s.dataset.inicial),i=[],r=n;return String(s.dataset.estados||"").split("|").map(a=>a.trim()).filter(Boolean).forEach(a=>{r=e(r,a),i.push(r)}),{inicial:n,lista:i}}var Pw=[[.01,.02,0],[1.2,.02,0],[1.74,.3,.008],[1.88,.95,.014],[1.77,1.65,.03],[1.42,2.32,.07],[.9,2.87,.14],[.45,3.2,.22],[.33,3.42,.07],[.55,3.66,.24],[.84,3.94,.22],[1,4.2,.2]],Iw=[[.01,.02,0],[1.2,.02,0],[1.74,.3,.008],[1.88,.95,.014],[1.79,1.62,.03],[1.5,2.25,.06],[1.12,2.75,.1],[.82,3.04,.12],[.74,3.24,.045],[.86,3.46,.13],[1.02,3.72,.14],[1.14,3.94,.14]],Lw=[[.01,.02,0],[1.4,.02,0],[1.8,.12,.02],[1.98,.36,.03],[1.86,.6,.035],[1.9,.78,.035],[1.78,.96,.04],[1.66,1.08,.05],[1.5,1.26,.03],[1.6,1.46,.06],[1.78,1.62,.09],[1.96,1.68,.1]],zi=8/11,Dw=(s,t,e,n,i)=>.5*(2*t+(e-s)*i+(2*s-5*t+4*e-n)*i*i+(3*t-s-3*e+n)*i*i*i);function xo(s,t,e){let n=Tt(s)*11,i=Math.min(10,Math.floor(n)),r=n-i,a=[0,0,0];for(let o=0;o<3;o++){let l=c=>Dw(c[Math.max(0,i-1)][o],c[i][o],c[i+1][o],c[Math.min(11,i+2)][o],r);a[o]=Ee(Ee(l(Pw),l(Iw),t),l(Lw),e)}return a}var Lx=s=>.55*Math.sin(11*s+.4)+.45*Math.sin(17*s+2+.8*Math.sin(2*s));function hs(s,t,e,n=0){let i=e.liso??1,[r,a,o]=xo(t,e.bo,e.o),l=Ee(1,2.6,e.o)*i,c=Math.max(.01,r*(1+o*i*Lx(s)+l*(.012*Math.sin(3*s+4*t)+.009*Math.sin(5*s-7*t+1))*Math.min(1,t*5)))+n,h=Tt(a/3.4),u=a+t**6*.07*Math.sin(5*s+1)+e.o*t*i*(.06*Math.sin(4*s+9*t)+.04*Math.sin(7*s-5*t))+(1-i)*e.o*.42*t**6;return u=Math.max(.015,u*(1-.05*Math.abs(e.onda)))+e.alza,[c*Math.sin(s)*(1+.05*e.onda*Math.sin(s))+.95*e.ag*h**1.3+.32*e.onda*(1-h),u,c*Math.cos(s)]}function Nw(s){let{total:t,oscuras:e,orden:n}=s,i=n.length,r=Yn(11),a=n.reduce((S,T)=>S+T,0),o=10,l=Math.ceil(t/o),c=5,h=Math.ceil(i/c),u=Array.from({length:t},(S,T)=>({i:T,osc:T<i?!!n[T]:T<i+e-a})),d=u.slice(i);for(let S=d.length-1;S>0;S--){let T=Math.floor(r()*(S+1));[d[S],d[T]]=[d[T],d[S]]}d.forEach((S,T)=>{S.k=T});let f=0,p=e,x=0,m=a,g=1.045;u.forEach(S=>{let T=S.osc?f++:p++;if(S.fin=[(T%o-(o-1)/2)*g,2.45+Math.floor(T/o)*g],S.gira=(r()-.5)*1.6,S.lado=r()<.5?-1:1,S.i>=i)return;let L=S.osc?x++:m++,F=(U,k,Y)=>[.5+U%c*1.06+k,.62-(h-1)*.55+Math.floor(U/c)*1.1+Y];S.cae=F(S.i,(r()-.5)*.12,(r()-.5)*.2),S.ord=F(L,0,0)});let v={total:t,oscuras:e,n:i,salen:a,fichas:u.map(S=>({osc:S.osc,x:0,y:0,z:0,rx:0,rz:0,ver:0,aro:0})),bolsa:{}},M=.34,b=(S,T,L,F,U,k)=>{let Y=Tt(k/.86),H=xo(zi,1,U)[1],q=xo(1,1,U)[1]+.72,j=fe(He(Y,.24,1))*.5+.5*He(Y,.24,1);S.ver=k>0?1:0,S.x=Ee(ki,L,j),S.z=Ee(Gi,F,j);let G=He(Y,0,M),it=He(Y,M,1);S.y=(Y<M?Ee(H-.75,q,1-(1-G)**2):Ee(q,Td/2,it*it))+(k>.86?.16*Math.sin(Math.PI*He(k,.86,1)):0);let nt=1-fe(He(Y,.26,.97));S.rx=nt*(Math.PI/2+Math.PI*T.lado),S.rz=nt*T.gira*fe(He(Y,.26,.5))*2},E={bo:0,o:0,ag:0,alza:0,onda:0},w=[];for(let S=0;S<24;S++)for(let T=1;T<=11;T++){let L=hs(S/24*2*Math.PI,T/11,E);w.push([L[0]+ki,L[1],L[2]+Gi])}let _=S=>{let T=S.map(U=>U[0]),L=S.map(U=>U[1]),F=[];for(let U of[Math.min(...T)-Wr,Math.max(...T)+Wr])for(let k of[Math.min(...L)-Wr,Math.max(...L)+Wr])for(let Y of[0,Td])F.push([U,Y,k]);return F};v.marcos={bolsa:w,muestra:i?_(u.slice(0,i).map(S=>S.ord)):w,todas:_(u.map(S=>S.fin))},v.filas=l,v.poner=S=>{let T=v.bolsa,L=S.ag-Math.floor(S.ag+1e-6),F=Math.sin(Math.PI*Tt(L))**.7||0,U=4*Math.PI*L,k=S.ab,Y=S.bo*.35;T.bo=Math.max(Tt(S.bo),fe(He(k,0,.12))),T.o=fe(He(k,.1,.86)),T.ag=F*Math.sin(U),T.onda=F*Math.sin(U-1.1),T.alza=.3*F*Math.abs(Math.sin(U));let H=0;return u.forEach((q,j)=>{let G=v.fichas[j],it=j<i?Tt(S["f"+j]):0;if(G.aro=0,it>0){b(G,q,q.cae[0],q.cae[1],0,it),it<.3&&(H=Math.max(H,Math.sin(Math.PI*it/.3)));let nt=q.osc?0:1,Q=fe(He(S.or,.03*j,.7+.03*j));Q>0&&(G.x=Ee(G.x,q.ord[0],Q),G.z=Ee(G.z,q.ord[1],Q),G.y+=(.25+.3*nt)*Math.sin(Math.PI*Q));let rt=fe(He(k,.06+.012*j,.34+.012*j));rt>0&&(G.x=Ee(G.x,q.fin[0],rt),G.z=Ee(G.z,q.fin[1],rt),G.y+=.9*Math.sin(Math.PI*rt)),G.aro=Tt(Math.max(S.ci,He(k,0,.1)))}else{let nt=j<i?j:q.k,Q=.12+.6*nt/Math.max(1,t-i),rt=He(k,Q,Q+.27);G.ver=0,rt>0&&b(G,q,q.fin[0],q.fin[1],fe(He(Q+.04,.1,.86)),rt)}}),T.onda+=.25*H*Y,T.ver=Tt(S.ap),T.alza+=.9*(1-Ae(Tt(S.ap))),v.ab=k,v};let y=(S,T,L,F)=>{let U=[0,1,0],k=40,Y=Math.cos(T),H=Math.sin(T),q=Math.cos(L),j=Math.sin(L),G=[Y,0,-H],it=[-H*j,q,-Y*j],nt=[H*q,j,Y*q],Q=(rt,St)=>rt[0]*St[0]+rt[1]*St[1]+rt[2]*St[2];for(let rt=0;rt<12;rt++){let St=1/0,mt=-1/0,at=1/0,_t=-1/0;S.forEach(vt=>{let pt=[vt[0]-U[0],vt[1]-U[1],vt[2]-U[2]],ct=k-Q(pt,nt),tt=Q(pt,G)/ct,X=Q(pt,it)/ct;St=Math.min(St,tt),mt=Math.max(mt,tt),at=Math.min(at,X),_t=Math.max(_t,X)});let Lt=(St+mt)/2*k,ft=(at+_t)/2*k;U=U.map((vt,pt)=>vt+G[pt]*Lt+it[pt]*ft),k*=Math.max((_t-at)/2/Ad,(mt-St)/2/(Ad*F))}return{yaw:T,pitch:L,x:U[0],y:U[1],z:U[2],d:k}},A=[];for(let S=0;S<48;S++)for(let T of[.3,.9,1]){let L=hs(S/48*2*Math.PI,T,{bo:1,o:1,ag:0,alza:0,onda:0});A.push([L[0]+ki,L[1],L[2]+Gi])}let R=(S,T)=>S.concat(S.flatMap(([L,F,U])=>[[L-T,F,U],[L+T,F,U],[L,F+T*.8,U],[L,F,U+T]])),C={},I=null,D=0;return v.vista=(S,T)=>{Math.abs(T-D)>.002&&(D=T,I=[y(R(w,.42),0,.4,D),y(R(w.concat(v.marcos.muestra),.26).concat([[ki,5,Gi]]),0,.6,D),y(R(A.concat(v.marcos.todas),.3),0,.88,D)]);let L=fe(S.vi),F=fe(He(S.ab,.02,.62));for(let U in I[0])C[U]=Ee(Ee(I[0][U],I[1][U],L),I[2][U],F);return C},v}function Dx(s,t,e){let n=(d,f)=>{let p=document.createElementNS(Px,d);return f&&p.setAttribute("class",f),s.appendChild(p),p},i=n("rect","bo3-marco bo3-param"),r=n("rect","bo3-marco bo3-estad");[i,r].forEach(d=>{d.setAttribute("pathLength","1"),d.setAttribute("rx","18")});let a=(d,f)=>{let p=n("text",d);return p.textContent=f,p},o=(d,f)=>{let p=100*d/f;return`${d} ${window.Motor.t("de")} ${f} (${window.Motor.fmt(p,Number.isInteger(+p.toFixed(6))?0:1)}${window.Motor.idioma==="en"?"%":" %"})`},l={total:a("bo3-total",String(t.total)),fichas:a("bo3-fichas",e.fichas),duda:a("bo3-duda","?"),muestra:a("bo3-cifra bo3-estad",""),nomM:a("bo3-nombre bo3-estad",e.nomM),bolsa:a("bo3-cifra bo3-param",""),nomB:a("bo3-nombre bo3-param",e.nomB)},c=(d,f,p,x)=>{let m=Tt(x).toFixed(3);d.style.opacity!==m&&(d.style.opacity=m),x>.002&&(d.setAttribute("x",f.toFixed(1)),d.setAttribute("y",p.toFixed(1)))},h=(d,f,p)=>{let x=1/0,m=-1/0,g=1/0,v=-1/0;return d.forEach(M=>{let[b,E]=f(M);x=Math.min(x,b),m=Math.max(m,b),g=Math.min(g,E),v=Math.max(v,E)}),[x-p,g-p,m-x+2*p,v-g+2*p]},u=(d,f,p)=>{["x","y","width","height"].forEach((x,m)=>d.setAttribute(x,f[m].toFixed(1))),d.style.opacity=p>.002?1:0,d.style.strokeDasharray=p>.999?"none":`${p.toFixed(4)} 1.1`};return(d,f)=>{let p=t.bolsa,x=d.ab<.4?0:1,m=Tt(d.ro)*p.ver,g=He(d.ab,.86,1),v=h(t.marcos.muestra,f,14);u(r,v,Tt(d.rm)*(1-He(d.ab,0,.06)));let M=h(t.marcos.bolsa,f,10),b=h(t.marcos.todas,f,9),E=d.ab<.4;u(i,E?M:b,Tt(d.rb)*(E?1-He(d.ab,0,.1):He(d.ab,.62,.9)));let w=hs(0,.33,{...p,o:0,bo:0}),[_,y]=f([ki+w[0],w[1],Gi+w[2]]),A=1-He(d.ab,0,.1),R=Tt(d.rb);c(l.total,_,y-34,m*A*(1-R*2)),c(l.fichas,_,y+22,m*A*(1-R*2)),c(l.duda,_,y-8,m*A*(R*2-1));let C=e.nomM?1:0,I=e.nomB?1:0,D=62+40*I+22+50+40*C,S=b[0]+b[2],T=f([ki+2.6,0,Gi])[0],L=(S+T)/2,F=b[1]-40-D,U=Ee(v[0]+v[2]/2,L,x),k=Ee(v[1]-40-40*C,F+62+40*I+22+25,x),Y=Math.round(t.n*Tt(d.nn/t.n)),H=t.fichas.slice(0,Y).filter(nt=>nt.osc).length,q=Y&&d.ci>0?o(H,Y):"",j=o(t.oscuras,t.total);l.muestra.textContent!==q&&(l.muestra.textContent=q);let G=g>0?j:"";l.bolsa.textContent!==G&&(l.bolsa.textContent=G);let it=m*d.ci*(E?1-He(d.ab,0,.08):He(d.ab,.8,.94));c(l.muestra,U,k,it),c(l.nomM,U,k+42,it),c(l.bolsa,L,F+31,m*g),c(l.nomB,L,F+31+46,m*g)}}function Uw(){let t=new Float32Array(16384),e=16,n=Yn(5),i=Array.from({length:2*e},()=>.86+.14*n()),r=new Uint8Array(16384*4),a=new Uint8Array(16384*4);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=c*e/128,u=l*e/128,d=Math.floor(h),f=Math.floor(u),p=h-d,x=u-f,m=(d+f)%2===0,g=Math.sin(Math.PI*p)**.7*(m?1:.55-.4*Math.sin(Math.PI*x)),v=Math.sin(Math.PI*x)**.7*(m?.55-.4*Math.sin(Math.PI*p):1);t[l*128+c]=Math.max(g,v);let M=255*Tt((g>v?i[d]:i[e+f])*(.66+.34*t[l*128+c])),b=4*(l*128+c);r[b]=r[b+1]=r[b+2]=M,r[b+3]=255}for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=(x,m)=>t[(m+128)%128*128+(x+128)%128],u=1.5*(h(c-1,l)-h(c+1,l)),d=1.5*(h(c,l-1)-h(c,l+1)),f=Math.hypot(u,d,1),p=4*(l*128+c);a[p]=127.5+127.5*u/f,a[p+1]=127.5+127.5*d/f,a[p+2]=127.5+127.5/f,a[p+3]=255}let o=(l,c)=>{let h=new un(l,128,128);return h.wrapS=h.wrapT=bs,h.repeat.set(10,7),h.magFilter=Te,h.minFilter=Xn,h.generateMipmaps=!0,h.anisotropy=8,c&&(h.colorSpace=Fe),h.needsUpdate=!0,h};return{map:o(r,!0),normalMap:o(a)}}function Ed(s,t){let n=new se,i=new Float32Array(s*9*3),r=[];for(let u=0;u<s-(t?0:1);u++)for(let d=0;d<9;d++){let f=u*9+d,p=u*9+(d+1)%9,x=(u+1)%s*9+d,m=(u+1)%s*9+(d+1)%9;r.push(f,p,x,p,m,x)}n.setAttribute("position",new xe(i,3)),n.setIndex(r);let a=new z,o=new z,l=new z,c=new z,h=new z;return{g:n,poner(u,d,f,p){for(let x=0;x<s;x++){c.fromArray(u[t?(x+s-1)%s:Math.max(0,x-1)]),h.fromArray(u[t?(x+1)%s:Math.min(s-1,x+1)]),a.subVectors(h,c).normalize(),o.set(u[x][0]-f[0],.15,u[x][2]-f[1]).normalize(),o.addScaledVector(a,-o.dot(a)).normalize(),l.crossVectors(a,o);for(let m=0;m<9;m++){let g=m/9*2*Math.PI,v=d*(.84+.3*Math.abs(Math.sin(1.5*g+p*Math.PI*x/s))),M=3*(x*9+m);for(let b=0;b<3;b++)i[M+b]=u[x][b]+v*(Math.cos(g)*o.getComponent(b)+Math.sin(g)*l.getComponent(b))}}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}}}function Fw(s,t,e,n){let i=Je(s,{fov:Ix,margen:0,desenfoque:!1,giro:.16}),r=new ie;i.grupo.add(r),i.sol.shadow.radius=9;let a=X=>new Ce(Object.assign({metalness:0,roughness:.6},X)),o=144,l=80,c=o+1,h=new se,u=new Float32Array(c*(l+1)*3),d=new Float32Array(u.length),f=new Float32Array(u.length),p=new Float32Array(c*(l+1)*2),x=[];for(let X=0;X<=l;X++)for(let ot=0;ot<=o;ot++)if(p.set([ot/o,X/l],2*(X*c+ot)),X<l&&ot<o){let Mt=X*c+ot;x.push(Mt,Mt+1,Mt+c,Mt+1,Mt+c+1,Mt+c)}h.setAttribute("position",new xe(u,3)),h.setAttribute("normal",new xe(d,3)),h.setAttribute("color",new xe(f,3)),h.setAttribute("uv",new xe(p,2)),h.setIndex(x);let m=new si(Object.assign({roughness:.95,metalness:0,side:fn,vertexColors:!0,sheen:.4,sheenRoughness:.6},Uw()));m.normalScale.set(.55,.55);let g=new ie;g.position.set(ki,0,Gi),r.add(g);let v=(X,ot,Mt=g)=>{let It=new Yt(X,ot);return It.castShadow=It.receiveShadow=!0,It.frustumCulled=!1,Mt.add(It),It};v(h,m);let M=new Ln,b=new Yt(new Jn(1,40).rotateX(-Math.PI/2),M);g.add(b);let E=a({roughness:.8}),w=110,_=34,y=[Ed(w,!0),Ed(w,!0)],A=[Ed(_),Ed(_)];[...y,...A].forEach(X=>v(X.g,E));let R=new en(1,20,14),C=[0,1,2].map(()=>v(R,E)),I="",D=X=>{let ot=[X.bo,X.o,X.ag,X.onda,X.alza].join();if(ot===I)return;I=ot;for(let Gt=0;Gt<=l;Gt++){let W=Gt/l,P=xo(W,X.bo,X.o)[2];for(let ht=0;ht<c;ht++){let At=ht%o/o*2*Math.PI,lt=3*(Gt*c+ht),yt=hs(At,W,X),wt=Tt(.93+1.5*P*Lx(At)-.1*Math.max(0,1-W*9),.4,1.12);u[lt]=yt[0],u[lt+1]=yt[1],u[lt+2]=yt[2],f[lt]=f[lt+1]=f[lt+2]=wt}}for(let Gt=0;Gt<=l;Gt++)for(let W=0;W<c;W++){let P=3*(Gt*c+(W+1)%o),ht=3*(Gt*c+(W-1+o)%o),At=3*(Math.min(l,Gt+1)*c+W),lt=3*(Math.max(0,Gt-1)*c+W),yt=3*(Gt*c+W),wt=u[P]-u[ht],$=u[P+1]-u[ht+1],N=u[P+2]-u[ht+2],Z=u[At]-u[lt],O=u[At+1]-u[lt+1],V=u[At+2]-u[lt+2],K=$*V-N*O,ut=N*Z-wt*V,st=wt*O-$*Z,dt=Math.hypot(K,ut,st)||1;Gt===0&&(K=0,ut=-dt,st=0),d[yt]=K/dt,d[yt+1]=ut/dt,d[yt+2]=st/dt}["position","normal","color"].forEach(Gt=>{h.attributes[Gt].needsUpdate=!0});let Mt=hs(0,zi,X),It=Mt[0],kt=xo(zi,X.bo,X.o)[1]+X.alza,J=xo(zi,X.bo,X.o)[0];b.position.set(It,Ee(kt-.12,-.06,X.o),0),b.scale.setScalar(Ee(J*1.02,1.62,X.o));let ce=.062,jt=J*1.08+.085;y.forEach((Gt,W)=>Gt.poner(Array.from({length:w},(P,ht)=>{let At=ht/w*2*Math.PI,lt=hs(At,zi,X);return[Ee(It+jt*Math.sin(At),lt[0]*1.09,X.o),Ee(kt,lt[1],X.o)+(W-1)*.115+.01+.012*Math.sin(3*At+W*2),Ee(jt*Math.cos(At),lt[2]*1.09,X.o)]}),ce,[It,0],44));let ee=.3,Pt=It+(jt+.05)*Math.sin(ee),he=(jt+.05)*Math.cos(ee),zt=Ee(kt,hs(ee,zi,X)[1],X.o);C[0].position.set(Pt,zt,he),C[0].scale.set(.16,.13,.13),A.forEach((Gt,W)=>{let P=Array.from({length:_},(ht,At)=>{let lt=At/(_-1),yt=hs(ee+(W?.5:-.34)*fe(lt*1.2)+.05*Math.sin(5*lt),zi-(W?.3:.22)*lt,X,.085),wt=fe(lt*4);return[Ee(Pt,yt[0],wt),Ee(zt,Math.max(.07,yt[1]),wt),Ee(he,yt[2],wt)]});Gt.poner(P,ce,[It,0],15),C[W+1].position.fromArray(P[_-1]),C[W+1].scale.setScalar(.105)})},S=Td/2,T=[[0,S-.025],[.27,S-.025],[.3,S-.02],[.315,S],[.4,S],[.435,S-.01],[.455,S-.032],[Wr,S-.06]],L=new _r([...T.map(([X,ot])=>new Et(X,-ot)),...T.slice().reverse().map(([X,ot])=>new Et(X,ot))],32),F=a({roughness:.42}),U=new En(L,F,e.total);U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,r.add(U);let k=a({roughness:.5}),Y=new En(new is(Wr+.018,.04,10,48).rotateX(Math.PI/2),k,Math.max(1,e.n));Y.frustumCulled=!1,Y.castShadow=!0,r.add(Y);let H=new Dn({opacity:.2}),q=new Yt(new tn(60,60).rotateX(-Math.PI/2),H);q.receiveShadow=!0,r.add(q);let j={osc:new Ct,cla:new Ct},G=[new Ct,new Ct],it=new Ct,nt=new te,Q=new Oe,rt=new Hn,St=new z,mt=new z;for(let X=0;X<e.total;X++)U.setColorAt(X,it.set(1,1,1));let at=(X,ot,Mt,It)=>(it.copy(Mt).convertLinearToSRGB(),X.copy(ot).convertLinearToSRGB().lerp(it,It).convertSRGBToLinear()),_t=s.querySelector("canvas"),Lt=s.querySelector("svg.rotulos"),ft=Dx(Lt,e,n),vt=new z,pt=new z,ct=X=>(vt.fromArray(X).applyMatrix4(r.matrixWorld).project(i.camara),[(vt.x+1)/2*(s.offsetWidth||1060),(1-vt.y)/2*(s.offsetHeight||700)]),tt=()=>e.vista(t,(s.offsetWidth||1060)/(s.offsetHeight||700));return i.rotulo("","",[0,0,0],()=>(ft(t,ct),0)),i.figura({caja:{x:0,y:1,ancho:11,alto:8},sombra:{objetivo:[0,0,1.5],left:-8.5,right:8.5,top:8,bottom:-8},pintar(X){let ot=i.color("tinta"),Mt=i.color("fondo");at(j.osc,X?Mt:ot,X?ot:Mt,X?.36:.03),at(j.cla,X?ot:Mt,X?Mt:ot,X?.12:.42),at(m.color,Mt,ot,X?.34:.2),at(m.color,m.color,i.color("principal"),X?.05:.09),m.sheenColor.copy(m.color),at(E.color,ot,Mt,X?.15:.32),at(G[0],X?Mt:ot,X?ot:Mt,X?.02:.2),at(G[1],m.color,X?Mt:ot,.42),k.color.copy(i.color("principal")),H.opacity=X?.45:.13;for(let It=0;It<e.total;It++)U.setColorAt(It,e.fichas[It].osc?j.osc:j.cla);U.instanceColor.needsUpdate=!0},camara:()=>{let X=tt();return{yaw:X.yaw,pitch:X.pitch,mira:pt.set(X.x,X.y,X.z),alto:2*X.d*Ad,ancho:0}},actualizar(){e.poner(t),D(e.bolsa);let X=tt();i.grupo.position.set(X.x,0,X.z),r.position.set(-X.x,0,-X.z),at(M.color,G[0],G[1],e.bolsa.o),e.fichas.forEach((Mt,It)=>{let kt=Mt.ver?1:1e-5;if(nt.compose(St.set(Mt.x,Mt.y,Mt.z),Q.setFromEuler(rt.set(Mt.rx,0,Mt.rz)),mt.set(kt,kt,kt)),U.setMatrixAt(It,nt),It<e.n){let J=Mt.ver&&Mt.aro&&Ee(1.25,1,Ae(Mt.aro))*(Mt.aro>.01?1:0)||1e-5;Y.setMatrixAt(It,nt.compose(St,Q,mt.set(J,J,J)))}}),U.instanceMatrix.needsUpdate=Y.instanceMatrix.needsUpdate=!0;let ot=e.bolsa.ver.toFixed(3);return _t.style.opacity!==ot&&(_t.style.opacity=ot),!1},firma:()=>Object.values(t).join()}),{reiniciar(){i.reiniciar()},entrada(X,ot){i.entrada(X,ot),i.activar()},paso:X=>i.paso(X),dibujar:()=>i.marcar(),ajustar:()=>i.ajustar(),detener:()=>i.pausar(),escena:i}}function Ow(s,t,e,n){let i=(E,w,_)=>{let y=document.createElementNS(Px,E);return w&&y.setAttribute("class",w),_?.appendChild(y),y},r=(E,w)=>{for(let _ in w){let y=typeof w[_]=="number"?w[_].toFixed(1):w[_];E.getAttribute(_)!==y&&E.setAttribute(_,y)}},a=i("svg","bo3-plano",s);a.setAttribute("aria-hidden","true");let o=i("ellipse","bo3-sombra",a),l=i("path","bo3-dentro",a),c=[2.1,2.5,2.85,3.2,3.6,4.05],h=c.map(()=>i("path","bo3-pliegue",a)),u=i("path","bo3-tela",a),d=[-.85,-.62,-.4,-.18,.06,.32,.55,.75,.95],f=d.map(()=>i("path","bo3-pliegue",a)),p=i("path","bo3-cordon",a),x=[0,1].map(()=>i("path","bo3-cordon",a)),m=i("circle","bo3-nudo",a),g=e.fichas.map(E=>{let w=i("g","bo3-f "+(E.osc?"bo3-osc":"bo3-cla"),a);return{g:w,aro:i("path","bo3-aro",w),canto:i("path","bo3-canto",w),cara:i("ellipse","bo3-cara",w),surco:i("ellipse","bo3-surco",w)}}),v=Dx(a,e,n),M=E=>"M"+E.map(w=>w[0].toFixed(1)+" "+w[1].toFixed(1)).join("L"),b=()=>{e.poner(t);let E=s.offsetWidth||1060,w=s.offsetHeight||700,_=e.vista(t,E/w),y=Math.sin(_.pitch),A=Math.cos(_.pitch),R=w/2/Ad,C=([Q,rt,St])=>_.d-(rt-_.y)*y-(St-_.z)*A,I=Q=>{let rt=R/C(Q);return[E/2+(Q[0]-_.x)*rt,w/2-((Q[1]-_.y)*A-(Q[2]-_.z)*y)*rt]},D=R/C([ki,1,Gi]);r(a,{viewBox:`0 0 ${E} ${w}`});let S={...e.bolsa,liso:.22},T=(Q,rt,St=0)=>{let mt=hs(Q,rt,S,St);return I([mt[0]+ki,mt[1],mt[2]+Gi])};a.style.opacity=S.ver.toFixed(3);let L=[],F=[],U=[],k=[],Y=[],H=.27;for(let Q=0;Q<=90;Q++)U.push(T(Q/90*2*Math.PI,1));for(let Q=0;Q<=45;Q++)k.push(T(-Math.PI/2+Q/45*Math.PI,1));for(let Q=0;Q<=33;Q++){let rt=Ee(H,.995,Q/33);L.push(T(-Math.PI/2,rt)),F.push(T(Math.PI/2,rt))}for(let Q=0;Q<=40;Q++)for(let rt=0;rt<=5;rt++)Y.push(T(-Math.PI/2+Q/40*Math.PI,Ee(.1,H,rt/5)));Y.sort((Q,rt)=>rt[0]-Q[0]||rt[1]-Q[1]);let q=[];for(let Q of Y){for(;q.length>1;){let rt=q[q.length-2],St=q[q.length-1];if((St[0]-rt[0])*(Q[1]-rt[1])-(St[1]-rt[1])*(Q[0]-rt[0])<=0)q.pop();else break}q.push(Q)}r(l,{d:M(U)+"Z"}),a.style.setProperty("--bo3-hueco",(22+16*Math.max(S.o,.7*S.bo)).toFixed(1)+"%"),r(u,{d:M([...L,...k,...F.reverse(),...q])+"Z"});let j=(Q,rt,St,mt)=>{let at=[];for(let _t=0;_t<=24;_t++)at.push(T(rt,Ee(St,mt,_t/24)));r(Q,{d:M(at)})};d.forEach((Q,rt)=>j(f[rt],Q,Ee(.42+.09*(rt%3),.45,S.o),.98)),c.forEach((Q,rt)=>j(h[rt],Q,Ee(.76,.3,S.o),.98));let G=[];for(let Q=0;Q<=30;Q++)G.push(T(-Math.PI/2+Q/30*Math.PI,zi,.05));r(p,{d:M(G)});let it=T(.3,zi,.08);r(m,{cx:it[0],cy:it[1],r:.13*D}),x.forEach((Q,rt)=>{let St=[it];for(let mt=2;mt<=16;mt++){let at=mt/16;St.push(T(.3+(rt?.5:-.34)*fe(at*1.2),zi-(rt?.3:.22)*at,.05))}r(Q,{d:M(St)})}),[p,...x].forEach(Q=>r(Q,{"stroke-width":.13*D}));let nt=I([ki+.12,0,Gi+.05]);r(o,{cx:nt[0],cy:nt[1],rx:1.98*D,ry:1.98*D*y}),e.fichas.forEach((Q,rt)=>{let St=g[rt],mt=Q.ver&&Q.y>0;if(r(St.g,{opacity:mt?1:0}),!mt)return;let[at,_t]=I([Q.x,Q.y,Q.z]),Lt=R/C([Q.x,Q.y,Q.z]),ft=Wr*Lt,vt=ft*y,pt=Td*A*Lt/2;r(St.canto,{d:`M${(at-ft).toFixed(1)} ${(_t-pt).toFixed(1)}V${(_t+pt).toFixed(1)}A${ft.toFixed(1)} ${vt.toFixed(1)} 0 0 0 ${(at+ft).toFixed(1)} ${(_t+pt).toFixed(1)}V${(_t-pt).toFixed(1)}Z`}),r(St.cara,{cx:at,cy:_t-pt,rx:ft,ry:vt}),r(St.surco,{cx:at,cy:_t-pt,rx:ft*.66,ry:vt*.66});let ct=ft+.062*Lt,tt=vt+.062*Lt;r(St.aro,{d:`M${(at-ct).toFixed(1)} ${(_t-pt).toFixed(1)}A${ct.toFixed(1)} ${tt.toFixed(1)} 0 0 1 ${(at+ct).toFixed(1)} ${(_t-pt).toFixed(1)}V${(_t+pt).toFixed(1)}A${ct.toFixed(1)} ${tt.toFixed(1)} 0 0 1 ${(at-ct).toFixed(1)} ${(_t+pt).toFixed(1)}Z`,opacity:Q.aro})}),v(t,I)};return b(),{reiniciar:b,entrada(){b()},paso:E=>(w,_=0)=>{let y=window.gsap.timeline();E(y),w.add(y,_)},dibujar:b,ajustar:b,detener(){}}}function Nx(){let s=window.Motor;!s||!s.componente||s.componente("figure.bolsa3d",t=>{let e=t.dataset,n=String(e.bolsa||"").trim(),i=/^DATOS\./.test(n)?n.split(".").slice(1).reduce((E,w)=>E?.[w],window.DATOS)||{}:{},r={total:+(e.total??i.total),oscuras:+(e.oscuras??i.oscuras),orden:e.orden?e.orden.trim().split(/[\s,]+/).map(Number):i.orden||[]},a=r.orden.reduce((E,w)=>E+w,0);if(!(r.total>0)||!(r.oscuras>=0)||!r.orden.length)return Fc('faltan total, oscuras u orden (data-bolsa="DATOS.bolsa")'),null;if(a>r.oscuras||r.orden.length-a>r.total-r.oscuras)return Fc("salen m\xE1s fichas de un color de las que hay en la bolsa"),null;let o=Cw(t,r.orden.length),l=r.orden.length,c={fichas:s.t(e.rotuloFichas||"fichas"),nomM:e.nombreMuestra?s.t(e.nombreMuestra):"",nomB:e.nombreBolsa?s.t(e.nombreBolsa):""},h=E=>{let w={ap:1,ag:E.agitar,bo:0,nn:E.sacar||l,or:+E.ordenar,rm:+/muestra/.test(E.recuadro),rb:+/bolsa/.test(E.recuadro),ci:+E.cifra,ab:+E.abrir,ro:+E.rotulos,vi:+(E.sacar>0||E.abrir)};for(let _=0;_<l;_++)w["f"+_]=+(_<E.sacar);return w},u=()=>Object.assign(h(o.inicial),{ap:0}),d=u(),f=Nw(r);f.poner(d);let p=null;if(!s.leyendo&&!new URLSearchParams(location.search).has("plano")&&Ke())try{p=Fw(t,d,f,c)}catch(E){Fc("sin 3D, va la versi\xF3n SVG. "+E),t.querySelectorAll("canvas, svg").forEach(w=>w.remove()),t.classList.remove("tres")}p||(t.classList.add("plano"),p=Ow(t,d,f,c)),t.hasAttribute("aria-label")&&t.setAttribute("role","img");let x=()=>p.dibujar(),m=0,g=0;new ResizeObserver(()=>{let E=t.offsetWidth,w=t.offsetHeight;if(!E||!w||E===m&&w===g)return;let _=!m;m=E,g=w,(!_||!p.escena)&&p.ajustar()}).observe(t);let v=t.closest(".escenario")?[]:String(e.pasosEn||"").trim().split(/\s+/).filter(Boolean).map(Number).map(E=>E>0?E:null),M=o.inicial,b=o.lista.map(E=>{let w=M;return M=E,(_,y)=>p.paso(A=>{let R=h(w),C=h(E),I=(L,F,U=0,k="power2.inOut")=>{C[L]!==R[L]&&A.fromTo(d,{[L]:R[L]},{[L]:C[L],duration:F,ease:k,onUpdate:x,immediateRender:!1},U)};I("ro",.4),I("nn",.01),I("ag",C.ag>R.ag?1.2:.01,0,"none");let D=C.ag>R.ag?1.1:0;I("vi",.9,D);let S=0;for(let L=0;L<l;L++){let F="f"+L;C[F]>R[F]?I(F,.85,D+.45+.34*S++,"none"):I(F,.01)}let T=D;S&&(T=D+.45+.34*(S-1)+.85,A.fromTo(d,{bo:0},{bo:1,duration:.4,ease:"power2.out",onUpdate:x,immediateRender:!1},D+.1).fromTo(d,{bo:1},{bo:0,duration:.5,ease:"power2.inOut",onUpdate:x,immediateRender:!1},T-.55)),I("or",1.1,T),I("rm",C.rm?.8:.35,0),I("ci",.5,C.ci?.4:0),I("rb",C.rb?.9:.35,0),I("ab",C.ab?3.4:.6,0,"none"),A.call(x)})(_,y)});return{reset(){Object.assign(d,u()),p.reiniciar(),p.dibujar()},entrada(E,w=0){p.entrada(E,w),E.fromTo(d,{ap:0},{ap:1,duration:.9,ease:"power2.out",onUpdate:x},w)},pasos:()=>b.map((E,w)=>({paso:v[w],entrar:E})),detener:()=>p.detener(),calculo:()=>({total:r.total,oscuras:r.oscuras,saca:l,salen:a,abierta:d.ab>=1,afuera:f.fichas.filter(E=>E.ver).length}),medidas:()=>p.escena?.info()||null}})}var Bw="http://www.w3.org/2000/svg",rn=3,Rd=[1,.8,.6,.4,.2,.08],zw=["#1F4E8C","#A9D0F2","#3F82C9","#E4F1FC","#F7D774","#17375F"],Ux=[[.18,.42],[.42,.3],[.05,.22],[.36,.55],[.6,.34],[.24,.12],[.5,.08],[.12,.6],[.7,.52],[.33,.35]],Fx=(s,t)=>{let e=parseFloat(String(s??"").replace(",","."));return Number.isFinite(e)?e:t},Cd=s=>s.length?[s.reduce((t,e)=>t+e.x,0)/s.length,s.reduce((t,e)=>t+e.y,0)/s.length]:[0,0];function kw(s,t){let e=Je(s,{fov:20,margen:.25,giro:0,desenfoque:!1,alClic:()=>t.lanzar()}),n=(q={})=>new Ce(Object.assign({roughness:.62,metalness:0},q)),i=e.grupo,r=(q,j,G=i)=>{let it=new Yt(q,j);return it.castShadow=it.receiveShadow=!0,G.add(it),it},a=n(),o=Rd.map(()=>n({roughness:.9})),l=r(new ke(rn*1.05,rn*1.05,.5,96),a);l.rotation.x=Math.PI/2,l.position.z=-.27,Rd.forEach((q,j)=>{let G=r(new Jn(rn*q,96),o[j]);G.position.z=.004*j,G.castShadow=!1});let c=.03,h=n({metalness:.7,roughness:.3}),u=n({metalness:.25,roughness:.4}),d=n({side:fn}),f=new ke(.035,.006,.34,12),p=new hn(.085,.42,6,18),x=new ke(.032,.032,.5,10),m=(()=>{let q=new Wn;return q.moveTo(0,0),q.lineTo(.27,.2),q.lineTo(.27,.52),q.lineTo(0,.42),q.closePath(),new yr(q)})(),g=Array.from({length:t.N},()=>{let q=new ie,j=new ie;j.rotation.x=Math.PI/2,q.add(j),r(f,h,j).position.y=.17,r(p,u,j).position.y=.6,r(x,u,j).position.y=1.08;for(let G=0;G<4;G++){let it=r(m,d,j);it.position.y=1.02,it.rotation.y=G*Math.PI/2}return i.add(q),q}),v=n({roughness:.9}),M=n({roughness:.9}),b=n({roughness:.9}),E=n({roughness:.45}),w=n({roughness:.6}),_=g.map(()=>{let q=r(new Jn(.105,28),M),j=r(new Jn(.155,28),v,q);return j.position.z=-.002,q.castShadow=j.castShadow=!1,q}),y=g.map(()=>{let q=r(new de(1,.055,.012),b);return q.castShadow=!1,q}),A=new ie;i.add(A);let R=r(new ke(.29,.29,.07,48),w,A);R.rotation.x=Math.PI/2,R.position.z=.035;let C=r(new ke(.2,.2,.1,48),E,A);C.rotation.x=Math.PI/2,C.position.z=.09;let I=new Ln({transparent:!0,depthTest:!1}),D=new ie;i.add(D),[new Rs(.3,.35,48),new Jn(.05,24)].forEach(q=>{let j=new Yt(q,I);j.renderOrder=5,D.add(j)});let S=new Ln({transparent:!0,depthTest:!1,color:"#FFFFFF"});[new Rs(.26,.4,48),new Jn(.085,24)].forEach(q=>{let j=new Yt(q,S);j.renderOrder=4,D.add(j)});let T=new z;e.rotulo(t.rotulo,"di3-centro",T,()=>Tt(t.est.centro*3-2));let L=new Pi,F=new zn(new z(0,0,1),0),U=new Et,k=new z,Y=new z,H=new z;return e.figura({caja:{x:0,y:0,ancho:rn*2.35,alto:rn*2.35},camara:()=>({yaw:.34,pitch:.13,mira:k.set(.12,.05,0).clone(),ancho:rn*2.35,alto:rn*2.35}),pintar(q){let j=e.color("fondo"),G=e.color("tinta"),it=e.color("principal");a.color.copy(G).lerp(j,q?.45:.12),o.forEach((nt,Q)=>{nt.color.set(t.colores[Q]),q&&nt.color.multiplyScalar(.8)}),h.color.set("#8C8C96"),u.color.set("#2A2A33"),d.color.set("#FFFFFF"),v.color.set("#FFFFFF"),M.color.set("#1C1A22"),b.color.copy(it),E.color.copy(it),w.color.set("#FFFFFF"),I.color.copy(it)},actualizar(){let{est:q,tiros:j}=t,[G,it]=Cd(j),nt=fe(Tt(q.centro*3)),Q=fe(Tt(q.centro*3-1)),rt=Tt(q.centro*3-2);for(let mt=0;mt<t.N;mt++){let at=j[mt],_t=g[mt],Lt=!!at&&nt<1;_t.visible=Lt;let ft=!!at&&at.p>=1;if(_[mt].visible=ft&&nt>0,y[mt].visible=ft&&Q>0,!at)continue;let vt=at.x*rn,pt=at.y*rn;if(Lt){let ct=(X,ot)=>ot.set(vt*X+(1-X)*1.6,pt*X+(1-X)*-2.4+Math.sin(Math.PI*X)*.9,(1-X)*13+c),tt=Tt(at.p);if(ct(tt,Y),tt<1)ct(Math.min(1,tt+.03),H),_t.position.copy(Y),_t.up.set(0,1,0),k.copy(Y).sub(H).normalize(),_t.quaternion.setFromUnitVectors(H.set(0,0,1),k);else{let X=Math.sin(at.v*26)*.16*Math.max(0,1-at.v);_t.position.copy(Y),_t.rotation.set(-.13+at.a+X,at.b,at.c)}_t.position.z+=nt*5,_t.scale.setScalar(1.3*(1-nt*.98))}if(_[mt].visible&&(_[mt].position.set(vt,pt,c+.004),_[mt].scale.setScalar(Math.max(.001,nt))),y[mt].visible){let ct=G*rn-vt,tt=it*rn-pt,X=Math.hypot(ct,tt)*Q;y[mt].position.set(vt+ct*Q/2,pt+tt*Q/2,c+.008),y[mt].rotation.z=Math.atan2(tt,ct),y[mt].scale.set(Math.max(.001,X),1,1)}}A.visible=rt>0,A.position.set(G*rn,it*rn,c+.02),A.scale.setScalar(Math.max(.001,t.rebote(rt)));{let[mt,at]=t.lugar();T.set(mt*rn,at*rn,.2)}let St=t.mira();return D.visible=St.ve,St.ve&&(D.position.set(St.x*rn,St.y*rn,.06),I.opacity=S.opacity=St.o),St.ve},firma:()=>t.firma()}),e.sol.position.set(-5,8,17),{reiniciar:()=>e.reiniciar(),entrada(q,j){e.entrada(q,j),e.activar()},paso:q=>e.paso(q),dibujar:()=>e.marcar(),detener:()=>e.pausar(),donde(q,j){U.set(q*2-1,1-j*2),L.setFromCamera(U,e.camara);let G=L.ray.intersectPlane(F,k);return G?[G.x/rn,G.y/rn]:null}}}function Gw(s,t){let e=(p,x,m)=>{let g=document.createElementNS(Bw,p);for(let v in x)g.setAttribute(v,x[v]);return m?.appendChild(g),g},i=e("svg",{class:"di3-plano",viewBox:"-360 -350 720 700","aria-hidden":"true"},s);e("circle",{r:300*1.05,class:"di3-borde"},i),Rd.forEach((p,x)=>e("circle",{r:300*p,style:`fill: ${t.colores[x]}`},i));let r=Array.from({length:t.N},()=>e("line",{class:"di3-linea"},i)),a=Array.from({length:t.N},()=>e("circle",{class:"di3-marca",r:11},i)),o=e("g",{},i);e("circle",{r:27,class:"di3-aro"},o),e("circle",{r:19,class:"di3-punto"},o);let l=e("text",{class:"di3-centro"},i);l.textContent=t.rotulo;let c=e("circle",{r:32,class:"di3-mira"},i),h=p=>p.toFixed(1),u=0,d=()=>{let{est:p,tiros:x}=t,[m,g]=Cd(x),v=fe(Tt(p.centro*3-1)),M=Tt(p.centro*3-2);for(let E=0;E<t.N;E++){let w=x[E],_=w&&w.p>=.98;if(a[E].style.display=_?"":"none",r[E].style.display=_&&v>0?"":"none",!_)continue;let y=w.x*300,A=-w.y*300;a[E].setAttribute("cx",h(y)),a[E].setAttribute("cy",h(A)),r[E].setAttribute("x1",h(y)),r[E].setAttribute("y1",h(A)),r[E].setAttribute("x2",h(y+(m*300-y)*v)),r[E].setAttribute("y2",h(A+(-g*300-A)*v))}o.setAttribute("transform",`translate(${h(m*300)} ${h(-g*300)}) scale(${Math.max(.001,t.rebote(M)).toFixed(3)})`),o.style.display=M>0?"":"none";{let[E,w]=t.lugar();l.setAttribute("x",h(E*300)),l.setAttribute("y",h(-w*300))}l.style.opacity=M.toFixed(2);let b=t.mira();c.style.display=b.ve?"":"none",b.ve&&(c.setAttribute("cx",h(b.x*300)),c.setAttribute("cy",h(-b.y*300)),c.style.opacity=b.o)},f=()=>{d(),u=requestAnimationFrame(f)};return s.addEventListener("click",p=>{p.stopPropagation(),t.lanzar()}),d(),{reiniciar:d,entrada(){cancelAnimationFrame(u),!window.Motor.leyendo&&!window.Motor.instantaneo?f():d()},paso:p=>(x,m=0)=>{let g=window.gsap.timeline();p(g),x.add(g,m)},dibujar:d,detener(){cancelAnimationFrame(u)},donde(p,x){let m=Math.min(s.offsetWidth/720,s.offsetHeight/700);return[(p-.5)*s.offsetWidth/m/300,(.5-x)*s.offsetHeight/m/300]}}}function Ox(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search);s.componente("figure.diana3d",e=>{let n=e.dataset,i=window.gsap,r=Math.round(Tt(Fx(n.tiros,10),3,30)),a=Fx(n.pulso,.16),o=String(n.ejemplo||"").trim().split(/\s+/).filter(Boolean).map(H=>H.split(",").map(Number)).filter(H=>H.length===2&&H.every(Number.isFinite)),l=Array.from({length:r},(H,q)=>(o.length?o:Ux)[q%(o.length||Ux.length)]),c=Yn(2027),h=t.has("prueba")||t.has("estatico"),u={centro:0,juega:0},d={x:0,y:0,dentro:!1,sigue:[0,0]},f=document.createElement("div");f.className="di3-escena";let p=(H,q)=>({x:H,y:q,p:1,v:1,a:(c()-.5)*.14,b:(c()-.5)*.24,c:c()*1.2}),x={N:r,est:u,tiros:[],colores:(H=>H.length===Rd.length?H:zw)(String(n.anillos||"").trim().split(/\s+/).filter(Boolean)),rotulo:s.t(n.rotulo||"el centro de los tiros"),rebote:H=>H<=0?0:H>=1?1:1+2.2*Math.pow(H-1,3)+1.2*Math.pow(H-1,2),firma:()=>`${u.centro},${u.juega},${x.tiros.map(H=>H.p+":"+H.v+":"+H.x+":"+H.y).join(" ")},${d.x},${d.y}`,mira(){let H=u.juega>0&&x.tiros.length<r&&!s.leyendo&&!h;if(!H)return{ve:H};let q=performance.now()/1e3,j=d.dentro?[d.x,d.y]:[Math.sin(q*.7)*.4,Math.sin(q*.93+1)*.4];return d.sigue[0]+=(j[0]-d.sigue[0])*.22,d.sigue[1]+=(j[1]-d.sigue[1])*.22,{ve:H,o:u.juega,x:d.sigue[0]+a*(Math.sin(q*5.3)*.62+Math.sin(q*8.9+1.7)*.38),y:d.sigue[1]+a*(Math.sin(q*6.1+.6)*.62+Math.sin(q*9.7)*.38)}},lugar(){let H=x.tiros,[q,j]=Cd(H),G=Tt(q,-.42,.42),it=H.map(St=>St.y),nt=Math.max(j,...it)+.2,Q=Math.min(j,...it)-.2,rt=St=>H.reduce((mt,at)=>{let _t=q,Lt=at.y-j,ft=Math.abs(Lt)>.001?(St-j)/Lt:-1,vt=_t+(at.x-q)*ft;return mt+(Math.abs(at.y-St)<.11&&Math.abs(at.x-G)<.6?2:0)+(ft>0&&ft<1&&Math.abs(vt-G)<.6?1:0)},0)+(Math.abs(St)<.36&&Math.abs(G)<.6&&Math.hypot(q,j)>.14?6:0)+Math.abs(St-j)*.6+(Math.abs(St)>.93?4:0);return[G,[j+.24,j-.24,nt,Q].reduce((St,mt)=>rt(mt)<rt(St)?mt:St)]},lanzar(){if(u.juega<.5||x.tiros.length>=r)return;let H=x.mira();if(!H.ve)return;let q=()=>(Math.random()+Math.random()+Math.random()-1.5)*a*.7,j=H.x+q(),G=H.y+q(),it=Math.hypot(j,G);it>.94&&(j*=.94/it,G*=.94/it),E(p(j,G))}},m=null,g=new Set,v=()=>{m.dibujar(),I(),b()},M="",b=()=>{let H=x.tiros,[q,j]=Cd(H),G=H.length?H.reduce((nt,Q)=>nt+Math.hypot(Q.x-q,Q.y-j),0)/H.length:0,it=[H.length,q,j,G].join();it!==M&&(M=it,e.dispatchEvent(new CustomEvent("motor:diana",{bubbles:!0,detail:{n:H.length,x:q,y:j,lejos:G}})))};function E(H,q=0){Object.assign(H,{p:0,v:0}),x.tiros.push(H);let j=i.timeline({delay:q,onUpdate:v,onComplete:()=>g.delete(j)});j.to(H,{p:1,duration:.42,ease:"power1.in"}).to(H,{v:1,duration:.6,ease:"none"}),g.add(j),v()}let w=()=>{[...g].forEach(H=>H.progress(1)),g.clear()},_=document.createElement("div");_.className="di3-barra",_.setAttribute("data-interactivo","");let y=document.createElement("span"),A=document.createElement("button"),R=document.createElement("button");y.className="di3-van",A.type=R.type="button",A.textContent=s.t("Lanzar los que faltan"),R.textContent=s.t("Empezar de nuevo"),_.append(y,A,R);let C="";function I(){let H=x.tiros.length,q=`${H}/${u.centro>.02}`;q!==C&&(C=q,y.textContent=H?`${H} / ${r}`:s.t("Apunten y toquen la diana"),A.disabled=H>=r,R.hidden=!H,_.classList.toggle("di3-fuera",u.centro>.02))}if(A.addEventListener("click",H=>{H.stopPropagation(),A.blur(),!(u.juega<.5)&&l.slice(x.tiros.length).forEach(([q,j],G)=>E(p(q,j),G*.13))}),R.addEventListener("click",H=>{H.stopPropagation(),R.blur(),!(u.juega<.5)&&(w(),x.tiros.length=0,v())}),e.append(f,_),!s.leyendo&&!t.has("plano")&&Ke())try{m=kw(f,x)}catch(H){console.warn("diana3d: sin 3D, va la versi\xF3n en plano.",H),f.replaceChildren(),f.classList.remove("tres")}m||(e.classList.add("plano"),m=Gw(f,x)),f.setAttribute("data-interactivo","");let D=H=>{let q=f.getBoundingClientRect(),j=m.donde((H.clientX-q.left)/q.width,(H.clientY-q.top)/q.height);if(!j)return;let G=Math.hypot(...j);d.dentro=G<1.15,[d.x,d.y]=G>.95?j.map(it=>it*.95/G):j},S=null,T=()=>n.arrastrar==="si"&&u.centro>.99&&!s.leyendo,L=()=>x.tiros.map(H=>[Math.hypot(H.x-d.x,H.y-d.y),H]).sort((H,q)=>H[0]-q[0]).find(H=>H[0]<.16)?.[1]||null;f.addEventListener("pointerdown",H=>{D(H),T()&&(S=L(),S&&(H.stopPropagation(),f.setPointerCapture(H.pointerId),f.style.cursor="grabbing"))},!0),f.addEventListener("pointermove",H=>{D(H),S?(H.stopPropagation(),S.x=d.x,S.y=d.y,v()):f.style.cursor=T()?L()?"grab":"default":""},!0),["pointerup","pointercancel"].forEach(H=>f.addEventListener(H,()=>{S=null})),f.addEventListener("pointermove",D),f.addEventListener("pointerdown",D),f.addEventListener("pointerleave",()=>{d.dentro=!1}),e.hasAttribute("aria-label")&&e.setAttribute("role","img");let F=String(n.estados||"").split("|").map(H=>/centro\s*=\s*si/.test(H)?1:0).slice(0,n.estados?void 0:0),U=String(n.pasosEn||"").trim().split(/\s+/).map(Number),k=()=>(w(),x.tiros.length<3?(x.tiros.length=0,l.forEach(([H,q])=>x.tiros.push(p(H,q))),!0):!1);document.addEventListener("motor:cambio",H=>{H.detail.el!==e.closest(".diapositiva")&&x.tiros.length&&!s.leyendo&&(w(),x.tiros.length=0)});let Y={reset(){w(),u.centro=u.juega=0,m.reiniciar(),v()},entrada(H,q=0){s.anim?.aparece&&s.anim.aparece(_,H,q+.8),H.fromTo(f,{opacity:0},{opacity:1,duration:.6},q),m.entrada(H,q),H.fromTo(u,{juega:0},{juega:1,duration:.4,onUpdate:v},q+1)},pasos:F.length?()=>F.map((H,q)=>({paso:Number.isInteger(U[q])&&U[q]>0?U[q]:null,entrar:m.paso(j=>{if(H){let G=k();G&&!s.instantaneo&&!s.leyendo&&!h&&x.tiros.forEach((nt,Q)=>j.fromTo(nt,{p:0,v:0},{p:1,v:1,duration:.45,ease:"power1.in",onUpdate:v},Q*.12));let it=G&&!s.instantaneo&&!s.leyendo&&!h?1.9:0;j.to(u,{juega:0,duration:.25},0).to(u,{centro:1,duration:2.6,ease:"none",onUpdate:v},it)}else j.to(u,{centro:0,juega:1,duration:.6,onUpdate:v},0)})})):void 0,detener(){m.detener()}};return I(),Y})}var Hw="http://www.w3.org/2000/svg",_i=10,yi=.62,Xr=1.3,Fn=.8,vo=-1.75,qr=(s,t)=>{let e=parseFloat(String(s??"").replace(",","."));return Number.isFinite(e)?e:t};function Vw(s,t){let e=Je(s,{fov:18,margen:.15,giro:0,desenfoque:!1}),n=(A={})=>new Ce(Object.assign({roughness:.6,metalness:0},A)),i=e.grupo,r=(A,R,C=i)=>{let I=new Yt(A,R);return I.castShadow=I.receiveShadow=!0,C.add(I),I},a=n({roughness:.75}),o=n({roughness:.45}),l=n({roughness:.5}),c=n(),h=n({roughness:.8}),u=new ie;i.add(u);let d=r(new de(_i+1.2,yi,Xr),a,u);d.position.y=yi/2;let f=t.datos.map(A=>r(new de(Fn,Fn,Fn),o,u)),p=new Wn;p.moveTo(0,0),p.lineTo(1.02,vo),p.lineTo(-1.02,vo),p.closePath();let x=r(new ns(p,{depth:Xr,bevelEnabled:!1}),l);x.position.z=-Xr/2;let m=t.datos.map(()=>{let A=r(new de(1,.09,.05),h);return A.castShadow=!1,A}),g=()=>new z,v=t.marcas.map(g),M=t.datos.map(g),b=t.datos.map(g),E=g(),w=g();t.marcas.forEach((A,R)=>e.rotulo(t.fmt(A,0),"bl3-marca",v[R])),t.datos.forEach((A,R)=>{A.num=e.rotulo("","bl3-valor",M[R]),A.rot=e.rotulo("","bl3-dist",b[R],()=>t.barra(A).largo>.02&&!A.nivel?t.dist():0)});let _=e.rotulo("","bl3-cifra",E),y=(A,R,C,I)=>{let D=Math.cos(t.ang),S=Math.sin(t.ang),T=A-t.px;return I.set(t.px+T*D-R*S,T*S+R*D,C)};return e.figura({caja:{x:0,y:.2,ancho:_i+2.2,alto:5.4},camara:()=>({yaw:0,pitch:.1,mira:w.set(0,.5,0).clone(),ancho:_i+2.2,alto:5.4}),pintar(A){let R=e.color("fondo"),C=e.color("tinta"),I=e.color("principal");a.color.copy(C).lerp(R,A?.72:.84),o.color.copy(C).lerp(R,A?.5:.06),l.color.copy(I),h.color.copy(C)},actualizar(A){let R=t.avanzar(A);return u.position.set(t.px,0,0),u.rotation.z=t.ang,d.position.x=-t.px,f.forEach((C,I)=>{let D=t.datos[I];C.position.set(D.x-t.px,yi+Fn*(D.alto+.5)+.02,0)}),x.position.x=t.px,t.marcas.forEach((C,I)=>y(t.X(C),yi/2,Xr/2,v[I])),t.datos.forEach((C,I)=>{y(C.x,yi+Fn*(C.alto+.5),Fn/2,M[I]),C.num.e.textContent=t.fmt(C.v,1);let D=t.barra(C),S=m[I],T=fe(t.dist());S.visible=T>.01&&D.largo>.02&&!C.nivel,S.position.set(t.px+D.lado*D.largo*T/2,D.y,Xr/2+.1),S.scale.x=Math.max(.001,D.largo*T),b[I].set(t.px+D.lado*(D.largo+(C.veces>1?.62:.38)),D.y,Xr/2+.1),C.rot.e.textContent=t.cuanto(C)}),E.set(t.px,vo*.72,Xr/2+.2),_.e.textContent=t.fmt(t.valor(),t.dec),R},firma:()=>t.firma()}),e.sol.position.set(-5,13,12),{reiniciar:()=>e.reiniciar(),entrada(A,R){e.entrada(A,R),e.activar()},paso:A=>e.paso(A),dibujar:()=>e.marcar(),detener:()=>e.pausar(),donde(A,R){let C=Math.tan(e.camara.fov*Math.PI/360)*e.camara.position.length();return[(A*2-1)*C*e.camara.aspect,(1-R*2)*C+.5]}}}function Ww(s,t){let e=(x,m,g)=>{let v=document.createElementNS(Hw,x);for(let M in m)v.setAttribute(M,m[M]);return g?.appendChild(v),v},i=x=>x.toFixed(1),r=e("svg",{class:"bl3-plano",viewBox:"-490 -262 980 410","aria-hidden":"true"},s),a=e("g",{},r);e("path",{class:"bl3-apoyo",d:`M0 0L${1.02*80} ${-vo*80}H${-1.02*80}Z`},a);let o=e("text",{class:"bl3-cifra",x:0,y:-vo*80*.72},a),l=e("g",{},r);e("rect",{class:"bl3-tabla",x:-(_i/2+.6)*80,y:-yi*80,width:(_i+1.2)*80,height:yi*80,rx:5},l),t.marcas.forEach(x=>{e("text",{class:"bl3-marca",x:t.X(x)*80,y:-yi/2*80},l).textContent=t.fmt(x,0)});let c=t.datos.map(()=>[e("rect",{class:"bl3-cubo",width:Fn*80,height:Fn*80-2,rx:6},l),e("text",{class:"bl3-valor"},l)]),h=t.datos.map(()=>[e("line",{class:"bl3-linea"},r),e("text",{class:"bl3-dist"},r)]),u=0,d=0,f=(x=0)=>{let m=t.avanzar(x);return a.setAttribute("transform",`translate(${i(t.px*80)} 0)`),l.setAttribute("transform",`rotate(${(-t.ang*180/Math.PI).toFixed(3)} ${i(t.px*80)} 0)`),o.textContent=t.fmt(t.valor(),t.dec),t.datos.forEach((g,v)=>{let M=-(yi+Fn*(g.alto+1))*80,[b,E]=c[v];b.setAttribute("x",i((g.x-Fn/2)*80)),b.setAttribute("y",i(M)),E.setAttribute("x",i(g.x*80)),E.setAttribute("y",i(M+Fn/2*80)),E.textContent=t.fmt(g.v,1)}),t.datos.forEach((g,v)=>{let M=t.barra(g),b=fe(t.dist()),[E,w]=h[v],_=-M.y*80;E.style.opacity=w.style.opacity=M.largo>.02&&!g.nivel?b:0,E.setAttribute("x1",i(t.px*80)),E.setAttribute("x2",i((t.px+M.lado*M.largo*b)*80)),E.setAttribute("y1",i(_)),E.setAttribute("y2",i(_)),w.setAttribute("x",i((t.px+M.lado*(M.largo+(g.veces>1?.62:.38)))*80)),w.setAttribute("y",i(_)),w.textContent=t.cuanto(g)}),m},p=x=>{f(d?Math.min(.05,(x-d)/1e3):0),d=x,u=requestAnimationFrame(p)};return f(),{reiniciar:()=>f(),entrada(){cancelAnimationFrame(u),d=0,!window.Motor.leyendo&&!window.Motor.instantaneo?p(0):f()},paso:x=>(m,g=0)=>{let v=window.gsap.timeline();x(v),m.add(v,g)},dibujar:()=>f(),detener(){cancelAnimationFrame(u)},donde(x,m){let g=Math.min(s.offsetWidth/980,s.offsetHeight/410);return[(x-.5)*s.offsetWidth/g/80,(.5-m)*s.offsetHeight/g/80+.71]}}}function Bx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search);s.componente("figure.balancin3d",e=>{let n=e.dataset,i=t.has("prueba")||t.has("estatico"),r=String(n.valores||"").trim().split(/\s+/).map(U=>qr(U,NaN)).filter(Number.isFinite).sort((U,k)=>U-k),[a,o]=String(n.escala||"0 10").trim().split(/\s+/).map(U=>qr(U,0)),l=qr(n.marcas,1),c=U=>((U-a)/(o-a)-.5)*_i,h=U=>(U/_i+.5)*(o-a)+a,u,d,f,p=c(qr(n.apoyo,a+(o-a)/4)),x=r.map(U=>({v:U,x:c(U),alto:0,nivel:0,fila:0})),m=U=>{u=x.reduce((k,Y)=>k+Y.v,0)/x.length,d=c(u),x.forEach((k,Y)=>{k.nivel=x.slice(0,Y).filter(H=>H.v===k.v).length,k.veces=x.filter(H=>H.v===k.v).length,U&&(k.x=c(k.v),k.alto=k.nivel)}),f=yi+Fn*(Math.max(...x.map(k=>k.nivel))+1),x.forEach(k=>{let Y=Math.abs(k.v-u);k.fila=x.filter(H=>{let q=Math.abs(H.v-u);return q>1e-6&&H.v<u==k.v<u&&q<Y-1e-9&&!H.nivel}).length})};m(!0);let g={px:p,dist:0,ve:1},v={est:g,datos:x,X:c,dec:Math.round(qr(n.decimales,1)),fmt:(U,k)=>s.fmt(U,Math.abs(U-Math.round(U))<.005?0:k),marcas:Array.from({length:Math.round((o-a)/l)+1},(U,k)=>a+k*l),px:p,ang:0,vel:0,valor:()=>h(v.px),firma:()=>`${g.px},${g.dist},${g.ve},${v.ang},${x.map(U=>U.x+":"+U.alto).join()}`,quieta:()=>Math.abs(d-v.px)<.02,dist:()=>g.dist*g.ve,cuanto:U=>v.fmt(Math.abs(U.v-u),1)+(U.veces>1?` \xD7 ${U.veces}`:""),barra:U=>{let k=U.x-v.px;return{lado:k<0?-1:1,largo:Math.abs(k),y:f+.36+.46*U.fila}},meta(){let U=d>v.px?_i/2+.6-v.px:_i/2+.6+v.px,k=Math.asin(Tt(-vo/U,0,.6));return-Math.sign(d-v.px)*Math.min(k,Math.abs(d-v.px)*.17)},avanzar(U){v.px=g.px;let k=v.meta();if(s.leyendo||s.instantaneo||i||!U)return(s.leyendo||s.instantaneo||i)&&(v.ang=k,v.vel=0),!1;let Y=4,H=Math.min(.05,U)/Y;for(let q=0;q<Y;q++)v.vel+=((k-v.ang)*34-v.vel*4.6)*H,v.ang+=v.vel*H;return Math.abs(k-v.ang)<2e-4&&Math.abs(v.vel)<2e-4?(v.ang=k,v.vel=0,!1):!0}},M=document.createElement("div");M.className="bl3-escena",M.setAttribute("data-interactivo",""),e.append(M);let b=null;if(!s.leyendo&&!t.has("plano")&&Ke())try{b=Vw(M,v)}catch(U){console.warn("balancin3d: sin 3D, va la versi\xF3n en plano.",U),M.replaceChildren(),M.classList.remove("tres")}b||(e.classList.add("plano"),b=Ww(M,v)),e.hasAttribute("aria-label")&&e.setAttribute("role","img");let E=window.gsap,w=n.mover==="si",_=null,y=()=>e.dispatchEvent(new CustomEvent("motor:balancin",{bubbles:!0,detail:{valores:x.map(U=>U.v).sort((U,k)=>U-k),media:u,quieta:Math.abs(d-g.px)<.02}})),A=null,R=()=>{let U=Math.abs(d-g.px)<.02;U!==A&&(A=U,E.to(g,{ve:U?1:0,duration:U?.5:.15,overwrite:"auto",onUpdate:()=>b.dibujar()}),y())},C=(U=.35)=>{m(),x.forEach(k=>E.to(k,{x:c(k.v),alto:k.nivel,duration:U,ease:"power2.out",overwrite:!0,onUpdate:()=>b.dibujar()})),b.dibujar(),A=null,R()},I=U=>{x.forEach((k,Y)=>{k.v=U[Y]}),C(.7)},D=U=>{let k=M.getBoundingClientRect();return b.donde((U.clientX-k.left)/k.width,(U.clientY-k.top)/k.height)},S=([U,k])=>{let Y=Math.cos(v.ang),H=Math.sin(v.ang),q=U-v.px,j=v.px+q*Y+k*H,G=-q*H+k*Y;return x.find(it=>Math.abs(j-it.x)<Fn*.62&&Math.abs(G-yi-Fn*(it.alto+.5))<Fn*.62)||null},T=U=>{let k=Tt(D(U)[0],-_i/2,_i/2);if(_==="apoyo"){E.killTweensOf(g,"px"),g.px=Math.abs(k-d)<.13?d:k,b.dibujar(),R();return}let Y=Tt(Math.round(h(k)),a,o);Y!==_.v&&(_.v=Y,C(.18))};if(M.addEventListener("pointerdown",U=>{s.leyendo||(U.stopPropagation(),_=w&&S(D(U))||"apoyo",M.setPointerCapture(U.pointerId),M.classList.add("arrastrando"),T(U))},!0),M.addEventListener("pointermove",U=>{_?(U.stopPropagation(),T(U)):w&&!s.leyendo&&(M.style.cursor=S(D(U))?"grab":"")},!0),["pointerup","pointercancel"].forEach(U=>M.addEventListener(U,()=>{_=null,M.classList.remove("arrastrando")})),M.addEventListener("click",U=>U.stopPropagation()),w){let U=document.createElement("div");U.className="bl3-barra",U.setAttribute("data-interactivo",""),e.append(U);let k=(q,j)=>{let G=document.createElement("button");G.type="button",G.textContent=s.t(q),G.addEventListener("click",it=>{it.stopPropagation(),G.blur(),j()}),U.append(G)},Y=String(n.ordenes||"").split("|").map(q=>q.trim().split(/\s+/).map(j=>qr(j,NaN))).filter(q=>q.length===r.length&&q.every(Number.isFinite)),H=-1;Y.length&&k("Otros n\xFAmeros",()=>{H=(H+1)%Y.length,I(Y[H])}),k("Equilibrar",()=>{E.to(g,{px:d,duration:1.2,ease:"power2.inOut",overwrite:"auto",onUpdate:()=>{b.dibujar(),R()}})}),k("Empezar de nuevo",()=>{H=-1,I(r),E.to(g,{px:p,duration:.8,ease:"power2.inOut",overwrite:"auto",onUpdate:()=>{b.dibujar(),R()}})})}document.addEventListener("motor:cambio",U=>{w&&U.detail.el!==e.closest(".diapositiva")&&(E.killTweensOf(x),x.forEach((k,Y)=>{k.v=r[Y]}),m(!0),y())});let L=String(n.estados||"").split("|").map(U=>Object.fromEntries(U.split(";").map(k=>k.split("=").map(Y=>Y.trim())).filter(k=>k.length===2))).slice(0,n.estados?void 0:0),F=String(n.pasosEn||"").trim().split(/\s+/).map(Number);return{reset(){window.gsap.killTweensOf(g),window.gsap.killTweensOf(x),m(!0),g.px=v.px=p,g.dist=0,g.ve=1,A=null,v.ang=i||s.leyendo?v.meta():0,v.vel=0,b.reiniciar(),b.dibujar()},entrada(U,k=0){U.fromTo(M,{opacity:0},{opacity:1,duration:.6},k),b.entrada(U,k)},pasos:L.length?()=>L.map((U,k)=>({paso:Number.isInteger(F[k])&&F[k]>0?F[k]:null,entrar:b.paso(Y=>{let H=()=>{b.dibujar(),R()};U.apoyo&&Y.to(g,{px:()=>U.apoyo==="media"?d:c(qr(U.apoyo,u)),duration:1.6,ease:"power2.inOut",onUpdate:H},0),U.distancias&&Y.to(g,{dist:U.distancias==="si"?1:0,duration:1.1,ease:"none",onUpdate:H},0)})})):void 0,detener(){b.detener()}}})}var Xp=(function(){"use strict";var s="1.0",t=/^[a-z0-9_]+$/,e=/^[a-z0-9-]+$/,n={base:"#ECE6DE",base_2:"#CDC3B6",oscuro:"#4A4552",principal:"#AB4522",secundario:"#2F6178",piel:"#E4C2A6",acento:"#E2A13B"},i={};function r(h,u,d){if(typeof u=="function"&&(d=u,u={}),!e.test(h))throw new Error("Kit3D: el nombre del modelo va en min\xFAsculas con guiones: \xAB"+h+"\xBB");i[h]={meta:u||{},fabrica:d}}function a(){return Object.keys(i).sort()}function o(h){return i[h]?i[h].meta:null}function l(h){return h=Math.min(1,Math.max(0,h)),h*h*(3-2*h)}function c(h,u,d){var f=i[h];if(!f)throw new Error("Kit3D: no conozco el modelo \xAB"+h+"\xBB (\xBFse carg\xF3 su modelo.js?)");var p=Object.assign({},f.meta.op||{},d||{}),x=new u.Group;x.name=h.replace(/-/g,"_");var m={},g={},v={},M={},b={},E={},w={};function _(N,Z){if(!t.test(N))throw new Error("Kit3D ("+h+"): el nombre de "+Z+" va en min\xFAsculas_con_guion_bajo: \xAB"+N+"\xBB");if(m[N]||g[N]||v[N])throw new Error("Kit3D ("+h+"): \xAB"+N+"\xBB ya existe")}function y(N){if(N==null)return x;if(typeof N=="string"){var Z=m[N]||g[N]||v[N];if(!Z)throw new Error("Kit3D ("+h+"): no existe el padre \xAB"+N+"\xBB");return Z}return N}function A(N,Z){return N?new u.Vector3(N[0]||0,N[1]||0,N[2]||0):Z||new u.Vector3}function R(N,Z){if(Z=Z||{},!n[N])throw new Error("Kit3D ("+h+"): no conozco el rol \xAB"+N+"\xBB ("+Object.keys(n).join(", ")+")");if(!Z.propio&&w[N])return w[N];var O=new u.MeshStandardMaterial({color:n[N],roughness:Z.rugosidad!=null?Z.rugosidad:.78,metalness:0});O.name=N;try{O.userData||(O.userData={}),O.userData.rol=N}catch{}return Z.propio||(w[N]=O),O}function C(N,Z,O,V,K,ut,st){_(N,"la parte"),st=st||{};var dt=new u.Mesh(Z,R(O,st));return dt.name=N,dt.userData.parte=N,dt.userData.rol=O,dt.castShadow=st.sombra!==!1,dt.receiveShadow=!0,dt.position.copy(A(K)),ut&&dt.rotation.set(ut[0]||0,ut[1]||0,ut[2]||0),y(V).add(dt),m[N]=dt,dt}function I(N,Z,O,V){_(N,"el pivote"),V=V||{};var K=new u.Group;return K.name=N,K.userData.pivote={eje:V.eje||null,rango:V.rango||null},K.position.copy(A(O)),V.rot&&K.rotation.set(V.rot[0]||0,V.rot[1]||0,V.rot[2]||0),y(Z).add(K),g[N]=K,K}function D(N,Z,O,V){_(N,"el grupo");var K=new u.Group;return K.name=N,K.position.copy(A(O)),V&&K.rotation.set(V[0]||0,V[1]||0,V[2]||0),y(Z).add(K),v[N]=K,K}function S(N){return[N(1,"izq"),N(-1,"der")]}function T(N){return m[N]||g[N]||v[N]||null}function L(N,Z,O,V,K){if(V=Math.min(V||0,N/2-1e-4,Z/2-1e-4,O/2-1e-4),!(V>5e-4))return new u.BoxGeometry(N,Z,O);var ut=N/2,st=Z/2,dt=new u.Shape;dt.moveTo(-ut+V,-st),dt.lineTo(ut-V,-st),dt.absarc(ut-V,-st+V,V,-Math.PI/2,0,!1),dt.lineTo(ut,st-V),dt.absarc(ut-V,st-V,V,0,Math.PI/2,!1),dt.lineTo(-ut+V,st),dt.absarc(-ut+V,st-V,V,Math.PI/2,Math.PI,!1),dt.lineTo(-ut,-st+V),dt.absarc(-ut+V,-st+V,V,Math.PI,Math.PI*1.5,!1);var Dt=Math.max(1e-4,O-2*V),Vt=new u.ExtrudeGeometry(dt,{depth:Dt,bevelEnabled:!0,bevelThickness:V,bevelSize:V,bevelOffset:-V,bevelSegments:K||3,curveSegments:K||3});return Vt.translate(0,0,-Dt/2),Vt.computeVertexNormals(),Vt}function F(N,Z,O,V){return V?L(N,Z,O,V):new u.BoxGeometry(N,Z,O)}function U(N,Z,O,V){return new u.CylinderGeometry(N,Z,O,V||24)}function k(N,Z,O){return new u.ConeGeometry(N,Z,O||24)}function Y(N,Z){return new u.SphereGeometry(N,Z||24,Math.max(8,Math.round((Z||24)*.7)))}function H(N,Z,O,V){var K=Y(1,V);return K.scale(N,Z,O),K}function q(N,Z,O){return new u.CapsuleGeometry(N,Math.max(0,Z-2*N),6,O||16)}function j(N,Z,O,V){return new u.TorusGeometry(N,Z,10,O||32,V||Math.PI*2)}function G(N,Z){return new u.LatheGeometry(N.map(function(O){return new u.Vector2(O[0],O[1])}),Z||32)}function it(N,Z,O){var V=new u.Shape;N.forEach(function(dt,Dt){Dt?V.lineTo(dt[0],dt[1]):V.moveTo(dt[0],dt[1])});var K=O||0,ut=Math.max(1e-4,Z-2*K),st=new u.ExtrudeGeometry(V,{depth:ut,bevelEnabled:K>0,bevelThickness:K,bevelSize:K,bevelOffset:-K,bevelSegments:2,curveSegments:8});return st.translate(0,0,-ut/2),st.computeVertexNormals(),st}function nt(N,Z,O,V){var K=new u.CatmullRomCurve3(N.map(function(ut){return new u.Vector3(ut[0],ut[1],ut[2])}),!!V);return new u.TubeGeometry(K,O||24,Z,10,!!V)}function Q(N,Z,O){return O&&(O[0]&&N.rotateX(O[0]),O[1]&&N.rotateY(O[1]),O[2]&&N.rotateZ(O[2])),Z&&N.translate(Z[0]||0,Z[1]||0,Z[2]||0),N}function rt(N){var Z=0;N.forEach(function(st){st.attributes.normal||st.computeVertexNormals(),Z+=3*(st.index?st.index.array.length:st.attributes.position.array.length/3)});var O=new Float32Array(Z),V=new Float32Array(Z),K=0;N.forEach(function(st){for(var dt=st.attributes.position.array,Dt=st.attributes.normal.array,Vt=st.index?st.index.array:null,Rt=Vt?Vt.length:dt.length/3,Xt=0;Xt<Rt;Xt++){var Qt=3*(Vt?Vt[Xt]:Xt);O[K]=dt[Qt],O[K+1]=dt[Qt+1],O[K+2]=dt[Qt+2],V[K]=Dt[Qt],V[K+1]=Dt[Qt+1],V[K+2]=Dt[Qt+2],K+=3}});var ut=new u.BufferGeometry;return ut.setAttribute("position",new u.BufferAttribute(O,3)),ut.setAttribute("normal",new u.BufferAttribute(V,3)),ut}function St(N,Z){N.computeBoundingBox();var O=N.boundingBox,V=new u.Vector3;O.getCenter(V);var K={abajo:[-V.x,-O.min.y,-V.z],arriba:[-V.x,-O.max.y,-V.z],centro:[-V.x,-V.y,-V.z],atras:[-V.x,-V.y,-O.min.z],frente:[-V.x,-V.y,-O.max.z],izq:[-O.max.x,-V.y,-V.z],der:[-O.min.x,-V.y,-V.z]}[Z||"centro"];if(!K)throw new Error("Kit3D: origen \xAB"+Z+"\xBB no existe");return N.translate(K[0],K[1],K[2]),N}var mt=null,at=null;function _t(N,Z,O,V){if(N=typeof N=="string"?T(N):N,Z=typeof Z=="string"?T(Z):Z,!N||!Z)throw new Error("Kit3D ("+h+"): apoyar() con una pieza que no existe");x.updateMatrixWorld(!0),mt=mt||new u.Box3,at=at||new u.Box3,mt.setFromObject(N),at.setFromObject(Z);var K=new u.Vector3,ut=new u.Vector3,st=new u.Vector3;mt.getCenter(ut),at.getCenter(st);var dt=V||[0,0];if(O=O||"arriba",O==="arriba")K.set(st.x-ut.x+(dt[0]||0),at.max.y-mt.min.y,st.z-ut.z+(dt[1]||0));else if(O==="abajo")K.set(st.x-ut.x+(dt[0]||0),at.min.y-mt.max.y,st.z-ut.z+(dt[1]||0));else if(O==="frente")K.set(st.x-ut.x+(dt[0]||0),st.y-ut.y+(dt[1]||0),at.max.z-mt.min.z);else if(O==="atras")K.set(st.x-ut.x+(dt[0]||0),st.y-ut.y+(dt[1]||0),at.min.z-mt.max.z);else if(O==="izq")K.set(at.max.x-mt.min.x,st.y-ut.y+(dt[0]||0),st.z-ut.z+(dt[1]||0));else if(O==="der")K.set(at.min.x-mt.max.x,st.y-ut.y+(dt[0]||0),st.z-ut.z+(dt[1]||0));else throw new Error("Kit3D: cara \xAB"+O+"\xBB no existe");var Dt=new u.Vector3;return N.getWorldPosition(Dt),Dt.add(K),N.position.copy(N.parent.worldToLocal(Dt)),x.updateMatrixWorld(!0),N}function Lt(N){x.updateMatrixWorld(!0);var Z=new u.Box3().setFromObject(x),O=new u.Vector3;Z.getCenter(O),x.children.forEach(function(V){V.position.y-=Z.min.y,N&&(V.position.x-=O.x,V.position.z-=O.z)}),x.updateMatrixWorld(!0)}function ft(N){return new u.Color(Xp.paleta&&Xp.paleta[N]||n[N]||"#888888")}function vt(N,Z,O,V,K){O=O??0,V=V??Math.PI;for(var ut=0,st=K||16;ut<st;ut++){var dt=(O+V)/2;N(dt)<Z?O=dt:V=dt}return(O+V)/2}var pt=null;function ct(N,Z){var O=[];Object.keys(N).forEach(function(K){var ut=g[K];if(!ut)throw new Error("Kit3D ("+h+"): probar() con un pivote que no existe: "+K);O.push([ut,ut.quaternion.clone(),ut.position.clone()]);var st=N[K],dt=Array.isArray(st)?st:st.r,Dt=Array.isArray(st)?null:st.p;dt&&ut.quaternion.multiply(new u.Quaternion().setFromEuler(new u.Euler(dt[0]||0,dt[1]||0,dt[2]||0))),Dt&&ut.position.add(new u.Vector3(Dt[0]||0,Dt[1]||0,Dt[2]||0))}),x.updateMatrixWorld(!0);var V=Z();return O.forEach(function(K){K[0].quaternion.copy(K[1]),K[0].position.copy(K[2])}),x.updateMatrixWorld(!0),V}function tt(N){var Z=typeof N=="string"?T(N):N;return pt=pt||new u.Vector3,Z.getWorldPosition(new u.Vector3)}function X(N,Z){if(!t.test(N))throw new Error("Kit3D: pose \xAB"+N+"\xBB");M[N]=Z||{}}function ot(N,Z){if(!t.test(N))throw new Error("Kit3D: ciclo \xAB"+N+"\xBB");b[N]=Z}function Mt(N,Z,O){if(!t.test(N))throw new Error("Kit3D: valor \xAB"+N+"\xBB");E[N]={fn:Z,inicial:O||0}}var It={THREE:u,op:p,raiz:x,ROLES:n,material:R,parte:C,pivote:I,grupo:D,par:S,obtener:T,caja:F,cajaRedonda:L,cilindro:U,cono:k,esfera:Y,elipsoide:H,capsula:q,toro:j,torno:G,extruir:it,tubo:nt,origen:St,mover:Q,juntar:rt,apoyar:_t,alPiso:Lt,pose:X,ciclo:ot,valor:Mt,suave:l,color:ft,alcanzar:vt,probar:ct,enMundo:tt};f.fabrica(It,p),x.updateMatrixWorld(!0);var kt={};Object.keys(g).forEach(function(N){kt[N]={q:g[N].quaternion.clone(),p:g[N].position.clone()}}),Object.keys(M).forEach(function(N){Object.keys(M[N]).forEach(function(Z){if(!g[Z])throw new Error("Kit3D ("+h+"): la pose \xAB"+N+"\xBB nombra el pivote \xAB"+Z+"\xBB, que no existe")})}),Object.keys(b).forEach(function(N){b[N].forEach(function(Z){if(!M[Z])throw new Error("Kit3D ("+h+"): el ciclo \xAB"+N+"\xBB nombra la pose \xAB"+Z+"\xBB, que no existe")})});var J=new u.Euler,ce=new u.Quaternion,jt=new u.Quaternion,ee=new u.Quaternion;function Pt(N,Z,O){var V=N.x,K=N.y,ut=N.z,st=N.w,dt=Z.x,Dt=Z.y,Vt=Z.z,Rt=Z.w,Xt=V*dt+K*Dt+ut*Vt+st*Rt;Xt<0&&(dt=-dt,Dt=-Dt,Vt=-Vt,Rt=-Rt,Xt=-Xt);var Qt=1-O,Nt=O;if(Xt<.9995){var _e=Math.acos(Xt),Ve=Math.sin(_e);Qt=Math.sin((1-O)*_e)/Ve,Nt=Math.sin(O*_e)/Ve}var ei=Qt*V+Nt*dt,Yr=Qt*K+Nt*Dt,Vs=Qt*ut+Nt*Vt,_o=Qt*st+Nt*Rt,Ws=Math.sqrt(ei*ei+Yr*Yr+Vs*Vs+_o*_o)||1;N.set(ei/Ws,Yr/Ws,Vs/Ws,_o/Ws)}function he(N,Z,O){N.set(N.x+(Z.x-N.x)*O,N.y+(Z.y-N.y)*O,N.z+(Z.z-N.z)*O)}var zt=new u.Vector3,Gt=new u.Vector3,W=new u.Vector3;function P(N,Z,O,V){var K=kt[Z],ut=N&&M[N]?M[N][Z]:null;if(O.copy(K.q),V.copy(K.p),!!ut){var st=Array.isArray(ut)?ut:ut.r,dt=Array.isArray(ut)?null:ut.p;st&&(J.set(st[0]||0,st[1]||0,st[2]||0),ce.setFromEuler(J),O.multiply(ce)),dt&&V.add(W.set(dt[0]||0,dt[1]||0,dt[2]||0))}}function ht(N,Z,O,V,K){var ut=K==="b"?N.ciclo_hacia:N.ciclo,st=K==="b"?N.hacia:N.pose;if(ut&&b[ut]){var dt=b[ut],Dt=(K==="b"?N.t_hacia:N.t)||0,Vt=(Dt%1+1)%1*dt.length,Rt=Math.floor(Vt),Xt=l(Vt-Rt),Qt=new u.Quaternion,Nt=new u.Vector3;P(dt[Rt],Z,O,V),P(dt[(Rt+1)%dt.length],Z,Qt,Nt),Pt(O,Qt,Xt),he(V,Nt,Xt);return}P(st,Z,O,V)}var At={},lt=null;function yt(N){N=N||{};var Z=N.mezcla||0,O=(N.hacia||N.ciclo_hacia)&&Z>0;Object.keys(g).forEach(function(st){ht(N,st,jt,zt,"a"),O&&(ht(N,st,ee,Gt,"b"),Pt(jt,ee,Z),he(zt,Gt,Z)),g[st].quaternion.copy(jt),g[st].position.copy(zt)});var V=f.meta.apoyo;if(V&&g[V.pivote]){x.updateMatrixWorld(!0);var K=1/0;V.partes.forEach(function(st){var dt=m[st];dt&&(lt=lt||new u.Box3,lt.setFromObject(dt),K=Math.min(K,lt.min.y))}),K<1/0&&(N.ciclo||K<0)&&(g[V.pivote].position.y-=K)}var ut=N.valores||{};return Object.keys(E).forEach(function(st){E[st].fn(ut[st]!=null?ut[st]:E[st].inicial)}),x.updateMatrixWorld(!0),At=N,$}function wt(){var N=0,Z=0;return x.traverse(function(O){if(O.isMesh){Z++;var V=O.geometry;N+=(V.index?V.index.count:V.attributes.position.count)/3}}),{partes:Z,pivotes:Object.keys(g).length,triangulos:Math.round(N)}}var $={nombre:h,meta:f.meta,op:p,grupo:x,partes:m,pivotes:g,grupos:v,poses:Object.keys(M),ciclos:Object.keys(b),valores:Object.keys(E),cicloPoses:b,materiales:w,poner:yt,info:wt,estado:function(){return At}};return yt({}),$}return{VERSION:s,ROLES:n,paleta:{},modelo:r,crear:c,lista:a,meta:o,suave:l}})();typeof globalThis<"u"&&(globalThis.Kit3D=Xp);var Xw="http://www.w3.org/2000/svg",Pd={rf5:{texto:"Raz\xF3n fija (RF 5)",tipo:"rf",n:5},rv5:{texto:"Raz\xF3n variable (RV 5)",tipo:"rv",n:5},if10:{texto:"Intervalo fijo (IF 10 s)",tipo:"if",t:10},iv10:{texto:"Intervalo variable (IV 10 s)",tipo:"iv",t:10},ext:{texto:"Extinci\xF3n",tipo:"ext"}};function qw(s,t,e){let n=Yn(e),i=[],r=o=>Math.min(3*o,Math.max(1,-o*Math.log(1-n()))),a=.5;if(s.tipo==="rf")for(;a<t;){a+=2.2+2.2*n();for(let o=1;o<=s.n&&a<t;o++)a+=.42+.22*n(),a<t&&i.push({t:a,r:o===s.n})}else if(s.tipo==="rv")for(;a<t&&(a+=.55+.35*n(),!(a>=t));){let o=n()<1/s.n;i.push({t:a,r:o}),o&&(a+=.8)}else if(s.tipo==="if"){let o=0;for(;a<t;){let l=a-o;if(a+=.4+6*Math.pow(Math.max(0,1-l/s.t),3)+.25*n(),a>=t)break;let c=a-o>=s.t;i.push({t:a,r:c}),c&&(o=a,a+=1)}}else if(s.tipo==="iv"){let o=r(s.t);for(;a<t&&(a+=1+.8*n(),!(a>=t));){let l=a>=o;i.push({t:a,r:l}),l&&(o=a+r(s.t),a+=.8)}}else for(;a<t;){let o=.4*Math.exp(a/16)*(.8+.4*n());if(o>30)break;a+=o,a<t&&i.push({t:a,r:!1})}return i}function Yw(s,t){let e=Yn(t),n=o=>Math.min(3*o,Math.max(1,-o*Math.log(1-e()))),i=0,r=0,a=s.tipo==="iv"?n(s.t):0;return o=>s.tipo==="rf"?(i++,i>=s.n?(i=0,!0):!1):s.tipo==="rv"?e()<1/s.n:s.tipo==="if"?o-r>=s.t?(r=o,!0):!1:s.tipo==="iv"&&o>=a?(a=o+n(s.t),!0):!1}function jw(s){let{fig:t,panel:e,M:n}=s,i=n.t||(mt=>mt),r=(mt,at={},_t,Lt)=>{let ft=Lt?document.createElementNS(Xw,mt):document.createElement(mt);for(let vt in at)ft.setAttribute(vt,at[vt]);return _t?.appendChild(ft),ft},a=(t.dataset.programas||"rf5 rv5 if10 iv10 ext").split(/\s+/).filter(mt=>Pd[mt]),o=parseInt(t.dataset.semilla||"2026",10),l=a[0],c=mt=>{let at=r("div",{class:"mb3-bloque"},e);return r("p",{class:"mb3-bloque-titulo"},at).textContent=i(mt),at},h=c("Programa"),u=r("div",{class:"mb3-lista mb3-sim-programas",role:"radiogroup","aria-label":i("Programa de reforzamiento")},h),d={};a.forEach(mt=>{let at=r("button",{type:"button",class:"mb3-lista-b",role:"radio"},u);at.textContent=i(Pd[mt].texto),at.addEventListener("click",_t=>{_t.stopPropagation(),l=mt,f(),Q()}),d[mt]=at});let f=()=>a.forEach(mt=>{d[mt].setAttribute("aria-pressed",String(mt===l)),d[mt].setAttribute("aria-checked",String(mt===l))});f();let p=600,x=280,m=64,g=14,v=12,M=46,b=c("Registro acumulativo");r("p",{class:"mb3-sim-nota"},b).textContent=i("Toca la palanca para responder: t\xFA eres la rata. Cada marca diagonal es un refuerzo.");let E=r("svg",{class:"mb3-sim-registro",viewBox:`0 0 ${p} ${x}`,role:"img","aria-label":i("Registro acumulativo de respuestas")},b,!0),w=r("g",{class:"mb3-sim-ejes"},E,!0),_=r("path",{class:"mb3-sim-curva"},E,!0),y=r("path",{class:"mb3-sim-marca"},E,!0),A=r("p",{class:"mb3-sim-cuenta"},b),R=r("div",{class:"mb3-botones"},b),C=(mt,at)=>{let _t=r("button",{type:"button",class:"mb3-boton"},R);return _t.textContent=i(mt),_t.addEventListener("click",Lt=>{Lt.stopPropagation(),at()}),_t};C("La rata sola",St),C("Reiniciar",()=>{Q(),s.soltar()});let I=[],D=null,S=60,T=20,L=0,F=0,U=null,k=null,Y=null,H={tau:0},q=mt=>{let at=mt<=20?5:mt<=60?10:mt<=150?25:50;return Math.max(at,Math.ceil(mt/at)*at)};function j(){w.textContent="";let mt=pt=>m+(p-m-g)*pt/S,at=pt=>x-M-(x-M-v)*pt/T;r("line",{x1:m,y1:x-M,x2:p-g,y2:x-M},w,!0),r("line",{x1:m,y1:v,x2:m,y2:x-M},w,!0);let _t=S<=60?10:20,Lt=T<=20?5:T<=60?10:T<=150?25:50;for(let pt=0;pt<=S+1e-6;pt+=_t){r("line",{x1:mt(pt),y1:x-M,x2:mt(pt),y2:x-M+6},w,!0);let ct=r("text",{x:mt(pt),y:x-M+24,class:"mb3-sim-num"},w,!0);ct.textContent=String(pt)}for(let pt=0;pt<=T+1e-6;pt+=Lt){r("line",{x1:m-6,y1:at(pt),x2:m,y2:at(pt)},w,!0);let ct=r("text",{x:m-10,y:at(pt)+7,class:"mb3-sim-num mb3-sim-izq"},w,!0);ct.textContent=String(pt)}let ft=r("text",{x:(m+p-g)/2,y:x-4,class:"mb3-sim-eje"},w,!0);ft.textContent=i("Tiempo (s)");let vt=r("text",{x:16,y:(v+x-M)/2,class:"mb3-sim-eje",transform:`rotate(-90 16 ${(v+x-M)/2})`},w,!0);vt.textContent=i("Respuestas acumuladas")}function G(mt){let at=ct=>m+(p-m-g)*Math.min(ct,S)/S,_t=ct=>x-M-(x-M-v)*ct/T,Lt=`M${at(0).toFixed(1)},${_t(0).toFixed(1)}`,ft="",vt=0,pt=0;for(let ct of I){if(ct.t>mt)break;Lt+=`H${at(ct.t).toFixed(1)}V${_t(vt+1).toFixed(1)}`,vt++,ct.r&&(pt++,ft+=`M${at(ct.t).toFixed(1)},${_t(vt).toFixed(1)}l9,9`)}Lt+=`H${at(mt).toFixed(1)}`,_.setAttribute("d",Lt),y.setAttribute("d",ft),A.textContent=`${i("Respuestas")}: ${vt} \xB7 ${i("Refuerzos")}: ${pt}`+(D?` \xB7 ${Math.min(mt,S).toFixed(0)} s`:"")}let it=(mt,at)=>({pose:"acerca",hacia:"presiona",mezcla:Tt(mt),valores:{luz:1,bolita:Tt(at)}});function nt(){F&&cancelAnimationFrame(F),F=0,U?.kill(),U=null,k?.kill(),k=null,(D==="mano"||D==="sola")&&(D="fin")}function Q(){nt(),I=[],D=null,S=60,T=20,H.tau=0,j(),G(0)}function rt(){if(D!=="mano"){nt(),I=[],S=60,T=20,D="mano",Y=Yw(Pd[l],o),L=performance.now(),j();let Lt=()=>{let ft=(performance.now()-L)/1e3;G(ft),ft<S&&D==="mano"?F=requestAnimationFrame(Lt):F=0};F=requestAnimationFrame(Lt)}let mt=(performance.now()-L)/1e3;if(mt>S)return;let at=Y(mt);I.push({t:mt,r:at}),I.length+5>T&&(T=q(I.length+10),j());let _t={v:0};k?.kill(),k=window.gsap.to(_t,{v:1,duration:.8,ease:"none",onUpdate:()=>s.mostrar(it(Math.sin(Math.PI*Math.min(1,_t.v/.6)),at?(_t.v-.45)/.4:0))})}function St(){nt(),D="sola",S=120,I=qw(Pd[l],S,o),T=q(I.length+5),j(),H.tau=0;let mt=0;U=window.gsap.to(H,{tau:S,duration:S/6,ease:"none",onUpdate:()=>{let at=H.tau;for(;mt+1<I.length&&I[mt+1].t<=at;)mt++;for(;mt>0&&I[mt].t>at;)mt--;let _t=I[mt]&&I[mt].t<=at?I[mt]:null,Lt=null;for(let vt=mt;vt>=0&&I[vt].t>at-1.5;vt--)if(I[vt].r&&I[vt].t<=at){Lt=I[vt];break}let ft=_t?at-_t.t:9;s.mostrar(it(ft<.4?Math.sin(Math.PI*ft/.4):0,Lt?(at-Lt.t)/.35:0)),G(at)},onComplete:()=>{D="fin"}})}return Q(),{parar:nt,tocar:mt=>mt!=="palanca"?!1:(rt(),!0)}}var zx={programas:jw};var $w="http://www.w3.org/2000/svg",Id=6,Hs=()=>globalThis.Kit3D;function kx(s,t){let e=o=>{let l=s(o);return l&&l.isColor?l.clone():new Ct().setStyle(l||"#888")},n=e("tinta"),i=e("fondo"),r=(o,l,c)=>o.clone().lerp(l,c),a=r(n,i,t?.3:.84);return{base:a,base_2:r(n,i,t?.45:.68),oscuro:r(n,i,t?.74:.22),principal:e("principal"),secundario:e("secundario"),acento:e("principal-relleno"),piel:r(e("principal-relleno"),a,.55),gris:r(n,i,t?.62:.74),fondo:i}}function Zw(s,t){let e=o=>!o||o==="no"?[]:o.split(",").map(l=>l.trim()).filter(Boolean).filter(l=>t.partes[l]||t.pivotes[l]||t.grupos[l]?!0:(console.warn(`modelo3d (${t.nombre}): no conozco \xAB${l}\xBB`),!1)),n=(o,l)=>{let c=Object.assign({},o,{valores:Object.assign({},o.valores),ciclo:null}),h=null;return String(l||"").split(";").forEach(u=>{let d=u.indexOf("=");if(d<0)return;let f=u.slice(0,d).trim(),p=u.slice(d+1).trim(),x=()=>parseFloat(p.replace(",","."))||0;f==="pose"?p==="reposo"||t.poses.includes(p)?(c.pose=p,c.ciclo=null):console.warn(`modelo3d: no hay pose \xAB${p}\xBB`):f==="ciclo"?t.ciclos.includes(p)?(c.ciclo=p,c.pose=t.cicloPoses[p][0]):console.warn(`modelo3d: no hay ciclo \xAB${p}\xBB`):f==="vueltas"?c.vueltas=Math.max(1,Math.round(x())):f==="foco"?(c.foco=e(p),h=h||c.foco):f==="nombres"?h=e(p):f==="atenuar"?c.dim=p==="resto"||p==="si"?1:0:f==="vuelta"?c.vuelta=x():f==="acercar"?c.acercar=p==="no"?null:e(p)[0]||null:t.valores.includes(f)?c.valores[f]=x():console.warn(`modelo3d (${t.nombre}): no conozco \xAB${f}\xBB en data-estados`)}),h&&(c.nombres=h),c},i=n({pose:"reposo",ciclo:null,vueltas:2,foco:[],nombres:[],dim:0,vuelta:0,acercar:null,valores:{}},s.dataset.inicial),r=[],a=i;return String(s.dataset.estados||"").split("|").map(o=>o.trim()).filter(Boolean).forEach(o=>{a=n(a,o),r.push(a)}),{inicial:i,lista:r,aplicar:n}}function Kw(s,t){let e={};return String(s.dataset.rotulos||"").split("|").forEach(n=>{let i=n.indexOf(":");i>0&&(e[n.slice(0,i).trim()]=(t.t||(r=>r))(n.slice(i+1).trim()))}),e}function Gx(s,t){let e=s.partes[t]||s.pivotes[t]||s.grupos[t],n=[];return e&&e.traverse(i=>{i.isMesh&&n.push(i)}),n}var Ld=(s,t)=>s.partes[t]||s.pivotes[t]||s.grupos[t]||null;function Hx(s,t){if(s.directo)return s.directo;let e=["reposo",...t.poses],n={};return t.valores.forEach(i=>{n[i]=s["v_"+i]??0}),s.ci>0?{ciclo:t.ciclos[s.ci-1],t:s.t,valores:n}:{pose:e[s.pa],hacia:e[s.pb],mezcla:s.pb===s.pa?0:s.mez,valores:n}}var Jw=s=>Object.entries(s).filter(([t])=>t[0]!=="_").map(([t,e])=>t+(t==="directo"?JSON.stringify(e):e)).join(",");function Qw(s,t,e,n,i,r){let a=new we().setFromObject(t.m.grupo),o=new z;a.getSize(o);let l=Id/Math.max(o.x,o.y,o.z,.001),c=Math.hypot(o.x,o.z)*l,h=null,u=Je(s,{fov:26,margen:Id*.12,contorno:{},alClic:()=>{let S=h?E(h.x,h.y):"";S?i.tocar(S):r.siguiente?.()}}),d=new ie;d.scale.setScalar(l);let f=new ie;f.add(d),u.grupo.add(f);let p=new Yt(new tn(Id*4,Id*4),new Dn({opacity:.16}));p.rotation.x=-Math.PI/2,p.position.y=-.002,p.receiveShadow=!0,u.grupo.add(p);let x=[],m=null;function g(S){for(;d.children.length;)d.remove(d.children[0]);d.add(S.grupo),x=[],S.grupo.traverse(T=>{if(!T.isMesh)return;let L=T.userData.rol||T.material&&T.material.name||"base";T.material=T.material.clone(),T.material.name=L,T.userData.rol=L,T.castShadow=T.receiveShadow=!0,x.push(T)}),v=new Map,i.lista.forEach(T=>T.partes.forEach(L=>Gx(S,L).forEach(F=>v.set(F,T.clave)))),m&&u.marcar()}let v=new Map;g(t.m);let M=new Pi,b=new Et;function E(S,T){if(!i.lista.length||w())return"";let L=s.getBoundingClientRect();b.set((S-L.left)/L.width*2-1,-((T-L.top)/L.height*2-1)),M.setFromCamera(b,u.camara);let F=M.intersectObjects(x.filter(U=>U.visible),!1)[0];return F&&v.get(F.object)||""}let w=()=>!!(window.Motor&&window.Motor.lectura);if(i.lista.length){let S=s.querySelector("canvas");s.addEventListener("pointerdown",T=>{h={x:T.clientX,y:T.clientY}}),s.addEventListener("pointermove",T=>{let L=E(T.clientX,T.clientY);L!==i.hover&&(i.hover=L,S&&(S.style.cursor=L?"pointer":""),u.marcar())}),s.addEventListener("pointerleave",()=>{i.hover&&(i.hover="",S&&(S.style.cursor=""),u.marcar())})}let _={};Object.keys(n).forEach(S=>{if(!Ld(t.m,S))return;let T=new z;_[S]=T,u.rotulo(n[S],"mb3-rot",T,()=>Tt(e()["n_"+S]??0)*Tt(e().llega*2-1))});let y={};i.lista.forEach(S=>{let T=new z;y[S.clave]=T,u.rotulo(S.texto,"mb3-rot mb3-toque",T,()=>i.hover===S.clave?1:0)});let A=new we,R=new z,C=new we;function I(){u.grupo.updateMatrixWorld(!0);let S=u.grupo.matrixWorld.clone().invert();for(let T of i.lista)if(i.hover===T.clave){C.makeEmpty();for(let[L,F]of v)F===T.clave&&L.visible&&C.union(A.setFromObject(L));C.isEmpty()||(C.getCenter(R),R.x=C.max.x+.3*f.scale.y,y[T.clave].copy(R.applyMatrix4(S)))}for(let T in _){let L=Ld(t.m,T);L&&(A.setFromObject(L),A.getCenter(R),R.y=A.max.y+Math.max((A.max.y-A.min.y)*.25,.35*f.scale.y),_[T].copy(R.applyMatrix4(S)))}}let D=()=>{let S=e().acercar_n,T=S&&Ld(t.m,S);return T?(A.setFromObject(T),A.getCenter(R),{mira:R.clone(),nitido:u.grupo.worldToLocal(R.clone())}):null};return u.figura({caja:{x:0,y:o.y*l/2,ancho:c,alto:o.y*l},sombra:{objetivo:[0,o.y*l/3,0]},pintar(S){m=kx(u.color,S),Hs()&&(Hs().paleta=Object.fromEntries(Object.entries(m).map(([T,L])=>[T,"#"+L.getHexString()])))},foco:D,actualizar(){if(!m)return!1;let S=e();for(let T of x)T.material.color.copy(m[T.userData.rol]||m.base);t.m.poner(Hx(S,t.m)),f.rotation.y=S.vuelta*Math.PI,f.scale.setScalar(Math.max(1e-4,Ae(S.llega)));for(let T of x){let L=S["l_"+T.name]??0,F=S.dim*(1-L);L>0&&!["principal","secundario","acento"].includes(T.userData.rol)&&T.material.color.lerp(m.principal,.35*L),F>0&&T.material.color.lerp(m.fondo,.6*F);let U=v.get(T);if(U){let k=i.hover===U?1:S.pulso||0;T.material.userData.outlineParameters=k>.02?{color:m.principal.toArray(),thickness:.003+.0065*k,alpha:Math.min(1,.4+k)}:{color:u.contornoColor(),thickness:.0032,alpha:.5}}}return I(),!1},firma:()=>JSON.stringify(t.op)+"|"+i.hover+"|"+Jw(e())}),{reiniciar(){u.reiniciar()},entrada(S,T){u.entrada(S,T),u.activar()},paso:S=>u.paso(S),dibujar:()=>u.marcar(),detener:()=>u.pausar(),montar:g,vista:u.vista,dondeEsta(S){let T=null,L=-1;for(let[U,k]of v){if(k!==S||!U.visible)continue;A.setFromObject(U);let Y=A.getSize(new z),H=Y.x*Y.y*Y.z;H>L&&(L=H,T=A.clone())}if(!T)return null;T.getCenter(R).project(u.camara);let F=s.getBoundingClientRect();return{x:F.left+(R.x+1)/2*F.width,y:F.top+(1-R.y)/2*F.height}}}}function tE(s,t,e,n){let i=(x,m,g)=>{let v=document.createElementNS($w,x);for(let M in m)v.setAttribute(M,m[M]);return g?.appendChild(v),v},o=i("svg",{class:"mb3-plano",viewBox:"0 0 900 640","aria-hidden":"true"},s),l=i("g",{},o),c=i("g",{},o),h=[];function u(x){l.textContent="",h=[],x.grupo.traverse(m=>{m.isMesh&&h.push({o:m,r:i("rect",{rx:6},l)})})}u(t.m);let d={};Object.keys(n).forEach(x=>{d[x]=i("text",{class:"mb3-rot"},c),d[x].textContent=n[x]});let f=new we,p=getComputedStyle(document.documentElement);return{dibujar(){let x=e(),m=t.m,g=kx(y=>p.getPropertyValue("--"+y).trim(),document.documentElement.dataset.tema==="oscuro");m.poner(Hx(x,m));let v=new we().setFromObject(m.grupo),M=new z;v.getSize(M);let b=Math.min(900*.86/Math.max(M.x,.001),640*.86/Math.max(M.y,.001)),E=y=>900/2+(y-(v.min.x+v.max.x)/2)*b,w=y=>640*.93-(y-v.min.y)*b,_=h.filter(y=>y.o.visible).map(y=>(f.setFromObject(y.o),{r:y,b:f.clone()})).sort((y,A)=>y.b.max.z-A.b.max.z);h.forEach(y=>{y.r.style.display=y.o.visible?"":"none"}),_.forEach(({r:y,b:A})=>{l.appendChild(y.r);let R=(g[y.o.userData.rol]||g.base).clone(),C=x["l_"+y.o.name]??0,I=x.dim*(1-C);C>0&&!["principal","secundario","acento"].includes(y.o.userData.rol)&&R.lerp(g.principal,.35*C),I>0&&R.lerp(g.fondo,.6*I),Object.assign(y.r.style,{fill:"#"+R.getHexString(),stroke:"#"+g.gris.getHexString(),strokeWidth:"1"}),y.r.setAttribute("x",E(A.min.x).toFixed(1)),y.r.setAttribute("width",Math.max(1,(A.max.x-A.min.x)*b).toFixed(1)),y.r.setAttribute("y",w(A.max.y).toFixed(1)),y.r.setAttribute("height",Math.max(1,(A.max.y-A.min.y)*b).toFixed(1))});for(let y in d){let A=Ld(m,y);A&&(f.setFromObject(A),d[y].setAttribute("x",E((f.min.x+f.max.x)/2).toFixed(1)),d[y].setAttribute("y",(w(f.max.y)-14).toFixed(1)),d[y].style.opacity=Tt(x["n_"+y]??0).toFixed(2))}o.style.opacity=Tt(x.llega*1.5).toFixed(2)},montar:u,reiniciar(){},entrada(){},paso:x=>(m,g=0)=>{let v=window.gsap.timeline();x(v),m.add(v,g)},detener(){}}}function eE(s,t,e,n,i,r){let a=e.t||(p=>p),o=String(s.dataset.botones||"").split("|").map(p=>p.trim()).filter(Boolean),l=String(s.dataset.opciones||"").split("|").map(p=>p.trim()).filter(Boolean);if(!o.length&&!l.length)return null;let c=document.createElement("div");c.className="mb3-controles",c.setAttribute("data-interactivo","");let h=p=>{let x=document.createElement("div");x.className="mb3-bloque";let m=document.createElement("p");return m.className="mb3-bloque-titulo",m.textContent=a(p),x.appendChild(m),c.appendChild(x),x};if(o.length){let p=document.createElement("div");p.className="mb3-botones",h("Acciones").appendChild(p),o.forEach(x=>{let m=t.acciones&&t.acciones[x],g=x.indexOf(":"),v=m?m.texto:g>0?x.slice(0,g).trim():x,M=m?m.estado:g>0?x.slice(g+1).trim():"";if(!M){console.warn(`modelo3d: el bot\xF3n \xAB${x}\xBB no es una acci\xF3n del modelo ni trae su estado`);return}let b=document.createElement("button");b.type="button",b.className="mb3-boton",b.textContent=a(v),b.addEventListener("click",E=>{E.stopPropagation(),n(M)}),p.appendChild(b)})}let u=[],d=l.length?h("Opciones"):null;l.forEach(p=>{let x=t.opcionesUI&&t.opcionesUI[p];if(!x){console.warn(`modelo3d: el modelo no ofrece la opci\xF3n \xAB${p}\xBB`);return}let m=document.createElement("div");m.className="mb3-opcion";let g=document.createElement("span");g.className="mb3-opcion-nombre",g.textContent=a(x.texto);let v=document.createElement("span");v.className="mb3-seg",v.setAttribute("role","group"),v.setAttribute("aria-label",a(x.texto)),Object.entries(x.valores).forEach(([M,b])=>{let E=document.createElement("button");E.type="button",E.className="mb3-seg-b",E.textContent=a(b),E.dataset.valor=M,E.addEventListener("click",w=>{w.stopPropagation(),i(p,M)}),v.appendChild(E)}),m.append(g,v),d.appendChild(m),u.push({clave:p,seg:v})});let f=()=>u.forEach(({clave:p,seg:x})=>x.querySelectorAll("button").forEach(m=>m.setAttribute("aria-pressed",String(String(r.op[p])===m.dataset.valor))));return f(),{caja:c,marcar:f}}function nE(s){let t=s.dataset.panel,e=s.closest(".diapositiva")||document;return t?e.querySelector(t):null}function Vx(){let s=window.Motor;if(!s||!s.componente)return;let t=new URLSearchParams(location.search).has("plano");s.componente("figure.modelo3d",e=>{let n=e.dataset.modelo;if(!Hs()||!Hs().meta(n))return console.warn(`modelo3d: no est\xE1 cargado el modelo \xAB${n}\xBB (falta <script src="motor/tres/banco/${n}.js"> despu\xE9s de tres.js)`),null;let i=Hs().meta(n),r={};try{r=e.dataset.op?JSON.parse(e.dataset.op):{}}catch{console.warn("modelo3d: data-op no es JSON")}let a={op:Object.assign({},i.op||{},r),m:null},o=Object.assign({},a.op);a.m=Hs().crear(n,pn,a.op);let l=Zw(e,a.m),c=Kw(e,s),h=["reposo",...a.m.poses],u=T=>{let L=a.m,F={vuelta:T.vuelta,dim:T.dim,pa:h.indexOf(T.pose),pb:h.indexOf(T.pose),mez:0,ci:T.ciclo?L.ciclos.indexOf(T.ciclo)+1:0,t:0,acercar_n:T.acercar||""};return L.grupo.traverse(U=>{U.isMesh&&(F["l_"+U.name]=0)}),T.foco.forEach(U=>Gx(L,U).forEach(k=>{F["l_"+k.name]=1})),Object.keys(c).forEach(U=>{F["n_"+U]=T.nombres.includes(U)?1:0}),L.valores.forEach(U=>{F["v_"+U]=T.valores[U]??0}),F},d=Object.assign({llega:0,pulso:0},u(l.inicial)),f=Object.assign({},d),p={activo:!1,n:null,s:null,tl:null},x=()=>p.activo?p.n:f,m={lista:[],hover:"",alternado:{},tocar:()=>{}};if(e.dataset.tocar&&e.dataset.tocar!=="no"){let T=Object.keys(i.toques||{});(e.dataset.tocar==="si"?T:e.dataset.tocar.split(/[\s,|]+/).filter(Boolean)).forEach(F=>{let U=i.toques&&i.toques[F];if(!U){console.warn(`modelo3d: el modelo no ofrece tocar \xAB${F}\xBB`);return}m.lista.push({clave:F,partes:U.partes,accion:U.accion,alternar:U.alternar,texto:(s.t||(k=>k))(U.texto)})})}let g=null;if(!t&&Ke())try{g=Qw(e,a,x,c,m,s)}catch(T){console.warn("modelo3d: sin 3D, va la versi\xF3n SVG.",T),e.querySelectorAll("canvas, svg").forEach(L=>L.remove()),e.classList.remove("tres"),g=null}g||(e.classList.add("plano"),g=tE(e,a,x,c)),e.hasAttribute("aria-label")&&e.setAttribute("role","img");let v=()=>g.dibujar();e.__modelo3d={dondeEsta:T=>g.dondeEsta?.(T)??null,tocar:T=>m.tocar(T)};function M(T,L,F,U,k){let Y=(Q,rt=.8,St=0,mt="power2.inOut")=>T.to(U,Object.assign({duration:rt,ease:mt,onUpdate:v},Q),St),H=u(L),q=u(F),j=0,G={};for(let Q in q)(Q.startsWith("l_")||Q.startsWith("n_"))&&(H[Q]??0)>q[Q]&&(G[Q]=q[Q]);if(Object.keys(G).length&&Y(G,.5,0),F.vuelta!==L.vuelta&&(Y({vuelta:F.vuelta},1.4,0),j=.6),F.ciclo)L.pose!==F.pose&&(T.call(()=>{U.ci=0,U.pa=h.indexOf(L.pose),U.pb=h.indexOf(F.pose),U.mez=0,v()},null,j),T.fromTo(U,{mez:0},{mez:1,duration:.6,ease:"power2.inOut",onUpdate:v,immediateRender:!1},j),j+=.6),T.call(()=>{U.ci=a.m.ciclos.indexOf(F.ciclo)+1,U.t=0,v()},null,j),T.fromTo(U,{t:0},{t:F.vueltas,duration:1.2*F.vueltas,ease:"none",onUpdate:v,immediateRender:!1},j),j+=1.2*F.vueltas;else if(F.pose!==L.pose||L.ciclo){let Q=h.indexOf(L.pose);T.call(()=>{U.ci=0,U.pa=Q,U.pb=h.indexOf(F.pose),U.mez=0,v()},null,j),T.fromTo(U,{mez:0},{mez:1,duration:1.1,ease:"power2.inOut",onUpdate:v,immediateRender:!1},j),j+=1}let it={};a.m.valores.forEach(Q=>{q["v_"+Q]!==H["v_"+Q]&&(it["v_"+Q]=q["v_"+Q])}),Object.keys(it).length&&Y(it,.8,j,"power1.in"),F.dim!==L.dim&&Y({dim:F.dim},.6,0);let nt={};for(let Q in q)(Q.startsWith("l_")||Q.startsWith("n_"))&&q[Q]>(H[Q]??0)&&(nt[Q]=q[Q]);Object.keys(nt).length&&Y(nt,.6,Math.max(0,j-.4)),k&&(F.acercar||"")!==(L.acercar||"")&&g.vista&&(F.acercar?(T.call(()=>{U.acercar_n=F.acercar,v()},null,0),T.to(g.vista,{zoom:1,duration:1.4,ease:"power2.inOut",onUpdate:v},0)):(T.to(g.vista,{zoom:0,duration:1.2,ease:"power2.inOut",onUpdate:v},0),T.call(()=>{U.acercar_n="",v()},null,1.2)))}let b=-1,E=l.lista.map((T,L)=>{let F=L?l.lista[L-1]:l.inicial;return g.paso(U=>{U.call(()=>{b=L},null,0),M(U,F,T,f,!0)})}),w=null;function _(){p.activo||(p.n=Object.assign({},f,{directo:null}),p.s=b>=0?l.lista[b]:l.inicial,p.activo=!0)}function y(T){w?.parar?.(),_(),p.tl?.kill(),p.n.directo=null;let L=window.gsap.timeline({onUpdate:v}),F=p.s,U=0;T.split(">").map(k=>k.trim()).filter(Boolean).forEach(k=>{let Y=l.aplicar(F,k),H=window.gsap.timeline();M(H,F,Y,p.n,!1),L.add(H,U),U+=Math.max(.3,H.duration())+.15,F=Y}),p.s=F,p.tl=L}function A(){p.activo&&(p.tl?.kill(),w?.parar?.(),p.activo=!1,p.n=null,p.s=null,v())}let R=null;function C(T,L){a.op=Object.assign({},a.op,{[T]:L}),a.m=Hs().crear(n,pn,a.op),g.montar(a.m),R?.marcar(),v()}function I(){JSON.stringify(a.op)!==JSON.stringify(o)&&(a.op=Object.assign({},o),a.m=Hs().crear(n,pn,a.op),g.montar(a.m),R?.marcar())}m.tocar=T=>{if(w&&w.tocar&&w.tocar(T))return;let L=m.lista.find(k=>k.clave===T);if(!L)return;let F=L.accion;if(L.alternar){let k=m.alternado[T]=((m.alternado[T]??-1)+1)%L.alternar.length;F=L.alternar[k]}let U=i.acciones&&i.acciones[F];y(U?U.estado:F)},R=eE(e,i,s,y,C,a);let D=nE(e);R&&(D?D.appendChild(R.caja):e.after(R.caja));let S=e.dataset.simulacion;if(S){let T=zx[S];if(!T)console.warn(`modelo3d: no hay simulaci\xF3n \xAB${S}\xBB`);else{let L=document.createElement("div");L.className="mb3-sim",L.setAttribute("data-interactivo",""),D?D.appendChild(L):e.after(L),w=T({fig:e,panel:L,M:s,ref:a,nombre:n,mostrar(F){p.tl?.kill(),_(),p.n.directo=F,v()},soltar:A})}}return document.addEventListener("motor:cambio",T=>{A();let L=T.detail&&T.detail.el;L&&!L.contains(e)&&(I(),v())}),{reset(){A(),Object.assign(f,d),b=-1,g.vista&&(g.vista.zoom=0),g.reiniciar(),v()},entrada(T,L=0){g.entrada(T,L),T.fromTo(f,{llega:0},{llega:1,duration:1.1,ease:"none",onUpdate:v},L),m.lista.length&&(T.set(f,{pulso:0},L+1.2),T.to(f,{keyframes:[{pulso:1,duration:.4,ease:"sine.inOut"},{pulso:0,duration:.4,ease:"sine.inOut"},{pulso:1,duration:.4,ease:"sine.inOut"},{pulso:0,duration:.5,ease:"sine.inOut"}],onUpdate:v},L+1.2))},pasos:()=>E.map(T=>({entrar:T})),detener:()=>{A(),g.detener()}}})}var Wx=`/* estilo.css \xB7 lo que necesitan las figuras 3D. tres.js lo pone al principio del <head> al cargar, as\xED que el
   clase.css de una clase lo puede ajustar. Los colores salen siempre de motor/paleta.css; aqu\xED no hay ninguno. */

/* \u2500\u2500 el escenario: el lienzo WebGL y, encima, la capa de r\xF3tulos (proyectados desde el 3D en cada cuadro) \u2500\u2500 */
.tres { position: relative; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; }
.tres.arrastrando { cursor: grabbing; }
.tres.lectura { cursor: auto; touch-action: auto; }
.tres > canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block;
  filter: drop-shadow(0 24px 26px color-mix(in srgb, var(--tinta) 16%, transparent)); }
.tres > svg.rotulos { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
/* letra de base de los r\xF3tulos (sin peso: cualquier regla de la figura la cambia) y el borde del color del fondo,
   que los separa de la figura */
:where(.tres > svg.rotulos) text { font: 400 24px var(--mono); fill: var(--tinta-2); text-anchor: middle; dominant-baseline: central; }
.tres > svg.rotulos text { opacity: 0; paint-order: stroke; stroke: var(--fondo); stroke-width: 5px; stroke-linejoin: round; }

/* \u2500\u2500 la m\xE1quina de Galton (en 3D y su respaldo SVG) \u2500\u2500 */
.galton3d { display: block; margin: 0; width: var(--ancho, 900px); max-width: 100%; aspect-ratio: 880 / 690; }
.galton3d.plano { aspect-ratio: auto; }
.galton3d svg.fig { display: block; width: 100%; height: auto; overflow: visible; }
.galton3d text { font: 400 24px var(--mono); fill: var(--tinta-2); text-anchor: middle; dominant-baseline: central; }
.galton3d text.rot { font: 400 25px var(--sans); }
.galton3d .letra-gal { font: 600 22px var(--sans); }
.galton3d .l-si { fill: var(--principal); }
.galton3d .l-no { fill: var(--secundario); }
.galton3d .res-gal { font: 600 26px var(--sans); fill: var(--tinta); }
.galton3d .rotulos text.letra-gal, .galton3d .rotulos text.res-gal { stroke-width: 6px; }
.galton3d .clavo { fill: var(--tinta-2); }
.galton3d .divisor { stroke: var(--linea); stroke-width: 3; }
.galton3d .eje { fill: none; stroke: var(--tinta); stroke-width: 2.5; }
.galton3d .bola { fill: var(--principal); }
.galton3d .barra { fill: var(--principal-tinte); stroke: var(--principal-medio); stroke-width: 1.5; }
.galton3d .campana { fill: none; stroke: var(--principal); stroke-width: 5; stroke-linecap: round; }

/* \u2500\u2500 el cuerpo tocable (figure.cuerpo3d, 13 dic; en 3D y su respaldo SVG de dos siluetas) \u2500\u2500 */
:where(figure.cuerpo3d) { display: block; position: relative; margin: 0; width: 640px; height: 665px; }
.cuerpo3d > canvas { display: block; width: 100%; height: 100%; }
.cuerpo3d .rotulos text, .cuerpo3d svg.c3-plano text.c3-nom { font: 600 28px var(--sans); fill: var(--principal); }
.cuerpo3d .rotulos text.c3-izq { text-anchor: end; }
.cuerpo3d .rotulos text.c3-der { text-anchor: start; }
.cuerpo3d svg.c3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.cuerpo3d svg.c3-plano .c3-z { fill: color-mix(in srgb, var(--principal) calc(var(--lit, 0) * 100%), var(--tinta-2)); stroke: var(--fondo); stroke-width: 3; cursor: pointer; }
.cuerpo3d svg.c3-plano .c3-libre { cursor: auto; }
.cuerpo3d svg.c3-plano text { text-anchor: middle; dominant-baseline: central; }
.cuerpo3d svg.c3-plano text.c3-pie { font: 400 26px var(--sans); fill: var(--tinta-2); }
/* la casilla \xABSe registra\xBB (data-registra): a la derecha de la figura; su lugar, con --registra-x y --registra-y */
.cuerpo3d .c3-registra { position: absolute; left: var(--registra-x, 100%); top: var(--registra-y, 66%); width: 260px; margin: 0; display: flex;
  flex-direction: column; align-items: center; gap: 10px; opacity: 0; pointer-events: none; }
.cuerpo3d .c3-rot { font: 400 26px/1.2 var(--sans); color: var(--tinta-2); }
.cuerpo3d .c3-caja { display: flex; align-items: center; justify-content: center; width: 250px; height: 72px; border: 3px solid var(--tinta-2); border-radius: 8px; background: var(--fondo); }
.cuerpo3d .c3-valor { font: 500 30px var(--mono); color: var(--principal); }

/* \u2500\u2500 la mano que cuenta y la regla que mide (figure.conteo-medida3d, 14 dic; en 3D y su respaldo SVG en plano) \u2500\u2500 */
:where(figure.conteo-medida3d) { display: block; position: relative; margin: 0; width: 1640px; height: 430px; }
.conteo-medida3d > canvas { display: block; width: 100%; height: 100%; }
.conteo-medida3d svg.cm3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.conteo-medida3d svg.cm3-plano .cm3-z { fill: color-mix(in srgb, var(--principal) calc(var(--lit, 0) * 100%), var(--tinta-2)); stroke: var(--fondo); stroke-width: 3; }
.conteo-medida3d svg.cm3-plano .cm3-regla { fill: var(--fondo); stroke: var(--tinta-2); stroke-width: 3; }
.conteo-medida3d svg.cm3-plano .cm3-tic { stroke: var(--tinta); stroke-width: 3; stroke-linecap: round; }
.conteo-medida3d svg.cm3-plano .cm3-escuadra { fill: var(--principal); }

/* \u2500\u2500 el aprendiz en sus contextos (figure.contextos3d, 16 dic; en 3D y su respaldo SVG en plano) \u2500\u2500 */
:where(figure.contextos3d) { display: block; position: relative; margin: 0; width: 1100px; height: 640px; }
.contextos3d > canvas { display: block; width: 100%; height: 100%; }
.contextos3d .rotulos text, .contextos3d svg.cx3-plano text { font: 600 34px var(--sans); fill: var(--tinta); }
.contextos3d .rotulos text.cx3-ext, .contextos3d svg.cx3-plano text.cx3-ext { font-weight: 500; font-style: italic; fill: var(--tinta-2); }
.contextos3d .rotulos text.cx3-rec, .contextos3d svg.cx3-plano text.cx3-rec { font-size: 28px; fill: var(--principal); }
.contextos3d .rotulos text.cx3-inh, .contextos3d svg.cx3-plano text.cx3-inh { font-size: 28px; fill: var(--secundario); }
.contextos3d svg.cx3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.contextos3d svg.cx3-plano text { text-anchor: middle; dominant-baseline: central; paint-order: stroke; stroke: var(--fondo); stroke-width: 5px; stroke-linejoin: round; }
.contextos3d svg.cx3-plano .cx3-sec { fill: color-mix(in srgb, var(--tinta) 10%, var(--fondo)); stroke: color-mix(in srgb, var(--tinta) 28%, var(--fondo)); stroke-width: 2; }
.contextos3d svg.cx3-plano .cx3-aro { fill: none; stroke: var(--tinta-2); stroke-width: 5; }
.contextos3d svg.cx3-plano .cx3-bloq { fill: color-mix(in srgb, var(--tinta) 55%, var(--fondo)); }
.contextos3d svg.cx3-plano .cx3-pers { fill: var(--tinta); }
.contextos3d svg.cx3-plano .cx3-linea { stroke: var(--tinta-2); stroke-width: 4; }
.contextos3d svg.cx3-plano .cx3-apr { fill: var(--principal); stroke: var(--fondo); stroke-width: 2; }
.contextos3d svg.cx3-plano line.cx3-rec { stroke: var(--principal); stroke-width: 8; stroke-linecap: round; }
.contextos3d svg.cx3-plano .cx3-rec-p { fill: var(--principal); }
.contextos3d svg.cx3-plano line.cx3-inh { stroke: var(--secundario); stroke-width: 8; stroke-linecap: round; }
.contextos3d svg.cx3-plano line.cx3-tope { stroke-width: 12; }

/* figure.modelo3d: un modelo del banco 3D (banco.js, 17 dic 2026) */
figure.modelo3d { position: relative; width: 900px; height: 640px; margin: 0 auto; }
.modelo3d .rotulos text.mb3-rot, .modelo3d svg.mb3-plano text.mb3-rot { font: 600 28px var(--sans); fill: var(--tinta); }
.modelo3d svg.mb3-plano { width: 100%; height: 100%; }
.modelo3d svg.mb3-plano text.mb3-rot { text-anchor: middle; paint-order: stroke; stroke: var(--fondo); stroke-width: 5px; }

/* los controles de figure.modelo3d: botones de acci\xF3n y opciones en vivo (banco.js, 17 dic 2026) */
.mb3-controles { display: flex; flex-direction: column; align-items: center; gap: 12px; margin-top: 10px; }
.mb3-botones { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.mb3-boton { font: 500 24px var(--sans); color: var(--principal); background: var(--fondo); border: 2px solid var(--principal);
  border-radius: 999px; padding: 6px 20px; cursor: pointer; }
.mb3-boton:hover { background: var(--principal-tinte); }
.mb3-boton:active { transform: translateY(1px); }
.mb3-opcion { display: flex; align-items: center; gap: 12px; }
.mb3-opcion-nombre { font: 500 22px var(--sans); color: var(--tinta-2); min-width: 130px; text-align: right; }
.mb3-seg { display: inline-flex; border: 2px solid var(--linea); border-radius: 999px; overflow: hidden; }
.mb3-seg-b { font: 400 21px var(--sans); color: var(--tinta); background: var(--fondo); border: 0; border-left: 1px solid var(--linea);
  padding: 4px 16px; cursor: pointer; }
.mb3-seg-b:first-child { border-left: 0; }
.mb3-seg-b[aria-pressed="true"] { background: var(--principal); color: var(--sobre-principal); }
/* la simulaci\xF3n de programas de reforzamiento (simulaciones.js) */
.mb3-sim { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.mb3-sim-titulo { font: 600 28px var(--sans); color: var(--tinta); margin: 0; }
.mb3-seg.mb3-sim-programas { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; border: 0; border-radius: 0; overflow: visible; }
.mb3-sim-programas .mb3-seg-b { border: 2px solid var(--linea); border-radius: 999px; }
.mb3-sim-programas .mb3-seg-b[aria-pressed="true"] { border-color: var(--principal); }
.mb3-sim-registro { width: 600px; height: 360px; }
.mb3-sim-ejes line { stroke: var(--tinta-2); stroke-width: 2; }
.mb3-sim-num { font: 400 18px var(--mono); fill: var(--tinta-2); text-anchor: middle; }
.mb3-sim-num.mb3-sim-izq { text-anchor: end; }
.mb3-sim-eje { font: 500 20px var(--sans); fill: var(--tinta-2); text-anchor: middle; }
.mb3-sim-curva { fill: none; stroke: var(--principal); stroke-width: 3; stroke-linejoin: round; }
.mb3-sim-marca { fill: none; stroke: var(--secundario); stroke-width: 3; stroke-linecap: round; }
.mb3-sim-cuenta { font: 500 22px var(--mono); color: var(--tinta); margin: 0; }
.mb3-sim-nota { font: 400 20px var(--sans); color: var(--tinta-2); margin: 0; }
/* una fila con la figura y su panel */
.mb3-fila { display: flex; justify-content: center; align-items: flex-start; gap: 28px; }
/* en el PDF no van los controles (no se pueden tocar) */
html.imprimir .mb3-controles, html.imprimir .mb3-sim-programas, html.imprimir .mb3-sim .mb3-botones { display: none; }
/* el panel lateral por bloques y la lista de programas (17 dic, decisi\xF3n del docente) */
.mb3-controles, .mb3-sim { align-items: stretch; }
.mb3-bloque { display: flex; flex-direction: column; gap: 10px; padding-bottom: 14px; }
.mb3-bloque + .mb3-bloque { border-top: 1px solid var(--linea); padding-top: 14px; }
.mb3-bloque-titulo { font: 600 18px var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--principal); margin: 0; }
.mb3-bloque .mb3-botones { justify-content: flex-start; }
.mb3-bloque .mb3-opcion { flex-direction: column; align-items: flex-start; gap: 6px; }
.mb3-bloque .mb3-opcion-nombre { min-width: 0; text-align: left; font-size: 20px; }
.mb3-lista { display: flex; flex-direction: column; gap: 4px; }
.mb3-lista-b { font: 400 22px var(--sans); color: var(--tinta); background: none; border: 0; text-align: left; padding: 3px 6px;
  cursor: pointer; display: flex; align-items: center; gap: 10px; border-radius: 8px; }
.mb3-lista-b::before { content: ''; width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--tinta-2); flex: none; }
.mb3-lista-b[aria-checked="true"] { color: var(--principal); font-weight: 600; }
.mb3-lista-b[aria-checked="true"]::before { border-color: var(--principal); background: radial-gradient(circle, var(--principal) 45%, transparent 50%); }
.mb3-lista-b:hover { background: var(--principal-tinte); }
.mb3-sim .mb3-sim-registro { width: 100%; height: auto; }
.mb3-sim .mb3-sim-cuenta { text-align: left; }
.modelo3d .rotulos text.mb3-toque { font: 600 26px var(--sans); fill: var(--principal); }
html.imprimir .mb3-lista { display: none; }
/* el r\xF3tulo de una parte tocable, al lado de la parte; la lista y el registro, compactos (17 dic) */
.modelo3d .rotulos text.mb3-toque { text-anchor: start; }
.mb3-lista { gap: 0; }
.mb3-lista-b { font-size: 20px; padding: 2px 6px; }
.mb3-sim .mb3-bloque { gap: 6px; padding-bottom: 10px; }
.mb3-sim .mb3-bloque + .mb3-bloque { padding-top: 10px; }

/* \u2500\u2500 las distancias a la media (distancias.js; 24 dic, Clase 8 de Estad\xEDstica PUJ 2027-1) \u2500\u2500 */
.distancias3d { display: block; margin: 0; }
.escenario > .distancias3d { width: 100%; height: 100%; }
.distancias3d svg text { font: 600 34px var(--sans); fill: var(--tinta); }
.distancias3d svg text.di3-num { font: 500 28px var(--mono); fill: var(--tinta-2); }
.distancias3d svg text.di3-med { fill: var(--principal); }
.distancias3d svg text.di3-dis { font-size: 38px; fill: var(--secundario); }
.distancias3d svg text.di3-area { font-size: 42px; font-weight: 700; }
.distancias3d svg text.di3-nota { font-size: 32px; }
.distancias3d svg.di3-planta { display: block; width: 100%; height: 100%; overflow: visible; }
.distancias3d svg.di3-planta text { text-anchor: middle; dominant-baseline: central; paint-order: stroke; stroke: var(--fondo); stroke-width: 6px; stroke-linejoin: round; }
.di3-planta .di3-piso { fill: color-mix(in srgb, var(--tinta) 6%, var(--fondo)); }
.di3-planta .di3-linea { stroke: color-mix(in srgb, var(--tinta) 22%, var(--fondo)); stroke-width: 2; }
.di3-planta .di3-recta { stroke: var(--tinta-2); stroke-width: 4; }
.di3-planta .di3-lamina { stroke: var(--principal); stroke-width: 26; opacity: .25; stroke-opacity: .25; }
.di3-planta .di3-plano { stroke: var(--principal); stroke-width: 5; }
.di3-planta .di3-esf { fill: var(--tinta); }
.di3-planta .di3-var { stroke: var(--secundario); stroke-width: 10; }
.di3-planta .di3-cel { fill: color-mix(in srgb, var(--secundario) 65%, var(--fondo)); }
.di3-planta .di3-barra { stroke: var(--secundario); stroke-width: 14; }
.di3-planta .di3-banda { fill: color-mix(in srgb, var(--secundario) 28%, var(--fondo)); stroke: var(--secundario); stroke-width: 3; }

/* \u2500\u2500 la bolsa de fichas (bolsa.js; 25 dic, Clase 11 de Estad\xEDstica PUJ 2027-1; en 3D y su respaldo SVG) \u2500\u2500 */
:where(figure.bolsa3d) { display: block; position: relative; margin: 0; width: 1060px; height: 700px; max-width: 100%; }
:where(.escenario) > .bolsa3d { width: 100%; height: 100%; }
.bolsa3d.tres > canvas { filter: none; }      /* su sombra es la del piso */
.bolsa3d svg text { font: 600 34px var(--sans); fill: var(--tinta); text-anchor: middle; dominant-baseline: central; opacity: 0; paint-order: stroke; stroke: var(--fondo); stroke-width: 6px; stroke-linejoin: round; }
.bolsa3d svg text.bo3-total { font-size: 76px; font-weight: 700; stroke: none; }
.bolsa3d svg text.bo3-fichas { font-size: 38px; stroke: none; }
.bolsa3d svg text.bo3-duda { font-size: 170px; font-weight: 700; fill: var(--secundario); stroke: none; }
.bolsa3d svg text.bo3-cifra { font-weight: 700; font-size: 46px; }
.bolsa3d svg text.bo3-cifra.bo3-param { font-size: 56px; }
.bolsa3d svg text.bo3-estad { fill: var(--principal); }
.bolsa3d svg text.bo3-param { fill: var(--secundario); }
.bolsa3d .bo3-marco { fill: none; stroke-width: 6; }
.bolsa3d .bo3-marco.bo3-estad { stroke: var(--principal); }
.bolsa3d .bo3-marco.bo3-param { stroke: var(--secundario); }
.bolsa3d svg.bo3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.bo3-plano { --bo3-osc: var(--tinta); --bo3-cla: color-mix(in srgb, var(--tinta) 20%, var(--fondo)); --bo3-borde: color-mix(in srgb, var(--tinta) 60%, var(--fondo)); --bo3-tela: color-mix(in srgb, var(--tinta) 13%, var(--fondo)); }
:root[data-tema="oscuro"] .bo3-plano { --bo3-osc: color-mix(in srgb, var(--tinta) 26%, var(--fondo)); --bo3-cla: color-mix(in srgb, var(--tinta) 85%, var(--fondo)); --bo3-tela: color-mix(in srgb, var(--tinta) 26%, var(--fondo)); }
.bo3-plano .bo3-sombra { fill: color-mix(in srgb, var(--tinta) 9%, var(--fondo)); }
.bo3-plano .bo3-tela { fill: var(--bo3-tela); stroke: var(--bo3-borde); stroke-width: 4; stroke-linejoin: round; }
.bo3-plano .bo3-dentro { fill: color-mix(in srgb, var(--tinta) var(--bo3-hueco, 22%), var(--fondo)); stroke: var(--bo3-borde); stroke-width: 4; stroke-linejoin: round; }
.bo3-plano .bo3-pliegue { fill: none; stroke: color-mix(in srgb, var(--tinta) 34%, var(--fondo)); stroke-width: 3; stroke-linecap: round; }
.bo3-plano .bo3-cordon { fill: none; stroke: color-mix(in srgb, var(--tinta) 72%, var(--fondo)); stroke-linecap: round; stroke-linejoin: round; }
.bo3-plano .bo3-nudo { fill: color-mix(in srgb, var(--tinta) 72%, var(--fondo)); }
.bo3-plano .bo3-osc > * { fill: var(--bo3-osc); }
.bo3-plano .bo3-cla > * { fill: var(--bo3-cla); }
.bo3-plano .bo3-f .bo3-cara, .bo3-plano .bo3-f .bo3-canto { stroke: var(--bo3-borde); stroke-width: 2; }
.bo3-plano .bo3-cla .bo3-canto { fill: color-mix(in srgb, var(--bo3-cla) 78%, var(--bo3-borde)); }
.bo3-plano .bo3-f .bo3-surco { fill: none; stroke: color-mix(in srgb, var(--bo3-borde) 70%, transparent); stroke-width: 2; }
.bo3-plano .bo3-f .bo3-aro { fill: var(--principal); }

/* \u2500\u2500 el tiro al blanco (diana.js; 26 dic, Clase 7 de Estad\xEDstica PUJ 2027-1; en 3D y su respaldo SVG) \u2500\u2500 */
:where(figure.diana3d) { display: flex; flex-direction: column; position: relative; margin: 0; width: 820px; height: 760px; }
.diana3d > .di3-escena { flex: 1; min-height: 0; position: relative; }
.diana3d > .di3-escena { cursor: crosshair; }
.diana3d svg text.di3-centro { font: 700 36px var(--sans); fill: var(--principal); text-anchor: middle; dominant-baseline: central; paint-order: stroke; stroke: var(--fondo); stroke-width: 9px; stroke-linejoin: round; }
.di3-barra { flex: none; display: flex; align-items: center; justify-content: center; gap: 20px; height: 66px; transition: opacity .3s; }
.di3-barra.di3-fuera { opacity: 0 !important; pointer-events: none; }
.di3-van { white-space: nowrap; font: 500 32px/1 var(--sans); color: var(--tinta-2); margin-right: 8px; }
#lienzo .di3-barra button { white-space: nowrap; margin: 0; padding: 9px 24px 11px; border: 2px solid var(--linea); border-radius: 999px; background: var(--fondo); color: var(--tinta); font: 500 32px/1.2 var(--sans); cursor: pointer; }
#lienzo .di3-barra button:is(:hover, :focus-visible):not(:disabled) { border-color: var(--principal); }
#lienzo .di3-barra button[hidden] { display: none; }
#lienzo .di3-barra button:disabled { opacity: .4; cursor: default; }
.di3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.di3-borde { fill: color-mix(in srgb, var(--tinta) 88%, var(--fondo)); }
.di3-marca { fill: #1C1A22; stroke: #fff; stroke-width: 5; } .di3-linea { stroke: var(--principal); stroke-width: 6; }
.di3-aro { fill: #fff; } .di3-punto { fill: var(--principal); } .di3-mira { fill: none; stroke: var(--principal); stroke-width: 5; }
:is(body.imprimir, body.desplazar) .di3-barra { display: none; }

/* \u2500\u2500 el balanc\xEDn: la media como centro de gravedad (balancin.js; 26 dic, Clase 7 de Estad\xEDstica PUJ 2027-1; en 3D y su respaldo SVG) \u2500\u2500 */
:where(figure.balancin3d) { display: block; position: relative; margin: 0; width: 960px; height: 440px; }
.balancin3d { display: flex; flex-direction: column; }
.balancin3d > .bl3-escena { flex: 1; min-height: 0; position: relative; width: 100%; cursor: ew-resize; touch-action: none; }
.balancin3d svg text { font: 600 30px var(--sans); fill: var(--tinta); text-anchor: middle; dominant-baseline: central; stroke: none; }
.balancin3d.balancin3d.balancin3d svg text { stroke: none; }
.balancin3d svg text.bl3-marca { font-weight: 500; font-size: 28px; }
.balancin3d svg text.bl3-valor { font-weight: 700; font-size: 38px; fill: #fff; }
.balancin3d svg text.bl3-cifra { font-weight: 700; font-size: 38px; fill: var(--sobre-principal, #fff); }
.balancin3d svg text.bl3-dist { font-weight: 700; font-size: 32px; }
.bl3-plano { display: block; width: 100%; height: 100%; overflow: visible; }
.bl3-apoyo { fill: var(--principal); } .bl3-cubo { fill: #2A2A33; } .bl3-tabla { fill: color-mix(in srgb, var(--tinta) 16%, var(--fondo)); }
.bl3-linea { stroke: var(--tinta); stroke-width: 7; }
.bl3-barra { flex: none; display: flex; justify-content: center; gap: 18px; height: 62px; align-items: center; }
#lienzo .bl3-barra button { white-space: nowrap; margin: 0; padding: 8px 24px 10px; border: 2px solid var(--linea); border-radius: 999px; background: var(--fondo); color: var(--tinta); font: 500 30px/1.2 var(--sans); cursor: pointer; }
#lienzo .bl3-barra button:is(:hover, :focus-visible) { border-color: var(--principal); }
:is(body.imprimir, body.desplazar) .bl3-barra { display: none; }
/* dos dianas juntas: la barra en dos renglones y el r\xF3tulo m\xE1s peque\xF1o */
.diana3d.compacta .di3-barra { flex-wrap: wrap; height: 112px; gap: 8px 14px; align-content: center; }
.diana3d.compacta .di3-van { flex-basis: 100%; text-align: center; margin: 0; font-size: 28px; } #lienzo .diana3d.compacta .di3-barra button { font-size: 27px; padding: 5px 18px 7px; }
#lienzo .diana3d.compacta .di3-barra button:disabled { display: none; }
.diana3d.compacta svg text.di3-centro { font-size: 32px; }
`;var qp=document.createElement("style");qp.id="motor-tres";qp.textContent=Wx;document.head.prepend(qp);var Xx=()=>{vx(),Mx(),Sx(),Ex(),Cx(),Nx(),Ox(),Bx(),Vx()};window.Motor&&window.Motor.componente?Xx():document.addEventListener("DOMContentLoaded",Xx);var sE={clamp:Tt,suave:fe,salida:Ae,mulberry32:Yn};return tv(rE);})();
