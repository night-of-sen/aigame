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
import { buildGameEditorialContent } from "@/lib/gameEditorial";
import { EmbedCodeModal } from "./EmbedCodeModal";
import { BuiltInGameRouter } from "./games/BuiltInGameRouter";
import { AdSenseSlot } from "./AdSenseSlot";
import { TurnstileWidget } from "./TurnstileWidget";
import { AiToolsShelf } from "./AiToolsShelf";
import { IconPlay, IconShield, IconSpark, IconTrophy } from "./Icons";

const INLINE_ASSET_VERSION = "v=20261203";

export function GameDetailClient({
  game,
  initialReviews,
  initialScores = [],
  relatedGames = [],
  initialLocale = "en",
  isProSupporter = false
}: {
  game: GameRecord;
  initialReviews: ReviewRecord[];
  initialScores?: ScoreRecord[];
  relatedGames?: GameRecord[];
  initialLocale?: Locale;
  isProSupporter?: boolean;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [playing, setPlaying] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const [isFull, setIsFull] = useState(false);
  const [sdkScore, setSdkScore] = useState(0);
  const [submittingScore, setSubmittingScore] = useState(false);
  const [scoreStatus, setScoreStatus] = useState<string | null>(null);
  const [reportedBroken, setReportedBroken] = useState(false);
  const [heartbeatSent, setHeartbeatSent] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (!playing) {
      setIframeLoading(false);
      return;
    }
    setIframeLoading(true);
    const tmr = window.setTimeout(() => setIframeLoading(false), 4500);
    return () => window.clearTimeout(tmr);
  }, [playing, restartKey]);
  const [plays, setPlays] = useState(game.totalValidPlays);
  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const [scores, setScores] = useState<ScoreRecord[]>(initialScores);
  const [gameplayScore, setGameplayScore] = useState(5);
  const [visualScore, setVisualScore] = useState(5);
  const [aiScore, setAiScore] = useState(5);
  const [comment, setComment] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const displayTitle = getLocalizedGameTitle(game, locale);
  const displayTagline = getLocalizedGameTagline(game, locale);
  const displayAiNote = getLocalizedAiPromptNote(game, locale);

  const resolvedSandboxUrl = game.sandboxUrl
    ? game.sandboxUrl.startsWith("/arcade/")
      ? `${game.sandboxUrl}${game.sandboxUrl.includes("?") ? "&" : "?"}${INLINE_ASSET_VERSION}`
      : game.sandboxUrl
    : undefined;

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
    setIsFav(readFavoriteIds().includes(game.id));
  }, [game.id]);

  // Listen for fullscreen changes
  useEffect(() => {
    const onFs = () => {
      const d = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFull(Boolean(document.fullscreenElement || d.webkitFullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
    };
  }, []);

  // Listen for synthplay-sdk SCORE messages from inline game iframe
  useEffect(() => {
    if (!playing) return;
    const onMessage = (ev: MessageEvent) => {
      if (!iframeRef.current?.contentWindow || ev.source !== iframeRef.current.contentWindow) return;
      const data = ev.data;
      if (!data || typeof data !== "object") return;
      if (data.source === "synthplay-sdk" && data.type === "SCORE" && typeof data.score === "number" && data.score > 0) {
        setSdkScore((prev) => Math.max(prev, Math.floor(data.score)));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [playing]);

  // Capture creator ?ref attribution parameter into first-party cookie (PRD Section 10)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const rawRef = new URLSearchParams(window.location.search).get("ref")?.trim() || "";
    if (/^[a-zA-Z0-9_-]{2,40}$/.test(rawRef)) {
      document.cookie = `sp_ref=${encodeURIComponent(rawRef)}; path=/; max-age=31536000; samesite=lax`;
    }
  }, []);

  // Verified play heartbeat after 10s of inline play with share-link attribution
  useEffect(() => {
    if (!playing || heartbeatSent) return;
    const timer = window.setTimeout(() => {
      setHeartbeatSent(true);
      let refHandle = "";
      if (typeof window !== "undefined") {
        const urlRef = new URLSearchParams(window.location.search).get("ref")?.trim() || "";
        const cookieMatch = document.cookie.match(/(?:^|;\s*)sp_ref=([^;]+)/);
        const cookieRef = cookieMatch ? decodeURIComponent(cookieMatch[1]) : "";
        const candidate = urlRef || cookieRef;
        if (/^[a-zA-Z0-9_-]{2,40}$/.test(candidate)) {
          refHandle = candidate;
        }
      }
      fetch("/api/play-heartbeat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameId: game.id,
          countryCode: "US",
          visibleSeconds: 10,
          ref: refHandle || undefined,
          source: refHandle ? "share_link" : "direct"
        })
      })
        .then((r) => r.json())
        .then((d) => {
          if (typeof d.totalValidPlays === "number") setPlays(d.totalValidPlays);
        })
        .catch(() => {});
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [playing, heartbeatSent, game.id]);

  const toggleFullscreen = useCallback(async () => {
    const el = stageRef.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    if (!el) return;
    if (isFull) {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
      } catch {}
      setIsFull(false);
      return;
    }
    try {
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      setIsFull(true);
    } catch {
      setIsFull(true);
    }
  }, [isFull]);

  const handleSubmitScore = async () => {
    if (sdkScore <= 0 || submittingScore) return;
    setSubmittingScore(true);
    setScoreStatus(null);
    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameId: game.id, score: sdkScore, countryCode: "US" })
      });
      const data = await res.json();
      if (res.ok) {
        if (Array.isArray(data.scores)) setScores(data.scores);
        setScoreStatus(
          data.saved
            ? `${t(locale, "newRecordSaved")}${data.personalBest.toLocaleString()}!`
            : `${t(locale, "personalBestLabel")}${data.personalBest.toLocaleString()}`
        );
        refreshScores();
      } else {
        setScoreStatus(data.error || "Failed to save score.");
      }
    } catch {
      setScoreStatus("Network error while saving score.");
    } finally {
      setSubmittingScore(false);
    }
  };

  const handleReportBroken = async () => {
    if (reportedBroken) return;
    setReportedBroken(true);
    try {
      await fetch("/api/games/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameId: game.id, slug: game.slug, reason: "Player reported broken/unresponsive game" })
      });
    } catch {}
  };

  const openCabinet = useCallback(() => {
    setPlaying(true);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const handleBuiltInScore = useCallback((score: number) => {
    if (score > 0) setSdkScore((prev) => Math.max(prev, Math.floor(score)));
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
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    } catch {
      setMsg(t(locale, "reviewFailedMsg"));
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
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
          <Link href="/" className="sp-brand" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="sp-logo-mark" style={{ borderRadius: 10, overflow: "hidden" }}>
              <img
                src="/brand-logo.png"
                alt="SynthPlay"
                width={36}
                height={36}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div className="sp-brand-text">
              <div className="font-display" style={{ fontSize: 18, fontWeight: 800, lineHeight: 1.05, color: "#fff" }}>
                SynthPlay
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-muted)", fontWeight: 500 }}>
                ← {t(locale, "backToArcade")}
              </div>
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

      <main className="sp-container" style={{ paddingTop: 26, paddingBottom: 72 }}>
        {/* Inline 16:9 Playable Stage (CrazyGames / Poki style) */}
        <div
          ref={stageRef}
          className="sp-inline-stage"
          style={
            isFull
              ? { position: "fixed", inset: 0, zIndex: 100000, width: "100vw", height: "100dvh", maxHeight: "none", borderRadius: 0 }
              : { marginBottom: 14 }
          }
        >
          {playing ? (
            <>
              {resolvedSandboxUrl ? (
                <iframe
                  ref={iframeRef}
                  key={restartKey}
                  title={displayTitle}
                  src={resolvedSandboxUrl}
                  onLoad={() => setIframeLoading(false)}
                  allow="fullscreen; pointer-lock; autoplay; gamepad"
                  allowFullScreen
                  sandbox={
                    resolvedSandboxUrl.startsWith("/arcade/") ||
                    (resolvedSandboxUrl.startsWith("https://") &&
                      typeof window !== "undefined" &&
                      !resolvedSandboxUrl.startsWith(window.location.origin + "/"))
                      ? "allow-scripts allow-pointer-lock allow-same-origin"
                      : "allow-scripts allow-pointer-lock"
                  }
                  style={{ width: "100%", height: "100%", border: 0, display: "block", background: "#07080b" }}
                />
              ) : game.sandboxHtml ? (
                <iframe
                  key={restartKey}
                  title={displayTitle}
                  srcDoc={game.sandboxHtml}
                  onLoad={() => setIframeLoading(false)}
                  allow="fullscreen; pointer-lock; autoplay"
                  allowFullScreen
                  sandbox="allow-scripts allow-pointer-lock"
                  style={{ width: "100%", height: "100%", border: 0, display: "block", background: "#07080b" }}
                />
              ) : (
                <div key={restartKey} style={{ width: "100%", height: "100%", overflow: "hidden" }}>
                  <BuiltInGameRouter game={game} onScore={handleBuiltInScore} />
                </div>
              )}
              {iframeLoading && (resolvedSandboxUrl || game.sandboxHtml) && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 8,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    background: "rgba(15, 17, 23, 0.88)",
                    pointerEvents: "none"
                  }}
                >
                  <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>
                    {displayTitle}
                  </div>
                  <div className="font-mono" style={{ fontSize: 12, color: "var(--cyan)" }}>
                    Loading game...
                  </div>
                </div>
              )}
              {isFull && (
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="btn-steel font-mono"
                  style={{ position: "absolute", left: 10, bottom: 10, zIndex: 10, padding: "7px 12px", fontSize: 11, opacity: 0.9 }}
                >
                  ✕ {t(locale, "backBtn")}
                </button>
              )}
            </>
          ) : (
            <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 28 }}>
              <img
                src={game.coverImage}
                alt={displayTitle}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.68)" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 45%, rgba(15,17,23,0.18) 0%, rgba(15,17,23,0.88) 100%)" }} />
              <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span className="font-mono" style={{ fontSize: 11, padding: "5px 10px", borderRadius: 999, background: "rgba(15,17,23,0.75)", border: "1px solid var(--hairline-strong)", color: "var(--cyan)" }}>
                  {game.category} · {game.playType.toUpperCase()}
                </span>
                <span className="font-mono" style={{ fontSize: 11, padding: "5px 10px", borderRadius: 999, background: "rgba(15,17,23,0.75)", border: "1px solid var(--hairline-strong)", color: "var(--ink)" }}>
                  ★ {game.rating.toFixed(2)} · {plays.toLocaleString()}
                </span>
              </div>
              <div style={{ position: "relative", zIndex: 2, textAlign: "center", margin: "auto 0" }}>
                <h1 className="font-display" style={{ margin: "0 0 10px", fontSize: "clamp(1.8rem, 3.8vw, 3rem)", color: "#fff", textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>
                  {displayTitle}
                </h1>
                <p style={{ maxWidth: 580, margin: "0 auto 22px", color: "#e2e8f0", fontSize: 14.5, lineHeight: 1.55 }}>
                  {displayTagline}
                </p>
                <button
                  type="button"
                  className="btn-volt"
                  onClick={openCabinet}
                  style={{ padding: "14px 34px", fontSize: 15, borderRadius: 999 }}
                >
                  <IconPlay size={18} />
                  <span>{t(locale, "playFreeBtn")}</span>
                </button>
              </div>
              <div style={{ position: "relative", zIndex: 2, textAlign: "center", fontSize: 12, color: "var(--ink-muted)" }}>
                {t(locale, "freeOnlineBadge")} · by @{game.creatorName}
              </div>
            </div>
          )}
        </div>

        {/* Unified Player Action Bar (Fullscreen, Restart, Score, Embed, Report) */}
        <div
          className="cab-surface"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            padding: "12px 18px",
            marginBottom: 26
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            <strong className="font-display" style={{ fontSize: 16, color: "#fff" }}>{displayTitle}</strong>
            <span className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>
              by{" "}
              <Link href={`/u/${encodeURIComponent(game.creatorName)}`} style={{ color: "var(--cyan)" }}>
                @{game.creatorName}
              </Link>
            </span>
            {game.submissionMeta?.reviewChecklist?.verdict === "approved" && game.submissionMeta?.reviewChecklist?.reviewedAt ? (
              <span
                className="font-mono"
                title={
                  typeof game.submissionMeta.reviewChecklist.originalityScore === "number"
                    ? `Playtested & Originality Score ${game.submissionMeta.reviewChecklist.originalityScore}/100`
                    : "Playtested & Originality Disclosed"
                }
                style={{
                  fontSize: 10,
                  padding: "3px 8px",
                  borderRadius: 999,
                  background: "rgba(0,240,212,0.12)",
                  border: "1px solid rgba(0,240,212,0.4)",
                  color: "var(--cyan)",
                  fontWeight: 600
                }}
              >
                {locale === "zh-CN" ? "✓ 已玩测 · 原创声明" : "✓ Playtested · Originality Disclosed"}
              </span>
            ) : game.status === "published" ? (
              <span
                className="font-mono"
                style={{
                  fontSize: 10,
                  padding: "3px 8px",
                  borderRadius: 999,
                  background: "rgba(99,102,241,0.12)",
                  border: "1px solid rgba(99,102,241,0.35)",
                  color: "#c7d2fe",
                  fontWeight: 600
                }}
              >
                {locale === "zh-CN" ? "★ 平台精选" : "★ Platform Curated"}
              </span>
            ) : null}
            {sdkScore > 0 && (
              <button
                type="button"
                className="btn-volt font-mono"
                onClick={handleSubmitScore}
                disabled={submittingScore}
                style={{ padding: "6px 12px", fontSize: 11 }}
              >
                <IconTrophy size={13} />
                <span>{submittingScore ? t(locale, "savingBtn") : `${t(locale, "postScoreBtn")} (${sdkScore.toLocaleString()})`}</span>
              </button>
            )}
            {scoreStatus && (
              <span className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", fontWeight: 600 }}>
                {scoreStatus}
              </span>
            )}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            {playing && (
              <>
                <button
                  type="button"
                  className="btn-steel font-mono"
                  onClick={() => setRestartKey((k) => k + 1)}
                  style={{ padding: "7px 12px", fontSize: 11 }}
                >
                  ↻ Restart
                </button>
                <button
                  type="button"
                  className="btn-steel font-mono"
                  onClick={toggleFullscreen}
                  style={{ padding: "7px 12px", fontSize: 11 }}
                >
                  ⛶ {t(locale, "fullscreenBtn")}
                </button>
              </>
            )}
            <button
              type="button"
              className="btn-steel font-mono"
              onClick={() => setEmbedOpen(true)}
              style={{ padding: "7px 12px", fontSize: 11, borderColor: "rgba(56,189,248,0.4)", color: "var(--cyan)" }}
            >
              &lt;/&gt; Embed This Game
            </button>
            <button
              type="button"
              className="btn-steel font-mono"
              onClick={handleReportBroken}
              disabled={reportedBroken}
              style={{
                padding: "7px 11px",
                fontSize: 11,
                color: reportedBroken ? "var(--cyan)" : "var(--ink-muted)"
              }}
              title="Report if this game fails to load or has a bug"
            >
              {reportedBroken ? "✓ Reported" : "⚠ Report Broken"}
            </button>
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
              {game.submissionMeta?.howToPlay && (
                <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.55 }}>
                  <strong className="font-mono" style={{ fontSize: 11, color: "var(--ink)" }}>HOW TO PLAY: </strong>
                  {game.submissionMeta.howToPlay}
                </p>
              )}
              {game.submissionMeta?.aiDisclosure && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }} className="font-mono">
                  {(
                    [
                      ["Code", game.submissionMeta.aiDisclosure.code],
                      ["Art", game.submissionMeta.aiDisclosure.art],
                      ["Audio", game.submissionMeta.aiDisclosure.audio],
                      ["Writing", game.submissionMeta.aiDisclosure.writing]
                    ] as const
                  ).map(([dim, lvl]) => {
                    const label = lvl === "none" ? "Handmade" : lvl === "primary" ? "AI Primary" : "AI Assisted";
                    return (
                      <span
                        key={dim}
                        style={{
                          fontSize: 10,
                          padding: "4px 8px",
                          borderRadius: 5,
                          background: "#0a0c12",
                          border: `1px solid ${lvl === "none" ? "rgba(0,240,212,0.4)" : "var(--hairline-strong)"}`,
                          color: lvl === "none" ? "var(--cyan)" : "var(--ink)"
                        }}
                      >
                        {dim}: {label}
                      </span>
                    );
                  })}
                  {game.submissionMeta.supportedDevices && (
                    <span
                      style={{
                        fontSize: 10,
                        padding: "4px 8px",
                        borderRadius: 5,
                        background: "#0a0c12",
                        border: "1px solid var(--hairline-strong)",
                        color: "var(--volt)"
                      }}
                    >
                      Devices: {game.submissionMeta.supportedDevices === "both" ? "Desktop & Mobile" : game.submissionMeta.supportedDevices}
                    </span>
                  )}
                  {game.submissionMeta.evidenceUrl && (
                    <a
                      href={game.submissionMeta.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 10,
                        padding: "4px 8px",
                        borderRadius: 5,
                        background: "rgba(0,240,212,0.08)",
                        border: "1px solid rgba(0,240,212,0.35)",
                        color: "var(--cyan)",
                        textDecoration: "none"
                      }}
                    >
                      Creation Evidence ↗
                    </a>
                  )}
                </div>
              )}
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
                {game.creatorTipUrl && /^https?:\/\//i.test(game.creatorTipUrl) && (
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
              <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />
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

        {/* Structured Player Guide, Controls, Strategy Tips & FAQ */}
        {(() => {
          const editorial = buildGameEditorialContent(game, displayTitle, displayTagline, locale);
          return (
            <section className="cab-surface" style={{ marginTop: 28, padding: "26px 24px", display: "grid", gap: 20 }}>
              <div>
                <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", letterSpacing: "0.08em" }}>
                  {editorial.sectionKicker}
                </div>
                <h2 className="font-display" style={{ margin: "6px 0 0", fontSize: 22, color: "#fff", lineHeight: 1.25 }}>
                  {editorial.sectionTitle}
                </h2>
              </div>

              <div>
                <h3 className="font-display" style={{ margin: "0 0 8px", fontSize: 16, color: "var(--cyan)" }}>
                  {editorial.overviewTitle}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: "#d5dae6", lineHeight: 1.75 }}>
                  {editorial.overviewBody}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
                <div style={{ padding: 16, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 8 }}>
                  <h3 className="font-display" style={{ margin: "0 0 10px", fontSize: 15, color: "#fff" }}>
                    {editorial.controlsTitle}
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.65, display: "grid", gap: 8 }}>
                    {editorial.controlsList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ padding: 16, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 8 }}>
                  <h3 className="font-display" style={{ margin: "0 0 10px", fontSize: 15, color: "#fff" }}>
                    {editorial.tipsTitle}
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.65, display: "grid", gap: 8 }}>
                    {editorial.tipsList.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ paddingTop: 14, borderTop: "1px solid var(--hairline)" }}>
                <h3 className="font-display" style={{ margin: "0 0 12px", fontSize: 16, color: "var(--cyan)" }}>
                  {editorial.faqTitle}
                </h3>
                <div style={{ display: "grid", gap: 12 }}>
                  {editorial.faqs.map((faq) => (
                    <div key={faq.q} style={{ padding: "12px 14px", background: "rgba(255,255,255,0.02)", border: "1px solid var(--hairline)", borderRadius: 6 }}>
                      <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
                        {faq.q}
                      </div>
                      <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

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
          isProSupporter={isProSupporter}
          onOpenSponsor={() => { window.location.href = "/#view-sponsor"; }}
          label={t(locale, "gameCabinetSponsor")}
          locale={locale}
        />
      </main>

      {embedOpen && (
        <EmbedCodeModal
          slug={game.slug}
          title={game.title}
          creatorName={game.creatorName}
          locale={locale}
          onClose={() => setEmbedOpen(false)}
        />
      )}
    </div>
  );
}
