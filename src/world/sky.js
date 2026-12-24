import * as THREE from 'three';
import { clamp, lerp, smooth } from '../util.js';
const H = h => new THREE.Color(h);
// 时刻（分钟）关键帧： 天顶 / 地平 / 太阳色 / 太阳强度 / 天光强度 / 曝光 / 太阳高度(度) / 方位
const K = [
  [0, '#070d1c', '#141f38', '#8fa8d8', .34, .34, 1.25, 38, 150], [300, '#081022', '#1a2748', '#8fa8d8', .34, .34, 1.25, 30, 150], [335, '#0d1a38', '#4a4a66', '#9fb2dc', .20, .30, 1.2, 25, 150],
  [350, '#1c3568', '#c9795a', '#ff9a5a', .5, .5, 1.1, 5, 100], [372, '#3a62a0', '#f0ae7c', '#ffb072', 2.1, .85, 1.0, 9, 102], [420, '#3f78c0', '#dfd3c0', '#ffd9a8', 3.2, 1.05, .95, 20, 112], [540, '#3b7ccb', '#c4d8e6', '#fff0d6', 3.8, 1.15, .9, 42, 135], [735, '#3676c9', '#bcd5e8', '#fff6e6', 4.1, 1.2, .88, 62, 185],
  [960, '#3f7ac4', '#cddbe2', '#ffeac6', 3.7, 1.1, .92, 36, 238], [1050, '#4a6fae', '#f2c48e', '#ffb866', 2.8, .9, .98, 13, 256], [1092, '#3a4f8e', '#f08a5c', '#ff7a42', 1.5, .62, 1.05, 4, 262], [1118, '#1b2a58', '#8c5a72', '#b98aa8', .3, .36, 1.15, 14, 150], [1150, '#0c1630', '#2a3658', '#8fa8d8', .34, .36, 1.25, 30, 150], [1440, '#070d1c', '#141f38', '#8fa8d8', .34, .34, 1.25, 38, 150]];
export class Sky {
  constructor(scene, R) {
    this.scene = scene; this.R = R; this.min = 720; this.weather = 'clear'; this.season = 'summer';
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.normalBias = .035; this.sun.shadow.bias = -.0002; this.sun.shadow.radius = 2.2; scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(this.hemi); scene.fog = new THREE.FogExp2('#ccd', .003);
    this.U = { zen: { value: H('#000') }, hor: { value: H('#000') }, sunC: { value: H('#fff') }, sunD: { value: new THREE.Vector3(0, 1, 0) }, stars: { value: 0 }, t: { value: 0 }, cloud: { value: .45 }, glow: { value: 1 } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.U, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 zen,hor,sunC,sunD; uniform float stars,t,cloud,glow; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+17.; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); float k=pow(1.-y,3.2); vec3 c=mix(zen,hor,k); float s=max(dot(v,sunD),0.); c+=sunC*(pow(s,6.)*.10*k+pow(s,60.)*.22+smoothstep(.99955,.9998,s)*9.)*glow;
       if(v.y>.0){ vec2 q=v.xz/(v.y+.12); float f=fb(q*1.05+t*.006); float m=smoothstep(1.-cloud,1.35-cloud*.55,f+.18); float li=fb(q*1.05+t*.006+sunD.xz*.10); vec3 cc=mix(hor*1.05+sunC*.12*glow,zen*1.25+hor*.35,clamp((li-f)*3.+.45,0.,1.)); c=mix(c,cc,m*smoothstep(0.,.22,v.y)*.85);
        if(stars>.01){ vec2 g=vec2(atan(v.x,v.z)*90.,v.y*130.); vec2 i=floor(g); float r=h(i); vec2 o=vec2(h(i+3.),h(i+7.))*.6+.2; float st=step(.972,r)*smoothstep(.22,.0,length(fract(g)-o)); c+=st*stars*(1.-m)*(.6+.4*sin(t*2.+r*90.))*vec3(.9,.95,1.1)*(r-.968)*22.*smoothstep(.02,.3,v.y);} }
       gl_FragColor=vec4(c,1.); }` })); this.dome.frustumCulled = false; this.dome.renderOrder = -10; scene.add(this.dome);
    this.envScene = new THREE.Scene(); this.pm = new THREE.PMREMGenerator(R.r); this.lamp = null; this.focus = new THREE.Vector3(); this.range = 40;
    this.fallN = 0; this._weather(scene);
  }
  _weather(scene) {
    const n = 5200, g = new THREE.InstancedBufferGeometry(), b = new THREE.PlaneGeometry(1, 1); g.index = b.index; g.attributes.position = b.attributes.position; g.attributes.uv = b.attributes.uv; const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('s', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = 0;
    this.pU = { t: { value: 0 }, c: { value: new THREE.Vector3() }, mode: { value: 0 }, light: { value: H('#fff') }, lo: { value: new THREE.Vector3(1, 1, 1) }, hi: { value: new THREE.Vector3(-1, -1, -1) } };
    this.fall = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.pU, vertexShader: `attribute vec4 s; uniform float t,mode; uniform vec3 c,lo,hi; varying vec2 u; varying float a; void main(){ u=uv; vec3 B=vec3(44.,22.,44.); float sp=mode<.5?1.3+s.w:mode<1.5?17.+4.*s.w:.75+.5*s.w; vec3 p=s.xyz*B; p.y-=t*sp; p.x+=mode<1.5?t*.5:t*1.1; if(mode<.5||mode>1.5){ p.x+=sin(t*(.6+s.w)+s.x*40.)*.5; p.z+=cos(t*(.5+s.y)+s.w*40.)*.5; } p=mod(p-c,B)-B*.5+c; float z=mode<.5?.03+.05*s.w:mode<1.5?.006:.034+.02*s.w; vec4 v=viewMatrix*vec4(p,1.);
      if(mode<1.5) v.xy+=position.xy*(mode<.5?vec2(z):vec2(z,.55)); else { float r=t*(1.5+s.w*2.)+s.x*20.; vec2 q=position.xy*z*vec2(1.,.75); q=mat2(cos(r),sin(r),-sin(r),cos(r))*q; v.xy+=q*vec2(1.,abs(cos(r*.7))*.8+.2); } a=smoothstep(22.,10.,length(p-c)); if(p.y<.02||(all(greaterThan(p,lo))&&all(lessThan(p,hi)))) a=0.; gl_Position=projectionMatrix*v; if(a<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: `uniform float mode; uniform vec3 light; varying vec2 u; varying float a; void main(){ float r=length(u-.5)*2.; float k=mode<.5?smoothstep(1.,.1,r)*.9:mode<1.5?.20*smoothstep(1.,.0,abs(u.y-.5)*2.):smoothstep(1.,.85,r+.25*u.y); vec3 c=mode<1.5?vec3(1.):mix(vec3(1.,.72,.80),vec3(1.,.90,.93),u.y); gl_FragColor=vec4(c*light,k*a); }` })); this.fall.frustumCulled = false; this.fall.renderOrder = 5; scene.add(this.fall);
  }
  // 室内灯模式：lamp={y,x,z,w,d,color,I,zone}
  set(min, { weather, season, lamp } = {}) { this.min = min; if (weather) this.weather = weather; if (season) this.season = season; if (lamp !== undefined) this.lamp = lamp; this.apply(); this.bakeEnv(); }
  apply() {
    const m = this.min % 1440; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= m) i++; const a = K[i], b = K[i + 1], t = clamp((m - a[0]) / (b[0] - a[0])), L = (j) => lerp(a[j], b[j], t), C = j => H(a[j]).lerp(H(b[j]), t);
    const zen = C(1), hor = C(2), sc = C(3); let si = L(4), hi = L(5), ex = L(6); const day = smooth(.38, .9, hi), w = this.weather;
    const grey = (c, k, m2 = 1) => { const l = (c.r + c.g + c.b) / 3 * m2; c.lerp(new THREE.Color(l * .96, l, l * 1.05), k); };
    let cl = .45, fog = .0032, glow = 1; if (w === 'overcast' || w === 'snow') { grey(zen, .85, 1.25); grey(hor, .8, .95); zen.lerp(hor, .5); si *= .12; hi *= 1.15; cl = .85; fog = w === 'snow' ? .013 : .006; glow = .12; } if (w === 'haze') { zen.lerp(hor, .55); grey(zen, .25); si *= .6; fog = .009; cl = .3; } if (w === 'rain') { grey(zen, .85, .8); grey(hor, .85, .75); zen.lerp(hor, .4); si *= .06; hi *= .8; fog = .011; cl = .95; glow = .05; }
    this.day = day; this.expo = ex; this.U.zen.value.copy(zen); this.U.hor.value.copy(hor); this.U.sunC.value.copy(sc).multiplyScalar(si > .35 ? 1 : .25); this.U.cloud.value = cl; this.U.glow.value = glow; this.U.stars.value = w === 'clear' ? 1 - smooth(.36, .6, hi) : 0;
    const el = L(7) * Math.PI / 180, az = L(8) * Math.PI / 180; const d = this.dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); this.U.sunD.value.copy(d); // 方位 0=北(-z) 90=东(+x)
    this.scene.fog.color.copy(hor).lerp(zen, .25); this.scene.fog.density = fog; this.hemi.color.copy(zen).lerp(hor, .45).lerp(H('#fff'), .25); this.hemi.groundColor.copy(hor).lerp(H(this.season === 'winter' && w === 'snow' ? '#dfe6ee' : '#6d6455'), .7).multiplyScalar(.75); this.hemi.intensity = hi * 1.5; this.sunColor = sc; this.sunI = si;
    this.pU.light.value.copy(hor).lerp(H('#fff'), .5).multiplyScalar(lerp(1.5, 1, day));
  }
  bakeEnv() { const s = this.envScene; const d = this.dome.clone(); d.frustumCulled = false; s.clear(); s.add(d); const g = this.envG ||= new THREE.Mesh(new THREE.CircleGeometry(400, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial()); g.material.color.copy(this.hemi.groundColor).multiplyScalar(.6); g.position.y = -3; s.add(g); const old = this.env; this.env = this.pm.fromScene(s, .02, .1, 1000); this.scene.environment = this.env.texture; this.scene.environmentIntensity = .30; old && old.dispose(); }
  setFall(mode, n = 5200) { this.pU.mode.value = { snow: 0, rain: 1, petal: 2 }[mode] || 0; this.fall.geometry.instanceCount = mode ? n : 0; }
  update(dt, cam) {
    this.U.t.value += dt; this.pU.t.value += dt; this.pU.c.value.copy(cam.position); const s = this.sun, L = this.lamp, r = this.range;
    if (L) { s.position.set(L.x + .6, L.y, L.z + .4); s.target.position.set(L.x, L.y - 4, L.z); s.color.set(L.color || '#eef4ff'); s.intensity = L.I; const c = s.shadow.camera; if (c.top !== L.d) { c.left = -L.w; c.right = L.w; c.top = L.d; c.bottom = -L.d; c.near = .01; c.far = L.y - (L.floor || 0) + .6; c.updateProjectionMatrix(); } s.shadow.radius = 5; }
    else { const f = this.focus.copy(cam.position); const e = cam.matrixWorld.elements; f.x -= e[8] * r * .55; f.z -= e[10] * r * .55; const tx = r * 2 / 2048 * 4; f.x = Math.round(f.x / tx) * tx; f.z = Math.round(f.z / tx) * tx; f.y = 0; s.position.copy(f).addScaledVector(this.dir, 140); s.target.position.copy(f); s.color.copy(this.sunColor); s.intensity = this.sunI; const c = s.shadow.camera; if (c.right !== r || c.far !== 320) { c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 320; c.updateProjectionMatrix(); } s.shadow.radius = 2; }
    s.target.updateMatrixWorld();
  }
}
