"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { GameRecord, ScoreRecord } from "@synthplay/db";
import { getLocalizedGameTitle, type Locale, t } from "@synthplay/i18n";
import { IconShield, IconSpark, IconTrophy } from "./Icons";
import { BuiltInGameRouter } from "./games/BuiltInGameRouter";

interface ArcadeCabinetModalProps {
  game: GameRecord;
  playerCountry: string;
  locale?: Locale;
  onClose: () => void;
  onPlayCounted: (gameId: string, newTotal: number) => void;
  onOpenSponsor: () => void;
}

const ARCADE_ASSET_VERSION = "v7";

export function ArcadeCabinetModal({
  game,
  playerCountry,
  locale = "en",
  onClose,
  onPlayCounted,
  onOpenSponsor
}: ArcadeCabinetModalProps) {
  const [visibleSec, setVisibleSec] = useState(0);
  const [counted, setCounted] = useState(false);
  const [sdkScore, setSdkScore] = useState<number>(0);
  const [scores, setScores] = useState<ScoreRecord[]>([]);
  const [scoreStatus, setScoreStatus] = useState<string | null>(null);
  const [submittingScore, setSubmittingScore] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [isFull, setIsFull] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    setIframeLoading(true);
    const tmr = window.setTimeout(() => setIframeLoading(false), 4500);
    return () => window.clearTimeout(tmr);
  }, [game.id]);

  useEffect(() => {
    const onChange = () => {
      const d = document as Document & { webkitFullscreenElement?: Element | null };
      const active = !!(document.fullscreenElement || d.webkitFullscreenElement);
      setIsFull(active);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  /** Real Fullscreen API when the browser allows it; otherwise (iOS Safari, in-app browsers) a CSS full-viewport fallback. */
  const toggleFullscreen = useCallback(async () => {
    const el = viewportRef.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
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
  const onCloseRef = useRef(onClose);
  const onPlayCountedRef = useRef(onPlayCounted);

  const displayTitle = getLocalizedGameTitle(game, locale);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onPlayCountedRef.current = onPlayCounted;
  }, [onPlayCounted]);

  // Referentially stable score callback so built-in games NEVER reset their animation loop on modal re-renders
  const handleBuiltInScore = useCallback((s: number) => {
    setSdkScore((prev) => (s > prev ? s : prev));
  }, []);

  // Load existing top high scores for this cabinet
  useEffect(() => {
    fetch(`/api/scores?gameId=${encodeURIComponent(game.id)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.scores)) setScores(d.scores);
      })
      .catch(() => {});
  }, [game.id]);

  // ESC to close cabinet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Anti-cheat visible-play heartbeat timer (10s visible play records a valid play)
  useEffect(() => {
    let sec = 0;
    let sent = false;
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      sec += 1;
      setVisibleSec(sec);
      if (sec >= 10 && !sent) {
        sent = true;
        fetch("/api/play-heartbeat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            gameId: game.id,
            countryCode: playerCountry === "ALL" ? "JP" : playerCountry,
            visibleSeconds: sec
          })
        })
          .then((r) => r.json())
          .then((d) => {
            if (d.counted) {
              setCounted(true);
              onPlayCountedRef.current(game.id, d.totalValidPlays);
            }
          })
          .catch(() => {});
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [game.id, playerCountry]);

  // Listen for SynthPlay Game SDK postMessage events (SCORE / SAVE_STATE / LOAD_STATE / OPEN_TIP)
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (!iframeRef.current?.contentWindow || ev.source !== iframeRef.current.contentWindow) return;
      const data = ev.data;
      if (!data || data.source !== "synthplay-sdk") return;
      if (data.type === "SCORE" && Number.isFinite(Number(data.score))) {
        setSdkScore((prev) => Math.max(prev, Number(data.score)));
      } else if (data.type === "SAVE_STATE" && data.payload && typeof data.payload === "object") {
        fetch("/api/cloud-save", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId: game.id, payload: data.payload })
        }).catch(() => {});
      } else if (data.type === "LOAD_STATE") {
        fetch(`/api/cloud-save?gameId=${encodeURIComponent(game.id)}`)
          .then((r) => (r.ok ? r.json() : { save: null }))
          .then((d) => {
            iframeRef.current?.contentWindow?.postMessage(
              { source: "synthplay-host", type: "LOAD_STATE_RESULT", payload: d?.save?.payload || null },
              "*"
            );
          })
          .catch(() => {});
      } else if (data.type === "OPEN_TIP" && game.creatorTipUrl && /^https?:\/\//i.test(game.creatorTipUrl)) {
        window.open(game.creatorTipUrl, "_blank", "noopener,noreferrer");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [game.creatorTipUrl, game.id]);

  const handleSubmitScore = async () => {
    if (sdkScore <= 0 || submittingScore) return;
    setSubmittingScore(true);
    setScoreStatus(null);
    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameId: game.id,
          score: sdkScore,
          countryCode: playerCountry === "ALL" ? "US" : playerCountry
        })
      });
      const data = await res.json();
      if (res.ok) {
        if (Array.isArray(data.scores)) setScores(data.scores);
        setScoreStatus(
          data.saved
            ? `${t(locale, "newRecordSaved")}${data.personalBest.toLocaleString()}!`
            : `${t(locale, "personalBestLabel")}${data.personalBest.toLocaleString()}`
        );
      } else {
        setScoreStatus(data.error || "Failed to save score.");
      }
    } catch {
      setScoreStatus("Network error while saving score.");
    } finally {
      setSubmittingScore(false);
    }
  };

  const validTipUrl = game.creatorTipUrl && /^https?:\/\//i.test(game.creatorTipUrl) ? game.creatorTipUrl : null;

  const resolvedSandboxUrl = game.sandboxUrl
    ? game.sandboxUrl.startsWith("/arcade/")
      ? `${game.sandboxUrl}${game.sandboxUrl.includes("?") ? "&" : "?"}${ARCADE_ASSET_VERSION}`
      : game.sandboxUrl
    : undefined;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div
        className="cab-surface cab-chamfer"
        style={{ width: "100%", maxWidth: 960, maxHeight: "94vh", overflowY: "auto", padding: 20, border: "1px solid rgba(243,255,0,0.4)" }}
      >
        {/* Cabinet Top Telemetry Bar */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <span className="font-mono" style={{ fontSize: 11, padding: "2px 8px", background: "var(--volt)", color: "#07080b", fontWeight: 700 }}>
                {t(locale, "sandboxActive")}
              </span>
              <span className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>
                {displayTitle}
              </span>
              <span className="font-mono" style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                [{game.creatorCountryCode}] {t(locale, "byCreator")}{game.creatorName}
              </span>
            </div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginTop: 4, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
              <IconShield size={13} />
              <span>{t(locale, "bgWebglSuspended")}</span>
              <span style={{ color: counted ? "var(--volt)" : "var(--ink-muted)" }}>
                | {t(locale, "heartbeatLabel")}{visibleSec}s {counted ? t(locale, "validPlayRecorded") : t(locale, "tenSecForRank")}
              </span>
              {sdkScore > 0 && (
                <span style={{ color: "var(--volt)" }}>| {t(locale, "bestRunLabel")}{sdkScore.toLocaleString()}</span>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {sdkScore > 0 && (
              <button
                type="button"
                className="btn-volt font-mono"
                onClick={handleSubmitScore}
                disabled={submittingScore}
                style={{ padding: "8px 14px", fontSize: 11 }}
              >
                <IconTrophy size={13} />
                <span>{submittingScore ? t(locale, "savingBtn") : `${t(locale, "postScoreBtn")} (${sdkScore.toLocaleString()})`}</span>
              </button>
            )}
            <button
              type="button"
              className="btn-steel font-mono"
              onClick={toggleFullscreen}
              style={{ padding: "8px 12px", fontSize: 11 }}
              title={t(locale, "fullscreenBtn")}
            >
              ⛶ {t(locale, "fullscreenBtn")}
            </button>
            <button className="btn-steel" onClick={onClose} style={{ padding: "8px 14px" }}>
              ← {t(locale, "backBtn")}
            </button>
          </div>
        </div>

        {/* Game Viewport */}
        <div
          ref={viewportRef}
          style={
            isFull
              ? { position: "fixed", inset: 0, zIndex: 100000, width: "100vw", height: "100dvh", background: "#050608", overflow: "hidden" }
              : { position: "relative", border: "1px solid var(--hairline-strong)", background: "#050608", overflow: "hidden" }
          }
        >
          {isFull && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className="btn-steel font-mono"
              style={{ position: "absolute", left: 8, bottom: 8, zIndex: 5, padding: "6px 10px", fontSize: 11, opacity: 0.85 }}
            >
              ✕ {t(locale, "backBtn")}
            </button>
          )}
          {resolvedSandboxUrl ? (
            <iframe
              ref={iframeRef}
              title={displayTitle}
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
              src={resolvedSandboxUrl}
              style={{ width: "100%", height: isFull ? "100%" : "min(68vh, 560px)", minHeight: isFull ? 0 : 420, border: 0, display: "block", background: "#07080b" }}
            />
          ) : game.sandboxHtml ? (
            <iframe
              ref={iframeRef}
              title={displayTitle}
              onLoad={() => setIframeLoading(false)}
              allow="fullscreen; pointer-lock; autoplay"
              allowFullScreen
              sandbox="allow-scripts allow-pointer-lock"
              srcDoc={game.sandboxHtml}
              style={{ width: "100%", height: isFull ? "100%" : "min(68vh, 560px)", minHeight: isFull ? 0 : 420, border: 0, display: "block", background: "#07080b" }}
            />
          ) : (
            <BuiltInGameRouter game={game} onScore={handleBuiltInScore} />
          )}
          {iframeLoading && (resolvedSandboxUrl || game.sandboxHtml) && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 4,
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
        </div>

        {/* Live Per-Game Top 10 Leaderboard (PostgreSQL + Redis ZSET) */}
        <div
          className="font-mono"
          style={{
            marginTop: 12,
            padding: "12px 14px",
            background: "rgba(9,11,16,0.95)",
            border: "1px solid rgba(243,255,0,0.28)",
            borderRadius: 6,
            fontSize: 11
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
            <span style={{ color: "var(--volt)", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6, letterSpacing: "0.08em" }}>
              <IconTrophy size={13} /> {t(locale, "liveLeaderboard")} (TOP 10)
            </span>
            {scoreStatus ? (
              <span style={{ color: "var(--cyan)", fontWeight: 700 }}>{scoreStatus}</span>
            ) : (
              <span style={{ color: "var(--ink-muted)" }}>
                {sdkScore > 0
                  ? `${t(locale, "currentBestPrefix")}${sdkScore.toLocaleString()}${t(locale, "clickPostScoreHint")}`
                  : t(locale, "playToScoreHint")}
              </span>
            )}
          </div>
          {scores.length === 0 ? (
            <div style={{ color: "var(--ink-muted)", padding: "4px 0" }}>
              {t(locale, "liveLeaderboardEmpty")}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: 6 }}>
              {scores.slice(0, 10).map((sc, i) => (
                <div
                  key={sc.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 8px",
                    borderRadius: 4,
                    background: i === 0 ? "rgba(243,255,0,0.1)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${i === 0 ? "rgba(243,255,0,0.35)" : "rgba(255,255,255,0.08)"}`,
                    color: i === 0 ? "var(--volt)" : "#d5dae6"
                  }}
                >
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} [{sc.countryCode}] {sc.playerName}
                  </span>
                  <strong>{sc.score.toLocaleString()}</strong>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Slot #4: Game Page Dual Sponsor & Creator Tip Dock */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 12,
            marginTop: 12
          }}
        >
          {validTipUrl && (
            <div style={{ padding: "12px 14px", background: "var(--bg-panel)", border: "1px solid var(--hairline)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <div>
                <div className="font-display" style={{ fontSize: 13, fontWeight: 700 }}>
                  {t(locale, "directTipTo")} {game.creatorName}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                  {t(locale, "directTipSub")}
                </div>
              </div>
              <a
                href={validTipUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-crimson"
                style={{ padding: "8px 14px", fontSize: 12, flexShrink: 0 }}
              >
                {t(locale, "tipCreatorBtn")}
              </a>
            </div>
          )}

          <div style={{ padding: "12px 14px", background: "var(--bg-panel)", border: "1px solid rgba(243,255,0,0.3)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <div>
              <div className="font-display" style={{ fontSize: 13, fontWeight: 700, color: "var(--volt)", display: "flex", alignItems: "center", gap: 6 }}>
                <IconSpark size={14} /> {t(locale, "proSupporterTitle")}
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                {t(locale, "proSupporterSub")}
              </div>
            </div>
            <button
              className="btn-volt"
              onClick={() => {
                onClose();
                onOpenSponsor();
              }}
              style={{ padding: "8px 14px", fontSize: 12, flexShrink: 0 }}
            >
              {t(locale, "backSynthplayBtn")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
