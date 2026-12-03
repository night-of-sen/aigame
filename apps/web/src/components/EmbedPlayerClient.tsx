"use client";

import React, { useCallback } from "react";
import type { GameRecord } from "@synthplay/db";
import { BuiltInGameRouter } from "./games/BuiltInGameRouter";

const ARCADE_ASSET_VERSION = "v=20261202";

export function EmbedPlayerClient({ game }: { game: GameRecord }) {
  const handleBuiltInScore = useCallback(() => {
    // Score submission is optional in standalone third-party embeds.
  }, []);

  const resolvedSandboxUrl = game.sandboxUrl
    ? game.sandboxUrl.startsWith("/arcade/")
      ? `${game.sandboxUrl}${game.sandboxUrl.includes("?") ? "&" : "?"}${ARCADE_ASSET_VERSION}`
      : game.sandboxUrl
    : undefined;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        background: "#050608"
      }}
    >
      {resolvedSandboxUrl ? (
        <iframe
          title={game.title}
          src={resolvedSandboxUrl}
          allow="fullscreen; pointer-lock; autoplay; gamepad"
          allowFullScreen
          sandbox={
            resolvedSandboxUrl.startsWith("https://") || resolvedSandboxUrl.startsWith("/arcade/")
              ? "allow-scripts allow-pointer-lock allow-same-origin"
              : "allow-scripts allow-pointer-lock"
          }
          style={{
            width: "100%",
            height: "100%",
            border: 0,
            display: "block",
            background: "#050608"
          }}
        />
      ) : game.sandboxHtml ? (
        <iframe
          title={game.title}
          srcDoc={game.sandboxHtml}
          allow="fullscreen; pointer-lock; autoplay"
          allowFullScreen
          sandbox="allow-scripts allow-pointer-lock"
          style={{
            width: "100%",
            height: "100%",
            border: 0,
            display: "block",
            background: "#050608"
          }}
        />
      ) : (
        <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
          <BuiltInGameRouter game={game} onScore={handleBuiltInScore} />
        </div>
      )}

      {/* Lightweight non-intrusive backlink pill */}
      <a
        href={`https://synthplay.games/games/${game.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono"
        style={{
          position: "fixed",
          right: 10,
          bottom: 8,
          zIndex: 30,
          padding: "4px 9px",
          borderRadius: 999,
          background: "rgba(6, 7, 10, 0.72)",
          border: "1px solid rgba(243, 255, 0, 0.32)",
          color: "#f3ff00",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textDecoration: "none",
          opacity: 0.82
        }}
      >
        SYNTHPLAY ↗
      </a>
    </div>
  );
}
