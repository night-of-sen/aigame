'use strict';
/* Synthesized audio for Pebble Miner.
   The original frog-miner laugh samples, ice recordings, and BGM are not shipped.
   Grab pitch still follows volume × mass (big pebbles boom, tiny ones chime). */

var SND = {
  ctx: null, bgmVol: VOL.bgm, fxVol: VOL.fx,
  bgmGain: null, fxGain: null,

  ac: function () {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.bgmGain = this.ctx.createGain();
        this.fxGain = this.ctx.createGain();
        this.bgmGain.connect(this.ctx.destination);
        this.fxGain.connect(this.ctx.destination);
        this.applyVolumes();
      } catch (e) {}
    }
    if (this.ctx && this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
    return this.ctx;
  },

  applyVolumes: function () {
    if (this.bgmGain) { try { this.bgmGain.gain.value = this.bgmVol; } catch (e) {} }
    if (this.fxGain) { try { this.fxGain.gain.value = this.fxVol; } catch (e) {} }
  },

  tone: function (f, dur, type, vol, delay, slide) {
    if (this.fxVol <= 0) return;
    var c = this.ac(); if (!c || !this.fxGain) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(Math.max(40, f), t);
    if (slide) { try { o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + dur); } catch (e) {} }
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.fxGain);
    o.start(t); o.stop(t + dur + 0.03);
  },
  noise: function (dur, vol, fc, delay) {
    if (this.fxVol <= 0) return;
    var c = this.ac(); if (!c || !this.fxGain) return;
    var t = c.currentTime + (delay || 0);
    var n = c.createBufferSource();
    var buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) { d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); }
    n.buffer = buf;
    var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = fc || 400;
    var g = c.createGain(); g.gain.setValueAtTime(vol || 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    n.connect(f); f.connect(g); g.connect(this.fxGain);
    n.start(t);
  },
  drop: function () { this.noise(0.18, 0.07, 1100); this.tone(330, 0.22, 'sawtooth', 0.05, 0, -200); },
  grab: function () { this.tone(620, 0.07, 'square', 0.16); this.tone(900, 0.11, 'square', 0.14, 0.06); },
  diamond: function () { this.tone(1180, 0.09, 'sine', 0.1); this.tone(1570, 0.15, 'sine', 0.08, 0.06); this.tone(2093, 0.2, 'sine', 0.06, 0.12); },
  rock: function () { this.noise(0.3, 0.22, 160); this.tone(85, 0.26, 'sine', 0.16); },
  coin: function () { this.tone(880, 0.08, 'square', 0.08); this.tone(1318, 0.17, 'square', 0.08, 0.07); },
  fanfare: function () { [523, 659, 784, 1046].forEach(function (f, i) { SND.tone(f, 0.16, 'triangle', 0.1, i * 0.14); }); },
  fail: function () { [392, 330, 262].forEach(function (f, i) { SND.tone(f, 0.2, 'triangle', 0.1, i * 0.16); }); },
  applause: function () {
    for (var i = 0; i < 10; i++) { this.noise(0.08, 0.08, 2000 + Math.random() * 2000, Math.random() * 0.6); }
  },
  cheer: function () {
    [523, 659, 784].forEach(function (f, i) { SND.tone(f, 0.18, 'triangle', 0.07, i * 0.08); });
  },
  explosion: function () { this.noise(0.8, 0.35, 90); this.tone(50, 0.7, 'sine', 0.28, 0, -30); },
  click: function () { this.tone(1200, 0.05, 'square', 0.06); }
};

function applyVolumes() { SND.applyVolumes(); }
function saveVol() { try { localStorage.setItem('pebbleVol', JSON.stringify({ bgm: SND.bgmVol, fx: SND.fxVol })); } catch (e) {} }

var bgmSource = null, bgmStarted = false, bgmBuf = null;
function makeBgmBuffer(c) {
  var dur = 8;
  var buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  var d = buf.getChannelData(0);
  var notes = [196, 247, 294, 330, 294, 247, 220, 262];
  notes.forEach(function (f, i) {
    var start = Math.floor(i * (dur / notes.length) * c.sampleRate);
    var len = Math.floor(c.sampleRate * 0.7);
    for (var n = 0; n < len && start + n < d.length; n++) {
      var t = n / c.sampleRate;
      var env = Math.exp(-t * 3.2);
      d[start + n] += Math.sin(2 * Math.PI * f * t) * 0.18 * env;
      d[start + n] += Math.sin(2 * Math.PI * f * 2 * t) * 0.04 * env;
    }
  });
  return buf;
}
function startBgm() {
  if (SND.bgmVol <= 0) return;
  var c = SND.ac();
  if (!c || !SND.bgmGain || bgmStarted) return;
  if (!bgmBuf) bgmBuf = makeBgmBuffer(c);
  bgmSource = c.createBufferSource();
  bgmSource.buffer = bgmBuf;
  bgmSource.loop = true;
  bgmSource.connect(SND.bgmGain);
  try { bgmSource.start(); bgmStarted = true; } catch (e) {}
}

var laughTimer = null, laughLoop = false, laughWanted = false, laughRate = 1;
function chirp() {
  if (!laughLoop) return;
  var f = 420 * laughRate;
  SND.tone(f, 0.09, 'sine', 0.05, 0, 90 * laughRate);
  SND.tone(f * 1.25, 0.07, 'triangle', 0.03, 0.04, -40);
}
function silenceLaugh() {
  laughLoop = false;
  if (laughTimer) { clearInterval(laughTimer); laughTimer = null; }
}
function playLaugh(rate) {
  silenceLaugh();
  laughRate = rate || 1;
  laughWanted = true;
  laughLoop = true;
  SND.ac();
  chirp();
  laughTimer = setInterval(chirp, 260);
}
function stopLaugh() {
  laughWanted = false;
  silenceLaugh();
}
function finishGrabSound() {
  laughWanted = false;
  setTimeout(silenceLaugh, 420);
}
function pauseLaugh() { silenceLaugh(); }
function resumeLaugh() {
  if (!laughWanted) return;
  laughLoop = true;
  chirp();
  laughTimer = setInterval(chirp, 260);
}

function playIce(count, rate) {
  var f = (900 + (count || 1) * 180) * (rate || 1);
  SND.ac();
  SND.tone(f, 0.16, 'sine', 0.06, 0, 280);
  SND.tone(f * 1.5, 0.2, 'triangle', 0.04, 0.03, 120);
  SND.noise(0.1, 0.04, 5000);
}
function playLossLaugh() {
  SND.ac();
  [494, 392, 330, 262].forEach(function (f, i) { SND.tone(f, 0.18, 'triangle', 0.07, i * 0.12, -40); });
}

var specialPlayed = false;
function playSpecial() {
  if (specialPlayed) return false;
  specialPlayed = true;
  [740, 880, 1174].forEach(function (f, i) { SND.tone(f, 0.12, 'sine', 0.06, i * 0.06); });
  return true;
}
function stopSpecial() {}
function resetSpecial() { specialPlayed = false; }
function specialAlreadyPlayed() { return specialPlayed; }
