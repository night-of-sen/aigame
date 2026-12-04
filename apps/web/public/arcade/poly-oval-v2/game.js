import * as THREE from "./engine.js";
import { GLTFLoader, RGBELoader, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass, MeshoptDecoder } from "./engine.js";

const R = 80;
const HALF = 6.4;
const TAU = Math.PI * 2;
const LAPS = 3;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = Math.min(innerWidth, innerHeight) < 760;
const yTrack = (t) => Math.sin(t * 2) * 1.15;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(mobile ? 1 : Math.min(devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.82;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xb7c6d4, 0.0024);
const camera = new THREE.PerspectiveCamera(mobile ? 68 : 56, innerWidth / innerHeight, 0.2, 600);
const baseFov = camera.fov;

scene.add(new THREE.HemisphereLight(0xd7e6f5, 0x3d4a32, 0.35));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
sun.position.set(48, 70, 26);
sun.castShadow = true;
sun.shadow.mapSize.set(mobile ? 512 : 1024, mobile ? 512 : 1024);
sun.shadow.camera.near = 10;
sun.shadow.camera.far = 220;
sun.shadow.camera.left = -70;
sun.shadow.camera.right = 70;
sun.shadow.camera.top = 70;
sun.shadow.camera.bottom = -70;
sun.shadow.bias = -0.0004;
scene.add(sun);

function canvasTex(draw, w, h, repeat = false) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
function photo(url, rx, ry) {
  const t = new THREE.TextureLoader().load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = mobile ? 2 : 8;
  return t;
}

const asphalt = photo("assets/asphalt.jpg", 2, 1);
const grass = photo("assets/grass.jpg", 48, 48);
const gravel = photo("assets/gravel.jpg", 6, 6);
const kerb = canvasTex((g, w, h) => {
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? "#e10600" : "#f7f7f7";
    g.fillRect(0, i * h / 16, w, h / 16 + 1);
  }
}, 32, 256, true);
kerb.repeat.set(1, 24);
const fence = canvasTex((g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.strokeStyle = "rgba(210,214,220,.85)";
  g.lineWidth = 2;
  for (let x = 0; x <= w; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
}, 128, 64, true);
const crowd = canvasTex((g, w, h) => {
  g.fillStyle = "#2a3038"; g.fillRect(0, 0, w, h);
  for (let row = 0; row < 8; row++) {
    g.fillStyle = row % 2 ? "#3a414c" : "#4a342c";
    g.fillRect(0, row * h / 8, w, h / 8);
    for (let i = 0; i < 70; i++) {
      const x = (i * 17 + row * 9) % w;
      const y = row * h / 8 + 4;
      g.fillStyle = ["#d8b08c", "#8d5a3c", "#f0d2b0", "#6b3a2a", "#c49a78"][(i + row) % 5];
      g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
      g.fillStyle = ["#e23b3b", "#1d4ed8", "#f4f4f5", "#f0b429", "#111827", "#059669"][(i * 3 + row) % 6];
      g.fillRect(x - 3, y + 2, 6, 6);
    }
  }
}, 512, 128, true);
const smokeTex = canvasTex((g, w) => {
  const grd = g.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2);
  grd.addColorStop(0, "rgba(255,255,255,.7)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd; g.fillRect(0, 0, w, w);
}, 64, 64);

function ribbon(radius, width, lift, material) {
  const seg = 220;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg * TAU;
    const y = yTrack(t) + lift;
    const c = Math.cos(t), s = Math.sin(t);
    pos.push(c * (radius - width / 2), y, s * (radius - width / 2), c * (radius + width / 2), y, s * (radius + width / 2));
    uv.push(0, i / 3, 1, i / 3);
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  return mesh;
}

const ground = new THREE.Mesh(new THREE.CircleGeometry(260, 80), new THREE.MeshStandardMaterial({ map: grass, color: 0xc6e39a, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
scene.add(ribbon(R, 16, -0.04, new THREE.MeshStandardMaterial({ map: gravel, roughness: 1 })));
scene.add(ribbon(R, HALF * 2, 0.02, new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.9, metalness: 0.02 })));
scene.add(ribbon(R - HALF - 0.35, 0.85, 0.05, new THREE.MeshStandardMaterial({ map: kerb, roughness: 0.6 })));
scene.add(ribbon(R + HALF + 0.35, 0.85, 0.05, new THREE.MeshStandardMaterial({ map: kerb, roughness: 0.6 })));
scene.add(ribbon(R + 10.5, 0.15, 0.4, new THREE.MeshStandardMaterial({ map: fence, transparent: true, side: THREE.DoubleSide, roughness: 0.4, depthWrite: false })));
const line = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, HALF * 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }));
line.position.set(R, yTrack(0) + 0.05, 0);
line.rotation.y = Math.PI / 2;
scene.add(line);

for (let i = 0; i < 5; i++) {
  const hill = new THREE.Mesh(new THREE.SphereGeometry(28 + i * 6, 24, 16), new THREE.MeshStandardMaterial({ map: grass, color: 0x8fb86a, roughness: 1 }));
  hill.scale.y = 0.35;
  const t = i / 5 * TAU;
  hill.position.set(Math.cos(t) * 190, -6, Math.sin(t) * 190);
  scene.add(hill);
}

const rubber = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.95 });
const tyre = new THREE.InstancedMesh(new THREE.TorusGeometry(0.46, 0.2, 8, 14), rubber, 28 * 4);
tyre.castShadow = true;
const dummy = new THREE.Object3D();
let n = 0;
for (let i = 0; i < 28; i++) {
  const t = i / 28 * TAU;
  for (let k = 0; k < 4; k++) {
    dummy.position.set(Math.cos(t) * (R + 8.2), yTrack(t) + 0.4 + k * 0.34, Math.sin(t) * (R + 8.2));
    dummy.rotation.set(0, -t, Math.PI / 2);
    dummy.updateMatrix();
    tyre.setMatrixAt(n++, dummy.matrix);
  }
}
scene.add(tyre);

function board(title, color) {
  const tex = canvasTex((g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff";
    g.font = "700 54px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(title, w / 2, h / 2);
  }, 512, 160);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 2.3), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }));
  return mesh;
}
["NOVA FUEL", "LUMEN", "NORTHLINE", "VIVID", "APEX OIL", "CIRCUIT"].forEach((name, i) => {
  const t = 0.45 + i * 0.95;
  const mesh = board(name, ["#111827", "#7f1d1d", "#1e3a8a", "#3f6212", "#9a3412", "#0f172a"][i]);
  mesh.position.set(Math.cos(t) * (R + 12.5), yTrack(t) + 2.4, Math.sin(t) * (R + 12.5));
  mesh.lookAt(0, mesh.position.y, 0);
  scene.add(mesh);
});

function grandstand(t) {
  const g = new THREE.Group();
  const concrete = new THREE.MeshStandardMaterial({ color: 0xc8cdd4, roughness: 0.8 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(16, 1.2, 6), concrete);
  base.position.y = 0.6;
  g.add(base);
  for (let row = 0; row < 6; row++) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(15, 0.7, 1.1), new THREE.MeshStandardMaterial({ map: crowd, roughness: 0.7 }));
    seat.position.set(0, 1.3 + row * 0.7, -1.6 + row * 0.55);
    g.add(seat);
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.25, 6.4), new THREE.MeshStandardMaterial({ color: 0x2a313c, roughness: 0.5, metalness: 0.2 }));
  roof.position.y = 5.6;
  g.add(roof);
  g.position.set(Math.cos(t) * (R + 16), yTrack(t), Math.sin(t) * (R + 16));
  g.rotation.y = -t - Math.PI / 2;
  scene.add(g);
}
[1.1, 2.15, 4.3].forEach(grandstand);

const pit = new THREE.Group();
const pitMat = new THREE.MeshStandardMaterial({ color: 0xd5d8de, roughness: 0.75 });
const pitWall = new THREE.Mesh(new THREE.BoxGeometry(22, 4.2, 6), pitMat);
pitWall.position.y = 2.1;
pit.add(pitWall);
for (let i = 0; i < 4; i++) {
  const door = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.6, 0.2), new THREE.MeshStandardMaterial({ color: 0x1b2430, roughness: 0.4, metalness: 0.2 }));
  door.position.set(-7.5 + i * 5, 1.5, 3.05);
  pit.add(door);
}
const pitSign = board("PIT LANE", "#111827");
pitSign.scale.set(0.7, 0.7, 0.7);
pitSign.position.set(0, 4.8, 3.2);
pit.add(pitSign);
pit.position.set(Math.cos(Math.PI) * (R + 18), yTrack(Math.PI), Math.sin(Math.PI) * (R + 18));
pit.rotation.y = -Math.PI - Math.PI / 2;
scene.add(pit);

const treeMat = new THREE.MeshStandardMaterial({
  map: canvasTex((g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#5a3b24";
    g.fillRect(w / 2 - 10, h * 0.45, 20, h * 0.55);
    for (let i = 0; i < 18; i++) {
      g.fillStyle = ["#1f6b32", "#2f8a3e", "#14532d", "#3f9d4a"][i % 4];
      g.beginPath();
      g.ellipse(w / 2 + Math.sin(i) * 40, h * 0.32 + (i % 5) * 16, 46 - (i % 3) * 6, 28, i, 0, 7);
      g.fill();
    }
  }, 256, 256),
  transparent: true,
  alphaTest: 0.3,
  roughness: 1,
  side: THREE.DoubleSide
});
for (let i = 0; i < 18; i++) {
  const clump = new THREE.Group();
  for (const yaw of [0, Math.PI / 2]) {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(7, 10), treeMat);
    plane.rotation.y = yaw;
    plane.position.y = 5;
    clump.add(plane);
  }
  const t = i / 18 * TAU + 0.2;
  clump.position.set(Math.cos(t) * (120 + (i % 4) * 8), yTrack(t), Math.sin(t) * (120 + (i % 4) * 8));
  scene.add(clump);
}

const blurShader = {
  uniforms: { tDiffuse: { value: null }, strength: { value: 0 } },
  vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader: "uniform sampler2D tDiffuse;uniform float strength;varying vec2 vUv;void main(){vec2 d=vUv-vec2(0.5);vec4 c=vec4(0.0);float n=6.0;for(int i=0;i<6;i++){c+=texture2D(tDiffuse,vUv-d*strength*float(i)/5.0);}c/=n;float v=smoothstep(0.9,0.28,length(d));gl_FragColor=vec4(c.rgb*mix(0.62,1.0,v),1.0);}"
};

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(Math.max(256, innerWidth / 3), Math.max(256, innerHeight / 3)), mobile ? 0.25 : 0.45, 0.6, 0.8);
composer.addPass(bloom);
const blurPass = new ShaderPass(blurShader);
composer.addPass(blurPass);
composer.addPass(new OutputPass());

const loader = new GLTFLoader();
await MeshoptDecoder.ready;
loader.setMeshoptDecoder(MeshoptDecoder);

const specs = [
  { file: "sports", paint: 0xd31318, player: true, cruise: 0 },
  { file: "hot", paint: 0x1a4fd0, cruise: 52, side: 2.1, gap: 0.12 },
  { file: "coupe", paint: 0xf4f7fb, cruise: 49, side: -1.8, gap: 0.2 },
  { file: "saloon", paint: 0xf0a202, cruise: 55, side: 1.4, gap: 0.3 }
];
const label = document.getElementById("loadLabel");
const bar = document.getElementById("bar");
let done = 0;
const total = specs.length + 1;
function tickLoad(text) {
  done++;
  bar.style.width = Math.round(done / total * 100) + "%";
  label.textContent = text;
}
const hdr = await new RGBELoader().loadAsync("assets/sky.hdr");
hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr;
scene.background = hdr;
scene.environmentIntensity = 1.8;
scene.backgroundIntensity = 0.9;
tickLoad("CARS");

function dress(root, paint) {
  const wheels = [];
  const brakes = [];
  root.traverse((obj) => {
    if (/^wheel-(front|rear)-(left|right)$/.test(obj.name)) wheels.push(obj);
    if (!obj.isMesh) return;
    const list = Array.isArray(obj.material) ? obj.material : [obj.material];
    obj.castShadow = ((list[0] && list[0].name) || "").startsWith("paint");
    obj.receiveShadow = false;
    const next = list.map((mat) => {
      if (!mat) return mat;
      if ((mat.name || "").startsWith("paint")) {
        const body = new THREE.MeshPhysicalMaterial({
          color: paint,
          metalness: 0.82,
          roughness: 0.12,
          clearcoat: 1,
          clearcoatRoughness: 0.03,
          envMapIntensity: 2.1
        });
        body.name = "paint";
        return body;
      }
      if (mat.name === "glass" || mat.transmission > 0) {
        mat.transmission = 0.9;
        mat.thickness = 0.35;
        mat.roughness = 0.04;
        mat.ior = 1.5;
        mat.envMapIntensity = 1.5;
      }
      if (mat.name === "alloy") { mat.metalness = 1; mat.roughness = 0.16; mat.envMapIntensity = 1.4; }
      if (mat.name === "lightWhite") mat.emissiveIntensity = 2.4;
      if (mat.name === "lightAmber") mat.emissiveIntensity = 1.6;
      if (mat.name === "lightRed") { mat.emissiveIntensity = 1.1; brakes.push(mat); }
      return mat;
    });
    obj.material = Array.isArray(obj.material) ? next : next[0];
  });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames = [-0.35, 0.35].map((x) => {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.5, 8), flameMat);
    flame.position.set(x, 0.38, -2.45);
    flame.rotation.x = -Math.PI / 2;
    flame.visible = false;
    root.add(flame);
    return flame;
  });
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.35, 16), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  return { root, wheels, brakes, flames, shadow };
}

const cars = [];
for (const spec of specs) {
  const buf = await fetch("assets/" + spec.file + ".glb").then((r) => r.arrayBuffer());
  const gltf = await new Promise((resolve, reject) => loader.parse(buf, "", resolve, reject));
  const dressed = dress(gltf.scene, spec.paint);
  scene.add(dressed.root);
  cars.push({ ...dressed, ...spec, angle: spec.gap || 0, lateral: spec.player ? -1.2 : spec.side, latVel: 0, speed: 0, lap: 0 });
  tickLoad(spec.file.toUpperCase());
}
const player = cars[0];

const smoke = [];
const smokeMat = new THREE.MeshBasicMaterial({ map: smokeTex, transparent: true, depthWrite: false, color: 0xd5d8de });
for (let i = 0; i < 28; i++) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), smokeMat.clone());
  m.visible = false;
  m.rotation.x = -Math.PI / 2;
  scene.add(m);
  smoke.push({ mesh: m, life: 0 });
}
const skids = [];
const skidMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0.45, depthWrite: false });
for (let i = 0; i < 48; i++) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.9), skidMat);
  m.rotation.x = -Math.PI / 2;
  m.visible = false;
  scene.add(m);
  skids.push(m);
}
let skidCursor = 0;
const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffe08a, blending: THREE.AdditiveBlending, depthWrite: false });
const sparks = [];
for (let i = 0; i < 20; i++) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 4, 4), sparkMat);
  m.visible = false;
  scene.add(m);
  sparks.push({ mesh: m, life: 0, v: new THREE.Vector3() });
}

const AC = window.AudioContext || window.webkitAudioContext;
let audio, engine, engineGain, noiseBuf;
function audioOn() {
  if (!AC) return;
  if (!audio) {
    audio = new AC();
    const n = audio.sampleRate * 2;
    noiseBuf = audio.createBuffer(1, n, audio.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    engine = audio.createOscillator();
    engineGain = audio.createGain();
    engine.type = "sawtooth";
    engineGain.gain.value = 0;
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    engine.connect(filter); filter.connect(engineGain); engineGain.connect(audio.destination);
    engine.start();
    const crowd = audio.createBufferSource();
    crowd.buffer = noiseBuf; crowd.loop = true;
    const cg = audio.createGain();
    const cf = audio.createBiquadFilter();
    cf.type = "lowpass"; cf.frequency.value = 500;
    cg.gain.value = 0.012;
    crowd.connect(cf); cf.connect(cg); cg.connect(audio.destination);
    crowd.start();
  }
  if (audio.state === "suspended") audio.resume();
}
function beep(freq, dur = 0.12) {
  if (!audio) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  const t = audio.currentTime;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.08, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(audio.destination);
  o.start(t); o.stop(t + dur);
}
function noiseBurst(freq, dur, gainValue) {
  if (!audio) return;
  const src = audio.createBufferSource();
  src.buffer = noiseBuf;
  const f = audio.createBiquadFilter();
  f.type = "bandpass"; f.frequency.value = freq;
  const g = audio.createGain();
  const t = audio.currentTime;
  g.gain.setValueAtTime(gainValue, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f); f.connect(g); g.connect(audio.destination);
  src.start(t); src.stop(t + dur);
}

let gas = false, brake = false, steer = 0, nitroHeld = false, nitro = 1;
let state = "countdown", countStep = 0, countT = 0, raceT = 0, shake = 0, skidOn = false;
const keys = new Set();
function bind(id, down, up) {
  const b = document.getElementById(id);
  const press = (e) => { e.preventDefault(); audioOn(); down(); b.setPointerCapture?.(e.pointerId); };
  const release = () => up();
  b.addEventListener("pointerdown", press);
  b.addEventListener("pointerup", release);
  b.addEventListener("pointercancel", release);
}
bind("gas", () => { gas = true; }, () => { gas = false; });
bind("brake", () => { brake = true; }, () => { brake = false; });
bind("left", () => { steer = 1; }, () => { if (steer === 1) steer = 0; });
bind("right", () => { steer = -1; }, () => { if (steer === -1) steer = 0; });
bind("nitro", () => { nitroHeld = true; }, () => { nitroHeld = false; });
addEventListener("keydown", (e) => {
  audioOn();
  keys.add(e.key);
  if (e.key === "ArrowUp") gas = true;
  if (e.key === "ArrowDown") brake = true;
  if (e.key === "ArrowLeft") steer = 1;
  if (e.key === "ArrowRight") steer = -1;
  if (e.key === "Shift" || e.key === " ") nitroHeld = true;
});
addEventListener("keyup", (e) => {
  keys.delete(e.key);
  if (e.key === "ArrowUp") gas = false;
  if (e.key === "ArrowDown") brake = false;
  if (e.key === "ArrowLeft" && steer === 1) steer = 0;
  if (e.key === "ArrowRight" && steer === -1) steer = 0;
  if (e.key === "Shift" || e.key === " ") nitroHeld = false;
});
document.getElementById("again").onclick = () => location.reload();
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
});

function ordinal(n) {
  return n === 1 ? "1ST" : n === 2 ? "2ND" : n === 3 ? "3RD" : "4TH";
}
function progress(car) { return car.lap * TAU + car.angle; }
function placeCar(car) {
  const y = yTrack(car.angle);
  car.root.position.set(Math.cos(car.angle) * (R + car.lateral), y + 0.02, Math.sin(car.angle) * (R + car.lateral));
  car.root.rotation.set(0, -car.angle, reduce ? 0 : -Math.sign(car.latVel) * Math.min(0.12, Math.abs(car.latVel) * 0.004));
  car.root.rotation.order = "YXZ";
  const spin = car.speed / 0.36;
  car.wheels.forEach((w) => { w.rotation.x = (w.userData.spin || 0) + spin * 0.016; w.userData.spin = w.rotation.x; });
  car.shadow.position.set(car.root.position.x, y + 0.04, car.root.position.z);
  car.shadow.rotation.z = -car.angle;
}
function emitSmoke(x, y, z) {
  const p = smoke.find((s) => s.life <= 0);
  if (!p || reduce) return;
  p.life = 0.8;
  p.mesh.visible = true;
  p.mesh.position.set(x, y + 0.3, z);
  p.mesh.scale.setScalar(0.6);
  p.mesh.material.opacity = 0.45;
}
function emitSpark(x, y, z) {
  const p = sparks.find((s) => s.life <= 0);
  if (!p || reduce) return;
  p.life = 0.35;
  p.mesh.visible = true;
  p.mesh.position.set(x, y + 0.4, z);
  p.v.set((Math.random() - 0.5) * 6, 3 + Math.random() * 4, (Math.random() - 0.5) * 6);
}

const countEl = document.getElementById("count");
const steps = ["3", "2", "1", "GO"];
document.getElementById("load").style.display = "none";
beep(520);

const camTarget = new THREE.Vector3();
const lookTarget = new THREE.Vector3();
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.12, (now - last) / 1000 || 0.016);
  last = now;
  if (state === "countdown") {
    countT += dt;
    if (countT > 0.75) {
      countT = 0;
      countStep++;
      if (countStep >= steps.length) {
        state = "racing";
        countEl.style.display = "none";
        beep(880, 0.2);
      } else {
        countEl.textContent = steps[countStep];
        beep(countStep === 3 ? 880 : 520);
      }
    }
  }
  const boosting = state === "racing" && nitroHeld && nitro > 0.02 && player.speed > 8;
  if (state === "racing") {
    raceT += dt;
    const boost = boosting ? 16 : 0;
    if (boosting) nitro = Math.max(0, nitro - dt * 0.42);
    else nitro = Math.min(1, nitro + dt * 0.12);
    player.speed += ((gas ? 14 : -5) + boost - (brake ? 26 : 0)) * dt;
    player.speed = Math.max(0, Math.min(boosting ? 84 : 66, player.speed));
    player.latVel += steer * (18 + player.speed * 0.08) * dt;
    player.latVel *= Math.exp(-dt * 2.4);
    player.lateral += player.latVel * dt;
    if (Math.abs(player.lateral) > HALF - 1.15) {
      player.lateral = Math.sign(player.lateral) * (HALF - 1.15);
      player.latVel *= -0.35;
      player.speed *= 0.96;
      shake = Math.min(1, shake + 0.5);
      emitSpark(player.root.position.x, player.root.position.y, player.root.position.z);
      if (Math.random() < 0.3) noiseBurst(1800, 0.08, 0.05);
    }
    const prev = player.angle;
    player.angle += player.speed / R * dt;
    if (player.angle > TAU) { player.angle -= TAU; player.lap++; }
    if (player.lap >= LAPS && prev < TAU) finish();
    cars.slice(1).forEach((car) => {
      const target = car.cruise + Math.sin(raceT * 0.4 + car.gap * 20) * 2;
      car.speed += (target - car.speed) * dt;
      car.angle += car.speed / R * dt;
      if (car.angle > TAU) { car.angle -= TAU; car.lap++; }
    });
  }
  skidOn = state === "racing" && Math.abs(player.latVel) > 7 && player.speed > 18;
  cars.forEach((car) => {
    placeCar(car);
    const braking = car.player && brake;
    car.brakes.forEach((m) => { m.emissiveIntensity = braking ? 8 : 1.1; });
    car.flames.forEach((f) => { f.visible = car.player && boosting && !reduce; if (f.visible) f.scale.y = 0.7 + Math.random() * 0.8; });
    if (car.player && (skidOn || boosting)) {
      emitSmoke(car.root.position.x, car.root.position.y, car.root.position.z);
      const mark = skids[skidCursor++ % skids.length];
      mark.visible = true;
      mark.position.set(car.root.position.x, yTrack(car.angle) + 0.06, car.root.position.z);
      mark.rotation.y = -car.angle;
      if (Math.random() < 0.15) noiseBurst(700, 0.1, 0.04);
    }
  });
  smoke.forEach((p) => {
    if (p.life <= 0) return;
    p.life -= dt;
    p.mesh.position.y += dt * 1.4;
    p.mesh.scale.multiplyScalar(1 + dt * 1.6);
    p.mesh.material.opacity = Math.max(0, p.life);
    if (p.life <= 0) p.mesh.visible = false;
  });
  sparks.forEach((p) => {
    if (p.life <= 0) return;
    p.life -= dt;
    p.mesh.position.addScaledVector(p.v, dt);
    p.v.y -= dt * 12;
    if (p.life <= 0) p.mesh.visible = false;
  });
  const rank = 1 + cars.filter((c) => c !== player && progress(c) > progress(player)).length;
  document.getElementById("pos").innerHTML = ordinal(rank)[0] + "<small>" + ordinal(rank).slice(1) + "</small>";
  document.getElementById("lap").textContent = "LAP " + Math.min(LAPS, player.lap + 1) + "/" + LAPS;
  const sec = state === "racing" || state === "finished" ? raceT : 0;
  document.getElementById("time").textContent = Math.floor(sec / 60) + ":" + (sec % 60).toFixed(2).padStart(5, "0");
  document.getElementById("spd").textContent = String(Math.round(player.speed * 3.6));
  document.getElementById("nitroFill").style.width = Math.round(nitro * 100) + "%";
  drawMap(rank);
  const back = player.angle - (mobile ? 0.07 : 0.055);
  const y = yTrack(player.angle);
  camTarget.set(Math.cos(back) * (R + player.lateral * 0.35), y + (mobile ? 2.5 : 1.85) + (reduce ? 0 : (Math.random() - 0.5) * shake * 0.15), Math.sin(back) * (R + player.lateral * 0.35));
  lookTarget.set(Math.cos(player.angle + 0.02) * (R + player.lateral), y + 0.9, Math.sin(player.angle + 0.02) * (R + player.lateral));
  camera.position.lerp(camTarget, 1 - Math.exp(-dt * 6));
  camera.lookAt(lookTarget);
  camera.fov = baseFov + player.speed * 0.08 + (boosting ? 7 : 0);
  camera.updateProjectionMatrix();
  shake = Math.max(0, shake - dt * 1.5);
  const blurAmt = reduce ? 0 : (player.speed / 90) * (mobile ? 0.01 : 0.02) + (boosting ? 0.012 : 0);
  blurPass.uniforms.strength.value = blurAmt;
  if (engineGain && state === "racing") {
    const t = audio.currentTime;
    engine.frequency.setTargetAtTime(48 + player.speed * 2.4 + (boosting ? 30 : 0), t, 0.05);
    engineGain.gain.setTargetAtTime(gas || player.speed > 2 ? 0.03 : 0.008, t, 0.05);
  }
  sun.position.set(player.root.position.x + 30, 70, player.root.position.z + 18);
  sun.target.position.copy(player.root.position);
  sun.target.updateMatrixWorld();
  composer.render();
}
function drawMap() {
  const c = document.getElementById("map");
  const g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = "rgba(255,255,255,.8)";
  g.lineWidth = 4;
  g.beginPath(); g.ellipse(66, 48, 42, 28, 0, 0, 7); g.stroke();
  cars.forEach((car) => {
    const x = 66 + Math.cos(car.angle) * 42;
    const y = 48 + Math.sin(car.angle) * 28;
    g.fillStyle = car.player ? "#ffb703" : "#f4f7fb";
    g.beginPath(); g.arc(x, y, car.player ? 4 : 3, 0, 7); g.fill();
  });
}
function finish() {
  if (state === "finished") return;
  state = "finished";
  gas = false; nitroHeld = false;
  const rank = 1 + cars.filter((c) => c !== player && progress(c) > progress(player)).length;
  document.getElementById("place").textContent = ordinal(rank);
  document.getElementById("result").textContent = "TIME " + document.getElementById("time").textContent;
  document.getElementById("finish").classList.add("show");
  beep(660, 0.25);
  parent.postMessage({ source: "synthplay-sdk", type: "SCORE", score: (4 - rank) * 1000 + Math.max(0, 180 - Math.round(raceT)) }, "*");
}
cars.forEach(placeCar);
requestAnimationFrame(frame);
