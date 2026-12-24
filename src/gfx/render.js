// 渲染管线：MSAA 场景 → AO → 辉光 → 调色（饱和度随“心气”变化、眼皮、困倦模糊）
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

// ── 分区光照：室内环境光与“灯/日”模式，由所有材质共享 ──
export const MAXZ = 7;
export const ZU = {
  uZMin: { value: Array.from({ length: MAXZ }, () => new THREE.Vector3(1, 1, 1)) }, uZMax: { value: Array.from({ length: MAXZ }, () => new THREE.Vector3(-1, -1, -1)) },
  uZLamp: { value: Array.from({ length: MAXZ }, () => new THREE.Vector4(0, 0, 0, 1)) }, // rgb 灯光环境, a 天光透入比例
  uZWin: { value: Array.from({ length: MAXZ }, () => new THREE.Vector4(0, 0, 0, 0)) }, // xyz 窗口方向, w 进深
  uLampZone: { value: -1 },
};
const ZPARS = `
uniform vec3 uZMin[${MAXZ}]; uniform vec3 uZMax[${MAXZ}]; uniform vec4 uZLamp[${MAXZ}]; uniform vec4 uZWin[${MAXZ}]; uniform float uLampZone;
float gLampMask=1.;
vec3 zoneIrr(vec3 wp, vec3 wn, vec3 irr){
  float hit=0.;
  for(int i=0;i<${MAXZ};i++){ vec3 a=uZMin[i],b=uZMax[i]; if(a.x>b.x) continue;
    vec3 q=wp+wn*.06; vec3 d=max(a-q,q-b); float o=max(d.x,max(d.y,d.z)); float k=1.-smoothstep(-.02,.04,o); if(k<=0.) continue;
    vec4 L=uZLamp[i],W=uZWin[i]; float win=1.; if(W.w>0.){ vec3 e=mix(a,b,step(0.,W.xyz)); float dist=dot((e-q)*W.xyz,vec3(1.)); win=exp(-max(dist,0.)/W.w)*(.55+.45*dot(wn,W.xyz)*.9+.1)+.16; }
    vec3 lamp=L.rgb*(.62+.38*wn.y)*(wn.y<-.5?1.25:1.); irr=mix(irr,irr*L.a*win+lamp,k); if(abs(float(i)-uLampZone)<.5) hit=max(hit,k); }
  if(uLampZone>-.5) gLampMask=hit; return irr; }
`;
export function zonePatch(s) {
  Object.assign(s.uniforms, ZU);
  s.fragmentShader = s.fragmentShader.replace('#include <lights_pars_begin>', '#include <lights_pars_begin>\n' + ZPARS)
    .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin
      .replace('IncidentLight directLight;', `IncidentLight directLight; vec3 zW=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition; vec3 zN=normalize((vec4(geometryNormal,0.)*viewMatrix).xyz); zoneIrr(zW,zN,vec3(0.));`)
      .replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gLampMask;')
      .replace('#if defined( RE_IndirectSpecular )', 'irradiance=zoneIrr(zW,zN,irradiance);\n#if defined( RE_IndirectSpecular )'));
}
export function zoneMat(m) { const p = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { p && p.call(m, s, r); zonePatch(s); }; const k = m.customProgramCacheKey?.bind(m); m.customProgramCacheKey = () => 'z' + (k ? k() : ''); return m; }

const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const q = (fs, u) => new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false }));

export class Renderer {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.SRGBColorSpace; r.info.autoReset = false;
    this.fx = { exposure: 1, sat: 1, lids: 1, blur: 0, vig: .35, grain: .035, fade: 0, flash: 0, aber: 0, tint: new THREE.Color(1, 1, 1), red: 0, ao: 1, bloom: .5, contrast: 1.04 };
    this.quality = 2; this.setQuality(2); this.t = 0; this._make();
  }
  setQuality(k) { this.quality = k; this.pr = Math.min(window.devicePixelRatio || 1, [.7, 1, 1.5, 2][k]); this.samples = [0, 2, 4, 4][k]; if (this.scene) this.resize(); }
  _make() {
    this.aoQ = q(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 uIP; uniform vec2 uR; uniform float uP1,uNear,uFar;
      vec3 P(vec2 u){ float d=texture2D(tD,u).x; vec4 p=uIP*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ float d0=texture2D(tD,vUv).x; if(d0>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=P(vUv); vec2 e=1./uR;
       vec3 r=P(vUv+vec2(e.x,0.))-p,l=p-P(vUv-vec2(e.x,0.)),t=P(vUv+vec2(0.,e.y))-p,b=p-P(vUv-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
       float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float R=.42, sr=clamp(R*uP1/-p.z,.004,.14), oc=0.; p+=n*.004*(-p.z)*.4;
       for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.,a=ph+float(i)*2.39996; vec2 o=vec2(cos(a),sin(a))*sr*f; o.x*=uR.y/uR.x; vec3 v=P(vUv+o)-p; float vv=dot(v,v),vn=dot(v,n); oc+=max(0.,vn/sqrt(vv+1e-5)-.08)*max(0.,1.-vv/(R*R)); }
       float ao=1.-oc/12.*2.3; gl_FragColor=vec4(clamp(ao,0.,1.),-p.z,0.,1.); }`, { tD: { value: null }, uIP: { value: new THREE.Matrix4() }, uR: { value: new THREE.Vector2() }, uP1: { value: 1 }, uNear: { value: .1 }, uFar: { value: 100 } });
    this.blurQ = q(`varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture2D(t,vUv); float s=c.x,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture2D(t,vUv+d*float(i)); float k=exp(-float(i*i)*.14)*max(0.,1.-abs(q.y-c.y)/(.02*c.y+.03)); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.,1.); }`, { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.downQ = q(`varying vec2 vUv; uniform sampler2D t; uniform vec2 e; uniform float first; vec3 S(vec2 o){ vec3 c=texture2D(t,vUv+o*e).rgb; if(first>.5){ c=min(c,vec3(30.)); } return c; }
      void main(){ vec3 c=S(vec2(0.))*4.+S(vec2(1.,1.))+S(vec2(-1.,1.))+S(vec2(1.,-1.))+S(vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`, { t: { value: null }, e: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.upQ = q(`varying vec2 vUv; uniform sampler2D t,b; uniform vec2 e; uniform float k; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) c+=texture2D(t,vUv+vec2(float(x),float(y))*e).rgb*(x==0?2.:1.)*(y==0?2.:1.); gl_FragColor=vec4(mix(texture2D(b,vUv).rgb,c/16.,k),1.); }`, { t: { value: null }, b: { value: null }, e: { value: new THREE.Vector2() }, k: { value: .6 } });
    this.finQ = q(`varying vec2 vUv; uniform sampler2D tS,tAO,tB,tB2; uniform float exposure,sat,lids,blur,vig,grain,fade,flash,aber,time,aspect,red,ao,bloom,contrast; uniform vec3 tint;
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 u=vUv,c=u-.5; vec3 s; if(aber>.001){ vec2 o=c*aber*.011; s=vec3(texture2D(tS,u+o).r,texture2D(tS,u).g,texture2D(tS,u-o).b); } else s=texture2D(tS,u).rgb;
        float a=mix(1.,texture2D(tAO,u).x,ao); s*=mix(vec3(a),vec3(a*a*.6+a*.4),.5)*vec3(1.)+vec3(.010,.004,.0)*(1.-a);
        vec3 b=texture2D(tB,u).rgb, b2=texture2D(tB2,u).rgb; s=mix(s,b2,clamp(blur,0.,1.)); s+=max(b-.75,0.)*bloom+b*bloom*.055;
        s*=exposure*tint; s=aces(s*1.45); float l=dot(s,vec3(.2126,.7152,.0722)); s=mix(vec3(l)*mix(vec3(.93,.98,1.06),vec3(1.),sat),s,sat*1.08);
        float v=length(c*vec2(aspect*.72,1.)); s*=1.-vig*smoothstep(.28,.95,v); s=mix(s,s*vec3(1.2,.42,.38),red*smoothstep(.15,.75,v));
        s=pow(max(s,0.),vec3(1./2.2)); s=mix(vec3(.46),s,contrast); s+=(h(u*vec2(1371.,991.)+fract(time))-.5)*grain;
        if(lids<.999){ float y=abs(c.y)*2., op=lids*1.28*(1.-c.x*c.x*1.25); float k=smoothstep(op-.16-.2*(1.-lids),op+.04,y); s=mix(s,vec3(.018,.008,.008),k); }
        s=mix(s,vec3(1.),flash); s*=1.-fade; gl_FragColor=vec4(s,1.); }`,
      Object.fromEntries(['tS', 'tAO', 'tB', 'tB2', 'exposure', 'sat', 'lids', 'blur', 'vig', 'grain', 'fade', 'flash', 'aber', 'time', 'aspect', 'red', 'ao', 'bloom', 'contrast', 'tint'].map(k => [k, { value: null }])));
  }
  attach(scene, cam) { this.scene = scene; this.cam = cam; this.resize(); }
  resize() {
    const w = innerWidth || 1280, h = innerHeight || 720, r = this.r; r.setPixelRatio(this.pr); r.setSize(w, h, false); const W = Math.max(2, Math.floor(w * this.pr)), H = Math.max(2, Math.floor(h * this.pr)); this.W = W; this.H = H;
    if (this.cam) { this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
    for (const t of this.rts || []) t.dispose(); const o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const dt = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); this.main = new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: this.samples, depthTexture: dt });
    const aw = W >> 1, ah = H >> 1; this.ao1 = new THREE.WebGLRenderTarget(aw, ah, o); this.ao2 = new THREE.WebGLRenderTarget(aw, ah, o); this.mips = []; let a = W, b = H; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push([new THREE.WebGLRenderTarget(a, b, o), new THREE.WebGLRenderTarget(a, b, o)]); }
    this.rts = [this.main, this.ao1, this.ao2, ...this.mips.flat()];
  }
  render(dt) {
    const r = this.r, f = this.fx, cam = this.cam; this.t += dt; r.info.reset(); r.setRenderTarget(this.main); r.render(this.scene, cam);
    const go = (Q, u, rt) => { for (const k in u) Q.material.uniforms[k].value = u[k]; r.setRenderTarget(rt); Q.render(r); };
    const V = (x, y) => new THREE.Vector2(x, y);
    if (this.quality > 0) {
      go(this.aoQ, { tD: this.main.depthTexture, uIP: cam.projectionMatrixInverse, uR: V(this.ao1.width, this.ao1.height), uP1: cam.projectionMatrix.elements[5] * .5 }, this.ao1);
      go(this.blurQ, { t: this.ao1.texture, d: V(1 / this.ao1.width, 0) }, this.ao2); go(this.blurQ, { t: this.ao2.texture, d: V(0, 1 / this.ao1.height) }, this.ao1);
    }
    let src = this.main; this.mips.forEach(([d], i) => { go(this.downQ, { t: src.texture, e: V(1 / src.width, 1 / src.height), first: i ? 0 : 1 }, d); src = d; });
    let up = this.mips[5][0]; for (let i = 4; i >= 0; i--) { const [d, u] = this.mips[i]; go(this.upQ, { t: up.texture, b: d.texture, e: V(1 / up.width, 1 / up.height), k: .62 }, u); up = u; }
    const b = f.blur; go(this.finQ, { tS: this.main.texture, tAO: this.ao1.texture, tB: this.mips[0][1].texture, tB2: b > .5 ? this.mips[2][1].texture : this.mips[1][1].texture, ...f, ao: this.quality > 0 ? f.ao : 0, time: this.t, aspect: this.W / this.H }, null);
  }
}
