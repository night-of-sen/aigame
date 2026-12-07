import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { detectServerLocale } from "@/lib/locale";
import { SubpageHeader } from "@/components/SubpageHeader";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Transparent Discovery & Ranking Rules",
  description:
    "How SYNTHPLAY ranks HTML5 & AI-assisted web games without black boxes: 40% completion rate, 25% favorite rate, 20% rating, 15% originality score, and 7-day newcomer boost.",
  alternates: { canonical: `${BASE_URL}/ranking-rules` }
};

export default async function RankingRulesPage() {
  const locale = await detectServerLocale();
  const isZh = locale === "zh-CN";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <SubpageHeader
        initialLocale={locale}
        links={[
          { href: "/guides", labelKey: "allGuides", variant: "steel" },
          { href: "/", labelKey: "playGames", variant: "volt" }
        ]}
      />

      <main className="sp-container" style={{ maxWidth: 920, paddingTop: 38, paddingBottom: 76 }}>
        <div className="section-bar">
          <div>
            <div className="section-index">
              {isZh ? "发现机制公开规则 // 不搞黑盒" : "DISCOVERY TRANSPARENCY // ZERO BLACK BOXES"}
            </div>
            <h1 className="section-heading">
              {isZh ? "SYNTHPLAY 发现页与推荐排序规则" : "DISCOVERY & RANKING RULES"}
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, maxWidth: 680, marginTop: 8, lineHeight: 1.6 }}>
              {isZh
                ? "本规则全文对所有创作者与玩家公开；如需调整权重或门槛，至少提前 7 天站内公告后再生效。"
                : "Our discovery formula is published openly for creators and players. Any threshold or weight change is announced at least 7 days before taking effect."}
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gap: 20 }}>
          {/* Formula Card */}
          <section className="cab-surface" style={{ padding: 24, borderColor: "rgba(99,102,241,0.4)" }}>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 8 }}>
              {isZh ? "01 // 推荐综合分计算公式（近 7 天滚动计算）" : "01 // COMPOSITE DISCOVERY SCORE (7-DAY ROLLING)"}
            </div>
            <h2 className="font-display" style={{ margin: "0 0 12px", fontSize: 19, color: "#fff" }}>
              Score = 40% Completion + 25% Favorites + 20% Player Rating + 15% Originality
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12 }} className="font-mono">
              {[
                {
                  pct: "40%",
                  title: isZh ? "完玩率 (Completion Rate)" : "Completion Rate",
                  desc: isZh ? "玩家实际开始并坚持完成对局的有效会话比例。" : "Share of sessions where players actively play through a run."
                },
                {
                  pct: "25%",
                  title: isZh ? "收藏率 (Favorite Rate)" : "Favorite Rate",
                  desc: isZh ? "玩过后愿意收藏回访的玩家比例。" : "Rate at which players bookmark the game to replay later."
                },
                {
                  pct: "20%",
                  title: isZh ? "玩家评分 (Player Rating)" : "Player Rating",
                  desc: isZh ? "玩法、画面与创意三维社区评分均值。" : "Community review average across gameplay, visuals, and craft."
                },
                {
                  pct: "15%",
                  title: isZh ? "原创度分 (Originality)" : "Originality Score",
                  desc: isZh ? "审核玩测时公开打出的 0-100 原创改编分。" : "Transparent 0–100 originality & adaptation score from review."
                }
              ].map((w) => (
                <div key={w.title} style={{ padding: 14, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 8 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "var(--volt)" }}>{w.pct}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginTop: 4 }}>{w.title}</div>
                  <p style={{ fontSize: 11.5, color: "var(--ink-muted)", margin: "6px 0 0", lineHeight: 1.5, fontFamily: "inherit" }}>
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7-Day Newcomer Pool */}
          <section className="cab-surface" style={{ padding: 24 }}>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", marginBottom: 8 }}>
              {isZh ? "02 // 7 天新人池保底曝光" : "02 // 7-DAY NEWCOMER POOL GUARANTEE"}
            </div>
            <h2 className="font-display" style={{ margin: "0 0 8px", fontSize: 18, color: "#fff" }}>
              {isZh ? "新过审作品享有 7 天首页保底推荐位" : "Every Approved Release Enters the 7-Day Newcomer Shelf"}
            </h2>
            <p style={{ margin: 0, fontSize: 14, color: "#cfd5e3", lineHeight: 1.7 }}>
              {isZh
                ? "所有通过机检与玩测且原创度达到 60 分的新作，在发布前 7 天自动进入首页顶部「7 天新人池」推荐位，池内仅按实际游玩表现与完玩率排序，不看账号粉丝数、不收买量费。"
                : "New games that pass playtest verification and score 60+ on originality automatically receive 7 days of guaranteed shelf placement at the top of the Arcade Hall — ranked purely on play quality, never follower count."}
            </p>
          </section>

          {/* Originality Score Gate */}
          <section className="cab-surface" style={{ padding: 24 }}>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 8 }}>
              {isZh ? "03 // 原创度分流门槛 (0-100)" : "03 // ORIGINALITY SCORE GATES (0–100)"}
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: "#cfd5e3", lineHeight: 1.8 }}>
              <li>
                <strong style={{ color: "var(--cyan)" }}>60 – 100</strong>:{" "}
                {isZh ? "正常上架并进入首页「7 天新人池」与推荐货架。" : "Published live and eligible for Discovery Shelves & the 7-Day Newcomer Pool."}
              </li>
              <li>
                <strong style={{ color: "var(--amber)" }}>40 – 59</strong>:{" "}
                {isZh ? "可上架并可通过专属分享链接/搜索/嵌入访问，但不进入推荐池。" : "Published for direct links, creator embeds, and search, but excluded from Discovery Shelves."}
              </li>
              <li>
                <strong style={{ color: "var(--vermilion)" }}>&lt; 40</strong>:{" "}
                {isZh ? "不予上架；退回给出明确修改意见，或命中红线直接拒绝。" : "Blocked from publishing; returned with concrete revision notes or rejected if redlines triggered."}
              </li>
            </ul>
          </section>

          {/* Anti-Manipulation Policy */}
          <section className="cab-surface" style={{ padding: 24, borderColor: "rgba(255,42,60,0.35)" }}>
            <div className="font-mono" style={{ fontSize: 11, color: "#ff8b94", marginBottom: 8 }}>
              {isZh ? "04 // 反刷量与规则公示" : "04 // ANTI-MANIPULATION & RULE NOTICE"}
            </div>
            <p style={{ margin: "0 0 14px", fontSize: 14, color: "#cfd5e3", lineHeight: 1.7 }}>
              {isZh
                ? "一经确认存在自刷游玩、买量灌水、互刷好评或实机货不对板，作品将直接退出推荐池 30 天并在创作者后台留痕；重复违规或搬运侵权账号将封号。"
                : "Confirmed fake play traffic, review manipulation, or misleading thumbnails trigger an immediate 30-day removal from all Discovery Shelves; repeated abuse results in account suspension."}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/challenges" className="btn-volt font-mono" style={{ textDecoration: "none", fontSize: 12 }}>
                {isZh ? "查看 60 秒挑战赛 →" : "Explore 60-Second Challenge →"}
              </Link>
              <Link href="/#view-studio" className="btn-steel font-mono" style={{ textDecoration: "none", fontSize: 12 }}>
                {isZh ? "投稿我的游戏" : "Submit Your Game"}
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
