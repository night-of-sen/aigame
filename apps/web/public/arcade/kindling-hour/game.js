/**
 * Kindling Hour — an original cozy firewood-splitting toy for synthplay.games.
 * Code, textures, and sounds in this folder are original.
 * Nothing here is taken from screen.toys or shapiro500/screentoys.
 * Three.js (MIT) is the shared arcade build. cannon-es (MIT) is vendored.
 */
import * as THREE from "../mineworld/js/three.module.js";
import * as CANNON from "./vendor/cannon-es.js";

const SAVE_KEY = "kindling-hour-v1";
const LANGS = ["en", "zh-CN", "ja", "ko", "es", "pt-BR"];
const LANG_CHOICE = {
  en: { short: "EN", name: "English" },
  "zh-CN": { short: "中文", name: "中文" },
  ja: { short: "日本語", name: "日本語" },
  ko: { short: "한국어", name: "한국어" },
  es: { short: "ES", name: "Español" },
  "pt-BR": { short: "PT", name: "Português" }
};
const LOG_LEN = 1.04;
const STUMP_TOP = 0.56;
const WOODS = [
  { id: "pine", unlock: 0, hits: 1, radius: 0.21, f0: 214, swatch: "#e7c99a", bark: ["#d7b07a", "#a67c4a", "#6b4524"], ring: ["#f6e6cc", "#e4c48e", "#c49658"], fiber: ["#fff3df", "#f0d7ae", "#d9b88a"] },
  { id: "birch", unlock: 8, hits: 1, radius: 0.2, f0: 248, swatch: "#f4f0e6", bark: ["#f3f0e8", "#d9d3c6", "#b7b0a4"], ring: ["#fff8ee", "#f3e2c4", "#e2c89a"], fiber: ["#fffaf2", "#f6e7cf", "#e6d2b0"], birch: true },
  { id: "oak", unlock: 18, hits: 2, radius: 0.25, f0: 142, swatch: "#c9964e", bark: ["#6d4b2e", "#3e2918", "#2a1a10"], ring: ["#f0d7a4", "#d7a85c", "#b8883e"], fiber: ["#f6e2bc", "#e2c48a", "#c9a266"] },
  { id: "cherry", unlock: 32, hits: 2, radius: 0.22, f0: 176, swatch: "#d07a68", bark: ["#5c3834", "#3a2222", "#241416"], ring: ["#f0c2b0", "#d48470", "#b86452"], fiber: ["#f8d8cc", "#e8b09e", "#d49280"] },
  { id: "walnut", unlock: 52, hits: 3, radius: 0.24, f0: 118, swatch: "#8a5a32", bark: ["#3a2a22", "#241610", "#140e0c"], ring: ["#c48a52", "#8d5a30", "#6a3e22"], fiber: ["#e2c09a", "#c49868", "#a67c48"] },
  { id: "ironbark", unlock: 78, hits: 3, radius: 0.255, f0: 96, swatch: "#d7b48a", bark: ["#2c261f", "#161310", "#0e0c0a"], ring: ["#e6c89a", "#c49a62", "#8d6840"], fiber: ["#f3ddb8", "#e2c48e", "#c4a06a"] }
];

const UI = {
  en: {
    kicker: "A HEARTH TOY", title: "Kindling Hour",
    hint: "Drag to look around. Tap the log to split it.",
    logs: "LOGS", streak: "STREAK", best: "BEST",
    clean: "Clean split", hauled: "The pile was carried to the shed.",
    mute: "Mute sounds", unmute: "Play sounds", woodsLabel: "Woods",
    woods: { pine: "Pine", birch: "Birch", oak: "Oak", cherry: "Cherry", walnut: "Walnut", ironbark: "Ironbark" },
    locked: (name, n) => `${name}, unlocks at ${n} logs`,
    fresh: (name) => `New wood: ${name}`,
    streakPop: (n) => `Streak ${n}`,
    live: (logs, streak, wood) => `${wood}. ${logs} logs split. Streak ${streak}.`
  },
  "zh-CN": {
    kicker: "炉边玩具", title: "劈柴时分",
    hint: "拖动环顾四周。点按木柴，把它劈开。",
    logs: "已劈", streak: "连劈", best: "最佳",
    clean: "正中劈开", hauled: "这堆柴已经抱进柴棚。",
    mute: "关闭声音", unmute: "打开声音", woodsLabel: "木种",
    woods: { pine: "松木", birch: "白桦", oak: "橡木", cherry: "樱桃木", walnut: "胡桃木", ironbark: "铁皮木" },
    locked: (name, n) => `${name}，劈满 ${n} 根后解锁`,
    fresh: (name) => `新木种：${name}`,
    streakPop: (n) => `连劈 ${n}`,
    live: (logs, streak, wood) => `${wood}。已劈 ${logs} 根。连劈 ${streak}。`
  },
  ja: {
    kicker: "炉端の玩具", title: "薪のひととき",
    hint: "ドラッグで見回す。丸太をタップして割る。",
    logs: "割った数", streak: "連続", best: "最高",
    clean: "芯で割れた", hauled: "薪の山は小屋へ運ばれました。",
    mute: "音を消す", unmute: "音を出す", woodsLabel: "木の種類",
    woods: { pine: "松", birch: "白樺", oak: "オーク", cherry: "桜", walnut: "くるみ", ironbark: "鉄皮" },
    locked: (name, n) => `${name}は${n}本で解禁`,
    fresh: (name) => `新しい木：${name}`,
    streakPop: (n) => `連続 ${n}`,
    live: (logs, streak, wood) => `${wood}。${logs}本割った。連続 ${streak}。`
  },
  ko: {
    kicker: "난로 옆 장난감", title: "장작의 시간",
    hint: "드래그로 둘러보고, 통나무를 눌러 쪼개세요.",
    logs: "개수", streak: "연속", best: "최고",
    clean: "정중앙", hauled: "장작더미를 헛간으로 옮겼습니다.",
    mute: "소리 끄기", unmute: "소리 켜기", woodsLabel: "나무",
    woods: { pine: "소나무", birch: "자작나무", oak: "참나무", cherry: "벚나무", walnut: "호두나무", ironbark: "철피목" },
    locked: (name, n) => `${name}, ${n}개에 열림`,
    fresh: (name) => `새 나무: ${name}`,
    streakPop: (n) => `연속 ${n}`,
    live: (logs, streak, wood) => `${wood}. ${logs}개. 연속 ${streak}.`
  },
  es: {
    kicker: "UN JUGUETE DE HOGAR", title: "Hora de leña",
    hint: "Arrastra para mirar. Toca el tronco para partirlo.",
    logs: "TRONCOS", streak: "RACHA", best: "MEJOR",
    clean: "Corte limpio", hauled: "La pila se llevó al cobertizo.",
    mute: "Silenciar", unmute: "Activar sonido", woodsLabel: "Maderas",
    woods: { pine: "Pino", birch: "Abedul", oak: "Roble", cherry: "Cerezo", walnut: "Nogal", ironbark: "Corteza de hierro" },
    locked: (name, n) => `${name}, se abre a los ${n}`,
    fresh: (name) => `Madera nueva: ${name}`,
    streakPop: (n) => `Racha ${n}`,
    live: (logs, streak, wood) => `${wood}. ${logs} troncos. Racha ${streak}.`
  },
  "pt-BR": {
    kicker: "UM BRINQUEDO DE LAREIRA", title: "Hora da lenha",
    hint: "Arraste para olhar. Toque no tronco para rachar.",
    logs: "TORAS", streak: "SEQUÊNCIA", best: "MELHOR",
    clean: "Rachado no meio", hauled: "A pilha foi levada para o galpão.",
    mute: "Silenciar", unmute: "Ativar som", woodsLabel: "Madeiras",
    woods: { pine: "Pinheiro", birch: "Bétula", oak: "Carvalho", cherry: "Cerejeira", walnut: "Nogueira", ironbark: "Casca-de-ferro" },
    locked: (name, n) => `${name}, abre com ${n} toras`,
    fresh: (name) => `Madeira nova: ${name}`,
    streakPop: (n) => `Sequência ${n}`,
    live: (logs, streak, wood) => `${wood}. ${logs} toras. Sequência ${streak}.`
  }
};

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 820;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeIn = (u) => u * u;
const easeOut = (u) => 1 - (1 - u) ** 3;
function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw && typeof raw === "object") return raw;
  } catch { /* private mode */ }
  return {};
}
const save = loadSave();
function detectLang() {
  if (LANGS.includes(save.lang)) return save.lang;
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
save.logs = Number(save.logs) || 0;
save.best = Number(save.best) || 0;
save.muted = Boolean(save.muted);
function persist() {
  save.lang = lang;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* quota */ }
}

let current = WOODS.find((w) => w.id === save.wood && save.logs >= w.unlock) || WOODS[0];
save.wood = current.id;
let hp = current.hits;
let streak = 0;
let lastSplit = 0;
let announced = new Set(WOODS.filter((w) => save.logs >= w.unlock).map((w) => w.id));

function paintHud() {
  const u = ui();
  document.getElementById("kicker").textContent = u.kicker;
  document.getElementById("title").textContent = u.title;
  document.title = u.title;
  const hint = document.getElementById("hint");
  hint.textContent = u.hint;
  hint.hidden = save.logs > 0;
  document.getElementById("logCount").textContent = String(save.logs);
  document.getElementById("streakCount").textContent = String(streak);
  document.getElementById("bestCount").textContent = String(save.best);
  document.getElementById("logLabel").textContent = u.logs;
  document.getElementById("streakLabel").textContent = u.streak;
  document.getElementById("bestLabel").textContent = u.best;
  document.getElementById("woodName").textContent = u.woods[current.id];
  const pips = document.getElementById("pips");
  pips.replaceChildren();
  for (let i = 0; i < current.hits; i++) {
    const dot = document.createElement("i");
    if (i < hp) dot.className = "on";
    pips.append(dot);
  }
  document.getElementById("woods").setAttribute("aria-label", u.woodsLabel);
  for (const w of WOODS) {
    const btn = document.querySelector(`#woods button[data-wood="${w.id}"]`);
    if (!btn) continue;
    const open = save.logs >= w.unlock;
    const name = u.woods[w.id];
    btn.disabled = !open;
    btn.setAttribute("aria-pressed", String(w.id === current.id));
    btn.setAttribute("aria-label", open ? name : u.locked(name, w.unlock));
    btn.replaceChildren();
    const sw = document.createElement("i");
    sw.style.background = w.swatch;
    const label = document.createElement("span");
    label.textContent = name;
    btn.append(sw, label);
    if (!open) {
      const sub = document.createElement("small");
      sub.textContent = String(w.unlock);
      btn.append(sub);
    }
  }
  const mute = document.getElementById("muteBtn");
  mute.setAttribute("aria-pressed", String(save.muted));
  mute.setAttribute("aria-label", save.muted ? u.unmute : u.mute);
  document.getElementById("wave").style.display = save.muted ? "none" : "";
  document.documentElement.lang = lang === "zh-CN" ? "zh-CN" : lang;
  syncLang();
  document.getElementById("live").textContent = u.live(save.logs, streak, u.woods[current.id]);
}

let toastLeft = 0;
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("on");
  toastLeft = 2.6;
}
function popCombo(text) {
  const el = document.getElementById("combo");
  el.textContent = text;
  el.classList.remove("on");
  void el.offsetWidth;
  el.classList.add("on");
}

function syncLang() {
  const choice = LANG_CHOICE[lang] || LANG_CHOICE.en;
  document.getElementById("langShort").textContent = choice.short;
  const btn = document.getElementById("langBtn");
  btn.setAttribute("aria-label", "Language, " + choice.name);
  document.querySelectorAll("#langChoices button").forEach((item) => {
    item.setAttribute("aria-checked", String(item.dataset.lang === lang));
  });
}
function setupLang() {
  const btn = document.getElementById("langBtn");
  const menu = document.getElementById("langMenu");
  const list = document.getElementById("langList");
  const choices = document.getElementById("langChoices");
  const popoverOK = "popover" in HTMLElement.prototype;
  if (popoverOK && "commandForElement" in HTMLButtonElement.prototype) {
    btn.setAttribute("commandfor", "langMenu");
    btn.setAttribute("command", "toggle-popover");
  } else if (popoverOK) {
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
      lang = code;
      persist();
      paintHud();
      if (popoverOK && menu.matches(":popover-open")) menu.hidePopover();
      if (!popoverOK) closeManual();
    });
    choices.append(item);
  });
  function items() { return [...choices.querySelectorAll("button")]; }
  function focusItem(last) {
    const all = items();
    const currentItem = all.find((item) => item.getAttribute("aria-checked") === "true");
    (last ? all[all.length - 1] : (currentItem || all[0])).focus();
  }
  let fromKeyboard = false;
  function closeManual() {
    menu.classList.remove("manual-open");
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }
  function openManual() {
    menu.hidden = false;
    menu.classList.add("manual-open");
    btn.setAttribute("aria-expanded", "true");
    const anchor = btn.getBoundingClientRect();
    menu.style.position = "fixed";
    menu.style.margin = "0";
    menu.style.inset = "auto";
    const box = menu.getBoundingClientRect();
    let top = anchor.bottom + 8;
    if (top + box.height > innerHeight - 8) top = Math.max(8, anchor.top - box.height - 8);
    let left = anchor.right - box.width;
    left = Math.max(8, Math.min(left, innerWidth - box.width - 8));
    menu.style.top = top + "px";
    menu.style.left = left + "px";
    if (fromKeyboard) focusItem(false);
    fromKeyboard = false;
  }
  if (!popoverOK) {
    menu.hidden = true;
    btn.addEventListener("click", () => {
      if (menu.classList.contains("manual-open")) closeManual();
      else openManual();
    });
  }
  btn.addEventListener("pointerdown", () => { fromKeyboard = false; });
  btn.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") fromKeyboard = true;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const open = popoverOK ? menu.matches(":popover-open") : menu.classList.contains("manual-open");
    if (!open) btn.click();
    else focusItem(event.key === "ArrowUp");
  });
  if (popoverOK) {
    menu.addEventListener("toggle", (event) => {
      const open = event.newState === "open";
      btn.setAttribute("aria-expanded", String(open));
      if (!open) return;
      if (fromKeyboard) focusItem(false);
      fromKeyboard = false;
      if (CSS.supports("position-area: block-end")) return;
      const anchor = btn.getBoundingClientRect();
      menu.style.position = "fixed";
      menu.style.margin = "0";
      menu.style.inset = "auto";
      const box = menu.getBoundingClientRect();
      let top = anchor.bottom + 8;
      if (top + box.height > innerHeight - 8) top = Math.max(8, anchor.top - box.height - 8);
      let left = anchor.right - box.width;
      left = Math.max(8, Math.min(left, innerWidth - box.width - 8));
      menu.style.top = top + "px";
      menu.style.left = left + "px";
    });
  }
  if (!("focusGroup" in HTMLElement.prototype)) {
    list.setAttribute("role", "menu");
    list.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const all = items();
      const index = all.indexOf(document.activeElement);
      if (index < 0) return;
      const next = event.key === "Home" ? 0 : event.key === "End" ? all.length - 1
        : (index + (event.key === "ArrowUp" ? -1 : 1) + all.length) % all.length;
      event.preventDefault();
      all[next].focus();
    });
  }
  document.getElementById("muteBtn").addEventListener("click", () => {
    save.muted = !save.muted;
    if (save.muted) stopAir();
    else ensureAudio();
    persist();
    paintHud();
  });
}

let actx = null;
let master = null;
let noiseBuf = null;
let air = null;
function ensureAudio() {
  if (save.muted) return null;
  try {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain();
    master.gain.value = 0.85;
    master.connect(actx.destination);
    const n = Math.floor(actx.sampleRate * 1.2);
    noiseBuf = actx.createBuffer(1, n, actx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
  }
  if (actx.state === "suspended") actx.resume();
  if (!air) startAir();
  return actx;
  } catch {
    return null;
  }
}
function startAir() {
  if (!actx || air || save.muted) return;
  const src = actx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const filter = actx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 380;
  const gain = actx.createGain();
  gain.gain.value = 0.018;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
  air = src;
}
function stopAir() {
  if (!air) return;
  try { air.stop(); } catch { /* already stopped */ }
  air = null;
}
function burstNoise(freq, q, dur, gainV) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = freq;
  bp.Q.value = q;
  const g = ctx.createGain();
  const t = ctx.currentTime;
  g.gain.setValueAtTime(gainV, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(bp);
  bp.connect(g);
  g.connect(master);
  src.start(t);
  src.stop(t + dur + 0.02);
}
function tone(freq, dur, type, gainV, slide) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const o = ctx.createOscillator();
  o.type = type;
  const t = ctx.currentTime;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gainV, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g);
  g.connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}
function playWhoosh() {
  burstNoise(700, 0.7, 0.16, 0.1);
}
function playImpact(wood, clean, finalHit) {
  tone(wood.f0 * (finalHit ? 0.62 : 0.8), 0.2, "sine", finalHit ? 0.42 : 0.22, 42);
  tone(wood.f0, finalHit ? 0.28 : 0.12, "triangle", finalHit ? 0.16 : 0.08, wood.f0 * 0.5);
  burstNoise(finalHit ? 1500 : 900, finalHit ? 0.8 : 1.4, finalHit ? 0.12 : 0.07, finalHit ? 0.28 : 0.14);
  if (clean && finalHit) tone(wood.f0 * 3.2, 0.09, "sine", 0.07, wood.f0 * 2);
  if (finalHit) burstNoise(320, 0.6, 0.18, 0.12);
}
function playKnock(scale = 1) {
  tone(180, 0.07, "sine", 0.08 * scale, 90);
  burstNoise(900, 2, 0.04, 0.05 * scale);
}
function playChime(notes) {
  const ctx = ensureAudio();
  if (!ctx) return;
  notes.forEach((freq, i) => {
    const o = ctx.createOscillator();
    o.type = "triangle";
    const t = ctx.currentTime + i * 0.07;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.3);
  });
}

function makeCanvas(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
function barkTexture(colors, seed, birch) {
  return makeCanvas(256, 512, (g, w, h) => {
    const r = rnd(seed);
    g.fillStyle = colors[0];
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      g.strokeStyle = colors[1 + (i % 2)];
      g.globalAlpha = 0.22 + r() * 0.45;
      g.lineWidth = 1 + r() * 3.2;
      const x = r() * w;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + (r() - 0.5) * 24, h * 0.33, x + (r() - 0.5) * 24, h * 0.66, x + (r() - 0.5) * 12, h);
      g.stroke();
    }
    g.globalAlpha = 1;
    if (birch) {
      g.strokeStyle = "#3e382f";
      for (let i = 0; i < 36; i++) {
        g.globalAlpha = 0.55 + r() * 0.4;
        g.lineWidth = 1 + r() * 1.6;
        const y = r() * h;
        const x = r() * w;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + 8 + r() * 22, y + (r() - 0.5) * 3);
        g.stroke();
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const x = r() * w;
        const y = r() * h;
        const rad = 8 + r() * 14;
        const grd = g.createRadialGradient(x, y, 1, x, y, rad);
        grd.addColorStop(0, colors[2]);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x, y, rad, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.09)";
      g.fillRect(r() * w, r() * h, 2, 2);
    }
  });
}
function ringTexture(colors, seed) {
  return makeCanvas(256, 256, (g, w, h) => {
    const r = rnd(seed);
    const cx = w / 2;
    const cy = h / 2;
    const grd = g.createRadialGradient(cx, cy, 8, cx, cy, w * 0.5);
    grd.addColorStop(0, colors[0]);
    grd.addColorStop(1, colors[2]);
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    for (let i = 16; i >= 1; i--) {
      g.strokeStyle = i % 2 ? colors[1] : colors[2];
      g.globalAlpha = 0.55 + (i % 3) * 0.12;
      g.lineWidth = 1.5 + (i % 3);
      g.beginPath();
      g.ellipse(cx + (r() - 0.5) * 4, cy + (r() - 0.5) * 4, i * 7.1, i * 6.6, r() * 0.3, 0, Math.PI * 2);
      g.stroke();
    }
    g.globalAlpha = 0.28;
    g.strokeStyle = "#4a3018";
    g.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const a = r() * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a) * 120, cy + Math.sin(a) * 120);
      g.stroke();
    }
    g.globalAlpha = 1;
  });
}
function fiberTexture(colors, seed) {
  return makeCanvas(256, 256, (g, w, h) => {
    const r = rnd(seed);
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, colors[0]);
    grd.addColorStop(0.5, colors[1]);
    grd.addColorStop(1, colors[0]);
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 0.45;
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = i % 4 === 0 ? colors[2] : "rgba(255,255,255,0.35)";
      g.lineWidth = i % 5 === 0 ? 2 : 1;
      const y = (i / 70) * h + r() * 3;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y + (r() - 0.5) * 6);
      g.stroke();
    }
    g.globalAlpha = 0.35;
    g.strokeStyle = "rgba(80,40,20,0.55)";
    for (let i = 0; i < 5; i++) {
      const y = r() * h;
      g.beginPath();
      g.moveTo(r() * w * 0.3, y);
      g.lineTo(w * (0.4 + r() * 0.6), y + (r() - 0.5) * 10);
      g.stroke();
    }
    g.globalAlpha = 1;
  });
}

function attachMaterials() {
  WOODS.forEach((wood, index) => {
    const bark = barkTexture(wood.bark, 11 + index * 17, wood.birch);
    bark.wrapS = THREE.RepeatWrapping;
    bark.wrapT = THREE.RepeatWrapping;
    bark.repeat.set(1, 1);
    const end = ringTexture(wood.ring, 40 + index * 9);
    const fiber = fiberTexture(wood.fiber, 80 + index * 13);
    wood.barkMat = new THREE.MeshStandardMaterial({ map: bark, roughness: 0.94, metalness: 0, envMapIntensity: 0.22 });
    wood.endMat = new THREE.MeshStandardMaterial({ map: end, roughness: 0.58, metalness: 0.02, envMapIntensity: 0.4 });
    wood.cutMat = new THREE.MeshStandardMaterial({ map: fiber, roughness: 0.46, metalness: 0.03, envMapIntensity: 0.55, side: THREE.FrontSide });
    wood.chip = new THREE.Color(wood.fiber[1]);
  });
}

let renderer;
let scene;
let camera;
let sun;
let lanternLight;
let world;
let log = null;
let crack = null;
let restY = 0;
let pivot;
let drop = null;
let respawnIn = 0;
let landHold = 0;
let queued = false;
let queuedClean = true;
let swing = null;
let shake = 0;
let time = 0;
let idleT = 0;
let userOrbit = false;
const pieces = [];
const pieceCache = new Map();
let slots = [];
let rank = 0;
const cam = { yaw: 0.78, pitch: 0.46, zoom: 1, distBase: 4.7, target: new THREE.Vector3(0.72, 0.55, 0.02) };
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const gatherTarget = new THREE.Vector3();
const chips = [];
const motes = [];
let chipGeo;
let shardGeo;
let softTex;

function fullLogGeometry(radius, length) {
  const geo = new THREE.CylinderGeometry(radius, radius * 0.985, length, 28, 1);
  // A real rotation, so the bark faces outward. Axis Y lands along X.
  geo.rotateZ(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}
function halfGeometry(radius, length) {
  const geo = new THREE.CylinderGeometry(radius, radius, length, 18, 1, false, 0, Math.PI);
  geo.applyMatrix4(new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 1, 0)
  ));
  geo.computeBoundingBox();
  const center = geo.boundingBox.getCenter(new THREE.Vector3());
  geo.translate(-center.x, -center.y, -center.z);
  geo.computeVertexNormals();
  return geo;
}
function pieceTemplate(wood) {
  if (pieceCache.has(wood.id)) return pieceCache.get(wood.id);
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(halfGeometry(wood.radius, LOG_LEN), [wood.barkMat, wood.endMat, wood.endMat]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  const cut = new THREE.Mesh(new THREE.PlaneGeometry(LOG_LEN * 0.985, wood.radius * 1.98), wood.cutMat);
  cut.position.z = -wood.radius / 2 + 0.0015;
  cut.rotation.y = Math.PI;
  cut.receiveShadow = true;
  group.add(cut);
  pieceCache.set(wood.id, group);
  return group;
}
function stackQuaternion(jitter) {
  const lay = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2 + jitter);
  return new THREE.Quaternion().multiplyQuaternions(yaw, lay);
}
function makeSlots(rankIndex) {
  const cols = 4;
  const spacing = 0.56;
  const x0 = 1.22 + (rankIndex % 2) * 0.28;
  const z = 0.02 - rankIndex * 0.92;
  return Array.from({ length: cols }, (_, i) => ({ x: x0 + i * spacing, z, top: 0.02 }));
}
function takeSlot(radius) {
  if (!slots.length) slots = makeSlots(rank);
  let idx = 0;
  for (let i = 1; i < slots.length; i++) if (slots[i].top < slots[idx].top - 0.0001) idx = i;
  if (slots[idx].top > 1.22) {
    rank += 1;
    slots = makeSlots(rank);
    idx = 0;
  }
  const slot = slots[idx];
  const y = slot.top + radius / 2;
  slot.top = y + radius / 2;
  const jitter = ((idx + rank) % 2 === 0 ? -1 : 1) * 0.02;
  return { x: slot.x, y, z: slot.z, q: stackQuaternion(jitter) };
}

function showLog(animated) {
  const geo = fullLogGeometry(current.radius, LOG_LEN);
  if (!log) {
    log = new THREE.Mesh(geo, [current.barkMat, current.endMat, current.endMat]);
    log.castShadow = true;
    log.receiveShadow = true;
    const crackMat = new THREE.MeshStandardMaterial({ color: 0x1a100c, roughness: 1 });
    crack = new THREE.Mesh(new THREE.BoxGeometry(LOG_LEN * 0.86, 0.02, 0.05), crackMat);
    log.add(crack);
    scene.add(log);
  } else {
    log.geometry.dispose();
    log.geometry = geo;
    log.material = [current.barkMat, current.endMat, current.endMat];
  }
  restY = STUMP_TOP + current.radius * 0.98;
  crack.position.set(0, current.radius + 0.01, 0);
  crack.visible = false;
  crack.scale.set(1, 1, 0.35);
  hp = current.hits;
  log.visible = true;
  log.rotation.set(0, 0, 0);
  log.scale.set(1, 1, 1);
  if (animated && !reduce) {
    drop = { t: 0, dur: 0.4 };
    log.position.set(0, restY + 0.95, 0);
  } else {
    drop = null;
    log.position.set(0, restY, 0);
  }
  layoutAxe();
  paintHud();
}
function layoutAxe() {
  const strikeY = restY + current.radius;
  // Grip sits above the log. The head hangs to local -Y and meets the crown when the swing is down.
  pivot.position.set(0.02, strikeY + 0.92, 0.18);
}
function updateCrack() {
  const damage = 1 - hp / current.hits;
  crack.visible = damage > 0.01;
  crack.scale.z = 0.35 + damage * 3.4;
}

const woodMat = new CANNON.Material("wood");
const groundMat = new CANNON.Material("ground");

function spawnHalves(clean) {
  const wood = current;
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const mesh = pieceTemplate(wood).clone();
    const y = restY + 0.06;
    const z = side * (wood.radius * 0.62);
    mesh.position.set(0, y, z);
    if (side < 0) mesh.rotation.y = Math.PI;
    scene.add(mesh);
    const body = new CANNON.Body({
      mass: 1.15,
      material: woodMat,
      linearDamping: 0.2,
      angularDamping: 0.42,
      allowSleep: true
    });
    body.addShape(new CANNON.Box(new CANNON.Vec3(LOG_LEN / 2, wood.radius, wood.radius / 2)));
    body.position.set(mesh.position.x, mesh.position.y, mesh.position.z);
    body.quaternion.set(mesh.quaternion.x, mesh.quaternion.y, mesh.quaternion.z, mesh.quaternion.w);
    const spin = clean ? 1.1 : 2.4;
    body.velocity.set(
      (clean ? 0.28 : 0.7) + Math.random() * 0.35,
      (clean ? 3.05 : 2.45) + Math.random() * 0.45,
      side * ((clean ? 1.85 : 2.45) + Math.random() * 0.4)
    );
    body.angularVelocity.set(
      (Math.random() - 0.5) * spin,
      (Math.random() - 0.5) * spin,
      side * (clean ? 1.4 : 3.2)
    );
    world.addBody(body);
    pieces.push({ mesh, body, wood, mode: "live", age: 0, from: null, to: null, t: 0 });
  }
}
function beginGather(piece) {
  if (piece.mode !== "live") return;
  piece.mode = "gather";
  piece.t = 0;
  world.removeBody(piece.body);
  const slot = takeSlot(piece.wood.radius);
  piece.from = {
    p: piece.mesh.position.clone(),
    q: piece.mesh.quaternion.clone()
  };
  piece.to = slot;
}
function finishGather(piece) {
  piece.mode = "stacked";
  piece.mesh.position.set(piece.to.x, piece.to.y, piece.to.z);
  piece.mesh.quaternion.copy(piece.to.q);
  playKnock(0.7);
  maybeHaul();
}
function maybeHaul() {
  if (pieces.length < 48) return;
  if (pieces.some((p) => p.mode !== "stacked")) return;
  for (const piece of pieces) scene.remove(piece.mesh);
  pieces.length = 0;
  rank = 0;
  slots = makeSlots(0);
  toast(ui().hauled);
}

function burst(origin, color, count) {
  const n = reduce ? Math.ceil(count / 3) : count;
  let made = 0;
  for (const chip of chips) {
    if (chip.on) continue;
    chip.on = true;
    chip.life = 0.55 + Math.random() * 0.45;
    chip.age = 0;
    chip.mesh.visible = true;
    chip.mesh.position.copy(origin);
    chip.mesh.position.y += 0.05;
    chip.mesh.scale.setScalar(0.025 + Math.random() * 0.045);
    if (Math.random() > 0.7) chip.mesh.scale.set(0.07, 0.012, 0.02);
    chip.mesh.material.color.copy(color);
    chip.vel.set((Math.random() - 0.5) * 2.4, 1.2 + Math.random() * 2.2, (Math.random() - 0.5) * 2.4);
    chip.spin.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    made += 1;
    if (made >= n) break;
  }
  for (const mote of motes) {
    if (mote.on) continue;
    mote.on = true;
    mote.life = 0.45 + Math.random() * 0.35;
    mote.age = 0;
    mote.mesh.visible = true;
    mote.mesh.position.copy(origin);
    mote.mesh.material.opacity = 0.65;
    mote.vel.set((Math.random() - 0.5) * 0.8, 0.4 + Math.random() * 0.8, (Math.random() - 0.5) * 0.8);
    if (motes.filter((m) => m.on).length > 8) break;
  }
}

function onImpact(clean) {
  if (!log || !log.visible || drop) return;
  shake = Math.max(shake, reduce ? 0 : (hp === 1 ? 0.055 : 0.028));
  const finalHit = hp <= 1;
  playImpact(current, clean, finalHit);
  const hit = new THREE.Vector3(0, restY + current.radius * 0.8, 0);
  burst(hit, current.chip, finalHit ? 16 : 7);
  if (!finalHit) {
    hp -= 1;
    updateCrack();
    log.userData.shake = 0.22;
    lastSplit = performance.now();
    paintHud();
    return;
  }
  const now = performance.now();
  if (now - lastSplit > 5000) streak = 0;
  streak += 1;
  lastSplit = now;
  save.logs += 1;
  if (streak > save.best) save.best = streak;
  spawnHalves(clean);
  log.visible = false;
  respawnIn = 0.42;
  const u = ui();
  if (clean) popCombo(u.clean);
  else if (streak >= 2) popCombo(u.streakPop(streak));
  if (streak > 0 && streak % 5 === 0) playChime([523, 659, 784]);
  for (const wood of WOODS) {
    if (save.logs >= wood.unlock && !announced.has(wood.id)) {
      announced.add(wood.id);
      if (wood.unlock > 0) {
        save.wood = wood.id;
        current = wood;
        toast(u.fresh(u.woods[wood.id]));
        playChime([392, 494, 587, 784]);
      }
    }
  }
  persist();
  paintHud();
  const sdk = window.SynthPlay;
  if (sdk && typeof sdk.submitScore === "function") sdk.submitScore(save.logs);
}

function requestChop(clean) {
  ensureAudio();
  if (swing || drop || respawnIn > 0 || !log || !log.visible) {
    queued = true;
    queuedClean = clean;
    return;
  }
  swing = { phase: "windup", t: 0, clean, struck: false };
}
function tryChop(clientX, clientY) {
  if (!log || !log.visible) {
    requestChop(true);
    return;
  }
  const rect = renderer.domElement.getBoundingClientRect();
  ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObject(log, false);
  if (!hits.length) return;
  const local = log.worldToLocal(hits[0].point.clone());
  const clean = Math.abs(local.z) < current.radius * 0.42 && local.y > 0 && Math.abs(local.x) < LOG_LEN * 0.36;
  requestChop(clean);
}
function updateSwing(dt) {
  const ready = -0.68;
  const wind = -1.05;
  const strike = 0.04;
  const breathe = reduce ? 0 : Math.sin(time * 1.35) * 0.03;
  if (!swing) {
    pivot.rotation.z += ((ready + breathe) - pivot.rotation.z) * (1 - Math.exp(-8 * dt));
    pivot.rotation.x += (-0.1 - pivot.rotation.x) * (1 - Math.exp(-8 * dt));
    return;
  }
  swing.t += dt;
  if (swing.phase === "windup") {
    const u = Math.min(1, swing.t / 0.08);
    pivot.rotation.z = ready + (wind - ready) * u;
    if (u >= 1) {
      swing.phase = "strike";
      swing.t = 0;
      playWhoosh();
    }
  } else if (swing.phase === "strike") {
    const u = Math.min(1, swing.t / (reduce ? 0.1 : 0.15));
    const e = u * u;
    pivot.rotation.z = wind + (strike - wind) * e;
    pivot.rotation.x = -0.1 + e * 0.12;
    if (u >= 1 && !swing.struck) {
      swing.struck = true;
      swing.phase = "recoil";
      swing.t = 0;
      onImpact(swing.clean);
    }
  } else {
    const u = Math.min(1, swing.t / 0.2);
    pivot.rotation.z = strike + (ready - strike) * easeOut(u);
    if (u >= 1) swing = null;
  }
}

function buildYard() {
  scene.fog = new THREE.Fog(0xe7a078, 8, 22);
  const sky = makeCanvas(1024, 512, (g, w, h) => {
    const r = rnd(3);
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#1a2744");
    grad.addColorStop(0.32, "#6a3a56");
    grad.addColorStop(0.5, "#e8885c");
    grad.addColorStop(0.6, "#ffd0a0");
    grad.addColorStop(0.7, "#c9845a");
    grad.addColorStop(1, "#3a2a22");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    const sunGrad = g.createRadialGradient(w * 0.7, h * 0.5, 8, w * 0.7, h * 0.5, 150);
    sunGrad.addColorStop(0, "rgba(255,246,220,0.95)");
    sunGrad.addColorStop(0.35, "rgba(255,186,110,0.4)");
    sunGrad.addColorStop(1, "rgba(255,160,90,0)");
    g.fillStyle = sunGrad;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff";
    for (let i = 0; i < 36; i++) {
      g.globalAlpha = 0.25 + r() * 0.6;
      g.fillRect(r() * w, r() * h * 0.26, 2, 2);
    }
    g.globalAlpha = 1;
    g.fillStyle = "#3a2c28";
    g.beginPath();
    g.moveTo(0, h * 0.66);
    for (let x = 0; x <= w; x += 16) {
      const y = h * 0.64 + Math.sin(x * 0.012) * 16 + Math.sin(x * 0.004) * 24;
      g.lineTo(x, y);
    }
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.fill();
    g.fillStyle = "#241c18";
    for (let i = 0; i < 20; i++) {
      const x = (i * 73 + 20) % w;
      const base = h * 0.66;
      const th = 36 + (i % 5) * 16;
      g.beginPath();
      g.moveTo(x, base - th);
      g.lineTo(x + 16, base);
      g.lineTo(x - 16, base);
      g.fill();
    }
  });
  sky.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = sky;
  scene.backgroundRotation = new THREE.Euler(0, 0.9, 0);
  scene.environmentIntensity = 0.6;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(sky).texture;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xffd7b4, 0x4a3426, 0.55));
  sun = new THREE.DirectionalLight(0xffe1b8, 2.5);
  sun.position.set(7.5, 11, 5.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.03;
  const sc = sun.shadow.camera;
  sc.left = -6;
  sc.right = 7;
  sc.top = 6;
  sc.bottom = -6;
  sc.near = 0.5;
  sc.far = 28;
  sun.target.position.set(0.8, 0.4, 0);
  scene.add(sun);
  scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0x9eb4d0, 0.38);
  fill.position.set(-6, 4, -3);
  scene.add(fill);

  const groundTex = makeCanvas(512, 512, (g, w, h) => {
    const r = rnd(7);
    g.fillStyle = "#6b4b34";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2800; i++) {
      g.globalAlpha = 0.35;
      g.fillStyle = r() > 0.5 ? "#7d5a40" : "#543826";
      g.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 3);
    }
    g.globalAlpha = 0.28;
    for (let i = 0; i < 22; i++) {
      g.fillStyle = r() > 0.5 ? "#3f5a34" : "#2d442c";
      g.beginPath();
      g.ellipse(r() * w, r() * h, 6 + r() * 14, 4 + r() * 8, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    const leaves = ["#8d4a28", "#c47a3a", "#6e2e22", "#d7a15a"];
    g.globalAlpha = 0.75;
    for (let i = 0; i < 34; i++) {
      g.fillStyle = leaves[i % 4];
      g.beginPath();
      g.ellipse(r() * w, r() * h, 7 + r() * 8, 3.5, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  });
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
  groundTex.repeat.set(7, 7);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(22, 48), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const padTex = makeCanvas(256, 256, (g, w, h) => {
    const r = rnd(9);
    g.clearRect(0, 0, w, h);
    const grd = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
    grd.addColorStop(0, "rgba(92,64,40,0.9)");
    grd.addColorStop(1, "rgba(92,64,40,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 0.35;
    for (let i = 0; i < 80; i++) {
      g.fillStyle = "#3a2618";
      g.fillRect(r() * w, r() * h, 3, 2);
    }
  });
  const pad = new THREE.Mesh(new THREE.CircleGeometry(2.15, 32), new THREE.MeshStandardMaterial({ map: padTex, transparent: true, roughness: 1, depthWrite: false }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.012;
  pad.receiveShadow = true;
  scene.add(pad);

  const stumpSide = barkTexture(["#8a6240", "#5c3d24", "#3a2616"], 21, false);
  stumpSide.wrapS = THREE.RepeatWrapping;
  stumpSide.wrapT = THREE.RepeatWrapping;
  const stumpTop = ringTexture(["#e7cba2", "#c49a62", "#8d6238"], 22);
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.56, 18), [
    new THREE.MeshStandardMaterial({ map: stumpSide, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ map: stumpTop, roughness: 0.62 }),
    new THREE.MeshStandardMaterial({ color: 0x4a301c, roughness: 1 })
  ]);
  stump.position.y = 0.28;
  stump.castShadow = true;
  stump.receiveShadow = true;
  scene.add(stump);
  // a couple of dark axe kisses on the block, drawn as thin boxes
  const scarMat = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 1 });
  for (let i = 0; i < 3; i++) {
    const scar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.03), scarMat);
    scar.position.set(-0.08 + i * 0.09, STUMP_TOP + 0.006, -0.05 + i * 0.04);
    scar.rotation.y = -0.4 + i * 0.35;
    scene.add(scar);
  }

  const plank = new THREE.MeshStandardMaterial({ map: barkTexture(["#a07848", "#6e4e2c", "#4a321c"], 31, false), roughness: 0.86 });
  const cabin = new THREE.Group();
  cabin.position.set(-4.1, 0, -3.3);
  cabin.rotation.y = 0.55;
  const wall = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.05, 2.5), plank);
  wall.position.y = 1.02;
  wall.castShadow = true;
  wall.receiveShadow = true;
  cabin.add(wall);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x6a3828, roughness: 0.8 });
  const leftRoof = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.12, 1.85), roofMat);
  leftRoof.position.set(0, 2.28, -0.55);
  leftRoof.rotation.x = -0.42;
  leftRoof.castShadow = true;
  const rightRoof = leftRoof.clone();
  rightRoof.position.z = 0.55;
  rightRoof.rotation.x = 0.42;
  cabin.add(leftRoof, rightRoof);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.7, 0.38), new THREE.MeshStandardMaterial({ color: 0x8d6550, roughness: 0.9 }));
  chimney.position.set(-0.9, 2.55, -0.2);
  chimney.castShadow = true;
  cabin.add(chimney);
  const winMat = new THREE.MeshStandardMaterial({ color: 0xffc48a, emissive: 0xff9a45, emissiveIntensity: 1.4, roughness: 0.4 });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.74), winMat);
  win.position.set(0.55, 1.2, 1.26);
  cabin.add(win);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 1.15), new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: 0.8 }));
  door.position.set(-0.55, 0.58, 1.26);
  cabin.add(door);
  scene.add(cabin);
  const windowLight = new THREE.PointLight(0xffb15a, 12, 5.5, 2);
  windowLight.position.set(-3.3, 1.4, -2.2);
  scene.add(windowLight);

  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3c5534, roughness: 0.9 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x2a4028, roughness: 0.95 });
  const trunkMat = new THREE.MeshStandardMaterial({ map: barkTexture(["#6b4a30", "#3e2a1c", "#24160e"], 44, false), roughness: 0.92 });
  [[-6.2, -4.4, 1.15], [6.4, -5.2, 1.35], [7.2, 2.4, 0.9], [-5.4, 3.2, 1.05], [1.2, -6.6, 1.2], [-1.5, -6.2, 0.85]].forEach(([x, z, s], i) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 1.3 * s, 6), trunkMat);
    trunk.position.y = 0.65 * s;
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85 * s, 1), i % 2 ? leafMat : leafMat2);
    crown.position.y = 1.65 * s;
    crown.castShadow = true;
    const crown2 = crown.clone();
    crown2.position.set(0.25 * s, 1.35 * s, 0.15 * s);
    crown2.scale.setScalar(0.72);
    tree.add(trunk, crown, crown2);
    tree.position.set(x, 0, z);
    scene.add(tree);
  });

  const postMat = new THREE.MeshStandardMaterial({ color: 0x6b4630, roughness: 0.8 });
  const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.55, 8), postMat);
  lanternPost.position.set(-1.25, 0.78, 1.05);
  lanternPost.castShadow = true;
  scene.add(lanternPost);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.05), postMat);
  arm.position.set(-1.02, 1.5, 1.05);
  scene.add(arm);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.18), new THREE.MeshStandardMaterial({
    color: 0xffd2a0, emissive: 0xff8a2a, emissiveIntensity: 1.6, roughness: 0.25, transparent: true, opacity: 0.92
  }));
  glass.position.set(-0.82, 1.32, 1.05);
  scene.add(glass);
  lanternLight = new THREE.PointLight(0xffa04a, 26, 7.5, 2);
  lanternLight.position.copy(glass.position);
  scene.add(lanternLight);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({
    map: softCircle(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.7
  }));
  glow.position.copy(glass.position);
  glow.position.z += 0.02;
  scene.add(glow);

  // yesterday's rounds, so the yard is not empty before the first chop
  const roundsMat = [WOODS[0].barkMat, WOODS[0].endMat, WOODS[0].endMat];
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < 3; i++) {
      const round = new THREE.Mesh(fullLogGeometry(0.11, 0.72), roundsMat);
      round.position.set(-1.85 + layer * 0.02, 0.12 + layer * 0.22, -1.15 + i * 0.26);
      round.rotation.z = Math.PI / 2;
      round.rotation.y = 0.15;
      round.castShadow = true;
      round.receiveShadow = true;
      scene.add(round);
    }
  }

  // rack behind the growing pile
  const rackMat = new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.85 });
  [1.15, 3.05].forEach((x) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.08), rackMat);
    post.position.set(x, 0.58, -0.72);
    post.castShadow = true;
    scene.add(post);
  });
  [0.38, 0.82].forEach((y) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.07, 0.07), rackMat);
    beam.position.set(2.1, y, -0.72);
    beam.castShadow = true;
    scene.add(beam);
  });

  for (let i = 0; i < 7; i++) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.05 + (i % 3) * 0.03, 0), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x8d8178 : 0x6e645c, roughness: 0.95 }));
    rock.position.set(-0.7 + i * 0.22, 0.04, 0.85 + (i % 2) * 0.18);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  chipGeo = new THREE.BoxGeometry(1, 1, 1);
  shardGeo = new THREE.BoxGeometry(1, 0.2, 0.35);
  softTex = softCircle();
  for (let i = 0; i < 48; i++) {
    const mat = new THREE.MeshStandardMaterial({ color: 0xe7c99a, roughness: 0.7 });
    const mesh = new THREE.Mesh(i % 4 === 0 ? shardGeo : chipGeo, mat);
    mesh.visible = false;
    mesh.castShadow = true;
    scene.add(mesh);
    chips.push({ mesh, on: false, life: 1, age: 0, vel: new THREE.Vector3(), spin: new THREE.Vector3() });
  }
  for (let i = 0; i < 20; i++) {
    const mat = new THREE.MeshBasicMaterial({ map: softTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), mat);
    mesh.visible = false;
    scene.add(mesh);
    motes.push({ mesh, on: false, life: 1, age: 0, vel: new THREE.Vector3() });
  }
  // a few motes already drifting in the lantern light
  for (let i = 0; i < 8; i++) {
    const mote = motes[i];
    mote.on = true;
    mote.life = 4 + i;
    mote.age = i * 0.2;
    mote.mesh.visible = true;
    mote.mesh.position.set(-1.1 + Math.random(), 0.8 + Math.random() * 0.8, 0.7 + Math.random() * 0.6);
    mote.vel.set((Math.random() - 0.5) * 0.08, 0.05 + Math.random() * 0.06, (Math.random() - 0.5) * 0.08);
    mote.mesh.material.opacity = 0.35;
  }
}
function softCircle() {
  return makeCanvas(64, 64, (g, w, h) => {
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, "rgba(255, 228, 190, 0.95)");
    grd.addColorStop(1, "rgba(255, 228, 190, 0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
}

function buildAxe() {
  pivot = new THREE.Group();
  scene.add(pivot);
  const axe = new THREE.Group();
  const handleTex = barkTexture(["#8d5a32", "#6b3e22", "#4a2a16"], 55, false);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.78, 8), new THREE.MeshStandardMaterial({ map: handleTex, roughness: 0.68 }));
  handle.position.y = -0.39;
  handle.castShadow = true;
  const metal = new THREE.MeshStandardMaterial({ color: 0xc4c0b8, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.15 });
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.07), metal);
  head.position.set(0, -0.76, 0);
  head.castShadow = true;
  const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.085, 0.22, 4), metal);
  blade.rotation.z = Math.PI / 2;
  blade.scale.set(1, 1, 0.38);
  blade.position.set(0, -0.9, 0);
  blade.castShadow = true;
  axe.add(handle, head, blade);
  pivot.add(axe);
  pivot.rotation.z = -0.68;
  pivot.rotation.x = -0.12;
}

function buildPhysics() {
  world = new CANNON.World({ gravity: new CANNON.Vec3(0, -16, 0) });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.allowSleep = true;
  world.solver.iterations = 10;
  const contact = new CANNON.ContactMaterial(woodMat, groundMat, { friction: 0.72, restitution: 0.1 });
  const woodWood = new CANNON.ContactMaterial(woodMat, woodMat, { friction: 0.55, restitution: 0.08 });
  world.addContactMaterial(contact);
  world.addContactMaterial(woodWood);
  world.defaultContactMaterial.friction = 0.5;
  const groundBody = new CANNON.Body({ mass: 0, material: groundMat });
  groundBody.addShape(new CANNON.Plane());
  groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  world.addBody(groundBody);
  const stumpBody = new CANNON.Body({ mass: 0, material: groundMat });
  stumpBody.addShape(new CANNON.Cylinder(0.48, 0.54, 0.56, 8));
  stumpBody.position.set(0, 0.28, 0);
  world.addBody(stumpBody);
}

function layout() {
  const portrait = innerHeight > innerWidth * 1.05;
  cam.distBase = portrait ? 7.15 : 5.45;
  cam.target.set(portrait ? 0.72 : 1.05, portrait ? 0.42 : 0.62, 0.04);
  if (!userOrbit) {
    cam.yaw = portrait ? 0.58 : 0.72;
    cam.pitch = portrait ? 0.58 : 0.5;
  }
  camera.fov = portrait ? 48 : 40;
  camera.aspect = innerWidth / Math.max(1, innerHeight);
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
function updateCamera(dt) {
  idleT += dt;
  if (!reduce && idleT > 3 && !userOrbit) cam.yaw += Math.sin(time * 0.18) * 0.00012;
  const dist = cam.distBase * cam.zoom;
  const cp = Math.cos(cam.pitch);
  const tx = cam.target.x;
  const ty = cam.target.y;
  const tz = cam.target.z;
  camera.position.set(
    tx + Math.sin(cam.yaw) * cp * dist,
    ty + Math.sin(cam.pitch) * dist,
    tz + Math.cos(cam.yaw) * cp * dist
  );
  camera.lookAt(tx, ty, tz);
  if (shake > 0.0008) {
    camera.position.x += (Math.random() - 0.5) * shake;
    camera.position.y += (Math.random() - 0.5) * shake * 0.6;
    shake *= Math.exp(-6 * dt);
  } else shake = 0;
}

function bindInput() {
  const el = renderer.domElement;
  const downs = new Map();
  let pinchDist = 0;
  el.addEventListener("contextmenu", (event) => event.preventDefault());
  el.addEventListener("pointerdown", (event) => {
    el.setPointerCapture?.(event.pointerId);
    downs.set(event.pointerId, { x: event.clientX, y: event.clientY, lx: event.clientX, ly: event.clientY, drag: false });
    if (downs.size === 2) {
      const pts = [...downs.values()];
      pinchDist = Math.hypot(pts[0].lx - pts[1].lx, pts[0].ly - pts[1].ly);
    }
  });
  el.addEventListener("pointermove", (event) => {
    const p = downs.get(event.pointerId);
    if (!p) return;
    const dx = event.clientX - p.lx;
    const dy = event.clientY - p.ly;
    if (Math.hypot(event.clientX - p.x, event.clientY - p.y) > 12) p.drag = true;
    if (downs.size >= 2 && pinchDist > 0) {
      const pts = [...downs.values()];
      const d = Math.hypot(pts[0].lx - pts[1].lx, pts[0].ly - pts[1].ly);
      if (d > 0) cam.zoom = clamp(cam.zoom * (pinchDist / d), 0.72, 1.5);
      pinchDist = d;
      p.drag = true;
    } else if (p.drag) {
      cam.yaw -= dx * 0.0052;
      cam.pitch = clamp(cam.pitch - dy * 0.0036, 0.24, 1.08);
      userOrbit = true;
      idleT = 0;
    }
    p.lx = event.clientX;
    p.ly = event.clientY;
  }, { passive: false });
  function endPointer(event) {
    const p = downs.get(event.pointerId);
    downs.delete(event.pointerId);
    if (downs.size < 2) pinchDist = 0;
    if (!p || p.drag) return;
    tryChop(event.clientX, event.clientY);
  }
  el.addEventListener("pointerup", endPointer);
  el.addEventListener("pointercancel", (event) => downs.delete(event.pointerId));
  el.addEventListener("wheel", (event) => {
    event.preventDefault();
    cam.zoom = clamp(cam.zoom * (event.deltaY > 0 ? 1.06 : 0.94), 0.72, 1.5);
  }, { passive: false });
  addEventListener("keydown", (event) => {
    const tag = event.target && event.target.closest ? event.target.closest("button, #langMenu") : null;
    if (tag && event.key !== "Escape") return;
    if (event.key === "ArrowLeft") cam.yaw -= 0.07;
    if (event.key === "ArrowRight") cam.yaw += 0.07;
    if (event.key === "ArrowUp") { cam.pitch = clamp(cam.pitch + 0.045, 0.24, 1.08); userOrbit = true; }
    if (event.key === "ArrowDown") { cam.pitch = clamp(cam.pitch - 0.045, 0.24, 1.08); userOrbit = true; }
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      requestChop(true);
    }
    if (event.key === "m" || event.key === "M") document.getElementById("muteBtn").click();
    const n = Number(event.key);
    if (n >= 1 && n <= WOODS.length) selectWood(WOODS[n - 1].id);
    if (event.key.startsWith("Arrow")) idleT = 0;
  });
  addEventListener("pointerdown", () => { ensureAudio(); }, { once: false });
}
function selectWood(id) {
  const wood = WOODS.find((w) => w.id === id);
  if (!wood || save.logs < wood.unlock || wood.id === current.id) return;
  if (swing || drop) return;
  save.wood = wood.id;
  current = wood;
  persist();
  if (!log || log.visible) showLog(false);
  else paintHud();
}

function step(dt) {
  time += dt;
  if (toastLeft > 0) {
    toastLeft -= dt;
    if (toastLeft <= 0) document.getElementById("toast").classList.remove("on");
  }
  if (!reduce && lanternLight) {
    lanternLight.intensity = 24 + Math.sin(time * 7.1) * 1.6 + Math.sin(time * 13.4) * 0.7;
  }
  updateSwing(dt);
  if (log && log.userData.shake > 0) {
    log.userData.shake -= dt;
    const k = Math.max(0, log.userData.shake);
    log.rotation.z = Math.sin(time * 48) * 0.03 * (k / 0.22);
    log.scale.y = 1 - Math.sin(Math.min(1, (0.22 - k) / 0.22) * Math.PI) * 0.05;
    if (k <= 0) {
      log.rotation.z = 0;
      log.scale.y = 1;
    }
  }
  if (drop && log) {
    drop.t += dt;
    const u = Math.min(1, drop.t / drop.dur);
    const fall = u < 0.72 ? easeIn(u / 0.72) : 1;
    const y = restY + 0.95 + (restY - (restY + 0.95)) * fall;
    const bounce = u > 0.72 ? Math.sin(((u - 0.72) / 0.28) * Math.PI) * 0.04 * (1 - (u - 0.72) / 0.28) : 0;
    log.position.set(0, y + bounce, 0);
    if (u >= 1) {
      drop = null;
      log.position.y = restY;
      log.scale.y = 1;
      playKnock(0.45);
      landHold = 0.1;
    }
  } else if (landHold > 0) {
    landHold = Math.max(0, landHold - dt);
  }
  if (!swing && !drop && respawnIn <= 0 && landHold <= 0 && queued && log && log.visible) {
    queued = false;
    swing = { phase: "windup", t: 0, clean: queuedClean, struck: false };
  }
  if (respawnIn > 0) {
    respawnIn -= dt;
    if (respawnIn <= 0) {
      respawnIn = 0;
      showLog(true);
    }
  }
  let acc = Math.min(dt, 0.05);
  while (acc > 0) {
    const h = Math.min(acc, 1 / 60);
    world.step(h);
    acc -= h;
  }
  for (const piece of pieces) {
    if (piece.mode === "live") {
      piece.age += dt;
      piece.mesh.position.set(piece.body.position.x, piece.body.position.y, piece.body.position.z);
      piece.mesh.quaternion.set(piece.body.quaternion.x, piece.body.quaternion.y, piece.body.quaternion.z, piece.body.quaternion.w);
      const speed = piece.body.velocity.length();
      if (piece.body.position.y < -1 || piece.age > 2.3 || (piece.age > 0.72 && speed < 0.85 && piece.body.position.y < 0.62)) {
        beginGather(piece);
      }
    } else if (piece.mode === "gather") {
      piece.t += dt;
      const dur = reduce ? 0.22 : 0.64;
      const u = Math.min(1, piece.t / dur);
      const e = easeOut(u);
      gatherTarget.set(piece.to.x, piece.to.y, piece.to.z);
      piece.mesh.position.lerpVectors(piece.from.p, gatherTarget, e);
      piece.mesh.position.y += Math.sin(Math.PI * e) * (reduce ? 0 : 0.42);
      piece.mesh.quaternion.slerpQuaternions(piece.from.q, piece.to.q, e);
      if (u >= 1) finishGather(piece);
    }
  }
  for (const chip of chips) {
    if (!chip.on) continue;
    chip.age += dt;
    chip.vel.y -= 9 * dt;
    chip.mesh.position.addScaledVector(chip.vel, dt);
    chip.mesh.rotation.x += chip.spin.x * dt;
    chip.mesh.rotation.y += chip.spin.y * dt;
    if (chip.mesh.position.y < 0.02) {
      chip.mesh.position.y = 0.02;
      chip.vel.y *= -0.25;
      chip.vel.x *= 0.7;
      chip.vel.z *= 0.7;
    }
    if (chip.age >= chip.life) {
      chip.on = false;
      chip.mesh.visible = false;
    }
  }
  for (const mote of motes) {
    if (!mote.on) continue;
    mote.age += dt;
    mote.mesh.position.addScaledVector(mote.vel, dt);
    mote.mesh.lookAt(camera.position);
    const k = 1 - mote.age / mote.life;
    mote.mesh.material.opacity = Math.max(0, k) * 0.55;
    if (mote.age >= mote.life) {
      mote.on = false;
      mote.mesh.visible = false;
    }
  }
  updateCamera(dt);
}

function boot() {
  const fail = document.getElementById("fail");
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    fail.textContent = "WebGL is unavailable in this browser.";
    fail.classList.add("on");
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.setClearColor(0xc9845a, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  document.body.prepend(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1, 0.08, 80);
  attachMaterials();
  buildYard();
  buildAxe();
  buildPhysics();
  const host = document.getElementById("woods");
  WOODS.forEach((wood) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.wood = wood.id;
    btn.addEventListener("click", () => selectWood(wood.id));
    host.append(btn);
  });
  setupLang();
  showLog(false);
  layout();
  bindInput();
  addEventListener("resize", layout);
  const clock = new THREE.Clock();
  let frames = 0;
  function frame() {
    requestAnimationFrame(frame);
    frames += 1;
    try {
      step(Math.min(0.033, clock.getDelta()));
      renderer.render(scene, camera);
    } catch (err) {
      window.__kindling.error = String(err && err.stack || err);
    }
  }
  frame();
  window.__kindling = {
    ready: true,
    chop: () => requestChop(true),
    aim() {
      const v = new THREE.Vector3(0, restY + current.radius * 0.4, 0).project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * innerWidth,
        y: (v.y * -0.5 + 0.5) * innerHeight
      };
    },
    advance(seconds) {
      const stepDt = 1 / 60;
      const n = Math.max(1, Math.round(seconds / stepDt));
      for (let i = 0; i < n; i++) step(stepDt);
      renderer.render(scene, camera);
    },
    debug: () => ({
      frames,
      error: window.__kindling.error || null,
      swing: swing ? swing.phase : null,
      drop: !!drop,
      respawnIn,
      landHold,
      queued,
      log: !!(log && log.visible),
      pieces: pieces.map((p) => p.mode)
    }),
    select: (id) => selectWood(id),
    get logs() { return save.logs; },
    get streak() { return streak; },
    get flying() { return pieces.filter((p) => p.mode === "live").length; },
    get stacked() { return pieces.filter((p) => p.mode === "stacked").length; }
  };
}

boot();
