import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublishedSeoArticleBySlug,
  listPublishedSeoArticles,
  loadFullStore
} from "@synthplay/db";
import { detectServerLocale } from "@/lib/locale";
import { safeJsonLd, sanitizeHttpUrl, sanitizeSeoHtml } from "@/lib/safeHtml";
import { SubpageHeader } from "@/components/SubpageHeader";
import { AiToolsShelf } from "@/components/AiToolsShelf";
import { t, getLocalizedGameTitle, getLocalizedGameTagline } from "@synthplay/i18n";
import { GUIDE_ARTICLES, getGuideBySlug, resolveLocalGuideCover } from "@/lib/guides";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toISOString().slice(0, 10);
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const seoArticle = await getPublishedSeoArticleBySlug(slug);
  if (seoArticle) {
    const canonical = `${BASE_URL}/guides/${seoArticle.slug}`;
    const metaTitle = seoArticle.metaTitle || seoArticle.title;
    const metaDescription = seoArticle.metaDescription || seoArticle.title;
    const keywords = [seoArticle.focusKeyword, ...seoArticle.tagsJson].filter(Boolean);
    const resolvedCover = resolveLocalGuideCover(seoArticle.featuredImageUrl, seoArticle.slug);
    const absCover = resolvedCover.url
      ? resolvedCover.url.startsWith("/")
        ? `${BASE_URL}${resolvedCover.url}`
        : resolvedCover.url
      : null;
    const ogImages = absCover
      ? [{ url: absCover, alt: seoArticle.featuredImageAlt || seoArticle.title }]
      : undefined;

    return {
      title: { absolute: metaTitle },
      description: metaDescription,
      keywords: keywords.length > 0 ? keywords : undefined,
      alternates: { canonical },
      openGraph: {
        title: metaTitle,
        description: metaDescription,
        url: canonical,
        siteName: "SYNTHPLAY",
        type: "article",
        publishedTime: seoArticle.publishedAt || seoArticle.createdAt,
        modifiedTime: seoArticle.updatedAt,
        images: ogImages
      },
      twitter: {
        card: "summary_large_image",
        title: metaTitle,
        description: metaDescription,
        images: absCover ? [absCover] : undefined
      }
    };
  }

  const article = getGuideBySlug(slug);
  if (!article) return { title: "Guide Not Found" };

  const canonical = `${BASE_URL}/guides/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonical,
      siteName: "SYNTHPLAY",
      type: "article",
      publishedTime: article.publishedAt
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description
    }
  };
}

export default async function GuideArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [locale, seoArticle] = await Promise.all([
    detectServerLocale(),
    getPublishedSeoArticleBySlug(slug)
  ]);

  if (seoArticle) {
    const recentSeo = await listPublishedSeoArticles({ page: 1, pageSize: 4 });
    const moreSeo = recentSeo.items.filter((a) => a.slug !== seoArticle.slug).slice(0, 3);
    const fallbackMore = moreSeo.length < 3 ? GUIDE_ARTICLES.slice(0, 3 - moreSeo.length) : [];
    const publishedDate = formatDate(seoArticle.publishedAt || seoArticle.createdAt);

    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
        <SubpageHeader
          initialLocale={locale}
          links={[
            { href: "/guides", labelKey: "allGuides", variant: "steel" },
            { href: "/", labelKey: "playFreeBtn", variant: "volt" }
          ]}
        />

        <style>{`
          .seo-article-html { color: #d5dae6; font-size: 15px; line-height: 1.8; }
          .seo-article-html h1, .seo-article-html h2, .seo-article-html h3 { color: #fff; margin-top: 1.6em; margin-bottom: 0.6em; line-height: 1.3; }
          .seo-article-html h2 { color: var(--volt); font-size: 1.35rem; }
          .seo-article-html h3 { color: var(--cyan); font-size: 1.1rem; }
          .seo-article-html p { margin: 0 0 1.05em; }
          .seo-article-html ul, .seo-article-html ol { margin: 0 0 1.1em; padding-left: 1.4em; }
          .seo-article-html li { margin-bottom: 0.45em; }
          .seo-article-html a { color: var(--cyan); text-decoration: underline; }
          .seo-article-html img { max-width: 100%; height: auto; border-radius: 8px; margin: 1em 0; }
          .seo-article-html blockquote { margin: 1.2em 0; padding: 12px 18px; border-left: 3px solid var(--volt); background: rgba(255,255,255,0.04); }
          .seo-article-html pre, .seo-article-html code { background: rgba(0,0,0,0.45); border-radius: 4px; }
          .seo-article-html pre { padding: 14px; overflow-x: auto; }
          .seo-article-html table { width: 100%; border-collapse: collapse; margin: 1.2em 0; }
          .seo-article-html th, .seo-article-html td { border: 1px solid var(--hairline); padding: 8px 12px; text-align: left; }
        `}</style>

        <main className="sp-container" style={{ maxWidth: 920, paddingTop: 38, paddingBottom: 76 }}>
          <article className="cab-surface" style={{ padding: "32px 28px" }}>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", marginBottom: 10, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {seoArticle.focusKeyword && <span style={{ textTransform: "uppercase" }}>{seoArticle.focusKeyword}</span>}
              {seoArticle.focusKeyword && publishedDate && <span>·</span>}
              {publishedDate && (
                <span>
                  {t(locale, "published")} {publishedDate}
                </span>
              )}
            </div>

            <h1 className="font-display" style={{ margin: "0 0 14px", fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)", lineHeight: 1.18, color: "#fff" }}>
              {seoArticle.title}
            </h1>

            {seoArticle.tagsJson.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                {seoArticle.tagsJson.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono"
                    style={{
                      fontSize: 11,
                      padding: "3px 9px",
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

            {(() => {
              const resolved = resolveLocalGuideCover(seoArticle.featuredImageUrl, seoArticle.slug);
              const safeImgUrl = resolved.url
                ? resolved.url.startsWith("/")
                  ? resolved.url
                  : sanitizeHttpUrl(resolved.url)
                : null;
              if (!safeImgUrl) return null;
              return (
                <figure style={{ margin: "0 0 24px" }}>
                  <img
                    src={safeImgUrl}
                    alt={seoArticle.featuredImageAlt || seoArticle.title}
                    style={{
                      width: "100%",
                      maxHeight: 480,
                      objectFit: "cover",
                      borderRadius: 8,
                      border: "1px solid var(--hairline)",
                      display: "block"
                    }}
                  />
                  {!resolved.localized && seoArticle.featuredImageCredit && (
                    <figcaption className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 6 }}>
                      {seoArticle.featuredImageCredit}
                    </figcaption>
                  )}
                </figure>
              );
            })()}

            <div
              className="seo-article-html"
              dangerouslySetInnerHTML={{ __html: sanitizeSeoHtml(seoArticle.contentHtml) }}
            />
          </article>

          <div style={{ marginTop: 28 }}>
            <AiToolsShelf locale={locale} />
          </div>

          {(moreSeo.length > 0 || fallbackMore.length > 0) && (
            <section style={{ marginTop: 36 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 12 }}>
                {t(locale, "moreGuides")}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                {moreSeo.map((og) => (
                  <Link key={og.slug} href={`/guides/${og.slug}`} className="cab-surface" style={{ padding: 16, textDecoration: "none", color: "inherit" }}>
                    <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)", marginBottom: 6 }}>
                      {og.focusKeyword || og.tagsJson[0] || "GUIDE"}
                    </div>
                    <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{og.title}</div>
                  </Link>
                ))}
                {fallbackMore.map((og) => (
                  <Link key={og.slug} href={`/guides/${og.slug}`} className="cab-surface" style={{ padding: 16, textDecoration: "none", color: "inherit" }}>
                    <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)", marginBottom: 6 }}>{og.category}</div>
                    <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{og.title}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  const article = getGuideBySlug(slug);
  if (!article) notFound();

  const store = await loadFullStore();
  const recommendedGames = store.games.filter(
    (g) => g.status === "published" && article.recommendedGameSlugs.includes(g.slug)
  );
  const otherGuides = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const canonical = `${BASE_URL}/guides/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        alternativeHeadline: article.titleZh,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        url: canonical,
        keywords: article.keywords.join(", "),
        author: { "@type": "Organization", name: "SYNTHPLAY", url: BASE_URL },
        publisher: {
          "@type": "Organization",
          name: "SYNTHPLAY",
          logo: { "@type": "ImageObject", url: `${BASE_URL}/brand-logo.png` }
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SYNTHPLAY", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${BASE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: article.title, item: canonical }
        ]
      }
    ]
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <SubpageHeader
        initialLocale={locale}
        links={[
          { href: "/guides", labelKey: "allGuides", variant: "steel" },
          { href: "/", labelKey: "playFreeBtn", variant: "volt" }
        ]}
      />

      <main className="sp-container" style={{ maxWidth: 920, paddingTop: 38, paddingBottom: 76 }}>
        <article className="cab-surface" style={{ padding: "32px 28px" }}>
          <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", marginBottom: 10 }}>
            {article.category} · {article.readMinutes} {t(locale, "minRead")} · {t(locale, "published")} {article.publishedAt}
          </div>
          <h1 className="font-display" style={{ margin: "0 0 8px", fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)", lineHeight: 1.15 }}>
            {article.title}
          </h1>
          {locale === "zh-CN" && <div style={{ fontSize: 14, color: "var(--cyan)", marginBottom: 18 }}>{article.titleZh}</div>}
          {t(locale, "guideLangNote") && (
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 14 }}>{t(locale, "guideLangNote")}</div>
          )}
          <p style={{ fontSize: 15, color: "#d5dae6", lineHeight: 1.7, paddingBottom: 20, borderBottom: "1px solid var(--hairline)" }}>
            {article.description}
          </p>

          <div style={{ display: "grid", gap: 26, marginTop: 24 }}>
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display" style={{ margin: "0 0 12px", fontSize: 20, color: "var(--volt)" }}>
                  {sec.heading}
                </h2>
                <div style={{ display: "grid", gap: 12 }}>
                  {sec.body.map((para, idx) => (
                    <p key={idx} style={{ margin: 0, fontSize: 14.5, color: "#cfd5e3", lineHeight: 1.78 }}>
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {/* Playable Games Mentioned in Guide */}
        {recommendedGames.length > 0 && (
          <section style={{ marginTop: 34 }}>
            <div className="section-bar">
              <div>
                <div className="section-index">{t(locale, "tryInstantly")}</div>
                <h2 className="section-heading">{t(locale, "playFeatured")}</h2>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              {recommendedGames.map((g) => (
                <Link key={g.id} href={`/games/${g.slug}`} className="arcade-card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <div className="arcade-card-img-wrap">
                    <img src={g.coverImage} alt={getLocalizedGameTitle(g, locale)} className="arcade-card-img" />
                    <div className="arcade-card-play-overlay">
                      <span className="font-mono" style={{ fontSize: 10, padding: "3px 7px", borderRadius: 4, background: "rgba(6,7,10,0.86)", color: "var(--cyan)" }}>
                        {g.category}
                      </span>
                      <span className="play-chip">{t(locale, "playChip")}</span>
                    </div>
                  </div>
                  <div style={{ padding: 14 }}>
                    <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{getLocalizedGameTitle(g, locale)}</div>
                    <p style={{ margin: "6px 0 0", fontSize: 12, color: "var(--ink-muted)", lineHeight: 1.5 }}>{getLocalizedGameTagline(g, locale)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* More Guides */}
        <section style={{ marginTop: 36 }}>
          <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 12 }}>
            {t(locale, "moreGuides")}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
            {otherGuides.map((og) => (
              <Link key={og.slug} href={`/guides/${og.slug}`} className="cab-surface" style={{ padding: 16, textDecoration: "none", color: "inherit" }}>
                <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)", marginBottom: 6 }}>{og.category}</div>
                <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{og.title}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
