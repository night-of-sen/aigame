import fs from "node:fs";
import path from "node:path";

export type GameStatus = "draft" | "pending_review" | "published" | "rejected" | "suspended";
export type PlayType = "html5_zip" | "single_html" | "free_download" | "external";
export type UserRole = "player" | "creator" | "moderator" | "admin";
export type UserStatus = "active" | "muted" | "banned";
export type SponsorPlacement = "hero_marquee" | "hall_diamond" | "hall_gold" | "jam_banner";
export type PaymentProvider = "creem" | "paypal" | "kofi" | "patreon" | "payoneer_b2b";

export interface UserRecord {
  id: string;
  username: string;
  email: string;
  passwordHash?: string;
  role: UserRole;
  countryCode: string;
  locale: string;
  isProSupporter: boolean;
  isVerifiedCreator: boolean;
  status: UserStatus;
  creatorTipLinks: { kofi?: string; patreon?: string; paypalMe?: string };
  totalPlaysEarned: number;
  createdAt: string;
}

export interface ReviewRecord {
  id: string;
  gameId: string;
  authorName: string;
  authorCountry: string;
  rating: number;
  gameplayScore: number;
  visualScore: number;
  aiScore: number;
  comment: string;
  createdAt: string;
}

export interface GameTranslationEntry {
  title: string;
  tagline: string;
  aiPromptNote?: string;
}

export interface GameRecord {
  id: string;
  slug: string;
  title: string;
  titleZh: string;
  tagline: string;
  taglineZh: string;
  translations?: Record<string, GameTranslationEntry>;
  creatorId: string;
  creatorName: string;
  creatorCountryCode: string;
  playType: PlayType;
  category: string;
  isAiCreated: boolean;
  aiTools: string[];
  aiPromptNote: string;
  coverImage: string;
  accentColor: string;
  status: GameStatus;
  totalValidPlays: number;
  plays24h: number;
  rating: number;
  countryPlays: Record<string, number>;
  sandboxHtml?: string;
  sandboxUrl?: string;
  securityScore: number;
  securityVerdict: "SAFE" | "REVIEW_REQUIRED" | "BLOCKED";
  creatorTipUrl?: string;
  publishedAt: string;
}

export interface SponsorSlotRecord {
  id: string;
  placement: SponsorPlacement;
  brandName: string;
  tagline: string;
  badgeLabel: string;
  targetUrl: string;
  countryCode: string;
  provider: PaymentProvider;
  monthlyUsd: number;
  isActive: boolean;
  clickCount: number;
}

export interface SponsorOrderRecord {
  id: string;
  externalRef?: string;
  payerName: string;
  payerEmail?: string;
  payerCountry: string;
  provider: PaymentProvider;
  tier: "diamond_b2b" | "gold_patron" | "supporter" | "pro_monthly";
  amountUsd: number;
  status: "paid" | "pending" | "disputed";
  createdAt: string;
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
  createdAt: string;
}

export interface ScoreRecord {
  id: string;
  gameId: string;
  userId?: string;
  playerName: string;
  countryCode: string;
  score: number;
  createdAt: string;
}

export interface CloudSaveRecord {
  userId: string;
  gameId: string;
  payload: Record<string, unknown>;
  updatedAt: string;
}

export interface SynthPlayStore {
  users: UserRecord[];
  games: GameRecord[];
  reviews: ReviewRecord[];
  sponsorSlots: SponsorSlotRecord[];
  sponsorOrders: SponsorOrderRecord[];
  auditLogs: AuditLogRecord[];
  scores?: ScoreRecord[];
  cloudSaves?: CloudSaveRecord[];
  monthlyFundingGoalUsd: number;
  monthlyFundingRaisedUsd: number;
}

const DEFAULT_STORE: SynthPlayStore = {
  monthlyFundingGoalUsd: 50,
  monthlyFundingRaisedUsd: 0,
  users: [
    {
      id: "usr-001",
      username: "KuroAI",
      email: "kuro@tokyo-arcade.jp",
      role: "creator",
      countryCode: "JP",
      locale: "ja",
      isProSupporter: true,
      isVerifiedCreator: true,
      status: "active",
      creatorTipLinks: { kofi: "https://ko-fi.com/kuroai", patreon: "https://patreon.com/kuroai" },
      totalPlaysEarned: 284100,
      createdAt: "2026-10-02T09:15:00Z"
    },
    {
      id: "usr-002",
      username: "NightOfSen",
      email: "founder@synthplay.games",
      role: "admin",
      countryCode: "CN",
      locale: "zh-CN",
      isProSupporter: true,
      isVerifiedCreator: true,
      status: "active",
      creatorTipLinks: { kofi: "https://ko-fi.com/synthplay" },
      totalPlaysEarned: 196500,
      createdAt: "2026-09-18T04:00:00Z"
    },
    {
      id: "usr-003",
      username: "VibePilot",
      email: "pilot@indieweb.us",
      role: "creator",
      countryCode: "US",
      locale: "en",
      isProSupporter: true,
      isVerifiedCreator: true,
      status: "active",
      creatorTipLinks: { patreon: "https://patreon.com/vibepilot" },
      totalPlaysEarned: 215800,
      createdAt: "2026-10-12T18:30:00Z"
    },
    {
      id: "usr-004",
      username: "MinhoForge",
      email: "minho@seoul-mecha.kr",
      role: "creator",
      countryCode: "KR",
      locale: "en",
      isProSupporter: false,
      isVerifiedCreator: true,
      status: "active",
      creatorTipLinks: { kofi: "https://ko-fi.com/minhoforge" },
      totalPlaysEarned: 142300,
      createdAt: "2026-10-20T11:20:00Z"
    },
    {
      id: "usr-005",
      username: "LucasBR",
      email: "lucas@rioarcade.br",
      role: "creator",
      countryCode: "BR",
      locale: "es",
      isProSupporter: false,
      isVerifiedCreator: false,
      status: "active",
      creatorTipLinks: { paypalMe: "https://paypal.me/lucasbr" },
      totalPlaysEarned: 118900,
      createdAt: "2026-11-01T14:40:00Z"
    },
    {
      id: "usr-006",
      username: "NeonByteDE",
      email: "neon@berlin-synth.de",
      role: "creator",
      countryCode: "DE",
      locale: "en",
      isProSupporter: true,
      isVerifiedCreator: true,
      status: "active",
      creatorTipLinks: { kofi: "https://ko-fi.com/neonbytede" },
      totalPlaysEarned: 96400,
      createdAt: "2026-11-05T08:10:00Z"
    }
  ],
  games: [
    {
      id: "gm-001",
      slug: "wangan-volt-drift",
      title: "WANGAN VOLT DRIFT",
      titleZh: "湾岸伏特漂移",
      tagline: "High-speed arcade super-scaler highway racer with rolling hills, sweeping curves, rival traffic, and lap timing.",
      taglineZh: "经典街机超缩放高速赛车，具备起伏坡道、高速弯道、穿梭车流与圈速竞速体验。",
      creatorId: "usr-001",
      creatorName: "KuroAI",
      creatorCountryCode: "JP",
      playType: "html5_zip",
      category: "RACING",
      isAiCreated: true,
      aiTools: ["HTML5 Canvas", "Super-Scaler 3D", "JS Racer (MIT)"],
      aiPromptNote: "Powered by MIT Javascript Racer super-scaler road engine, reskinned for SYNTHPLAY with touch controls & live telemetry.",
      coverImage: "/games/tokyo-drift.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/wangan-racer/index.html",
      securityScore: 99,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-10T12:00:00Z"
    },
    {
      id: "gm-002",
      slug: "iron-grid-protocol",
      title: "IRON GRID PROTOCOL",
      titleZh: "钢铁网格协议",
      tagline: "Turn-based industrial mecha skirmish where an adaptive AI commander counters your squad.",
      taglineZh: "硬核工业机甲回合战术，由自适应 AI 指挥官动态反制你的编队战术。",
      creatorId: "usr-004",
      creatorName: "MinhoForge",
      creatorCountryCode: "KR",
      playType: "html5_zip",
      category: "TACTICS",
      isAiCreated: true,
      aiTools: ["Cursor", "HTML5 Canvas", "TypeScript"],
      aiPromptNote: "Deterministic 6x6 grid combat paired with tactical AI enemy barks & wave escalation.",
      coverImage: "/games/mecha-arena.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 98,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-12T09:00:00Z"
    },
    {
      id: "gm-003",
      slug: "ramen-alley-2099",
      title: "RAMEN ALLEY 2099",
      titleZh: "拉面深巷 2099",
      tagline: "Interrogate procedural suspects in a rain-soaked cyber alley. Every playthrough generates a new culprit.",
      taglineZh: "在雨夜赛博深巷交叉审讯嫌疑人，每一局都实时生成全新真凶与证词漏洞。",
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "AI NOIR",
      isAiCreated: true,
      aiTools: ["Claude", "Single-HTML", "Procedural Logic"],
      aiPromptNote: "Zero-download noir deduction game with procedural clues, biometric scans & streak scoring.",
      coverImage: "/games/noir-detective.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-15T15:30:00Z"
    },
    {
      id: "gm-004",
      slug: "crimson-danmaku-zero",
      title: "CRIMSON DANMAKU ZERO",
      titleZh: "绯红弹幕零式",
      tagline: "60fps Cave-inspired vertical bullet-hell arcade cabinet with graze scoring and escalating boss patterns.",
      taglineZh: "60帧纯正日系纵版弹幕街机，支持精准擦弹计分与多阶段几何弹幕 Boss 战。",
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "single_html",
      category: "SHMUP",
      isAiCreated: true,
      aiTools: ["Cursor", "Canvas2D", "WebAudio"],
      aiPromptNote: "Zero external assets: pure procedural vector bullet-hell with Hyper-Bomb screen clear.",
      coverImage: "/games/bullet-hell.jpg",
      accentColor: "#FF2A3C",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-18T10:00:00Z"
    },
    {
      id: "gm-005",
      slug: "monolith-breaker",
      title: "MONOLITH BREAKER: UNDERRUN",
      titleZh: "黑石破界者：深渊重启",
      tagline: "Real-time 3D WebGL cyberpunk twin-stick dungeon shooter — fight spider bots & turrets with dynamic lighting to reboot offline server cores.",
      taglineZh: "真 3D WebGL 赛博朋克双摇杆地牢射击——动态光影下击溃机械蜘蛛与炮塔，重启离线服务器核心。",
      creatorId: "usr-006",
      creatorName: "NeonByteDE",
      creatorCountryCode: "DE",
      playType: "html5_zip",
      category: "ROGUELIKE",
      isAiCreated: true,
      aiTools: ["WebGL 3D", "Dynamic Lighting", "Underrun (MIT)"],
      aiPromptNote: "Powered by Dominic Szablewski's acclaimed MIT WebGL engine Underrun with WebAudio synth music & SYNTHPLAY score bridge.",
      coverImage: "/games/synth-dungeon.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/underrun/index.html",
      securityScore: 99,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-19T19:00:00Z"
    },
    {
      id: "gm-006",
      slug: "kepler-ring-tycoon",
      title: "KEPLER RING: VOIDCALL RTS",
      titleZh: "开普勒星环：虚空召唤 RTS",
      tagline: "3D WebGL sci-fi real-time strategy — deploy your planetary lander, harvest energy wells, build plasma turrets, and command mech squads.",
      taglineZh: "真 3D WebGL 硬核科幻即时战略——降落星球基地、采集能量井、建造等离子炮塔并指挥机甲编队反击。",
      creatorId: "usr-005",
      creatorName: "LucasBR",
      creatorCountryCode: "BR",
      playType: "html5_zip",
      category: "STRATEGY",
      isAiCreated: true,
      aiTools: ["WebGL 3D", "Real-Time Strategy", "Voidcall (MIT)"],
      aiPromptNote: "Powered by Dominic Szablewski's MIT 3D WebGL RTS engine Voidcall with dynamic planet shadows & WebAudio synth OST.",
      coverImage: "/games/orbital-colony.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/voidcall/index.html",
      securityScore: 99,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-20T14:00:00Z"
    },
    {
      id: "gm-008",
      slug: "neon-serpent-2099",
      title: "NEON SERPENT 2099",
      titleZh: "霓虹蛇影 2099",
      tagline: "High-speed cyber light-trail serpent with plasma overdrive boost, combo multipliers, and phase-shield powerups.",
      taglineZh: "高速赛博光轨贪吃蛇，支持加速喷射、连击倍率、相位穿身护盾与手机触屏滑动。",
      translations: {
        en: { title: "NEON SERPENT 2099", tagline: "High-speed cyber light-trail serpent with plasma overdrive boost, combo multipliers, and phase-shield powerups." },
        "zh-CN": { title: "霓虹蛇影 2099", tagline: "高速赛博光轨贪吃蛇，支持加速喷射、连击倍率、相位穿身护盾与手机触屏滑动。" },
        ja: { title: "ネオンサーペント 2099", tagline: "プラズマブースト、コンボ倍率、フェーズシールド搭載のハイスピード・サイバースネーク。" },
        ko: { title: "네온 서펀트 2099", tagline: "플라즈마 부스트, 콤보 배율, 페이즈 실드가 결합된 초고속 사이버 스네이크 아케이드." },
        es: { title: "NEON SERPENT 2099", tagline: "Serpiente ciberpunk de alta velocidad con turbo de plasma, combos y escudo de fase." },
        "pt-BR": { title: "NEON SERPENT 2099", tagline: "Serpente cyberpunk em alta velocidade com boost de plasma, combos e escudo de fase." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "ARCADE",
      isAiCreated: true,
      aiTools: ["Cursor", "Canvas2D", "DeepSeek"],
      aiPromptNote: "Zero-latency 60fps grid arcade with wrap-around edges, overdrive boost, and native mobile swipe controls.",
      coverImage: "/games/neon-serpent.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 99,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-26T18:00:00Z"
    },
    {
      id: "gm-009",
      slug: "volt-2048-matrix",
      title: "VOLT 2048 MATRIX",
      titleZh: "伏特 2048 矩阵",
      tagline: "Neon energy-core tile merging puzzle — fuse matching Volt cubes up to 2048 with instant keyboard & swipe controls.",
      taglineZh: "赛博霓虹能量核合成益智游戏——滑动合并同级伏特方块冲击 2048 高分榜。",
      translations: {
        en: { title: "VOLT 2048 MATRIX", tagline: "Neon energy-core tile merging puzzle — fuse matching Volt cubes up to 2048 with instant keyboard & swipe controls." },
        "zh-CN": { title: "伏特 2048 矩阵", tagline: "赛博霓虹能量核合成益智游戏——滑动合并同级伏特方块冲击 2048 高分榜。" },
        ja: { title: "ボルト 2048 マトリックス", tagline: "ネオンエネルギーコアを合成して2048を目指すサイバーパズル。" },
        ko: { title: "볼트 2048 매트릭스", tagline: "네온 에너지 코어를 합쳐 2048에 도전하는 사이버 퍼즐 매트릭스." },
        es: { title: "VOLT 2048 MATRIX", tagline: "Rompecabezas neón de fusión de núcleos de energía hasta 2048 con teclado o gestos." },
        "pt-BR": { title: "VOLT 2048 MATRIX", tagline: "Quebra-cabeça neon de fusão de cubos de energia até 2048 para desktop e celular." }
      },
      creatorId: "usr-001",
      creatorName: "KuroAI",
      creatorCountryCode: "JP",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["Claude", "React", "AI Design"],
      aiPromptNote: "Built for crisp 10-minute puzzle sessions across desktop, iPad, and mobile touchscreens.",
      coverImage: "/games/volt-2048.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-26T18:30:00Z"
    },
    {
      id: "gm-010",
      slug: "pulse-breaker-dx",
      title: "PULSE BREAKER DX",
      titleZh: "脉冲破砖 DX",
      tagline: "Explosive neon Arkanoid brick-breaker with 3X multiball drops, wide laser paddles, and escalating cyber waves.",
      taglineZh: "高爽感霓虹打砖块街机，支持三球分裂、宽幅激光挡板、碎片粒子与多波次挑战。",
      translations: {
        en: { title: "PULSE BREAKER DX", tagline: "Explosive neon Arkanoid brick-breaker with 3X multiball drops, wide laser paddles, and escalating cyber waves." },
        "zh-CN": { title: "脉冲破砖 DX", tagline: "高爽感霓虹打砖块街机，支持三球分裂、宽幅激光挡板、碎片粒子与多波次挑战。" },
        ja: { title: "パルスブレイカー DX", tagline: "3倍マルチボール＆ワイドレーザーパドル搭載の爽快ネオンブロック崩し。" },
        ko: { title: "펄스 브레이커 DX", tagline: "3배 멀티볼과 와이드 레이저 패들로 즐기는 짜릿한 네온 벽돌깨기." },
        es: { title: "PULSE BREAKER DX", tagline: "Rompeladrillos neón explosivo con multibola 3X, paleta láser ancha y oleadas crecientes." },
        "pt-BR": { title: "PULSE BREAKER DX", tagline: "Quebra-blocos neon explosivo com multibola 3X, raquete laser larga e ondas crescentes." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "BRICK",
      isAiCreated: true,
      aiTools: ["Gemini", "Canvas2D", "Physics2D"],
      aiPromptNote: "Responsive mouse/touch-drag paddle control with particle shatter physics and multi-wave progression.",
      coverImage: "/games/pulse-breaker.jpg",
      accentColor: "#FF2A3C",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 99,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-26T19:00:00Z"
    },
    {
      id: "gm-011",
      slug: "hyper-survivor-zero",
      title: "HYPER SURVIVOR ZERO",
      titleZh: "超限幸存者 ZERO",
      tagline: "Cyberpunk swarm survival arena — dodge crimson drones, collect magnetic XP gems, and upgrade orbital blades & railguns.",
      taglineZh: "赛博弹幕割草生存竞技场——躲避无人机潮、吸取经验宝石升级旋转光刃与自动轨道炮。",
      translations: {
        en: { title: "HYPER SURVIVOR ZERO", tagline: "Cyberpunk swarm survival arena — dodge crimson drones, collect magnetic XP gems, and upgrade orbital blades & railguns." },
        "zh-CN": { title: "超限幸存者 ZERO", tagline: "赛博弹幕割草生存竞技场——躲避无人机潮、吸取经验宝石升级旋转光刃与自动轨道炮。" },
        ja: { title: "ハイパーサバイバー ZERO", tagline: "ドローン大群を回避し、XPジェムで回転ブレードとレールガンを強化するサバイバルアクション。" },
        ko: { title: "하이퍼 서바이버 ZERO", tagline: "드론 무리를 피해 경험치 젬을 모아 궤도 블레이드와 레일건을 강화하는 생존 아레나." },
        es: { title: "HYPER SURVIVOR ZERO", tagline: "Arena de supervivencia ciberpunk: esquiva enjambres de drones y mejora cuchillas orbitales y railguns." },
        "pt-BR": { title: "HYPER SURVIVOR ZERO", tagline: "Arena cyberpunk de sobrevivência contra enxames de drones com lâminas orbitais e railguns." }
      },
      creatorId: "usr-004",
      creatorName: "MinhoForge",
      creatorCountryCode: "KR",
      playType: "html5_zip",
      category: "SURVIVAL",
      isAiCreated: true,
      aiTools: ["Cursor", "Claude", "Canvas2D"],
      aiPromptNote: "Vampire-Survivors-inspired instant web arena with touch-hold steering and auto-scaling orbital weapons.",
      coverImage: "/games/hyper-survivor.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      securityScore: 98,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-26T19:30:00Z"
    },
    {
      id: "gm-012",
      slug: "hexgl-neo-velocity",
      title: "HEXGL: NEO VELOCITY",
      titleZh: "极速反重力 3D：HEXGL",
      tagline: "Full 3D WebGL futuristic anti-gravity hover-racer inspired by WipEout & F-Zero — boost pads, 3-lap time trials, and 60fps Three.js tracks.",
      taglineZh: "真 3D WebGL 未来反重力浮空飞船竞速，致敬《反重力赛车》与 F-Zero，支持加速带、三圈竞速与触控/键盘双操控。",
      translations: {
        en: { title: "HEXGL: NEO VELOCITY", tagline: "Full 3D WebGL futuristic anti-gravity hover-racer inspired by WipEout & F-Zero — boost pads, 3-lap time trials, and 60fps Three.js tracks." },
        "zh-CN": { title: "极速反重力 3D：HEXGL", tagline: "真 3D WebGL 未来反重力浮空飞船竞速，致敬《反重力赛车》与 F-Zero，支持加速带、三圈竞速与触控/键盘双操控。" },
        ja: { title: "HEXGL: ネオ・ヴェロシティ 3D", tagline: "ワイプアウト＆F-ZEROにインスパイアされた本格3D WebGL反重力ホバーレース。ブーストパッドと3周タイムアタック搭載。" },
        ko: { title: "HEXGL: 네오 벨로시티 3D", tagline: "와이프아웃과 F-Zero에서 영감을 받은 풀 3D WebGL 반중력 호버 레이싱 게임." },
        es: { title: "HEXGL: NEO VELOCITY 3D", tagline: "Carreras futuristas antigravedad en 3D WebGL al estilo WipEout y F-Zero con propulsores y contrarreloj." },
        "pt-BR": { title: "HEXGL: NEO VELOCITY 3D", tagline: "Corrida futurista antigravidade em 3D WebGL inspirada em WipEout e F-Zero direto no navegador." }
      },
      creatorId: "usr-001",
      creatorName: "KuroAI",
      creatorCountryCode: "JP",
      playType: "html5_zip",
      category: "RACING",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "WebGL", "HexGL (MIT)"],
      aiPromptNote: "Open-source MIT 3D WebGL engine by Thibaut Despoulain (BKcore), modernized for Chrome/Safari WebAudio & SYNTHPLAY leaderboards.",
      coverImage: "/games/hexgl-velocity.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/hexgl/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-27T18:00:00Z"
    },
    {
      id: "gm-013",
      slug: "quakedrome-3d",
      title: "QUAKEDROME 3D",
      titleZh: "雷神竞技场 3D FPS",
      tagline: "Full 3D WebGL Quake-inspired first-person arena shooter — shotgun, nailgun, grenade launcher, multi-level corridors, and WebAudio synth metal.",
      taglineZh: "真 3D WebGL 雷神风格第一人称射击（FPS）——霰弹枪、钉枪、榴弹发射器、多层 3D 堡垒与动态火光渲染，打开浏览器即开战。",
      translations: {
        en: { title: "QUAKEDROME 3D", tagline: "Full 3D WebGL Quake-inspired first-person arena shooter — shotgun, nailgun, grenade launcher, multi-level corridors, and WebAudio synth metal." },
        "zh-CN": { title: "雷神竞技场 3D FPS", tagline: "真 3D WebGL 雷神风格第一人称射击（FPS）——霰弹枪、钉枪、榴弹发射器、多层 3D 堡垒与动态火光渲染，打开浏览器即开战。" },
        ja: { title: "クエイクドーム 3D FPS", tagline: "ショットガン、ネイルガン、グレネードランチャーを搭載した本格3D WebGLアリーナFPS。" },
        ko: { title: "퀘이크드롬 3D FPS", tagline: "샷건, 네일건, 유탄 발사기와 3D 아레나를 브라우저에서 바로 즐기는 정통 3D WebGL FPS." },
        es: { title: "QUAKEDROME 3D FPS", tagline: "Shooter 3D en primera persona estilo Quake en WebGL con escopeta, pistola de clavos y lanzagranadas." },
        "pt-BR": { title: "QUAKEDROME 3D FPS", tagline: "FPS 3D WebGL estilo Quake direto no navegador com escopeta, nailgun e lançador de granadas." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "FPS",
      isAiCreated: false,
      aiTools: ["WebGL 3D FPS", "Pointer Lock", "Q1K3 (MIT)"],
      aiPromptNote: "Powered by Dominic Szablewski's legendary MIT 3D WebGL FPS engine Q1K3 with custom SYNTHPLAY HUD & live kill leaderboard.",
      coverImage: "/games/quakedrome-3d.jpg",
      accentColor: "#FF2A3C",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/quakedrome/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-27T18:30:00Z"
    },
    {
      id: "gm-014",
      slug: "astray-3d-labyrinth",
      title: "ASTRAY 3D LABYRINTH",
      titleZh: "迷失 3D 物理迷宫",
      tagline: "Real Three.js 3D shadowed brick labyrinth powered by Box2D sphere physics — roll the steel ball through procedurally growing mazes.",
      taglineZh: "真 Three.js 3D 光影砖墙迷宫与 Box2D 滚球物理引擎——操控金属钢球穿越不断扩张的程序化 3D 迷宫。",
      translations: {
        en: { title: "ASTRAY 3D LABYRINTH", tagline: "Real Three.js 3D shadowed brick labyrinth powered by Box2D sphere physics — roll the steel ball through procedurally growing mazes." },
        "zh-CN": { title: "迷失 3D 物理迷宫", tagline: "真 Three.js 3D 光影砖墙迷宫与 Box2D 滚球物理引擎——操控金属钢球穿越不断扩张的程序化 3D 迷宫。" },
        ja: { title: "アストレイ 3D ラビリンス", tagline: "Three.jsとBox2D物理演算で鉄球を転がし、自動生成される3D迷宮を突破するパズルアクション。" },
        ko: { title: "어스트레이 3D 라비린스", tagline: "Three.js 3D 그래픽과 Box2D 물리 엔진으로 강철 구슬을 굴려 미로를 탈출하는 3D 퍼즐." },
        es: { title: "ASTRAY 3D LABYRINTH", tagline: "Laberinto 3D en Three.js con físicas Box2D: guía la esfera metálica por niveles procedurales." },
        "pt-BR": { title: "ASTRAY 3D LABYRINTH", tagline: "Labirinto 3D em Three.js com física Box2D: guie a esfera de aço por labirintos infinitos." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "PUZZLE",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "Box2D Physics", "Astray (Unlicense)"],
      aiPromptNote: "Open-source public domain Three.js + Box2DWeb 3D labyrinth enhanced with WASD, mobile D-pad & SYNTHPLAY score tracking.",
      coverImage: "/games/astray-labyrinth.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/astray/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-27T19:00:00Z"
    },
    {
      id: "gm-015",
      slug: "pet-the-cat-mochi",
      title: "PET THE CAT: MOCHI PURR",
      titleZh: "撸猫模拟器：呼噜工坊",
      tagline: "Cozy liquid-physics cat petting simulator — stroke 13 cat breeds with rippling soft-body fur, stretchable tail physics, WebAudio purring, Size/Chonk sliders, and Day/Night rooms.",
      taglineZh: "超解压流体物理撸猫模拟器——13 种猫咪花色、随手势波动的柔软毛发与可拉长尾巴、真实 WebAudio 呼噜声、胖瘦体型调节与日夜房间切换。",
      translations: {
        en: { title: "PET THE CAT: MOCHI PURR", tagline: "Cozy liquid-physics cat petting simulator — stroke 13 cat breeds with rippling soft-body fur, stretchable tail physics, WebAudio purring, Size/Chonk sliders, and Day/Night rooms." },
        "zh-CN": { title: "撸猫模拟器：呼噜工坊", tagline: "超解压流体物理撸猫模拟器——13 种猫咪花色、随手势波动的柔软毛发与可拉长尾巴、真实 WebAudio 呼噜声、胖瘦体型调节与日夜房间切换。" },
        ja: { title: "猫撫でシミュレーター：もちぷる", tagline: "撫でると液体のように揺れる13種類の猫たち。毛並みの揺れ、伸びる尻尾、ゴロゴロ音、体型スライダー、昼夜の部屋切替に対応。" },
        ko: { title: "고양이 쓰다듬기 시뮬레이터", tagline: "손길에 따라 물결치는 13종의 고양이 털 물리, 늘어나는 꼬리, WebAudio 골골송, 체형 슬라이더와 낮/밤 모드 지원." },
        es: { title: "PET THE CAT: SIMULADOR DE GATOS", tagline: "Simulador relajante de acariciar gatos con físicas suaves, 13 razas, ronroneo real en WebAudio, cola elástica y modo día/noche." },
        "pt-BR": { title: "PET THE CAT: SIMULADOR DE GATOS", tagline: "Simulador aconchegante de fazer carinho em 13 raças de gatos com pelos responsivos, ronronar realista e quarto dia/noite." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["HTML5 Canvas", "Soft-Body Physics", "WebAudio Purr Synth"],
      aiPromptNote: "100% original tactile cozy cat simulator built with spring-damper spine waves, 96 rippling fur tufts, and procedural feline purr synthesis.",
      coverImage: "/games/pet-the-cat.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/pet-the-cat/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T00:30:00Z"
    },
    {
      id: "gm-016",
      slug: "voxel-musou-3d",
      title: "VOXEL MUSOU 3D: ZHAO YUN",
      titleZh: "像素真三国无双 3D：常山赵子龙",
      tagline: "Full 3D Three.js Dynasty Warriors voxel action — sweep through 300+ Wei soldiers, unleash combos & Dragon Musou specials on desktop or mobile dual-thumb touch.",
      taglineZh: "真 Three.js 3D 体素割草无双——化身常山赵子龙一骑当千横扫 300 曹军，连招蓄力释放真无双乱舞，支持键鼠与手机双摇杆触控。",
      translations: {
        en: { title: "VOXEL MUSOU 3D: ZHAO YUN", tagline: "Full 3D Three.js Dynasty Warriors voxel action — sweep through 300+ Wei soldiers, unleash combos & Dragon Musou specials on desktop or mobile dual-thumb touch." },
        "zh-CN": { title: "像素真三国无双 3D：常山赵子龙", tagline: "真 Three.js 3D 体素割草无双——化身常山赵子龙一骑当千横扫 300 曹军，连招蓄力释放真无双乱舞，支持键鼠与手机双摇杆触控。" },
        ja: { title: "ボクセル無双 3D：趙雲", tagline: "Three.js製3Dボクセル一騎当千アクション。300人超の敵兵をなぎ倒し無双乱舞を放て！" },
        ko: { title: "복셀 무쌍 3D: 조운", tagline: "Three.js 3D 복셀 일기당천 액션! 300명이 넘는 적병을 쓸어버리고 무쌍난무를 발동하세요." },
        es: { title: "VOXEL MUSOU 3D: ZHAO YUN", tagline: "Acción 3D estilo Dynasty Warriors en Three.js: arrasa con cientos de soldados y desata combos Musou." },
        "pt-BR": { title: "VOXEL MUSOU 3D: ZHAO YUN", tagline: "Ação 3D estilo Musou em Three.js: enfrente centenas de soldados com combos épicos e golpe Musou." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "ACTION",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "Voxel Musou (MIT)", "Mobile Dual-Stick"],
      aiPromptNote: "Adapted from MIT open-source Voxel Musou with SYNTHPLAY mobile dual-thumb controls and live KO score integration.",
      coverImage: "/games/voxel-musou.jpg",
      accentColor: "#F2C14E",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/voxel-musou/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:35:00Z"
    },
    {
      id: "gm-017",
      slug: "mineworld-3d-sandbox",
      title: "MINEWORLD 3D SANDBOX",
      titleZh: "像素方块世界 3D 沙盒",
      tagline: "Infinite procedural Three.js voxel block world — explore biomes, meet voxel animals, mine & build freely with native desktop and mobile joystick controls.",
      taglineZh: "无限程序化生成的 Three.js 3D 方块世界——自由探索草原水域、邂逅像素小动物、挖掘与建造方块，内置桌面与手机虚拟摇杆操作。",
      translations: {
        en: { title: "MINEWORLD 3D SANDBOX", tagline: "Infinite procedural Three.js voxel block world — explore biomes, meet voxel animals, mine & build freely with native desktop and mobile joystick controls." },
        "zh-CN": { title: "像素方块世界 3D 沙盒", tagline: "无限程序化生成的 Three.js 3D 方块世界——自由探索草原水域、邂逅像素小动物、挖掘与建造方块，内置桌面与手机虚拟摇杆操作。" },
        ja: { title: "マインワールド 3D サンドボックス", tagline: "Three.jsで描く無限ボクセル世界。自由にブロックを採掘・建築し、モバイル操作にも対応。" },
        ko: { title: "마인월드 3D 샌드박스", tagline: "Three.js 기반 무한 복셀 블록 월드! 자유롭게 채굴하고 건축하며 모험을 즐기세요." },
        es: { title: "MINEWORLD 3D SANDBOX", tagline: "Mundo infinito de bloques 3D en Three.js: explora, mina y construye con controles táctiles y de PC." },
        "pt-BR": { title: "MINEWORLD 3D SANDBOX", tagline: "Mundo infinito de blocos 3D em Three.js: explore biomas, minere e construa no PC ou celular." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "SANDBOX",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "Procedural Voxels", "MineWorld (MIT)"],
      aiPromptNote: "Self-hosted MIT open-source MineWorld voxel sandbox with zero-CDN Three.js module and built-in mobile touch UI.",
      coverImage: "/games/mineworld-3d.jpg",
      accentColor: "#4ADE80",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/mineworld/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:30:00Z"
    },
    {
      id: "gm-018",
      slug: "sky-isles-3d",
      title: "SKY ISLES 3D",
      titleZh: "天空浮岛 3D 奇境冒险",
      tagline: "Dreamlike Three.js 3D floating island adventure above the clouds — leap across pastel sky islands, awaken wind chimes, and relax to ambient synth soundscapes.",
      taglineZh: "梦幻唯美的 Three.js 3D 云端浮岛探索冒险——在柔粉薄荷色的浮空岛屿间跳跃探索、点亮天空风铃，享受治愈系环境音效。",
      translations: {
        en: { title: "SKY ISLES 3D", tagline: "Dreamlike Three.js 3D floating island adventure above the clouds — leap across pastel sky islands, awaken wind chimes, and relax to ambient synth soundscapes." },
        "zh-CN": { title: "天空浮岛 3D 奇境冒险", tagline: "梦幻唯美的 Three.js 3D 云端浮岛探索冒险——在柔粉薄荷色的浮空岛屿间跳跃探索、点亮天空风铃，享受治愈系环境音效。" },
        ja: { title: "スカイアイルズ 3D", tagline: "雲の上の幻想的な浮島を巡る3D冒険。パステルカラーの空を跳び、風のチャイムを響かせよう。" },
        ko: { title: "스카이 아일즈 3D", tagline: "구름 위 몽환적인 하늘 섬을 탐험하는 3D 어드벤처. 파스텔 빛 섬을 넘나들며 풍경을 깨워보세요." },
        es: { title: "SKY ISLES 3D", tagline: "Aventura 3D de ensueño sobre islas flotantes en las nubes con música relajante y controles táctiles." },
        "pt-BR": { title: "SKY ISLES 3D", tagline: "Aventura 3D sonhadora em ilhas flutuantes acima das nuvens, com sinos de vento e trilha relaxante." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "ADVENTURE",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "Vite Bundle", "Sky Isles (MIT)"],
      aiPromptNote: "MIT open-source Sky Isles 3D floating island exploration adventure with native mobile joystick & SYNTHPLAY score bridge.",
      coverImage: "/games/sky-isles-3d.jpg",
      accentColor: "#C4B5FD",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/sky-isles/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:25:00Z"
    },
    {
      id: "gm-019",
      slug: "te-pa-tiaki-3d-td",
      title: "TE PĀ TIAKI: 3D TOWER DEFENSE",
      titleZh: "守护圣堡：3D 漫画塔防",
      tagline: "Isometric 3D comic pop-art tower defense — 3 scenic maps, 6 upgradeable towers with synergies, day/night & Blood Moon cycles, bosses, tech tree, and endless mode.",
      taglineZh: "超高完成度 3D 等距漫画风策略塔防——三大地图、6 种防御塔升级锻造与羁绊连携、昼夜与血月循环、史诗 Boss 战、科技树与无尽模式。",
      translations: {
        en: { title: "TE PĀ TIAKI: 3D TOWER DEFENSE", tagline: "Isometric 3D comic pop-art tower defense — 3 scenic maps, 6 upgradeable towers with synergies, day/night & Blood Moon cycles, bosses, tech tree, and endless mode." },
        "zh-CN": { title: "守护圣堡：3D 漫画塔防", tagline: "超高完成度 3D 等距漫画风策略塔防——三大地图、6 种防御塔升级锻造与羁绊连携、昼夜与血月循环、史诗 Boss 战、科技树与无尽模式。" },
        ja: { title: "テ・パ・ティアキ：3D タワーディフェンス", tagline: "アメコミ風3Dタワーディフェンス。6種のタワー強化・シナジー・昼夜サイクル・ボス戦・エンドレスモード搭載。" },
        ko: { title: "테 파 티아키: 3D 타워 디펜스", tagline: "코믹 팝아트 3D 타워 디펜스! 6종 타워 업그레이드, 시너지, 낮/밤·블러드문, 보스전과 무한 모드 지원." },
        es: { title: "TE PĀ TIAKI: DEFENSA DE TORRES 3D", tagline: "Defensa de torres 3D estilo cómic con 3 mapas, 6 torres mejorables, ciclos día/noche, jefes y modo infinito." },
        "pt-BR": { title: "TE PĀ TIAKI: TOWER DEFENSE 3D", tagline: "Tower defense isométrico 3D estilo HQ com 3 mapas, 6 torres com sinergias, chefes e modo infinito." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "TOWER DEFENSE",
      isAiCreated: false,
      aiTools: ["3D Isometric Engine", "Howler Audio", "Te Pa Tiaki (MIT)"],
      aiPromptNote: "Adapted from MIT open-source css-tower-defense featuring full campaign, tech tree, reforging, and SYNTHPLAY score sync.",
      coverImage: "/games/tower-defense-3d.jpg",
      accentColor: "#F97316",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/tower-defense/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:20:00Z"
    },
    {
      id: "gm-020",
      slug: "radius-raid",
      title: "RADIUS RAID",
      titleZh: "霓虹半径突袭",
      tagline: "Razor-sharp neon space twin-stick shoot-'em-up — battle 13 distinct enemy classes across parallax starfields with 5 powerups, particle explosions, and mobile dual-stick touch.",
      taglineZh: "手感炸裂的霓虹太空双摇杆弹幕射击——迎战 13 种特性各异的几何敌机、收集 5 种强力道具、满屏粒子爆破，完美适配键鼠与手机双摇杆。",
      translations: {
        en: { title: "RADIUS RAID", tagline: "Razor-sharp neon space twin-stick shoot-'em-up — battle 13 distinct enemy classes across parallax starfields with 5 powerups, particle explosions, and mobile dual-stick touch." },
        "zh-CN": { title: "霓虹半径突袭", tagline: "手感炸裂的霓虹太空双摇杆弹幕射击——迎战 13 种特性各异的几何敌机、收集 5 种强力道具、满屏粒子爆破，完美适配键鼠与手机双摇杆。" },
        ja: { title: "ラディウス・レイド", tagline: "13種の敵機と5種のパワーアップが飛び交う極上ネオン宇宙ツインスティックシューター。スマホ対応。" },
        ko: { title: "래디우스 레이드", tagline: "13종 적기와 5종 파워업이 쏟아지는 네온 우주 트윈스틱 슈팅! PC와 모바일 듀얼 스틱 완벽 지원." },
        es: { title: "RADIUS RAID", tagline: "Shooter espacial de neón con 13 tipos de enemigos, 5 mejoras, explosiones de partículas y doble stick táctil." },
        "pt-BR": { title: "RADIUS RAID", tagline: "Shoot-'em-up espacial neon com 13 inimigos, 5 powerups, partículas vibrantes e controles touch duplos." }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "html5_zip",
      category: "SHMUP",
      isAiCreated: false,
      aiTools: ["HTML5 Canvas", "Synth SFX", "Radius Raid (MIT)"],
      aiPromptNote: "MIT open-source Radius Raid upgraded with responsive auto-scale viewport, mobile twin-stick overlay, and SYNTHPLAY score SDK.",
      coverImage: "/games/radius-raid.jpg",
      accentColor: "#00F0D4",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/radius-raid/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:15:00Z"
    },
    {
      id: "gm-021",
      slug: "catch-the-cat",
      title: "CATCH THE CAT",
      titleZh: "圈住小猫：六边形智斗",
      tagline: "Addictive viral hexagonal puzzle game — tap to place barriers one step at a time and outsmart the runaway black cat before it slips off the board!",
      taglineZh: "风靡全网的经典六边形烧脑益智游戏——每一步点击放置路障，用最少的步数预判走位、将淘气小黑猫团团围住！",
      translations: {
        en: { title: "CATCH THE CAT", tagline: "Addictive viral hexagonal puzzle game — tap to place barriers one step at a time and outsmart the runaway black cat before it slips off the board!" },
        "zh-CN": { title: "圈住小猫：六边形智斗", tagline: "风靡全网的经典六边形烧脑益智游戏——每一步点击放置路障，用最少的步数预判走位、将淘气小黑猫团团围住！" },
        ja: { title: "キャッチ・ザ・キャット", tagline: "逃げ出す黒猫を六角形マスで囲い込む中毒性抜群の戦略パズル。ワンタップで気軽に遊べる！" },
        ko: { title: "고양이 가두기", tagline: "육각형 보드에서 도망치는 고양이를 한 수씩 막아 가두는 중독성 넘치는 전략 퍼즐 게임!" },
        es: { title: "ATRAPA AL GATO", tagline: "Adictivo puzle hexagonal: coloca muros paso a paso y atrapa al gato antes de que escape del tablero." },
        "pt-BR": { title: "PRENDA O GATO", tagline: "Puzzle hexagonal viciante: toque para cercar o gato fujão antes que ele escape do tabuleiro!" }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "PUZZLE",
      isAiCreated: false,
      aiTools: ["Phaser 3", "Shortest-Path AI", "Catch The Cat (MIT)"],
      aiPromptNote: "MIT open-source phaser-catch-the-cat bundled locally with auto-fit mobile hex layout and SYNTHPLAY win-streak score reporting.",
      coverImage: "/games/catch-the-cat.jpg",
      accentColor: "#F3FF00",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/catch-the-cat/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:10:00Z"
    },
    {
      id: "gm-022",
      slug: "3d-jump-leap",
      title: "3D JUMP LEAP",
      titleZh: "跳一跳 3D 极简蓄力",
      tagline: "Crisp Three.js isometric 3D charge-and-leap arcade classic — hold screen or Spacebar to compress & charge, release to flip onto the next colorful block!",
      taglineZh: "极简爽快的 Three.js 3D 等距跳一跳——长按屏幕或空格键蓄力压缩、松手空中翻滚精准落箱，附带合成蓄力音效与连跳计分榜。",
      translations: {
        en: { title: "3D JUMP LEAP", tagline: "Crisp Three.js isometric 3D charge-and-leap arcade classic — hold screen or Spacebar to compress & charge, release to flip onto the next colorful block!" },
        "zh-CN": { title: "跳一跳 3D 极简蓄力", tagline: "极简爽快的 Three.js 3D 等距跳一跳——长按屏幕或空格键蓄力压缩、松手空中翻滚精准落箱，附带合成蓄力音效与连跳计分榜。" },
        ja: { title: "3D ジャンプリープ", tagline: "長押しで力を溜めて離すだけ！Three.js製の爽快3D等角ブロックジャンプアクション。" },
        ko: { title: "3D 점프 리프", tagline: "화면을 길게 눌러 힘을 모으고 떼어 다음 3D 블록으로 점프하는 미니멀 아케이드 게임!" },
        es: { title: "3D JUMP LEAP", tagline: "Clásico arcade 3D isométrico en Three.js: mantén pulsado para cargar y suelta para saltar al siguiente bloque." },
        "pt-BR": { title: "3D JUMP LEAP", tagline: "Arcade 3D isométrico em Three.js: segure para carregar e solte para saltar de bloco em bloco!" }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "html5_zip",
      category: "ARCADE",
      isAiCreated: false,
      aiTools: ["Three.js 3D", "Tween Physics", "Web-Jump (MIT)"],
      aiPromptNote: "MIT open-source web-jump upgraded with unified touch/mouse/Spacebar controls, WebAudio charge tones, score HUD, and instant replay.",
      coverImage: "/games/web-jump-3d.jpg",
      accentColor: "#FF4D6D",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/web-jump/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:05:00Z"
    },
    {
      id: "gm-023",
      slug: "cosmic-suika-drop",
      title: "COSMIC SUIKA DROP",
      titleZh: "合成大太阳：星际西瓜",
      tagline: "Original 2D rigid-body physics merge puzzle — drop & combine 11 kawaii planets from Pluto to the blazing Sun with pentatonic chimes, combos, and 1-finger touch play.",
      taglineZh: "原创 2D 刚体物理星际合成大西瓜——单指滑动投放、碰撞合成 11 阶超萌星球直至合成炽热太阳，搭配五声音阶清脆音效与连击加分。",
      translations: {
        en: { title: "COSMIC SUIKA DROP", tagline: "Original 2D rigid-body physics merge puzzle — drop & combine 11 kawaii planets from Pluto to the blazing Sun with pentatonic chimes, combos, and 1-finger touch play." },
        "zh-CN": { title: "合成大太阳：星际西瓜", tagline: "原创 2D 刚体物理星际合成大西瓜——单指滑动投放、碰撞合成 11 阶超萌星球直至合成炽热太阳，搭配五声音阶清脆音效与连击加分。" },
        ja: { title: "コズミック・スイカドロップ", tagline: "冥王星から太陽まで11段階の可愛い惑星を物理合体させる爽快スイカ系パズル！" },
        ko: { title: "코스믹 수박 드롭", tagline: "명왕성부터 태양까지 11단계 귀여운 행성을 물리 충돌로 합치는 중독성 100% 수박 게임!" },
        es: { title: "COSMIC SUIKA DROP", tagline: "Puzle de física 2D estilo Suika: combina 11 planetas adorables hasta crear el Sol con controles de un dedo." },
        "pt-BR": { title: "COSMIC SUIKA DROP", tagline: "Puzzle de física estilo Suika: combine 11 planetas fofinhos até formar o Sol com controle de um dedo!" }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["HTML5 Canvas", "2D Rigid-Body Physics", "WebAudio Chimes"],
      aiPromptNote: "100% original SYNTHPLAY rigid-body Suika merge physics game with 11 custom kawaii planet tiers and pentatonic WebAudio synth.",
      coverImage: "/games/cosmic-suika.jpg",
      accentColor: "#F59E0B",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/cosmic-suika/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T18:00:00Z"
    }
  ],
  sponsorSlots: [],
  sponsorOrders: [],
  reviews: [],
  auditLogs: [
    {
      id: "aud-01",
      actor: "founder@synthplay.games",
      action: "GAME_APPROVED",
      target: "gm-006 (KEPLER RING LOGISTICS)",
      detail: "Sandbox scan score 99/100; verified free play compliance.",
      createdAt: "2026-11-20T14:02:00Z"
    },
    {
      id: "aud-02",
      actor: "founder@synthplay.games",
      action: "SPONSOR_ACTIVATED",
      target: "sp-01 (SYNTHCLOUD GPU)",
      detail: "Activated hero_marquee slot via Payoneer B2B Billing invoice.",
      createdAt: "2026-11-02T10:15:00Z"
    }
  ]
};

function getStorePath(): string {
  const explicit = process.env.SYNTHPLAY_STORE_PATH;
  if (explicit) return explicit;
  const cwd = process.cwd();
  const root = cwd.includes(`${path.sep}apps${path.sep}`)
    ? path.resolve(cwd, "..", "..")
    : cwd;
  return path.join(root, "data", "synthplay-store.json");
}

export function getDefaultStoreSnapshot(): SynthPlayStore {
  return structuredClone(DEFAULT_STORE);
}

export function readStore(): SynthPlayStore {
  const filePath = getStorePath();
  try {
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(DEFAULT_STORE, null, 2), "utf-8");
      return structuredClone(DEFAULT_STORE);
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw) as SynthPlayStore;
    if (!Array.isArray(parsed.reviews)) parsed.reviews = structuredClone(DEFAULT_STORE.reviews);
    return parsed;
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function writeStore(store: SynthPlayStore): void {
  const filePath = getStorePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(store, null, 2), "utf-8");
}

export function computeCountryPowerRankings(games: GameRecord[]) {
  const map = new Map<string, { countryCode: string; totalPlays: number; gameCount: number; avgRating: number; ratingSum: number }>();

  for (const g of games) {
    if (g.status !== "published") continue;
    const prev = map.get(g.creatorCountryCode) ?? {
      countryCode: g.creatorCountryCode,
      totalPlays: 0,
      gameCount: 0,
      avgRating: 0,
      ratingSum: 0
    };
    prev.totalPlays += g.totalValidPlays;
    prev.gameCount += 1;
    prev.ratingSum += g.rating;
    prev.avgRating = Number((prev.ratingSum / prev.gameCount).toFixed(2));
    map.set(g.creatorCountryCode, prev);
  }

  return Array.from(map.values()).sort((a, b) => b.totalPlays - a.totalPlays);
}
