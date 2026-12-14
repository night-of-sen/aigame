import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ACTIVE_CHALLENGES, loadFullStore } from "@synthplay/db";
import { getLocalizedGameTagline, getLocalizedGameTitle } from "@synthplay/i18n";
import { detectServerLocale } from "@/lib/locale";
import { SubpageHeader } from "@/components/SubpageHeader";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

export async function generateMetadata(): Promise<Metadata> {
  const store = await loadFullStore();
  const challenge = ACTIVE_CHALLENGES[0];
  const hasEntries = Boolean(
    challenge &&
      store.games.some(
        (g) => g.status === "published" && g.submissionMeta?.challengeSlug === challenge.slug
      )
  );
  return {
    title: "Monthly Challenges — 60-Second Game Jam",
    description:
      "Join Season 1 of SYNTHPLAY's monthly HTML5 & AI-assisted creator challenge: build an original browser game playable end-to-end in 60 seconds.",
    robots: hasEntries ? undefined : { index: false, follow: true },
    alternates: { canonical: `${BASE_URL}/challenges` }
  };
}

export default async function ChallengesPage() {
  const [locale, store] = await Promise.all([detectServerLocale(), loadFullStore()]);
  const isZh = locale === "zh-CN";
  const challenge = ACTIVE_CHALLENGES[0];

  const entries = store.games.filter(
    (g) => g.status === "published" && g.submissionMeta?.challengeSlug === challenge.slug
  );
  const jamSponsor = store.sponsorSlots.find(
    (s) => s.isActive && s.placement === "jam_banner"
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <SubpageHeader
        initialLocale={locale}
        links={[
          { href: "/guides", labelKey: "allGuides", variant: "steel" },
          { href: "/", labelKey: "playGames", variant: "volt" }
        ]}
      />

      <main className="sp-container" style={{ maxWidth: 1040, paddingTop: 38, paddingBottom: 76 }}>
        {/* Season 1 Hero Banner */}
        <section
          className="cab-surface"
          style={{
            padding: "30px 28px",
            marginBottom: 28,
            borderColor: "rgba(0,240,212,0.45)",
            display: "grid",
            gap: 16
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <span className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", letterSpacing: "0.1em" }}>
              SEASON 01 // {challenge.status.toUpperCase()} MONTHLY CHALLENGE
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 999,
                background: "rgba(243,255,0,0.12)",
                border: "1px solid rgba(243,255,0,0.4)",
                color: "var(--volt)"
              }}
            >
              {isZh
                ? `投稿截止: ${challenge.submissionDeadline.slice(0, 10)}`
                : `Submissions Open Until ${challenge.submissionDeadline.slice(0, 10)}`}
            </span>
          </div>

          <h1 className="font-display" style={{ margin: 0, fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)", color: "#fff" }}>
            {isZh ? challenge.titleZh : challenge.title}
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: "var(--volt)", fontWeight: 600 }}>
            {isZh ? challenge.themeZh : challenge.theme}
          </p>
          <p style={{ margin: 0, fontSize: 14, color: "#cfd5e3", lineHeight: 1.7, maxWidth: 780 }}>
            {isZh ? challenge.descriptionZh : challenge.description}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }} className="font-mono">
            <div style={{ padding: 12, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 6 }}>
              <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{isZh ? "赛程节奏" : "SCHEDULE"}</div>
              <div style={{ fontSize: 12.5, color: "#fff", marginTop: 4 }}>
                {isZh ? "2 周投稿 + 1 周玩测评选" : "2 Weeks Submit · 1 Week Judging"}
              </div>
              <div style={{ fontSize: 11, color: "var(--cyan)", marginTop: 2 }}>
                {isZh ? `评选截止 ${challenge.judgingDeadline.slice(0, 10)}` : `Results ${challenge.judgingDeadline.slice(0, 10)}`}
              </div>
            </div>
            <div style={{ padding: 12, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 6 }}>
              <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{isZh ? "参赛规则" : "ENTRY RULES"}</div>
              <div style={{ fontSize: 12.5, color: "#fff", marginTop: 4 }}>
                {isZh ? "AI 辅助欢迎 · 严禁直接搬运换皮" : "AI-Assisted Welcome · Zero Clones"}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>
                {isZh ? "零报名费 · 需附带原创声明与证据" : "Free Entry · Must Pass Playtest"}
              </div>
            </div>
            <div style={{ padding: 12, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 6 }}>
              <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{isZh ? "当前有效参赛作" : "LIVE ENTRIES"}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "var(--volt)", marginTop: 2 }}>
                {entries.length}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 4 }}>
            <Link href="/#view-studio" className="btn-volt font-mono" style={{ textDecoration: "none", fontSize: 12 }}>
              {isZh ? "立即投稿参赛 →" : "Submit Entry →"}
            </Link>
            <Link href="/ranking-rules" className="btn-steel font-mono" style={{ textDecoration: "none", fontSize: 12 }}>
              {isZh ? "查看推荐与评分规则" : "View Ranking Rules"}
            </Link>
          </div>
        </section>

        {/* Challenge Title Sponsor Slot (Direct Owner Monetization) */}
        <section
          className="cab-surface"
          style={{
            padding: "18px 22px",
            marginBottom: 28,
            borderStyle: jamSponsor ? "solid" : "dashed",
            borderColor: "rgba(243,255,0,0.38)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14
          }}
        >
          {jamSponsor ? (
            <>
              <div>
                <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)" }}>
                  SEASON 1 CHALLENGE TITLE SPONSOR · {jamSponsor.badgeLabel}
                </div>
                <div className="font-display" style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginTop: 4 }}>
                  {jamSponsor.brandName} — {jamSponsor.tagline}
                </div>
              </div>
              <a
                href={jamSponsor.targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-volt font-mono"
                style={{ textDecoration: "none", fontSize: 12 }}
              >
                VISIT SPONSOR ↗
              </a>
            </>
          ) : (
            <>
              <div>
                <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)" }}>
                  OPEN TITLE SPONSOR SLOT · SEASON 1 CHALLENGE
                </div>
                <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginTop: 4 }}>
                  {isZh
                    ? "冠名本期「60 秒挑战赛」（支持 Ko-fi / PayPal 直付赞助）"
                    : "Sponsor Season 1 Challenge (Direct Ko-fi / PayPal Sponsorship)"}
                </div>
                <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 3 }}>
                  {isZh
                    ? "适合 AI 开发工具、独立素材库与云服务面向实战游戏创作者精准曝光。"
                    : "Showcase your AI tool, dev kit, or studio directly to active HTML5 & AI game builders."}
                </div>
              </div>
              <Link href="/#view-sponsor" className="btn-steel font-mono" style={{ textDecoration: "none", fontSize: 12, color: "var(--volt)" }}>
                {isZh ? "了解冠名赞助 →" : "Sponsor This Challenge →"}
              </Link>
            </>
          )}
        </section>

        {/* Live Challenge Entries */}
        <section>
          <div className="section-bar">
            <div>
              <div className="section-index">02 // {isZh ? "本期参赛作品" : "OFFICIAL CHALLENGE ENTRIES"}</div>
              <h2 className="section-heading">
                {isZh ? `已入围参赛作品 (${entries.length})` : `LIVE ENTRIES (${entries.length})`}
              </h2>
            </div>
          </div>

          {entries.length === 0 ? (
            <div className="cab-surface" style={{ padding: 28, textAlign: "center" }}>
              <div className="font-display" style={{ fontSize: 18, color: "#fff", marginBottom: 8 }}>
                {isZh ? "虚位以待 — 成为第一位 60 秒挑战赛入围创作者" : "BE THE FIRST TO ENTER SEASON 1"}
              </div>
              <p style={{ maxWidth: 540, margin: "0 auto 18px", fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                {isZh
                  ? "在投稿页勾选「参与第一期 60 秒挑战赛」，通过玩测即可立即展示在本页面与首页推荐位。"
                  : "Upload a single-HTML or ZIP game and tick \"Enter Season 1 Monthly Challenge: 60-Second Game Jam\" in Creator Studio."}
              </p>
              <Link href="/#view-studio" className="btn-volt font-mono" style={{ textDecoration: "none", fontSize: 12 }}>
                {isZh ? "前往投稿页参赛 →" : "Go to Publish Form →"}
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
              {entries.map((g) => (
                <Link
                  key={g.id}
                  href={`/games/${g.slug}`}
                  className="arcade-card"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <div className="arcade-card-img-wrap" style={{ aspectRatio: "16 / 9" }}>
                    <img
                      src={g.coverImage}
                      alt={getLocalizedGameTitle(g, locale)}
                      className="arcade-card-img"
                      loading="lazy"
                    />
                    <div className="arcade-card-play-overlay">
                      <span className="font-mono" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 6, background: "rgba(15,17,23,0.85)", color: "var(--volt)" }}>
                        60S JAM ENTRY
                      </span>
                      <span className="play-chip">PLAY ▶</span>
                    </div>
                  </div>
                  <div style={{ padding: "12px 14px" }}>
                    <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>
                      {getLocalizedGameTitle(g, locale)}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 4 }}>
                      @{g.creatorName} · {getLocalizedGameTagline(g, locale).slice(0, 72)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
