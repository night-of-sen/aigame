"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { GameRecord } from "@synthplay/db";
import { getLocalizedGameTagline, getLocalizedGameTitle, type Locale, t } from "@synthplay/i18n";
import { EmbedCodeModal, buildEmbedSnippet, copyTextToClipboard } from "./EmbedCodeModal";

export function EmbedGamesClient({
  games,
  locale
}: {
  games: GameRecord[];
  locale: Locale;
}) {
  const [category, setCategory] = useState("ALL");
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [modalGame, setModalGame] = useState<GameRecord | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const g of games) set.add(g.category);
    return ["ALL", ...Array.from(set).sort()];
  }, [games]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      if (category !== "ALL" && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q)
      );
    });
  }, [games, category, query]);

  const handleQuickCopy = async (game: GameRecord) => {
    const snippet = buildEmbedSnippet(game.slug, game.title, "800", "600", game.creatorName);
    const ok = await copyTextToClipboard(snippet);
    if (ok) {
      setCopiedSlug(game.slug);
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === game.slug ? null : prev));
      }, 2200);
    }
  };

  return (
    <>
      {/* Filter & Search Bar */}
      <div
        className="cab-surface"
        style={{
          padding: 16,
          marginBottom: 24,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`country-btn ${category === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(locale, "embedSearchPlaceholder")}
          className="font-mono"
          style={{
            minWidth: 220,
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid var(--hairline-strong)",
            background: "#07080d",
            color: "#fff",
            fontSize: 12
          }}
        />
      </div>

      {/* Embeddable Games Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20
        }}
      >
        {filtered.map((game) => {
          const title = getLocalizedGameTitle(game, locale);
          const tagline = getLocalizedGameTagline(game, locale);
          const isCopied = copiedSlug === game.slug;

          return (
            <div
              key={game.id}
              className="cab-surface"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden"
              }}
            >
              <div>
                <Link href={`/games/${game.slug}`} style={{ display: "block", position: "relative", aspectRatio: "16 / 9", overflow: "hidden", background: "#080a10" }}>
                  <img
                    src={game.coverImage}
                    alt={title}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <span
                    className="font-mono"
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      fontSize: 10,
                      padding: "3px 7px",
                      borderRadius: 4,
                      background: "rgba(6,7,10,0.86)",
                      color: "var(--cyan)"
                    }}
                  >
                    {game.category}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      fontSize: 10,
                      padding: "3px 7px",
                      borderRadius: 4,
                      background: "rgba(6,7,10,0.86)",
                      color: "var(--volt)"
                    }}
                  >
                    {game.totalValidPlays.toLocaleString()} {t(locale, "playsSuffix")}
                  </span>
                </Link>

                <div style={{ padding: "16px 18px 12px" }}>
                  <Link href={`/games/${game.slug}`} style={{ textDecoration: "none" }}>
                    <h2 className="font-display" style={{ margin: "0 0 6px", fontSize: 18, color: "#fff" }}>
                      {title}
                    </h2>
                  </Link>
                  <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-muted)", lineHeight: 1.55 }}>
                    {tagline}
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: "12px 18px 16px",
                  borderTop: "1px solid var(--hairline)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  alignItems: "center",
                  justifyContent: "space-between"
                }}
              >
                <button
                  type="button"
                  onClick={() => handleQuickCopy(game)}
                  className="btn-volt font-mono"
                  style={{ padding: "7px 12px", fontSize: 11, flex: "1 1 auto" }}
                >
                  {isCopied ? t(locale, "embedCopied") : t(locale, "embedCopyCode")}
                </button>
                <button
                  type="button"
                  onClick={() => setModalGame(game)}
                  className="btn-steel font-mono"
                  style={{ padding: "7px 10px", fontSize: 11 }}
                  title="Customize iframe size"
                >
                  SIZE
                </button>
                <a
                  href={`/embed/${game.slug}${game.creatorName ? `?ref=${encodeURIComponent(game.creatorName)}&src=embed` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-steel font-mono"
                  style={{ padding: "7px 10px", fontSize: 11, textDecoration: "none" }}
                  title="Preview standalone embed"
                >
                  ↗
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Integration Guide */}
      <section className="cab-surface" style={{ marginTop: 36, padding: 24 }}>
        <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", marginBottom: 8, letterSpacing: "0.08em" }}>
          HOW TO EMBED ON YOUR SITE
        </div>
        <h2 className="font-display" style={{ margin: "0 0 12px", fontSize: 20, color: "#fff" }}>
          Free for Game Blogs, Newsletters &amp; Communities
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
          <div>
            <strong style={{ color: "var(--cyan)" }}>1. Pick any HTML5 game</strong>
            <p style={{ margin: "6px 0 0" }}>Click <code>&lt;/&gt; COPY EMBED CODE</code> on any card above or under any game player.</p>
          </div>
          <div>
            <strong style={{ color: "var(--cyan)" }}>2. Paste into HTML / WordPress</strong>
            <p style={{ margin: "6px 0 0" }}>Drop the <code>&lt;iframe&gt;</code> snippet into a Custom HTML block in WordPress, Ghost, Webflow, or plain HTML.</p>
          </div>
          <div>
            <strong style={{ color: "var(--cyan)" }}>3. Zero maintenance</strong>
            <p style={{ margin: "6px 0 0" }}>Hosted on SYNTHPLAY with lazy loading, fullscreen support, and mobile controls built in.</p>
          </div>
        </div>
      </section>

      {modalGame && (
        <EmbedCodeModal
          slug={modalGame.slug}
          title={modalGame.title}
          creatorName={modalGame.creatorName}
          locale={locale}
          onClose={() => setModalGame(null)}
        />
      )}
    </>
  );
}
