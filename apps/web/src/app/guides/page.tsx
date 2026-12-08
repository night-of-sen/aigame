import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { listPublishedSeoArticles } from "@synthplay/db";
import { detectServerLocale } from "@/lib/locale";
import { SubpageHeader } from "@/components/SubpageHeader";
import { t } from "@synthplay/i18n";
import { GUIDE_ARTICLES, resolveLocalGuideCover } from "@/lib/guides";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");
const PAGE_SIZE = 12;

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

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toISOString().slice(0, 10);
}

export default async function GuidesIndexPage({
  searchParams
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const [locale, sp] = await Promise.all([detectServerLocale(), searchParams]);
  const rawPage = Number.parseInt(sp?.page || "1", 10);
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const seoPage = await listPublishedSeoArticles({ page: currentPage, pageSize: PAGE_SIZE });
  const seoSlugs = new Set(seoPage.items.map((a) => a.slug));
  const builtinGuides = currentPage === 1 ? GUIDE_ARTICLES.filter((g) => !seoSlugs.has(g.slug)) : [];

  const pageNumbers: number[] = [];
  for (let p = 1; p <= seoPage.totalPages; p++) {
    if (p === 1 || p === seoPage.totalPages || Math.abs(p - seoPage.page) <= 2) {
      pageNumbers.push(p);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <SubpageHeader
        initialLocale={locale}
        links={[
          { href: "/rss.xml", labelKey: "rssFeed", variant: "steel", external: true },
          { href: "/", labelKey: "playGames", variant: "volt" }
        ]}
      />

      <main className="sp-container" style={{ paddingTop: 38, paddingBottom: 76 }}>
        {t(locale, "guideLangNote") && (
          <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 14 }}>
            {t(locale, "guideLangNote")}
          </div>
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

        {/* Published SEO Articles from seo_articles */}
        {seoPage.items.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: 20,
              marginBottom: builtinGuides.length > 0 ? 32 : 0
            }}
          >
            {seoPage.items.map((article) => (
              <Link
                key={article.id}
                href={`/guides/${article.slug}`}
                className="cab-surface"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  overflow: "hidden"
                }}
              >
                <div>
                  {(() => {
                    const coverUrl = resolveLocalGuideCover(article.featuredImageUrl, article.slug).url;
                    if (!coverUrl) return null;
                    return (
                      <div style={{ width: "100%", aspectRatio: "16 / 9", overflow: "hidden", background: "#0b0d14", borderBottom: "1px solid var(--hairline)" }}>
                        <img
                          src={coverUrl}
                          alt={article.featuredImageAlt || article.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          loading="lazy"
                        />
                      </div>
                    );
                  })()}
                  <div style={{ padding: "20px 22px 14px" }}>
                    <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 10, marginBottom: 10 }}>
                      <span style={{ color: "var(--volt)", fontWeight: 700, textTransform: "uppercase" }}>
                        {article.focusKeyword || article.tagsJson[0] || "GUIDE"}
                      </span>
                      <span style={{ color: "var(--ink-muted)" }}>{formatDate(article.publishedAt || article.createdAt)}</span>
                    </div>
                    <h2 className="font-display" style={{ margin: "0 0 10px", fontSize: 19, fontWeight: 700, color: "#fff", lineHeight: 1.28 }}>
                      {article.title}
                    </h2>
                    {article.metaDescription && (
                      <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                        {article.metaDescription}
                      </p>
                    )}
                    {article.tagsJson.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                        {article.tagsJson.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono"
                            style={{
                              fontSize: 10,
                              padding: "2px 7px",
                              borderRadius: 4,
                              border: "1px solid var(--hairline)",
                              color: "var(--cyan)"
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", padding: "12px 22px 18px", borderTop: "1px solid var(--hairline)" }}>
                  {t(locale, "readFullGuide")} →
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination for seo_articles */}
        {seoPage.totalPages > 1 && (
          <nav
            aria-label="Guides pagination"
            className="font-mono"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 28,
              marginBottom: builtinGuides.length > 0 ? 36 : 0
            }}
          >
            {seoPage.page > 1 && (
              <Link
                href={seoPage.page === 2 ? "/guides" : `/guides?page=${seoPage.page - 1}`}
                className="btn-steel"
                style={{ padding: "7px 14px", fontSize: 12, textDecoration: "none" }}
              >
                ← PREV
              </Link>
            )}
            {pageNumbers.map((p, i) => {
              const prev = pageNumbers[i - 1];
              const showEllipsis = prev && p - prev > 1;
              return (
                <React.Fragment key={p}>
                  {showEllipsis && <span style={{ color: "var(--ink-muted)", padding: "0 4px" }}>…</span>}
                  <Link
                    href={p === 1 ? "/guides" : `/guides?page=${p}`}
                    className={p === seoPage.page ? "btn-volt" : "btn-steel"}
                    style={{ padding: "7px 12px", fontSize: 12, textDecoration: "none" }}
                  >
                    {p}
                  </Link>
                </React.Fragment>
              );
            })}
            {seoPage.page < seoPage.totalPages && (
              <Link
                href={`/guides?page=${seoPage.page + 1}`}
                className="btn-steel"
                style={{ padding: "7px 14px", fontSize: 12, textDecoration: "none" }}
              >
                NEXT →
              </Link>
            )}
          </nav>
        )}

        {/* Built-in Editorial Guides */}
        {builtinGuides.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 20 }}>
            {builtinGuides.map((article) => (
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
                    <span style={{ color: "var(--ink-muted)" }}>
                      {article.readMinutes} {t(locale, "minRead")} · {article.publishedAt}
                    </span>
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
        )}

        {/* Site Owner Ko-fi Shop (Starter Kits) & Patreon Ad-Free Support Banner */}
        {(() => {
          const env = process.env;
          const kofiUrl = (env["KOFI_URL"] || env["NEXT_PUBLIC_KOFI_URL"] || "").trim();
          const patreonUrl = (env["PATREON_URL"] || env["NEXT_PUBLIC_PATREON_URL"] || "").trim();
          return (
            <section
              className="cab-surface"
              style={{
                marginTop: 36,
                padding: "22px 24px",
                borderColor: "rgba(99,102,241,0.35)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16
              }}
            >
              <div style={{ maxWidth: 620 }}>
                <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 6 }}>
                  {locale === "zh-CN" ? "支持 SYNTHPLAY 独立游戏平台" : "SUPPORT SYNTHPLAY · STARTER KITS & AD-FREE PASS"}
                </div>
                <h2 className="font-display" style={{ margin: "0 0 6px", fontSize: 18, color: "#fff" }}>
                  {locale === "zh-CN"
                    ? "获取 HTML5 游戏启动模板与 AI 实战指南，或解锁全站免广告"
                    : "Get HTML5 Starter Kits & AI Game Guides, or Go Ad-Free ($3/mo)"}
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                  {locale === "zh-CN"
                    ? "站内游戏 100% 免费游玩；你的支持将直接用于维持独立服务器与免费创作者沙箱托管。"
                    : "Playing and hosting games on SYNTHPLAY is 100% free. Support the platform directly or grab starter kits from the Ko-fi Shop."}
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {kofiUrl ? (
                  <a href={kofiUrl} target="_blank" rel="noopener noreferrer" className="btn-volt" style={{ textDecoration: "none", fontSize: 12 }}>
                    ☕ Ko-fi Shop &amp; Starter Kits ↗
                  </a>
                ) : null}
                {patreonUrl ? (
                  <a href={patreonUrl} target="_blank" rel="noopener noreferrer" className="btn-steel" style={{ textDecoration: "none", fontSize: 12, color: "var(--cyan)" }}>
                    ★ Patreon $3/mo Ad-Free ↗
                  </a>
                ) : null}
                {!kofiUrl && !patreonUrl && (
                  <Link href="/#view-sponsor" className="btn-volt" style={{ textDecoration: "none", fontSize: 12 }}>
                    Sponsor &amp; Support SYNTHPLAY →
                  </Link>
                )}
              </div>
            </section>
          );
        })()}
      </main>
    </div>
  );
}
