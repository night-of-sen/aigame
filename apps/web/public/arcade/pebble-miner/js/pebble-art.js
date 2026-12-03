/* Original Pebblekin sprites for SYNTHPLAY.
   Replaces the milky-frog character art from frog-miner.
   Drawn entirely on canvas — no borrowed character images. */
(function () {
  'use strict';

  function canvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }
  function url(c) { return c.toDataURL('image/png'); }

  function hat(ctx, kind, rw, rh) {
    if (!kind || kind === 'none') return;
    ctx.save();
    if (kind === 'helmet') {
      ctx.fillStyle = '#f0b429';
      ctx.beginPath();
      ctx.ellipse(0, -rh * 0.72, rw * 0.78, rh * 0.28, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#c4841d';
      ctx.fillRect(-rw * 0.85, -rh * 0.72, rw * 1.7, rh * 0.12);
      ctx.fillStyle = '#203040';
      ctx.fillRect(-rw * 0.42, -rh * 0.62, rw * 0.84, rh * 0.16);
    } else if (kind === 'sprout') {
      ctx.strokeStyle = '#2f8f4e';
      ctx.lineWidth = Math.max(2, rw * 0.08);
      ctx.beginPath();
      ctx.moveTo(0, -rh * 0.85);
      ctx.quadraticCurveTo(rw * 0.1, -rh * 1.15, 0, -rh * 1.28);
      ctx.stroke();
      ctx.fillStyle = '#3cbf62';
      ctx.beginPath();
      ctx.ellipse(-rw * 0.16, -rh * 1.18, rw * 0.22, rh * 0.12, -0.6, 0, Math.PI * 2);
      ctx.ellipse(rw * 0.18, -rh * 1.22, rw * 0.2, rh * 0.11, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'flower') {
      ctx.fillStyle = '#ff6b8a';
      for (var i = 0; i < 5; i++) {
        var a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * rw * 0.16, -rh * 0.98 + Math.sin(a) * rh * 0.1, rw * 0.12, rh * 0.08, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffe14d';
      ctx.beginPath();
      ctx.arc(0, -rh * 0.98, rw * 0.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'bow') {
      ctx.fillStyle = '#e23b6a';
      ctx.beginPath();
      ctx.ellipse(-rw * 0.22, -rh * 0.9, rw * 0.22, rh * 0.14, -0.4, 0, Math.PI * 2);
      ctx.ellipse(rw * 0.22, -rh * 0.9, rw * 0.22, rh * 0.14, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd1e0';
      ctx.beginPath();
      ctx.arc(0, -rh * 0.9, rw * 0.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'crown') {
      ctx.fillStyle = '#ffe14d';
      ctx.beginPath();
      ctx.moveTo(-rw * 0.55, -rh * 0.78);
      ctx.lineTo(-rw * 0.38, -rh * 1.15);
      ctx.lineTo(-rw * 0.12, -rh * 0.82);
      ctx.lineTo(0, -rh * 1.28);
      ctx.lineTo(rw * 0.12, -rh * 0.82);
      ctx.lineTo(rw * 0.38, -rh * 1.15);
      ctx.lineTo(rw * 0.55, -rh * 0.78);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 'scarf') {
      ctx.fillStyle = '#3d7ea6';
      ctx.fillRect(-rw * 0.7, rh * 0.35, rw * 1.4, rh * 0.22);
      ctx.fillStyle = '#f2f6f8';
      ctx.fillRect(-rw * 0.7, rh * 0.42, rw * 0.28, rh * 0.08);
      ctx.fillRect(rw * 0.1, rh * 0.42, rw * 0.28, rh * 0.08);
    } else if (kind === 'goggles') {
      ctx.strokeStyle = '#223';
      ctx.lineWidth = Math.max(2, rw * 0.06);
      ctx.strokeRect(-rw * 0.62, -rh * 0.28, rw * 0.48, rh * 0.28);
      ctx.strokeRect(rw * 0.14, -rh * 0.28, rw * 0.48, rh * 0.28);
      ctx.fillStyle = 'rgba(120,220,255,0.45)';
      ctx.fillRect(-rw * 0.58, -rh * 0.24, rw * 0.4, rh * 0.2);
      ctx.fillRect(rw * 0.18, -rh * 0.24, rw * 0.4, rh * 0.2);
    } else if (kind === 'star') {
      ctx.fillStyle = '#ffe14d';
      star(ctx, 0, -rh * 1.02, rw * 0.28);
    } else if (kind === 'moon') {
      ctx.fillStyle = '#f4f0c8';
      ctx.beginPath();
      ctx.arc(0, -rh * 1.0, rw * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6f8fb0';
      ctx.beginPath();
      ctx.arc(rw * 0.08, -rh * 1.05, rw * 0.16, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'lantern') {
      ctx.strokeStyle = '#5c4630';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -rh * 0.9);
      ctx.lineTo(0, -rh * 1.15);
      ctx.stroke();
      ctx.fillStyle = '#ffb703';
      roundBox(ctx, -rw * 0.18, -rh * 1.42, rw * 0.36, rh * 0.28, 4);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,240,180,0.9)';
      ctx.fillRect(-rw * 0.08, -rh * 1.34, rw * 0.16, rh * 0.14);
    } else if (kind === 'bell') {
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.arc(0, -rh * 0.95, rw * 0.16, Math.PI, 0);
      ctx.lineTo(rw * 0.16, -rh * 0.82);
      ctx.lineTo(-rw * 0.16, -rh * 0.82);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -rh * 0.8, rw * 0.05, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function star(ctx, x, y, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      var px = x + Math.cos(a) * rad;
      var py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  function roundBox(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawPebble(ctx, cx, cy, rw, rh, opt) {
    opt = opt || {};
    var mood = opt.mood || 'calm';
    ctx.save();
    ctx.translate(cx, cy);
    if (opt.squash) {
      ctx.scale(1 + opt.squash * 0.08, 1 - opt.squash * 0.1);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath();
    ctx.ellipse(0, rh * 0.92, rw * 0.72, rh * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();

    var g = ctx.createRadialGradient(-rw * 0.35, -rh * 0.4, rw * 0.1, 0, 0, Math.max(rw, rh));
    g.addColorStop(0, opt.hi || '#ffffff');
    g.addColorStop(0.45, opt.body || '#8fb0c9');
    g.addColorStop(1, opt.shade || '#4d6d86');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = Math.max(2, rw * 0.045);
    ctx.strokeStyle = 'rgba(20,24,32,0.35)';
    ctx.stroke();

    if (opt.stripe) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, rw * 0.92, rh * 0.92, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = opt.stripe;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = Math.max(3, rw * 0.1);
      for (var s = -3; s <= 3; s++) {
        ctx.beginPath();
        ctx.moveTo(-rw, s * rh * 0.28);
        ctx.quadraticCurveTo(0, s * rh * 0.28 + rh * 0.12, rw, s * rh * 0.28);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (opt.spots) {
      ctx.fillStyle = opt.spots;
      ctx.globalAlpha = 0.8;
      [[-0.4, -0.2, 0.16], [0.35, 0.05, 0.12], [0.05, 0.35, 0.14], [-0.25, 0.28, 0.1]].forEach(function (p) {
        ctx.beginPath();
        ctx.ellipse(p[0] * rw, p[1] * rh, Math.abs(p[2]) * rw, Math.abs(p[2]) * rh * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = opt.belly || 'rgba(255,255,255,0.78)';
    ctx.beginPath();
    ctx.ellipse(0, rh * 0.28, rw * 0.58, rh * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();

    var eyeY = -rh * 0.02;
    var eyeDX = rw * 0.34;
    function eye(x) {
      if (mood === 'laugh') {
        ctx.strokeStyle = '#24180f';
        ctx.lineWidth = Math.max(2, rw * 0.09);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, eyeY, rw * 0.16, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      } else if (mood === 'angry') {
        ctx.fillStyle = '#24180f';
        ctx.beginPath();
        ctx.ellipse(x, eyeY + rh * 0.04, rw * 0.12, rh * 0.07, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#24180f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - rw * 0.18, eyeY - rh * 0.16);
        ctx.lineTo(x + rw * 0.16, eyeY - rh * 0.05);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#24180f';
        ctx.beginPath();
        ctx.ellipse(x, eyeY, rw * 0.13, rh * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x - rw * 0.04, eyeY - rh * 0.05, Math.max(1.5, rw * 0.045), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    eye(-eyeDX);
    eye(eyeDX);

    ctx.fillStyle = 'rgba(255,120,140,0.4)';
    ctx.beginPath();
    ctx.ellipse(-eyeDX * 1.25, eyeY + rh * 0.22, rw * 0.14, rh * 0.07, 0, 0, Math.PI * 2);
    ctx.ellipse(eyeDX * 1.25, eyeY + rh * 0.22, rw * 0.14, rh * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#3a2418';
    ctx.fillStyle = '#e36b6b';
    ctx.lineWidth = Math.max(2, rw * 0.06);
    ctx.lineCap = 'round';
    if (mood === 'laugh') {
      var mw = rw * (0.16 + (opt.mouth || 0.5) * 0.16);
      var mh = rh * (0.1 + (opt.mouth || 0.5) * 0.12);
      ctx.beginPath();
      ctx.ellipse(0, rh * 0.22, mw, mh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (mood === 'angry') {
      ctx.beginPath();
      ctx.moveTo(-rw * 0.16, rh * 0.32);
      ctx.quadraticCurveTo(0, rh * 0.18, rw * 0.16, rh * 0.32);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-rw * 0.16, rh * 0.2);
      ctx.quadraticCurveTo(0, rh * 0.36, rw * 0.16, rh * 0.2);
      ctx.stroke();
    }

    ctx.fillStyle = opt.shade || '#4d6d86';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.38, rh * 0.86, rw * 0.2, rh * 0.09, 0, 0, Math.PI * 2);
    ctx.ellipse(rw * 0.38, rh * 0.86, rw * 0.2, rh * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();

    hat(ctx, opt.hat, rw, rh);
    ctx.restore();
  }

  var RARE_DEFS = [
    { name: 'Mosscap', value: 620, body: '#7dcea0', shade: '#1e8449', hi: '#e8fff1', belly: '#f4fff8', hat: 'sprout' },
    { name: 'Lantern', value: 700, body: '#f6c453', shade: '#b7791f', hi: '#fff6d8', belly: '#fffaf0', hat: 'lantern' },
    { name: 'Riverglass', value: 640, body: '#7ec8e3', shade: '#1a6f8a', hi: '#f3fbff', belly: '#ffffff', hat: 'none' },
    { name: 'Ember', value: 760, body: '#f07a4a', shade: '#9c3414', hi: '#ffe4d6', belly: '#fff1ea', hat: 'none', spots: '#c2410c' },
    { name: 'Snowsalt', value: 580, body: '#e7eef5', shade: '#8aa0b5', hi: '#ffffff', belly: '#ffffff', hat: 'scarf' },
    { name: 'Inkdot', value: 660, body: '#3d4454', shade: '#151820', hi: '#8b93a7', belly: '#d5d8e2', hat: 'none', spots: '#111318' },
    { name: 'Clover', value: 610, body: '#b7e4a8', shade: '#3d7a32', hi: '#f3ffef', belly: '#ffffff', hat: 'flower' },
    { name: 'Copper', value: 730, body: '#e39b62', shade: '#8a4b24', hi: '#ffe7d2', belly: '#fff6ee', hat: 'helmet' },
    { name: 'Tidepool', value: 690, body: '#5dade2', shade: '#1a5276', hi: '#eaf6ff', belly: '#f7fbff', hat: 'moon', stripe: '#1a5276' },
    { name: 'Honeycrust', value: 650, body: '#f5d76e', shade: '#b7950b', hi: '#fff9e0', belly: '#fffdf4', hat: 'bow' },
    { name: 'Nightquartz', value: 810, body: '#6c5ce7', shade: '#2d1b69', hi: '#ece7ff', belly: '#f4f0ff', hat: 'star' },
    { name: 'Sundrop', value: 600, body: '#ffd36b', shade: '#d68910', hi: '#fff8e1', belly: '#fffdf6', hat: 'flower' },
    { name: 'Pebbleprince', value: 840, body: '#f5e6c8', shade: '#b7956a', hi: '#fffdf8', belly: '#ffffff', hat: 'crown' },
    { name: 'Fogbell', value: 630, body: '#c5d0da', shade: '#5d6d7e', hi: '#f8fafb', belly: '#ffffff', hat: 'bell' },
    { name: 'Claypot', value: 670, body: '#d9896a', shade: '#7b3f2a', hi: '#fde8df', belly: '#fff5f0', hat: 'goggles' },
    { name: 'Starskip', value: 790, body: '#f7a8d0', shade: '#9b3b6a', hi: '#ffe8f4', belly: '#fff7fb', hat: 'star', spots: '#c2185b' }
  ];

  function pebbleURL(w, h, rw, rh, opt) {
    var c = canvas(w, h);
    drawPebble(c.getContext('2d'), w / 2, h / 2 + 4, rw, rh, opt);
    return url(c);
  }

  function sheetURL() {
    var fw = 144, fh = 192, n = 20;
    var c = canvas(fw * n, fh);
    var ctx = c.getContext('2d');
    for (var i = 0; i < n; i++) {
      var t = i / n;
      var mouth = 0.35 + 0.65 * Math.abs(Math.sin(t * Math.PI * 2));
      var squash = Math.sin(t * Math.PI * 2);
      ctx.save();
      ctx.translate(i * fw, 0);
      drawPebble(ctx, fw / 2, fh / 2 + 6, 48, 62, {
        body: '#f0b45a', shade: '#a86b22', hi: '#fff1d2', belly: '#fff8ea',
        hat: 'none', mood: 'laugh', mouth: mouth, squash: squash
      });
      ctx.restore();
    }
    return url(c);
  }

  function chiefURL(angry) {
    var c = canvas(520, 780);
    var ctx = c.getContext('2d');
    ctx.translate(260, 430);
    // legs
    ctx.strokeStyle = '#2c2418';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-40, 80); ctx.lineTo(-56, 250);
    ctx.moveTo(40, 80); ctx.lineTo(58, 250);
    ctx.stroke();
    ctx.fillStyle = '#3a3126';
    ctx.fillRect(-78, 240, 44, 16);
    ctx.fillRect(36, 240, 44, 16);
    // torso vest
    ctx.fillStyle = angry ? '#c0392b' : '#e67e22';
    roundBox(ctx, -90, -40, 180, 160, 28);
    ctx.fill();
    ctx.fillStyle = '#f4d03f';
    ctx.fillRect(-16, -20, 32, 120);
    // arms
    ctx.strokeStyle = '#f0c9a0';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(-80, 0); ctx.lineTo(-140, angry ? -40 : 40);
    ctx.moveTo(80, 0); ctx.lineTo(150, angry ? -80 : 20);
    ctx.stroke();
    // head
    ctx.fillStyle = angry ? '#e8a090' : '#f3c7a5';
    ctx.beginPath();
    ctx.arc(0, -110, 70, 0, Math.PI * 2);
    ctx.fill();
    // hard hat
    ctx.fillStyle = '#f1c40f';
    ctx.beginPath();
    ctx.ellipse(0, -145, 78, 36, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-84, -150, 168, 16);
    // brows / eyes / mouth — geometric, not a portrait of a real person
    ctx.strokeStyle = '#3b2416';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (angry) {
      ctx.moveTo(-40, -125); ctx.lineTo(-10, -112);
      ctx.moveTo(40, -125); ctx.lineTo(10, -112);
    } else {
      ctx.moveTo(-40, -128); ctx.lineTo(-12, -122);
      ctx.moveTo(40, -128); ctx.lineTo(12, -122);
    }
    ctx.stroke();
    ctx.fillStyle = '#2c2118';
    ctx.beginPath();
    ctx.arc(-24, -100, 6, 0, Math.PI * 2);
    ctx.arc(24, -100, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    if (angry) {
      ctx.moveTo(-22, -70); ctx.quadraticCurveTo(0, -52, 22, -70);
    } else {
      ctx.moveTo(-18, -72); ctx.quadraticCurveTo(0, -56, 18, -72);
    }
    ctx.stroke();
    // mustache blocks
    ctx.fillStyle = '#6b4a2b';
    ctx.beginPath();
    ctx.ellipse(-16, -78, 16, 8, -0.3, 0, Math.PI * 2);
    ctx.ellipse(16, -78, 16, 8, 0.3, 0, Math.PI * 2);
    ctx.fill();
    if (angry) {
      ctx.fillStyle = 'rgba(255,80,40,0.85)';
      for (var i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(90 + i * 18, -180 - i * 10, 10 + i, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return url(c);
  }

  function pipURL() {
    var c = canvas(128, 128);
    var ctx = c.getContext('2d');
    ctx.translate(64, 70);
    ctx.fillStyle = '#f3c7a5';
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2a2118';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#f1c40f';
    ctx.beginPath();
    ctx.ellipse(0, -28, 46, 20, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-48, -30, 96, 10);
    ctx.fillStyle = '#243044';
    ctx.fillRect(-22, -8, 44, 14);
    ctx.fillStyle = '#7fd0ff';
    ctx.fillRect(-18, -6, 16, 10);
    ctx.fillRect(2, -6, 16, 10);
    ctx.strokeStyle = '#2a2118';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 14, 10, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    return url(c);
  }

  function iceURL(cubes) {
    var c = canvas(220, 160);
    var ctx = c.getContext('2d');
    var positions = cubes === 1 ? [[110, 84]] : cubes === 2 ? [[78, 90], [142, 78]] : [[60, 96], [116, 70], [168, 100]];
    positions.forEach(function (p, idx) {
      var s = 54 - idx * 4;
      var x = p[0] - s / 2, y = p[1] - s / 2;
      ctx.save();
      ctx.translate(p[0], p[1]);
      ctx.rotate((idx - 1) * 0.08);
      var g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.4, 'rgba(186,230,253,0.85)');
      g.addColorStop(1, 'rgba(56,149,211,0.9)');
      ctx.fillStyle = g;
      roundBox(ctx, -s / 2, -s / 2, s, s, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.ellipse(-s * 0.18, -s * 0.18, s * 0.12, s * 0.08, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      void x; void y;
    });
    return url(c);
  }

  function jarURL() {
    var c = canvas(240, 280);
    var ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(186,230,253,0.25)';
    ctx.strokeStyle = 'rgba(125,211,252,0.9)';
    ctx.lineWidth = 6;
    roundBox(ctx, 40, 40, 160, 210, 28);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e7c07a';
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(80 + (i % 3) * 36, 180 - Math.floor(i / 3) * 36, 22, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    return url(c);
  }

  var rares = RARE_DEFS.map(function (d) {
    return {
      name: d.name,
      value: d.value,
      url: pebbleURL(180, 200, 62, 70, d)
    };
  });

  window.ART = {
    big: pebbleURL(200, 280, 70, 100, { body: '#e7b15a', shade: '#8a5a22', hi: '#fff0d0', belly: '#fff6e4', hat: 'lantern' }),
    small: pebbleURL(180, 180, 64, 60, { body: '#9fd0c3', shade: '#2f6f62', hi: '#f3fffb', belly: '#ffffff', hat: 'none' }),
    button: pebbleURL(256, 256, 90, 84, { body: '#8ecae6', shade: '#1d4e89', hi: '#f4fbff', belly: '#ffffff', hat: 'helmet' }),
    sheet: sheetURL(),
    pip: pipURL(),
    chief: chiefURL(false),
    angry: chiefURL(true),
    menu: chiefURL(false),
    ice: [iceURL(1), iceURL(2), iceURL(3)],
    jar: jarURL(),
    rares: rares
  };
  window.ART.pip = 'art/pip.png';
  window.ART.chief = 'art/chief.png';
  window.ART.angry = 'art/chief.png';
  window.ART.menu = 'art/chief.png';
  window.ART.small = 'art/pip.png';
  window.ART.big = 'art/pip.png';
  window.ART.button = 'art/pip.png';

  var laugh = document.getElementById('sheetImg');
  if (laugh) laugh.src = window.ART.sheet;
  var style = document.createElement('style');
  style.textContent = '.laughBox{background-image:url("' + window.ART.sheet + '");background-size:2880px 192px;}';
  document.head.appendChild(style);
})();
