// GPU 实例化人群：骨骼纹理蒙皮 + 休息姿势空间着色
import * as THREE from 'three';
import { buildBody, NB, PART } from './human.js';
import { buildClipTexture } from './clips.js';
import { buildFaceAtlas, EXPR, FACE_ROWS } from './faces.js';
import { clamp, damp, dampAngle } from '../util.js';
export { PART, EXPR };
export const OUTFIT = { STUDENT: 0, TEACHER: 1, SUIT: 2, FLORAL: 3, COOK: 4, MOM: 5, DAD: 6, SUMMER: 7, WARM: 8 };

const VERT_PARS = `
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
}`;
const FRAG_PARS = `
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
    vec2 cell=(vec2(ex,${(FACE_ROWS - 1).toFixed(1)}-row)+uv)/vec2(8.,${FACE_ROWS.toFixed(1)}); vec3 t=textureGrad(uFace,cell,dFdx(uv)/vec2(8.,${FACE_ROWS.toFixed(1)}),dFdy(uv)/vec2(8.,${FACE_ROWS.toFixed(1)})).rgb; float fade=smoothstep(.012,.035,p.z); t=mix(vec3(.5),t,fade);
    vec3 s=sqrt(c); s=mix(2.*s*t,1.-2.*(1.-s)*(1.-t),step(.502,t)); c=s*s; if(t.r<.2) cRough=.18; } } }
 else if(m<5.5){ vec3 h=mix(vec3(.013,.011,.011),vec3(.045,.03,.022),vC.y); if(of>.5&&of<6.5) h=mix(h,vec3(.16),.22+.25*hs2(floor(p.xz*600.))); float an=atan(p.x,p.z+.02); c=h*(.75+.6*pow(.5+.5*sin(an*70.+p.y*22.),2.)); cRough=.46; }
 else if(m<6.5){ c=vec3(.018); cRough=.3; }
 else if(m<7.5){ c=vC.z<.33?vec3(.10,.22,.42):vC.z<.66?vec3(.55,.12,.10):vec3(.16,.36,.22); c=mix(c,vec3(.85),step(abs(p.x+.0),.0)); cRough=.6; }
 else if(m<8.5){ c=vec3(.03,.03,.035); cRough=.3; }
 else { c=vec3(.86); }
 return c; }`;

function patch(mat, U, frag) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS);
    if (frag) {
      s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 cp=position; vec3 objectNormal=normal; crowdSkin(cp,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=cp;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PARS).replace('#include <color_fragment>', 'diffuseColor.rgb=crowdColor();')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=cRough;')
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n if(gSkin>.5){ float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.30,.10,.06)*fr*.35; reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,reflectedLight.directDiffuse*vec3(1.06,.97,.93),.7);} else { float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); reflectedLight.indirectDiffuse*=1.+fr*.6; }');
    } else s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 cp=position; vec3 cn=normal; crowdSkin(cp,cn); vec3 transformed=cp;');
  };
  mat.customProgramCacheKey = () => 'crowd' + (frag ? 'f' : 'd');
  return mat;
}
const KINDS = ['boy', 'girl', 'man', 'woman'], CAP = { 0: [40, 420, 2200], 1: [40, 420, 2200], 2: [6, 12, 40], 3: [6, 12, 40] };

export class Crowd {
  constructor(scene) {
    this.agents = []; this.time = 0; this.lodScale = 1; this.hidden = new Set();
    const { tex, info } = buildClipTexture(); this.info = info; this.U = { uBones: { value: tex }, uFace: { value: buildFaceAtlas() }, uTime: { value: 0 }, uFaceless: { value: 0 } };
    this.mat = patch(new THREE.MeshStandardMaterial({ envMapIntensity: .6 }), this.U, true); this.depth = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), this.U, false);
    this.root = new THREE.Group(); scene.add(this.root); this.meshes = [];
  }
  async build(progress) {
    for (let k = 0; k < 4; k++) { this.meshes[k] = []; for (let l = 0; l < 3; l++) {
      const g = buildBody(KINDS[k], l).clone(), n = CAP[k][l], m = new THREE.InstancedMesh(g, this.mat, n); m.customDepthMaterial = this.depth; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.count = 0;
      for (const a of ['iA', 'iB', 'iC']) { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(a, b); }
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.root.add(m); this.meshes[k][l] = m; progress && await progress((k * 3 + l + 1) / 12);
    } }
  }
  add(o) {
    const seed = o.seed ?? Math.random(), girl = o.kind === 'girl', r = k => { const v = Math.sin(seed * 991.7 + k * 37.1) * 43758.5; return v - Math.floor(v); };
    const a = Object.assign({ kind: 'boy', x: 0, y: 0, z: 0, ry: 0, s: .955 + r(1) * .075, w: .96 + r(2) * .1, clip: 'idle', t: r(3), rate: 1, prev: null, blend: 0, yaw: 0, pitch: 0, tyaw: 0, tpitch: 0, expr: EXPR.OPEN, row: girl ? 3 + (r(4) > .5 ? 1 : 0) : Math.floor(r(4) * 3), parts: r(5) < .42 ? PART.GLASSES : 0, outfit: OUTFIT.STUDENT, skin: r(6) * .55, hair: r(7), zone: '', lod: -1, visible: true, seed }, o);
    if (a.kind === 'girl') a.s *= .955; if (a.kind === 'man' || a.kind === 'woman') a.row = 5; a.k = KINDS.indexOf(a.kind); this.agents.push(a); return a;
  }
  remove(a) { const i = this.agents.indexOf(a); if (i >= 0) this.agents.splice(i, 1); }
  clear(zone) { this.agents = this.agents.filter(a => a.zone !== zone); }
  play(a, clip, fade = .3, t) { if (a.clip === clip) return; a.prev = a.clip; a.pt = a.t; a.blend = 1; a.fade = fade; a.clip = clip; a.t = t ?? a.seed; }
  update(dt, cam) {
    this.time += dt; this.U.uTime.value = this.time; const cnt = KINDS.map(() => [0, 0, 0]), cx = cam.position.x, cy = cam.position.y, cz = cam.position.z, e = cam.matrixWorld.elements, fx = -e[8], fz = -e[10], fl = Math.hypot(fx, fz) || 1, L = this.lodScale * (this.agents.length > 600 ? .72 : 1);
    for (const a of this.agents) {
      if (!a.visible || this.hidden.has(a.zone)) continue;
      const inf = this.info[a.clip]; a.t += dt * a.rate / inf.d; if (a.t >= 1 || a.t < 0) a.t -= Math.floor(a.t);
      if (a.blend > 0) a.blend = Math.max(0, a.blend - dt / a.fade);
      a.yaw = damp(a.yaw, a.tyaw, 7, dt); a.pitch = damp(a.pitch, a.tpitch, 7, dt);
      const dx = a.x - cx, dz = a.z - cz, d2 = dx * dx + dz * dz + (a.y - cy) ** 2;
      if (d2 > 144 && (dx * fx + dz * fz) / fl < -8) continue;
      let l = a.lod >= 0 ? a.lod : d2 < 10 * L * L ? 0 : d2 < 190 * L * L ? 1 : 2; const c = cnt[a.k]; while (l < 2 && c[l] >= CAP[a.k][l]) l++; if (c[l] >= CAP[a.k][l]) continue;
      const i = c[l]++, m = this.meshes[a.k][l], M = m.instanceMatrix.array, o = i * 16, s = a.s, w = s * a.w, co = Math.cos(a.ry), si = Math.sin(a.ry), tl = a.tilt || 0;
      M[o] = co * w; M[o + 1] = 0; M[o + 2] = -si * w; M[o + 3] = 0; M[o + 4] = si * tl * s; M[o + 5] = s; M[o + 6] = co * tl * s; M[o + 7] = 0; M[o + 8] = si * w; M[o + 9] = 0; M[o + 10] = co * w; M[o + 11] = 0; M[o + 12] = a.x; M[o + 13] = a.y; M[o + 14] = a.z; M[o + 15] = 1;
      const g = m.geometry.attributes, q = i * 4, A = g.iA.array, B = g.iB.array, C = g.iC.array;
      A[q] = inf.start + a.t * inf.n; if (a.blend > 0) { const p = this.info[a.prev]; A[q + 1] = p.start + a.pt * p.n; } A[q + 2] = a.blend * a.blend * (3 - 2 * a.blend); A[q + 3] = a.yaw;
      B[q] = a.pitch; B[q + 1] = a.row * 8 + a.expr; B[q + 2] = a.parts; B[q + 3] = a.outfit; C[q] = a.skin; C[q + 1] = a.hair; C[q + 2] = a.seed; C[q + 3] = 0;
    }
    for (let k = 0; k < 4; k++) for (let l = 0; l < 3; l++) { const m = this.meshes[k][l]; if (!m) continue; m.count = cnt[k][l]; m.visible = m.count > 0; if (m.count) for (const b of [m.instanceMatrix, m.geometry.attributes.iA, m.geometry.attributes.iB, m.geometry.attributes.iC]) { b.clearUpdateRanges(); b.addUpdateRange(0, m.count * b.itemSize); b.needsUpdate = true; } }
  }
}
// 简单转头：让 a 看向世界坐标点
export function lookAt(a, x, y, z, max = 1.15) { let d = Math.atan2(x - a.x, z - a.z) - a.ry; d = Math.atan2(Math.sin(d), Math.cos(d)); a.tyaw = clamp(d, -max, max); const h = Math.hypot(x - a.x, z - a.z); a.tpitch = clamp(-Math.atan2(y - (a.y + (a.eye || 1.6)), h), -.5, .6); }
export function noLook(a) { a.tyaw = 0; a.tpitch = 0; }
