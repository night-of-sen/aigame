"use client";

import React, { useEffect, useState } from "react";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildEmbedSnippet(
  slug: string,
  title: string,
  width: string = "800",
  height: string = "600",
  creatorName?: string
): string {
  const safeTitle = escapeHtml(title);
  const refSuffix = creatorName ? `?ref=${encodeURIComponent(creatorName)}` : "";
  const embedSuffix = creatorName ? `?ref=${encodeURIComponent(creatorName)}&src=embed` : "";
  const embedUrl = `${BASE_URL}/embed/${slug}${embedSuffix}`;
  const gameUrl = `${BASE_URL}/games/${slug}${refSuffix}`;
  return [
    `<iframe src="${embedUrl}" width="${width}" height="${height}" frameborder="0" allowfullscreen loading="lazy"></iframe>`,
    `<p style="font-size:12px;">Play <a href="${gameUrl}" target="_blank" rel="noopener">${safeTitle}</a> free on <a href="${BASE_URL}" target="_blank" rel="noopener">SynthPlay Games</a></p>`
  ].join("\n");
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface EmbedCodeModalProps {
  slug: string;
  title: string;
  creatorName?: string;
  onClose: () => void;
}

const PRESETS: Array<{ label: string; width: string; height: string }> = [
  { label: "800 × 600 (Default)", width: "800", height: "600" },
  { label: "960 × 640", width: "960", height: "640" },
  { label: "100% × 600 (Responsive)", width: "100%", height: "600" }
];

export function EmbedCodeModal({ slug, title, creatorName, onClose }: EmbedCodeModalProps) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const preset = PRESETS[sizeIdx] || PRESETS[0];
  const snippet = buildEmbedSnippet(slug, title, preset.width, preset.height, creatorName);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(snippet);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Embed ${title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10050,
        background: "rgba(5, 6, 10, 0.84)",
        backdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "center",
        padding: 16
      }}
    >
      <div
        className="cab-energy-border"
        style={{
          width: "min(680px, 100%)",
          background: "#0b0d14",
          padding: 24,
          borderRadius: 10,
          boxShadow: "0 24px 60px rgba(0,0,0,0.65)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", letterSpacing: "0.1em" }}>
              &lt;/&gt; FREE HTML5 EMBED WIDGET
            </div>
            <h2 className="font-display" style={{ margin: "6px 0 4px", fontSize: 22, color: "#fff" }}>
              Embed {title}
            </h2>
            <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.55 }}>
              Paste this HTML into any blog post, WordPress page, or community portal. 100% free, zero API keys, mobile &amp; desktop ready.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-steel font-mono"
            style={{ padding: "6px 12px", fontSize: 12, flexShrink: 0 }}
          >
            ✕
          </button>
        </div>

        {/* Size Presets */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          {PRESETS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setSizeIdx(idx);
                setCopied(false);
              }}
              className={idx === sizeIdx ? "btn-volt font-mono" : "btn-steel font-mono"}
              style={{ padding: "6px 11px", fontSize: 11 }}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Copyable HTML Textarea */}
        <textarea
          readOnly
          value={snippet}
          rows={5}
          onFocus={(e) => e.currentTarget.select()}
          className="font-mono"
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 6,
            border: "1px solid var(--hairline-strong)",
            background: "#05060a",
            color: "#e6edf7",
            fontSize: 12,
            lineHeight: 1.55,
            resize: "vertical",
            boxSizing: "border-box"
          }}
        />

        {/* Actions */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 14 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a
              href={`/embed/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono"
              style={{ fontSize: 11, color: "var(--cyan)", textDecoration: "none" }}
            >
              PREVIEW /embed/{slug} ↗
            </a>
            <a
              href="/embed-games"
              className="font-mono"
              style={{ fontSize: 11, color: "var(--ink-muted)", textDecoration: "none" }}
            >
              ALL EMBEDDABLE GAMES →
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="btn-volt font-mono"
            style={{ padding: "9px 18px", fontSize: 12 }}
          >
            {copied ? "✓ COPIED TO CLIPBOARD" : "</> COPY EMBED CODE"}
          </button>
        </div>
      </div>
    </div>
  );
}
