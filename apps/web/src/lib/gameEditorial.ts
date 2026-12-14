import type { GameRecord } from "@synthplay/db";
import type { Locale } from "@synthplay/i18n";

export interface GameEditorialContent {
  sectionKicker: string;
  sectionTitle: string;
  overviewTitle: string;
  overviewBody: string;
  controlsTitle: string;
  controlsList: string[];
  tipsTitle: string;
  tipsList: string[];
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
}

interface CategoryProfile {
  enGenre: string;
  zhGenre: string;
  enControls: string[];
  zhControls: string[];
  enTips: string[];
  zhTips: string[];
}

const CATEGORY_PROFILES: Record<string, CategoryProfile> = {
  ARCADE: {
    enGenre: "fast-paced browser arcade action",
    zhGenre: "快节奏网页街机动作",
    enControls: [
      "Desktop: Use Arrow keys or WASD to move, Space / Click to trigger primary actions, and P or Esc to pause.",
      "Mobile & Tablet: Tap or drag directly on the game viewport for immediate touch response.",
      "Fullscreen: Click the Fullscreen button above the cabinet for distraction-free 60fps play."
    ],
    zhControls: [
      "电脑端：使用方向键或 WASD 移动，空格键或鼠标点击触发核心操作，按 P / Esc 暂停。",
      "手机 / 平板：直接在游戏画布上点击或拖动即可流畅响应触控操作。",
      "全屏模式：点击游戏框上方的全屏按钮，可获得更沉浸的 60fps 街机体验。"
    ],
    enTips: [
      "Focus on survival rhythm during the opening 30 seconds before chasing risky combo multipliers.",
      "Learn enemy or obstacle spawn patterns early — consistent positioning beats frantic last-second dodges.",
      "Submit your verified run score to compete on both the Global Leaderboard and your Country Power Ranking."
    ],
    zhTips: [
      "开局前 30 秒优先熟悉节奏与判定边界，站稳之后再追求高倍率连击。",
      "提前观察敌人或障碍的刷新规律，预判走位比临场极限闪避更稳妥。",
      "结束后别忘了将高分提交到排行榜，同时冲击全球榜与国家战力榜。"
    ]
  },
  RACING: {
    enGenre: "high-speed web racing and drift precision",
    zhGenre: "高速网页竞速与漂移操控",
    enControls: [
      "Desktop: Steer with A/D or Left/Right arrows, accelerate with W/Up, and brake or drift with S/Down or Space.",
      "Mobile & Tablet: Use on-screen left/right steering zones or touch controls.",
      "Audio & Fullscreen: Enable sound effects for engine cues and launch fullscreen for better corner visibility."
    ],
    zhControls: [
      "电脑端：A/D 或左右方向键转向，W/上方向键加速，S/下方向键或空格键刹车与漂移。",
      "手机 / 平板：使用屏幕左右触控区域即可完成转向与加速控制。",
      "沉浸视野：建议开启全屏与音效，提前看清弯道入弯点与氮气加速时机。"
    ],
    enTips: [
      "Brake slightly before tight apexes instead of scrubbing speed mid-corner so you exit at peak velocity.",
      "Chain clean overtakes and smooth drift arcs to keep momentum high on long straightaways.",
      "Replay short laps to shave off milliseconds and climb the SynthPlay speedrun leaderboard."
    ],
    zhTips: [
      "进急弯前提前微调速度与入弯线路，出弯时才能保持更高尾速。",
      "保持顺滑的漂移弧线与连续超车节奏，避免频繁碰撞护栏掉速。",
      "多跑几圈记住弯道顺序，更容易刷新个人最佳圈速并登顶榜单。"
    ]
  },
  PUZZLE: {
    enGenre: "tactical browser puzzle and logic mastery",
    zhGenre: "策略解谜与逻辑脑力挑战",
    enControls: [
      "Desktop: Click, drag, or use Arrow keys / WASD to manipulate tiles, blocks, or board pieces.",
      "Mobile & Tablet: Swipe or tap directly on the board — ideal for quick one-handed sessions.",
      "Cloud Save: Sign in to SynthPlay to persist your progress and resume longer puzzle runs anytime."
    ],
    zhControls: [
      "电脑端：使用鼠标点击/拖拽或方向键/WASD 移动方块、棋子与机关。",
      "手机 / 平板：直接滑动或点击棋盘，单手即可随时来一局。",
      "云端存档：登录 SynthPlay 账号后可自动同步进度，换设备也能继续通关。"
    ],
    enTips: [
      "Plan two to three moves ahead to keep open space on the board and prevent dead-end locks.",
      "Group high-value pieces or matching clusters together to set up cascading chain reactions.",
      "Take advantage of untimed moments to scan the entire grid before committing to irreversible moves."
    ],
    zhTips: [
      "每一步尽量提前多想两到三步，保持棋盘留有缓冲空间，避免提前锁死。",
      "将高价值元素或同色组合集中布置，更容易触发连续消除与高分连锁。",
      "非限时关卡中先通览全局再落子，往往比盲目快点更容易拿到高星评价。"
    ]
  },
  STRATEGY: {
    enGenre: "browser strategy, resource optimization, and tactical defense",
    zhGenre: "网页策略、资源运营与战术布防",
    enControls: [
      "Desktop: Left-click to select units, place structures, or issue commands; scroll or drag to inspect the map.",
      "Mobile & Tablet: Tap units and build slots directly on the responsive canvas.",
      "Pacing: Monitor wave counters, energy budgets, and upgrade tiers before expanding."
    ],
    zhControls: [
      "电脑端：鼠标左键点选单位、建造防御或下达指令，滚轮或拖拽查看战局细节。",
      "手机 / 平板：直接点击地块与单位按钮即可快速布阵升级。",
      "节奏把控：扩张前优先关注波次倒计时、资源产出与关键科技升级。"
    ],
    enTips: [
      "Invest early in economy or choke-point control so later waves cannot overwhelm your frontline.",
      "Balance single-target damage with area-of-effect coverage to counter mixed enemy waves.",
      "Upgrade core positions rather than spreading low-level defenses too thinly across the map."
    ],
    zhTips: [
      "前期优先稳住经济产出或关键路口控制，中后期抗压能力会强很多。",
      "注意单体高伤与范围清群的搭配，防止被混合波次直接突破防线。",
      "优先升级核心火力点，比在地图上分散铺满低级设施性价比更高。"
    ]
  },
  SHOOTER: {
    enGenre: "responsive browser shooter and bullet-dodging action",
    zhGenre: "爽快网页射击与弹幕闪避",
    enControls: [
      "Desktop: Aim with your mouse cursor, fire with Left Click or Space, and strafe with WASD / Arrow keys.",
      "Mobile & Tablet: Touch-drag to steer and auto-fire or tap action controls.",
      "Precision: Switch to Fullscreen mode for sharper hitbox tracking during intense boss phases."
    ],
    zhControls: [
      "电脑端：鼠标瞄准、左键或空格键开火，WASD / 方向键灵活走位闪避。",
      "手机 / 平板：手指拖动走位，结合自动射击或触控按钮轻松上手。",
      "精准判定：遇到密集弹幕或 Boss 战时建议开启全屏，判定点更清晰。"
    ],
    enTips: [
      "Watch your own hitbox rather than staring only at targets when enemy projectiles fill the screen.",
      "Prioritize fast flankers and ranged snipers first so you always have a safe retreat lane.",
      "Save special abilities, shields, or screen-clears for dense boss pattern transitions."
    ],
    zhTips: [
      "弹幕密集时把注意力放在角色自身判定点附近，比只盯敌方目标更稳。",
      "优先清理高机动突进或远程狙击单位，始终给自己留出安全撤退通道。",
      "把护盾、大招或清屏技能留到 Boss 换阶段的高压波次再释放。"
    ]
  },
  ACTION: {
    enGenre: "real-time browser action and reflex combat",
    zhGenre: "即时网页动作与反应对抗",
    enControls: [
      "Desktop: Move with WASD / Arrow keys, attack or jump with Space / Mouse, and use Shift or E for special moves.",
      "Mobile & Tablet: Tap and drag on the touch canvas for responsive movement and combat.",
      "Performance: Close heavy background tabs for locked 60fps animations in WebGL / Canvas2D."
    ],
    zhControls: [
      "电脑端：WASD / 方向键移动，鼠标或空格键攻击跳跃，Shift / E 触发特殊动作。",
      "手机 / 平板：直接在触控画布上点击与滑动即可流畅完成连招与闪避。",
      "性能建议：关闭过多后台标签页，可让 WebGL / Canvas2D 稳定保持 60fps。"
    ],
    enTips: [
      "Time dodges and counters around enemy wind-up animations rather than trading hits blindly.",
      "Use arena edges and vertical space to separate groups of enemies into manageable duels.",
      "Experiment with early upgrades or weapon synergies to discover high-score builds."
    ],
    zhTips: [
      "观察敌人出招前摇再闪避反击，避免无脑硬换血量。",
      "善用场地走位拉扯敌人阵型，把混战拆分成逐个击破。",
      "多尝试不同武器或早期强化组合，更容易打出高分流派。"
    ]
  }
};

function getCategoryProfile(category: string): CategoryProfile {
  const upper = category.toUpperCase();
  if (CATEGORY_PROFILES[upper]) return CATEGORY_PROFILES[upper];
  if (upper.includes("RACE") || upper.includes("DRIFT")) return CATEGORY_PROFILES.RACING;
  if (upper.includes("PUZZLE") || upper.includes("CARD") || upper.includes("BOARD")) return CATEGORY_PROFILES.PUZZLE;
  if (upper.includes("STRAT") || upper.includes("TD") || upper.includes("TOWER") || upper.includes("TYCOON") || upper.includes("SIM")) {
    return CATEGORY_PROFILES.STRATEGY;
  }
  if (upper.includes("SHOOT") || upper.includes("FPS") || upper.includes("DANMAKU")) return CATEGORY_PROFILES.SHOOTER;
  if (upper.includes("ACTION") || upper.includes("SURVIV") || upper.includes("FIGHT")) return CATEGORY_PROFILES.ACTION;
  return CATEGORY_PROFILES.ARCADE;
}

export function buildGameEditorialContent(
  game: GameRecord,
  localizedTitle: string,
  localizedTagline: string,
  locale: Locale
): GameEditorialContent {
  const profile = getCategoryProfile(game.category);
  const toolsText = game.aiTools.length > 0 ? game.aiTools.join(", ") : "HTML5 & WebGL";
  const deviceLabelEn =
    game.submissionMeta?.supportedDevices === "desktop"
      ? "desktop browsers (keyboard & mouse)"
      : game.submissionMeta?.supportedDevices === "mobile"
        ? "mobile touchscreens and tablets"
        : "desktop, iPad, and mobile browsers";
  const deviceLabelZh =
    game.submissionMeta?.supportedDevices === "desktop"
      ? "桌面端浏览器（键盘与鼠标）"
      : game.submissionMeta?.supportedDevices === "mobile"
        ? "手机与平板触控浏览器"
        : "电脑、iPad 与手机多端浏览器";
  const runtimeLabelEn = game.playType === "html5_zip" ? "multi-asset HTML5/WebGL bundle" : "lightweight HTML5 browser build";
  const runtimeLabelZh = game.playType === "html5_zip" ? "HTML5 / WebGL 完整资源包" : "轻量级免安装 HTML5 网页版本";

  if (locale === "zh-CN") {
    const controls = [...profile.zhControls];
    if (game.submissionMeta?.howToPlay?.trim()) {
      controls.unshift(`作者玩法说明：${game.submissionMeta.howToPlay.trim()}`);
    }
    return {
      sectionKicker: "游戏攻略与玩法档案 // PLAYER GUIDE",
      sectionTitle: `《${localizedTitle}》玩法介绍、操作指南与高分技巧`,
      overviewTitle: "游戏简介与核心特色",
      overviewBody: `《${localizedTitle}》是一款主打${profile.zhGenre}体验的免费在线网页游戏，由创作者 @${game.creatorName} [${game.creatorCountryCode}] 使用 ${toolsText} 打造。${localizedTagline} 本作以${runtimeLabelZh}形式运行在 SynthPlay 独立隔离沙箱（play.synthplay.games）中，已通过静态安全检测（安全分 ${game.securityScore}/100），无需下载安装或注册插件，在${deviceLabelZh}打开即可直接游玩。`,
      controlsTitle: "操作方式与设备适配",
      controlsList: controls,
      tipsTitle: "新手进阶与高分策略",
      tipsList: profile.zhTips,
      faqTitle: "常见问题（FAQ）",
      faqs: [
        {
          q: `《${localizedTitle}》需要下载或付费吗？`,
          a: `完全免费且免下载。点击上方游戏框即可直接在浏览器中运行，支持提交全球排行榜与国家战力榜成绩。`
        },
        {
          q: `在手机或电脑上都可以玩《${localizedTitle}》吗？`,
          a: `本作主要适配${deviceLabelZh}，并支持一键全屏模式；登录 SynthPlay 账号后还能保存高分记录与社区评价。`
        },
        {
          q: `在 SynthPlay 玩第三方 HTML5 游戏安全吗？`,
          a: `安全。包括《${localizedTitle}》在内的每款上架游戏都会经过静态代码安全扫描，并在独立沙箱域（play.synthplay.games）内受限运行，无法访问你的主站账号与 Cookie。`
        }
      ]
    };
  }

  const controls = [...profile.enControls];
  if (game.submissionMeta?.howToPlay?.trim()) {
    controls.unshift(`Creator Instructions: ${game.submissionMeta.howToPlay.trim()}`);
  }

  return {
    sectionKicker: "PLAYER GUIDE & GAMEPLAY ARCHIVE",
    sectionTitle: `About ${localizedTitle} — How to Play, Controls & Pro Tips`,
    overviewTitle: "Gameplay Overview",
    overviewBody: `${localizedTitle} is a free-to-play ${profile.enGenre} title crafted by @${game.creatorName} [${game.creatorCountryCode}] using ${toolsText}. ${localizedTagline} Delivered as a ${runtimeLabelEn} inside SYNTHPLAY's isolated cross-origin sandbox (play.synthplay.games) with a ${game.securityScore}/100 automated security scan score, it launches instantly on ${deviceLabelEn} with zero downloads or installs.`,
    controlsTitle: "Controls & Device Compatibility",
    controlsList: controls,
    tipsTitle: "Strategy & High-Score Tips",
    tipsList: profile.enTips,
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: `Can I play ${localizedTitle} online for free without downloading?`,
        a: `Yes. ${localizedTitle} runs 100% free directly inside your web browser with zero installers, plugins, or paywalls. You can also post verified high scores to the global leaderboard.`
      },
      {
        q: `What devices work best for ${localizedTitle}?`,
        a: `${localizedTitle} is designed for ${deviceLabelEn}. Click Fullscreen above the player window for the clearest view and smoothest frame pacing.`
      },
      {
        q: `How does SYNTHPLAY verify game safety?`,
        a: `Every published game undergoes automated static security scanning and executes inside an isolated iframe sandbox on play.synthplay.games so game scripts cannot access your main account or cookies.`
      }
    ]
  };
}
