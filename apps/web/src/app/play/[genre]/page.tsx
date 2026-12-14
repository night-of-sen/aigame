import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { detectServerLocale } from "@/lib/locale";
import { safeJsonLd } from "@/lib/safeHtml";
import { SubpageHeader } from "@/components/SubpageHeader";
import { t, getLocalizedGameTitle, getLocalizedGameTagline } from "@synthplay/i18n";
import type { Metadata } from "next";
import { loadFullStore } from "@synthplay/db";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");
const VALID_GENRE_RE = /^[a-z0-9-]{1,40}$/;

function normalizeGenreSlug(cat: string): string {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatGenreLabel(slug: string): string {
  return slug.replace(/-/g, " ").toUpperCase();
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ genre: string }>;
}): Promise<Metadata> {
  const { genre } = await params;
  const genreSlug = decodeURIComponent(genre).trim().toLowerCase();
  if (!VALID_GENRE_RE.test(genreSlug)) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false }
    };
  }
  const label = genreSlug === "all" ? "ALL FREE HTML5 & AI" : formatGenreLabel(genreSlug);
  const canonical = `${BASE_URL}/play/${genreSlug}`;

  return {
    title: `Free Online ${label} Browser Games (No Download)`,
    description: `Play free ${label.toLowerCase()} HTML5, WebGL, and AI-crafted browser games instantly on SYNTHPLAY. Works on desktop, iPad, and mobile with zero downloads.`,
    keywords: [
      `free ${label.toLowerCase()} browser games`,
      `${label.toLowerCase()} HTML5 games`,
      "no download online games",
      "AI browser games",
      "SYNTHPLAY"
    ],
    robots: { index: false, follow: true },
    alternates: { canonical },
    openGraph: {
      title: `Free Online ${label} Games on SYNTHPLAY`,
      description: `Instant browser ${label.toLowerCase()} HTML5 & AI games — zero downloads, free forever.`,
      url: canonical,
      siteName: "SYNTHPLAY",
      type: "website"
    }
  };
}

export default async function PlayGenreLandingPage({
  params
}: {
  params: Promise<{ genre: string }>;
}) {
  const { genre } = await params;
  const genreSlug = decodeURIComponent(genre).trim().toLowerCase();
  if (!VALID_GENRE_RE.test(genreSlug)) {
    notFound();
  }
  const locale = await detectServerLocale();
  const store = await loadFullStore();
  const published = store.games.filter((g) => g.status === "published");
  const allGenres = Array.from(new Set(published.map((g) => normalizeGenreSlug(g.category)))).sort();

  const matching =
    genreSlug === "all" || genreSlug === "ai-games"
      ? published
      : published.filter((g) => normalizeGenreSlug(g.category) === genreSlug);

  const label = genreSlug === "all" ? "ALL FREE AI & HTML5" : formatGenreLabel(genreSlug);
  const canonical = `${BASE_URL}/play/${genreSlug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `Free Online ${label} Browser Games`,
        url: canonical,
        description: `Curated collection of free ${label.toLowerCase()} HTML5 and AI-crafted browser games playable instantly on SYNTHPLAY.`
      },
      {
        "@type": "ItemList",
        numberOfItems: matching.length,
        itemListElement: matching.map((g, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: g.title,
          url: `${BASE_URL}/games/${g.slug}`
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SYNTHPLAY", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: `${label} Games`, item: canonical }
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

      <SubpageHeader initialLocale={locale} links={[{ href: "/guides", labelKey: "navGuides", variant: "steel" }, { href: "/", labelKey: "arcadeHome", variant: "volt" }]} />

      <main className="sp-container" style={{ paddingTop: 38, paddingBottom: 76 }}>
        <div className="section-bar">
          <div>
            <div className="section-index">{t(locale, "genreKicker")}</div>
            <h1 className="section-heading">{t(locale, "genreHeading").replace("{label}", label).replace("{n}", String(matching.length))}</h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, maxWidth: 720, marginTop: 8, lineHeight: 1.65 }}>
              {t(locale, "genreDesc").replace("{label}", label.toLowerCase())}
            </p>
          </div>
        </div>

        {/* Cross-Genre Internal Links */}
        <div className="country-bar" style={{ marginBottom: 24 }}>
          <Link href="/play/all" className={`country-btn ${genreSlug === "all" ? "active" : ""}`} style={{ textDecoration: "none" }}>
            {t(locale, "allGamesChip")}
          </Link>
          {allGenres.map((gSlug) => (
            <Link
              key={gSlug}
              href={`/play/${gSlug}`}
              className={`country-btn ${genreSlug === gSlug ? "active" : ""}`}
              style={{ textDecoration: "none" }}
            >
              {formatGenreLabel(gSlug)}
            </Link>
          ))}
        </div>

        <div className="catalog-grid">
          {matching.map((g) => (
            <Link key={g.id} href={`/games/${g.slug}`} className="arcade-card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
              <div className="arcade-card-img-wrap">
                <img src={g.coverImage} alt={getLocalizedGameTitle(g, locale)} className="arcade-card-img" />
                <div className="arcade-card-play-overlay">
                  <span className="font-mono" style={{ fontSize: 10, padding: "3px 7px", borderRadius: 4, background: "rgba(6,7,10,0.86)", color: "var(--cyan)" }}>
                    [{g.creatorCountryCode}] {g.category}
                  </span>
                  <span className="play-chip">{t(locale, "playNowChip")}</span>
                </div>
              </div>
              <div style={{ padding: "15px 17px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <h2 className="font-display" style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#fff" }}>
                    {getLocalizedGameTitle(g, locale)}
                  </h2>
                  <span className="font-mono" style={{ fontSize: 12, color: "var(--volt)" }}>★ {g.rating.toFixed(2)}</span>
                </div>
                <p style={{ fontSize: 12.5, color: "var(--ink-muted)", margin: "8px 0 12px", lineHeight: 1.5 }}>
                  {getLocalizedGameTagline(g, locale)}
                </p>
                <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--ink-muted)", paddingTop: 10, borderTop: "1px solid var(--hairline)" }}>
                  <span>{t(locale, "byPrefix")}{g.creatorName}</span>
                  <span style={{ color: "var(--cyan)" }}>{g.aiTools.slice(0, 2).map((tool) => `#${tool}`).join(" ")}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
