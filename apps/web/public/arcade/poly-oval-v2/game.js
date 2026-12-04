import * as THREE from "./engine.js";
import { GLTFLoader } from "./engine.js";

const R = 28;
const HALF = 4.6;
const TAU = Math.PI * 2;
const LAPS = 3;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = Math.min(innerWidth, innerHeight) < 760;
const yTrack = (t) => Math.sin(t * 2) * 0.55;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(mobile ? 1 : Math.min(devicePixelRatio || 1, 1.75));
renderer.shadowMap.enabled = !mobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(mobile ? 62 : 52, innerWidth / innerHeight, 0.15, 240);
const baseFov = camera.fov;

const steps = new Uint8Array([55, 90, 130, 175, 215, 255]);
const gradientMap = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat);
gradientMap.minFilter = THREE.LinearFilter;
gradientMap.magFilter = THREE.LinearFilter;
gradientMap.needsUpdate = true;
const outlineMat = new THREE.MeshBasicMaterial({ color: 0x243044, side: THREE.BackSide });

function toon(color) {
  return new THREE.MeshToonMaterial({ color, gradientMap });
}
function paint(root, opts = {}) {
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.outline) return;
    const prev = obj.material;
    const map = prev && prev.map;
    if (map) map.colorSpace = THREE.SRGBColorSpace;
    obj.material = new THREE.MeshToonMaterial({ map: map || null, color: opts.color || 0xffffff, gradientMap });
    obj.castShadow = true;
    obj.receiveShadow = true;
      if (!opts.noOutline) {
      const shell = new THREE.Mesh(obj.geometry, outlineMat);
      shell.userData.outline = true;
      shell.scale.setScalar(1.03);
      obj.add(shell);
    }
  });
}

scene.add(new THREE.HemisphereLight(0xfff4d2, 0x67c587, 0.85));
const sun = new THREE.DirectionalLight(0xfff6df, 1.35);
sun.position.set(18, 28, 10);
sun.castShadow = !mobile;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.near = 2;
sun.shadow.camera.far = 80;
sun.shadow.camera.left = sun.shadow.camera.bottom = -24;
sun.shadow.camera.right = sun.shadow.camera.top = 24;
scene.add(sun);
const rim = new THREE.DirectionalLight(0xffb7d5, 0.55);
rim.position.set(-12, 8, -10);
scene.add(rim);

function skyDome() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 512;
  const g = c.getContext("2d");
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#5eb6ff");
  sky.addColorStop(0.45, "#9ad8ff");
  sky.addColorStop(0.72, "#ffe7b0");
  sky.addColorStop(1, "#ffc2a1");
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,.92)";
  for (let i = 0; i < 14; i++) {
    const x = (i * 90) % 1024, y = 70 + (i % 4) * 36;
    g.beginPath(); g.ellipse(x, y, 54, 22, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(x + 36, y + 6, 34, 16, 0, 0, 7); g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 20), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide }));
  scene.add(dome);
}
skyDome();

function blobTex(colors) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = colors[0]; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    g.fillStyle = colors[1 + (i % (colors.length - 1))];
    g.beginPath();
    g.ellipse((i * 47) % 256, (i * 29) % 256, 18 + (i % 5) * 4, 12 + (i % 4) * 3, i, 0, 7);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(8, 8);
  return t;
}
const grassMap = blobTex(["#63c95a", "#8ee87a", "#3eae55", "#b6f5a0"]);
const sandMap = blobTex(["#f6d7a2", "#ffe6c2", "#e7b97a", "#fff1d4"]);
sandMap.repeat.set(4, 4);

function ribbon(radius, width, lift, material) {
  const seg = 160;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg * TAU;
    const y = yTrack(t) + lift;
    const c = Math.cos(t), s = Math.sin(t);
    pos.push(c * (radius - width / 2), y, s * (radius - width / 2), c * (radius + width / 2), y, s * (radius + width / 2));
    uv.push(0, i / 5, 1, i / 5);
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
const roadTex = (() => {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#6a7894"; g.fillRect(0, 0, 128, 256);
  g.fillStyle = "rgba(255,255,255,.08)";
  for (let i = 0; i < 30; i++) g.fillRect((i * 17) % 128, (i * 23) % 256, 10, 3);
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 8, 256); g.fillRect(120, 0, 8, 256);
  g.fillStyle = "#ffe14a";
  for (let y = 8; y < 256; y += 28) g.fillRect(58, y, 12, 14);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
})();
const kerbTex = (() => {
  const c = document.createElement("canvas");
  c.width = 32; c.height = 128;
  const g = c.getContext("2d");
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? "#ff4d6d" : "#fffdf6";
    g.fillRect(0, i * 16, 32, 16);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
})();

const ground = new THREE.Mesh(new THREE.CircleGeometry(120, 64), new THREE.MeshToonMaterial({ map: grassMap, gradientMap }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const water = new THREE.Mesh(new THREE.RingGeometry(78, 130, 64), toon(0x3ec6e0));
water.rotation.x = -Math.PI / 2;
water.position.y = -0.4;
scene.add(water);
scene.add(ribbon(R, 11, -0.02, new THREE.MeshToonMaterial({ map: sandMap, gradientMap })));
scene.add(ribbon(R, HALF * 2, 0.04, new THREE.MeshToonMaterial({ map: roadTex, gradientMap })));
scene.add(ribbon(R - HALF - 0.45, 0.9, 0.1, new THREE.MeshToonMaterial({ map: kerbTex, gradientMap })));
scene.add(ribbon(R + HALF + 0.45, 0.9, 0.1, new THREE.MeshToonMaterial({ map: kerbTex, gradientMap })));

for (let i = 0; i < 6; i++) {
  const hill = new THREE.Mesh(new THREE.SphereGeometry(10 + (i % 3) * 3, 18, 12), toon(i % 2 ? 0x7ed96a : 0x5ec4e0));
  hill.scale.y = 0.45;
  const t = i / 6 * TAU;
  hill.position.set(Math.cos(t) * 62, -2, Math.sin(t) * 62);
  scene.add(hill);
}
for (let i = 0; i < 10; i++) {
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7 + (i % 3) * 0.25, 0), toon(0xc9b7a2));
  const t = i / 10 * TAU + 0.3;
  rock.position.set(Math.cos(t) * (40 + (i % 2) * 6), yTrack(t) + 0.4, Math.sin(t) * (40 + (i % 2) * 6));
  rock.castShadow = true;
  scene.add(rock);
}

const scenery = [];
function mark(obj) { obj.userData.scenery = true; scenery.push(obj); return obj; }
function tree(x, y, z, scale, kind) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, kind === 1 ? 1.6 : 1.05, 8), toon(0xc4844a));
  trunk.position.y = kind === 1 ? 0.8 : 0.52;
  g.add(trunk);
  if (kind === 1) {
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95 - i * 0.22, 0.85, 8), toon(i === 2 ? 0x1f7a38 : 0x2f9e4a));
      cone.position.y = 1.7 + i * 0.55;
      g.add(cone);
    }
  } else if (kind === 2) {
    const dark = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10), toon(0x1f7a38));
    dark.position.y = 1.15;
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), toon(0x8ee87a));
    light.position.set(0.2, 1.7, 0.15);
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), toon(0xff5d73));
    fruit.position.set(-0.35, 1.45, 0.4);
    g.add(dark, light, fruit);
  } else {
    const leaf = toon(0x3cba6a);
    [[0, 1.25, 0, 0.7], [-0.4, 1.55, 0.1, 0.48], [0.38, 1.62, -0.05, 0.42]].forEach(([px, py, pz, r]) => {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), leaf);
      ball.position.set(px, py, pz);
      g.add(ball);
    });
  }
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  scene.add(g);
  mark(g);
}
for (let i = 0; i < 18; i++) {
  const t = i / 18 * TAU + 0.35;
  const rad = 48 + (i % 4) * 3.5;
  tree(Math.cos(t) * rad, yTrack(t), Math.sin(t) * rad, 1.05 + (i % 3) * 0.28, i % 3);
}
for (let i = 0; i < 24; i++) {
  const bush = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), toon(i % 2 ? 0x3cba6a : 0xff6b9a));
  const t = i / 24 * TAU + 0.1;
  bush.position.set(Math.cos(t) * (R + 8.5), yTrack(t) + 0.35, Math.sin(t) * (R + 8.5));
  scene.add(mark(bush));
}

const houseColors = [0xff8fab, 0xffd166, 0x8ecaff, 0xb8f2a2, 0xffb4a2];
for (let i = 0; i < 7; i++) {
  const h = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 2.2), toon(houseColors[i % houseColors.length]));
  body.position.y = 0.9;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.2, 4), toon(0xff5d73));
  roof.position.y = 2.2;
  roof.rotation.y = Math.PI / 4;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.1), toon(0xfff3d0));
  door.position.set(0, 0.45, 1.12);
  h.add(body, roof, door);
  const t = 2.2 + i * 0.22;
  h.position.set(Math.cos(t) * 50, yTrack(t), Math.sin(t) * 50);
  h.lookAt(0, h.position.y, 0);
  scene.add(mark(h));
}

function banner(text, color, t) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 160;
  const g = c.getContext("2d");
  g.fillStyle = color; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = "#243044"; g.lineWidth = 16; g.strokeRect(8, 8, 496, 144);
  g.fillStyle = "#fffdf6";
  g.font = "900 64px Trebuchet MS, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 256, 84);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.6), new THREE.MeshToonMaterial({ map: tex, gradientMap, side: THREE.DoubleSide }));
  mesh.position.set(Math.cos(t) * (R + 7.4), yTrack(t) + 2.6, Math.sin(t) * (R + 7.4));
  mesh.lookAt(0, mesh.position.y, 0);
  scene.add(mark(mesh));
}
["NOVA", "ZIP POP", "MANGO", "BUBBLE", "SUNCO"].forEach((name, i) => banner(name, ["#ff5d73", "#3d7eff", "#ffb703", "#2ec4b6", "#9b5de5"][i], 0.6 + i * 1.15));

const crowd = [];
const shirtColors = [0xff5d73, 0x3d7eff, 0xffd166, 0x2ec4b6, 0xffffff, 0x9b5de5];
for (let i = 0; i < 42; i++) {
  const person = new THREE.Group();
  const shirt = toon(shirtColors[i % shirtColors.length]);
  const skin = toon(i % 2 ? 0xffd0b0 : 0xc68642);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.32, 4, 8), shirt);
  body.position.y = 0.42;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skin);
  head.position.y = 0.86;
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.22, 3, 5), skin);
  const armR = armL.clone();
  armL.position.set(-0.22, 0.58, 0);
  armR.position.set(0.22, 0.58, 0);
  person.add(body, head, armL, armR);
  const row = i % 3;
  const t = 0.85 + Math.floor(i / 3) * 0.11;
  const side = i % 2 === 0 ? 1 : -1;
  person.position.set(Math.cos(t) * (R + 7.2 * side + row * 0.7), yTrack(t), Math.sin(t) * (R + 7.2 * side + row * 0.7));
  person.lookAt(0, person.position.y, 0);
  person.userData.base = person.position.y;
  person.userData.phase = i * 0.7;
  person.userData.arms = [armL, armR];
  scene.add(person);
  crowd.push(person);
  mark(person);
}

const balloons = [];
for (let i = 0; i < 10; i++) {
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), toon([0xff5d73, 0xffd166, 0x8ecaff, 0xb8f2a2][i % 4]));
  const t = i / 10 * TAU;
  b.position.set(Math.cos(t) * (R + 9), yTrack(t) + 3.2, Math.sin(t) * (R + 9));
  b.userData.base = b.position.y;
  b.userData.phase = i;
  scene.add(mark(b));
  balloons.push(b);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 5), toon(0x243044));
  string.position.set(b.position.x, b.position.y - 0.8, b.position.z);
  scene.add(mark(string));
}

for (let i = 0; i < 18; i++) {
  const t = i / 18 * TAU;
  for (let k = 0; k < 3; k++) {
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.16, 8, 12), toon(k === 1 ? 0xff5d73 : 0x243044));
    tyre.rotation.x = Math.PI / 2;
    tyre.position.set(Math.cos(t) * (R + 7.8), yTrack(t) + 0.22 + k * 0.3, Math.sin(t) * (R + 7.8));
    scene.add(mark(tyre));
  }
}

const arch = new THREE.Group();
const span = HALF * 2 + 3.2;
const postMat = toon(0xfff3d0);
[-1, 1].forEach((side) => {
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 4.4, 10), postMat);
  p.position.set(R + side * (HALF + 1.5), yTrack(0) + 2.2, 0);
  arch.add(p);
});
const beam = new THREE.Mesh(new THREE.BoxGeometry(span, 0.42, 0.42), toon(0xff5d73));
beam.position.set(R, yTrack(0) + 4.35, 0);
arch.add(beam);
const lights = [-1.7, 0, 1.7].map((x) => {
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshBasicMaterial({ color: 0x3a4254 }));
  bulb.position.set(R + x, yTrack(0) + 3.95, 0);
  arch.add(bulb);
  return bulb;
});
scene.add(arch);
arch.traverse((obj) => { if (obj.isMesh) mark(obj); });
const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), toon(0xfff3d0));
flag.position.set(R + HALF + 2.4, yTrack(0) + 3.2, 1.4);
scene.add(flag);
mark(flag);

const pads = [];
const arrows = (() => {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "#ff8a00"; g.fillRect(0, 0, 128, 64);
  g.fillStyle = "#fff6d8";
  g.beginPath(); g.moveTo(20, 32); g.lineTo(70, 8); g.lineTo(70, 22); g.lineTo(110, 22); g.lineTo(110, 42); g.lineTo(70, 42); g.lineTo(70, 56); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  return t;
})();
for (const t of [0.9, 2.4, 4.0]) {
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ map: arrows, transparent: true }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(Math.cos(t) * R, yTrack(t) + 0.12, Math.sin(t) * R);
  pad.rotation.z = -t;
  scene.add(pad);
  pads.push({ t, used: 0 });
}
const coins = [];
for (let i = 0; i < 8; i++) {
  const t = 0.4 + i * 0.7;
  const coin = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.1, 8, 14), toon(0xffd166));
  coin.position.set(Math.cos(t) * (R + (i % 2 ? 1.4 : -1.4)), yTrack(t) + 0.9, Math.sin(t) * (R + (i % 2 ? 1.4 : -1.4)));
  coin.userData.t = t;
  coin.userData.lat = i % 2 ? 1.4 : -1.4;
  coin.userData.alive = true;
  scene.add(coin);
  coins.push(coin);
}

const loader = new GLTFLoader();
const files = ["kart-oobi", "kart-oodi", "kart-ooli", "kart-oopi"];
const decals = ["NOVA", "ZIP", "MANGO", "BUBBLE"];
const tints = ["#ff5d73", "#3d7eff", "#7CFF6B", "#ffd166"];
function tintMap(image, css) {
  const c = document.createElement("canvas");
  c.width = image.width || 512;
  c.height = image.height || 512;
  const g = c.getContext("2d");
  g.drawImage(image, 0, 0, c.width, c.height);
  g.globalCompositeOperation = "multiply";
  g.fillStyle = css;
  g.fillRect(0, 0, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}
function readyImage(image) {
  if (!image || image.complete || typeof image.addEventListener !== "function") return Promise.resolve();
  return new Promise((resolve) => image.addEventListener("load", resolve, { once: true }));
}
const bar = document.getElementById("bar");
const cars = [];
for (let i = 0; i < files.length; i++) {
  const buf = await fetch("assets/" + files[i] + ".glb").then((r) => r.arrayBuffer());
  const gltf = await new Promise((res, rej) => loader.parse(buf, "", res, rej));
  let sourceImage = null;
  gltf.scene.traverse((obj) => { if (obj.isMesh && obj.material && obj.material.map && obj.material.map.image) sourceImage = obj.material.map.image; });
  await readyImage(sourceImage);
  if (sourceImage) {
    const tinted = tintMap(sourceImage, tints[i]);
    gltf.scene.traverse((obj) => { if (obj.isMesh && obj.material && obj.material.map) obj.material.map = tinted; });
  }
  const character = gltf.scene.getObjectByName("character");
  if (character) character.removeFromParent();
  paint(gltf.scene);
  const driver = new THREE.Group();
  const suit = toon([0xff5d73, 0x3d7eff, 0x3ecf8e, 0xffd166][i]);
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), suit);
  shoulders.scale.set(1.45, 0.42, 0.85);
  shoulders.position.y = 0.62;
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), toon(0xfff7ea));
  helmet.scale.set(1.05, 0.9, 1.08);
  helmet.position.set(0, 0.82, 0.02);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.16), suit);
  stripe.position.set(0, 0.86, 0);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0x1b2740 }));
  visor.scale.set(1.2, 0.45, 0.28);
  visor.position.set(0, 0.82, 0.12);
  driver.add(shoulders, helmet, stripe, visor);
  gltf.scene.add(driver);
  const holder = new THREE.Group();
  holder.add(gltf.scene);
  gltf.scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(gltf.scene);
  gltf.scene.position.y -= box.min.y;
  const size = box.getSize(new THREE.Vector3());
  holder.userData.base = 3.4 / Math.max(size.z, 0.01);
  holder.scale.setScalar(holder.userData.base);
  const wheels = [];
  gltf.scene.traverse((o) => { if (/wheel/.test(o.name)) wheels.push(o); });
  const tag = document.createElement("canvas");
  tag.width = 256; tag.height = 96;
  const tg = tag.getContext("2d");
  tg.fillStyle = "#fffdf6"; tg.fillRect(0, 0, 256, 96);
  tg.fillStyle = "#243044"; tg.font = "900 48px Trebuchet MS"; tg.textAlign = "center"; tg.textBaseline = "middle";
  tg.fillText(decals[i], 128, 50);
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.26), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(tag), transparent: true }));
  decal.position.set(0, 0.72, 0.55);
  gltf.scene.add(decal);
  scene.add(holder);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.55, 24), new THREE.MeshBasicMaterial({ color: 0x1a2433, transparent: true, opacity: 0.34, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  cars.push({
    root: holder, wheels, shadow, player: i === 0,
    angle: [0, 0.1, 0.18, 0.27][i],
    lateral: [-1.5, 1.6, -1.2, 1.3][i],
    latVel: 0, speed: 0, lap: 0,
    cruise: [0, 16, 15, 17.5][i],
    squash: 1
  });
  bar.style.width = ((i + 1) / files.length * 100) + "%";
}
const player = cars[0];
document.getElementById("load").style.display = "none";

const puffs = [];
const puffGeo = new THREE.SphereGeometry(0.25, 8, 6);
for (let i = 0; i < 24; i++) {
  const m = new THREE.Mesh(puffGeo, toon(0xfff6e4));
  m.visible = false;
  scene.add(m);
  puffs.push({ mesh: m, life: 0, v: new THREE.Vector3() });
}
function puff(x, y, z, color) {
  const p = puffs.find((s) => s.life <= 0);
  if (!p || reduce) return;
  p.life = 0.6;
  p.mesh.visible = true;
  p.mesh.material.color.set(color || 0xfff6e4);
  p.mesh.position.set(x, y, z);
  p.mesh.scale.setScalar(0.4);
  p.v.set((Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2);
}
const confetti = [];
for (let i = 0; i < 40; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.04), toon([0xff5d73, 0xffd166, 0x3d7eff, 0x7CFF6B, 0xffffff][i % 5]));
  m.visible = false;
  scene.add(m);
  confetti.push({ mesh: m, life: 0, v: new THREE.Vector3() });
}

const AC = window.AudioContext || window.webkitAudioContext;
let audio, osc, gainNode;
function audioOn() {
  if (!AC) return;
  if (!audio) {
    audio = new AC();
    osc = audio.createOscillator();
    gainNode = audio.createGain();
    const filter = audio.createBiquadFilter();
    osc.type = "square";
    filter.type = "lowpass";
    filter.frequency.value = 700;
    gainNode.gain.value = 0;
    osc.connect(filter); filter.connect(gainNode); gainNode.connect(audio.destination);
    osc.start();
  }
  if (audio.state === "suspended") audio.resume();
}
function blip(freq, dur = 0.12, type = "square") {
  if (!audio) return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  const t = audio.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.7), t + dur);
  g.gain.setValueAtTime(0.07, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(audio.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

let gas = false, brake = false, steer = 0, nitroHeld = false, nitro = 1, coinCount = 0;
let state = "countdown", countStep = 0, countT = 0, raceT = 0, fovKick = 0, boostT = 0;
function bind(id, on, off) {
  const b = document.getElementById(id);
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); audioOn(); on(); });
  const up = () => off();
  b.addEventListener("pointerup", up);
  b.addEventListener("pointercancel", up);
}
bind("gas", () => { gas = true; }, () => { gas = false; });
bind("brake", () => { brake = true; }, () => { brake = false; });
bind("left", () => { steer = 1; }, () => { if (steer === 1) steer = 0; });
bind("right", () => { steer = -1; }, () => { if (steer === -1) steer = 0; });
bind("nitro", () => { nitroHeld = true; }, () => { nitroHeld = false; });
addEventListener("keydown", (e) => {
  audioOn();
  if (e.key === "ArrowUp") gas = true;
  if (e.key === "ArrowDown") brake = true;
  if (e.key === "ArrowLeft") steer = 1;
  if (e.key === "ArrowRight") steer = -1;
  if (e.key === "Shift" || e.key === " ") nitroHeld = true;
});
addEventListener("keyup", (e) => {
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
});

const countEl = document.getElementById("count");
const countWord = ["3", "2", "1", "GO"];
function setCount(word) {
  countEl.innerHTML = "<b>" + word + "</b>";
}
function ordinal(n) { return ["", "1ST", "2ND", "3RD", "4TH"][n]; }
function progress(car) { return car.lap * TAU + car.angle; }
function place(car) {
  const y = yTrack(car.angle);
  car.root.position.set(Math.cos(car.angle) * (R + car.lateral), y + 0.05, Math.sin(car.angle) * (R + car.lateral));
  car.root.rotation.set(0, -car.angle, reduce ? 0 : -car.latVel * 0.012);
  car.root.rotation.order = "YXZ";
  const squash = car.player ? car.squash : 1;
  const b = car.root.userData.base;
  car.root.scale.set(b / Math.max(0.75, squash), b * squash, b);
  car.wheels.forEach((w) => { w.rotation.x -= car.speed * 0.08; });
  car.shadow.position.set(car.root.position.x, y + 0.07, car.root.position.z);
}
function burst(x, y, z) {
  for (let i = 0; i < 8; i++) {
    const c = confetti.find((p) => p.life <= 0);
    if (!c) break;
    c.life = 1.1;
    c.mesh.visible = true;
    c.mesh.position.set(x, y, z);
    c.v.set((Math.random() - 0.5) * 6, 3 + Math.random() * 4, (Math.random() - 0.5) * 6);
  }
}

const _near = new THREE.Vector3();
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
  last = now;
  const clock = now / 1000;
  if (state === "countdown") {
    countT += dt;
    if (countT > 0.7) {
      countT = 0;
      countStep++;
      if (countStep >= countWord.length) {
        state = "racing";
        countEl.style.display = "none";
        lights.forEach((bulb) => bulb.material.color.set(0x7CFF6B));
        blip(880, 0.18);
      } else {
        setCount(countWord[countStep]);
        blip(countStep === 3 ? 880 : 520);
        lights[Math.min(2, countStep)].material.color.set(0xff4d6d);
      }
    }
  }
  const boosting = state === "racing" && nitroHeld && nitro > 0.02;
  if (state === "racing") {
    raceT += dt;
    if (boosting) { nitro = Math.max(0, nitro - dt * 0.45); boostT = 0.25; fovKick = 8; }
    else nitro = Math.min(1, nitro + dt * 0.14);
    player.speed += ((gas ? 10 : -3.5) + (boosting ? 14 : 0) - (brake ? 18 : 0)) * dt;
    player.speed = Math.max(0, Math.min(boosting ? 32 : 24, player.speed));
    player.latVel += steer * 14 * dt;
    player.latVel *= Math.exp(-dt * 3);
    player.lateral += player.latVel * dt;
    if (Math.abs(player.lateral) > HALF - 0.9) {
      player.lateral = Math.sign(player.lateral) * (HALF - 0.9);
      player.latVel *= -0.4;
      player.speed *= 0.9;
      player.squash = 0.75;
      puff(player.root.position.x, player.root.position.y + 0.4, player.root.position.z, 0xfff1c9);
      burst(player.root.position.x, player.root.position.y + 1, player.root.position.z);
      blip(180, 0.08, "square");
    }
    for (const pad of pads) {
      const gap = Math.abs(((player.angle - pad.t + Math.PI) % TAU) - Math.PI);
      if (gap < 0.06 && clock - pad.used > 1.2) {
        pad.used = clock;
        player.speed = Math.max(player.speed, 28);
        fovKick = 10;
        player.squash = 1.25;
        blip(640, 0.15, "sawtooth");
        puff(player.root.position.x, player.root.position.y + 0.3, player.root.position.z, 0xffb703);
      }
    }
    coins.forEach((coin) => {
      if (!coin.userData.alive) return;
      const gap = Math.abs(((player.angle - coin.userData.t + Math.PI) % TAU) - Math.PI);
      if (gap < 0.07 && Math.abs(player.lateral - coin.userData.lat) < 1.3) {
        coin.userData.alive = false;
        coin.visible = false;
        coinCount++;
        blip(980, 0.08, "triangle");
        burst(coin.position.x, coin.position.y, coin.position.z);
      }
    });
    const prev = player.angle;
    player.angle += player.speed / R * dt;
    if (player.angle > TAU) { player.angle -= TAU; player.lap++; }
    if (player.lap >= LAPS && prev > 5) finish();
    cars.slice(1).forEach((car) => {
      car.speed += (car.cruise - car.speed) * dt * 0.8;
      car.angle += car.speed / R * dt;
      if (car.angle > TAU) { car.angle -= TAU; car.lap++; }
    });
  }
  player.squash += (1 - player.squash) * Math.min(1, dt * 6);
  cars.forEach(place);
  if (boosting && !reduce) {
    puff(player.root.position.x, player.root.position.y + 0.3, player.root.position.z, 0xff7a1a);
  }
  crowd.forEach((p) => {
    p.position.y = p.userData.base + Math.sin(clock * 5 + p.userData.phase) * (reduce ? 0 : 0.08);
    const wave = reduce ? 0.9 : 0.7 + Math.sin(clock * 7 + p.userData.phase) * 0.7;
    p.userData.arms[0].rotation.z = wave;
    p.userData.arms[1].rotation.z = -wave;
  });
  const camPos = camera.position;
  scenery.forEach((obj) => {
    obj.getWorldPosition(_near);
    obj.visible = _near.distanceTo(camPos) > 4.2;
  });
  balloons.forEach((b) => { b.position.y = b.userData.base + Math.sin(clock * 2 + b.userData.phase) * (reduce ? 0 : 0.25); });
  flag.rotation.y = Math.sin(clock * 3) * 0.4;
  arrows.offset.x = (clock * 0.6) % 1;
  coins.forEach((c) => { if (c.userData.alive) c.rotation.y += dt * 3; });
  puffs.forEach((p) => {
    if (p.life <= 0) return;
    p.life -= dt;
    p.mesh.position.addScaledVector(p.v, dt);
    p.mesh.scale.setScalar(0.4 + (0.6 - p.life) * 2);
    if (p.life <= 0) p.mesh.visible = false;
  });
  confetti.forEach((p) => {
    if (p.life <= 0) return;
    p.life -= dt;
    p.v.y -= dt * 8;
    p.mesh.position.addScaledVector(p.v, dt);
    p.mesh.rotation.z += dt * 4;
    if (p.life <= 0) p.mesh.visible = false;
  });
  const rank = 1 + cars.filter((c) => c !== player && progress(c) > progress(player)).length;
  document.getElementById("pos").innerHTML = ordinal(rank)[0] + "<small>" + ordinal(rank).slice(1) + "</small>";
  document.getElementById("lap").textContent = "LAP " + Math.min(LAPS, player.lap + 1) + "/" + LAPS;
  const showT = state === "countdown" ? 0 : raceT;
  document.getElementById("time").textContent = Math.floor(showT / 60) + ":" + (showT % 60).toFixed(2).padStart(5, "0");
  document.getElementById("spd").textContent = String(Math.round(player.speed * 8));
  document.getElementById("nitroFill").style.width = Math.round(nitro * 100) + "%";
  drawMap();
  const back = player.angle - (mobile ? 0.34 : 0.42);
  const y = yTrack(player.angle);
  camera.position.set(Math.cos(back) * (R + player.lateral * 0.25), y + (mobile ? 5.6 : 4.8), Math.sin(back) * (R + player.lateral * 0.25));
  camera.lookAt(Math.cos(player.angle + 0.2) * (R + player.lateral), y + 1.25, Math.sin(player.angle + 0.2) * (R + player.lateral));
  fovKick = Math.max(0, fovKick - dt * 10);
  camera.fov = baseFov + player.speed * 0.18 + fovKick;
  camera.updateProjectionMatrix();
  if (gainNode && state === "racing") {
    const t = audio.currentTime;
    osc.frequency.setTargetAtTime(90 + player.speed * 8 + (boosting ? 40 : 0), t, 0.05);
    gainNode.gain.setTargetAtTime(gas || player.speed > 1 ? 0.03 : 0.01, t, 0.08);
  }
  renderer.render(scene, camera);
}
function drawMap() {
  const c = document.getElementById("map");
  const g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = "#fffdf6";
  g.lineWidth = 6;
  g.beginPath(); g.ellipse(60, 42, 40, 26, 0, 0, 7); g.stroke();
  g.strokeStyle = "#ff5d73";
  g.lineWidth = 2;
  g.beginPath(); g.ellipse(60, 42, 40, 26, 0, 0, 7); g.stroke();
  cars.forEach((car) => {
    g.fillStyle = car.player ? "#ff5d73" : "#243044";
    g.beginPath();
    g.arc(60 + Math.cos(car.angle) * 40, 42 + Math.sin(car.angle) * 26, car.player ? 4.5 : 3, 0, 7);
    g.fill();
  });
}
function finish() {
  if (state === "finished") return;
  state = "finished";
  gas = false; nitroHeld = false;
  const order = [...cars].sort((a, b) => progress(b) - progress(a));
  const names = ["RED", "BLUE", "MINT", "GOLD"];
  document.getElementById("p1").textContent = names[cars.indexOf(order[0])];
  document.getElementById("p2").textContent = names[cars.indexOf(order[1])];
  document.getElementById("p3").textContent = names[cars.indexOf(order[2])];
  const rank = order.indexOf(player) + 1;
  document.getElementById("result").textContent = ordinal(rank) + "  ·  " + coinCount + " COINS  ·  " + document.getElementById("time").textContent;
  document.getElementById("finish").classList.add("show");
  burst(player.root.position.x, player.root.position.y + 2, player.root.position.z);
  blip(720, 0.25, "triangle");
  parent.postMessage({ source: "synthplay-sdk", type: "SCORE", score: (4 - rank) * 1000 + coinCount * 50 }, "*");
}
cars.forEach(place);
requestAnimationFrame(frame);
