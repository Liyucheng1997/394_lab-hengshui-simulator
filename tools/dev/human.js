import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Crowd, OUTFIT, EXPR, PART } from '../../src/gfx/crowd.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement); r.shadowMap.enabled = true; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .9;
const s = new THREE.Scene(); s.background = new THREE.Color('#8fa2b5'); s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment()).texture; s.environmentIntensity = .5;
const d = new THREE.DirectionalLight('#fff1dd', 3); d.position.set(3, 5, 5); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = .02; Object.assign(d.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.add(d);
const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#777' })); f.receiveShadow = true; s.add(f);
const cam = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, .05, 100);
const t0 = performance.now(); const c = new Crowd(s);
(async () => {
  await c.build(); window.genMs = performance.now() - t0; window.tris = c.meshes.map(m => m.map(x => x.geometry.index.count / 3));
  const desks = new THREE.Group(); s.add(desks); for (let i = -2; i <= 2; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .03, .42), new THREE.MeshStandardMaterial({ color: '#b98a55' })); m.position.set(0, .745, .43); const g = new THREE.Group(); g.position.x = i; g.rotation.y = .9; g.add(m); desks.add(g); m.castShadow = m.receiveShadow = true; }
  window.shot = (agents, p, t, fov = 35, time = .2) => { desks.visible = agents[0].clip.startsWith('sit'); c.agents = []; for (const a of agents) { if (a.outfit && isNaN(a.outfit)) a.outfit = OUTFIT[a.outfit]; if (a.expr && isNaN(a.expr)) a.expr = EXPR[a.expr]; const g = c.add({ lod: 0, seed: .3, ...a }); g.t = a.t ?? time; } cam.fov = fov; cam.updateProjectionMatrix(); cam.position.set(...p); cam.lookAt(...t); cam.updateMatrixWorld(); c.update(0, cam); r.render(s, cam); return r.info.render.triangles; };
  window.ready = 1;
})();
