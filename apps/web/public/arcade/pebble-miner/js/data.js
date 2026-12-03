'use strict';
var W = 800, H = 600;
var SOIL_TOP = 152;
var PIVOT = { x: 400, y: 128 };
var MINLEN = 54, MAXLEN = 470;
var MAXA = 1.05, FREQ = 0.5;
var DROP_SPEED = 330, RETRACT_EMPTY = 420;
var SPEED = { small: 250, tiny: 285, big: 70, diamond: 330, rock: 90, rare: 260, ice: 120 };
var FONT = "ui-sans-serif, system-ui, 'Segoe UI', sans-serif";
var SHEET_W = 144, SHEET_H = 192, SHEET_N = 20;

var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
var dpr = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * dpr; canvas.height = H * dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

var loadCount = 0;
var RARE = (window.ART ? window.ART.rares : []).map(function (r, i) {
  return { id: i + 1, name: r.name, img: r.url, value: r.value };
});
var loadNeeded = 8 + RARE.length;

function tickLoad() {
  loadCount++;
  if (loadCount >= loadNeeded) {
    hide('ovLoading');
    show('ovFactory');
  }
}
setTimeout(function () {
  hide('ovLoading');
  show('ovFactory');
}, 700);

function loadImg(src) {
  var im = new Image();
  im.onload = tickLoad;
  im.onerror = tickLoad;
  im.src = src || '';
  return im;
}

var ART = window.ART || { big: '', small: '', sheet: '', pip: '', chief: '', angry: '', ice: ['', '', ''], jar: '', button: '', menu: '', rares: [] };
var IMG = {
  big: loadImg(ART.big),
  small: loadImg(ART.small),
  sheet: document.getElementById('sheetImg'),
  dandan: document.getElementById('dandanImg'),
  od: document.getElementById('odImg'),
  angry: document.getElementById('odAngryImg'),
  diamond: loadImg(ART.small),
  ice: [loadImg(ART.ice[0]), loadImg(ART.ice[1]), loadImg(ART.ice[2])],
  rare: {}
};
IMG.sheet.onload = tickLoad; IMG.sheet.onerror = tickLoad;
IMG.dandan.onload = tickLoad; IMG.dandan.onerror = tickLoad;
IMG.od.onload = tickLoad; IMG.od.onerror = tickLoad;
IMG.dandan.src = ART.pip;
IMG.od.src = ART.chief;
IMG.angry.src = ART.angry;
if (IMG.sheet.complete && IMG.sheet.naturalWidth > 0) tickLoad();
RARE.forEach(function (r) { IMG.rare[r.id] = loadImg(r.img); });

var playImg = document.querySelector('#btnPlay img');
if (playImg) playImg.src = ART.button;
var chiefImg = document.querySelector('.factoryOd');
if (chiefImg) chiefImg.src = ART.menu;
var canImg = document.getElementById('endCanImg');
if (canImg) canImg.src = ART.jar;

function loadDex() { try { return JSON.parse(localStorage.getItem('pebbleDex') || '[]'); } catch (e) { return []; } }
function saveDex(a) { try { localStorage.setItem('pebbleDex', JSON.stringify(a)); } catch (e) {} }
function loadVol() {
  try {
    var v = JSON.parse(localStorage.getItem('pebbleVol') || 'null');
    if (v) {
      var b = Number(v.bgm), f = Number(v.fx);
      if (isFinite(b) && isFinite(f)) {
        if (b > 1) b /= 100;
        if (f > 1) f /= 100;
        return { bgm: Math.min(1, Math.max(0, b)), fx: Math.min(1, Math.max(0, f)) };
      }
    }
  } catch (e) {}
  return { bgm: 0.35, fx: 1 };
}
var VOL = loadVol();
var settingsPrevState = 'menu';

function $(id) { return document.getElementById(id); }
function show(id) { var el = $(id); if (el) el.classList.remove('hidden'); }
function hide(id) { var el = $(id); if (el) el.classList.add('hidden'); }
