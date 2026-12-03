"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { GameRecord, ReviewRecord, ScoreRecord } from "@synthplay/db";
import {
  SUPPORTED_LOCALES,
  getLocalizedAiPromptNote,
  getLocalizedGameTagline,
  getLocalizedGameTitle,
  type Locale,
  t
} from "@synthplay/i18n";
import { readFavoriteIds, toggleFavoriteId } from "@/lib/favorites";
import { persistClientLocale, readClientLocaleCookie } from "@/lib/localeClient";
import { ArcadeCabinetModal } from "./ArcadeCabinetModal";
import { EmbedCodeModal } from "./EmbedCodeModal";
import { AdSenseSlot } from "./AdSenseSlot";
import { TurnstileWidget } from "./TurnstileWidget";
import { AiToolsShelf } from "./AiToolsShelf";
import { IconPlay, IconShield, IconSpark, IconTrophy } from "./Icons";

export function GameDetailClient({
  game,
  initialReviews,
  initialScores = [],
  relatedGames = [],
  initialLocale = "en"
}: {
  game: GameRecord;
  initialReviews: ReviewRecord[];
  initialScores?: ScoreRecord[];
  relatedGames?: GameRecord[];
  initialLocale?: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [playing, setPlaying] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const playingRef = useRef(false);
  const modalPushedRef = useRef(false);
  const [plays, setPlays] = useState(game.totalValidPlays);
  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const [scores, setScores] = useState<ScoreRecord[]>(initialScores);
  const [gameplayScore, setGameplayScore] = useState(5);
  const [visualScore, setVisualScore] = useState(5);
  const [aiScore, setAiScore] = useState(5);
  const [comment, setComment] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [copied, setCopied] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const displayTitle = getLocalizedGameTitle(game, locale);
  const displayTagline = getLocalizedGameTagline(game, locale);
  const displayAiNote = getLocalizedAiPromptNote(game, locale);

  // Keep locale in sync with synthplay_locale cookie across soft navigations / bfcache
  useEffect(() => {
    const saved = readClientLocaleCookie();
    if (saved && saved !== locale) {
      setLocale(saved);
    }
  }, []);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    persistClientLocale(next);
  };

  const refreshScores = useCallback(() => {
    fetch(`/api/scores?gameId=${encodeURIComponent(game.id)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.scores)) setScores(d.scores);
      })
      .catch(() => {});
  }, [game.id]);

  useEffect(() => {
    playingRef.current = playing;
    if (!playing) refreshScores();
  }, [playing, refreshScores]);

  useEffect(() => {
    setIsFav(readFavoriteIds().includes(game.id));
  }, [game.id]);

  useEffect(() => {
    const onPopState = (ev: PopStateEvent) => {
      const st = ev.state as { spDetailModal?: boolean } | null;
      if (playingRef.current && !st?.spDetailModal) {
        modalPushedRef.current = false;
        setPlaying(false);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openCabinet = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.history.pushState({ spDetailModal: true }, "", "#play");
        modalPushedRef.current = true;
      } catch {
        modalPushedRef.current = false;
      }
    }
    setPlaying(true);
  }, []);

  const closeCabinet = useCallback(() => {
    if (typeof window !== "undefined" && modalPushedRef.current) {
      modalPushedRef.current = false;
      setPlaying(false);
      window.history.back();
      return;
    }
    setPlaying(false);
  }, []);

  const handleToggleFav = () => {
    const next = toggleFavoriteId(game.id);
    setIsFav(next.includes(game.id));
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/games/${game.slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameplayScore, visualScore, aiScore, comment, turnstileToken })
      });
      const data = await res.json();
      if (res.ok && data.review) {
        setReviews((prev) => [data.review, ...prev]);
        setComment("");
        setMsg(t(locale, "reviewPublishedMsg"));
      } else {
        setMsg(data.error || t(locale, "reviewFailedMsg"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const shareUrl = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canonicalUrl = `https://synthplay.games/games/${game.slug}`;
  const shareText = `Play ${displayTitle} free in your browser on SYNTHPLAY (${game.category}) — zero downloads!`;
  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(canonicalUrl)}`;
  const redditShareHref = `https://www.reddit.com/submit?url=${encodeURIComponent(canonicalUrl)}&title=${encodeURIComponent(`${displayTitle} — SYNTHPLAY`)}`;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", color: "var(--ink)" }}>
      <header className="sp-header">
        <div className="sp-header-inner">
          <Link href="/" className="sp-brand">
            <div className="sp-logo-mark">
              <img
                src="/brand-logo.png"
                alt="SYNTHPLAY"
                width={40}
                height={40}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>SYNTHPLAY</div>
              <div className="font-mono sp-brand-sub">← {t(locale, "backToArcade")}</div>
            </div>
          </Link>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => handleLocaleChange(e.target.value as Locale)}
              className="sp-select sp-ctrl-select font-mono"
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} · {l.native}
                </option>
              ))}
            </select>
            <a
              href={xShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-steel sp-ctrl-pill sp-tablet-up-ctrl font-mono"
              style={{ textDecoration: "none" }}
            >
              <span>{t(locale, "postOnX")} ↗</span>
            </a>
            <a
              href={redditShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-steel sp-ctrl-pill sp-tablet-up-ctrl font-mono"
              style={{ textDecoration: "none" }}
            >
              <span>{t(locale, "shareReddit")} ↗</span>
            </a>
            <button
              type="button"
              className="btn-steel sp-ctrl-pill font-mono"
              style={{
                borderColor: isFav ? "var(--volt)" : undefined,
                color: isFav ? "var(--volt)" : undefined
              }}
              onClick={handleToggleFav}
            >
              <span>{isFav ? t(locale, "savedBtn") : t(locale, "saveBtn")}</span>
            </button>
            <button type="button" className="btn-steel sp-ctrl-pill font-mono" onClick={shareUrl}>
              <span>{copied ? t(locale, "copiedBtn") : t(locale, "copyLinkBtn")}</span>
            </button>
            <button type="button" className="btn-volt sp-signin-btn" onClick={openCabinet}>
              <IconPlay size={14} />
              <span>{t(locale, "playFreeBtn")}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="sp-container" style={{ paddingTop: 34, paddingBottom: 72 }}>
        {/* Hero Key Art Banner */}
        <div className="cab-energy-border" style={{ overflow: "hidden", marginBottom: 28 }}>
          <div style={{ position: "relative", minHeight: 360, display: "flex", alignItems: "flex-end" }}>
            <img
              src={game.coverImage}
              alt={displayTitle}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(6,7,10,0.96) 0%, rgba(6,7,10,0.45) 55%, rgba(6,7,10,0.25) 100%)" }} />
            <div style={{ position: "relative", zIndex: 2, padding: 28, width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
              <div>
                <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", letterSpacing: "0.14em" }}>
                  [{game.creatorCountryCode}] {game.category} · {game.playType.toUpperCase()} · {t(locale, "freeOnlineBadge")}
                </div>
                <h1 className="font-display" style={{ margin: "8px 0 10px", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
                  {displayTitle}
                </h1>
                <p style={{ maxWidth: 660, color: "#d5dae6", margin: 0, lineHeight: 1.6 }}>
                  {displayTagline}
                </p>
              </div>
              <button type="button" className="btn-volt" onClick={openCabinet}>
                <IconPlay size={16} />
                <span>{t(locale, "bootArcadeCabinet")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Embed Widget Action Bar below Player */}
        <div
          className="cab-surface font-mono"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            padding: "12px 18px",
            marginBottom: 24,
            fontSize: 12
          }}
        >
          <div style={{ color: "var(--ink-muted)" }}>
            <span style={{ color: "var(--cyan)", fontWeight: 700 }}>&lt;/&gt; FREE EMBED</span>
            {" · "}Add <strong style={{ color: "#fff" }}>{displayTitle}</strong> to your blog, website, or community for free.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <button
              type="button"
              className="btn-steel font-mono"
              onClick={() => setEmbedOpen(true)}
              style={{ padding: "8px 14px", fontSize: 12, borderColor: "rgba(0,240,212,0.45)", color: "var(--cyan)" }}
            >
              &lt;/&gt; Embed This Game
            </button>
            <Link
              href="/embed-games"
              className="font-mono"
              style={{ fontSize: 11, color: "var(--ink-muted)", textDecoration: "none", padding: "6px 8px" }}
            >
              ALL EMBED GAMES →
            </Link>
          </div>
        </div>

        {/* Info + Global Leaderboard + Reviews Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
            {/* Per-Game Global Leaderboard (Top 15) */}
            <div className="cab-surface" style={{ padding: 22, borderColor: "rgba(243,255,0,0.3)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--volt)", display: "flex", alignItems: "center", gap: 6, letterSpacing: "0.08em" }}>
                  <IconTrophy size={15} />
                  <span>{t(locale, "globalLeaderboard")} (TOP {Math.max(10, scores.length)})</span>
                </div>
                <button type="button" className="btn-volt font-mono" onClick={openCabinet} style={{ padding: "6px 12px", fontSize: 11 }}>
                  <IconPlay size={11} />
                  <span>{t(locale, "challengeRank1")}</span>
                </button>
              </div>

              {scores.length === 0 ? (
                <div style={{ padding: "18px 14px", background: "#0a0c12", borderRadius: 8, border: "1px dashed var(--hairline)", textAlign: "center" }}>
                  <div className="font-display" style={{ fontSize: 15, color: "#fff", marginBottom: 4 }}>
                    {t(locale, "noHighScoresTitle")}
                  </div>
                  <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 12 }}>
                    {t(locale, "noHighScoresDesc")}
                  </div>
                  <button type="button" className="btn-volt font-mono" onClick={openCabinet} style={{ padding: "8px 16px", fontSize: 11 }}>
                    {t(locale, "playAndClaim1")}
                  </button>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 6 }}>
                  {scores.slice(0, 15).map((sc, idx) => {
                    const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
                    const highlight = idx === 0;
                    return (
                      <div
                        key={sc.id}
                        className="font-mono"
                        style={{
                          display: "grid",
                          gridTemplateColumns: "40px 1fr auto",
                          alignItems: "center",
                          gap: 10,
                          padding: "9px 12px",
                          borderRadius: 6,
                          background: highlight ? "rgba(243,255,0,0.09)" : "#0a0c12",
                          border: `1px solid ${highlight ? "rgba(243,255,0,0.4)" : "var(--hairline)"}`,
                          fontSize: 12
                        }}
                      >
                        <span style={{ fontWeight: 800, color: highlight ? "var(--volt)" : "var(--ink-muted)" }}>{medal}</span>
                        <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          <span style={{ color: "var(--cyan)", marginRight: 6 }}>[{sc.countryCode}]</span>
                          <span style={{ color: "#fff", fontWeight: highlight ? 700 : 500 }}>{sc.playerName}</span>
                        </div>
                        <span style={{ fontWeight: 800, color: highlight ? "var(--volt)" : "#e2e8f0", fontVariantNumeric: "tabular-nums" }}>
                          {sc.score.toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="cab-surface" style={{ padding: 22 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 10 }}>
                {t(locale, "aiWorkflowTitle")}
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 14, color: "#d5dae6", lineHeight: 1.6 }}>
                {displayAiNote}
              </p>
              <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 11 }}>
                {game.aiTools.map((tool) => (
                  <span key={tool} style={{ padding: "5px 10px", borderRadius: 5, background: "rgba(243,255,0,0.1)", border: "1px solid rgba(243,255,0,0.35)", color: "var(--volt)" }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="cab-surface" style={{ padding: 22, display: "grid", gap: 12 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: 6 }}>
                <IconShield size={14} /> {t(locale, "sandboxStatsTitle")}
              </div>
              <div className="font-mono" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                <div style={{ padding: 12, background: "#0a0c12", borderRadius: 6 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "var(--volt)" }}>{plays.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{t(locale, "verifiedPlays")}</div>
                </div>
                <div style={{ padding: 12, background: "#0a0c12", borderRadius: 6 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "var(--cyan)" }}>★ {game.rating.toFixed(2)}</div>
                  <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{t(locale, "avgRating")}</div>
                </div>
                <div style={{ padding: 12, background: "#0a0c12", borderRadius: 6 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{game.securityScore}/100</div>
                  <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{t(locale, "sandboxScore")}</div>
                </div>
              </div>

              <div style={{ paddingTop: 10, borderTop: "1px solid var(--hairline)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div>
                  <Link
                    href={`/u/${encodeURIComponent(game.creatorName)}`}
                    className="font-display"
                    style={{ fontSize: 14, fontWeight: 700, color: "var(--volt)", textDecoration: "none" }}
                  >
                    @{game.creatorName} [{game.creatorCountryCode}] — {t(locale, "viewCreatorProfile")} ↗
                  </Link>
                  <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>{t(locale, "zeroCommissionTip")}</div>
                </div>
                {game.creatorTipUrl && (
                  <a
                    href={game.creatorTipUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-crimson"
                    style={{ padding: "8px 14px", fontSize: 12 }}
                  >
                    <IconSpark size={13} /> {t(locale, "tipCreatorBtn")}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Community 4-Dimension Reviews */}
          <div className="cab-surface" style={{ padding: 22, display: "grid", gap: 16, alignContent: "start" }}>
            <div className="font-display" style={{ fontSize: 17, fontWeight: 700 }}>
              {t(locale, "communityReviews")} ({reviews.length})
            </div>

            <form onSubmit={submitReview} style={{ display: "grid", gap: 10, paddingBottom: 14, borderBottom: "1px solid var(--hairline)" }}>
              <div className="font-mono" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontSize: 11 }}>
                <label>
                  {t(locale, "ratingGameplay")}: {gameplayScore}★
                  <input type="range" min={1} max={5} value={gameplayScore} onChange={(e) => setGameplayScore(Number(e.target.value))} style={{ width: "100%" }} />
                </label>
                <label>
                  {t(locale, "ratingVisuals")}: {visualScore}★
                  <input type="range" min={1} max={5} value={visualScore} onChange={(e) => setVisualScore(Number(e.target.value))} style={{ width: "100%" }} />
                </label>
                <label>
                  {t(locale, "ratingAiMagic")}: {aiScore}★
                  <input type="range" min={1} max={5} value={aiScore} onChange={(e) => setAiScore(Number(e.target.value))} style={{ width: "100%" }} />
                </label>
              </div>
              <textarea
                className="sp-textarea"
                rows={3}
                required
                placeholder={t(locale, "reviewPlaceholder")}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <TurnstileWidget onToken={setTurnstileToken} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>{msg || ""}</span>
                <button type="submit" className="btn-volt" style={{ padding: "8px 16px", fontSize: 12 }} disabled={submitting}>
                  <span>{submitting ? t(locale, "postingReviewBtn") : t(locale, "postReviewBtn")}</span>
                </button>
              </div>
            </form>

            <div style={{ display: "grid", gap: 10 }}>
              {reviews.map((r) => (
                <div key={r.id} style={{ padding: 12, borderRadius: 8, background: "#0a0c12", border: "1px solid var(--hairline)" }}>
                  <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 6 }}>
                    <span style={{ color: "#fff", fontWeight: 700 }}>@{r.authorName} [{r.authorCountry}]</span>
                    <span style={{ color: "var(--volt)" }}>
                      ★ {r.rating}.0 ({t(locale, "reviewTagPlay")} {r.gameplayScore} · {t(locale, "reviewTagArt")} {r.visualScore} · {t(locale, "reviewTagAi")} {r.aiScore})
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "#cfd5e3", lineHeight: 1.5 }}>{r.comment}</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="font-mono" style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                  {t(locale, "noReviewsYet")}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Free Games Shelf (Internal Linking + Retention) */}
        {relatedGames.length > 0 && (
          <section style={{ marginTop: 36 }}>
            <div className="section-bar">
              <div>
                <div className="section-index">{t(locale, "nextCabinetKicker")}</div>
                <h2 className="section-heading">{t(locale, "moreFreeGamesHeading")}</h2>
              </div>
              <Link href="/" className="btn-steel font-mono" style={{ padding: "8px 14px", fontSize: 11, textDecoration: "none" }}>
                {t(locale, "allGamesBtn")}
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
              {relatedGames.map((rg) => {
                const rgTitle = getLocalizedGameTitle(rg, locale);
                const rgTagline = getLocalizedGameTagline(rg, locale);
                return (
                  <Link
                    key={rg.id}
                    href={`/games/${rg.slug}`}
                    className="arcade-card"
                    style={{ textDecoration: "none", color: "inherit", display: "block" }}
                  >
                    <div className="arcade-card-img-wrap">
                      <img src={rg.coverImage} alt={rgTitle} className="arcade-card-img" />
                      <div className="arcade-card-play-overlay">
                        <span className="font-mono" style={{ fontSize: 10, padding: "3px 7px", borderRadius: 4, background: "rgba(6,7,10,0.86)", border: "1px solid rgba(0,240,212,0.5)", color: "var(--cyan)" }}>
                          [{rg.creatorCountryCode}] {rg.category}
                        </span>
                        <span className="play-chip">{t(locale, "playChip")}</span>
                      </div>
                    </div>
                    <div style={{ padding: "14px 16px" }}>
                      <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{rgTitle}</div>
                      <p style={{ fontSize: 12, color: "var(--ink-muted)", margin: "6px 0 0", lineHeight: 1.5 }}>{rgTagline}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <div style={{ marginTop: 28 }}>
          <AiToolsShelf compact locale={locale} />
        </div>

        <AdSenseSlot
          slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME}
          onOpenSponsor={() => { window.location.href = "/"; }}
          label={t(locale, "gameCabinetSponsor")}
          locale={locale}
        />
      </main>

      {playing && (
        <ArcadeCabinetModal
          game={game}
          playerCountry="JP"
          locale={locale}
          onClose={closeCabinet}
          onPlayCounted={(_id, total) => setPlays(total)}
          onOpenSponsor={() => { window.location.href = "/"; }}
        />
      )}

      {embedOpen && (
        <EmbedCodeModal
          slug={game.slug}
          title={game.title}
          onClose={() => setEmbedOpen(false)}
        />
      )}
    </div>
  );
}
