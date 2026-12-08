"use client";

import React, { useEffect, useState } from "react";
import { type Locale, t } from "@synthplay/i18n";
import { AiToolsShelf } from "./AiToolsShelf";

interface RailStatus {
  kofi: boolean;
  patreon: boolean;
  hostedUrls: { kofi: string; patreon: string; paypalMe: string };
}

export function SponsorView({
  locale
}: {
  locale: Locale;
  onOrderCreated?: () => void;
}) {
  const [rails, setRails] = useState<RailStatus | null>(null);

  useEffect(() => {
    fetch("/api/checkout")
      .then((r) => r.json())
      .then((d) => setRails(d))
      .catch(() => {});
  }, []);

  const kofiUrl = rails?.hostedUrls?.kofi || "";
  const patreonUrl = rails?.hostedUrls?.patreon || "";
  const supportMailto = "mailto:support@synthplay.games?subject=SYNTHPLAY%20Featured%20Indie%20Game%20Spotlight";

  return (
    <section className="sp-container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div className="section-bar">
        <div>
          <div className="section-index">{t(locale, "spKicker")}</div>
          <h1 className="section-heading">{t(locale, "sponsorPageTitle")}</h1>
          <p style={{ color: "var(--ink-muted)", fontSize: 14, marginTop: 6, maxWidth: 680, lineHeight: 1.6 }}>
            {t(locale, "spSubtitle")}
          </p>
        </div>
      </div>

      {/* 3 Clean Community & Indie Dev Tiers (Ko-fi + Patreon only — zero Creem, zero fake simulated checkout) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 18, marginBottom: 28 }}>
        {/* Tier 1: Coffee Tip via Ko-fi */}
        <div className="cab-surface cab-chamfer" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>{t(locale, "spTier1Badge")}</div>
            <div className="font-display" style={{ fontSize: 30, fontWeight: 700, margin: "8px 0" }}>
              {t(locale, "spTier1Title")}
            </div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 14 }}>
              {t(locale, "spTier1Sub")}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--ink-muted)", display: "grid", gap: 8 }}>
              <li>{t(locale, "spTier1B1")}</li>
              <li>{t(locale, "spTier1B2")}</li>
              <li>{t(locale, "spTier1B3")}</li>
            </ul>
          </div>
          {kofiUrl ? (
            <a href={kofiUrl} target="_blank" rel="noopener noreferrer" className="btn-steel" style={{ textAlign: "center", justifyContent: "center" }}>
              {t(locale, "spTier1Cta")}
            </a>
          ) : (
            <a href={supportMailto} className="btn-steel" style={{ textAlign: "center", justifyContent: "center" }}>
              {t(locale, "spTier1Soon")}
            </a>
          )}
        </div>

        {/* Tier 2: Monthly Ad-Free Supporter via Patreon */}
        <div
          className="cab-surface cab-chamfer"
          style={{
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 18,
            borderColor: "var(--volt)",
            boxShadow: "0 0 28px rgba(243,255,0,0.14)"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>{t(locale, "spTier2Badge")}</div>
            <div className="font-display" style={{ fontSize: 30, fontWeight: 700, margin: "8px 0" }}>
              $3 <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>{t(locale, "spTier2Period")}</span>
            </div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginBottom: 14 }}>
              {t(locale, "spTier2Sub")}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#d5dae6", display: "grid", gap: 8 }}>
              <li>{t(locale, "spTier2B1")}</li>
              <li>{t(locale, "spTier2B2")}</li>
              <li>{t(locale, "spTier2B3")}</li>
              <li>{t(locale, "spTier2B4")}</li>
            </ul>
          </div>
          {patreonUrl ? (
            <a href={patreonUrl} target="_blank" rel="noopener noreferrer" className="btn-volt" style={{ textAlign: "center", justifyContent: "center" }}>
              {t(locale, "spTier2Cta")}
            </a>
          ) : (
            <a href={supportMailto} className="btn-volt" style={{ textAlign: "center", justifyContent: "center" }}>
              {t(locale, "spTier2Soon")}
            </a>
          )}
        </div>

        {/* Tier 3: Indie Dev Featured Spotlight */}
        <div className="cab-surface cab-chamfer" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--vermilion)" }}>{t(locale, "spTier3Badge")}</div>
            <div className="font-display" style={{ fontSize: 30, fontWeight: 700, margin: "8px 0" }}>
              $29 <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>{t(locale, "spTier3Period")}</span>
            </div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 14 }}>
              {t(locale, "spTier3Sub")}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--ink-muted)", display: "grid", gap: 8 }}>
              <li>{t(locale, "spTier3B1")}</li>
              <li>{t(locale, "spTier3B2")}</li>
              <li>{t(locale, "spTier3B3")}</li>
            </ul>
          </div>
          <a
            href={kofiUrl || supportMailto}
            target={kofiUrl ? "_blank" : undefined}
            rel={kofiUrl ? "noopener noreferrer" : undefined}
            className="btn-crimson"
            style={{ textAlign: "center", justifyContent: "center" }}
          >
            {t(locale, "spTier3Cta")}
          </a>
        </div>
      </div>

      {/* Transparent Direct Contact Bar */}
      <div
        className="cab-surface font-mono"
        style={{
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          fontSize: 12
        }}
      >
        <span style={{ color: "var(--ink-muted)" }}>
          {t(locale, "spContactPrompt")}
        </span>
        <a href="mailto:support@synthplay.games" style={{ color: "var(--cyan)", textDecoration: "none", fontWeight: 700 }}>
          support@synthplay.games →
        </a>
      </div>

      {/* AI Creator Toolchain Affiliate Recommendations */}
      <AiToolsShelf locale={locale} />
    </section>
  );
}
