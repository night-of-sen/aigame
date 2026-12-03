import React from "react";
import type { Metadata } from "next";
import { loadFullStore } from "@synthplay/db";
import { detectServerLocale } from "@/lib/locale";
import { SubpageHeader } from "@/components/SubpageHeader";
import { EmbedGamesClient } from "@/components/EmbedGamesClient";

export const dynamic = "force-dynamic";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Embed Free HTML5 Games on Your Website — Embed Widget Directory",
  description:
    "Browse popular free HTML5 & WebGL browser games ready to embed on your blog, gaming portal, or community with one-click copy iframe code. Zero API keys, mobile & fullscreen ready.",
  alternates: { canonical: `${BASE_URL}/embed-games` },
  openGraph: {
    title: "Embed Free HTML5 Games on Your Website — SYNTHPLAY",
    description:
      "Copy free HTML5 iframe embed codes for popular 2D & 3D browser games. Instant loading, fullscreen support, and zero hosting cost.",
    url: `${BASE_URL}/embed-games`,
    siteName: "SYNTHPLAY",
    type: "website"
  }
};

export default async function EmbedGamesDirectoryPage() {
  const [locale, store] = await Promise.all([detectServerLocale(), loadFullStore()]);
  const publishedGames = store.games
    .filter((g) => g.status === "published")
    .sort((a, b) => b.totalValidPlays - a.totalValidPlays);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <SubpageHeader
        initialLocale={locale}
        links={[
          { href: "/guides", labelKey: "navGuides", variant: "steel" },
          { href: "/", labelKey: "arcadeHome", variant: "volt" }
        ]}
      />

      <main className="sp-container" style={{ paddingTop: 38, paddingBottom: 76 }}>
        <div className="section-bar">
          <div>
            <div className="section-index">&lt;/&gt; PUBLISHER &amp; BLOGGER EMBED DIRECTORY</div>
            <h1 className="section-heading">EMBED FREE HTML5 GAMES ({publishedGames.length})</h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, maxWidth: 740, marginTop: 8, lineHeight: 1.65 }}>
              Add playable HTML5 &amp; WebGL games to your blog, website, or community in seconds. Every embed uses a clean fullscreen player at <code>/embed/&#123;slug&#125;</code> with lazy loading and zero downloads.
            </p>
          </div>
        </div>

        <EmbedGamesClient games={publishedGames} locale={locale} />
      </main>
    </div>
  );
}
