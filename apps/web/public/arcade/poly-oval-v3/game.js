import * as THREE from "./engine.js";
import { GLTFLoader } from "./engine.js";

const R = 28;
const HALF = 4.6;
const TAU = Math.PI * 2;
const LAPS = 3;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = Math.min(innerWidth, innerHeight) < 760;
const yTrack = (t) => Math.sin(t * 2) * 0.45;

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("view"), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !mobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fd4ff);
scene.fog = new THREE.Fog(0x9fd4f2, 28, 90);
const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 200);
const baseFov = camera.fov;
const sun = new THREE.DirectionalLight(0xfff4dd, 2.4);
sun.position.set(18, 28, 10);
sun.castShadow = !mobile;
if (sun.castShadow) {
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 80;
  sun.shadow.camera.left = sun.shadow.camera.bottom = -30;
  sun.shadow.camera.right = sun.shadow.camera.top = 30;
}
scene.add(sun, new THREE.HemisphereLight(0xcfe9ff, 0x6fbf6a, 0.85), new THREE.AmbientLight(0xffffff, 0.35));
const ground = new THREE.Mesh(new THREE.CircleGeometry(90, 48), new THREE.MeshStandardMaterial({ color: 0x7ec86a, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.35;
ground.receiveShadow = true;
scene.add(ground);

function ribbon(radius, width, lift, color) {
  const seg = 160;
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = (i / seg) * TAU;
    const y = yTrack(t) + lift;
    const rx = Math.cos(t), rz = Math.sin(t);
    pos.push((radius + width) * rx, y, (radius + width) * rz, (radius - width) * rx, y, (radius - width) * rz);
    uv.push(0, i / 8, 1, i / 8);
    if (i < seg) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.86 }));
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}
ribbon(R, HALF + 2.4, -0.08, 0x7dbe6a);
ribbon(R, HALF + 0.55, -0.02, 0xf4f1e6);
ribbon(R, HALF, 0, 0x3a4254);
const kerb = new THREE.MeshStandardMaterial({ color: 0xff4d4d, roughness: 0.7 });
ribbon(R + HALF + 0.28, 0.28, 0.02, 0xfff3f3);
const kerbMesh = ribbon(R - HALF - 0.28, 0.28, 0.02, 0xff4d4d);
kerbMesh.material = kerb;

const loader = new GLTFLoader();
const bar = document.getElementById("bar");
async function loadGlb(file) {
  const buf = await fetch("assets/" + file).then((r) => r.arrayBuffer());
  const gltf = await new Promise((res, rej) => loader.parse(buf, "", res, rej));
  gltf.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return gltf.scene;
}

const scenery = [];
function scatter(root, count, scale, spin) {
  for (let i = 0; i < count; i++) {
    const t = (i / count) * TAU + 0.15;
    const side = i % 2 ? 1 : -1;
    const dist = R + side * (HALF + 3.2 + (i % 3));
    const obj = root.clone();
    obj.position.set(Math.cos(t) * dist, yTrack(t), Math.sin(t) * dist);
    obj.scale.setScalar(scale);
    if (spin) obj.lookAt(0, obj.position.y, 0);
    scene.add(obj);
    scenery.push(obj);
  }
}

const texLoader = new THREE.TextureLoader();
function spriteMat(file, additive) {
  const map = texLoader.load("fx/" + file);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({
    map, transparent: true, depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
  });
}
const mats = {
  flame: spriteMat("flame_03.png", true),
  smoke: spriteMat("smoke_05.png", false),
  spark: spriteMat("spark_04.png", true),
  dust: spriteMat("dirt_02.png", false),
  star: spriteMat("star_04.png", true),
  shock: spriteMat("twirl_01.png", true),
  flare: spriteMat("flare_01.png", true)
};
const bits = [];
function puff(x, y, z, kind, scale) {
  if (reduce && bits.length > 24) return;
  const s = new THREE.Sprite(mats[kind].clone());
  s.position.set(x, y, z);
  s.scale.setScalar(scale);
  scene.add(s);
  bits.push({ s, life: 0.55, kind, vy: kind === "smoke" ? 1.2 : 0.4 });
}

const cars = [];
const files = ["raceCarRed.glb", "raceCarOrange.glb", "raceCarGreen.glb", "raceCarWhite.glb"];
const names = ["RED", "ORANGE", "GREEN", "WHITE"];
for (let i = 0; i < files.length; i++) {
  const model = await loadGlb(files[i]);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  model.position.y -= box.min.y;
  const holder = new THREE.Group();
  holder.add(model);
  holder.scale.setScalar(2.15 / Math.max(size.x, size.z, 0.01));
  scene.add(holder);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.15, 20), new THREE.MeshBasicMaterial({ color: 0x1a2433, transparent: true, opacity: 0.32, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  cars.push({
    root: holder, shadow, player: i === 0, name: names[i],
    angle: [0, 0.12, 0.22, 0.32][i],
    lateral: [-1.6, 1.5, -1.1, 1.2][i],
    latVel: 0, speed: 0, lap: 0,
    cruise: [0, 16.5, 15.4, 17.2][i]
  });
  bar.style.width = ((i + 1) / (files.length + 1) * 100) + "%";
}
const [stand, tree, light, flag, barrier] = await Promise.all([
  loadGlb("grandStand.glb"), loadGlb("treeLarge.glb"), loadGlb("lightPostModern.glb"), loadGlb("flagRed.glb"), loadGlb("barrierRed.glb")
]);
scatter(stand, 8, 2.4, true);
scatter(tree, 18, 1.6, false);
scatter(light, 12, 1.3, false);
scatter(flag, 10, 1.4, false);
scatter(barrier, 16, 1.1, true);
bar.style.width = "100%";

const pads = [];
for (let i = 0; i < 3; i++) {
  const t = 1.2 + i * 2.1;
  const s = new THREE.Sprite(mats.star);
  const lat = (i - 1) * 1.4;
  s.position.set(Math.cos(t) * (R + lat), yTrack(t) + 1.1, Math.sin(t) * (R + lat));
  s.scale.setScalar(0.55);
  s.userData = { t, lat, alive: true };
  scene.add(s);
  pads.push(s);
}

document.getElementById("load").style.display = "none";
const player = cars[0];
let gas = false, brake = false, steer = 0, nitroHeld = false, nitro = 1, coins = 0;
let state = "countdown", countStep = 0, countT = 0, raceT = 0, fovKick = 0, flash = 0, shock = 0;
const countEl = document.getElementById("count");
const countWord = ["3", "2", "1", "GO"];
const fx = document.getElementById("fx");
const fxCtx = fx.getContext("2d");
function bind(id, on, off) {
  const b = document.getElementById(id);
  const down = (e) => { e.preventDefault(); on(); };
  b.addEventListener("pointerdown", down);
  b.addEventListener("pointerup", off);
  b.addEventListener("pointercancel", off);
}
bind("gas", () => { gas = true; }, () => { gas = false; });
bind("brake", () => { brake = true; }, () => { brake = false; });
bind("left", () => { steer = 1; }, () => { if (steer === 1) steer = 0; });
bind("right", () => { steer = -1; }, () => { if (steer === -1) steer = 0; });
bind("nitro", () => { nitroHeld = true; }, () => { nitroHeld = false; });
addEventListener("keydown", (e) => {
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
  fx.width = innerWidth; fx.height = innerHeight;
});
fx.width = innerWidth; fx.height = innerHeight;

function ordinal(n) { return ["", "1ST", "2ND", "3RD", "4TH"][n]; }
function progress(car) { return car.lap * TAU + car.angle; }
function place(car) {
  const y = yTrack(car.angle);
  const x = Math.cos(car.angle) * (R + car.lateral);
  const z = Math.sin(car.angle) * (R + car.lateral);
  car.root.position.set(x, y, z);
  car.root.rotation.y = -car.angle;
  car.shadow.position.set(x, y + 0.05, z);
}
const _near = new THREE.Vector3();
let last = performance.now();
let wasBoost = false;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
  last = now;
  if (state === "countdown") {
    countT += dt;
    if (countT > 0.7) {
      countT = 0;
      countStep++;
      if (countStep >= countWord.length) { state = "racing"; countEl.style.display = "none"; }
      else countEl.innerHTML = "<b>" + countWord[countStep] + "</b>";
    }
  }
  const boosting = state === "racing" && nitroHeld && nitro > 0.02;
  if (boosting && !wasBoost) { flash = 0.55; shock = 1; }
  wasBoost = boosting;
  if (state === "racing") {
    raceT += dt;
    if (boosting) { nitro = Math.max(0, nitro - dt * 0.42); fovKick = 9; }
    else nitro = Math.min(1, nitro + dt * 0.12);
    player.speed += ((gas ? 11 : -3.2) + (boosting ? 15 : 0) - (brake ? 18 : 0)) * dt;
    player.speed = Math.max(0, Math.min(boosting ? 34 : 24, player.speed));
    player.latVel += steer * 15 * dt;
    player.latVel *= Math.exp(-dt * 3.2);
    player.lateral += player.latVel * dt;
    const hard = Math.abs(player.lateral) > HALF - 1.05;
    if (Math.abs(player.lateral) > HALF - 0.85) {
      player.lateral = Math.sign(player.lateral) * (HALF - 0.85);
      player.latVel *= -0.35;
      player.speed *= 0.92;
      puff(player.root.position.x, player.root.position.y + 0.4, player.root.position.z, "spark", 1.4);
    } else if (hard && player.speed > 8) {
      puff(player.root.position.x, player.root.position.y + 0.25, player.root.position.z, "spark", 0.7);
    }
    if (player.speed > 6 && Math.random() < dt * 10) {
      puff(player.root.position.x, player.root.position.y + 0.2, player.root.position.z, "dust", 0.9);
    }
    if (boosting && Math.random() < 0.7) {
      puff(player.root.position.x, player.root.position.y + 0.35, player.root.position.z, "flame", 1.5);
      puff(player.root.position.x, player.root.position.y + 0.5, player.root.position.z, "smoke", 1.1);
    }
    pads.forEach((pad) => {
      if (!pad.userData.alive) return;
      pad.position.y = yTrack(pad.userData.t) + 1.1 + Math.sin(now / 200) * 0.15;
      const gap = Math.abs(((player.angle - pad.userData.t + Math.PI) % TAU) - Math.PI);
      if (gap < 0.08 && Math.abs(player.lateral - pad.userData.lat) < 1.4) {
        pad.userData.alive = false;
        pad.visible = false;
        nitro = 1;
        coins++;
        flash = 0.35;
        shock = 1;
        puff(pad.position.x, pad.position.y, pad.position.z, "star", 2);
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
  cars.forEach(place);
  scenery.forEach((obj) => {
    obj.getWorldPosition(_near);
    obj.visible = _near.distanceTo(camera.position) > 7;
  });
  bits.forEach((b) => {
    b.life -= dt;
    b.s.position.y += b.vy * dt;
    const k = 0.4 + (0.55 - b.life) * (b.kind === "flame" ? 3 : 2);
    b.s.scale.setScalar(Math.max(0.2, k));
    b.s.material.opacity = Math.max(0, b.life * 1.8);
    if (b.life <= 0) { scene.remove(b.s); b.dead = true; }
  });
  for (let i = bits.length - 1; i >= 0; i--) if (bits[i].dead) bits.splice(i, 1);
  const rank = 1 + cars.filter((c) => c !== player && progress(c) > progress(player)).length;
  const label = ordinal(rank);
  document.getElementById("pos").innerHTML = label[0] + "<small>" + label.slice(1) + "</small>";
  document.getElementById("lap").textContent = "LAP " + Math.min(LAPS, player.lap + 1) + "/" + LAPS;
  const showT = state === "countdown" ? 0 : raceT;
  document.getElementById("time").textContent = Math.floor(showT / 60) + ":" + (showT % 60).toFixed(2).padStart(5, "0");
  document.getElementById("spd").textContent = String(Math.round(player.speed * 8));
  document.getElementById("nitroFill").style.width = Math.round(nitro * 100) + "%";
  drawMap();
  const back = player.angle - (mobile ? 0.36 : 0.46);
  const y = yTrack(player.angle);
  camera.position.set(Math.cos(back) * (R + player.lateral * 0.2), y + (mobile ? 5.8 : 5.1), Math.sin(back) * (R + player.lateral * 0.2));
  camera.lookAt(Math.cos(player.angle + 0.1) * (R + player.lateral), y + 0.7, Math.sin(player.angle + 0.1) * (R + player.lateral));
  fovKick = Math.max(0, fovKick - dt * 12);
  camera.fov = baseFov + player.speed * 0.16 + fovKick;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  paintFx(dt, boosting);
}
function paintFx(dt, boosting) {
  fxCtx.clearRect(0, 0, fx.width, fx.height);
  if (boosting && !reduce) {
    fxCtx.strokeStyle = "rgba(255,255,255,.45)";
    fxCtx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const x = (i * 97 + raceT * 400) % fx.width;
      fxCtx.beginPath();
      fxCtx.moveTo(x, 0);
      fxCtx.lineTo(x + 30, fx.height);
      fxCtx.stroke();
    }
  }
  if (shock > 0) {
    shock -= dt * 1.4;
    const r = (1 - shock) * Math.min(fx.width, fx.height) * 0.45;
    fxCtx.strokeStyle = "rgba(255,220,120," + shock + ")";
    fxCtx.lineWidth = 8;
    fxCtx.beginPath();
    fxCtx.arc(fx.width / 2, fx.height * 0.62, r, 0, TAU);
    fxCtx.stroke();
  }
  flash = Math.max(0, flash - dt * 1.6);
  document.getElementById("flash").style.opacity = String(flash * 0.45);
}
function drawMap() {
  const c = document.getElementById("map");
  const g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = "#243044";
  g.lineWidth = 6;
  g.beginPath(); g.ellipse(60, 42, 40, 26, 0, 0, TAU); g.stroke();
  cars.forEach((car) => {
    g.fillStyle = car.player ? "#ff4d4d" : "#1b2433";
    g.beginPath();
    g.arc(60 + Math.cos(car.angle) * 40, 42 + Math.sin(car.angle) * 26, car.player ? 4.5 : 3, 0, TAU);
    g.fill();
  });
}
function finish() {
  if (state === "finished") return;
  state = "finished";
  gas = false; nitroHeld = false;
  const order = [...cars].sort((a, b) => progress(b) - progress(a));
  document.getElementById("p1").textContent = order[0].name;
  document.getElementById("p2").textContent = order[1].name;
  document.getElementById("p3").textContent = order[2].name;
  const rank = order.indexOf(player) + 1;
  document.getElementById("result").textContent = ordinal(rank) + "  ·  " + coins + " STARS  ·  " + document.getElementById("time").textContent;
  document.getElementById("finish").classList.add("show");
  flash = 0.4;
  try { parent.postMessage({ source: "synthplay-sdk", type: "SCORE", score: (4 - rank) * 1000 + coins * 50 }, "*"); } catch (err) { /* standalone */ }
}
cars.forEach(place);
requestAnimationFrame(frame);
