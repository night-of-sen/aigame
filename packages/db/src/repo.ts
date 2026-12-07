import crypto from "crypto";
import postgres from "postgres";
import Redis from "ioredis";
import {
  getDefaultStoreSnapshot,
  readStore,
  writeStore,
  type AuditLogRecord,
  type CloudSaveRecord,
  type CreatorSubmissionMeta,
  type CreatorTrafficStats,
  type GameRecord,
  type GameTranslationEntry,
  type InviteCodeRecord,
  type ReferralEventRecord,
  type ReviewRecord,
  type ScoreRecord,
  type SeoArticleRecord,
  type SeoArticleStatus,
  type SponsorOrderRecord,
  type SponsorSlotRecord,
  type SynthPlayStore,
  type UserRecord
} from "./store";

type SqlClient = ReturnType<typeof postgres>;

let sqlClient: SqlClient | null = null;
let pgReadyPromise: Promise<boolean> | null = null;
let pgAvailable = false;

let redisClient: Redis | null = null;
let redisTried = false;

function getSql(): SqlClient | null {
  const url = process.env.DATABASE_URL;
  if (!url || process.env.NEXT_PHASE === "phase-production-build") return null;
  if (!sqlClient) {
    sqlClient = postgres(url, {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 4
    });
  }
  return sqlClient;
}

function getRedis(): Redis | null {
  const url = process.env.REDIS_URL;
  if (!url || process.env.NEXT_PHASE === "phase-production-build") return null;
  if (!redisTried) {
    redisTried = true;
    try {
      redisClient = new Redis(url, {
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        lazyConnect: true
      });
      redisClient.on("error", () => {
        // Non-fatal: Redis leaderboard cache falls back to PostgreSQL
      });
    } catch {
      redisClient = null;
    }
  }
  return redisClient;
}

async function ensurePgReady(): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  if (pgReadyPromise) return pgReadyPromise;

  pgReadyPromise = (async () => {
    try {
      await sql`
        CREATE TABLE IF NOT EXISTS sp_users (
          id TEXT PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT,
          role TEXT NOT NULL DEFAULT 'player',
          country_code TEXT NOT NULL DEFAULT 'US',
          locale TEXT NOT NULL DEFAULT 'en',
          is_pro_supporter BOOLEAN NOT NULL DEFAULT FALSE,
          is_verified_creator BOOLEAN NOT NULL DEFAULT FALSE,
          status TEXT NOT NULL DEFAULT 'active',
          creator_tip_links JSONB NOT NULL DEFAULT '{}'::jsonb,
          total_plays_earned INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_games (
          id TEXT PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL,
          title_zh TEXT NOT NULL,
          tagline TEXT NOT NULL,
          tagline_zh TEXT NOT NULL,
          creator_id TEXT NOT NULL,
          creator_name TEXT NOT NULL,
          creator_country_code TEXT NOT NULL DEFAULT 'US',
          play_type TEXT NOT NULL DEFAULT 'html5_zip',
          category TEXT NOT NULL DEFAULT 'ARCADE',
          is_ai_created BOOLEAN NOT NULL DEFAULT TRUE,
          ai_tools JSONB NOT NULL DEFAULT '[]'::jsonb,
          ai_prompt_note TEXT NOT NULL DEFAULT '',
          cover_image TEXT NOT NULL,
          accent_color TEXT NOT NULL DEFAULT '#F3FF00',
          status TEXT NOT NULL DEFAULT 'pending_review',
          total_valid_plays BIGINT NOT NULL DEFAULT 0,
          plays_24h INTEGER NOT NULL DEFAULT 0,
          rating DOUBLE PRECISION NOT NULL DEFAULT 4.8,
          country_plays JSONB NOT NULL DEFAULT '{}'::jsonb,
          sandbox_html TEXT,
          sandbox_url TEXT,
          translations JSONB NOT NULL DEFAULT '{}'::jsonb,
          security_score INTEGER NOT NULL DEFAULT 95,
          security_verdict TEXT NOT NULL DEFAULT 'SAFE',
          creator_tip_url TEXT,
          submission_meta JSONB NOT NULL DEFAULT '{}'::jsonb,
          published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`ALTER TABLE sp_games ADD COLUMN IF NOT EXISTS sandbox_url TEXT;`;
      await sql`ALTER TABLE sp_games ADD COLUMN IF NOT EXISTS translations JSONB NOT NULL DEFAULT '{}'::jsonb;`;
      await sql`ALTER TABLE sp_games ADD COLUMN IF NOT EXISTS submission_meta JSONB NOT NULL DEFAULT '{}'::jsonb;`;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_reviews (
          id TEXT PRIMARY KEY,
          game_id TEXT NOT NULL,
          author_name TEXT NOT NULL,
          author_country TEXT NOT NULL DEFAULT 'US',
          rating INTEGER NOT NULL DEFAULT 5,
          gameplay_score INTEGER NOT NULL DEFAULT 5,
          visual_score INTEGER NOT NULL DEFAULT 5,
          ai_score INTEGER NOT NULL DEFAULT 5,
          comment TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_sponsor_slots (
          id TEXT PRIMARY KEY,
          placement TEXT NOT NULL,
          brand_name TEXT NOT NULL,
          tagline TEXT NOT NULL,
          badge_label TEXT NOT NULL,
          target_url TEXT NOT NULL,
          country_code TEXT NOT NULL DEFAULT 'US',
          provider TEXT NOT NULL DEFAULT 'creem',
          monthly_usd INTEGER NOT NULL DEFAULT 35,
          is_active BOOLEAN NOT NULL DEFAULT TRUE,
          click_count INTEGER NOT NULL DEFAULT 0
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_sponsor_orders (
          id TEXT PRIMARY KEY,
          external_ref TEXT,
          payer_name TEXT NOT NULL,
          payer_email TEXT,
          payer_country TEXT NOT NULL DEFAULT 'US',
          provider TEXT NOT NULL,
          tier TEXT NOT NULL,
          amount_usd INTEGER NOT NULL,
          status TEXT NOT NULL DEFAULT 'paid',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`ALTER TABLE sp_sponsor_orders ADD COLUMN IF NOT EXISTS external_ref TEXT;`;
      await sql`ALTER TABLE sp_sponsor_orders ADD COLUMN IF NOT EXISTS payer_email TEXT;`;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_audit_logs (
          id TEXT PRIMARY KEY,
          actor TEXT NOT NULL,
          action TEXT NOT NULL,
          target TEXT NOT NULL,
          detail TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_meta (
          key TEXT PRIMARY KEY,
          value_int INTEGER NOT NULL DEFAULT 0
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_scores (
          id TEXT PRIMARY KEY,
          game_id TEXT NOT NULL,
          user_id TEXT,
          player_name TEXT NOT NULL,
          country_code TEXT NOT NULL DEFAULT 'US',
          score BIGINT NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_sp_scores_game_score ON sp_scores (game_id, score DESC);`;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_cloud_saves (
          user_id TEXT NOT NULL,
          game_id TEXT NOT NULL,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, game_id)
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS seo_articles (
          id TEXT PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          site_id TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'draft',
          title TEXT NOT NULL,
          meta_title TEXT NOT NULL DEFAULT '',
          meta_description TEXT NOT NULL DEFAULT '',
          focus_keyword TEXT NOT NULL DEFAULT '',
          featured_image_url TEXT,
          featured_image_alt TEXT,
          featured_image_credit TEXT,
          content_html TEXT NOT NULL DEFAULT '',
          faq_json JSONB NOT NULL DEFAULT '[]'::jsonb,
          tags_json JSONB NOT NULL DEFAULT '[]'::jsonb,
          published_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_seo_articles_status_published ON seo_articles (status, published_at DESC, created_at DESC);`;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_referrals (
          id TEXT PRIMARY KEY,
          creator_handle TEXT NOT NULL,
          game_id TEXT NOT NULL,
          game_slug TEXT NOT NULL,
          source TEXT NOT NULL DEFAULT 'direct',
          visible_seconds INTEGER NOT NULL DEFAULT 10,
          completed BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_sp_referrals_creator ON sp_referrals (creator_handle, created_at DESC);`;
      await sql`CREATE INDEX IF NOT EXISTS idx_sp_referrals_game ON sp_referrals (game_id, created_at DESC);`;

      await sql`
        CREATE TABLE IF NOT EXISTS sp_invites (
          code TEXT PRIMARY KEY,
          issuer_user_id TEXT NOT NULL,
          issuer_username TEXT NOT NULL,
          used_by_user_id TEXT,
          used_by_username TEXT,
          used_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_sp_invites_issuer ON sp_invites (issuer_user_id);`;

      // Seed once if sp_games is empty
      const existing = await sql<{ count: string }[]>`SELECT COUNT(*)::text AS count FROM sp_games`;
      if (Number(existing[0]?.count || 0) === 0) {
        const seed = getDefaultStoreSnapshot();
        for (const u of seed.users) {
          await sql`
            INSERT INTO sp_users (id, username, email, password_hash, role, country_code, locale, is_pro_supporter, is_verified_creator, status, creator_tip_links, total_plays_earned, created_at)
            VALUES (${u.id}, ${u.username}, ${u.email}, ${u.passwordHash ?? null}, ${u.role}, ${u.countryCode}, ${u.locale}, ${u.isProSupporter}, ${u.isVerifiedCreator}, ${u.status}, ${sql.json(u.creatorTipLinks)}, ${u.totalPlaysEarned}, ${u.createdAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        for (const g of seed.games) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        for (const r of seed.reviews) {
          await sql`
            INSERT INTO sp_reviews (id, game_id, author_name, author_country, rating, gameplay_score, visual_score, ai_score, comment, created_at)
            VALUES (${r.id}, ${r.gameId}, ${r.authorName}, ${r.authorCountry}, ${r.rating}, ${r.gameplayScore}, ${r.visualScore}, ${r.aiScore}, ${r.comment}, ${r.createdAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        for (const s of seed.sponsorSlots) {
          await sql`
            INSERT INTO sp_sponsor_slots (id, placement, brand_name, tagline, badge_label, target_url, country_code, provider, monthly_usd, is_active, click_count)
            VALUES (${s.id}, ${s.placement}, ${s.brandName}, ${s.tagline}, ${s.badgeLabel}, ${s.targetUrl}, ${s.countryCode}, ${s.provider}, ${s.monthlyUsd}, ${s.isActive}, ${s.clickCount})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        for (const o of seed.sponsorOrders) {
          await sql`
            INSERT INTO sp_sponsor_orders (id, payer_name, payer_country, provider, tier, amount_usd, status, created_at)
            VALUES (${o.id}, ${o.payerName}, ${o.payerCountry}, ${o.provider}, ${o.tier}, ${o.amountUsd}, ${o.status}, ${o.createdAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        for (const a of seed.auditLogs) {
          await sql`
            INSERT INTO sp_audit_logs (id, actor, action, target, detail, created_at)
            VALUES (${a.id}, ${a.actor}, ${a.action}, ${a.target}, ${a.detail}, ${a.createdAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('monthly_goal_usd', ${seed.monthlyFundingGoalUsd}) ON CONFLICT (key) DO NOTHING`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('monthly_raised_usd', ${seed.monthlyFundingRaisedUsd}) ON CONFLICT (key) DO NOTHING`;
      }

      // One-time cleanup migration for live production DB: remove initial seeded placeholder metrics/sponsors/reviews
      // while preserving real Google accounts, real uploaded games, and AI translations.
      const cleanedFlag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'cleaned_demo_data_v1'`;
      if (cleanedFlag.length === 0) {
        await sql`
          UPDATE sp_games
          SET total_valid_plays = 0, plays_24h = 0, country_plays = '{}'::jsonb, rating = 5.0
          WHERE id IN ('gm-001', 'gm-002', 'gm-003', 'gm-004', 'gm-005', 'gm-006')
            AND total_valid_plays > 10000
        `;
        await sql`DELETE FROM sp_reviews WHERE id IN ('rev-001', 'rev-002')`;
        await sql`DELETE FROM sp_sponsor_slots WHERE id IN ('sp-01', 'sp-02', 'sp-03', 'sp-04', 'sp-05')`;
        await sql`DELETE FROM sp_sponsor_orders WHERE id IN ('ord-1001', 'ord-1002', 'ord-1003', 'ord-1004', 'ord-1005')`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('monthly_goal_usd', 50) ON CONFLICT (key) DO UPDATE SET value_int = 50`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('monthly_raised_usd', 0) ON CONFLICT (key) DO UPDATE SET value_int = 0`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('cleaned_demo_data_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 2 original playable games migration (idempotent: inserts gm-008..gm-011 if not yet present)
      const wave2Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave2_games_v1'`;
      if (wave2Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave2 = seed.games.filter((g) => ["gm-008", "gm-009", "gm-010", "gm-011"].includes(g.id));
        for (const g of wave2) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO NOTHING
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave2_games_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 3 real 3D WebGL & open-source flagship upgrade migration (idempotent)
      const wave3Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave3_3d_webgl_v1'`;
      if (wave3Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const upgrades = seed.games.filter((g) => ["gm-001", "gm-005", "gm-006"].includes(g.id));
        for (const g of upgrades) {
          await sql`
            UPDATE sp_games
            SET title = ${g.title},
                title_zh = ${g.titleZh},
                tagline = ${g.tagline},
                tagline_zh = ${g.taglineZh},
                ai_tools = ${sql.json(g.aiTools)},
                ai_prompt_note = ${g.aiPromptNote},
                sandbox_url = ${g.sandboxUrl ?? null}
            WHERE id = ${g.id}
          `;
        }
        const wave3 = seed.games.filter((g) => ["gm-012", "gm-013", "gm-014"].includes(g.id));
        for (const g of wave3) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave3_3d_webgl_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 4 cozy Pet the Cat Simulator migration (idempotent)
      const wave4Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave4_pet_the_cat_v1'`;
      if (wave4Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave4 = seed.games.filter((g) => g.id === "gm-015");
        for (const g of wave4) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave4_pet_the_cat_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 5 polished 8-game expansion migration (idempotent: inserts/updates gm-016..gm-023)
      const wave5Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave5_8_games_v1'`;
      if (wave5Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave5Ids = new Set(["gm-016", "gm-017", "gm-018", "gm-019", "gm-020", "gm-021", "gm-022", "gm-023"]);
        const wave5 = seed.games.filter((g) => wave5Ids.has(g.id));
        for (const g of wave5) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave5_8_games_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 6 ultra-lightweight single-file & procedural Three.js 8-game expansion (idempotent)
      const wave6Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave6_threejs_8_v1'`;
      if (wave6Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave6Ids = new Set(["gm-024", "gm-025", "gm-026", "gm-027", "gm-028", "gm-029", "gm-030", "gm-031"]);
        const wave6 = seed.games.filter((g) => wave6Ids.has(g.id));
        for (const g of wave6) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave6_threejs_8_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 7 original 8-genre ultra-lightweight single-file Three.js expansion (idempotent)
      const wave7Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave7_original_8_v1'`;
      if (wave7Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave7Ids = new Set(["gm-032", "gm-033", "gm-034", "gm-035", "gm-036", "gm-037", "gm-038", "gm-039"]);
        const wave7 = seed.games.filter((g) => wave7Ids.has(g.id));
        for (const g of wave7) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave7_original_8_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 8: purr press, daily OCD bench, pebble miner, jelly orchard
      const wave8Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave8_four_minigames_v1'`;
      if (wave8Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave8Ids = new Set(["gm-040", "gm-041", "gm-042", "gm-043"]);
        const wave8 = seed.games.filter((g) => wave8Ids.has(g.id));
        for (const g of wave8) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave8_four_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Wave 9: fiber bench, roost stroke, gravy alley, rink loaf
      const wave9Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave9_four_minigames_v1'`;
      if (wave9Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave9Ids = new Set(["gm-044", "gm-045", "gm-046", "gm-047"]);
        const wave9 = seed.games.filter((g) => wave9Ids.has(g.id));
        for (const g of wave9) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave9_four_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave10Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave10_five_minigames_v1'`;
      if (wave10Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave10Ids = new Set(["gm-048", "gm-049", "gm-050", "gm-051", "gm-052"]);
        const wave10 = seed.games.filter((g) => wave10Ids.has(g.id));
        for (const g of wave10) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave10_five_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave11Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave11_five_minigames_v1'`;
      if (wave11Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave11Ids = new Set(["gm-053", "gm-054", "gm-055", "gm-056", "gm-057"]);
        const wave11 = seed.games.filter((g) => wave11Ids.has(g.id));
        for (const g of wave11) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave11_five_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave12Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave12_five_minigames_v1'`;
      if (wave12Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave12Ids = new Set(["gm-058", "gm-059", "gm-060", "gm-061", "gm-062"]);
        const wave12 = seed.games.filter((g) => wave12Ids.has(g.id));
        for (const g of wave12) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave12_five_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave13Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave13_seventeen_minigames_v1'`;
      if (wave13Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave13Ids = new Set(["gm-063", "gm-064", "gm-065", "gm-066", "gm-067", "gm-068", "gm-069", "gm-070", "gm-071", "gm-072", "gm-073", "gm-074", "gm-075", "gm-076", "gm-077", "gm-078", "gm-079"]);
        const wave13 = seed.games.filter((g) => wave13Ids.has(g.id));
        for (const g of wave13) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave13_seventeen_minigames_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave14Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave14_crowd_of_ages_v1'`;
      if (wave14Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave14Ids = new Set(["gm-080"]);
        const wave14 = seed.games.filter((g) => wave14Ids.has(g.id));
        for (const g of wave14) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave14_crowd_of_ages_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave14v2Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave14_crowd_of_ages_v2'`;
      if (wave14v2Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const crowd = seed.games.find((g) => g.id === "gm-080");
        if (crowd) {
          await sql`
            UPDATE sp_games
            SET sandbox_url = ${crowd.sandboxUrl ?? null},
                cover_image = ${crowd.coverImage},
                accent_color = ${crowd.accentColor}
            WHERE id = 'gm-080'
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave14_crowd_of_ages_v2', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave15Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave15_kindling_hour_v1'`;
      if (wave15Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave15Ids = new Set(["gm-081"]);
        const wave15 = seed.games.filter((g) => wave15Ids.has(g.id));
        for (const g of wave15) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave15_kindling_hour_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const wave16Flag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'seed_wave16_crisp_pinch_v1'`;
      if (wave16Flag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const wave16Ids = new Set(["gm-091"]);
        const wave16 = seed.games.filter((g) => wave16Ids.has(g.id));
        for (const g of wave16) {
          await sql`
            INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, translations, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, security_score, security_verdict, creator_tip_url, published_at)
            VALUES (${g.id}, ${g.slug}, ${g.title}, ${g.titleZh}, ${g.tagline}, ${g.taglineZh}, ${sql.json((g.translations || {}) as unknown as postgres.JSONValue)}, ${g.creatorId}, ${g.creatorName}, ${g.creatorCountryCode}, ${g.playType}, ${g.category}, ${g.isAiCreated}, ${sql.json(g.aiTools)}, ${g.aiPromptNote}, ${g.coverImage}, ${g.accentColor}, ${g.status}, ${g.totalValidPlays}, ${g.plays24h}, ${g.rating}, ${sql.json(g.countryPlays)}, ${g.sandboxHtml ?? null}, ${g.sandboxUrl ?? null}, ${g.securityScore}, ${g.securityVerdict}, ${g.creatorTipUrl ?? null}, ${g.publishedAt})
            ON CONFLICT (id) DO UPDATE SET
              sandbox_url = EXCLUDED.sandbox_url,
              cover_image = EXCLUDED.cover_image,
              title = EXCLUDED.title,
              title_zh = EXCLUDED.title_zh,
              tagline = EXCLUDED.tagline,
              tagline_zh = EXCLUDED.tagline_zh,
              translations = EXCLUDED.translations,
              category = EXCLUDED.category,
              status = EXCLUDED.status,
              play_type = EXCLUDED.play_type,
              ai_tools = EXCLUDED.ai_tools,
              ai_prompt_note = EXCLUDED.ai_prompt_note
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('seed_wave16_crisp_pinch_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const prepQuakeFlag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'prep_archive_crashing_quakedrome_v1'`;
      if (prepQuakeFlag.length === 0) {
        await sql`UPDATE sp_games SET status = 'draft' WHERE id = 'gm-013'`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('prep_archive_crashing_quakedrome_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      const qaFaultyFlag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'qa_archive_faulty_games_v1'`;
      if (qaFaultyFlag.length === 0) {
        await sql`UPDATE sp_games SET status = 'draft' WHERE id IN ('gm-016', 'gm-018')`;
        const seed = getDefaultStoreSnapshot();
        const deepGarden = seed.games.find((g) => g.id === "gm-050");
        if (deepGarden?.submissionMeta) {
          await sql`
            UPDATE sp_games
            SET submission_meta = ${sql.json(deepGarden.submissionMeta as unknown as postgres.JSONValue)}
            WHERE id = 'gm-050'
          `;
        }
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('qa_archive_faulty_games_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      // Curation pass: upgrade gm-015 to 3D Volumetric Shell-Fur & archive low-visual prototype games to draft
      const curateFlag = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'curate_3d_fur_and_archive_prototypes_v1'`;
      if (curateFlag.length === 0) {
        const seed = getDefaultStoreSnapshot();
        const cat = seed.games.find((g) => g.id === "gm-015");
        if (cat) {
          await sql`
            UPDATE sp_games
            SET title = ${cat.title},
                title_zh = ${cat.titleZh},
                tagline = ${cat.tagline},
                tagline_zh = ${cat.taglineZh},
                translations = ${sql.json((cat.translations || {}) as unknown as postgres.JSONValue)},
                play_type = ${cat.playType},
                ai_tools = ${sql.json(cat.aiTools)},
                ai_prompt_note = ${cat.aiPromptNote},
                accent_color = ${cat.accentColor},
                published_at = ${cat.publishedAt}
            WHERE id = 'gm-015'
          `;
        }
        const archivedIds = [
          "gm-002", "gm-003", "gm-004",
          "gm-008", "gm-009", "gm-010", "gm-011",
          "gm-025", "gm-026",
          "gm-032", "gm-033", "gm-034", "gm-035", "gm-036", "gm-037", "gm-038", "gm-039"
        ];
        await sql`UPDATE sp_games SET status = 'draft' WHERE id = ANY(${archivedIds})`;
        await sql`INSERT INTO sp_meta (key, value_int) VALUES ('curate_3d_fur_and_archive_prototypes_v1', 1) ON CONFLICT (key) DO UPDATE SET value_int = 1`;
      }

      pgAvailable = true;
      return true;
    } catch {
      pgAvailable = false;
      pgReadyPromise = null;
      return false;
    }
  })();

  return pgReadyPromise;
}

export async function recordPlayInRedis(gameId: string, playerCountry: string, creatorCountry: string) {
  const redis = getRedis();
  if (!redis) return;
  try {
    if (redis.status === "wait") await redis.connect();
    await Promise.all([
      redis.zincrby("rank:global:plays", 1, gameId),
      redis.zincrby(`rank:country:play:${playerCountry}`, 1, gameId),
      redis.zincrby("rank:country:creator_power", 1, creatorCountry)
    ]);
  } catch {
    // Best-effort cache sync
  }
}

export async function getStorageEngineInfo(): Promise<{ pg: boolean; redis: boolean }> {
  const pg = await ensurePgReady();
  let redisOk = false;
  const redis = getRedis();
  if (redis) {
    try {
      if (redis.status === "wait") await redis.connect();
      redisOk = (await redis.ping()) === "PONG";
    } catch {
      redisOk = false;
    }
  }
  return { pg, redis: redisOk };
}

function mapGameRow(g: Record<string, unknown>): GameRecord {
  return {
    id: String(g.id),
    slug: String(g.slug),
    title: String(g.title),
    titleZh: String(g.title_zh),
    tagline: String(g.tagline),
    taglineZh: String(g.tagline_zh),
    translations: (g.translations && typeof g.translations === "object"
      ? g.translations
      : undefined) as Record<string, GameTranslationEntry> | undefined,
    creatorId: String(g.creator_id),
    creatorName: String(g.creator_name),
    creatorCountryCode: String(g.creator_country_code),
    playType: g.play_type as GameRecord["playType"],
    category: String(g.category),
    isAiCreated: Boolean(g.is_ai_created),
    aiTools: Array.isArray(g.ai_tools) ? g.ai_tools.map(String) : [],
    aiPromptNote: String(g.ai_prompt_note || ""),
    coverImage: String(g.cover_image),
    accentColor: String(g.accent_color || "#F3FF00"),
    status: g.status as GameRecord["status"],
    totalValidPlays: Number(g.total_valid_plays || 0),
    plays24h: Number(g.plays_24h || 0),
    rating: Number(g.rating || 4.8),
    countryPlays: (g.country_plays || {}) as Record<string, number>,
    sandboxHtml: g.sandbox_html ? String(g.sandbox_html) : undefined,
    sandboxUrl: g.sandbox_url ? String(g.sandbox_url) : undefined,
    securityScore: Number(g.security_score || 95),
    securityVerdict: (g.security_verdict || "SAFE") as GameRecord["securityVerdict"],
    creatorTipUrl: g.creator_tip_url ? String(g.creator_tip_url) : undefined,
    submissionMeta:
      g.submission_meta && typeof g.submission_meta === "object" && Object.keys(g.submission_meta as object).length > 0
        ? (g.submission_meta as GameRecord["submissionMeta"])
        : undefined,
    publishedAt: new Date(String(g.published_at)).toISOString()
  };
}

export async function loadFullStore(): Promise<SynthPlayStore> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    return readStore();
  }

  const [usersRows, gamesRows, reviewsRows, slotsRows, ordersRows, logsRows, metaRows] = await Promise.all([
    sql`SELECT * FROM sp_users ORDER BY created_at DESC`,
    sql`SELECT * FROM sp_games ORDER BY published_at DESC`,
    sql`SELECT * FROM sp_reviews ORDER BY created_at DESC`,
    sql`SELECT * FROM sp_sponsor_slots`,
    sql`SELECT * FROM sp_sponsor_orders ORDER BY created_at DESC`,
    sql`SELECT * FROM sp_audit_logs ORDER BY created_at DESC LIMIT 100`,
    sql`SELECT * FROM sp_meta`
  ]);

  const metaMap = new Map(metaRows.map((m) => [String(m.key), Number(m.value_int)]));

  return {
    monthlyFundingGoalUsd: metaMap.get("monthly_goal_usd") ?? 500,
    monthlyFundingRaisedUsd: metaMap.get("monthly_raised_usd") ?? 394,
    users: usersRows.map((u) => ({
      id: String(u.id),
      username: String(u.username),
      email: String(u.email),
      passwordHash: u.password_hash ? String(u.password_hash) : undefined,
      role: u.role as UserRecord["role"],
      countryCode: String(u.country_code),
      locale: String(u.locale),
      isProSupporter: Boolean(u.is_pro_supporter),
      isVerifiedCreator: Boolean(u.is_verified_creator),
      status: u.status as UserRecord["status"],
      creatorTipLinks: (u.creator_tip_links || {}) as UserRecord["creatorTipLinks"],
      totalPlaysEarned: Number(u.total_plays_earned || 0),
      createdAt: new Date(u.created_at).toISOString()
    })),
    games: gamesRows.map((g) => mapGameRow(g as unknown as Record<string, unknown>)),
    reviews: reviewsRows.map((r) => ({
      id: String(r.id),
      gameId: String(r.game_id),
      authorName: String(r.author_name),
      authorCountry: String(r.author_country),
      rating: Number(r.rating),
      gameplayScore: Number(r.gameplay_score),
      visualScore: Number(r.visual_score),
      aiScore: Number(r.ai_score),
      comment: String(r.comment),
      createdAt: new Date(r.created_at).toISOString()
    })),
    sponsorSlots: slotsRows.map((s) => ({
      id: String(s.id),
      placement: s.placement as SponsorSlotRecord["placement"],
      brandName: String(s.brand_name),
      tagline: String(s.tagline),
      badgeLabel: String(s.badge_label),
      targetUrl: String(s.target_url),
      countryCode: String(s.country_code),
      provider: s.provider as SponsorSlotRecord["provider"],
      monthlyUsd: Number(s.monthly_usd),
      isActive: Boolean(s.is_active),
      clickCount: Number(s.click_count)
    })),
    sponsorOrders: ordersRows.map((o) => ({
      id: String(o.id),
      externalRef: o.external_ref ? String(o.external_ref) : undefined,
      payerName: String(o.payer_name),
      payerEmail: o.payer_email ? String(o.payer_email) : undefined,
      payerCountry: String(o.payer_country),
      provider: o.provider as SponsorOrderRecord["provider"],
      tier: o.tier as SponsorOrderRecord["tier"],
      amountUsd: Number(o.amount_usd),
      status: o.status as SponsorOrderRecord["status"],
      createdAt: new Date(o.created_at).toISOString()
    })),
    auditLogs: logsRows.map((a) => ({
      id: String(a.id),
      actor: String(a.actor),
      action: String(a.action),
      target: String(a.target),
      detail: String(a.detail),
      createdAt: new Date(a.created_at).toISOString()
    }))
  };
}

export async function createUserRecord(user: UserRecord): Promise<UserRecord> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    store.users.unshift(user);
    writeStore(store);
    return user;
  }

  await sql`
    INSERT INTO sp_users (id, username, email, password_hash, role, country_code, locale, is_pro_supporter, is_verified_creator, status, creator_tip_links, total_plays_earned, created_at)
    VALUES (${user.id}, ${user.username}, ${user.email}, ${user.passwordHash ?? null}, ${user.role}, ${user.countryCode}, ${user.locale}, ${user.isProSupporter}, ${user.isVerifiedCreator}, ${user.status}, ${sql.json(user.creatorTipLinks)}, ${user.totalPlaysEarned}, ${user.createdAt})
  `;
  return user;
}

export async function updateUserRecord(
  userId: string,
  patch: Partial<Pick<UserRecord, "countryCode" | "creatorTipLinks" | "status" | "isVerifiedCreator" | "isProSupporter">>
): Promise<UserRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const user = store.users.find((u) => u.id === userId);
    if (!user) return null;
    if (patch.countryCode !== undefined) user.countryCode = patch.countryCode;
    if (patch.creatorTipLinks !== undefined) user.creatorTipLinks = patch.creatorTipLinks;
    if (patch.status !== undefined) user.status = patch.status;
    if (patch.isVerifiedCreator !== undefined) user.isVerifiedCreator = patch.isVerifiedCreator;
    if (patch.isProSupporter !== undefined) user.isProSupporter = patch.isProSupporter;
    writeStore(store);
    return user;
  }

  const store = await loadFullStore();
  const existing = store.users.find((u) => u.id === userId);
  if (!existing) return null;
  const next: UserRecord = { ...existing, ...patch };
  await sql`
    UPDATE sp_users
    SET country_code = ${next.countryCode},
        creator_tip_links = ${sql.json(next.creatorTipLinks)},
        status = ${next.status},
        is_verified_creator = ${next.isVerifiedCreator},
        is_pro_supporter = ${next.isProSupporter}
    WHERE id = ${userId}
  `;
  return next;
}

export async function createGameRecord(game: GameRecord): Promise<GameRecord> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    store.games.unshift(game);
    writeStore(store);
    return game;
  }

  await sql`
    INSERT INTO sp_games (id, slug, title, title_zh, tagline, tagline_zh, creator_id, creator_name, creator_country_code, play_type, category, is_ai_created, ai_tools, ai_prompt_note, cover_image, accent_color, status, total_valid_plays, plays_24h, rating, country_plays, sandbox_html, sandbox_url, translations, security_score, security_verdict, creator_tip_url, submission_meta, published_at)
    VALUES (${game.id}, ${game.slug}, ${game.title}, ${game.titleZh}, ${game.tagline}, ${game.taglineZh}, ${game.creatorId}, ${game.creatorName}, ${game.creatorCountryCode}, ${game.playType}, ${game.category}, ${game.isAiCreated}, ${sql.json(game.aiTools)}, ${game.aiPromptNote}, ${game.coverImage}, ${game.accentColor}, ${game.status}, ${game.totalValidPlays}, ${game.plays24h}, ${game.rating}, ${sql.json(game.countryPlays)}, ${game.sandboxHtml ?? null}, ${game.sandboxUrl ?? null}, ${sql.json((game.translations ?? {}) as unknown as postgres.JSONValue)}, ${game.securityScore}, ${game.securityVerdict}, ${game.creatorTipUrl ?? null}, ${sql.json((game.submissionMeta ?? {}) as unknown as postgres.JSONValue)}, ${game.publishedAt})
  `;
  return game;
}

export async function updateGameTranslations(
  gameId: string,
  translations: Record<string, GameTranslationEntry>
): Promise<GameRecord | null> {
  const zh = translations["zh-CN"];
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const g = store.games.find((x) => x.id === gameId);
    if (!g) return null;
    g.translations = { ...(g.translations || {}), ...translations };
    if (zh?.title) g.titleZh = zh.title;
    if (zh?.tagline) g.taglineZh = zh.tagline;
    writeStore(store);
    return g;
  }

  const store = await loadFullStore();
  const g = store.games.find((x) => x.id === gameId);
  if (!g) return null;
  const merged = { ...(g.translations || {}), ...translations };
  const nextTitleZh = zh?.title || g.titleZh;
  const nextTaglineZh = zh?.tagline || g.taglineZh;
  await sql`
    UPDATE sp_games
    SET translations = ${sql.json(merged as unknown as postgres.JSONValue)},
        title_zh = ${nextTitleZh},
        tagline_zh = ${nextTaglineZh}
    WHERE id = ${gameId}
  `;
  return { ...g, translations: merged, titleZh: nextTitleZh, taglineZh: nextTaglineZh };
}

export async function updateGameStatus(gameId: string, status: GameRecord["status"]): Promise<GameRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const g = store.games.find((x) => x.id === gameId);
    if (!g) return null;
    g.status = status;
    writeStore(store);
    return g;
  }

  const store = await loadFullStore();
  const g = store.games.find((x) => x.id === gameId);
  if (!g) return null;
  await sql`UPDATE sp_games SET status = ${status} WHERE id = ${gameId}`;
  return { ...g, status };
}

export async function submitGameReview(
  gameId: string,
  status: GameRecord["status"],
  reviewChecklist: NonNullable<CreatorSubmissionMeta["reviewChecklist"]>
): Promise<GameRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const g = store.games.find((x) => x.id === gameId);
    if (!g) return null;
    g.status = status;
    const nextMeta: CreatorSubmissionMeta = {
      ...(g.submissionMeta || {}),
      reviewChecklist: {
        ...(g.submissionMeta?.reviewChecklist || {}),
        ...reviewChecklist
      }
    };
    g.submissionMeta = nextMeta;
    writeStore(store);
    return g;
  }

  const store = await loadFullStore();
  const g = store.games.find((x) => x.id === gameId);
  if (!g) return null;

  const existingMetaRows = await sql<{ submission_meta: Record<string, unknown> | null }[]>`
    SELECT submission_meta FROM sp_games WHERE id = ${gameId} LIMIT 1
  `;
  const baseMeta =
    existingMetaRows[0]?.submission_meta && typeof existingMetaRows[0].submission_meta === "object"
      ? (existingMetaRows[0].submission_meta as CreatorSubmissionMeta)
      : g.submissionMeta || {};

  const nextMeta: CreatorSubmissionMeta = {
    ...baseMeta,
    reviewChecklist: {
      ...(baseMeta.reviewChecklist || {}),
      ...reviewChecklist
    }
  };

  await sql`
    UPDATE sp_games
    SET status = ${status},
        submission_meta = ${sql.json(nextMeta as unknown as postgres.JSONValue)}
    WHERE id = ${gameId}
  `;
  return { ...g, status, submissionMeta: nextMeta };
}

export async function incrementGamePlay(gameId: string, playerCountry: string): Promise<GameRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const g = store.games.find((x) => x.id === gameId);
    if (!g) return null;
    g.totalValidPlays += 1;
    g.plays24h += 1;
    g.countryPlays[playerCountry] = (g.countryPlays[playerCountry] ?? 0) + 1;
    writeStore(store);
    await recordPlayInRedis(gameId, playerCountry, g.creatorCountryCode);
    return g;
  }

  const rows = await sql<Record<string, unknown>[]>`
    UPDATE sp_games
    SET total_valid_plays = total_valid_plays + 1,
        plays_24h = plays_24h + 1,
        country_plays = jsonb_set(
          COALESCE(country_plays, '{}'::jsonb),
          ARRAY[${playerCountry}],
          to_jsonb(COALESCE((country_plays->>${playerCountry})::int, 0) + 1),
          true
        )
    WHERE id = ${gameId}
    RETURNING *
  `;
  if (rows.length === 0) return null;
  const updated = mapGameRow(rows[0]);
  await recordPlayInRedis(gameId, playerCountry, updated.creatorCountryCode);
  return updated;
}

export async function addReviewRecord(review: ReviewRecord): Promise<ReviewRecord> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    store.reviews.unshift(review);
    const gameReviews = store.reviews.filter((r) => r.gameId === review.gameId);
    const g = store.games.find((x) => x.id === review.gameId);
    if (g && gameReviews.length > 0) {
      g.rating = Number((gameReviews.reduce((a, b) => a + b.rating, 0) / gameReviews.length).toFixed(2));
    }
    writeStore(store);
    return review;
  }

  await sql`
    INSERT INTO sp_reviews (id, game_id, author_name, author_country, rating, gameplay_score, visual_score, ai_score, comment, created_at)
    VALUES (${review.id}, ${review.gameId}, ${review.authorName}, ${review.authorCountry}, ${review.rating}, ${review.gameplayScore}, ${review.visualScore}, ${review.aiScore}, ${review.comment}, ${review.createdAt})
  `;
  const avgRows = await sql<{ avg: string }[]>`SELECT AVG(rating)::text AS avg FROM sp_reviews WHERE game_id = ${review.gameId}`;
  const newAvg = Number(Number(avgRows[0]?.avg || 5).toFixed(2));
  await sql`UPDATE sp_games SET rating = ${newAvg} WHERE id = ${review.gameId}`;
  return review;
}

export async function createSponsorOrderAndSlot(
  order: SponsorOrderRecord,
  slot?: SponsorSlotRecord
): Promise<{ raisedUsd: number; duplicate?: boolean; upgradedUserId?: string }> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    if (order.externalRef && store.sponsorOrders.some((o) => o.externalRef === order.externalRef)) {
      return { raisedUsd: store.monthlyFundingRaisedUsd, duplicate: true };
    }
    store.sponsorOrders.unshift(order);
    store.monthlyFundingRaisedUsd += order.amountUsd;
    if (slot) store.sponsorSlots.unshift(slot);
    let upgradedUserId: string | undefined;
    if (order.payerEmail) {
      const targetEmail = order.payerEmail.toLowerCase();
      const user = store.users.find((u) => u.email.toLowerCase() === targetEmail);
      if (user) {
        user.isProSupporter = true;
        upgradedUserId = user.id;
      }
    }
    writeStore(store);
    return { raisedUsd: store.monthlyFundingRaisedUsd, upgradedUserId };
  }

  if (order.externalRef) {
    const existing = await sql<{ id: string }[]>`
      SELECT id FROM sp_sponsor_orders WHERE external_ref = ${order.externalRef} LIMIT 1
    `;
    if (existing.length > 0) {
      const rows = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'monthly_raised_usd'`;
      return { raisedUsd: Number(rows[0]?.value_int || 394), duplicate: true };
    }
  }

  await sql`
    INSERT INTO sp_sponsor_orders (id, external_ref, payer_name, payer_email, payer_country, provider, tier, amount_usd, status, created_at)
    VALUES (${order.id}, ${order.externalRef ?? null}, ${order.payerName}, ${order.payerEmail ?? null}, ${order.payerCountry}, ${order.provider}, ${order.tier}, ${order.amountUsd}, ${order.status}, ${order.createdAt})
  `;
  if (slot) {
    await sql`
      INSERT INTO sp_sponsor_slots (id, placement, brand_name, tagline, badge_label, target_url, country_code, provider, monthly_usd, is_active, click_count)
      VALUES (${slot.id}, ${slot.placement}, ${slot.brandName}, ${slot.tagline}, ${slot.badgeLabel}, ${slot.targetUrl}, ${slot.countryCode}, ${slot.provider}, ${slot.monthlyUsd}, ${slot.isActive}, ${slot.clickCount})
    `;
  }
  let upgradedUserId: string | undefined;
  if (order.payerEmail) {
    const upgraded = await sql<{ id: string }[]>`
      UPDATE sp_users
      SET is_pro_supporter = TRUE
      WHERE LOWER(email) = LOWER(${order.payerEmail})
      RETURNING id
    `;
    upgradedUserId = upgraded[0]?.id ? String(upgraded[0].id) : undefined;
  }
  await sql`UPDATE sp_meta SET value_int = value_int + ${order.amountUsd} WHERE key = 'monthly_raised_usd'`;
  const rows = await sql<{ value_int: number }[]>`SELECT value_int FROM sp_meta WHERE key = 'monthly_raised_usd'`;
  return { raisedUsd: Number(rows[0]?.value_int || 394), upgradedUserId };
}

export async function toggleSponsorSlotRecord(slotId: string): Promise<SponsorSlotRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const s = store.sponsorSlots.find((x) => x.id === slotId);
    if (!s) return null;
    s.isActive = !s.isActive;
    writeStore(store);
    return s;
  }

  const store = await loadFullStore();
  const s = store.sponsorSlots.find((x) => x.id === slotId);
  if (!s) return null;
  const nextActive = !s.isActive;
  await sql`UPDATE sp_sponsor_slots SET is_active = ${nextActive} WHERE id = ${slotId}`;
  return { ...s, isActive: nextActive };
}

export async function appendAuditLog(log: AuditLogRecord): Promise<void> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    store.auditLogs.unshift(log);
    writeStore(store);
    return;
  }

  await sql`
    INSERT INTO sp_audit_logs (id, actor, action, target, detail, created_at)
    VALUES (${log.id}, ${log.actor}, ${log.action}, ${log.target}, ${log.detail}, ${log.createdAt})
  `;
}

export function isPostgresActive(): boolean {
  return pgAvailable;
}

export async function submitGameScore(record: ScoreRecord): Promise<{ saved: boolean; personalBest: number }> {
  const cleanScore = Math.max(0, Math.min(999_999_999, Math.round(record.score)));
  const ok = await ensurePgReady();
  const sql = getSql();

  const syncRedisScore = async () => {
    const redis = getRedis();
    if (!redis) return;
    try {
      if (redis.status === "wait") await redis.connect();
      await redis.zadd(`scores:game:${record.gameId}`, "GT", cleanScore, `${record.playerName}|${record.countryCode}`);
    } catch {
      // Best-effort cache sync
    }
  };

  if (!ok || !sql) {
    const store = readStore();
    const list = store.scores || [];
    if (!record.userId) {
      const ownedByRegisteredUser = store.users.some(
        (u) => u.username.toLowerCase() === record.playerName.toLowerCase()
      );
      const existingOwnedRow = list.some(
        (s) => s.gameId === record.gameId && Boolean(s.userId) && s.playerName.toLowerCase() === record.playerName.toLowerCase()
      );
      if (ownedByRegisteredUser || existingOwnedRow) {
        return { saved: false, personalBest: 0 };
      }
    }

    const existing = record.userId
      ? list.find((s) => s.gameId === record.gameId && s.userId === record.userId)
      : list.find(
          (s) =>
            s.gameId === record.gameId &&
            !s.userId &&
            s.playerName.toLowerCase() === record.playerName.toLowerCase()
        );
    if (existing) {
      if (cleanScore > existing.score) {
        existing.score = cleanScore;
        existing.countryCode = record.countryCode;
        existing.createdAt = record.createdAt;
        store.scores = list;
        writeStore(store);
        await syncRedisScore();
        return { saved: true, personalBest: cleanScore };
      }
      return { saved: false, personalBest: existing.score };
    }
    list.push({ ...record, score: cleanScore });
    store.scores = list;
    writeStore(store);
    await syncRedisScore();
    return { saved: true, personalBest: cleanScore };
  }

  if (record.userId) {
    const existing = await sql<{ id: string; score: string }[]>`
      SELECT id, score::text AS score FROM sp_scores
      WHERE game_id = ${record.gameId} AND user_id = ${record.userId}
      LIMIT 1
    `;
    if (existing.length > 0) {
      const prev = Number(existing[0].score || 0);
      if (cleanScore > prev) {
        await sql`
          UPDATE sp_scores
          SET score = ${cleanScore}, player_name = ${record.playerName}, country_code = ${record.countryCode}, created_at = ${record.createdAt}
          WHERE id = ${existing[0].id}
        `;
        await syncRedisScore();
        return { saved: true, personalBest: cleanScore };
      }
      return { saved: false, personalBest: prev };
    }
  } else {
    const registeredOwners = await sql<{ id: string }[]>`
      SELECT id FROM sp_users WHERE LOWER(username) = LOWER(${record.playerName}) LIMIT 1
    `;
    if (registeredOwners.length > 0) {
      return { saved: false, personalBest: 0 };
    }
    const existing = await sql<{ id: string; score: string; user_id: string | null }[]>`
      SELECT id, score::text AS score, user_id FROM sp_scores
      WHERE game_id = ${record.gameId} AND LOWER(player_name) = LOWER(${record.playerName})
      LIMIT 1
    `;
    if (existing.length > 0) {
      if (existing[0].user_id) {
        return { saved: false, personalBest: 0 };
      }
      const prev = Number(existing[0].score || 0);
      if (cleanScore > prev) {
        await sql`
          UPDATE sp_scores
          SET score = ${cleanScore}, country_code = ${record.countryCode}, created_at = ${record.createdAt}
          WHERE id = ${existing[0].id}
        `;
        await syncRedisScore();
        return { saved: true, personalBest: cleanScore };
      }
      return { saved: false, personalBest: prev };
    }
  }

  await sql`
    INSERT INTO sp_scores (id, game_id, user_id, player_name, country_code, score, created_at)
    VALUES (${record.id}, ${record.gameId}, ${record.userId ?? null}, ${record.playerName}, ${record.countryCode}, ${cleanScore}, ${record.createdAt})
  `;
  await syncRedisScore();
  return { saved: true, personalBest: cleanScore };
}

export async function getGameHighScores(gameId: string, limit = 15): Promise<ScoreRecord[]> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    return (store.scores || [])
      .filter((s) => s.gameId === gameId)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  const rows = await sql`
    SELECT id, game_id, user_id, player_name, country_code, score, created_at
    FROM sp_scores
    WHERE game_id = ${gameId}
    ORDER BY score DESC, created_at ASC
    LIMIT ${limit}
  `;

  return rows.map((r) => ({
    id: String(r.id),
    gameId: String(r.game_id),
    userId: r.user_id ? String(r.user_id) : undefined,
    playerName: String(r.player_name),
    countryCode: String(r.country_code),
    score: Number(r.score || 0),
    createdAt: new Date(r.created_at).toISOString()
  }));
}

export async function saveCloudGameState(
  userId: string,
  gameId: string,
  payload: Record<string, unknown>
): Promise<CloudSaveRecord> {
  const updatedAt = new Date().toISOString();
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const saves = store.cloudSaves || [];
    const idx = saves.findIndex((s) => s.userId === userId && s.gameId === gameId);
    const entry: CloudSaveRecord = { userId, gameId, payload, updatedAt };
    if (idx >= 0) saves[idx] = entry;
    else saves.push(entry);
    store.cloudSaves = saves;
    writeStore(store);
    return entry;
  }

  await sql`
    INSERT INTO sp_cloud_saves (user_id, game_id, payload, updated_at)
    VALUES (${userId}, ${gameId}, ${sql.json(payload as unknown as postgres.JSONValue)}, ${updatedAt})
    ON CONFLICT (user_id, game_id)
    DO UPDATE SET payload = EXCLUDED.payload, updated_at = EXCLUDED.updated_at
  `;
  return { userId, gameId, payload, updatedAt };
}

export async function loadCloudGameState(userId: string, gameId: string): Promise<CloudSaveRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    return (store.cloudSaves || []).find((s) => s.userId === userId && s.gameId === gameId) || null;
  }

  const rows = await sql`
    SELECT user_id, game_id, payload, updated_at
    FROM sp_cloud_saves
    WHERE user_id = ${userId} AND game_id = ${gameId}
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return {
    userId: String(rows[0].user_id),
    gameId: String(rows[0].game_id),
    payload: (rows[0].payload || {}) as Record<string, unknown>,
    updatedAt: new Date(rows[0].updated_at).toISOString()
  };
}

export interface SeoArticleUpsertInput {
  siteId: string;
  status: SeoArticleStatus;
  title: string;
  slug: string;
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
}

function mapSeoArticleRow(r: Record<string, unknown>): SeoArticleRecord {
  return {
    id: String(r.id),
    slug: String(r.slug),
    siteId: String(r.site_id || ""),
    status: r.status === "publish" ? "publish" : "draft",
    title: String(r.title || ""),
    metaTitle: String(r.meta_title || ""),
    metaDescription: String(r.meta_description || ""),
    focusKeyword: String(r.focus_keyword || ""),
    featuredImageUrl: r.featured_image_url ? String(r.featured_image_url) : null,
    featuredImageAlt: r.featured_image_alt ? String(r.featured_image_alt) : null,
    featuredImageCredit: r.featured_image_credit ? String(r.featured_image_credit) : null,
    contentHtml: String(r.content_html || ""),
    faqJson: Array.isArray(r.faq_json) ? (r.faq_json as unknown[]) : [],
    tagsJson: Array.isArray(r.tags_json) ? (r.tags_json as unknown[]).map(String) : [],
    publishedAt: r.published_at ? new Date(String(r.published_at)).toISOString() : null,
    createdAt: new Date(String(r.created_at || new Date().toISOString())).toISOString(),
    updatedAt: new Date(String(r.updated_at || new Date().toISOString())).toISOString()
  };
}

export async function upsertSeoArticle(input: SeoArticleUpsertInput): Promise<SeoArticleRecord> {
  const now = new Date().toISOString();
  const normalizedPublishedAt =
    input.publishedAt && !Number.isNaN(Date.parse(input.publishedAt))
      ? new Date(input.publishedAt).toISOString()
      : input.status === "publish"
        ? now
        : null;
  const generatedId = `seo_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;

  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const list = store.seoArticles || [];
    const idx = list.findIndex((a) => a.slug === input.slug);
    if (idx >= 0) {
      const existing = list[idx];
      const updated: SeoArticleRecord = {
        ...existing,
        siteId: input.siteId,
        status: input.status,
        title: input.title,
        metaTitle: input.metaTitle,
        metaDescription: input.metaDescription,
        focusKeyword: input.focusKeyword,
        featuredImageUrl: input.featuredImageUrl,
        featuredImageAlt: input.featuredImageAlt,
        featuredImageCredit: input.featuredImageCredit ?? null,
        contentHtml: input.contentHtml,
        faqJson: input.faqJson,
        tagsJson: input.tagsJson,
        publishedAt: normalizedPublishedAt ?? existing.publishedAt,
        updatedAt: now
      };
      list[idx] = updated;
      store.seoArticles = list;
      writeStore(store);
      return updated;
    }
    const created: SeoArticleRecord = {
      id: generatedId,
      slug: input.slug,
      siteId: input.siteId,
      status: input.status,
      title: input.title,
      metaTitle: input.metaTitle,
      metaDescription: input.metaDescription,
      focusKeyword: input.focusKeyword,
      featuredImageUrl: input.featuredImageUrl,
      featuredImageAlt: input.featuredImageAlt,
      featuredImageCredit: input.featuredImageCredit ?? null,
      contentHtml: input.contentHtml,
      faqJson: input.faqJson,
      tagsJson: input.tagsJson,
      publishedAt: normalizedPublishedAt,
      createdAt: now,
      updatedAt: now
    };
    list.unshift(created);
    store.seoArticles = list;
    writeStore(store);
    return created;
  }

  const rows = await sql`
    INSERT INTO seo_articles (
      id, slug, site_id, status, title, meta_title, meta_description, focus_keyword,
      featured_image_url, featured_image_alt, featured_image_credit,
      content_html, faq_json, tags_json, published_at, created_at, updated_at
    )
    VALUES (
      ${generatedId},
      ${input.slug},
      ${input.siteId},
      ${input.status},
      ${input.title},
      ${input.metaTitle},
      ${input.metaDescription},
      ${input.focusKeyword},
      ${input.featuredImageUrl},
      ${input.featuredImageAlt},
      ${input.featuredImageCredit ?? null},
      ${input.contentHtml},
      ${sql.json(input.faqJson as unknown as postgres.JSONValue)},
      ${sql.json(input.tagsJson as unknown as postgres.JSONValue)},
      ${normalizedPublishedAt},
      ${now},
      ${now}
    )
    ON CONFLICT (slug) DO UPDATE SET
      site_id = EXCLUDED.site_id,
      status = EXCLUDED.status,
      title = EXCLUDED.title,
      meta_title = EXCLUDED.meta_title,
      meta_description = EXCLUDED.meta_description,
      focus_keyword = EXCLUDED.focus_keyword,
      featured_image_url = EXCLUDED.featured_image_url,
      featured_image_alt = EXCLUDED.featured_image_alt,
      featured_image_credit = EXCLUDED.featured_image_credit,
      content_html = EXCLUDED.content_html,
      faq_json = EXCLUDED.faq_json,
      tags_json = EXCLUDED.tags_json,
      published_at = COALESCE(EXCLUDED.published_at, seo_articles.published_at),
      updated_at = EXCLUDED.updated_at
    RETURNING *
  `;
  return mapSeoArticleRow(rows[0] as unknown as Record<string, unknown>);
}

export async function listPublishedSeoArticles(options?: {
  page?: number;
  pageSize?: number;
}): Promise<{
  items: SeoArticleRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  const page = Math.max(1, Math.floor(options?.page || 1));
  const pageSize = Math.max(1, Math.min(50, Math.floor(options?.pageSize || 12)));
  const offset = (page - 1) * pageSize;

  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    const published = (store.seoArticles || [])
      .filter((a) => a.status === "publish")
      .sort((a, b) => Date.parse(b.publishedAt || b.createdAt) - Date.parse(a.publishedAt || a.createdAt));
    const total = published.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    return {
      items: published.slice(offset, offset + pageSize),
      total,
      page,
      pageSize,
      totalPages
    };
  }

  const [countRows, rows] = await Promise.all([
    sql<{ count: string }[]>`SELECT COUNT(*)::text AS count FROM seo_articles WHERE status = 'publish'`,
    sql`
      SELECT *
      FROM seo_articles
      WHERE status = 'publish'
      ORDER BY COALESCE(published_at, created_at) DESC, created_at DESC
      LIMIT ${pageSize} OFFSET ${offset}
    `
  ]);
  const total = Number(countRows[0]?.count || 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return {
    items: rows.map((r) => mapSeoArticleRow(r as unknown as Record<string, unknown>)),
    total,
    page,
    pageSize,
    totalPages
  };
}

export async function listAllPublishedSeoArticleSlugs(): Promise<
  Array<{ slug: string; publishedAt: string; updatedAt: string }>
> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    return (store.seoArticles || [])
      .filter((a) => a.status === "publish")
      .sort((a, b) => Date.parse(b.publishedAt || b.createdAt) - Date.parse(a.publishedAt || a.createdAt))
      .map((a) => ({
        slug: a.slug,
        publishedAt: a.publishedAt || a.createdAt,
        updatedAt: a.updatedAt || a.createdAt
      }));
  }

  const rows = await sql`
    SELECT slug, COALESCE(published_at, created_at) AS published_at, updated_at
    FROM seo_articles
    WHERE status = 'publish'
    ORDER BY COALESCE(published_at, created_at) DESC
  `;
  return rows.map((r) => ({
    slug: String(r.slug),
    publishedAt: new Date(String(r.published_at)).toISOString(),
    updatedAt: new Date(String(r.updated_at)).toISOString()
  }));
}

export async function getPublishedSeoArticleBySlug(slug: string): Promise<SeoArticleRecord | null> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    return (store.seoArticles || []).find((a) => a.slug === slug && a.status === "publish") || null;
  }

  const rows = await sql`
    SELECT *
    FROM seo_articles
    WHERE slug = ${slug} AND status = 'publish'
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return mapSeoArticleRow(rows[0] as unknown as Record<string, unknown>);
}

function generateInviteCodeString(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n: number) =>
    Array.from({ length: n }, () => chars[crypto.randomInt(0, chars.length)]).join("");
  return `SP-${pick(4)}-${pick(4)}`;
}

export async function recordReferralEvent(ev: ReferralEventRecord): Promise<void> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    if (!Array.isArray(store.referralEvents)) store.referralEvents = [];
    store.referralEvents.unshift(ev);
    if (store.referralEvents.length > 5000) store.referralEvents = store.referralEvents.slice(0, 5000);
    writeStore(store);
    return;
  }

  await sql`
    INSERT INTO sp_referrals (id, creator_handle, game_id, game_slug, source, visible_seconds, completed, created_at)
    VALUES (${ev.id}, ${ev.creatorHandle}, ${ev.gameId}, ${ev.gameSlug}, ${ev.source}, ${ev.visibleSeconds}, ${ev.completed}, ${ev.createdAt})
    ON CONFLICT (id) DO NOTHING
  `;
}

export async function getCreatorTrafficStats(
  creatorHandle: string,
  creatorGameIds: string[]
): Promise<CreatorTrafficStats> {
  const cutoffMs = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const ok = await ensurePgReady();
  const sql = getSql();

  if (!ok || !sql) {
    const store = readStore();
    const events = (store.referralEvents || []).filter((e) => {
      const ts = Date.parse(e.createdAt);
      if (!Number.isFinite(ts) || ts < cutoffMs) return false;
      return (
        e.creatorHandle.toLowerCase() === creatorHandle.toLowerCase() ||
        creatorGameIds.includes(e.gameId)
      );
    });
    let shareLinkSessions = 0;
    let embedSessions = 0;
    let directSessions = 0;
    let completionCount = 0;
    for (const e of events) {
      if (e.source === "share_link") shareLinkSessions += 1;
      else if (e.source === "embed") embedSessions += 1;
      else directSessions += 1;
      if (e.completed) completionCount += 1;
    }
    const totalSessions = shareLinkSessions + embedSessions + directSessions;
    const attributedSessions = shareLinkSessions + embedSessions;
    const selfTrafficRatio = totalSessions > 0 ? Math.round((attributedSessions / totalSessions) * 100) : 0;
    return {
      creatorHandle,
      totalSessions,
      attributedSessions,
      shareLinkSessions,
      embedSessions,
      directSessions,
      completionCount,
      selfTrafficRatio
    };
  }

  const cutoffIso = new Date(cutoffMs).toISOString();
  const rows = creatorGameIds.length > 0
    ? await sql<{ source: string; completed: boolean }[]>`
        SELECT source, completed
        FROM sp_referrals
        WHERE created_at >= ${cutoffIso}
          AND (LOWER(creator_handle) = LOWER(${creatorHandle}) OR game_id = ANY(${creatorGameIds}))
      `
    : await sql<{ source: string; completed: boolean }[]>`
        SELECT source, completed
        FROM sp_referrals
        WHERE created_at >= ${cutoffIso}
          AND LOWER(creator_handle) = LOWER(${creatorHandle})
      `;

  let shareLinkSessions = 0;
  let embedSessions = 0;
  let directSessions = 0;
  let completionCount = 0;
  for (const r of rows) {
    if (r.source === "share_link") shareLinkSessions += 1;
    else if (r.source === "embed") embedSessions += 1;
    else directSessions += 1;
    if (r.completed) completionCount += 1;
  }
  const totalSessions = shareLinkSessions + embedSessions + directSessions;
  const attributedSessions = shareLinkSessions + embedSessions;
  const selfTrafficRatio = totalSessions > 0 ? Math.round((attributedSessions / totalSessions) * 100) : 0;

  return {
    creatorHandle,
    totalSessions,
    attributedSessions,
    shareLinkSessions,
    embedSessions,
    directSessions,
    completionCount,
    selfTrafficRatio
  };
}

function mapInviteRow(r: Record<string, unknown>): InviteCodeRecord {
  return {
    code: String(r.code),
    issuerUserId: String(r.issuer_user_id),
    issuerUsername: String(r.issuer_username),
    usedByUserId: r.used_by_user_id ? String(r.used_by_user_id) : undefined,
    usedByUsername: r.used_by_username ? String(r.used_by_username) : undefined,
    usedAt: r.used_at ? new Date(String(r.used_at)).toISOString() : undefined,
    createdAt: new Date(String(r.created_at)).toISOString()
  };
}

export async function getOrCreateCreatorInvite(
  userId: string,
  username: string
): Promise<InviteCodeRecord> {
  const ok = await ensurePgReady();
  const sql = getSql();
  const now = new Date().toISOString();

  if (!ok || !sql) {
    const store = readStore();
    if (!Array.isArray(store.inviteCodes)) store.inviteCodes = [];
    const existing = store.inviteCodes.find((c) => c.issuerUserId === userId);
    if (existing) return existing;
    const created: InviteCodeRecord = {
      code: generateInviteCodeString(),
      issuerUserId: userId,
      issuerUsername: username,
      createdAt: now
    };
    store.inviteCodes.unshift(created);
    writeStore(store);
    return created;
  }

  const existingRows = await sql`
    SELECT * FROM sp_invites WHERE issuer_user_id = ${userId} ORDER BY created_at ASC LIMIT 1
  `;
  if (existingRows.length > 0) {
    return mapInviteRow(existingRows[0] as unknown as Record<string, unknown>);
  }

  const code = generateInviteCodeString();
  await sql`
    INSERT INTO sp_invites (code, issuer_user_id, issuer_username, created_at)
    VALUES (${code}, ${userId}, ${username}, ${now})
  `;
  return { code, issuerUserId: userId, issuerUsername: username, createdAt: now };
}

export async function mintAdminInvite(
  issuerUserId: string,
  issuerUsername: string
): Promise<InviteCodeRecord> {
  const ok = await ensurePgReady();
  const sql = getSql();
  const now = new Date().toISOString();
  const code = generateInviteCodeString();

  if (!ok || !sql) {
    const store = readStore();
    if (!Array.isArray(store.inviteCodes)) store.inviteCodes = [];
    const created: InviteCodeRecord = {
      code,
      issuerUserId,
      issuerUsername,
      createdAt: now
    };
    store.inviteCodes.unshift(created);
    writeStore(store);
    return created;
  }

  await sql`
    INSERT INTO sp_invites (code, issuer_user_id, issuer_username, created_at)
    VALUES (${code}, ${issuerUserId}, ${issuerUsername}, ${now})
  `;
  return { code, issuerUserId, issuerUsername, createdAt: now };
}

export async function listAllInvites(): Promise<InviteCodeRecord[]> {
  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    return (store.inviteCodes || []).slice().sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }

  const rows = await sql`SELECT * FROM sp_invites ORDER BY created_at DESC LIMIT 200`;
  return rows.map((r) => mapInviteRow(r as unknown as Record<string, unknown>));
}

export async function redeemInviteCode(
  code: string,
  userId: string,
  username: string
): Promise<{ ok: boolean; error?: string; invite?: InviteCodeRecord }> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { ok: false, error: "Empty invite code." };
  const now = new Date().toISOString();

  const ok = await ensurePgReady();
  const sql = getSql();
  if (!ok || !sql) {
    const store = readStore();
    if (!Array.isArray(store.inviteCodes)) store.inviteCodes = [];
    const found = store.inviteCodes.find((c) => c.code.toUpperCase() === normalized);
    if (!found) {
      return { ok: false, error: "Invalid founding creator invite code." };
    }
    if (found.usedByUserId && found.usedByUserId !== userId) {
      return { ok: false, error: "This invite code has already been redeemed by another creator." };
    }
    if (!found.usedByUserId) {
      found.usedByUserId = userId;
      found.usedByUsername = username;
      found.usedAt = now;
      writeStore(store);
    }
    return { ok: true, invite: found };
  }

  const rows = await sql`SELECT * FROM sp_invites WHERE UPPER(code) = ${normalized} LIMIT 1`;
  if (rows.length === 0) {
    return { ok: false, error: "Invalid founding creator invite code." };
  }
  const invite = mapInviteRow(rows[0] as unknown as Record<string, unknown>);
  if (invite.usedByUserId && invite.usedByUserId !== userId) {
    return { ok: false, error: "This invite code has already been redeemed by another creator." };
  }
  if (!invite.usedByUserId) {
    const redeemedRows = await sql`
      UPDATE sp_invites
      SET used_by_user_id = ${userId}, used_by_username = ${username}, used_at = ${now}
      WHERE code = ${invite.code} AND used_by_user_id IS NULL
      RETURNING code
    `;
    if (redeemedRows.length === 0) {
      return { ok: false, error: "This invite code has already been redeemed by another creator." };
    }
    invite.usedByUserId = userId;
    invite.usedByUsername = username;
    invite.usedAt = now;
  }
  return { ok: true, invite };
}

