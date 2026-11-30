import React from "react";
import Link from "next/link";
import { detectServerLocale } from "@/lib/locale";
import { SubpageHeader } from "@/components/SubpageHeader";
import { t, getLocalizedGameTitle, getLocalizedGameTagline } from "@synthplay/i18n";
import type { Metadata } from "next";
import { GUIDE_ARTICLES } from "@/lib/guides";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "AI & HTML5 Game Guides, Devlogs & Play Lists",
  description:
    "Original guides on building and publishing free AI-generated HTML5/WebGL games, top free cyberpunk browser games, sandbox security, and indie web game monetization.",
  alternates: { canonical: `${BASE_URL}/guides` },
  openGraph: {
    title: "SYNTHPLAY Guides — AI Game Devlogs & Free Browser Game Picks",
    description:
      "Learn how to build, host, and monetize free HTML5 & AI browser games, and explore curated game collections.",
    url: `${BASE_URL}/guides`,
    siteName: "SYNTHPLAY",
    type: "website"
  }
};

export const dynamic = "force-dynamic";

export default async function GuidesIndexPage() {
  const locale = await detectServerLocale();
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <SubpageHeader initialLocale={locale} links={[{ href: "/rss.xml", labelKey: "rssFeed", variant: "steel", external: true }, { href: "/", labelKey: "playGames", variant: "volt" }]} />

      <main className="sp-container" style={{ paddingTop: 38, paddingBottom: 76 }}>
        {t(locale, "guideLangNote") && (
          <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 14 }}>{t(locale, "guideLangNote")}</div>
        )}
        <div className="section-bar">
          <div>
            <div className="section-index">{t(locale, "guidesKicker")}</div>
            <h1 className="section-heading">{t(locale, "guidesTitle")}</h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, maxWidth: 680, marginTop: 8, lineHeight: 1.6 }}>
              {t(locale, "guidesDesc")}
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 20 }}>
          {GUIDE_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/guides/${article.slug}`}
              className="cab-surface"
              style={{
                padding: 24,
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14
              }}
            >
              <div>
                <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 10 }}>
                  <span style={{ color: "var(--volt)", fontWeight: 700 }}>{article.category}</span>
                  <span style={{ color: "var(--ink-muted)" }}>{article.readMinutes} {t(locale, "minRead")} · {article.publishedAt}</span>
                </div>
                <h2 className="font-display" style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 700, color: "#fff", lineHeight: 1.25 }}>
                  {article.title}
                </h2>
                {locale === "zh-CN" && <div style={{ fontSize: 12, color: "var(--cyan)", marginBottom: 10 }}>{article.titleZh}</div>}
                <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                  {article.description}
                </p>
              </div>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", paddingTop: 12, borderTop: "1px solid var(--hairline)" }}>
                {t(locale, "readFullGuide")} →
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
