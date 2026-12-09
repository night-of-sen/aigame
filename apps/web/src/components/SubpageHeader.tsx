"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SUPPORTED_LOCALES, type Locale, t } from "@synthplay/i18n";
import { persistClientLocale } from "@/lib/localeClient";
import { IconUpload } from "./Icons";

export interface SubpageLink {
  href: string;
  labelKey: string;
  variant: "steel" | "volt";
  external?: boolean;
}

export function SubpageHeader({
  initialLocale,
  links: _legacyLinks
}: {
  initialLocale: Locale;
  links?: SubpageLink[];
}) {
  const router = useRouter();
  const pathname = usePathname() || "";
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => setLocale(initialLocale), [initialLocale]);

  const onChange = (next: Locale) => {
    setLocale(next);
    persistClientLocale(next);
    router.refresh();
  };

  const navItems = [
    { href: "/", label: t(locale, "navDiscover"), active: pathname === "/" },
    { href: "/guides", label: t(locale, "navGuidesTop"), active: pathname.startsWith("/guides") },
    { href: "/challenges", label: t(locale, "navChallenges"), active: pathname.startsWith("/challenges") },
    { href: "/embed-games", label: t(locale, "navEmbed"), active: pathname.startsWith("/embed-games") },
    { href: "/#view-dashboard", label: t(locale, "navCreators"), active: false },
    { href: "/#view-sponsor", label: t(locale, "navSponsors"), active: false }
  ];

  return (
    <header className="sp-header">
      <div className="sp-header-inner">
        <div className="sp-header-left">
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
                {locale === "zh-CN" ? "独立网页游戏发行平台" : "Indie Web Game Platform"}
              </div>
            </div>
          </Link>

          <nav className="sp-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sp-nav-link ${item.active ? "active" : ""}`}
                style={{ textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="sp-header-controls">
          <Link
            href="/#view-studio"
            className="btn-steel sp-ctrl-pill sp-tablet-up-ctrl"
            style={{ padding: "8px 14px", fontSize: 12.5, borderColor: "rgba(99,102,241,0.5)", color: "#fff", textDecoration: "none" }}
          >
            <IconUpload size={14} />
            <span>{t(locale, "navPublish")}</span>
          </Link>

          <select
            aria-label="Language"
            value={locale}
            onChange={(e) => onChange(e.target.value as Locale)}
            className="sp-select sp-ctrl-select"
            style={{ fontSize: 12 }}
          >
            {SUPPORTED_LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label} · {l.native}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn-steel sp-mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="sp-mobile-drawer">
          <div className="sp-mobile-drawer-nav">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sp-drawer-item ${item.active ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{ textDecoration: "none" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#view-studio"
              className="sp-drawer-item"
              onClick={() => setMobileMenuOpen(false)}
              style={{ textDecoration: "none", color: "var(--volt)" }}
            >
              {t(locale, "navPublish")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
