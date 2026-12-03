canvas.addEventListener('pointerdown', function (e) {
  if (e.target !== canvas) return;
  e.preventDefault();
  SND.ac(); startBgm(); dropOrRetract();
});
document.addEventListener('keydown', function (e) {
  if (e.code === 'Space' || e.code === 'ArrowDown') { e.preventDefault(); SND.ac(); startBgm(); dropOrRetract(); }
  else if (e.key === 'p' || e.key === 'P') { togglePause(); }
  else if (e.key === 'm' || e.key === 'M') { toggleMute(); }
});
canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

var CHAPTERS = [
  { title: 'Chapter 1 — The Quarry', scenes: [
    { img: window.ART.small, text: 'Under the ridge, round Pebblekin sleep in the clay. They are not frogs, and they are not for canning. They are heavy little stones with opinions.' },
    { img: window.ART.menu, text: 'Chief Bram runs the night shift. He does not yell unless the hook comes up empty three times in a row.' },
    { img: window.ART.big, text: 'Big boulder-kin hug gems and pace. Little ones sit still. Ice melts, and whatever is frozen inside gets cheaper by the second.' },
    { img: window.ART.pip, text: 'You are Pip, the smallest miner with a lamp on your hat. Swing the hook. Tap to drop it. Tap again to reel in early.' },
    { img: window.ART.rares[0].url, text: 'Every level hides one rare Pebblekin. Log them in the field guide. Sixteen in all, none of them borrowed from anyone else.' }
  ]},
  { title: 'Chapter 2 — Slice Shift', scenes: [
    { img: window.ART.jar, text: 'When the hook is tired, Bram opens the sorting flume. Pebblekin tumble through the air.' },
    { img: window.ART.big, text: 'Swipe to split them into the hopper. Big ones are worth more. A bomb ends the shift immediately.' },
    { img: window.ART.button, text: 'Fill the quota before the clock dies. Miss it, and the pile just rattles.' }
  ]}
];
var INTRO_SCENES = CHAPTERS[0].scenes;
var introIdx = 0;
var introPicking = true;

function startIntro() {
  introPicking = true;
  var html = '<h2 style="color:#ffe14d;margin:0 0 20px;font-size:26px;">Field notes</h2><div style="display:flex;flex-direction:column;gap:14px;">';
  CHAPTERS.forEach(function (ch, i) {
    html += '<button class="bigbtn chapterPick" data-ch="' + i + '" type="button" style="font-size:18px;padding:14px;">' + ch.title + '</button>';
  });
  html += '</div><button id="introBack" type="button" style="margin-top:16px;background:none;border:none;color:#ffd98a;cursor:pointer;font-family:inherit;">Back</button>';
  document.getElementById('introContent').innerHTML = html;
  document.querySelector('.introArrow').style.display = 'none';
  show('ovIntro');
  document.querySelectorAll('.chapterPick').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      pickChapter(Number(btn.dataset.ch));
    });
  });
  var back = document.getElementById('introBack');
  if (back) back.addEventListener('click', function (e) { e.stopPropagation(); hide('ovIntro'); });
}
function pickChapter(i) {
  SND.click();
  INTRO_SCENES = CHAPTERS[i].scenes;
  introIdx = 0;
  introPicking = false;
  document.querySelector('.introArrow').style.display = '';
  showIntroScene();
}
function showIntroScene() {
  var s = INTRO_SCENES[introIdx];
  document.getElementById('introContent').innerHTML = '<img class="introImg" src="' + s.img + '" alt=""><div class="introScene">' + s.text + '</div>';
}
function nextIntro() {
  if (introPicking) return;
  SND.ac(); SND.click();
  introIdx++;
  if (introIdx >= INTRO_SCENES.length) { hide('ovIntro'); introPicking = true; }
  else { showIntroScene(); }
}
document.getElementById('ovIntro').addEventListener('click', function (e) {
  if (e.target.closest('button')) return;
  nextIntro();
});

var dexPrevState = 'menu';
function showDex() {
  dexPrevState = G.state;
  if (G.state === 'play') { G.state = 'dex'; pauseLaugh(); }
  var dex = loadDex();
  var cells = [
    { name: 'Pebble', src: window.ART.small, owned: true },
    { name: 'Boulder', src: window.ART.big, owned: true }
  ];
  RARE.forEach(function (r) {
    var owned = dex.indexOf(r.id) >= 0;
    cells.push({ name: owned ? r.name : '???', src: r.img, owned: owned });
  });
  var grid = $('dexGrid');
  grid.innerHTML = '';
  cells.forEach(function (c) {
    var cell = document.createElement('div');
    cell.className = 'dexCell' + (c.owned ? '' : ' locked');
    var im = document.createElement('img');
    im.src = c.owned ? c.src : window.ART.small;
    im.alt = c.name;
    if (!c.owned) im.style.filter = 'brightness(0) opacity(0.35)';
    var nm = document.createElement('div');
    nm.className = 'nm'; nm.textContent = c.name;
    cell.appendChild(im); cell.appendChild(nm);
    grid.appendChild(cell);
  });
  var ownedCount = cells.filter(function (c) { return c.owned; }).length;
  $('dexCount').textContent = 'Logged ' + ownedCount + ' / ' + cells.length;
  show('ovDex');
}
function closeDex() {
  SND.ac(); SND.click();
  hide('ovDex');
  if (dexPrevState === 'play') {
    G.state = 'play';
    resumeLaugh();
  }
}

document.querySelectorAll('.diffBtn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    SND.ac(); SND.click();
    G.difficulty = btn.dataset.diff;
    hide('ovDiff');
    enterMiner();
  });
});
$('btnIntro').addEventListener('click', function () { SND.ac(); SND.click(); startIntro(); });
$('btnPlay').addEventListener('click', function () { SND.ac(); SND.click(); show('ovGameSelect'); });
$('btnCredits').addEventListener('click', function () { SND.ac(); SND.click(); show('ovTeam'); });
$('btnTeamClose').addEventListener('click', function () { SND.ac(); SND.click(); hide('ovTeam'); });
$('ovTeam').addEventListener('click', function (e) {
  if (e.target === this) { SND.ac(); SND.click(); hide('ovTeam'); }
});
$('btnSelMiner').addEventListener('click', function () { SND.click(); hide('ovGameSelect'); startGame(); });
$('btnSelNinja').addEventListener('click', function () { SND.click(); hide('ovGameSelect'); show('ovNinja'); });
$('btnNinjaStart').addEventListener('click', function () { SND.click(); hide('ovNinja'); startNinja(); });
$('btnNinjaRetry').addEventListener('click', function () { SND.click(); hide('ovNinjaEnd'); startNinja(); });
$('btnNinjaNext').addEventListener('click', function () { SND.click(); N.level++; hide('ovNinjaEnd'); startNinja(); });
$('btnNinjaExit').addEventListener('click', function () { SND.click(); hide('ovNinjaEnd'); toFactory(); });
$('btnStart').addEventListener('click', function () { SND.ac(); SND.click(); show('ovDiff'); });
$('btnDex').addEventListener('click', function () { SND.ac(); SND.click(); showDex(); });
$('btnDexHud').addEventListener('click', function () { SND.ac(); SND.click(); showDex(); });
$('btnDexClose').addEventListener('click', closeDex);
$('btnQuit').addEventListener('click', toFactory);
$('btnPause').addEventListener('click', togglePause);
$('btnSettings').addEventListener('click', openSettings);
$('btnSettingsClose').addEventListener('click', closeSettings);
$('btnClearData').addEventListener('click', openClearConfirm);
$('btnConfirmClear').addEventListener('click', clearAllData);
$('btnCancelClear').addEventListener('click', cancelClear);
$('bgmRange').addEventListener('input', function () {
  SND.bgmVol = Number(this.value) / 100;
  if (SND.bgmVol > 0) mutedVol = null;
  setRangeUI('bgmRange', 'bgmVal', SND.bgmVol);
  applyVolumes(); saveVol();
  if (SND.bgmVol > 0) startBgm();
});
$('fxRange').addEventListener('input', function () {
  SND.fxVol = Number(this.value) / 100;
  if (SND.fxVol > 0) mutedVol = null;
  setRangeUI('fxRange', 'fxVal', SND.fxVol);
  applyVolumes(); saveVol();
});
$('btnResume').addEventListener('click', togglePause);
$('btnNext').addEventListener('click', nextLevel);
$('btnRetry').addEventListener('click', retryLevel);
$('btnMenu').addEventListener('click', toFactory);

genLevel(1);
resetClaw();
updateHUD();
applyVolumes();
setRangeUI('bgmRange', 'bgmVal', SND.bgmVol);
setRangeUI('fxRange', 'fxVal', SND.fxVol);

var last = performance.now();
function loop(now) {
  var dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
