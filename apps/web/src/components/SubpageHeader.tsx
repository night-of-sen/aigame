"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SUPPORTED_LOCALES, type Locale, t } from "@synthplay/i18n";
import { persistClientLocale } from "@/lib/localeClient";

export interface SubpageLink {
  href: string;
  labelKey: string;
  variant: "steel" | "volt";
  external?: boolean;
}

export function SubpageHeader({
  initialLocale,
  links
}: {
  initialLocale: Locale;
  links: SubpageLink[];
}) {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(initialLocale);

  useEffect(() => setLocale(initialLocale), [initialLocale]);

  const onChange = (next: Locale) => {
    setLocale(next);
    persistClientLocale(next);
    router.refresh();
  };

  return (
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
            onChange={(e) => onChange(e.target.value as Locale)}
            className="sp-select sp-ctrl-select font-mono"
          >
            {SUPPORTED_LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label} · {l.native}
              </option>
            ))}
          </select>
          {links.map((l) => {
            const cls = l.variant === "volt" ? "btn-volt sp-signin-btn" : "btn-steel sp-ctrl-pill font-mono";
            return l.external ? (
              <a key={l.href} href={l.href} className={cls} style={{ textDecoration: "none" }}>
                {t(locale, l.labelKey)} ↗
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={cls} style={{ textDecoration: "none" }}>
                {t(locale, l.labelKey)}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
