import * as THREE from "./three.module.js";

const LANGS = ["en", "zh-CN", "ja", "ko", "es", "pt-BR"];
const LANG_CHOICE = {
  en: { short: "EN", name: "English" },
  "zh-CN": { short: "中文", name: "简体中文" },
  ja: { short: "日本語", name: "日本語" },
  ko: { short: "한국어", name: "한국어" },
  es: { short: "ES", name: "Español" },
  "pt-BR": { short: "PT", name: "Português (BR)" }
};
const UI = {
  en: {
    kicker: "CANDY SHELL TOY", title: "Crisp Pinch",
    hint: "Press, pinch, or drag the toy",
    bare: "The shell is gone. It is still soft.",
    newToy: "New toy", cracks: "cracks", fail: "This toy needs WebGL.",
    flavors: [
      ["Milk Bun", "A warm glaze over custard dough."],
      ["Peach Drop", "Blush candy around a soft heart."],
      ["Cloud Puff", "Sky sugar over marshmallow."],
      ["Paw Mochi", "Caramel coat, berry pads."],
      ["Citrus Gem", "Peel-bright shell, sunny gel."]
    ]
  },
  "zh-CN": {
    kicker: "糖壳软糖", title: "脆壳轻捏",
    hint: "按住、双指捏合，或拖着揉",
    bare: "糖壳碎完了，里面还是软的。",
    newToy: "换一个", cracks: "次碎裂", fail: "这个玩具需要 WebGL。",
    flavors: [
      ["奶香小包", "暖釉包着奶黄软芯。"],
      ["蜜桃软心", "粉色糖衣裹着软桃心。"],
      ["云朵糖壳", "天青色糖壳，棉花软芯。"],
      ["爪垫软糖", "焦糖外壳，莓色肉垫。"],
      ["柑皮糖晶", "亮橙糖皮，晴黄软芯。"]
    ]
  },
  ja: {
    kicker: "砂糖の殻", title: "クリスプピンチ",
    hint: "押す、つまむ、ドラッグ",
    bare: "殻は割れました。中はまだやわらかい。",
    newToy: "別のおもちゃ", cracks: "ひび", fail: "このおもちゃには WebGL が必要です。",
    flavors: [
      ["ミルクパン", "カスタード生地に暖かい釉薬。"],
      ["ピーチドロップ", "桃色の糖衣と柔らかい芯。"],
      ["クラウドパフ", "空色の砂糖とマシュマロ。"],
      ["にくきゅうもち", "キャラメルの殻とベリーの肉球。"],
      ["シトラスジェム", "橙の皮と黄色いジェル。"]
    ]
  },
  ko: {
    kicker: "설탕 껍질", title: "크리스프 핀치",
    hint: "누르거나 꼬집거나 끌어 보세요",
    bare: "껍질이 다 갈라졌어요. 속은 아직 말랑해요.",
    newToy: "새 장난감", cracks: "금", fail: "이 장난감은 WebGL이 필요합니다.",
    flavors: [
      ["밀크 번", "커스터드 반죽 위의 따뜻한 설탕옷."],
      ["복숭아 드롭", "분홍 사탕 껍질과 부드러운 심."],
      ["구름 퍼프", "하늘색 설탕과 마시멜로."],
      ["젤리 발바닥", "캐러멜 껍질, 베리색 패드."],
      ["시트러스 젬", "오렌지 껍질과 노란 젤."]
    ]
  },
  es: {
    kicker: "JUGUETE DE CÁSCARA", title: "Pellizco Crujiente",
    hint: "Pulsa, pellizca o arrastra",
    bare: "La cáscara se fue. Sigue blando.",
    newToy: "Otro juguete", cracks: "grietas", fail: "Este juguete necesita WebGL.",
    flavors: [
      ["Bollito de leche", "Glaseado tibio sobre crema."],
      ["Gota de durazno", "Caramelo rosa y corazón blando."],
      ["Nube de azúcar", "Azúcar de cielo y malvavisco."],
      ["Garra de mochi", "Capa de caramelo y almohadillas."],
      ["Gema cítrica", "Cáscara naranja y gel soleado."]
    ]
  },
  "pt-BR": {
    kicker: "BRINQUEDO DE CASCA", title: "Beliscada Crocante",
    hint: "Aperte, belisque ou arraste",
    bare: "A casca acabou. Ainda está macio.",
    newToy: "Novo brinquedo", cracks: "rachaduras", fail: "Este brinquedo precisa de WebGL.",
    flavors: [
      ["Pãozinho de leite", "Cobertura morna sobre creme."],
      ["Gota de pêssego", "Bala rosa e miolo macio."],
      ["Nuvem de açúcar", "Açúcar de céu e marshmallow."],
      ["Pata de mochi", "Camada de caramelo e almofadas."],
      ["Gema cítrica", "Casca laranja e gel ensolarado."]
    ]
  }
};

const FLAVORS = [
  { id: "bun", shell: "#fff1d2", deep: "#e4b56a", inner: "#f0b429", innerDeep: "#d4842a", pad: null, leaf: null, bgTop: "#4a305c", bgMid: "#241628", bgBot: "#100910", accent: "#f0c56e", pedestal: "#f7f1e6", vein: "#e4d3b4", rim: "#e6c36a" },
  { id: "peach", shell: "#ffd5e0", deep: "#ff9bb6", inner: "#ff5d7a", innerDeep: "#d63a5c", pad: null, leaf: "#7dbe6a", bgTop: "#5a2848", bgMid: "#2a1424", bgBot: "#140910", accent: "#ff8fab", pedestal: "#fbe8ee", vein: "#f3c9d4", rim: "#e7b3c0" },
  { id: "cloud", shell: "#eaf7ff", deep: "#c5dff2", inner: "#cbb6ff", innerDeep: "#8d6ad8", pad: null, leaf: null, bgTop: "#2a3e62", bgMid: "#1a2040", bgBot: "#0c1020", accent: "#d7c6ff", pedestal: "#eef3fb", vein: "#d5deee", rim: "#c9d6ea" },
  { id: "paw", shell: "#e8943a", deep: "#c56a22", inner: "#ff7aa2", innerDeep: "#e45480", pad: "#ffd0e0", leaf: null, bgTop: "#4a3018", bgMid: "#24160e", bgBot: "#120c08", accent: "#ffb36b", pedestal: "#f6ecdf", vein: "#e6d2b8", rim: "#e0b36a" },
  { id: "citrus", shell: "#ffb15a", deep: "#ff861f", inner: "#ffe566", innerDeep: "#f0b400", pad: null, leaf: "#8fce6a", bgTop: "#5a3414", bgMid: "#2a180c", bgBot: "#140c08", accent: "#ffc14d", pedestal: "#fbf3e4", vein: "#f0ddb8", rim: "#efc56a" }
];

const TABLE_Y = -0.7;
const FLAKE_MAX = 150;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const PAW_BLOBS = [
  { x: 0, y: 0, z: -0.06, rx: 0.62, ry: 0.24, rz: 0.5, toe: false },
  { x: -0.38, y: 0.05, z: 0.28, rx: 0.2, ry: 0.16, rz: 0.22, toe: true },
  { x: -0.13, y: 0.07, z: 0.46, rx: 0.18, ry: 0.15, rz: 0.22, toe: true },
  { x: 0.13, y: 0.07, z: 0.46, rx: 0.18, ry: 0.15, rz: 0.22, toe: true },
  { x: 0.38, y: 0.05, z: 0.28, rx: 0.2, ry: 0.16, rz: 0.22, toe: true }
];
const CLOUD = [
  { x: 0, y: 0.02, z: 0, r: 0.5 },
  { x: 0.48, y: 0, z: 0.1, r: 0.36 },
  { x: -0.46, y: 0.03, z: 0.08, r: 0.34 },
  { x: 0.1, y: 0.04, z: -0.44, r: 0.33 },
  { x: -0.08, y: -0.02, z: 0.48, r: 0.34 },
  { x: 0.24, y: 0.2, z: 0.16, r: 0.22 },
  { x: -0.22, y: 0.18, z: -0.16, r: 0.2 },
  { x: 0, y: 0.32, z: 0.02, r: 0.26 }
];

function detectLang() {
  try {
    const saved = localStorage.getItem("crisp-pinch-lang");
    if (LANGS.includes(saved)) return saved;
  } catch (err) { /* private mode */ }
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) return "zh-CN";
  if (nav.startsWith("pt")) return "pt-BR";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("es")) return "es";
  return "en";
}

let lang = detectLang();
const ui = () => UI[lang] || UI.en;

function hash(n) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function ellipsoidFar(dir, blob) {
  const ox = -blob.x / blob.rx;
  const oy = -blob.y / blob.ry;
  const oz = -blob.z / blob.rz;
  const dx = dir.x / blob.rx;
  const dy = dir.y / blob.ry;
  const dz = dir.z / blob.rz;
  const a = dx * dx + dy * dy + dz * dz;
  const b = 2 * (ox * dx + oy * dy + oz * dz);
  const c0 = ox * ox + oy * oy + oz * oz - 1;
  const disc = b * b - 4 * a * c0;
  if (disc < 0 || a < 1e-8) return 0;
  const s = Math.sqrt(disc);
  return Math.max(0, (-b + s) / (2 * a));
}

function pawRadius(dir) {
  let far = 0;
  for (const blob of PAW_BLOBS) far = Math.max(far, ellipsoidFar(dir, blob));
  return far || 0.2;
}

function pawPad(x, y, z) {
  if (y < 0) return false;
  const mainDx = x / 0.28;
  const mainDz = (z + 0.02) / 0.2;
  if (mainDx * mainDx + mainDz * mainDz < 1 && z < 0.18 && y > 0.02) return true;
  for (const b of PAW_BLOBS) {
    if (!b.toe) continue;
    const dx = (x - b.x) / (b.rx * 0.72);
    const dz = (z - b.z) / (b.rz * 0.72);
    if (dx * dx + dz * dz < 1 && y > b.y - 0.02) return true;
  }
  return false;
}

function cloudField(x, y, z) {
  let f = 0;
  for (const b of CLOUD) {
    const dx = x - b.x;
    const dy = y - b.y;
    const dz = z - b.z;
    const q = (dx * dx + dy * dy + dz * dz) / (b.r * b.r);
    f += Math.exp(-q * 1.4);
  }
  return f;
}

function implicitRadius(dir, field, threshold) {
  const f = (t) => field(dir.x * t, dir.y * t, dir.z * t);
  let hi = 1.45;
  for (let i = 0; i < 5 && f(hi) > threshold; i++) hi *= 1.35;
  if (f(0.01) <= threshold) {
    let best = 0;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * hi;
      if (f(t) > threshold) best = t;
    }
    if (best <= 0) return 0.25;
    let lo = best;
    let top = Math.min(hi, best + hi / steps);
    for (let i = 0; i < 10; i++) {
      const m = (lo + top) / 2;
      if (f(m) > threshold) lo = m;
      else top = m;
    }
    return lo;
  }
  let lo = 0;
  for (let i = 0; i < 16; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > threshold) lo = m;
    else hi = m;
  }
  return Math.max(0.15, lo);
}

function analytic(kind, d) {
  const x = d.x;
  const y = d.y;
  const z = d.z;
  if (kind === "bun") {
    let px = x;
    let py = y * 0.8;
    let pz = z;
    if (py < -0.38) py = -0.38 + (py + 0.38) * 0.2;
    const phi = Math.atan2(z, x);
    const radial = Math.hypot(x, z);
    const band = Math.pow(Math.max(0, 1 - y * y), 0.45);
    const pleat = 1 + 0.045 * Math.cos(phi * 11) * band;
    px *= pleat;
    pz *= pleat;
    const cap = Math.exp(-(radial * radial) / 0.16) * Math.max(0, y + 0.15);
    const swirl = phi * 2.2 + radial * 10;
    py += cap * (0.22 + 0.05 * Math.sin(swirl));
    px += cap * 0.04 * Math.cos(swirl);
    pz += cap * 0.04 * Math.sin(swirl);
    return new THREE.Vector3(px, py, pz);
  }
  if (kind === "peach") {
    let px = x * 1.05;
    let py = y * 1.06;
    let pz = z * 0.94;
    const cleft = Math.exp(-(px * px) / 0.018) * Math.max(0, pz) * Math.exp(-((py - 0.02) ** 2) / 0.38);
    pz -= cleft * 0.5;
    const bottom = Math.max(0, -py);
    px *= 1 + bottom * 0.1;
    pz *= 1 + bottom * 0.05;
    py += Math.pow(Math.max(0, py), 2) * 0.24;
    return new THREE.Vector3(px, py, pz);
  }
  const phi = Math.atan2(z, x);
  const ridge = 1 + 0.03 * Math.cos(phi * 8);
  let px = x * ridge * 1.04;
  let pz = z * ridge * 1.04;
  let py = y * 0.68;
  const radial = Math.hypot(x, z);
  const nub = Math.exp(-(radial * radial) / 0.018) * Math.max(0, y);
  py += nub * 0.34;
  return new THREE.Vector3(px, py, pz);
}

function sampleRaw(kind, theta, phi) {
  const dir = new THREE.Vector3(
    Math.sin(theta) * Math.cos(phi),
    Math.cos(theta),
    Math.sin(theta) * Math.sin(phi)
  );
  if (kind === "cloud") {
    const t = implicitRadius(dir, cloudField, 0.62);
    return { p: dir.multiplyScalar(t), pad: false };
  }
  if (kind === "paw") {
    const p = dir.clone().multiplyScalar(pawRadius(dir));
    return { p, pad: pawPad(p.x, p.y, p.z) };
  }
  return { p: analytic(kind, dir), pad: false };
}

function buildShape(kind) {
  const segU = 42;
  const segV = 30;
  const rings = segV - 1;
  const rest = [];
  const pads = [];
  const top = sampleRaw(kind, 0, 0);
  rest.push(top.p);
  pads.push(top.pad);
  for (let y = 1; y < segV; y++) {
    const theta = (y / segV) * Math.PI;
    for (let x = 0; x < segU; x++) {
      const s = sampleRaw(kind, theta, (x / segU) * Math.PI * 2);
      rest.push(s.p);
      pads.push(s.pad);
    }
  }
  const bot = sampleRaw(kind, Math.PI, 0);
  rest.push(bot.p);
  pads.push(bot.pad);

  let maxR = 0.0001;
  const center = new THREE.Vector3();
  for (const p of rest) center.add(p);
  center.multiplyScalar(1 / rest.length);
  for (const p of rest) maxR = Math.max(maxR, p.distanceTo(center));
  const fitScale = { bun: 0.86, peach: 0.86, cloud: 0.96, paw: 1.02, citrus: 0.86 };
  const fit = (fitScale[kind] || 0.86) / maxR;
  for (const p of rest) p.sub(center).multiplyScalar(fit);
  let minY = Infinity;
  for (const p of rest) minY = Math.min(minY, p.y);
  const seat = minY + 0.11;
  for (const p of rest) {
    if (p.y < seat) p.y = seat + (p.y - seat) * 0.08;
  }
  minY = Infinity;
  for (const p of rest) minY = Math.min(minY, p.y);
  const sink = { peach: 0.1, citrus: 0.09, cloud: 0.05, paw: 0.04, bun: 0.02 };
  const shift = (-0.7 - (sink[kind] || 0.03)) - minY;
  for (const p of rest) p.y += shift;

  const geo = new THREE.BufferGeometry();
  const arr = new Float32Array(rest.length * 3);
  rest.forEach((p, i) => {
    arr[i * 3] = p.x;
    arr[i * 3 + 1] = p.y;
    arr[i * 3 + 2] = p.z;
  });
  geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const idx = [];
  for (let x = 0; x < segU; x++) {
    const a = 1 + x;
    const b = 1 + ((x + 1) % segU);
    idx.push(0, b, a);
  }
  for (let y = 0; y < rings - 1; y++) {
    for (let x = 0; x < segU; x++) {
      const a = 1 + y * segU + x;
      const b = 1 + y * segU + ((x + 1) % segU);
      const c = a + segU;
      const d = 1 + (y + 1) * segU + ((x + 1) % segU);
      idx.push(a, c, b, b, c, d);
    }
  }
  const botI = rest.length - 1;
  const last = 1 + (rings - 1) * segU;
  for (let x = 0; x < segU; x++) {
    idx.push(botI, last + x, last + ((x + 1) % segU));
  }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal;
  let facing = 0;
  const mid = new THREE.Vector3();
  for (const p of rest) mid.add(p);
  mid.multiplyScalar(1 / rest.length);
  for (let i = 0; i < rest.length; i++) {
    facing += nrm.getX(i) * (rest[i].x - mid.x) + nrm.getY(i) * (rest[i].y - mid.y) + nrm.getZ(i) * (rest[i].z - mid.z);
  }
  if (facing < 0) {
    for (let i = 0; i < idx.length; i += 3) {
      const t = idx[i + 1];
      idx[i + 1] = idx[i + 2];
      idx[i + 2] = t;
    }
    geo.setIndex(idx);
    geo.computeVertexNormals();
  }
  geo.boundingSphere = new THREE.Sphere(mid, 1.8);
  return { geo, rest, pads, mid };
}

function pickAnchors(rest, mid, count, minD) {
  const chosen = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const dir = new THREE.Vector3();
  const rel = new THREE.Vector3();
  for (let i = 0; i < count * 8 && chosen.length < count; i++) {
    const y = 1 - (i / (count * 4)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * golden;
    dir.set(Math.cos(phi) * rad, y, Math.sin(phi) * rad);
    let best = 0;
    let bestD = -Infinity;
    for (let v = 0; v < rest.length; v++) {
      rel.copy(rest[v]).sub(mid).normalize();
      const d = rel.dot(dir);
      if (d > bestD) {
        bestD = d;
        best = v;
      }
    }
    let ok = true;
    for (const c of chosen) {
      if (rest[c].distanceTo(rest[best]) < minD) {
        ok = false;
        break;
      }
    }
    if (ok) chosen.push(best);
  }
  return chosen;
}

function gradientTex(top, mid, bot) {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const g = c.getContext("2d");
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, top);
  grd.addColorStop(0.48, mid);
  grd.addColorStop(1, bot);
  g.fillStyle = grd;
  g.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function marbleTex(base, vein) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = vein;
  g.globalAlpha = 0.45;
  g.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    g.beginPath();
    let x = hash(i * 3) * 80;
    let y = hash(i * 5 + 1) * 256;
    g.moveTo(x, y);
    for (let k = 0; k < 7; k++) {
      x += 50 + hash(i * 9 + k) * 40;
      y += (hash(i * 11 + k) - 0.5) * 36;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function sparkTex() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 30);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.35, "rgba(255,236,200,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeFlakeGeo() {
  const shape = new THREE.Shape();
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.12 * Math.sin(i * 2.1);
    const r = i % 2 === 0 ? 0.95 : 0.7;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.09,
    bevelSegments: 1,
    curveSegments: 1,
    steps: 1
  });
  g.center();
  return g;
}

function makeLeafGeo() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.45, 0.18, 0.85, 0.55, 0.02, 1.15);
  s.bezierCurveTo(-0.8, 0.55, -0.4, 0.16, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.03,
    bevelSegments: 1,
    curveSegments: 8
  });
  g.center();
  g.scale(0.36, 0.36, 0.36);
  return g;
}

class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.lastSquish = 0;
  }
  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }
  crack(big) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const dur = (big ? 0.09 : 0.045) + Math.random() * 0.05;
    const n = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const env = (1 - i / n) ** (big ? 1.3 : 1.8);
      const spike = Math.random() < (big ? 0.45 : 0.3) ? 1 : 0.15;
      data[i] = (Math.random() * 2 - 1) * env * spike;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = big ? 500 : 900;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = (big ? 900 : 1600) + Math.random() * (big ? 1800 : 3800);
    bp.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = big ? 0.55 : 0.32 + Math.random() * 0.15;
    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(this.master);
    src.start();
    const osc = ctx.createOscillator();
    osc.type = "square";
    osc.frequency.value = (big ? 420 : 1600) + Math.random() * 1400;
    const og = ctx.createGain();
    og.gain.setValueAtTime(big ? 0.06 : 0.035, ctx.currentTime);
    og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (big ? 0.07 : 0.03));
    osc.connect(og);
    og.connect(this.master);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }
  squish(level) {
    if (!this.ctx || level < 0.08) return;
    const now = performance.now();
    if (now - this.lastSquish < 90) return;
    this.lastSquish = now;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 68 + Math.random() * 46;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 220;
    const gain = ctx.createGain();
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.07 * level, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start();
    osc.stop(t + 0.18);
  }
  coat() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    [660, 990].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.03;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }
}

const sfx = new Sfx();
let lastBuzz = 0;
function buzz(pattern) {
  if (reduce) return;
  const now = performance.now();
  if (now - lastBuzz < 45) return;
  lastBuzz = now;
  try {
    navigator.vibrate?.(pattern);
  } catch (err) { /* no haptic */ }
}

const canvas = document.getElementById("view");
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
} catch (err) {
  renderer = null;
}
if (!renderer) {
  document.getElementById("fail").hidden = false;
  throw new Error("webgl");
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const coarse = matchMedia("(pointer: coarse)").matches;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.6 : 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 40);
const root = new THREE.Group();
const yaw = new THREE.Group();
const tilt = new THREE.Group();
scene.add(root);
root.add(yaw);
yaw.add(tilt);

scene.add(new THREE.HemisphereLight(0xfff4ea, 0x2a1834, 0.72));
const key = new THREE.DirectionalLight(0xfff6ea, 2.55);
key.position.set(3.1, 5.4, 3.2);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.near = 1;
key.shadow.camera.far = 16;
key.shadow.camera.left = -2.2;
key.shadow.camera.right = 2.2;
key.shadow.camera.top = 2.2;
key.shadow.camera.bottom = -2.2;
key.shadow.bias = -0.0008;
scene.add(key);
const rim = new THREE.DirectionalLight(0x9ec8ff, 1.55);
rim.position.set(-3.6, 2.4, -2.6);
scene.add(rim);
const blush = new THREE.PointLight(0xffb0c8, 7, 9);
blush.position.set(1.5, 0.5, 2.1);
scene.add(blush);
const spec = new THREE.PointLight(0xffffff, 2.4, 7);
spec.position.set(-1.1, 2.5, 1.8);
scene.add(spec);

let envTex = null;
try {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.BoxGeometry(8, 6, 8), new THREE.MeshBasicMaterial({ color: 0x1b1226, side: THREE.BackSide })));
  const windowMat = new THREE.MeshBasicMaterial({ color: 0xfff3df });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3), windowMat);
  win.position.set(-2.1, 1.5, -3.9);
  envScene.add(win);
  const coolWin = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1), new THREE.MeshBasicMaterial({ color: 0xc9e6ff }));
  coolWin.position.set(3.4, 2.1, 0.2);
  coolWin.rotation.y = -Math.PI / 2;
  envScene.add(coolWin);
  const lamp = new THREE.PointLight(0xfff1d4, 50, 18);
  lamp.position.set(-0.6, 2.4, 1.2);
  envScene.add(lamp);
  const pink = new THREE.PointLight(0xff8eb8, 22, 14);
  pink.position.set(2, 0.2, 2);
  envScene.add(pink);
  envTex = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  scene.environment = envTex;
} catch (err) { /* reflections optional */ }

const shadowBlob = new THREE.Mesh(
  new THREE.CircleGeometry(0.78, 40),
  new THREE.MeshBasicMaterial({ color: 0x140c14, transparent: true, opacity: 0.28, depthWrite: false })
);
shadowBlob.rotation.x = -Math.PI / 2;
shadowBlob.position.y = TABLE_Y + 0.004;
scene.add(shadowBlob);

const pedMat = new THREE.MeshPhysicalMaterial({
  color: 0xf7f1e6,
  roughness: 0.32,
  metalness: 0.04,
  clearcoat: 0.72,
  clearcoatRoughness: 0.18,
  envMap: envTex,
  envMapIntensity: 0.9
});
const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 0.32, 56), pedMat);
pedestal.position.y = TABLE_Y - 0.16;
pedestal.receiveShadow = true;
pedestal.castShadow = true;
scene.add(pedestal);
const rimMat = new THREE.MeshPhysicalMaterial({ color: 0xe6c36a, metalness: 0.82, roughness: 0.22, envMap: envTex, envMapIntensity: 1.1 });
const rimRing = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.028, 12, 64), rimMat);
rimRing.rotation.x = Math.PI / 2;
rimRing.position.y = TABLE_Y + 0.002;
scene.add(rimRing);

const flakeGeo = makeFlakeGeo();
const flakeMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  roughness: 0.2,
  metalness: 0.03,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
  sheen: 0.35,
  sheenRoughness: 0.4,
  sheenColor: new THREE.Color("#fff6e4"),
  envMap: envTex,
  envMapIntensity: 1.2
});
const flakeMesh = new THREE.InstancedMesh(flakeGeo, flakeMat, FLAKE_MAX);
flakeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
flakeMesh.frustumCulled = false;
flakeMesh.count = FLAKE_MAX;
const flakeColors = new THREE.InstancedBufferAttribute(new Float32Array(FLAKE_MAX * 3), 3);
flakeMesh.instanceColor = flakeColors;
scene.add(flakeMesh);
const pool = Array.from({ length: FLAKE_MAX }, () => ({
  alive: false,
  pos: new THREE.Vector3(0, -40, 0),
  vel: new THREE.Vector3(),
  quat: new THREE.Quaternion(),
  ang: new THREE.Vector3(),
  sx: 0,
  sy: 0,
  sz: 0,
  age: 0,
  dying: 0
}));

const sparks = [];
const sparkMap = sparkTex();
for (let i = 0; i < 28; i++) {
  const mat = new THREE.SpriteMaterial({
    map: sparkMap,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(0.001);
  sprite.visible = false;
  scene.add(sprite);
  sparks.push({ sprite, mat, vel: new THREE.Vector3(), life: 0, max: 0.4 });
}

const pressGeo = new THREE.CircleGeometry(0.16, 24);
const pressMat = new THREE.MeshBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: 0, depthWrite: false });
const pressA = new THREE.Mesh(pressGeo, pressMat);
const pressB = new THREE.Mesh(pressGeo, pressMat.clone());
pressA.raycast = () => {};
pressB.raycast = () => {};
tilt.add(pressA, pressB);

const dummy = new THREE.Object3D();
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const tmp = new THREE.Vector3();
const tmp2 = new THREE.Vector3();
const axis = new THREE.Vector3();
const radial = new THREE.Vector3();
const nWorld = new THREE.Vector3();
const qAlign = new THREE.Quaternion();
const qTwist = new THREE.Quaternion();
const spinEuler = new THREE.Euler();
const upZ = new THREE.Vector3(0, 0, 1);
const upY = new THREE.Vector3(0, 1, 0);
const camDir = new THREE.Vector3();
const plane = new THREE.Plane();
const hitPoint = new THREE.Vector3();
const target = new THREE.Vector3();
const keyContact = new THREE.Vector3();
const pointers = new Map();

let flavorIndex = 0;
let cracks = 0;
let innerMesh = null;
let shellMesh = null;
let shellMat = null;
let innerMat = null;
let bgTex = null;
let marble = null;
let rest = [];
let cur = [];
let vel = [];
let norm = [];
let restN = [];
let pads = [];
let cover = [];
let coverTarget = [];
let shellCols = null;
let anchors = [];
let specials = [];
let contacts = [];
let held = false;
let strength = 0;
let pinch0 = 0;
let releasePulse = 0;
let coatAge = 0;
let yawAngle = 0.4;
let tiltX = 0;
let tiltZ = 0;
let shiftX = 0;
let shiftZ = 0;
let keyHeld = false;
let lastTime = 0;
const center = new THREE.Vector3();

function candyMaterial(vertexColors, roughness, sheen) {
  return new THREE.MeshPhysicalMaterial({
    color: vertexColors ? 0xffffff : 0xffe0a8,
    roughness,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: vertexColors ? 0.08 : 0.22,
    sheen,
    sheenRoughness: 0.48,
    sheenColor: new THREE.Color("#fff8ee"),
    envMap: envTex,
    envMapIntensity: 1.2,
    vertexColors,
    emissive: vertexColors ? 0x000000 : 0xffc46a,
    emissiveIntensity: vertexColors ? 0 : 0.05
  });
}

function clearSpecials() {
  for (const s of specials) {
    s.mesh.parent?.remove(s.mesh);
    s.mesh.geometry.dispose();
    s.mesh.material.dispose();
  }
  specials = [];
}

function hidePool() {
  for (const p of pool) {
    if (p.alive && p.dying <= 0) {
      p.dying = 0.55;
      p.vel.y += 1.4 + Math.random();
      p.vel.x += (Math.random() - 0.5) * 1.6;
      p.vel.z += (Math.random() - 0.5) * 1.6;
    }
  }
}

function setFlavor(index, recoating) {
  flavorIndex = (index + FLAVORS.length) % FLAVORS.length;
  const flavor = FLAVORS[flavorIndex];
  if (recoating) hidePool();
  clearSpecials();
  if (innerMesh) {
    tilt.remove(innerMesh);
    innerMesh.geometry.dispose();
    innerMat.dispose();
    tilt.remove(shellMesh);
    shellMesh.geometry.dispose();
    shellMat.dispose();
  }
  if (bgTex) bgTex.dispose();
  if (marble) marble.dispose();
  const built = buildShape(flavor.id);
  rest = built.rest;
  pads = built.pads;
  center.copy(built.mid);
  const n = rest.length;
  cur = rest.map((p) => p.clone());
  vel = rest.map(() => new THREE.Vector3());
  norm = rest.map(() => new THREE.Vector3(0, 1, 0));
  restN = rest.map(() => new THREE.Vector3(0, 1, 0));
  cover = new Float32Array(n);
  coverTarget = new Float32Array(n);
  coverTarget.fill(1);

  const innerGeo = built.geo;
  const shellGeo = built.geo.clone();
  shellCols = new Float32Array(n * 3);
  const innerCols = new Float32Array(n * 3);
  const cShell = new THREE.Color(flavor.shell);
  const cDeep = new THREE.Color(flavor.deep);
  const cPad = new THREE.Color(flavor.pad || flavor.shell);
  const cInner = new THREE.Color(flavor.inner);
  const cInnerDeep = new THREE.Color(flavor.innerDeep);
  const col = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const p = rest[i];
    const toasted = THREE.MathUtils.clamp((-p.y) * 0.85, 0, 1);
    const speck = (hash(i + 4) - 0.5) * 0.08;
    if (pads[i]) col.copy(cPad);
    else col.copy(cShell).lerp(cDeep, THREE.MathUtils.clamp(toasted + speck, 0, 1));
    shellCols[i * 3] = col.r;
    shellCols[i * 3 + 1] = col.g;
    shellCols[i * 3 + 2] = col.b;
    col.copy(cInner).lerp(cInnerDeep, toasted * 0.65);
    innerCols[i * 3] = col.r;
    innerCols[i * 3 + 1] = col.g;
    innerCols[i * 3 + 2] = col.b;
  }
  shellGeo.setAttribute("color", new THREE.BufferAttribute(shellCols, 3));
  innerGeo.setAttribute("color", new THREE.BufferAttribute(innerCols, 3));
  const nrm = innerGeo.attributes.normal;
  for (let i = 0; i < n; i++) restN[i].set(nrm.getX(i), nrm.getY(i), nrm.getZ(i));

  shellMat = candyMaterial(true, 0.16, 0.28);
  innerMat = candyMaterial(true, 0.4, 0.9);
  innerMat.clearcoat = 0.18;
  innerMat.clearcoatRoughness = 0.45;
  innerMat.roughness = 0.55;
  innerMat.emissive = new THREE.Color(flavor.inner);
  innerMat.emissiveIntensity = 0.05;
  innerMesh = new THREE.Mesh(innerGeo, innerMat);
  shellMesh = new THREE.Mesh(shellGeo, shellMat);
  innerMesh.castShadow = true;
  shellMesh.castShadow = true;
  tilt.add(innerMesh, shellMesh);

  anchors = pickAnchors(rest, center, 78, 0.2).map((vertex) => ({
    vertex,
    gone: false,
    shock: 0,
    neighbors: []
  }));
  for (let i = 0; i < anchors.length; i++) {
    for (let j = i + 1; j < anchors.length; j++) {
      if (rest[anchors[i].vertex].distanceTo(rest[anchors[j].vertex]) < 0.38) {
        if (anchors[i].neighbors.length < 6) anchors[i].neighbors.push(anchors[j]);
        if (anchors[j].neighbors.length < 6) anchors[j].neighbors.push(anchors[i]);
      }
    }
  }

  let topI = 0;
  for (let i = 1; i < n; i++) if (rest[i].y > rest[topI].y) topI = i;
  if (flavor.leaf) {
    const leaf = new THREE.Mesh(makeLeafGeo(), new THREE.MeshPhysicalMaterial({
      color: flavor.leaf,
      roughness: 0.35,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      sheen: 0.4,
      envMap: envTex,
      envMapIntensity: 1
    }));
    leaf.castShadow = true;
    tilt.add(leaf);
    specials.push({ mesh: leaf, vertex: topI, gone: false, vel: new THREE.Vector3(), ang: new THREE.Vector3() });
  }
  if (flavor.id === "peach" || flavor.id === "citrus") {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.035, 0.16, 10),
      new THREE.MeshPhysicalMaterial({ color: "#6ea85a", roughness: 0.45, clearcoat: 0.3, envMap: envTex })
    );
    stem.castShadow = true;
    tilt.add(stem);
    specials.push({ mesh: stem, vertex: topI, gone: false, vel: new THREE.Vector3(), ang: new THREE.Vector3(), stem: true });
  }

  bgTex = gradientTex(flavor.bgTop, flavor.bgMid, flavor.bgBot);
  scene.background = bgTex;
  marble = marbleTex(flavor.pedestal, flavor.vein);
  pedMat.map = marble;
  pedMat.color.set(flavor.pedestal);
  pedMat.needsUpdate = true;
  rimMat.color.set(flavor.rim);
  document.documentElement.style.setProperty("--accent", flavor.accent);
  document.documentElement.style.setProperty("--bg", flavor.bgBot);
  coatAge = 0;
  releasePulse = 0;
  strength = 0;
  paintUi();
  if (recoating) {
    sfx.unlock();
    sfx.coat();
    buzz(16);
  }
}

function shellLeft() {
  let sum = 0;
  for (let i = 0; i < coverTarget.length; i++) sum += coverTarget[i];
  return coverTarget.length ? sum / coverTarget.length : 1;
}

function paintUi() {
  const u = ui();
  const pair = u.flavors[flavorIndex];
  document.getElementById("kicker").textContent = u.kicker;
  document.getElementById("title").textContent = u.title;
  document.title = u.title;
  document.getElementById("flavorName").textContent = pair[0];
  document.getElementById("flavorLine").textContent = pair[1];
  document.getElementById("newToy").textContent = u.newToy;
  document.getElementById("count").textContent = String(cracks);
  document.getElementById("countLabel").textContent = u.cracks;
  const bare = shellLeft() < 0.06 && coatAge > 0.45;
  document.getElementById("hint").textContent = bare ? u.bare : u.hint;
  canvas.setAttribute("aria-label", u.title + ". " + (bare ? u.bare : u.hint));
  document.getElementById("fail").textContent = u.fail;
  document.documentElement.lang = lang === "zh-CN" ? "zh-CN" : lang;
  const swatches = document.getElementById("swatches");
  swatches.setAttribute("aria-label", u.newToy);
  swatches.replaceChildren();
  FLAVORS.forEach((flavor, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch";
    btn.style.background = `radial-gradient(circle at 35% 30%, #fff, ${flavor.shell} 45%, ${flavor.inner} 78%)`;
    btn.setAttribute("aria-pressed", String(i === flavorIndex));
    btn.setAttribute("aria-label", u.flavors[i][0]);
    btn.addEventListener("click", () => {
      if (i === flavorIndex) setFlavor(i, true);
      else setFlavor(i, true);
    });
    swatches.append(btn);
  });
  syncLang();
}

function syncLang() {
  const choice = LANG_CHOICE[lang] || LANG_CHOICE.en;
  document.getElementById("langShort").textContent = choice.short;
  document.getElementById("langBtn").setAttribute("aria-label", "Language, " + choice.name);
  document.querySelectorAll("#langChoices button").forEach((item) => {
    item.setAttribute("aria-checked", String(item.dataset.lang === lang));
  });
}

function applyLang(code) {
  if (!LANGS.includes(code)) return;
  lang = code;
  try { localStorage.setItem("crisp-pinch-lang", code); } catch (err) { /* private mode */ }
  paintUi();
}

function setupLang() {
  const btn = document.getElementById("langBtn");
  const menu = document.getElementById("langMenu");
  const list = document.getElementById("langList");
  const choices = document.getElementById("langChoices");
  if ("commandForElement" in HTMLButtonElement.prototype) {
    btn.setAttribute("commandfor", "langMenu");
    btn.setAttribute("command", "toggle-popover");
  } else {
    btn.setAttribute("popovertarget", "langMenu");
  }
  LANGS.forEach((code) => {
    const item = document.createElement("button");
    item.type = "button";
    item.dataset.lang = code;
    item.lang = code;
    item.setAttribute("role", "menuitemradio");
    item.setAttribute("aria-checked", "false");
    item.textContent = LANG_CHOICE[code].name;
    item.addEventListener("click", () => {
      applyLang(code);
      if (menu.matches(":popover-open")) menu.hidePopover();
    });
    choices.append(item);
  });
  let fromKeyboard = false;
  btn.addEventListener("pointerdown", () => { fromKeyboard = false; });
  btn.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") fromKeyboard = true;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!menu.matches(":popover-open")) btn.click();
    else focusLangItem(event.key === "ArrowUp");
  });
  function langItems() {
    return [...choices.querySelectorAll("button")];
  }
  function focusLangItem(last) {
    const items = langItems();
    const current = items.find((item) => item.getAttribute("aria-checked") === "true");
    (last ? items[items.length - 1] : (current || items[0])).focus();
  }
  menu.addEventListener("toggle", (event) => {
    const open = event.newState === "open";
    btn.setAttribute("aria-expanded", String(open));
    if (!open) return;
    if (fromKeyboard) focusLangItem(false);
    fromKeyboard = false;
    if (CSS.supports("position-area: block-end")) return;
    const anchor = btn.getBoundingClientRect();
    menu.style.position = "fixed";
    menu.style.margin = "0";
    menu.style.inset = "auto";
    const box = menu.getBoundingClientRect();
    let top = anchor.bottom + 8;
    if (top + box.height > window.innerHeight - 8) top = Math.max(8, anchor.top - box.height - 8);
    let left = anchor.right - box.width;
    left = Math.max(8, Math.min(left, window.innerWidth - box.width - 8));
    menu.style.top = top + "px";
    menu.style.left = left + "px";
  });
  if (!("focusGroup" in HTMLElement.prototype)) {
    list.setAttribute("role", "menu");
    list.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const items = langItems();
      const index = items.indexOf(document.activeElement);
      if (index < 0) return;
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
        : (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
      event.preventDefault();
      items[next].focus();
    });
  }
  syncLang();
}

function frameCamera() {
  const w = canvas.clientWidth || innerWidth;
  const h = canvas.clientHeight || innerHeight;
  const aspect = w / Math.max(1, h);
  camera.aspect = aspect;
  camera.fov = aspect < 0.85 ? 36 : 28;
  const dist = aspect < 0.85 ? 3.85 : 3.45;
  camera.position.set(0.42, 0.78, dist);
  camera.lookAt(0, 0.02, 0);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function localHit(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects([shellMesh, innerMesh], false);
  if (hits.length) return innerMesh.worldToLocal(hits[0].point.clone());
  camera.getWorldDirection(camDir);
  root.getWorldPosition(tmp);
  plane.setFromNormalAndCoplanarPoint(camDir, tmp);
  if (raycaster.ray.intersectPlane(plane, hitPoint)) {
    const local = innerMesh.worldToLocal(hitPoint.clone());
    const len = local.length();
    if (len > 0.9) local.multiplyScalar(0.9 / len);
    if (len > 0.05) return local;
  }
  return null;
}

function refreshContacts() {
  contacts = [];
  if (keyHeld) {
    let best = 0;
    let bestD = -Infinity;
    for (let i = 0; i < rest.length; i++) {
      const d = rest[i].z * 0.9 + rest[i].y * 0.2;
      if (d > bestD) {
        bestD = d;
        best = i;
      }
    }
    contacts.push(keyContact.copy(rest[best]));
    return;
  }
  for (const p of pointers.values()) {
    const hit = localHit(p.x, p.y);
    if (hit) contacts.push(hit);
  }
  if (pointers.size >= 2) {
    const pts = [...pointers.values()];
    const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (!pinch0) pinch0 = d;
  } else pinch0 = 0;
}

function pinchAmount() {
  if (pointers.size < 2 || !pinch0) return 0;
  const pts = [...pointers.values()];
  const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  return THREE.MathUtils.clamp((pinch0 - d) / (pinch0 * 0.42), 0, 1);
}

function spawnFlake(pos, normal, color, scale, speed) {
  let slot = pool.findIndex((p) => !p.alive);
  if (slot < 0) slot = pool.reduce((best, p, i, arr) => (p.age > arr[best].age ? i : best), 0);
  const item = pool[slot];
  item.alive = true;
  item.pos.copy(pos);
  item.vel.copy(normal).multiplyScalar(speed);
  item.vel.x += (Math.random() - 0.5) * 0.9;
  item.vel.y += 0.35 + Math.random() * 0.7;
  item.vel.z += (Math.random() - 0.5) * 0.9;
  qTwist.setFromAxisAngle(upZ, Math.random() * Math.PI * 2);
  qAlign.setFromUnitVectors(upZ, normal);
  item.quat.copy(qAlign).multiply(qTwist);
  item.ang.set((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);
  item.sx = scale * (0.75 + Math.random() * 0.45);
  item.sy = scale * (0.7 + Math.random() * 0.5);
  item.sz = scale * 0.22;
  item.age = 0;
  item.dying = 0;
  flakeColors.setXYZ(slot, color.r, color.g, color.b);
  flakeColors.needsUpdate = true;
}

function burstSparks(pos, color) {
  let made = 0;
  for (const spark of sparks) {
    if (spark.life > 0) continue;
    spark.life = 0.28 + Math.random() * 0.25;
    spark.max = spark.life;
    spark.sprite.visible = true;
    spark.sprite.position.copy(pos);
    spark.vel.set((Math.random() - 0.5) * 1.4, 0.4 + Math.random() * 1.2, (Math.random() - 0.5) * 1.4);
    spark.mat.color.copy(color);
    spark.mat.opacity = 1;
    made += 1;
    if (made >= 2) break;
  }
}

function detach(anchor) {
  if (anchor.gone) return;
  anchor.gone = true;
  const i = anchor.vertex;
  const reach = 0.2;
  const reach2 = reach * reach;
  for (let v = 0; v < rest.length; v++) {
    if (rest[v].distanceToSquared(rest[i]) < reach2) coverTarget[v] = 0;
  }
  tmp.copy(cur[i]).addScaledVector(norm[i], 0.045);
  innerMesh.localToWorld(tmp);
  nWorld.copy(norm[i]).transformDirection(innerMesh.matrixWorld);
  const color = new THREE.Color(shellCols[i * 3], shellCols[i * 3 + 1], shellCols[i * 3 + 2]);
  spawnFlake(tmp, nWorld, color, 0.1 + Math.random() * 0.045, 0.55 + Math.random() * 1.15);
  if (Math.random() < 0.85) {
    tmp2.copy(tmp).addScaledVector(nWorld, 0.02);
    spawnFlake(tmp2, nWorld, color, 0.05 + Math.random() * 0.03, 1.1 + Math.random());
  }
  burstSparks(tmp, color);
  cracks += 1;
  for (const nb of anchor.neighbors) {
    if (nb.gone || nb.shock > 0) continue;
    tmp.copy(rest[nb.vertex]).sub(cur[nb.vertex]);
    const strain = tmp.dot(restN[nb.vertex]);
    if (strain > 0.035 || strength > 0.78) {
      if (Math.random() < 0.32) nb.shock = 0.03 + Math.random() * 0.08;
    }
  }
  for (const special of specials) {
    if (!special.gone && special.vertex === i) releaseSpecial(special);
  }
}

function releaseSpecial(special) {
  if (special.gone) return;
  special.gone = true;
  special.mesh.getWorldPosition(tmp);
  special.mesh.getWorldQuaternion(qAlign);
  scene.add(special.mesh);
  special.mesh.position.copy(tmp);
  special.mesh.quaternion.copy(qAlign);
  nWorld.set(0, 1, 0.25).normalize();
  special.vel.copy(nWorld).multiplyScalar(1.3);
  special.vel.x += (Math.random() - 0.5);
  special.ang.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(6);
}

function simulate(dt) {
  const n = rest.length;
  const chasing = strength > 0.02 && contacts.length > 0;
  const kSpring = reduce ? 70 : 42;
  const damp = reduce ? 18 : 6.4;
  for (let i = 0; i < n; i++) {
    target.copy(rest[i]);
    if (chasing) {
      for (let c = 0; c < contacts.length; c++) {
        const contact = contacts[c];
        const dist = rest[i].distanceTo(contact);
        const fall = Math.exp(-(dist * dist) / 0.2);
        if (fall < 0.02) continue;
        axis.copy(contact);
        if (axis.lengthSq() < 1e-6) axis.set(0, 0, 1);
        axis.normalize();
        const along = rest[i].dot(axis);
        radial.copy(rest[i]).addScaledVector(axis, -along);
        const push = strength * fall;
        target.addScaledVector(axis, -0.55 * push);
        if (radial.lengthSq() > 1e-6) target.addScaledVector(radial.normalize(), radialLength(rest[i], axis) * 0.22 * push);
        target.addScaledVector(axis, -along * 0.22 * push);
      }
    }
    if (!reduce && releasePulse > 0.01) {
      const wob = Math.sin(lastTime * 0.011 + i * 0.17) * 0.02 * releasePulse;
      target.addScaledVector(restN[i], wob);
    } else if (!reduce && !held) {
      target.addScaledVector(restN[i], Math.sin(lastTime * 0.0016 + rest[i].y * 4) * 0.005);
    }
    tmp.copy(target).sub(cur[i]).multiplyScalar(kSpring).addScaledVector(vel[i], -damp);
    vel[i].addScaledVector(tmp, dt);
    cur[i].addScaledVector(vel[i], dt);
  }
  const ip = innerMesh.geometry.attributes.position;
  for (let i = 0; i < n; i++) ip.setXYZ(i, cur[i].x, cur[i].y, cur[i].z);
  ip.needsUpdate = true;
  innerMesh.geometry.computeVertexNormals();
  const nrm = innerMesh.geometry.attributes.normal;
  for (let i = 0; i < n; i++) norm[i].set(nrm.getX(i), nrm.getY(i), nrm.getZ(i));
  const sp = shellMesh.geometry.attributes.position;
  for (let i = 0; i < n; i++) {
    cover[i] += (coverTarget[i] - cover[i]) * (1 - Math.exp(-dt * 12));
    const c = cover[i];
    if (c < 0.04) tmp.copy(cur[i]).addScaledVector(norm[i], -0.16);
    else tmp.copy(cur[i]).addScaledVector(norm[i], 0.036 * c);
    sp.setXYZ(i, tmp.x, tmp.y, tmp.z);
  }
  sp.needsUpdate = true;
  shellMesh.geometry.computeVertexNormals();
}

function radialLength(restV, axisV) {
  const along = restV.dot(axisV);
  const x = restV.x - axisV.x * along;
  const y = restV.y - axisV.y * along;
  const z = restV.z - axisV.z * along;
  return Math.hypot(x, y, z);
}

function crackPass(dt) {
  if (coatAge < 0.55) return;
  if (strength < 0.22) return;
  let burst = 0;
  for (const anchor of anchors) {
    if (anchor.gone) continue;
    if (anchor.shock > 0) {
      anchor.shock -= dt;
      if (anchor.shock <= 0) {
        detach(anchor);
        burst += 1;
      }
      continue;
    }
    const i = anchor.vertex;
    tmp.copy(rest[i]).sub(cur[i]);
    const inward = tmp.dot(restN[i]);
    let influence = 0;
    for (let c = 0; c < contacts.length; c++) {
      const dist = rest[i].distanceTo(contacts[c]);
      influence = Math.max(influence, Math.exp(-(dist * dist) / 0.16));
    }
    const threshold = 0.05 - influence * 0.03;
    if (influence > 0.34 && inward > threshold) {
      detach(anchor);
      burst += 1;
    }
  }
  if (burst) {
    document.getElementById("count").textContent = String(cracks);
    if (shellLeft() < 0.06) paintUi();
    sfx.crack(burst > 2);
    buzz(burst > 2 ? [12, 24, 10] : 10);
  }
}

function updateSpecials(dt) {
  for (const special of specials) {
    if (!special.gone) {
      const i = special.vertex;
      const lift = special.stem ? 0.16 : 0.14;
      special.mesh.position.copy(cur[i]).addScaledVector(norm[i], lift);
      if (special.stem) special.mesh.position.y += 0.07;
      qAlign.setFromUnitVectors(upY, norm[i]);
      special.mesh.quaternion.copy(qAlign);
      if (!special.stem) special.mesh.rotateX(-0.7);
      if (coverTarget[i] === 0) releaseSpecial(special);
    } else {
      special.vel.y -= 9.2 * dt;
      special.mesh.position.addScaledVector(special.vel, dt);
      special.mesh.rotateX(special.ang.x * dt);
      special.mesh.rotateY(special.ang.y * dt);
      const rad = Math.hypot(special.mesh.position.x, special.mesh.position.z);
      if (rad < 1.15 && special.mesh.position.y < TABLE_Y + 0.04) {
        special.mesh.position.y = TABLE_Y + 0.04;
        if (special.vel.y < 0) special.vel.y *= -0.3;
        special.vel.x *= 0.8;
        special.vel.z *= 0.8;
      }
    }
  }
}

function updatePool(dt) {
  for (let i = 0; i < FLAKE_MAX; i++) {
    const item = pool[i];
    if (!item.alive) {
      dummy.position.set(0, -40, 0);
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      flakeMesh.setMatrixAt(i, dummy.matrix);
      continue;
    }
    item.age += dt;
    item.vel.y -= 9.2 * dt;
    item.pos.addScaledVector(item.vel, dt);
    const rad = Math.hypot(item.pos.x, item.pos.z);
    if (rad < 1.18 && item.pos.y < TABLE_Y + 0.02) {
      item.pos.y = TABLE_Y + 0.02;
      if (item.vel.y < 0) item.vel.y *= -0.3;
      item.vel.x *= 0.84;
      item.vel.z *= 0.84;
      item.ang.multiplyScalar(0.92);
    } else if (item.pos.y < -2.6) item.alive = false;
    if (item.dying > 0) {
      item.dying -= dt;
      item.sx *= 0.9;
      item.sy *= 0.9;
      item.sz *= 0.9;
      if (item.dying <= 0) item.alive = false;
    }
    spinEuler.set(item.ang.x * dt, item.ang.y * dt, item.ang.z * dt);
    qTwist.setFromEuler(spinEuler);
    item.quat.multiply(qTwist);
    dummy.position.copy(item.pos);
    dummy.quaternion.copy(item.quat);
    dummy.scale.set(item.sx, item.sy, item.sz);
    dummy.updateMatrix();
    flakeMesh.setMatrixAt(i, dummy.matrix);
  }
  flakeMesh.instanceMatrix.needsUpdate = true;
}

function updateSparks(dt) {
  for (const spark of sparks) {
    if (spark.life <= 0) continue;
    spark.life -= dt;
    spark.vel.y -= 1.5 * dt;
    spark.sprite.position.addScaledVector(spark.vel, dt);
    const t = Math.max(0, spark.life / spark.max);
    spark.mat.opacity = t;
    spark.sprite.scale.setScalar(0.025 + (1 - t) * 0.035);
    if (spark.life <= 0) {
      spark.sprite.visible = false;
      spark.mat.opacity = 0;
    }
  }
}

function updatePose(dt) {
  coatAge += dt;
  let tx = 0;
  let tz = 0;
  let sx = 0;
  let sz = 0;
  if (contacts[0] && strength > 0.02) {
    tx = THREE.MathUtils.clamp(contacts[0].z * strength * 0.4, -0.4, 0.4);
    tz = THREE.MathUtils.clamp(-contacts[0].x * strength * 0.4, -0.4, 0.4);
    sx = contacts[0].x * strength * 0.05;
    sz = contacts[0].z * strength * 0.05;
  }
  const blend = 1 - Math.exp(-dt * 8);
  tiltX += (tx - tiltX) * blend;
  tiltZ += (tz - tiltZ) * blend;
  shiftX += (sx - shiftX) * blend;
  shiftZ += (sz - shiftZ) * blend;
  if (!reduce && !held) yawAngle += dt * 0.22 * (1 - strength);
  yaw.rotation.y = yawAngle;
  tilt.rotation.x = tiltX;
  tilt.rotation.z = tiltZ;
  tilt.position.set(shiftX, 0, shiftZ);
  const intro = reduce ? 1 : 1 - Math.exp(-coatAge * 6);
  const squash = 1 - strength * 0.07;
  const wide = 1 + strength * 0.045;
  tilt.scale.set(intro * wide, intro * squash, intro * wide);
  root.position.y = reduce ? 0 : Math.sin(lastTime * 0.0013) * 0.025;
  shadowBlob.scale.setScalar(1 + strength * 0.18);

  placePress(pressA, pressMat, contacts[0], (held || keyHeld) ? strength : 0);
  placePress(pressB, pressB.material, contacts[1], contacts.length > 1 ? strength : 0);
}

function placePress(mesh, material, contact, amount) {
  mesh.visible = Boolean(contact) && amount > 0.05;
  material.opacity = mesh.visible ? amount * 0.4 : 0;
  if (!contact) return;
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < cur.length; i++) {
    const dx = cur[i].x - contact.x;
    const dy = cur[i].y - contact.y;
    const dz = cur[i].z - contact.z;
    const d = dx * dx + dy * dy + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  mesh.position.copy(cur[best]).addScaledVector(norm[best], 0.05);
  qAlign.setFromUnitVectors(upZ, norm[best]);
  mesh.quaternion.copy(qAlign);
}

function loop(now) {
  const dt = Math.min(0.033, (now - lastTime) / 1000 || 0.016);
  lastTime = now;
  refreshContacts();
  const want = keyHeld ? 0.82 : held ? (pointers.size >= 2 ? Math.max(0.45, pinchAmount()) : 0.74) : 0;
  strength += (want - strength) * (1 - Math.exp(-dt * (held || keyHeld ? 9 : 5)));
  if ((held || keyHeld) && strength > 0.2) sfx.squish(strength);
  releasePulse *= Math.exp(-dt * 1.7);
  simulate(dt);
  crackPass(dt);
  updateSpecials(dt);
  updatePool(dt);
  updateSparks(dt);
  updatePose(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

canvas.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.pointerType === "mouse") return;
  canvas.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  held = true;
  pinch0 = 0;
  sfx.unlock();
  buzz(8);
});
canvas.addEventListener("pointermove", (event) => {
  const p = pointers.get(event.pointerId);
  if (!p) return;
  p.x = event.clientX;
  p.y = event.clientY;
});
function endPointer(event) {
  if (!pointers.has(event.pointerId)) return;
  pointers.delete(event.pointerId);
  pinch0 = 0;
  if (pointers.size === 0) {
    held = false;
    releasePulse = 1;
  }
}
canvas.addEventListener("pointerup", endPointer);
canvas.addEventListener("pointercancel", endPointer);

window.addEventListener("keydown", (event) => {
  if (event.target.closest("button")) return;
  if (event.code === "Space") {
    event.preventDefault();
    if (!keyHeld) {
      keyHeld = true;
      sfx.unlock();
      buzz(8);
    }
  } else if (event.key === "n" || event.key === "N") {
    setFlavor(flavorIndex + 1, true);
  }
});
window.addEventListener("keyup", (event) => {
  if (event.code === "Space") {
    keyHeld = false;
    releasePulse = 1;
  }
});
document.getElementById("newToy").addEventListener("click", () => setFlavor(flavorIndex + 1, true));
window.addEventListener("resize", frameCamera);

setupLang();
setFlavor(0, false);
frameCamera();
updatePool(0);
requestAnimationFrame(loop);

