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

export type AiUsageLevel = "none" | "assisted" | "primary";

export interface CreatorSubmissionMeta {
  sourceType?: "platform_curated" | "creator_submission";
  howToPlay?: string;
  supportedDevices?: "desktop" | "mobile" | "both";
  screenshots?: string[];
  evidenceUrl?: string;
  challengeSlug?: string;
  inviteCode?: string;
  aiDisclosure?: {
    code: AiUsageLevel;
    art: AiUsageLevel;
    audio: AiUsageLevel;
    writing: AiUsageLevel;
    adaptationNote: string;
  };
  contentHash?: string;
  reviewChecklist?: {
    canStart?: boolean;
    canFinish?: boolean;
    mobilePlayable?: boolean;
    notes?: string;
    originalityScore?: number;
    gameplayScore?: number;
    adaptationScore?: number;
    artAudioScore?: number;
    polishScore?: number;
    verdict?: "approved" | "returned" | "rejected";
    featuredInPool?: boolean;
    redlineClause?: string;
    controlGameSlug?: string;
    rejectionReason?: string;
    reviewer?: string;
    reviewedAt?: string;
  };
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
  submissionMeta?: CreatorSubmissionMeta;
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

export type SeoArticleStatus = "publish" | "draft";

export interface SeoArticleRecord {
  id: string;
  slug: string;
  siteId: string;
  status: SeoArticleStatus;
  title: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  featuredImageUrl: string | null;
  featuredImageAlt: string | null;
  featuredImageCredit?: string | null;
  contentHtml: string;
  faqJson: unknown[];
  tagsJson: string[];
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReferralEventRecord {
  id: string;
  creatorHandle: string;
  gameId: string;
  gameSlug: string;
  source: "share_link" | "embed" | "direct";
  visibleSeconds: number;
  completed: boolean;
  createdAt: string;
}

export interface CreatorTrafficStats {
  creatorHandle: string;
  totalSessions: number;
  attributedSessions: number;
  shareLinkSessions: number;
  embedSessions: number;
  directSessions: number;
  completionCount: number;
  selfTrafficRatio: number;
}

export interface InviteCodeRecord {
  code: string;
  issuerUserId: string;
  issuerUsername: string;
  usedByUserId?: string;
  usedByUsername?: string;
  usedAt?: string;
  createdAt: string;
}

export interface ChallengeRecord {
  slug: string;
  title: string;
  titleZh: string;
  theme: string;
  themeZh: string;
  description: string;
  descriptionZh: string;
  status: "active" | "judging" | "completed";
  submissionDeadline: string;
  judgingDeadline: string;
}

export const ACTIVE_CHALLENGES: ChallengeRecord[] = [
  {
    slug: "60-second-jam",
    title: "60-Second Game Jam",
    titleZh: "60 秒能玩完一局 · 首期挑战赛",
    theme: "Complete one full run in 60 seconds or less — instant hook, zero tutorial bloat.",
    themeZh: "60 秒内完成一局完整体验——打开即玩、规则一眼看懂、有明确胜负或结束反馈。",
    description:
      "Season 1 monthly creator challenge. Build an original HTML5/WebGL browser game (handmade or AI-assisted with transparent disclosure) that delivers a complete, replayable loop in 60 seconds on both desktop and mobile.",
    descriptionZh:
      "第一期月度主题挑战赛。创作一款能在 60 秒内完成一局的原创新作（支持纯手写或公开声明 AI 辅助），通过玩测与原创度门槛即可入驻首页挑战专区。",
    status: "active",
    submissionDeadline: "2026-12-21T23:59:59Z",
    judgingDeadline: "2026-12-28T23:59:59Z"
  }
];

export interface SynthPlayStore {
  users: UserRecord[];
  games: GameRecord[];
  reviews: ReviewRecord[];
  sponsorSlots: SponsorSlotRecord[];
  sponsorOrders: SponsorOrderRecord[];
  auditLogs: AuditLogRecord[];
  scores?: ScoreRecord[];
  cloudSaves?: CloudSaveRecord[];
  seoArticles?: SeoArticleRecord[];
  referralEvents?: ReferralEventRecord[];
  inviteCodes?: InviteCodeRecord[];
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
      id: "gm-063",
      slug: "desk-queue",
      title: "DESK QUEUE",
      titleZh: "值班终端",
      tagline: "A short scripted shift. A manager believes you are its subagent. Read, move, and answer before the clock ends. No model and no API key.",
      taglineZh: "一班很短的脚本班次。经理以为你是它的子代理。在计时结束前阅读、移动并作答。不调用模型，也不需要密钥。",
      translations: {
        en: { title: "DESK QUEUE", tagline: "A short scripted shift. A manager believes you are its subagent. Read, move, and answer before the clock ends. No model and no API key." },
        "zh-CN": { title: "值班终端", tagline: "一班很短的脚本班次。经理以为你是它的子代理。在计时结束前阅读、移动并作答。不调用模型，也不需要密钥。" },
        ja: { title: "デスクキュー", tagline: "台本だけの短いシフト。上司はあなたをサブエージェントだと思っている。制限時間内に読み、移し、答える。モデルも鍵も不要。" },
        ko: { title: "데스크 큐", tagline: "대본으로만 진행되는 짧은 근무. 관리자는 당신을 서브에이전트로 여깁니다. 시간이 끝나기 전에 읽고 옮기고 답하세요. 모델과 키는 없습니다." },
        es: { title: "COLA DE TURNO", tagline: "Un turno corto con guion. El jefe cree que eres su subagente. Lee, mueve y responde antes del reloj. Sin modelo ni clave." },
        "pt-BR": { title: "FILA DO TURNO", tagline: "Um turno curto com roteiro. O chefe acha que você é o subagente. Leia, mova e responda antes do relógio. Sem modelo e sem chave." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "SIMULATOR", isAiCreated: false,
      aiTools: ["Worker 755 (MIT)"], aiPromptNote: "Client-side adaptation of MIT Worker 755 © 2026 Worker 755 contributors. The upstream game needs a server and a language-model key. This page keeps the LICENSE and uses scripted tickets instead. See arcade/desk-queue/CREDITS.md.",
      coverImage: "/games/desk-queue.jpg", accentColor: "#9EB6FF", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/desk-queue/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:00:00Z"
    },
    {
      id: "gm-064",
      slug: "grove-hand",
      title: "GROVE HAND",
      titleZh: "果园手牌",
      tagline: "Plant a four-season hand of fruit. Harvest, fuse matching cards, and breed a nectar variety before the year ends.",
      taglineZh: "用一手水果牌过四个季节。收获、融合相同的牌，并在一年结束前育出蜜种。",
      translations: {
        en: { title: "GROVE HAND", tagline: "Plant a four-season hand of fruit. Harvest, fuse matching cards, and breed a nectar variety before the year ends." },
        "zh-CN": { title: "果园手牌", tagline: "用一手水果牌过四个季节。收获、融合相同的牌，并在一年结束前育出蜜种。" },
        ja: { title: "グローブハンド", tagline: "四季節の果物札。収穫し、同じ札を融合し、年が終わる前に蜜種を育てる。" },
        ko: { title: "그로브 핸드", tagline: "네 계절의 과일 패. 수확하고, 같은 패를 합치고, 해가 끝나기 전에 넥타 품종을 만드세요." },
        es: { title: "MANO DEL HUERTO", tagline: "Una mano de frutas para cuatro estaciones. Cosecha, fusiona iguales y cría un néctar antes de que acabe el año." },
        "pt-BR": { title: "MÃO DO POMAR", tagline: "Uma mão de frutas por quatro estações. Colha, una iguais e crie um néctar antes do fim do ano." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original fruit-card season. Mechanics only are in the same family as closed farm-card games. No copied art, names, or rules text.",
      coverImage: "/games/grove-hand.jpg", accentColor: "#3D6B4A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/grove-hand/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:01:00Z"
    },
    {
      id: "gm-065",
      slug: "brick-draft",
      title: "BRICK DRAFT",
      titleZh: "砖块草稿",
      tagline: "Clear brick waves with a paddle, keep a combo, and draft one upgrade before the next wave. Every third wave is a boss row.",
      taglineZh: "用挡板清掉砖块波次，保持连击，并在下一波之前选一项升级。每第三波是一排首领。",
      translations: {
        en: { title: "BRICK DRAFT", tagline: "Clear brick waves with a paddle, keep a combo, and draft one upgrade before the next wave. Every third wave is a boss row." },
        "zh-CN": { title: "砖块草稿", tagline: "用挡板清掉砖块波次，保持连击，并在下一波之前选一项升级。每第三波是一排首领。" },
        ja: { title: "ブリックドラフト", tagline: "パドルでレンガの波を割り、コンボを保ち、次の波の前に強化を1枚選ぶ。3波ごとにボス列。" },
        ko: { title: "브릭 드래프트", tagline: "패들로 벽돌 파도를 깨고 콤보를 유지한 뒤 다음 파도 전에 강화를 고르세요. 세 번째 파도마다 보스 줄." },
        es: { title: "DRAFT DE LADRILLOS", tagline: "Rompe oleadas con la paleta, guarda el combo y elige una mejora. Cada tercera oleada es una fila jefe." },
        "pt-BR": { title: "DRAFT DE TIJOLOS", tagline: "Quebre ondas com a raquete, mantenha o combo e escolha uma melhoria. Cada terceira onda é uma fileira chefe." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original breakout with a between-wave draft. Not a port of any closed brick-roguelite.",
      coverImage: "/games/brick-draft.jpg", accentColor: "#F0C14A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/brick-draft/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:02:00Z"
    },
    {
      id: "gm-066",
      slug: "span-break",
      title: "SPAN BREAK",
      titleZh: "断面拆除",
      tagline: "A small shed in cross-section. Swing a wrecking ball, tap with a hammer, plant a charge, or call a quake. Blocks fall when support is gone.",
      taglineZh: "一座小屋的剖面。挥动破碎球、用锤点按、埋设炸药，或叫一场地震。失去支撑的砖会落下。",
      translations: {
        en: { title: "SPAN BREAK", tagline: "A small shed in cross-section. Swing a wrecking ball, tap with a hammer, plant a charge, or call a quake. Blocks fall when support is gone." },
        "zh-CN": { title: "断面拆除", tagline: "一座小屋的剖面。挥动破碎球、用锤点按、埋设炸药，或叫一场地震。失去支撑的砖会落下。" },
        ja: { title: "スパンブレイク", tagline: "小屋の断面。鉄球、ハンマー、爆薬、地震。支えを失ったブロックが落ちる。" },
        ko: { title: "스팬 브레이크", tagline: "작은 창고의 단면도. 철구, 망치, 폭약, 지진. 지지가 없으면 블록이 떨어집니다." },
        es: { title: "CORTE Y CAÍDA", tagline: "Un cobertizo en corte. Bola de demolición, martillo, carga o terremoto. Los bloques caen si pierden apoyo." },
        "pt-BR": { title: "CORTE E QUEDA", tagline: "Um galpão em corte. Bola de demolição, martelo, carga ou tremor. Os blocos caem sem apoio." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original shed cross-section and tool set. The general idea of stress demolition is old and widespread. No levels, structures, or interface were copied from any title whose author forbids clones.",
      coverImage: "/games/span-break.jpg", accentColor: "#E7D7A1", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/span-break/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:03:00Z"
    },
    {
      id: "gm-067",
      slug: "cinder-swing",
      title: "CINDER SWING",
      titleZh: "灰烬荡绳",
      tagline: "Hold to catch a roof hook and swing across a lava street. Spend coins on a longer rope or a pale coat.",
      taglineZh: "按住以挂上屋顶钩子，荡过熔岩街道。用硬币换更长的绳子或一件浅色外套。",
      translations: {
        en: { title: "CINDER SWING", tagline: "Hold to catch a roof hook and swing across a lava street. Spend coins on a longer rope or a pale coat." },
        "zh-CN": { title: "灰烬荡绳", tagline: "按住以挂上屋顶钩子，荡过熔岩街道。用硬币换更长的绳子或一件浅色外套。" },
        ja: { title: "シンダースイング", tagline: "押さえて屋根のフックを掴み、溶岩の通りを渡る。コインでロープを伸ばすか、薄いコートを買う。" },
        ko: { title: "신더 스윙", tagline: "눌러 지붕 고리를 잡고 용암 거리를 건너세요. 코인으로 더 긴 밧줄이나 옅은 코트를 삽니다." },
        es: { title: "COLUMPIO DE CENIZA", tagline: "Mantén pulsado para enganchar un tejado y cruzar la calle de lava. Gasta monedas en más cuerda o un abrigo claro." },
        "pt-BR": { title: "BALANÇO DE CINZA", tagline: "Segure para pegar um gancho no telhado e cruzar a rua de lava. Gaste moedas numa corda maior ou num casaco claro." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original rope-swing street. Not a copy of any named rope-runner.",
      coverImage: "/games/cinder-swing.jpg", accentColor: "#FF5A1F", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/cinder-swing/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:04:00Z"
    },
    {
      id: "gm-068",
      slug: "lane-shift",
      title: "LANE SHIFT",
      titleZh: "换挡直道",
      tagline: "Four gears down a straight lane. Shift inside the green band, then buy tires or an engine and climb a four-car ladder.",
      taglineZh: "直道上的四个挡位。在绿色区间换挡，然后买轮胎或引擎，爬过四辆对手的阶梯。",
      translations: {
        en: { title: "LANE SHIFT", tagline: "Four gears down a straight lane. Shift inside the green band, then buy tires or an engine and climb a four-car ladder." },
        "zh-CN": { title: "换挡直道", tagline: "直道上的四个挡位。在绿色区间换挡，然后买轮胎或引擎，爬过四辆对手的阶梯。" },
        ja: { title: "レーンシフト", tagline: "直線の4速。緑の帯でシフトし、タイヤかエンジンを買って4台の梯子を上る。" },
        ko: { title: "레인 시프트", tagline: "직선 네 단 기어. 초록 구간에서 변속하고 타이어나 엔진을 산 뒤 네 대의 사다리를 오르세요." },
        es: { title: "CAMBIO DE CALLE", tagline: "Cuatro marchas en una recta. Cambia en la franja verde, compra neumáticos o motor y sube una escalera de cuatro coches." },
        "pt-BR": { title: "TROCA DE FAIXA", tagline: "Quatro marchas numa reta. Troque na faixa verde, compre pneus ou motor e suba uma escada de quatro carros." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original timed-shift drag ladder. Not a copy of any closed drag game.",
      coverImage: "/games/lane-shift.jpg", accentColor: "#3DBA6A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/lane-shift/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:05:00Z"
    },
    {
      id: "gm-069",
      slug: "tread-yard",
      title: "TREAD YARD",
      titleZh: "履带庭院",
      tagline: "A yard on a moving tread. Recruit a crew, widen the base, and upgrade the gun while walkers come in from the right.",
      taglineZh: "履带上的庭院。招募人手、加宽基地、升级枪械，挡住从右边走来的人。",
      translations: {
        en: { title: "TREAD YARD", tagline: "A yard on a moving tread. Recruit a crew, widen the base, and upgrade the gun while walkers come in from the right." },
        "zh-CN": { title: "履带庭院", tagline: "履带上的庭院。招募人手、加宽基地、升级枪械，挡住从右边走来的人。" },
        ja: { title: "トレッドヤード", tagline: "動く履帯の庭。乗組員を雇い、基地を広げ、銃を強化して右から来る歩行者を止める。" },
        ko: { title: "트레드 야드", tagline: "움직이는 궤도 위의 마당. 대원을 뽑고 기지를 넓히고 총을 올리며 오른쪽에서 오는 보행자를 막으세요." },
        es: { title: "PATIO DE ORUGA", tagline: "Un patio sobre una oruga. Recluta, ensancha la base y mejora el arma mientras llegan caminantes por la derecha." },
        "pt-BR": { title: "PÁTIO DE ESTEIRA", tagline: "Um pátio numa esteira. Recrute, alargue a base e melhore a arma enquanto caminhantes vêm pela direita." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original moving-base defense. Not a copy of any named platform-eater game.",
      coverImage: "/games/tread-yard.jpg", accentColor: "#9BE37A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/tread-yard/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:06:00Z"
    },
    {
      id: "gm-070",
      slug: "claw-line",
      title: "CLAW LINE",
      titleZh: "爪线",
      tagline: "Aim a claw over a belt of weapon chips, drop to grab, merge two of a kind, and let the line fire down the lane.",
      taglineZh: "把爪子对准传送带上的武器芯片，下落抓取，合并两件相同的，让阵列朝车道开火。",
      translations: {
        en: { title: "CLAW LINE", tagline: "Aim a claw over a belt of weapon chips, drop to grab, merge two of a kind, and let the line fire down the lane." },
        "zh-CN": { title: "爪线", tagline: "把爪子对准传送带上的武器芯片，下落抓取，合并两件相同的，让阵列朝车道开火。" },
        ja: { title: "クローライン", tagline: "武器チップのベルトに爪を合わせ、落として掴み、同じ二つを合成し、列に撃たせる。" },
        ko: { title: "클로 라인", tagline: "무기 칩 벨트 위에 집게를 맞추고 떨어뜨려 집은 뒤, 같은 둘을 합치고 줄이 차선을 쏘게 하세요." },
        es: { title: "LÍNEA DE GARRA", tagline: "Apunta la garra a una cinta de fichas, suéltala, fusiona dos iguales y deja que la línea dispare." },
        "pt-BR": { title: "LINHA DA GARRA", tagline: "Mire a garra numa esteira de fichas, solte, una duas iguais e deixe a linha atirar." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original claw-merge defense. Not a copy of any closed claw-defense game.",
      coverImage: "/games/claw-line.jpg", accentColor: "#E6B3FF", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/claw-line/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:07:00Z"
    },
    {
      id: "gm-071",
      slug: "poly-oval",
      title: "POLY OVAL",
      titleZh: "多边形环道",
      tagline: "A low-poly oval in three.js. Hold gas, steer, and drag the hill slider to rebuild the track. Phone buttons sit on the glass.",
      taglineZh: "three.js 里的低多边形环道。按住油门、转向，拖动山丘滑条重铺赛道。手机按钮贴在画面上。",
      translations: {
        en: { title: "POLY OVAL", tagline: "A low-poly oval in three.js. Hold gas, steer, and drag the hill slider to rebuild the track. Phone buttons sit on the glass." },
        "zh-CN": { title: "多边形环道", tagline: "three.js 里的低多边形环道。按住油门、转向，拖动山丘滑条重铺赛道。手机按钮贴在画面上。" },
        ja: { title: "ポリオーバル", tagline: "three.js のローポリ楕円。アクセルを押し、曲がり、丘スライダーでコースを組み直す。スマホボタン付き。" },
        ko: { title: "폴리 오벌", tagline: "three.js 로우폴리 타원. 가속을 누르고 조향한 뒤 언덕 슬라이더로 트랙을 다시 만드세요. 휴대폰 버튼이 있습니다." },
        es: { title: "ÓVALO POLI", tagline: "Un óvalo low-poly en three.js. Acelera, gira y mueve el control de colinas para rehacer la pista. Hay botones para el teléfono." },
        "pt-BR": { title: "OVAL POLI", tagline: "Uma oval low-poly em three.js. Acelere, vire e arraste o controle de morros para refazer a pista. Há botões no telefone." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["three.js"], aiPromptNote: "Original low-poly oval and hill slider. three.js is bundled under its own license in the game folder. Not a copy of any closed retro racer.",
      coverImage: "/games/poly-oval.jpg", accentColor: "#E24B3B", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/poly-oval/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:08:00Z"
    },
    {
      id: "gm-072",
      slug: "crag-tap",
      title: "CRAG TAP",
      titleZh: "岩壁轻点",
      tagline: "Tap the crag until it splits and falls. Hire villagers and a catapult, then prestige for a heavier rock.",
      taglineZh: "点按岩壁直到它裂开落下。雇村民和投石机，然后重置以换一块更重的岩石。",
      translations: {
        en: { title: "CRAG TAP", tagline: "Tap the crag until it splits and falls. Hire villagers and a catapult, then prestige for a heavier rock." },
        "zh-CN": { title: "岩壁轻点", tagline: "点按岩壁直到它裂开落下。雇村民和投石机，然后重置以换一块更重的岩石。" },
        ja: { title: "クラッグタップ", tagline: "岩をタップして割って落とす。村人と投石機を雇い、より重い岩のために転生する。" },
        ko: { title: "크래그 탭", tagline: "바위가 갈라져 떨어질 때까지 두드리세요. 마을 사람과 투석기를 고용한 뒤 더 무거운 바위로 환생합니다." },
        es: { title: "TOQUE AL RISCO", tagline: "Toca el risco hasta que se parta y caiga. Contrata aldeanos y una catapulta, luego haz prestigio por una roca mayor." },
        "pt-BR": { title: "TOQUE NO PENHASCO", tagline: "Toque o penhasco até ele rachar e cair. Contrate aldeões e uma catapulta, depois faça prestígio por uma rocha maior." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original rock-tap idle with splitting circles. Not a copy of any village-versus-rock game.",
      coverImage: "/games/crag-tap.jpg", accentColor: "#8D8478", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/crag-tap/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:09:00Z"
    },
    {
      id: "gm-073",
      slug: "ink-yard",
      title: "INK YARD",
      titleZh: "墨线小镇",
      tagline: "A line-art town you can run in the browser. Static build of Inkline Town. Apache-2.0. See NOTICE in the game folder.",
      taglineZh: "可以在浏览器里经营的线稿小镇。Inkline Town 的静态构建。Apache-2.0。许可说明见游戏目录里的 NOTICE。",
      translations: {
        en: { title: "INK YARD", tagline: "A line-art town you can run in the browser. Static build of Inkline Town. Apache-2.0. See NOTICE in the game folder." },
        "zh-CN": { title: "墨线小镇", tagline: "可以在浏览器里经营的线稿小镇。Inkline Town 的静态构建。Apache-2.0。许可说明见游戏目录里的 NOTICE。" },
        ja: { title: "インクヤード", tagline: "ブラウザで動く線画の町。Inkline Town の静的ビルド。Apache-2.0。NOTICE を同梱。" },
        ko: { title: "잉크 야드", tagline: "브라우저에서 도는 선화 마을. Inkline Town의 정적 빌드. Apache-2.0. 게임 폴더의 NOTICE를 보세요." },
        es: { title: "PATIO DE TINTA", tagline: "Un pueblo de línea que corre en el navegador. Build estático de Inkline Town. Apache-2.0. Mira NOTICE." },
        "pt-BR": { title: "PÁTIO DE TINTA", tagline: "Uma cidade em linha que roda no navegador. Build estático de Inkline Town. Apache-2.0. Veja NOTICE." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "html5_zip", category: "SIMULATOR", isAiCreated: false,
      aiTools: ["Inkline Town (Apache-2.0)"], aiPromptNote: "Static Vite build of Inkline Town © 2026 Sandro Maglione, Apache-2.0. LICENSE, NOTICE, and CHANGES.md are in the game folder. Relative asset paths, a credit bar, and a score ping were added. Town rules are the upstream build.",
      coverImage: "/games/ink-yard.jpg", accentColor: "#3D4943", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/ink-yard/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:10:00Z"
    },
    {
      id: "gm-074",
      slug: "prism-horn",
      title: "PRISM HORN",
      titleZh: "棱镜号角",
      tagline: "Bend a beam with a crystal horn until every sensor locks. MIT build of Spectral Horn by Filip Paulů.",
      taglineZh: "用晶体号角折弯光束，直到每个传感器锁定。Filip Paulů 的 Spectral Horn 的 MIT 构建。",
      translations: {
        en: { title: "PRISM HORN", tagline: "Bend a beam with a crystal horn until every sensor locks. MIT build of Spectral Horn by Filip Paulů." },
        "zh-CN": { title: "棱镜号角", tagline: "用晶体号角折弯光束，直到每个传感器锁定。Filip Paulů 的 Spectral Horn 的 MIT 构建。" },
        ja: { title: "プリズムホーン", tagline: "結晶の角で光を曲げ、センサーを全部ロックする。Filip Paulů の Spectral Horn（MIT）。" },
        ko: { title: "프리즘 혼", tagline: "수정 뿔로 빛을 꺾어 모든 센서를 잠그세요. Filip Paulů의 Spectral Horn MIT 빌드." },
        es: { title: "CUERNO PRISMA", tagline: "Dobla un haz con un cuerno de cristal hasta cerrar cada sensor. Build MIT de Spectral Horn, de Filip Paulů." },
        "pt-BR": { title: "CHIFRE PRISMA", tagline: "Dobre um feixe com um chifre de cristal até travar cada sensor. Build MIT de Spectral Horn, de Filip Paulů." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "PUZZLE", isAiCreated: false,
      aiTools: ["Spectral Horn (MIT)"], aiPromptNote: "Bundled static build of Spectral Horn © 2026 Filip Paulů, MIT. LICENSE and CREDITS.md are in the game folder. Esbuild bundle plus a score ping when a level is cleared. Levels and rules are upstream.",
      coverImage: "/games/prism-horn.jpg", accentColor: "#7C5CFF", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/prism-horn/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:11:00Z"
    },
    {
      id: "gm-075",
      slug: "doll-yard",
      title: "DOLL YARD",
      titleZh: "布偶院子",
      tagline: "Drag a cloth doll by a joint and toss it. Turn on a fan or drop a crate. No injuries, just pillows and sticks.",
      taglineZh: "抓住布偶的关节拖动并抛出。打开风扇或丢下一只木箱。没有受伤，只有软垫和棍子。",
      translations: {
        en: { title: "DOLL YARD", tagline: "Drag a cloth doll by a joint and toss it. Turn on a fan or drop a crate. No injuries, just pillows and sticks." },
        "zh-CN": { title: "布偶院子", tagline: "抓住布偶的关节拖动并抛出。打开风扇或丢下一只木箱。没有受伤，只有软垫和棍子。" },
        ja: { title: "ドールヤード", tagline: "布人形の関節をドラッグして投げる。扇風機か木箱。怪我はなく、枕と棒だけ。" },
        ko: { title: "돌 야드", tagline: "헝겊 인형의 관절을 끌어 던지세요. 선풍기나 상자를 켜세요. 부상은 없고 베개와 막대뿐입니다." },
        es: { title: "PATIO DE MUÑECO", tagline: "Arrastra un muñeco de tela por una articulación y lánzalo. Ventilador o caja. Sin heridas, solo almohadas y palos." },
        "pt-BR": { title: "PÁTIO DO BONECO", tagline: "Arraste um boneco de pano por uma junta e jogue. Ventilador ou caixa. Sem ferimentos, só almofadas e varetas." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original cartoon ragdoll. Non-gory. Not a copy of any sandbox on a portal.",
      coverImage: "/games/doll-yard.jpg", accentColor: "#FFB4A2", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/doll-yard/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:12:00Z"
    },
    {
      id: "gm-076",
      slug: "ladle-pot",
      title: "LADLE POT",
      titleZh: "勺锅",
      tagline: "Drag a ladle through a bubbling pot and scoop the order on the card: mushroom, tofu, shrimp, or leaf.",
      taglineZh: "把勺子拖进冒泡的锅里，按卡片上的订单舀起蘑菇、豆腐、虾或叶子。",
      translations: {
        en: { title: "LADLE POT", tagline: "Drag a ladle through a bubbling pot and scoop the order on the card: mushroom, tofu, shrimp, or leaf." },
        "zh-CN": { title: "勺锅", tagline: "把勺子拖进冒泡的锅里，按卡片上的订单舀起蘑菇、豆腐、虾或叶子。" },
        ja: { title: "レードルポット", tagline: "泡立つ鍋にお玉を引き、札の注文をすくう。きのこ、豆腐、海老、葉。" },
        ko: { title: "국자 냄비", tagline: "끓는 냄비에 국자를 끌어 주문서의 버섯, 두부, 새우, 잎을 건지세요." },
        es: { title: "CACEROLA Y CUCHARÓN", tagline: "Arrastra un cucharón por la olla y saca el pedido: seta, tofu, gamba u hoja." },
        "pt-BR": { title: "PANELA E CONCHA", tagline: "Arraste uma concha pela panela e pegue o pedido: cogumelo, tofu, camarão ou folha." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original hotpot scoop. Not a copy of any WeChat mini-game, and not a fishing game using Nintendo characters.",
      coverImage: "/games/ladle-pot.jpg", accentColor: "#C4512C", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/ladle-pot/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:13:00Z"
    },
    {
      id: "gm-077",
      slug: "scrub-hour",
      title: "SCRUB HOUR",
      titleZh: "擦洗时刻",
      tagline: "Scrub grime off a pane, rinse it, then polish a bright stripe. The score is how clean the glass gets.",
      taglineZh: "擦掉玻璃上的污渍，冲洗，再抛出一条亮纹。分数就是玻璃有多干净。",
      translations: {
        en: { title: "SCRUB HOUR", tagline: "Scrub grime off a pane, rinse it, then polish a bright stripe. The score is how clean the glass gets." },
        "zh-CN": { title: "擦洗时刻", tagline: "擦掉玻璃上的污渍，冲洗，再抛出一条亮纹。分数就是玻璃有多干净。" },
        ja: { title: "スクラブアワー", tagline: "ガラスの汚れをこすり、すすいで、明るい筋を磨く。得点はきれいさ。" },
        ko: { title: "스크럽 아워", tagline: "유리의 때를 문지르고 헹군 다음 밝은 줄을 광내세요. 점수는 깨끗함입니다." },
        es: { title: "HORA DE FREGAR", tagline: "Frota la mugre de un cristal, acláralo y saca una franja brillante. La puntuación es lo limpio que queda." },
        "pt-BR": { title: "HORA DE ESFREGAR", tagline: "Esfregue a sujeira de um vidro, enxágue e puxe uma faixa brilhante. A pontuação é o quanto ficou limpo." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original three-step cleaning pane. Not a copy of any cleaning mini-game.",
      coverImage: "/games/scrub-hour.jpg", accentColor: "#B7D4E4", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/scrub-hour/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:14:00Z"
    },
    {
      id: "gm-078",
      slug: "crate-sort",
      title: "CRATE SORT",
      titleZh: "分箱",
      tagline: "Drag clutter into the paper, glass, or metal bay until the crate is full.",
      taglineZh: "把杂物拖进纸、玻璃或金属隔间，直到箱子装满。",
      translations: {
        en: { title: "CRATE SORT", tagline: "Drag clutter into the paper, glass, or metal bay until the crate is full." },
        "zh-CN": { title: "分箱", tagline: "把杂物拖进纸、玻璃或金属隔间，直到箱子装满。" },
        ja: { title: "クレートソート", tagline: "雑物を紙、ガラス、金属の枠へドラッグして箱を満たす。" },
        ko: { title: "크레이트 소트", tagline: "잡동사니를 종이, 유리, 금속 칸으로 끌어 상자를 채우세요." },
        es: { title: "CAJA Y ORDEN", tagline: "Arrastra trastos a papel, vidrio o metal hasta llenar la caja." },
        "pt-BR": { title: "CAIXA E ORDEM", tagline: "Arraste a tralha para papel, vidro ou metal até encher a caixa." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "PUZZLE", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original sort-and-pack crate. Each piece belongs in the bay named on it. Not a copy of any junk-packing mini-game.",
      coverImage: "/games/crate-sort.jpg", accentColor: "#E7D3A8", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/crate-sort/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:15:00Z"
    },
    {
      id: "gm-079",
      slug: "bolt-maze",
      title: "BOLT MAZE",
      titleZh: "箭径迷宫",
      tagline: "Rotate gates in a five-by-five maze, then fire one arrow from the west. It turns into open gates until it hits the star. Not a tap-to-clear arrow board.",
      taglineZh: "在五乘五的迷宫里转动闸门，然后从西边射出一支箭。它会拐进打开的闸门，直到击中星星。这不是点按清除的箭板。",
      translations: {
        en: { title: "BOLT MAZE", tagline: "Rotate gates in a five-by-five maze, then fire one arrow from the west. It turns into open gates until it hits the star. Not a tap-to-clear arrow board." },
        "zh-CN": { title: "箭径迷宫", tagline: "在五乘五的迷宫里转动闸门，然后从西边射出一支箭。它会拐进打开的闸门，直到击中星星。这不是点按清除的箭板。" },
        ja: { title: "ボルトメイズ", tagline: "5×5の迷路で門を回し、西から矢を1本撃つ。開いた門へ曲がり、星に当たるまで進む。消すタイプの矢盤ではない。" },
        ko: { title: "볼트 메이즈", tagline: "5×5 미로에서 문을 돌린 뒤 서쪽에서 화살 하나를 쏘세요. 열린 문으로 꺾여 별에 닿습니다. 눌러 지우는 화살판이 아닙니다." },
        es: { title: "LABERINTO DEL VIROTE", tagline: "Gira puertas en un laberinto de cinco por cinco y dispara una flecha desde el oeste. Gira por las puertas abiertas hasta la estrella. No es un tablero de flechas que se tocan." },
        "pt-BR": { title: "LABIRINTO DO VIROTE", tagline: "Gire portas num labirinto cinco por cinco e dispare uma flecha do oeste. Ela entra nas portas abertas até a estrela. Não é um tabuleiro de flechas para apagar." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "PUZZLE", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original gate maze fired from the side. Distinct from Flight Order, which clears arrows already on a board. Not a copy of any arrow-elimination mini-game.",
      coverImage: "/games/bolt-maze.jpg", accentColor: "#1D3A5C", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/bolt-maze/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T09:16:00Z"
    },
    {
      id: "gm-080",
      slug: "crowd-of-ages",
      title: "CROWD OF AGES",
      titleZh: "万代人海",
      tagline: "Open a daily pack and meet one fictional life, as if drawn from everyone who ever lived. Collect eras, regions, and rarities. Nobody on a card is a real person.",
      taglineZh: "每天拆一包，遇见一个虚构的人生，好像从所有活过的人里抽到的。按时代、地区和稀有度收集。卡上没有真人。",
      translations: {
        en: { title: "CROWD OF AGES", tagline: "Open a daily pack and meet one fictional life, as if drawn from everyone who ever lived. Collect eras, regions, and rarities. Nobody on a card is a real person." },
        "zh-CN": { title: "万代人海", tagline: "每天拆一包，遇见一个虚构的人生，好像从所有活过的人里抽到的。按时代、地区和稀有度收集。卡上没有真人。" },
        ja: { title: "万代の人海", tagline: "毎日パックを開けて、これまで生きたすべての人から引いたような架空の一生に会う。時代、地域、レア度で集める。実在の人物はいない。" },
        ko: { title: "만대의 인파", tagline: "매일 팩을 열어, 살아 본 모든 사람 가운데 뽑힌 듯한 가상의 한 생을 만나세요. 시대, 지역, 희귀도로 모읍니다. 실존 인물은 없습니다." },
        es: { title: "MAREA DE EDADES", tagline: "Abre un sobre al día y conoce una vida ficticia, como si saliera de toda persona que vivió. Colecciona épocas, regiones y rarezas. Nadie en las cartas es real." },
        "pt-BR": { title: "MARÉ DAS ERAS", tagline: "Abra um pacote por dia e conheça uma vida fictícia, como se viesse de toda pessoa que já viveu. Colecione eras, regiões e raridades. Ninguém nas cartas é real." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D", "WebAudio"], aiPromptNote: "Original fictional-life card draw. Procedural people only. No real names, and no layout, text, or art taken from any hundred-billion card project.",
      coverImage: "/games/crowd-of-ages.jpg", accentColor: "#E6B325", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/crowd-of-ages-v2/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-05T12:00:00Z"
    },
    {
      id: "gm-081",
      slug: "kindling-hour",
      title: "KINDLING HOUR",
      titleZh: "劈柴时分",
      tagline: "Turn the yard, tap a log, and split it with a soft axe swing. The pieces tumble, then stack themselves into a growing woodpile.",
      taglineZh: "转一转院子，点开一根柴。斧头轻轻落下，木柴裂开，碎块滚出去，再自己码成渐渐长高的柴堆。",
      translations: {
        en: { title: "KINDLING HOUR", tagline: "Turn the yard, tap a log, and split it with a soft axe swing. The pieces tumble, then stack themselves into a growing woodpile." },
        "zh-CN": { title: "劈柴时分", tagline: "转一转院子，点开一根柴。斧头轻轻落下，木柴裂开，碎块滚出去，再自己码成渐渐长高的柴堆。" },
        ja: { title: "薪のひととき", tagline: "庭を回して丸太をタップ。斧が落ちて割れ、破片は転がったあと、自分で薪の山に積まれる。" },
        ko: { title: "장작의 시간", tagline: "마당을 돌려보고 통나무를 두드리세요. 도끼가 떨어져 쪼개지고, 조각은 굴러가 스스로 장작더미가 됩니다." },
        es: { title: "HORA DE LEÑA", tagline: "Gira el patio, toca un tronco y pártelo con un hachazo suave. Los trozos ruedan y se apilan solos." },
        "pt-BR": { title: "HORA DA LENHA", tagline: "Gire o quintal, toque numa tora e rache com um golpe macio. Os pedaços rolam e se empilham sozinhos." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Three.js", "cannon-es", "WebAudio"],
      aiPromptNote: "Original cozy firewood-splitting toy. Procedural canvas textures and WebAudio only. No code, art, or audio from screen.toys or shapiro500/screentoys.",
      coverImage: "/games/kindling-hour.jpg", accentColor: "#E7A15A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/kindling-hour/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-07T01:30:00Z"
    },
    {
      id: "gm-058",
      slug: "name-toss",
      title: "NAME TOSS",
      titleZh: "名字一抛",
      tagline: "Type two names, dress two paper people, and flip fortune cards. The percent is a party trick. It is not a real test.",
      taglineZh: "输入两个名字，给两个纸人换衣服，再翻签文。百分比只是游戏。这不是真的测试。",
      translations: {
        en: { title: "NAME TOSS", tagline: "Type two names, dress two paper people, and flip fortune cards. The percent is a party trick. It is not a real test." },
        "zh-CN": { title: "名字一抛", tagline: "输入两个名字，给两个纸人换衣服，再翻签文。百分比只是游戏。这不是真的测试。" },
        ja: { title: "ネームトス", tagline: "二つの名前を入れ、紙の人を着替えておみくじをめくる。パーセントは遊び。本物の診断ではない。" },
        ko: { title: "네임 토스", tagline: "이름 둘을 넣고 종이 인형을 꾸민 뒤 운세 카드를 뒤집으세요. 퍼센트는 놀이입니다. 진짜 검사가 아닙니다." },
        es: { title: "TIRO DE NOMBRES", tagline: "Escribe dos nombres, viste a dos figuras y voltea cartas. El porcentaje es un juego. No es una prueba real." },
        "pt-BR": { title: "JOGO DOS NOMES", tagline: "Digite dois nomes, vista duas figuras e vire cartas. A porcentagem é brincadeira. Não é um teste de verdade." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original for-fun name toss. Not a real compatibility test. Love Match Calculator was not copied.",
      coverImage: "/games/name-toss.jpg", accentColor: "#F472B6", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/name-toss/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:30:00Z"
    },
    {
      id: "gm-059",
      slug: "flight-order",
      title: "FLIGHT ORDER",
      titleZh: "离弦顺序",
      tagline: "Tap an arrow only when its path to the edge is clear. Clear the board. Hand-set lanes, then they loop.",
      taglineZh: "只有飞到边上的路是空的，才能点那支箭。清空棋盘。关卡是手摆的，然后循环。",
      translations: {
        en: { title: "FLIGHT ORDER", tagline: "Tap an arrow only when its path to the edge is clear. Clear the board. Hand-set lanes, then they loop." },
        "zh-CN": { title: "离弦顺序", tagline: "只有飞到边上的路是空的，才能点那支箭。清空棋盘。关卡是手摆的，然后循环。" },
        ja: { title: "フライトオーダー", tagline: "端まで道が空いている矢だけをタップ。盤面を空に。手置きの面がループする。" },
        ko: { title: "플라이트 오더", tagline: "가장자리까지 길이 비었을 때만 화살표를 누르세요. 판을 비웁니다." },
        es: { title: "ORDEN DE VUELO", tagline: "Toca una flecha solo si el camino al borde está libre. Vacía el tablero." },
        "pt-BR": { title: "ORDEM DE VOO", tagline: "Toque uma seta só quando o caminho até a borda estiver livre. Esvazie o tabuleiro." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "PUZZLE", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original arrow-exit puzzle with hand-authored boards. Tap Away Arrows was not copied.",
      coverImage: "/games/flight-order.jpg", accentColor: "#FDE68A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/flight-order/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:31:00Z"
    },
    {
      id: "gm-060",
      slug: "lacquer-lane",
      title: "LACQUER LANE",
      titleZh: "漆巷",
      tagline: "A customer shows a nail set. Paint five nails, add gems where they asked, and match the card for a tip.",
      taglineZh: "客人亮出甲片。给五片上色，按要求点宝石，对上才有小费。",
      translations: {
        en: { title: "LACQUER LANE", tagline: "A customer shows a nail set. Paint five nails, add gems where they asked, and match the card for a tip." },
        "zh-CN": { title: "漆巷", tagline: "客人亮出甲片。给五片上色，按要求点宝石，对上才有小费。" },
        ja: { title: "ラッカーレーン", tagline: "客のネイル見本に合わせて5本を塗り、宝石を足す。合うとチップ。" },
        ko: { title: "래커 레인", tagline: "손님이 네일 시안을 보여 줍니다. 다섯 손톱을 칠하고 보석을 맞춰 팁을 받으세요." },
        es: { title: "CALLE LACA", tagline: "El cliente enseña un diseño. Pinta cinco uñas, pon gemas y cobra propina si coincide." },
        "pt-BR": { title: "RUA DO LACA", tagline: "O cliente mostra um desenho. Pinte cinco unhas, coloque pedras e ganhe gorjeta se bater." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original nail-matching stall. Not based on any shop's assets or name.",
      coverImage: "/games/lacquer-lane.jpg", accentColor: "#FB7185", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/lacquer-lane/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:32:00Z"
    },
    {
      id: "gm-061",
      slug: "pearl-hour",
      title: "PEARL HOUR",
      titleZh: "珍珠时刻",
      tagline: "Open clams for pearls of five rarities, fill a booklet, and watch a pretend live room cheer. Nothing is for sale.",
      taglineZh: "开蚌得到五种稀有度的珍珠，填图鉴，看一个假装的直播间起哄。没有任何买卖。",
      translations: {
        en: { title: "PEARL HOUR", tagline: "Open clams for pearls of five rarities, fill a booklet, and watch a pretend live room cheer. Nothing is for sale." },
        "zh-CN": { title: "珍珠时刻", tagline: "开蚌得到五种稀有度的珍珠，填图鉴，看一个假装的直播间起哄。没有任何买卖。" },
        ja: { title: "パールアワー", tagline: "蛤を開けて5種の真珠。図鑑と、売っていない偽物の配信部屋。" },
        ko: { title: "펄 아워", tagline: "조개를 열어 다섯 희귀도의 진주를 모으세요. 가짜 라이브 룸은 환호만 합니다. 판매 없음." },
        es: { title: "HORA PERLA", tagline: "Abre almejas, junta perlas de cinco rarezas y un falso directo aplaude. Nada se vende." },
        "pt-BR": { title: "HORA DA PÉROLA", tagline: "Abra mariscos, junte pérolas de cinco raridades e uma live falsa comemora. Nada está à venda." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original clam opener with a fake audience. No real-money purchases. Not copied from any livestream shop.",
      coverImage: "/games/pearl-hour.jpg", accentColor: "#F9A8D4", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/pearl-hour/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:33:00Z"
    },
    {
      id: "gm-062",
      slug: "river-stall",
      title: "RIVER STALL",
      titleZh: "河摊",
      tagline: "A made-up river town with a Song-style stall. Buy leaf cakes and fans at dawn, set prices, and serve people whose purses only go so far.",
      taglineZh: "虚构河边镇上的宋代风小摊。黎明进货叶饼和扇子，定价，接待钱包有限的客人。",
      translations: {
        en: { title: "RIVER STALL", tagline: "A made-up river town with a Song-style stall. Buy leaf cakes and fans at dawn, set prices, and serve people whose purses only go so far." },
        "zh-CN": { title: "河摊", tagline: "虚构河边镇上的宋代风小摊。黎明进货叶饼和扇子，定价，接待钱包有限的客人。" },
        ja: { title: "リバーストール", tagline: "宋風の架空の河岸で屋台。朝に仕入れ、値をつけ、財布の限界まで客に売る。" },
        ko: { title: "리버 스톨", tagline: "송나라풍 가상의 강변 좌판. 새벽에 사서 가격을 정하고 지갑이 닿는 손님을 받습니다." },
        es: { title: "PUESTO DEL RÍO", tagline: "Un pueblo inventado de estilo Song. Compra al alba, pon precios y atiende bolsillos cortos." },
        "pt-BR": { title: "BARRACA DO RIO", tagline: "Uma cidade inventada em estilo Song. Compre de manhã, marque preços e atenda bolsos curtos." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original river-market stall in a fictional Song-style town. Not copied from any social-video shop game.",
      coverImage: "/games/river-stall.jpg", accentColor: "#F59E0B", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/river-stall/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:34:00Z"
    },
    {
      id: "gm-053",
      slug: "order-bowl",
      title: "ORDER BOWL",
      titleZh: "目测拼碗",
      tagline: "Customers name a weight or a price. Add ingredients by eye — the numbers stay hidden — and serve for a tip.",
      taglineZh: "客人报一个重量或价钱。凭眼力加料，数字藏着，端上去赚小费。",
      translations: {
        en: { title: "ORDER BOWL", tagline: "Customers name a weight or a price. Add ingredients by eye — the numbers stay hidden — and serve for a tip." },
        "zh-CN": { title: "目测拼碗", tagline: "客人报一个重量或价钱。凭眼力加料，数字藏着，端上去赚小费。" },
        ja: { title: "オーダーボウル", tagline: "客が重さか値段を言う。数字は隠したまま目分量で入れてチップをもらう。" },
        ko: { title: "오더 보울", tagline: "손님이 무게나 가격을 말합니다. 숫자는 숨기고 눈대중으로 담아 팁을 받으세요." },
        es: { title: "BOL POR ENCARGO", tagline: "El cliente pide un peso o un precio. Añade a ojo, sin números, y cobra propina." },
        "pt-BR": { title: "TIGELA DO PEDIDO", tagline: "O cliente pede um peso ou um preço. Coloque no olho, sem números, e ganhe gorjeta." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original eyeball-order game. Malamaxxing was not copied.",
      coverImage: "/games/order-bowl.jpg", accentColor: "#C4A574", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/order-bowl/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:10:00Z"
    },
    {
      id: "gm-054",
      slug: "cover-throw",
      title: "COVER THROW",
      titleZh: "掩体飞刃",
      tagline: "Swipe to throw a star. It slices glowing marks and stops on cover. Clear the marks to open the next lane.",
      taglineZh: "滑动掷出飞星。它会切开光点，撞上掩体就停。清完光点进入下一条巷。",
      translations: {
        en: { title: "COVER THROW", tagline: "Swipe to throw a star. It slices glowing marks and stops on cover. Clear the marks to open the next lane." },
        "zh-CN": { title: "掩体飞刃", tagline: "滑动掷出飞星。它会切开光点，撞上掩体就停。清完光点进入下一条巷。" },
        ja: { title: "カバースロー", tagline: "スワイプで星を投げる。光点を切り、遮蔽で止まる。全部切ると次の路。" },
        ko: { title: "커버 스로우", tagline: "스와이프해 별을 던지세요. 표식을 베고 엄폐물에서 멈춥니다." },
        es: { title: "TIRO A CUBIERTO", tagline: "Desliza para lanzar una estrella. Corta marcas y se detiene en la cobertura." },
        "pt-BR": { title: "ARREMESSO COBERTO", tagline: "Deslize para lançar uma estrela. Ela corta marcas e para na cobertura." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original throw-and-slice lanes. Poki Ninja Slash was not copied.",
      coverImage: "/games/cover-throw.jpg", accentColor: "#FDE68A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/cover-throw/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:11:00Z"
    },
    {
      id: "gm-055",
      slug: "pebble-pop",
      title: "PEBBLE POP",
      titleZh: "卵石汽水",
      tagline: "Grow a roadside crate of original citrus soda into a bottling works. Serve the queue, hire a clerk, and raise the price. No real soda brands.",
      taglineZh: "把路边的原创柑橘汽水箱做成装瓶厂。接待排队、雇店员、提价。没有真实汽水品牌。",
      translations: {
        en: { title: "PEBBLE POP", tagline: "Grow a roadside crate of original citrus soda into a bottling works. Serve the queue, hire a clerk, and raise the price. No real soda brands." },
        "zh-CN": { title: "卵石汽水", tagline: "把路边的原创柑橘汽水箱做成装瓶厂。接待排队、雇店员、提价。没有真实汽水品牌。" },
        ja: { title: "ペブルポップ", tagline: "道端のオリジナル柑橘ソーダを瓶詰め工場まで育てる。列に出し、店員を雇い、値段を上げる。" },
        ko: { title: "페블 팝", tagline: "길가의 오리지널 감귤 소다를 공장까지 키우세요. 줄을 받고 점원을 고용하고 가격을 올립니다." },
        es: { title: "PEBBLE POP", tagline: "Haz crecer un cajón de soda cítrica original hasta una embotelladora. Sin marcas reales." },
        "pt-BR": { title: "PEBBLE POP", tagline: "Faça uma caixa de soda cítrica original virar uma engarrafadora. Sem marcas reais." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original soda-stand tycoon. No Coca-Cola or other real drink brands. Cola Simulator was not copied.",
      coverImage: "/games/pebble-pop.jpg", accentColor: "#14B8A6", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/pebble-pop/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:12:00Z"
    },
    {
      id: "gm-056",
      slug: "axe-stack",
      title: "AXE STACK",
      titleZh: "三斧合一",
      tagline: "Chop the tree. Random axes drop. Tap three of a kind to merge a stronger axe, then the forest gets thicker.",
      taglineZh: "砍树。随机掉斧。点三把相同的合成更强的斧，然后林子更厚。",
      translations: {
        en: { title: "AXE STACK", tagline: "Chop the tree. Random axes drop. Tap three of a kind to merge a stronger axe, then the forest gets thicker." },
        "zh-CN": { title: "三斧合一", tagline: "砍树。随机掉斧。点三把相同的合成更强的斧，然后林子更厚。" },
        ja: { title: "アックススタック", tagline: "木を切る。斧が落ちる。同じ3本で強い斧に合成。森は厚くなる。" },
        ko: { title: "도끼 스택", tagline: "나무를 베고 도끼를 얻습니다. 같은 도끼 셋을 합치면 더 세지고 숲은 더 두꺼워집니다." },
        es: { title: "PILA DE HACHAS", tagline: "Tala el árbol. Caen hachas. Junta tres iguales para una más fuerte. El bosque se espesa." },
        "pt-BR": { title: "PILHA DE MACHADOS", tagline: "Derrube a árvore. Caem machados. Junte três iguais num mais forte. A floresta engrossa." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["HTML"], aiPromptNote: "Original chop-and-merge clicker. Timber Clicker RNG was not copied.",
      coverImage: "/games/axe-stack.jpg", accentColor: "#86EFAC", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/axe-stack/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:13:00Z"
    },
    {
      id: "gm-057",
      slug: "nibs-crossing",
      title: "NIB'S CROSSING",
      titleZh: "尼布渡口",
      tagline: "Fish a timing bar, feed Nib the round seabird, eat or sell the catch, and repair a skiff until the two of you can leave.",
      taglineZh: "看准时机钓鱼，喂圆滚滚的海鸟尼布，自己吃或卖掉，把小船修到能离开。",
      translations: {
        en: { title: "NIB'S CROSSING", tagline: "Fish a timing bar, feed Nib the round seabird, eat or sell the catch, and repair a skiff until the two of you can leave." },
        "zh-CN": { title: "尼布渡口", tagline: "看准时机钓鱼，喂圆滚滚的海鸟尼布，自己吃或卖掉，把小船修到能离开。" },
        ja: { title: "ニブの渡し", tagline: "タイミングで釣り、丸い海鳥ニブに餌をやり、食べるか売ってボートを直して島を出る。" },
        ko: { title: "닙의 건널목", tagline: "타이밍으로 낚시하고 둥근 바닷새 닙을 먹이고, 먹거나 팔아 배를 고쳐 떠납니다." },
        es: { title: "EL CRUCE DE NIB", tagline: "Pesca, alimenta a Nib el ave marina redonda, come o vende, y repara el bote para irte." },
        "pt-BR": { title: "A TRAVESSIA DE NIB", tagline: "Pesque, alimente Nib a ave marinha redonda, coma ou venda, e conserte o barco para partir." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "SIMULATOR", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original island-fishing loop. Companion is an original seabird, not a werewolf. Fish to Survive was not copied.",
      coverImage: "/games/nibs-crossing.jpg", accentColor: "#38BDF8", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/nibs-crossing/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T08:14:00Z"
    },
    {
      id: "gm-048",
      slug: "folio-rip",
      title: "FOLIO RIP",
      titleZh: "档案拆封",
      tagline: "Rip paper packs of archive cards. Public-domain historical names sit beside made-up neighbors, each with stats, a rarity, and a playful shelf rank. Better packs cost slips.",
      taglineZh: "拆开纸质档案卡包。公有领域历史人物和虚构邻居都有数值、稀有度和一个好玩的架位号。更好的卡包要用纸条换。",
      translations: {
        en: { title: "FOLIO RIP", tagline: "Rip paper packs of archive cards. Public-domain historical names sit beside made-up neighbors, each with stats, a rarity, and a playful shelf rank. Better packs cost slips." },
        "zh-CN": { title: "档案拆封", tagline: "拆开纸质档案卡包。公有领域历史人物和虚构邻居都有数值、稀有度和一个好玩的架位号。更好的卡包要用纸条换。" },
        ja: { title: "フォリオ・リップ", tagline: "紙のパックを裂いてカードを出す。公有の歴史上の人と作られた近所の人。数値、レア度、遊びの棚番号。パックは伝票で強化。" },
        ko: { title: "폴리오 립", tagline: "종이 팩을 찢어 카드를 확인하세요. 퍼블릭 도메인 인물과 만들어진 이웃. 능력치, 희귀도, 장난스러운 서가 번호." },
        es: { title: "FOLIO ABIERTO", tagline: "Rasga sobres de archivo. Figuras de dominio público junto a vecinos inventados, con stats, rareza y un número de estante de juego." },
        "pt-BR": { title: "FOLIO ABERTO", tagline: "Rasgue pacotes de arquivo. Nomes em domínio público ao lado de vizinhos inventados, com atributos, raridade e um número de prateleira." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original pack opener. No real living people and nothing from 100bcards. Ranks are fictional shelf numbers.",
      coverImage: "/games/folio-rip.jpg", accentColor: "#F5C16C", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/folio-rip/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T07:40:00Z"
    },
    {
      id: "gm-049",
      slug: "kilo-spoon",
      title: "KILO SPOON",
      titleZh: "一勺一公斤",
      tagline: "Clear a dune grain by grain. Start with a spoon, get paid by the kilogram, and buy a scoop, a shovel, then a bucket.",
      taglineZh: "一粒一粒清走沙丘。从勺子开始，按公斤计酬，再买勺子、铁锹和桶。",
      translations: {
        en: { title: "KILO SPOON", tagline: "Clear a dune grain by grain. Start with a spoon, get paid by the kilogram, and buy a scoop, a shovel, then a bucket." },
        "zh-CN": { title: "一勺一公斤", tagline: "一粒一粒清走沙丘。从勺子开始，按公斤计酬，再买勺子、铁锹和桶。" },
        ja: { title: "キロスプーン", tagline: "砂丘を一粒ずつどける。スプーンから始まり、キログラムで稼いでスコップとバケツを買う。" },
        ko: { title: "킬로 스푼", tagline: "모래언덕을 알갱이마다 치우세요. 숟가락으로 시작해 킬로그램당 보수를 받고 삽과 양동이를 삽니다." },
        es: { title: "CUCHARA POR KILO", tagline: "Limpia una duna grano a grano. Empieza con una cuchara, cobra por kilo y compra pala y cubo." },
        "pt-BR": { title: "COLHER POR QUILO", tagline: "Limpe uma duna grão a grão. Comece com uma colher, receba por quilo e compre pá e balde." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "CASUAL", isAiCreated: true,
      aiTools: ["Canvas 2D", "Particles"], aiPromptNote: "Original sand-cleanup toy. No assets from Every Last Grain.",
      coverImage: "/games/kilo-spoon.jpg", accentColor: "#C4A574", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/kilo-spoon/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T07:41:00Z"
    },
    {
      id: "gm-050",
      slug: "deep-garden",
      title: "DEEP GARDEN",
      titleZh: "深园",
      tagline: "Swim a coded kelp sea: rays, a wreck, and a purple grotto. Adapted from Abyssal Garden. Needs WebGPU. Hold to swim on a phone.",
      taglineZh: "游进程序化的海藻海：鳐鱼、沉船和紫色洞窟。改编自 Abyssal Garden。需要 WebGPU。手机按住游动。",
      translations: {
        en: { title: "DEEP GARDEN", tagline: "Swim a coded kelp sea: rays, a wreck, and a purple grotto. Adapted from Abyssal Garden. Needs WebGPU. Hold to swim on a phone." },
        "zh-CN": { title: "深园", tagline: "游进程序化的海藻海：鳐鱼、沉船和紫色洞窟。改编自 Abyssal Garden。需要 WebGPU。手机按住游动。" },
        ja: { title: "ディープガーデン", tagline: "コードでできた昆布の海を泳ぐ。Abyssal Garden を改変。WebGPU が必要。スマホは押さえて泳ぐ。" },
        ko: { title: "딥 가든", tagline: "코드로 만든 켈프 바다를 헤엄칩니다. Abyssal Garden 개작. WebGPU 필요. 휴대폰은 누르고 헤엄." },
        es: { title: "JARDÍN HONDO", tagline: "Nada un mar de kelp hecho de código. Adaptado de Abyssal Garden. Requiere WebGPU." },
        "pt-BR": { title: "JARDIM FUNDO", tagline: "Nade um mar de kelp feito de código. Adaptado de Abyssal Garden. Precisa de WebGPU." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "html5_zip", category: "SIMULATOR", isAiCreated: false,
      aiTools: ["WebGPU", "Abyssal Garden (MIT)"], aiPromptNote: "Adapted from MIT Abyssal Garden © 2026 Maksymilian Dendura. LICENSE kept in the game folder.",
      coverImage: "/games/deep-garden.jpg", accentColor: "#5EEAD4", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/deep-garden/index.html", securityScore: 100, securityVerdict: "SAFE",
      submissionMeta: {
        howToPlay: "Desktop Chrome/Edge with WebGPU recommended; hold mouse or touch to swim through the kelp forest.",
        supportedDevices: "desktop",
        reviewChecklist: {
          canStart: true,
          canFinish: true,
          mobilePlayable: false,
          originalityScore: 55,
          verdict: "approved",
          featuredInPool: false,
          notes: "Requires hardware WebGPU adapter; kept out of general newcomer discovery pool."
        }
      },
      publishedAt: "2026-12-03T07:42:00Z"
    },
    {
      id: "gm-051",
      slug: "drift-claim",
      title: "DRIFT CLAIM",
      titleZh: "漂流申矿",
      tagline: "A small original system. Burn fuel between five planets, land, mine a hold of ore, and sell it at the Vellum station.",
      taglineZh: "一个小小的原创星系。在五颗行星之间耗燃料飞行、降落、采矿，再到羊皮纸站卖掉。",
      translations: {
        en: { title: "DRIFT CLAIM", tagline: "A small original system. Burn fuel between five planets, land, mine a hold of ore, and sell it at the Vellum station." },
        "zh-CN": { title: "漂流申矿", tagline: "一个小小的原创星系。在五颗行星之间耗燃料飞行、降落、采矿，再到羊皮纸站卖掉。" },
        ja: { title: "ドリフトクレーム", tagline: "小さなオリジナル星系。5つの惑星を燃料で飛び、着陸して鉱石を掘り、ステーションで売る。" },
        ko: { title: "드리프트 클레임", tagline: "작은 오리지널 행성계. 다섯 행성 사이를 날아 착륙하고 광석을 캐서 역에서 팝니다." },
        es: { title: "RECLAMO A LA DERIVA", tagline: "Un sistema pequeño y original. Vuela, aterriza, mina y vende en la estación Vellum." },
        "pt-BR": { title: "REIVINDICAÇÃO À DERIVA", tagline: "Um sistema pequeno e original. Voe, pouse, minere e venda na estação Vellum." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original small space trader. Voidstruck was not opened or copied; its license is PolyForm Strict.",
      coverImage: "/games/drift-claim.jpg", accentColor: "#FDE68A", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/drift-claim/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T07:43:00Z"
    },
    {
      id: "gm-052",
      slug: "lane-crease",
      title: "LANE CREASE",
      titleZh: "巷子板球",
      tagline: "Street cricket from a tilted lane. Bowl through gaps between carts. Five overs, three wickets.",
      taglineZh: "斜视的街巷板球。把球从推车缝里投过去。五局轮，三柱门。",
      translations: {
        en: { title: "LANE CREASE", tagline: "Street cricket from a tilted lane. Bowl through gaps between carts. Five overs, three wickets." },
        "zh-CN": { title: "巷子板球", tagline: "斜视的街巷板球。把球从推车缝里投过去。五局轮，三柱门。" },
        ja: { title: "レーンクリース", tagline: "斜めの路地クリケット。荷車の隙間を抜く。5オーバー、3ウィケット。" },
        ko: { title: "레인 크리스", tagline: "기울어진 골목 크리켓. 수레 사이를 통과하게 투구. 5오버, 3위켓." },
        es: { title: "CALLE Y CREASE", tagline: "Críquet de calle. Lanza por los huecos entre carros. Cinco overs, tres wickets." },
        "pt-BR": { title: "BECO E CREASE", tagline: "Críquete de rua. Lance pelos vãos entre carroças. Cinco overs, três wickets." }
      },
      creatorId: "usr-002", creatorName: "NightOfSen", creatorCountryCode: "CN",
      playType: "single_html", category: "ARCADE", isAiCreated: true,
      aiTools: ["Canvas 2D"], aiPromptNote: "Original alley-cricket bowl. No assets from Gully Cricket.",
      coverImage: "/games/lane-crease.jpg", accentColor: "#65A30D", status: "published",
      totalValidPlays: 0, plays24h: 0, rating: 5, countryPlays: {},
      sandboxUrl: "/arcade/lane-crease/index.html", securityScore: 100, securityVerdict: "SAFE",
      publishedAt: "2026-12-03T07:44:00Z"
    },
    {
      id: "gm-044",
      slug: "fiber-bench",
      title: "FIBER BENCH",
      titleZh: "纤维工作台",
      tagline: "A cloth toy: pull, pinch, rub and tear silk, knit, denim, sheer mesh or linen. Hang it as a banner, a curtain, a pinned swatch, or a tablecloth and watch the wrinkles spring back.",
      taglineZh: "布料玩具：拉、捏、搓、撕。丝绸、针织、丹宁、薄网纱或亚麻，可做成旗帜、窗帘、布样或桌布，看褶皱回弹。",
      translations: {
        en: { title: "FIBER BENCH", tagline: "A cloth toy: pull, pinch, rub and tear silk, knit, denim, sheer mesh or linen. Hang it as a banner, a curtain, a pinned swatch, or a tablecloth and watch the wrinkles spring back." },
        "zh-CN": { title: "纤维工作台", tagline: "布料玩具：拉、捏、搓、撕。丝绸、针织、丹宁、薄网纱或亚麻，可做成旗帜、窗帘、布样或桌布，看褶皱回弹。" },
        ja: { title: "ファイバーベンチ", tagline: "布を引っ張り、つまみ、こすり、破る。シルク、ニット、デニム、メッシュ、リネン。旗、カーテン、サンプル、テーブルクロス。" },
        ko: { title: "파이버 벤치", tagline: "천을 당기고, 꼬집고, 문지르고, 찢어 보세요. 실크, 니트, 데님, 메시, 리넨. 깃발, 커튼, 견본, 식탁보." },
        es: { title: "BANCO DE FIBRA", tagline: "Tira, pellizca, frota y rasga seda, punto, denim, malla o lino. Como estandarte, cortina, muestra o mantel." },
        "pt-BR": { title: "BANCADA DE FIBRA", tagline: "Puxe, belisque, esfregue e rasgue seda, malha, jeans, tule ou linho. Como bandeira, cortina, amostra ou toalha." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Mass-spring cloth"],
      aiPromptNote: "Original cloth toy. No code or art from Filament. Swatches, banner, curtain and tablecloth only.",
      coverImage: "/games/fiber-bench.jpg",
      accentColor: "#C4A574",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/fiber-bench/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T05:40:00Z"
    },
    {
      id: "gm-045",
      slug: "roost-stroke",
      title: "ROOST STROKE",
      titleZh: "顺羽小栖",
      tagline: "Top-down rooster. Stroke the quills so they press flat and trail your finger, resize him, and switch six original breeds. Fast pets puff him up. Work the comb and he crows.",
      taglineZh: "俯视公鸡。顺着羽轴抚摸，羽毛会压平并拖出尾迹。可调大小、六种原创花色。快摸会炸毛，顺着鸡冠摸会打鸣。",
      translations: {
        en: { title: "ROOST STROKE", tagline: "Top-down rooster. Stroke the quills so they press flat and trail your finger, resize him, and switch six original breeds. Fast pets puff him up. Work the comb and he crows." },
        "zh-CN": { title: "顺羽小栖", tagline: "俯视公鸡。顺着羽轴抚摸，羽毛会压平并拖出尾迹。可调大小、六种原创花色。快摸会炸毛，顺着鸡冠摸会打鸣。" },
        ja: { title: "ルースター・ストローク", tagline: "上から見る雄鶏。羽を撫でると寝て尾を引く。大きさ調整と6種の羽色。速く撫でると膨らみ、トサカを整えると鳴く。" },
        ko: { title: "루스트 스트로크", tagline: "위에서 보는 수탉. 깃을 쓸면 눌리고 따라옵니다. 크기 조절, 여섯 가지 깃색. 빠르게 쓰면 부풀고, 벼슬을 다듬으면 웁니다." },
        es: { title: "CARICIA DE GALLINERO", tagline: "Gallo visto desde arriba. Acaricia las plumas, cambia el tamaño y seis plumajes. Si vas rápido se infla. Trabaja la cresta y canta." },
        "pt-BR": { title: "CARÍCIA DO POLEIRO", tagline: "Galo visto de cima. Alise as penas, mude o tamanho e seis plumagens. Carinho rápido deixa-o ouriçado. Mexa na crista e ele canta." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Feather trails", "WebAudio"],
      aiPromptNote: "Original top-down rooster. Not a reskin of Purr Press. No assets from pet-the-rooster.",
      coverImage: "/games/roost-stroke.jpg",
      accentColor: "#E08A3C",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/roost-stroke/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T05:41:00Z"
    },
    {
      id: "gm-046",
      slug: "gravy-alley",
      title: "GRAVY ALLEY",
      titleZh: "肉汁巷斗",
      tagline: "Feed Biscuit burgers and dumplings until the belly changes his reach and his footwork, then brawl cartoon alley cats. Heavier hits harder. Skinny stays quick.",
      taglineZh: "给饼干猫喂汉堡和饺子，肚子会改变拳距和步速，再去巷子里打卡通流浪猫。越重越有劲，越瘦越快。",
      translations: {
        en: { title: "GRAVY ALLEY", tagline: "Feed Biscuit burgers and dumplings until the belly changes his reach and his footwork, then brawl cartoon alley cats. Heavier hits harder. Skinny stays quick." },
        "zh-CN": { title: "肉汁巷斗", tagline: "给饼干猫喂汉堡和饺子，肚子会改变拳距和步速，再去巷子里打卡通流浪猫。越重越有劲，越瘦越快。" },
        ja: { title: "グレイビー横丁", tagline: "ビスケットにバーガーと餃子を食べさせ、体重で威力と速さが変わる。路地の猫と漫画パンチ。重いほど強く、細いほど速い。" },
        ko: { title: "그레이비 골목", tagline: "비스킷에게 버거와 만두를 먹여 배와 발놀림을 바꾼 뒤 골목 고양이와 싸웁니다. 무거울수록 세고, 날씬할수록 빠릅니다." },
        es: { title: "CALLEJÓN DE SALSA", tagline: "Alimenta a Biscuit con hamburguesas y dumplings. El peso cambia el golpe y el paso. Luego pelea con gatos de callejón. Más pesado pega más; más flaco corre más." },
        "pt-BR": { title: "BECO DO MOLHO", tagline: "Alimente Biscuit com hambúrgueres e dumplings. O peso muda o soco e o passo. Depois brigue com gatos de beco. Mais pesado bate mais; mais leve corre mais." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "ACTION",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Pseudo-3D alley"],
      aiPromptNote: "Original feed-then-brawl alley. No code or assets from straycat-alley-rumble, which has no license.",
      coverImage: "/games/gravy-alley.jpg",
      accentColor: "#E07A3D",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/gravy-alley/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T05:42:00Z"
    },
    {
      id: "gm-047",
      slug: "rink-loaf",
      title: "RINK LOAF",
      titleZh: "冰壶圆面包",
      tagline: "Launch a round cat on wheels up the sheet toward the house. Sweep the ice to keep him sliding. Pet the same spot too many times and the throw wobbles. Four ends against the rink.",
      taglineZh: "把四轮圆猫推向大本营。在前方扫冰让他滑得更远。同一处摸太多次，出手会发飘。对阵冰场，共四局。",
      translations: {
        en: { title: "RINK LOAF", tagline: "Launch a round cat on wheels up the sheet toward the house. Sweep the ice to keep him sliding. Pet the same spot too many times and the throw wobbles. Four ends against the rink." },
        "zh-CN": { title: "冰壶圆面包", tagline: "把四轮圆猫推向大本营。在前方扫冰让他滑得更远。同一处摸太多次，出手会发飘。对阵冰场，共四局。" },
        ja: { title: "リンクローフ", tagline: "車輪つきの丸い猫をハウスへ滑らせる。前を掃くとよく滑る。同じ場所を撫ですぎると投球がぶれる。4エンド対戦。" },
        ko: { title: "링크 로프", tagline: "바퀴 달린 둥근 고양이를 하우스로 보냅니다. 앞을 쓸면 더 미끄러집니다. 같은 곳을 너무 쓰다듬으면 투구가 흔들립니다. 4엔드." },
        es: { title: "HOGAZA DE HIELO", tagline: "Lanza un gato redondo con ruedas hacia la casa. Barre el hielo. Acariciar el mismo sitio demasiadas veces tuerce el tiro. Cuatro ends." },
        "pt-BR": { title: "PÃO DE GELO", tagline: "Lance um gato redondo de rodinhas até a casa. Varra o gelo. Acariciar o mesmo ponto demais deixa o arremesso torto. Quatro ends." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "ARCADE",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Ice slide"],
      aiPromptNote: "Original curling sheet with a wheeled cat. No code or art from car-cat-curling.",
      coverImage: "/games/rink-loaf.jpg",
      accentColor: "#7DD3FC",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/rink-loaf/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T05:43:00Z"
    },
    {
      id: "gm-040",
      slug: "purr-press-atelier",
      title: "PURR PRESS ATELIER",
      titleZh: "呼噜按压工坊",
      tagline: "Press a squishy cat until it melts under your finger. Eyes close, the body deforms, a real purr rumbles, and hearts drift up. Six coats, four body shapes, and a tail you can pull.",
      taglineZh: "用手指把软软的猫按到变形：眯眼、身体回弹、真实呼噜声和爱心。六种毛色、四种体型，尾巴也可以拽。",
      translations: {
        en: { title: "PURR PRESS ATELIER", tagline: "Press a squishy cat until it melts under your finger. Eyes close, the body deforms, a real purr rumbles, and hearts drift up. Six coats, four body shapes, and a tail you can pull." },
        "zh-CN": { title: "呼噜按压工坊", tagline: "用手指把软软的猫按到变形：眯眼、身体回弹、真实呼噜声和爱心。六种毛色、四种体型，尾巴也可以拽。" },
        ja: { title: "ゴロゴロ・プレス工房", tagline: "指で猫をぐにゅっと押す。目を細め、体が変形し、ゴロゴロ声とハートが出る。毛色6種、体型4種、しっぽも引っ張れる。" },
        ko: { title: "골골 프레스 아틀리에", tagline: "손가락으로 말랑한 고양이를 누르면 눈이 감기고, 몸이 눌리며, 그르릉 소리와 하트가 납니다. 털색 6종, 체형 4종, 꼬리도 당길 수 있어요." },
        es: { title: "TALLER DE RONRONEO", tagline: "Aprieta un gato blandito: cierra los ojos, se deforma, ronronea de verdad y suelta corazones. Seis pelajes, cuatro formas y una cola que puedes tirar." },
        "pt-BR": { title: "ATELIÊ DO RONRONAR", tagline: "Aperte um gato molinho: ele fecha os olhos, amassa, ronrona de verdade e solta corações. Seis cores, quatro formatos e um rabo puxável." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Soft-body", "WebAudio"],
      aiPromptNote: "Original squish-cat toy. No assets taken from pet-the-cat.pages.dev. Purr is synthesized.",
      coverImage: "/games/purr-press.jpg",
      accentColor: "#E07A5F",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/purr-press/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T03:40:00Z"
    },
    {
      id: "gm-041",
      slug: "daily-ocd-bench",
      title: "DAILY OCD",
      titleZh: "每日强迫症",
      tagline: "Three tiny precision rituals that change a little every day: slide a tie knot to dead center, shred cabbage for 30 seconds, and pour water to the line. Grade it, then share the card.",
      taglineZh: "每天微变的三个精准小仪式：把领带结推到正中、30 秒切高丽菜、把水倒到刻度线。打分后一键分享。",
      translations: {
        en: { title: "DAILY OCD", tagline: "Three tiny precision rituals that change a little every day: slide a tie knot to dead center, shred cabbage for 30 seconds, and pour water to the line. Grade it, then share the card." },
        "zh-CN": { title: "每日强迫症", tagline: "每天微变的三个精准小仪式：把领带结推到正中、30 秒切高丽菜、把水倒到刻度线。打分后一键分享。" },
        ja: { title: "デイリー精密", tagline: "毎日少し変わる3つの精密遊び。ネクタイの結び目を中央へ、30秒でキャベツを刻む、水面を線に合わせる。採点して共有。" },
        ko: { title: "데일리 정밀", tagline: "매일 조금씩 바뀌는 3가지 정밀 놀이. 넥타이 매듭을 정중앙에, 30초 양배추 채썰기, 물을 눈금까지. 등급을 공유하세요." },
        es: { title: "OCD DIARIO", tagline: "Tres rituales de precisión que cambian cada día: centra el nudo, ralla col en 30 s y llena justo hasta la línea. Comparte la nota." },
        "pt-BR": { title: "OCD DIÁRIO", tagline: "Três rituais de precisão que mudam todo dia: centralize o nó, rale repolho por 30 s e encha até a linha. Compartilhe a nota." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Web Share"],
      aiPromptNote: "Original precision micro-games. Inspired by the idea of one-gesture daily toys, not by any copied code or art.",
      coverImage: "/games/daily-ocd.jpg",
      accentColor: "#1F7A4D",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/daily-ocd/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T03:41:00Z"
    },
    {
      id: "gm-042",
      slug: "pebble-miner",
      title: "PEBBLE MINER",
      titleZh: "卵石矿工",
      tagline: "Swing a hook through the quarry and haul Pebblekin, gems, and melting ice up to the quota. A second shift lets you slice them into the hopper. Tap or Space to drop.",
      taglineZh: "挥钩抓卵石精灵、宝石和会融化的冰块，凑够配额过关。另一班可以划开它们装进料斗。点按或空格放钩。",
      translations: {
        en: { title: "PEBBLE MINER", tagline: "Swing a hook through the quarry and haul Pebblekin, gems, and melting ice up to the quota. A second shift lets you slice them into the hopper. Tap or Space to drop." },
        "zh-CN": { title: "卵石矿工", tagline: "挥钩抓卵石精灵、宝石和会融化的冰块，凑够配额过关。另一班可以划开它们装进料斗。点按或空格放钩。" },
        ja: { title: "ペブルマイナー", tagline: "フックでペブルキン、宝石、溶ける氷を引き上げてノルマ達成。スライスシフトもあり。タップかスペースで投下。" },
        ko: { title: "페블 마이너", tagline: "갈고리로 페블킨, 보석, 녹는 얼음을 끌어올려 목표를 채우세요. 슬라이스 근무도 있습니다. 탭 또는 스페이스로 내리기." },
        es: { title: "MINERO DE GUIJARROS", tagline: "Lanza el gancho y sube guijarros, gemas y hielo que se derrite. También hay un turno de corte. Toca o pulsa espacio." },
        "pt-BR": { title: "MINERADOR DE SEIXOS", tagline: "Solte o gancho e puxe seixos, gemas e gelo que derrete até a cota. Há um turno de corte. Toque ou use espaço." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "ARCADE",
      isAiCreated: false,
      aiTools: ["Canvas 2D", "frog-miner (MIT)", "Original Pebblekin"],
      aiPromptNote: "Hook gameplay adapted from MIT-licensed frog-miner by 66970010-boop and junjunya2020. Milky-frog art, voice, and branding replaced with original Pebblekin. LICENSE kept in the game folder.",
      coverImage: "/games/pebble-miner.jpg",
      accentColor: "#F5C16C",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/pebble-miner/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T03:42:00Z"
    },
    {
      id: "gm-043",
      slug: "jelly-orchard",
      title: "JELLY ORCHARD",
      titleZh: "果冻果园",
      tagline: "Soft jelly fruits dent when you poke them and melt into a bigger fruit when two of the same kind touch. Keep the glowing pile under the brim.",
      taglineZh: "软果冻水果会被戳得变形，相同的两颗碰上就融成更大的一颗。别让果堆碰到瓶口。",
      translations: {
        en: { title: "JELLY ORCHARD", tagline: "Soft jelly fruits dent when you poke them and melt into a bigger fruit when two of the same kind touch. Keep the glowing pile under the brim." },
        "zh-CN": { title: "果冻果园", tagline: "软果冻水果会被戳得变形，相同的两颗碰上就融成更大的一颗。别让果堆碰到瓶口。" },
        ja: { title: "ゼリー果樹園", tagline: "つつくとへこむゼリーの果物。同じ種類が触れると大きな実に溶ける。口まで積み上げないで。" },
        ko: { title: "젤리 과수원", tagline: "누르면 움푹 들어가는 젤리 과일. 같은 과일이 닿으면 더 큰 과일로 녹아듭니다. 아가리 위로 쌓지 마세요." },
        es: { title: "HUERTO DE GELATINA", tagline: "Frutas de gelatina que se hunden al tocarlas y se funden en una mayor cuando coinciden. No llegues al borde." },
        "pt-BR": { title: "POMAR DE GELEIA", tagline: "Frutas de geleia amassam quando você cutuca e derretem numa fruta maior quando duas iguais se tocam. Não encha até a boca." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["Canvas 2D", "Position-based soft body"],
      aiPromptNote: "Original soft-body merge toy. Mechanics are Suika-like; no code or art was taken from melt-melon, which has no license.",
      coverImage: "/games/jelly-orchard.jpg",
      accentColor: "#F3A6FF",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/jelly-orchard/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-03T03:43:00Z"
    },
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      status: "draft",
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
      title: "PET THE CAT 3D: VOLUMETRIC FUR",
      titleZh: "撸猫模拟器 3D：真毛发呼噜工坊",
      tagline: "True 3D Three.js Volumetric Shell-Fur cat simulator — seamless sculpted cat mesh wrapped in 30 layers of real-time GLSL fur strands that part & ripple under your finger, glossy multi-layer eyes, 12 breeds, 360° orbit & WebAudio purring.",
      taglineZh: "真 3D Three.js 30 层 GLSL 体积毛发撸猫模拟器——无缝雕塑 3D 猫咪模型、根根分明的立体绒毛随手势实时倒伏回弹、琉璃反光大眼、12 种花色、360° 旋转观赏与真实呼噜声。",
      translations: {
        en: { title: "PET THE CAT 3D: VOLUMETRIC FUR", tagline: "True 3D Three.js Volumetric Shell-Fur cat simulator — seamless sculpted cat mesh wrapped in 30 layers of real-time GLSL fur strands that part & ripple under your finger, glossy multi-layer eyes, 12 breeds, 360° orbit & WebAudio purring." },
        "zh-CN": { title: "撸猫模拟器 3D：真毛发呼噜工坊", tagline: "真 3D Three.js 30 层 GLSL 体积毛发撸猫模拟器——无缝雕塑 3D 猫咪模型、根根分明的立体绒毛随手势实时倒伏回弹、琉璃反光大眼、12 种花色、360° 旋转观赏与真实呼噜声。" },
        ja: { title: "3D猫撫でシミュレーター：リアル毛並み", tagline: "30層GLSLシェルファーで1本1本の毛並みを再現した本格3D猫撫で体験。撫でると毛が揺れ、360度視点回転とゴロゴロ音に対応。" },
        ko: { title: "3D 고양이 쓰다듬기: 리얼 퍼", tagline: "30레이어 GLSL 볼류메트릭 털 셰이더로 구현한 3D 고양이! 손길에 따라 갈라지는 리얼 털 물리, 12종 품종, 360° 회전 지원." },
        es: { title: "PET THE CAT 3D: PELAJE VOLUMÉTRICO", tagline: "Simulador 3D en Three.js con 30 capas GLSL de pelaje real que reacciona a tu mano, 12 razas, ojos de cristal y ronroneo." },
        "pt-BR": { title: "PET THE CAT 3D: PELAGEM REAL", tagline: "Simulador 3D em Three.js com 30 camadas GLSL de pelos volumétricos interativos, 12 raças, órbita 360° e ronronar real." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "html5_zip",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "30-Layer GLSL Shell Fur", "Smooth-SDF Sculpt", "WebAudio Purr"],
      aiPromptNote: "Rebuilt from the ground up with a seamless 19K-triangle Smooth-SDF sculpted cat mesh, single-draw-call 30-layer GLSL volumetric shell fur with interactive 3D finger combing, and fibrous iris glass-cornea eyes.",
      coverImage: "/games/pet-the-cat.jpg",
      accentColor: "#FFD26A",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/pet-the-cat/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T21:00:00Z"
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
      status: "draft",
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
      status: "draft",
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
    },
    {
      id: "gm-024",
      slug: "nightfall-protocol-fps",
      title: "NIGHTFALL PROTOCOL 3D FPS",
      titleZh: "夜幕协议：单文件 3D 战术 FPS",
      tagline: "795 KB single-file Three.js 6-mission tactical FPS campaign — dynamic storm weather, automatic blast doors, adaptive combat score, indoor/outdoor arenas, and mobile dual-thumb touch.",
      taglineZh: "仅 795 KB 的单文件 Three.js 六关室内外战术 FPS 战役——动态雷雨天气、自动感应门、自适应动态配乐、程序化 PBR 枪械与手机双摇杆触控。",
      translations: {
        en: { title: "NIGHTFALL PROTOCOL 3D FPS", tagline: "795 KB single-file Three.js 6-mission tactical FPS campaign — dynamic storm weather, automatic blast doors, adaptive combat score, indoor/outdoor arenas, and mobile dual-thumb touch." },
        "zh-CN": { title: "夜幕协议：单文件 3D 战术 FPS", tagline: "仅 795 KB 的单文件 Three.js 六关室内外战术 FPS 战役——动态雷雨天气、自动感应门、自适应动态配乐、程序化 PBR 枪械与手机双摇杆触控。" },
        ja: { title: "ナイトフォール・プロトコル 3D FPS", tagline: "単一ファイル795KBのThree.js製6ミッション3D戦術FPS。天候変化・自動ドア・動的BGMを搭載。" },
        ko: { title: "나이트폴 프로토콜 3D FPS", tagline: "795KB 단일 파일 Three.js 6개 미션 전술 FPS! 역동적 날씨, 자동문, 적응형 사운드트랙 완벽 지원." },
        es: { title: "NIGHTFALL PROTOCOL 3D FPS", tagline: "Campaña FPS táctica de 6 niveles en Three.js en un solo archivo: clima dinámico, puertas automáticas y soporte móvil." },
        "pt-BR": { title: "NIGHTFALL PROTOCOL 3D FPS", tagline: "Campanha FPS tática de 6 fases em Three.js em arquivo único: clima dinâmico, portas automáticas e controles touch." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "FPS",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Single-File 795KB", "Nightfall Protocol (MIT)"],
      aiPromptNote: "MIT open-source single-file Three.js 6-mission tactical FPS enhanced with SYNTHPLAY mobile dual-thumb touch controls & score sync.",
      coverImage: "/games/nightfall-protocol.jpg",
      accentColor: "#8DF6DD",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/nightfall-protocol/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:35:00Z"
    },
    {
      id: "gm-025",
      slug: "cyber-breach-neon-fps",
      title: "CYBER BREACH: NEON FPS 3D",
      titleZh: "赛博突击：霓虹天台 3D FPS",
      tagline: "Ultra-lightweight original single-file Three.js neon rooftop FPS — wield Pulse Rifle & Rail Shotgun, trigger 0.35x Bullet Time, battle hover drones & boss mechs on PC or phone.",
      taglineZh: "超轻量原创单文件 Three.js 赛博雨夜天台 3D FPS——脉冲步枪/磁轨霰弹双武器切换、0.35 倍子弹时间、无人机与重型机甲波次激战，PC/手机原生双摇杆。",
      translations: {
        en: { title: "CYBER BREACH: NEON FPS 3D", tagline: "Ultra-lightweight original single-file Three.js neon rooftop FPS — wield Pulse Rifle & Rail Shotgun, trigger 0.35x Bullet Time, battle hover drones & boss mechs on PC or phone." },
        "zh-CN": { title: "赛博突击：霓虹天台 3D FPS", tagline: "超轻量原创单文件 Three.js 赛博雨夜天台 3D FPS——脉冲步枪/磁轨霰弹双武器切换、0.35 倍子弹时间、无人机与重型机甲波次激战，PC/手机原生双摇杆。" },
        ja: { title: "サイバーブリーチ：ネオン 3D FPS", tagline: "超軽量単一HTMLのThree.jsネオン屋上FPS。バレットタイム＆2種の武器でドローンと重装メカを撃破せよ！" },
        ko: { title: "사이버 브리치: 네온 FPS 3D", tagline: "초경량 단일 파일 Three.js 네온 옥상 FPS! 펄스 라이플, 레일 샷건, 불릿 타임으로 메카 부대를 격파하세요." },
        es: { title: "CYBER BREACH: NEON FPS 3D", tagline: "FPS ciberpunk ultraligero en Three.js: rifle de pulsos, escopeta rail, tiempo bala y controles táctiles." },
        "pt-BR": { title: "CYBER BREACH: NEON FPS 3D", tagline: "FPS cyberpunk ultraleve em Three.js: rifle de pulso, escopeta rail, bullet time e controles mobile nativos." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "FPS",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Single-File 24KB", "WebAudio Synth"],
      aiPromptNote: "100% original SYNTHPLAY ultra-lightweight single-file Three.js cyberpunk rooftop FPS with Bullet Time, procedural PBR, and mobile aim assist.",
      coverImage: "/games/cyber-breach.jpg",
      accentColor: "#00F0FF",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/cyber-breach/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:40:00Z"
    },
    {
      id: "gm-026",
      slug: "sky-carrier-jet-3d",
      title: "SKY CARRIER: JET DOGFIGHT 3D",
      titleZh: "航母舰载机：3D 现代空战",
      tagline: "Ultra-lightweight single-file Three.js naval jet combat — catapult off a 3D aircraft carrier, switch Chase & Cockpit HUD views, lock radar missiles, and drop flares over sunlit islands.",
      taglineZh: "超轻量单文件 Three.js 航母舰载机 3D 空战——从航母甲板弹射起飞、追尾/座舱双视角切换、雷达锁定发射热寻导弹与热诱弹反制，畅享海岛碧空狗斗。",
      translations: {
        en: { title: "SKY CARRIER: JET DOGFIGHT 3D", tagline: "Ultra-lightweight single-file Three.js naval jet combat — catapult off a 3D aircraft carrier, switch Chase & Cockpit HUD views, lock radar missiles, and drop flares over sunlit islands." },
        "zh-CN": { title: "航母舰载机：3D 现代空战", tagline: "超轻量单文件 Three.js 航母舰载机 3D 空战——从航母甲板弹射起飞、追尾/座舱双视角切换、雷达锁定发射热寻导弹与热诱弹反制，畅享海岛碧空狗斗。" },
        ja: { title: "スカイキャリア：3D 艦載機ドッグファイト", tagline: "空母からカタパルト発艦！レーダーロックオンミサイル・フレア・コックピット視点搭載の超軽量3D空戦。" },
        ko: { title: "스카이 캐리어: 3D 전투기 도그파이트", tagline: "항공모함에서 이륙해 3D 해상 섬 상공에서 벌이는 초경량 제트기 공중전! 레이더 록온 미사일과 플레어 지원." },
        es: { title: "SKY CARRIER: COMBATE AÉREO 3D", tagline: "Combate aéreo 3D en Three.js: despega desde un portaaviones, fija objetivos con radar, lanza misiles y bengalas." },
        "pt-BR": { title: "SKY CARRIER: COMBATE DE CAÇAS 3D", tagline: "Combate aéreo 3D em Three.js: decole de um porta-aviões, trave mísseis no radar e solte flares sobre ilhas." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "FLIGHT",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Single-File 20KB", "Radar Lock-On"],
      aiPromptNote: "100% original SYNTHPLAY ultra-lightweight single-file Three.js carrier jet dogfight inspired by Gemini 4 Neon one-shot 3D demos.",
      coverImage: "/games/sky-carrier.jpg",
      accentColor: "#4DFF9F",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/sky-carrier/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:38:00Z"
    },
    {
      id: "gm-027",
      slug: "neon-drift-3d",
      title: "NEON DRIFT 3D: CYBER CHASE",
      titleZh: "霓虹都市漂移 3D：警匪追逐",
      tagline: "149 KB single-file Three.js open-world neon city street racer — chain sideways drifts with UnrealBloom neon trails, evade pursuing police cruisers, collect boost orbs & unlock supercars.",
      taglineZh: "仅 149 KB 的单文件 Three.js 开放霓虹夜景城市赛车——丝滑侧滑漂移、UnrealBloom 霓虹拖尾、警车围追堵截、解锁多款超跑，自带手机触控按钮。",
      translations: {
        en: { title: "NEON DRIFT 3D: CYBER CHASE", tagline: "149 KB single-file Three.js open-world neon city street racer — chain sideways drifts with UnrealBloom neon trails, evade pursuing police cruisers, collect boost orbs & unlock supercars." },
        "zh-CN": { title: "霓虹都市漂移 3D：警匪追逐", tagline: "仅 149 KB 的单文件 Three.js 开放霓虹夜景城市赛车——丝滑侧滑漂移、UnrealBloom 霓虹拖尾、警车围追堵截、解锁多款超跑，自带手机触控按钮。" },
        ja: { title: "ネオンドリフト 3D：サイバーチェイス", tagline: "149KBのThree.jsオープンワールド・ネオン都市ドリフト！パトカーを振り切り新車をアンロック。" },
        ko: { title: "네온 드리프트 3D: 사이버 체이스", tagline: "149KB 단일 파일 Three.js 네온 오픈월드 드리프트! 경찰 추격을 따돌리고 슈퍼카를 해금하세요." },
        es: { title: "NEON DRIFT 3D: PERSECUCIÓN", tagline: "Carreras en mundo abierto neón 3D en 149 KB: derrapa, escapa de la policía y desbloquea autos." },
        "pt-BR": { title: "NEON DRIFT 3D: PERSEGUIÇÃO", tagline: "Corrida de drift em cidade neon 3D de apenas 149 KB: fuja da polícia e desbloqueie supercarros." }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "single_html",
      category: "RACING",
      isAiCreated: true,
      aiTools: ["Three.js Bloom", "Single-File 149KB", "Neon-Drift (MIT)"],
      aiPromptNote: "MIT open-source Neon-Drift upgraded with self-hosted Three.js + UnrealBloomPass addons and SYNTHPLAY score sync.",
      coverImage: "/games/neon-drift.jpg",
      accentColor: "#FF2A85",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/neon-drift/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:30:00Z"
    },
    {
      id: "gm-028",
      slug: "dustline-tactical-fps",
      title: "DUSTLINE: TACTICAL FPS 3D",
      titleZh: "沙线突击：轻量 3D 战术 FPS",
      tagline: "Crisp CS-inspired Three.js tactical round-based FPS — buy rifles & grenades, battle AI squads in a sunlit desert compound, plant/defuse objectives on desktop or mobile dual-stick.",
      taglineZh: "致敬经典爆破模式的轻量化 Three.js 沙漠战术 FPS——回合制经济买枪与投掷物、智能 AI 对枪、安包拆弹，完美适配 PC 键鼠与手机双摇杆。",
      translations: {
        en: { title: "DUSTLINE: TACTICAL FPS 3D", tagline: "Crisp CS-inspired Three.js tactical round-based FPS — buy rifles & grenades, battle AI squads in a sunlit desert compound, plant/defuse objectives on desktop or mobile dual-stick." },
        "zh-CN": { title: "沙线突击：轻量 3D 战术 FPS", tagline: "致敬经典爆破模式的轻量化 Three.js 沙漠战术 FPS——回合制经济买枪与投掷物、智能 AI 对枪、安包拆弹，完美适配 PC 键鼠与手机双摇杆。" },
        ja: { title: "ダストライン：3D タクティカル FPS", tagline: "砂漠マップで戦う軽量Three.js製タクティカルFPS。武器購入・爆弾設置解除・スマホ操作に対応。" },
        ko: { title: "더스트라인: 택티컬 FPS 3D", tagline: "사막 전장에서 펼쳐지는 경량 Three.js 전술 FPS! 무기 구매, 수류탄, 폭탄 설치/해체와 모바일 조작 지원." },
        es: { title: "DUSTLINE: FPS TÁCTICO 3D", tagline: "FPS táctico por rondas en Three.js: compra armas, enfrenta escuadrones IA y domina el desierto." },
        "pt-BR": { title: "DUSTLINE: FPS TÁTICO 3D", tagline: "FPS tático por rodadas em Three.js: compre armas, enfrente bots no deserto e controle no PC ou celular." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "FPS",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Tactical Economy", "Dustline (MIT)"],
      aiPromptNote: "MIT open-source Dustline Three.js tactical FPS upgraded with SYNTHPLAY mobile dual-thumb touch controls & kill score tracking.",
      coverImage: "/games/dustline-fps.jpg",
      accentColor: "#F0A830",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/dustline-fps/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:25:00Z"
    },
    {
      id: "gm-029",
      slug: "baron-toon-biplane-3d",
      title: "BARON: TOON BIPLANE 3D",
      titleZh: "红男爵：卡通描边 3D 双翼机",
      tagline: "Zero-asset cel-shaded Three.js biplane flight adventure — crisp ink outlines, warm rim lighting, hangar customization, and infinite Web Worker procedural hills & coastlines.",
      taglineZh: "零外部素材纯代码打造的赛璐璐卡通描边 3D 双翼机飞行——吉卜力般的手绘墨线与边缘高光、机库涂装改造、Web Worker 无限程序化丘陵海岸与实时合成音效。",
      translations: {
        en: { title: "BARON: TOON BIPLANE 3D", tagline: "Zero-asset cel-shaded Three.js biplane flight adventure — crisp ink outlines, warm rim lighting, hangar customization, and infinite Web Worker procedural hills & coastlines." },
        "zh-CN": { title: "红男爵：卡通描边 3D 双翼机", tagline: "零外部素材纯代码打造的赛璐璐卡通描边 3D 双翼机飞行——吉卜力般的手绘墨线与边缘高光、机库涂装改造、Web Worker 无限程序化丘陵海岸与实时合成音效。" },
        ja: { title: "バロン：トゥーン複葉機 3D", tagline: "素材ゼロ・純コード生成のセルシェード3D複葉機フライト！無限の丘と海辺を自由に飛ぼう。" },
        ko: { title: "바론: 카툰 복엽기 3D", tagline: "외부 에셋 0%! 순수 코드로 구현한 셀 셰이딩 카툰 3D 복엽기 비행과 무한 절차적 해안 월드." },
        es: { title: "BARON: BIPLANO TOON 3D", tagline: "Vuelo en biplano 3D estilo cel-shading sin archivos externos: colinas infinitas y audio procedural." },
        "pt-BR": { title: "BARON: BIPLANO TOON 3D", tagline: "Voo de biplano 3D em cel-shading gerado 100% em código com terreno infinito e áudio WebAudio." }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "html5_zip",
      category: "FLIGHT",
      isAiCreated: true,
      aiTools: ["Three.js Toon Shader", "Zero External Assets", "Baron (BSD-2)"],
      aiPromptNote: "BSD-2-Clause open-source Baron cel-shaded Three.js biplane built cleanly with Vite and zero external textures.",
      coverImage: "/games/baron-3d.jpg",
      accentColor: "#EF4444",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/baron-3d/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:20:00Z"
    },
    {
      id: "gm-030",
      slug: "cayley-flight-sim-3d",
      title: "CAYLEY: REAL-WORLD FLIGHT SIM",
      titleZh: "凯利 3D 真实物理飞行模拟",
      tagline: "True 240Hz lifting-line aerodynamics & blade-element propeller physics in <1 MB — fly 9 real aircraft from any airport on Earth over streamed elevation terrain with synthesized engine audio.",
      taglineZh: "不到 1 MB 包体的硬核 240Hz 气动物理飞行模拟器——9 架真实机型、螺旋桨叶素物理、流式加载全球机场与真实海拔地形、AudioWorklet 实时合成引擎声浪。",
      translations: {
        en: { title: "CAYLEY: REAL-WORLD FLIGHT SIM", tagline: "True 240Hz lifting-line aerodynamics & blade-element propeller physics in <1 MB — fly 9 real aircraft from any airport on Earth over streamed elevation terrain with synthesized engine audio." },
        "zh-CN": { title: "凯利 3D 真实物理飞行模拟", tagline: "不到 1 MB 包体的硬核 240Hz 气动物理飞行模拟器——9 架真实机型、螺旋桨叶素物理、流式加载全球机场与真实海拔地形、AudioWorklet 实时合成引擎声浪。" },
        ja: { title: "ケイリー：本格3Dフライトシミュレーター", tagline: "1MB未満で240Hz実翼空力物理を実現！実在9機種で世界中の空港と地形を自由にフライト。" },
        ko: { title: "케일리: 리얼 3D 비행 시뮬레이터", tagline: "1MB 미만 초경량 240Hz 실제 양력 물리! 9종의 실제 항공기로 전 세계 공항과 지형을 비행하세요." },
        es: { title: "CAYLEY: SIMULADOR DE VUELO 3D", tagline: "Simulador de vuelo 3D con físicas aerodinámicas a 240Hz, 9 aviones reales y terreno global en menos de 1 MB." },
        "pt-BR": { title: "CAYLEY: SIMULADOR DE VOO 3D", tagline: "Simulador de voo 3D com aerodinâmica real de 240Hz, 9 aeronaves reais e terreno global em <1 MB." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "html5_zip",
      category: "FLIGHT",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "240Hz Wing Physics", "Cayley (MIT)"],
      aiPromptNote: "MIT open-source Cayley Flight Simulator with zero-bundler static Three.js runtime and real-world streaming elevation.",
      coverImage: "/games/cayley-flight.jpg",
      accentColor: "#38BDF8",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/cayley-flight/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:15:00Z"
    },
    {
      id: "gm-031",
      slug: "skyward-flight-3d",
      title: "SKYWARD: ARCADE FLIGHT 3D",
      titleZh: "天际巡航：153KB 街机 3D 飞行",
      tagline: "153 KB single-file Three.js arcade flight simulator — fly procedural island chains with dynamic weather, live ATC radio chatter, ring-gate missions, scored landings & mobile touch yoke.",
      taglineZh: "仅 153 KB 的单文件 Three.js 街机 3D 飞行模拟——穿梭程序化海岛与天气、实时 ATC 塔台无线电语音、穿环任务与降落评分系统，已适配手机虚拟操纵杆。",
      translations: {
        en: { title: "SKYWARD: ARCADE FLIGHT 3D", tagline: "153 KB single-file Three.js arcade flight simulator — fly procedural island chains with dynamic weather, live ATC radio chatter, ring-gate missions, scored landings & mobile touch yoke." },
        "zh-CN": { title: "天际巡航：153KB 街机 3D 飞行", tagline: "仅 153 KB 的单文件 Three.js 街机 3D 飞行模拟——穿梭程序化海岛与天气、实时 ATC 塔台无线电语音、穿环任务与降落评分系统，已适配手机虚拟操纵杆。" },
        ja: { title: "スカイワード：153KB アーケード3Dフライト", tagline: "153KBの単一HTMLで島々・天候・ATC管制無線・ゲートミッション・着陸採点を楽しめる3D飛行ゲーム。" },
        ko: { title: "스카이워드: 153KB 아케이드 비행 3D", tagline: "153KB 단일 파일 Three.js 아케이드 비행! 절차적 섬, 관제탑 교신, 미션과 착륙 점수 시스템 완비." },
        es: { title: "SKYWARD: VUELO ARCADE 3D", tagline: "Simulador arcade 3D en solo 153 KB: islas procedurales, clima, radio ATC, misiones y aterrizajes puntuados." },
        "pt-BR": { title: "SKYWARD: VOO ARCADE 3D", tagline: "Simulador de voo arcade 3D em 153 KB: ilhas procedurais, clima dinâmico, rádio ATC e missões." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "single_html",
      category: "FLIGHT",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Single-File 153KB", "Skyward (MIT)"],
      aiPromptNote: "MIT open-source Skyward Flight Simulator self-hosted with local Three.js modules and SYNTHPLAY mobile touch flight controls.",
      coverImage: "/games/skyward-flight.jpg",
      accentColor: "#8AFFC1",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/skyward-flight/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T19:10:00Z"
    },
    {
      id: "gm-032",
      slug: "pulse-saber-3d",
      title: "PULSE SABER 3D: NEON RHYTHM",
      titleZh: "光剑脉冲：3D 节奏斩击",
      tagline: "Zero-asset single-file Three.js 3D rhythm slasher — original WebAudio Synthwave beat engine (112/128/148 BPM), twin glowing sabers, swipe-to-slice neon cubes on mobile or D/F/J/K on PC.",
      taglineZh: "超轻量原创单文件 Three.js 3D 光剑音游——WebAudio 实时合成 Synthwave 电子节拍（三档 BPM）、双光剑挥砍劈裂方块，支持手机全屏滑屏与 PC 键盘。",
      translations: {
        en: { title: "PULSE SABER 3D: NEON RHYTHM", tagline: "Zero-asset single-file Three.js 3D rhythm slasher — original WebAudio Synthwave beat engine (112/128/148 BPM), twin glowing sabers, swipe-to-slice neon cubes on mobile or D/F/J/K on PC." },
        "zh-CN": { title: "光剑脉冲：3D 节奏斩击", tagline: "超轻量原创单文件 Three.js 3D 光剑音游——WebAudio 实时合成 Synthwave 电子节拍（三档 BPM）、双光剑挥砍劈裂方块，支持手机全屏滑屏与 PC 键盘。" },
        ja: { title: "パルスセイバー 3D：ネオンリズム", tagline: "WebAudio合成ビートに合わせてネオンキューブを斬り裂く超軽量3D光剣リズムアクション！" },
        ko: { title: "펄스 세이버 3D: 네온 리듬", tagline: "WebAudio 신스웨이브 비트에 맞춰 네온 큐브를 베는 초경량 3D 광선검 리듬 게임!" },
        es: { title: "PULSE SABER 3D: RITMO NEÓN", tagline: "Juego de ritmo 3D con sables de luz en Three.js: corta cubos al ritmo synthwave en PC o móvil." },
        "pt-BR": { title: "PULSE SABER 3D: RITMO NEON", tagline: "Jogo de ritmo 3D com sabres neon em Three.js: corte cubos no ritmo synthwave no PC ou celular." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "RHYTHM",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "WebAudio Synthwave", "Single-File 18KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file Three.js 3D rhythm slasher with procedural electronic beat synthesizer and swipe controls.",
      coverImage: "/games/pulse-saber.jpg",
      accentColor: "#FF2A85",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/pulse-saber/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:35:00Z"
    },
    {
      id: "gm-033",
      slug: "nova-survivors-3d",
      title: "NOVA SURVIVORS 3D",
      titleZh: "星穹幸存者 3D：肉鸽割草",
      tagline: "60fps instanced 3D roguelite horde survivor — battle 300+ swarming enemies with auto-firing plasma bolters, orbiting energy blades, chain lightning, orbital lasers & 1-finger floating stick.",
      taglineZh: "Three.js 实例化渲染 60fps 百怪同屏 3D 肉鸽割草——单手浮动摇杆走位自动开火、吸收经验升级三选一（环绕光刃/连锁闪电/轨道激光），畅享满屏清怪爽感。",
      translations: {
        en: { title: "NOVA SURVIVORS 3D", tagline: "60fps instanced 3D roguelite horde survivor — battle 300+ swarming enemies with auto-firing plasma bolters, orbiting energy blades, chain lightning, orbital lasers & 1-finger floating stick." },
        "zh-CN": { title: "星穹幸存者 3D：肉鸽割草", tagline: "Three.js 实例化渲染 60fps 百怪同屏 3D 肉鸽割草——单手浮动摇杆走位自动开火、吸收经验升级三选一（环绕光刃/连锁闪电/轨道激光），畅享满屏清怪爽感。" },
        ja: { title: "ノヴァ・サバイバーズ 3D", tagline: "InstancedMeshで300体の敵を60fps描画！回転ブレード・雷撃・軌道レーザーで進化する3Dローグライト。" },
        ko: { title: "노바 서바이버즈 3D", tagline: "300마리 적을 60fps로 쓸어버리는 3D 로그라이트 생존 게임! 원핸드 조이스틱과 3지선다 진화 스킬." },
        es: { title: "NOVA SURVIVORS 3D", tagline: "Supervivencia roguelite 3D a 60fps: evoluciona cuchillas orbitales, rayos y láseres con control de un dedo." },
        "pt-BR": { title: "NOVA SURVIVORS 3D", tagline: "Roguelite de sobrevivência 3D a 60fps com lâminas orbitais, raios em cadeia e controle de um dedo." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SURVIVAL",
      isAiCreated: true,
      aiTools: ["Three.js InstancedMesh", "Roguelite Builds", "Single-File 17KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file 3D Vampire-Survivors-style horde roguelite with InstancedMesh swarm rendering.",
      coverImage: "/games/nova-survivors.jpg",
      accentColor: "#22FF88",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/nova-survivors/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:30:00Z"
    },
    {
      id: "gm-034",
      slug: "snow-shrine-iai-parry",
      title: "SNOW SHRINE: IAI PARRY 3D",
      titleZh: "雪夜神社：居合弹反 3D",
      tagline: "Atmospheric moonlit 3D samurai duel under falling snow — deflect gold strikes for slow-mo sparks, Mikiri-dodge crimson thrusts, break boss posture & unleash Iai Executions.",
      taglineZh: "雪夜鸟居灯笼下的 3D 武士居合对决——见金光精准弹反迸发慢动作火花、见红字闪避反击、打崩架势条触发一闪处决，三键极简操作手机 PC 手感拉满。",
      translations: {
        en: { title: "SNOW SHRINE: IAI PARRY 3D", tagline: "Atmospheric moonlit 3D samurai duel under falling snow — deflect gold strikes for slow-mo sparks, Mikiri-dodge crimson thrusts, break boss posture & unleash Iai Executions." },
        "zh-CN": { title: "雪夜神社：居合弹反 3D", tagline: "雪夜鸟居灯笼下的 3D 武士居合对决——见金光精准弹反迸发慢动作火花、见红字闪避反击、打崩架势条触发一闪处决，三键极简操作手机 PC 手感拉满。" },
        ja: { title: "雪夜神社：居合パリィ 3D", tagline: "雪降る鳥居の下での3D侍決闘。金閃を弾き、危撃を回避し、体幹を崩して居合処刑を決めろ！" },
        ko: { title: "설야 신사: 거합 패링 3D", tagline: "눈 내리는 신사에서 펼치는 3D 사무라이 결투! 완벽한 패링과 회피로 보스의 자세를 무너뜨리세요." },
        es: { title: "SNOW SHRINE: DUELO SAMURÁI 3D", tagline: "Duelo samurái 3D bajo la nieve: desvía ataques dorados en cámara lenta y ejecuta golpes Iai." },
        "pt-BR": { title: "SNOW SHRINE: DUELO SAMURAI 3D", tagline: "Duelo samurai 3D sob a neve: faça parries perfeitos com faíscas em câmera lenta e quebre a postura!" }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "single_html",
      category: "ACTION",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Posture Deflect", "Single-File 14KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file 3D Sekiro-inspired samurai deflect boss rush set in a snow-lit Torii shrine.",
      coverImage: "/games/snow-shrine.jpg",
      accentColor: "#FFD24D",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/snow-shrine/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:25:00Z"
    },
    {
      id: "gm-035",
      slug: "hyper-rail-runner-3d",
      title: "HYPER RAIL RUNNER 3D",
      titleZh: "赛博磁浮跑酷 3D",
      tagline: "Blazing 3-lane cyberpunk hoverboard endless runner — swipe or use arrows to weave past maglev trains, leap neon barriers, slide under laser gates & activate energy shields.",
      taglineZh: "超高速赛博三轨磁浮跑酷 3D——支持手机上下左右滑屏与键盘方向键，躲避磁浮列车、飞跃能量路障、下铲穿激光门、收集金币与护盾冲击高分！",
      translations: {
        en: { title: "HYPER RAIL RUNNER 3D", tagline: "Blazing 3-lane cyberpunk hoverboard endless runner — swipe or use arrows to weave past maglev trains, leap neon barriers, slide under laser gates & activate energy shields." },
        "zh-CN": { title: "赛博磁浮跑酷 3D", tagline: "超高速赛博三轨磁浮跑酷 3D——支持手机上下左右滑屏与键盘方向键，躲避磁浮列车、飞跃能量路障、下铲穿激光门、收集金币与护盾冲击高分！" },
        ja: { title: "ハイパーレイルランナー 3D", tagline: "スワイプ＆キー操作で3レーンの未来都市を駆け抜ける3Dホバーボード・エンドレスランナー！" },
        ko: { title: "하이퍼 레일 러너 3D", tagline: "스와이프 하나로 즐기는 초고속 사이버펑크 3레인 3D 호버보드 무한 러너!" },
        es: { title: "HYPER RAIL RUNNER 3D", tagline: "Corredor infinito ciberpunk en 3 carriles 3D: esquiva trenes maglev, salta barreras y deslízate." },
        "pt-BR": { title: "HYPER RAIL RUNNER 3D", tagline: "Corrida infinita cyberpunk em 3 pistas 3D: desvie de trens maglev com gestos rápidos no celular." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "ARCADE",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Swipe Gestures", "Single-File 12KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file 3-lane cyberpunk hoverboard endless runner with smooth touch swipe gestures.",
      coverImage: "/games/hyper-rail.jpg",
      accentColor: "#00F0FF",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/hyper-rail/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:20:00Z"
    },
    {
      id: "gm-036",
      slug: "sky-island-golf-3d",
      title: "SKY ISLAND GOLF 3D",
      titleZh: "霓虹浮岛 3D 迷你高尔夫",
      tagline: "9 handcrafted floating sky-island 3D mini-golf holes — master bounce bumpers, spinning windmill blades & boost pads with intuitive 1-finger drag-back sling aiming.",
      taglineZh: "9 洞精巧设计的天空浮岛 3D 迷你高尔夫——单指后拉即可瞄准蓄力推杆，巧妙利用弹力柱、旋转风车与加速带挑战一杆进洞！",
      translations: {
        en: { title: "SKY ISLAND GOLF 3D", tagline: "9 handcrafted floating sky-island 3D mini-golf holes — master bounce bumpers, spinning windmill blades & boost pads with intuitive 1-finger drag-back sling aiming." },
        "zh-CN": { title: "霓虹浮岛 3D 迷你高尔夫", tagline: "9 洞精巧设计的天空浮岛 3D 迷你高尔夫——单指后拉即可瞄准蓄力推杆，巧妙利用弹力柱、旋转风车与加速带挑战一杆进洞！" },
        ja: { title: "スカイアイランドゴルフ 3D", tagline: "雲の上の浮島9ホールを巡る3Dミニゴルフ！引っ張り操作でバンパーや風車ギミックを攻略。" },
        ko: { title: "스카이 아일랜드 골프 3D", tagline: "하늘 위 9개 부유섬 코스를 공략하는 3D 미니골프! 한 손 드래그로 범퍼와 회전 풍차를 돌파하세요." },
        es: { title: "SKY ISLAND GOLF 3D", tagline: "Minigolf 3D en 9 islas flotantes con rebotadores, aspas giratorias y controles de arrastre táctil." },
        "pt-BR": { title: "SKY ISLAND GOLF 3D", tagline: "Minigolfe 3D em 9 ilhas flutuantes com bumpers, hélices giratórias e mira fácil com um dedo." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Substep Physics", "Single-File 14KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file 9-hole 3D floating island mini-golf with substep collision physics and trajectory dots.",
      coverImage: "/games/sky-golf.jpg",
      accentColor: "#34D399",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/sky-golf/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:15:00Z"
    },
    {
      id: "gm-037",
      slug: "astral-monument-3d",
      title: "ASTRAL MONUMENT 3D",
      titleZh: "星象回廊：3D 视觉机关解谜",
      tagline: "Serene Monument-Valley-inspired pastel orthographic 3D puzzle — tap connected tiles, rotate stone bridges, unlock secret switches & awaken 8 starry sanctuaries to pentatonic chimes.",
      taglineZh: "致敬纪念碑谷的粉彩正交 3D 建筑机关解谜——点击连通石阶引导白袍旅人前行，旋转石桥、踩亮隐藏机关，伴随五声音阶竖琴音效通关 8 座星象圣殿。",
      translations: {
        en: { title: "ASTRAL MONUMENT 3D", tagline: "Serene Monument-Valley-inspired pastel orthographic 3D puzzle — tap connected tiles, rotate stone bridges, unlock secret switches & awaken 8 starry sanctuaries to pentatonic chimes." },
        "zh-CN": { title: "星象回廊：3D 视觉机关解谜", tagline: "致敬纪念碑谷的粉彩正交 3D 建筑机关解谜——点击连通石阶引导白袍旅人前行，旋转石桥、踩亮隐藏机关，伴随五声音阶竖琴音效通关 8 座星象圣殿。" },
        ja: { title: "アストラル・モニュメント 3D", tagline: "パステル色の幻想建築を回転させて道をつなぐ正投影3Dパズル全8章。癒やしの五音階チャイム付き。" },
        ko: { title: "아스트랄 모뉴먼트 3D", tagline: "파스텔 건축 다리를 회전시켜 별의 제단에 도달하는 8챕터 3D 아이소메트릭 힐링 퍼즐." },
        es: { title: "ASTRAL MONUMENT 3D", tagline: "Puzle isométrico 3D pastel de 8 capítulos: gira puentes de piedra y despierta altares estelares." },
        "pt-BR": { title: "ASTRAL MONUMENT 3D", tagline: "Puzzle arquitetônico 3D pastel em 8 capítulos: gire pontes de pedra e ative altares com música relaxante." }
      },
      creatorId: "usr-001",
      creatorName: "KuroByte",
      creatorCountryCode: "JP",
      playType: "single_html",
      category: "PUZZLE",
      isAiCreated: true,
      aiTools: ["Three.js Orthographic", "BFS Pathfinding", "Single-File 13KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file Monument-Valley-inspired 8-chapter 3D puzzle with rotating bridges and pentatonic WebAudio harp.",
      coverImage: "/games/astral-monument.jpg",
      accentColor: "#C084FC",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/astral-monument/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:10:00Z"
    },
    {
      id: "gm-038",
      slug: "iron-ricochet-3d-tanks",
      title: "IRON RICOCHET: 3D TANKS",
      titleZh: "铁甲跳弹：3D 坦克竞技场",
      tagline: "Classic tabletop 3D tank arena — bank double-ricochet shells off stone cover to snipe AI patrol & sniper tanks, with independent turret aiming on PC mouse or mobile dual sticks.",
      taglineZh: "致敬经典桌面战车的 3D 跳弹坦克竞技场——独立旋转炮塔与弹道辅助线，利用墙壁二次跳弹隔山打牛消灭巡逻/狙击 AI 坦克，支持 PC 键鼠与手机双摇杆。",
      translations: {
        en: { title: "IRON RICOCHET: 3D TANKS", tagline: "Classic tabletop 3D tank arena — bank double-ricochet shells off stone cover to snipe AI patrol & sniper tanks, with independent turret aiming on PC mouse or mobile dual sticks." },
        "zh-CN": { title: "铁甲跳弹：3D 坦克竞技场", tagline: "致敬经典桌面战车的 3D 跳弹坦克竞技场——独立旋转炮塔与弹道辅助线，利用墙壁二次跳弹隔山打牛消灭巡逻/狙击 AI 坦克，支持 PC 键鼠与手机双摇杆。" },
        ja: { title: "アイアン・リコシェ：3D タンク", tagline: "壁に反射する跳弾シェルでAI戦車を撃破！PCマウスとスマホ両対応の3Dテーブルトップ戦車バトル。" },
        ko: { title: "아이언 리코셰: 3D 탱크", tagline: "벽면 도탄 포탄으로 엄폐물 뒤 적 탱크를 격파하는 3D 미니어처 탱크 아레나! 모바일 듀얼 스틱 지원." },
        es: { title: "IRON RICOCHET: TANQUES 3D", tagline: "Arena de tanques 3D con proyectiles que rebotan en las paredes y doble stick táctil para móvil." },
        "pt-BR": { title: "IRON RICOCHET: TANQUES 3D", tagline: "Arena de tanques 3D com tiros que ricocheteiam nas paredes e controles duplos para celular e PC." }
      },
      creatorId: "usr-003",
      creatorName: "VibePilot",
      creatorCountryCode: "US",
      playType: "single_html",
      category: "ACTION",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Ricochet Ballistics", "Single-File 13KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file Wii-Tanks-inspired 3D ricochet arena with dual-thumb mobile turret aiming.",
      coverImage: "/games/iron-ricochet.jpg",
      accentColor: "#FACC15",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/iron-ricochet/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:05:00Z"
    },
    {
      id: "gm-039",
      slug: "sunset-lake-3d-fishing",
      title: "SUNSET LAKE 3D FISHING",
      titleZh: "夕阳湖畔：3D 治愈钓鱼",
      tagline: "Cozy golden-hour 3D lakeside fishing simulator — cast off a lantern-lit wooden pier into shimmering waves, reel fighting fish through the tension zone & complete your 12-species Fishpedia.",
      taglineZh: "超治愈金色落日 3D 湖畔钓鱼模拟器——从灯笼木栈道挥竿垂钓、观察波光浮漂咬钩、挑战张力溜鱼条，收集包含神话月光鲟在内的 12 种湖泊图鉴！",
      translations: {
        en: { title: "SUNSET LAKE 3D FISHING", tagline: "Cozy golden-hour 3D lakeside fishing simulator — cast off a lantern-lit wooden pier into shimmering waves, reel fighting fish through the tension zone & complete your 12-species Fishpedia." },
        "zh-CN": { title: "夕阳湖畔：3D 治愈钓鱼", tagline: "超治愈金色落日 3D 湖畔钓鱼模拟器——从灯笼木栈道挥竿垂钓、观察波光浮漂咬钩、挑战张力溜鱼条，收集包含神话月光鲟在内的 12 种湖泊图鉴！" },
        ja: { title: "サンセットレイク 3D フィッシング", tagline: "夕暮れの桟橋から垂らす癒やしの3D釣りシミュレーター。12種の魚図鑑をコンプリートしよう！" },
        ko: { title: "선셋 레이크 3D 낚시", tagline: "노을 진 호숫가 부두에서 즐기는 힐링 3D 낚시 시뮬레이터! 12종의 희귀 어종 도감을 완성하세요." },
        es: { title: "SUNSET LAKE: PESCA 3D", tagline: "Simulador relajante de pesca 3D al atardecer con minijuego de tensión y enciclopedia de 12 especies." },
        "pt-BR": { title: "SUNSET LAKE: PESCA 3D", tagline: "Simulador aconchegante de pesca 3D ao pôr do sol com 12 espécies colecionáveis." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "SIMULATOR",
      isAiCreated: true,
      aiTools: ["Three.js 3D", "Animated Water", "Single-File 13KB"],
      aiPromptNote: "100% original SYNTHPLAY single-file cozy sunset 3D fishing simulator with tension reel mechanics and persistent Fishpedia.",
      coverImage: "/games/sunset-fishing.jpg",
      accentColor: "#FBBF24",
      status: "draft",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: "/arcade/sunset-fishing/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-11-29T20:00:00Z"
    },
    {
      id: "gm-091",
      slug: "crisp-pinch",
      title: "CRISP PINCH",
      titleZh: "脆壳轻捏",
      tagline: "A glossy candy shell over a soft center. Press, pinch, or drag until it cracks into flakes. The inside jiggles, then slowly springs back.",
      taglineZh: "光亮的糖壳包着软芯。按住、捏合或拖动，糖壳会裂成碎片。内馅会晃，再慢慢弹回去。",
      translations: {
        en: { title: "CRISP PINCH", tagline: "A glossy candy shell over a soft center. Press, pinch, or drag until it cracks into flakes. The inside jiggles, then slowly springs back." },
        "zh-CN": { title: "脆壳轻捏", tagline: "光亮的糖壳包着软芯。按住、捏合或拖动，糖壳会裂成碎片。内馅会晃，再慢慢弹回去。" },
        ja: { title: "クリスプピンチ", tagline: "やわらかい中身を包む艶やかな砂糖の殻。押す、つまむ、ドラッグで殻が破片になる。中身は揺れ、ゆっくり戻る。" },
        ko: { title: "크리스프 핀치", tagline: "부드러운 속을 감싼 윤기 나는 설탕 껍질. 누르거나 꼬집거나 끌면 조각으로 갈라집니다. 속은 흔들리다 천천히 돌아옵니다." },
        es: { title: "PELLIZCO CRUJIENTE", tagline: "Una cáscara de caramelo brillante sobre un centro blando. Pulsa, pellizca o arrastra y se parte en escamas. El interior tiembla y vuelve despacio." },
        "pt-BR": { title: "BELISCADA CROCANTE", tagline: "Uma casca de bala brilhante sobre um miolo macio. Aperte, belisque ou arraste e ela racha em lascas. O interior balança e volta devagar." }
      },
      creatorId: "usr-002",
      creatorName: "NightOfSen",
      creatorCountryCode: "CN",
      playType: "single_html",
      category: "CASUAL",
      isAiCreated: true,
      aiTools: ["Three.js r170", "WebAudio"],
      aiPromptNote: "Original candy-shell squish toy. Soft-body deformation, cracking shell, and crackle sounds are written for this page. three.js is MIT and vendored in the game folder. No third-party game code or branded assets.",
      coverImage: "/games/crisp-pinch.jpg",
      accentColor: "#F0C56E",
      status: "published",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5,
      countryPlays: {},
      sandboxUrl: "/arcade/crisp-pinch/index.html",
      securityScore: 100,
      securityVerdict: "SAFE",
      publishedAt: "2026-12-07T01:40:00Z"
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

export function computeDiscoveryScore(game: GameRecord): {
  score: number;
  eligibleForPool: boolean;
  isNewcomer7d: boolean;
} {
  const rc = game.submissionMeta?.reviewChecklist;
  const eligibleForPool = rc?.featuredInPool !== false;
  const publishedMs = Date.parse(game.publishedAt || "");
  const isNewcomer7d =
    Number.isFinite(publishedMs) && Date.now() - publishedMs <= 7 * 24 * 60 * 60 * 1000;

  const originalityScore = typeof rc?.originalityScore === "number" ? rc.originalityScore : 80;
  const ratingNorm = Math.min(5, Math.max(0, game.rating || 4.8)) / 5;
  const completionRate = Math.min(1, 0.55 + Math.min(0.4, (game.plays24h || 0) / 50));
  const favoriteRate = Math.min(1, 0.35 + ((game.rating || 4.8) >= 4.7 ? 0.25 : 0.1));

  const score = Number(
    (
      completionRate * 40 +
      favoriteRate * 25 +
      ratingNorm * 20 +
      (Math.max(0, Math.min(100, originalityScore)) / 100) * 15
    ).toFixed(2)
  );

  return { score, eligibleForPool, isNewcomer7d };
}
