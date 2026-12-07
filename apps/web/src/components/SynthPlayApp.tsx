"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { GameRecord, SponsorSlotRecord } from "@synthplay/db";
import { computeDiscoveryScore } from "@/lib/discovery";
import { COUNTRIES, SUPPORTED_LOCALES, getCountryName, getLocalizedGameTitle, type Locale, t } from "@synthplay/i18n";
import { arcadeAudio } from "@/lib/arcadeAudio";
import { readFavoriteIds, toggleFavoriteId } from "@/lib/favorites";
import { sanitizeHttpUrl } from "@/lib/safeHtml";
import { ScrambleText } from "./ScrambleText";
import { ArcadeCabinetModal } from "./ArcadeCabinetModal";
import { StudioView } from "./StudioView";
import { DashboardView } from "./DashboardView";
import { SponsorView } from "./SponsorView";
import { CyberBootLoader, CyberPageShutter } from "./CyberBootLoader";
import { GameCardLivePreview } from "./GameCardLivePreview";
import { AuthModal, type AuthUserSummary } from "./AuthModal";
import { AdSenseSlot } from "./AdSenseSlot";
import { IconCpu, IconGlobe, IconPlay, IconSpark, IconTrophy, IconUpload, IconVolume } from "./Icons";

interface CountryRankItem {
  countryCode: string;
  totalPlays: number;
  gameCount: number;
  avgRating: number;
}

interface InitialData {
  games: GameRecord[];
  topPlayed: GameRecord[];
  countryPower: CountryRankItem[];
  aiNative: GameRecord[];
  sponsorSlots: SponsorSlotRecord[];
  monthlyFundingGoalUsd: number;
  monthlyFundingRaisedUsd: number;
  initialLocale: Locale;
  googleAuthEnabled: boolean;
  platformKofiUrl?: string;
  platformPatreonUrl?: string;
  currentUser: AuthUserSummary | null;
}

export function SynthPlayApp({ initial }: { initial: InitialData }) {
  const [view, setView] = useState<"arcade" | "studio" | "dashboard" | "sponsor">("arcade");
  const [shutter, setShutter] = useState<{ active: boolean; label: string }>({ active: false, label: "" });
  const [locale, setLocale] = useState<Locale>(initial.initialLocale || "en");
  const [quality, setQuality] = useState<"ultra" | "balanced" | "lite">("ultra");
  const [sfxOn, setSfxOn] = useState(false);

  const [currentUser, setCurrentUser] = useState<AuthUserSummary | null>(initial.currentUser);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [urlNotice, setUrlNotice] = useState<{ type: "error" | "success"; key: string } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(pointer: coarse)").matches) {
      setQuality("balanced");
    }
    const h = window.location.hash;
    if (h === "#view-sponsor") setView("sponsor");
    else if (h === "#view-studio") setView("studio");
    else if (h === "#view-dashboard") setView("dashboard");
  }, []);

  const [games, setGames] = useState<GameRecord[]>(initial.games);
  const [topPlayed, setTopPlayed] = useState<GameRecord[]>(initial.topPlayed);
  const [countryPower, setCountryPower] = useState<CountryRankItem[]>(initial.countryPower);
  const [aiNative, setAiNative] = useState<GameRecord[]>(initial.aiNative);
  const [sponsorSlots, setSponsorSlots] = useState<SponsorSlotRecord[]>(initial.sponsorSlots);
  const [fundingGoal, setFundingGoal] = useState(initial.monthlyFundingGoalUsd);
  const [fundingRaised, setFundingRaised] = useState(initial.monthlyFundingRaisedUsd);

  const [country, setCountry] = useState("ALL");
  const [catalogFilter, setCatalogFilter] = useState<"ALL" | "AI" | "WEBGL" | "SINGLE">("ALL");
  const [selectedGenre, setSelectedGenre] = useState("ALL");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchEngine, setSearchEngine] = useState<"meilisearch" | "local" | null>(null);
  const [searchHits, setSearchHits] = useState<GameRecord[] | null>(null);
  const [rankTab, setRankTab] = useState<"play" | "country" | "ai">("play");
  const [isSyncing, setIsSyncing] = useState(false);

  const [heroIdx, setHeroIdx] = useState(0);
  const [hoverAccent, setHoverAccent] = useState<string | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [activeGame, setActiveGame] = useState<GameRecord | null>(null);

  useEffect(() => {
    setFavoriteIds(readFavoriteIds());
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchHits(null);
      setSearchEngine(null);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}&country=${encodeURIComponent(country)}`)
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d.games)) {
            setSearchHits(d.games);
            setSearchEngine(d.engine || "local");
          }
        })
        .catch(() => {});
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery, country]);

  const allPublished = games.filter((g) => g.status === "published");
  const availableGenres = Array.from(new Set(allPublished.map((g) => g.category.toUpperCase()))).sort();
  const publishedGames = (searchHits ?? games).filter((g) => {
    if (g.status !== "published") return false;
    if (selectedGenre !== "ALL" && g.category.toUpperCase() !== selectedGenre) return false;
    if (onlyFavorites && !favoriteIds.includes(g.id)) return false;
    return true;
  });
  const featuredList = allPublished.slice(0, 6);
  const heroGame = featuredList[heroIdx % Math.max(1, featuredList.length)] ?? featuredList[0];

  const triggerHeroSwitch = useCallback((nextIdx: number) => {
    setHeroIdx(nextIdx);
  }, []);

  const activeGameRef = useRef<GameRecord | null>(null);
  const viewRef = useRef<"arcade" | "studio" | "dashboard" | "sponsor">("arcade");
  const modalPushedRef = useRef(false);

  useEffect(() => {
    activeGameRef.current = activeGame;
  }, [activeGame]);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  // Keep mobile / browser Back button inside SYNTHPLAY:
  // Back from a running game closes the cabinet back to the homepage;
  // Back from Upload/Dashboard/Sponsor returns to Arcade Hall.
  useEffect(() => {
    const onPopState = (ev: PopStateEvent) => {
      const st = ev.state as { spModal?: string; spView?: "arcade" | "studio" | "dashboard" | "sponsor" } | null;
      if (activeGameRef.current && st?.spModal !== "game") {
        modalPushedRef.current = false;
        setActiveGame(null);
        return;
      }
      if (!st?.spModal && activeGameRef.current) {
        modalPushedRef.current = false;
        setActiveGame(null);
        return;
      }
      const targetView = st?.spView || "arcade";
      if (targetView !== viewRef.current) {
        setView(targetView);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Switch page view with snappy Cyberpunk Laser Shutter transition
  const navigateView = (nextView: "arcade" | "studio" | "dashboard" | "sponsor", label: string) => {
    setMobileMenuOpen(false);
    if (activeGameRef.current) {
      modalPushedRef.current = false;
      setActiveGame(null);
    }
    if (nextView === view) return;
    arcadeAudio.playSwitch();
    if (typeof window !== "undefined") {
      try {
        window.history.pushState(
          { spView: nextView },
          "",
          nextView === "arcade" ? window.location.pathname : `#view-${nextView}`
        );
      } catch {
        // ignore history errors
      }
    }
    setShutter({ active: true, label });
    setTimeout(() => {
      setView(nextView);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 180);
    setTimeout(() => {
      setShutter({ active: false, label: "" });
    }, 430);
  };

  // Auto-cycle Hero Featured Cabinet every 7s
  useEffect(() => {
    if (view !== "arcade" || activeGame || featuredList.length < 2) return;
    const timer = setInterval(() => {
      triggerHeroSwitch((heroIdx + 1) % featuredList.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [view, activeGame, featuredList.length, heroIdx, triggerHeroSwitch]);

  const refreshData = useCallback(async (selectedCountry = country) => {
    setIsSyncing(true);
    try {
      const [gRes, rRes, sRes] = await Promise.all([
        fetch(`/api/games?country=${selectedCountry}&filter=${catalogFilter}`),
        fetch(`/api/rankings?country=${selectedCountry}`),
        fetch("/api/sponsors")
      ]);
      const [gData, rData, sData] = await Promise.all([gRes.json(), rRes.json(), sRes.json()]);
      if (gData.games) setGames(gData.games);
      if (rData.topPlayed) setTopPlayed(rData.topPlayed);
      if (rData.countryPower) setCountryPower(rData.countryPower);
      if (rData.aiNative) setAiNative(rData.aiNative);
      if (sData.slots) setSponsorSlots(sData.slots);
      if (typeof sData.monthlyFundingRaisedUsd === "number") setFundingRaised(sData.monthlyFundingRaisedUsd);
      if (typeof sData.monthlyFundingGoalUsd === "number") setFundingGoal(sData.monthlyFundingGoalUsd);
    } catch {
      // Keep existing state on transient error
    } finally {
      setTimeout(() => setIsSyncing(false), 260);
    }
  }, [catalogFilter, country]);

  const hasMountedRef = useRef(false);
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    refreshData(country);
  }, [country, catalogFilter, refreshData]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    let urlChanged = false;

    const qParam = params.get("q")?.trim();
    if (qParam) {
      setSearchQuery(qParam.slice(0, 80));
    }

    const authErr = params.get("auth_error")?.trim();
    if (authErr) {
      const key =
        authErr === "account_banned"
          ? "urlAuthBanned"
          : authErr === "google_unverified_email"
            ? "urlAuthUnverified"
            : "urlAuthFailed";
      setUrlNotice({ type: "error", key });
      params.delete("auth_error");
      urlChanged = true;
    }

    if (params.get("sponsor_paid") === "1") {
      setUrlNotice({ type: "success", key: "urlSponsorPaid" });
      void refreshData("ALL");
      params.delete("sponsor_paid");
      urlChanged = true;
    }

    if (urlChanged) {
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
      window.history.replaceState(window.history.state, "", nextUrl);
    }
  }, [refreshData]);

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    arcadeAudio.enabled = next;
    if (next) arcadeAudio.playCoin();
  };

  const launchGame = (game: GameRecord) => {
    arcadeAudio.playCoin();
    setHoveredCardId(null);
    if (typeof window !== "undefined") {
      try {
        window.history.pushState({ spModal: "game", spView: viewRef.current, slug: game.slug }, "", `#play-${game.slug}`);
        modalPushedRef.current = true;
      } catch {
        modalPushedRef.current = false;
      }
    }
    setActiveGame(game);
  };

  const closeGame = useCallback(() => {
    if (typeof window !== "undefined" && modalPushedRef.current) {
      modalPushedRef.current = false;
      setActiveGame(null);
      window.history.back();
      return;
    }
    setActiveGame(null);
  }, []);

  // 3D perspective tilt + specular light sheen on game cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${rx * 100}%`);
    el.style.setProperty("--my", `${ry * 100}%`);
    if (quality !== "lite") {
      const tiltY = (rx - 0.5) * 10;
      const tiltX = (0.5 - ry) * 9;
      el.style.transform = `perspective(920px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    }
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
    setHoverAccent(null);
    setHoveredCardId(null);
  };

  const marqueeSponsors = sponsorSlots.filter((s) => s.placement === "hero_marquee" || s.placement === "hall_diamond");
  const diamondSponsors = sponsorSlots.filter((s) => s.placement === "hall_diamond");
  const goldSponsors = sponsorSlots.filter((s) => s.placement === "hall_gold");
  const fundingPct = Math.min(100, Math.round((fundingRaised / Math.max(1, fundingGoal)) * 100));

  const activeAccent = hoverAccent || heroGame?.accentColor || "#F3FF00";

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "var(--bg-void)", color: "var(--ink)" }}>
      {/* Clean Modern Platform Navigation Header */}
      <header className="sp-header">
        <div className="sp-header-inner">
          <div className="sp-header-left">
            <button
              type="button"
              className="sp-brand"
              style={{ background: "none", border: 0, cursor: "pointer", padding: 0, textAlign: "left" }}
              onClick={() => navigateView("arcade", "DISCOVER")}
            >
              <div className="sp-logo-mark" style={{ borderRadius: 10, overflow: "hidden" }}>
                <img
                  src="/brand-logo.png"
                  alt="SYNTHPLAY"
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
            </button>

            <nav className="sp-nav" aria-label="Main navigation">
              <button
                type="button"
                className={`sp-nav-link ${view === "arcade" ? "active" : ""}`}
                onClick={() => navigateView("arcade", "DISCOVER")}
              >
                {t(locale, "navDiscover")}
              </button>
              <a href="/guides" className="sp-nav-link">
                {t(locale, "navGuidesTop")}
              </a>
              <a href="/challenges" className="sp-nav-link">
                {t(locale, "navChallenges")}
              </a>
              <a href="/embed-games" className="sp-nav-link">
                {t(locale, "navEmbed")}
              </a>
              <button
                type="button"
                className={`sp-nav-link ${view === "dashboard" ? "active" : ""}`}
                onClick={() => navigateView("dashboard", "CREATOR STUDIO")}
              >
                {t(locale, "navCreators")}
              </button>
              <button
                type="button"
                className={`sp-nav-link ${view === "sponsor" ? "active" : ""}`}
                onClick={() => navigateView("sponsor", "SPONSOR HUB")}
              >
                {t(locale, "navSponsors")}
              </button>
            </nav>
          </div>

          {/* Right Controls: Publish CTA, Language, Account, Mobile Menu */}
          <div className="sp-header-controls">
            <button
              type="button"
              className="btn-steel sp-ctrl-pill sp-tablet-up-ctrl"
              onClick={() => navigateView("studio", "PUBLISH GAME")}
              style={{ padding: "8px 14px", fontSize: 12.5, borderColor: "rgba(99,102,241,0.5)", color: "#fff" }}
            >
              <IconUpload size={14} />
              <span>{t(locale, "navPublish")}</span>
            </button>

            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => {
                const next = e.target.value as Locale;
                setLocale(next);
                document.cookie = `synthplay_locale=${next}; path=/; max-age=31536000; samesite=lax`;
              }}
              className="sp-select sp-ctrl-select"
              style={{ fontSize: 12 }}
            >
              {SUPPORTED_LOCALES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} · {l.native}
                </option>
              ))}
            </select>

            {currentUser ? (
              <div className="sp-user-group">
                <button
                  type="button"
                  className="btn-steel sp-user-pill"
                  onClick={() => navigateView("dashboard", "CREATOR STUDIO")}
                  title={`@${currentUser.username} [${currentUser.countryCode}]`}
                >
                  <span className="sp-user-name">@{currentUser.username}</span>
                </button>
                <button
                  type="button"
                  className="btn-steel sp-ctrl-pill sp-tablet-up-ctrl"
                  onClick={async () => {
                    await fetch("/api/auth/logout", { method: "POST" });
                    setCurrentUser(null);
                  }}
                >
                  <span>{t(locale, "navSignOut")}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-volt sp-signin-btn"
                onClick={() => setAuthModalOpen(true)}
                style={{ padding: "8px 16px", fontSize: 12.5 }}
              >
                <span>{t(locale, "authSignInBtn")}</span>
              </button>
            )}

            <button
              type="button"
              className="btn-steel sp-mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                arcadeAudio.playSwitch();
                setMobileMenuOpen((v) => !v);
              }}
            >
              <span>{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Responsive iPad & Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sp-mobile-drawer">
            <div className="sp-mobile-nav-grid">
              <button
                type="button"
                className={`sp-mobile-nav-item ${view === "arcade" ? "active" : ""}`}
                onClick={() => navigateView("arcade", "ARCADE HALL")}
              >
                {t(locale, "navArcade")}
              </button>
              <button
                type="button"
                className={`sp-mobile-nav-item ${view === "studio" ? "active" : ""}`}
                onClick={() => navigateView("studio", "UPLOAD BAY")}
              >
                {t(locale, "navStudio")}
              </button>
              <button
                type="button"
                className={`sp-mobile-nav-item ${view === "dashboard" ? "active" : ""}`}
                onClick={() => navigateView("dashboard", "CREATOR STUDIO")}
              >
                {t(locale, "navDashboard")}
              </button>
              <button
                type="button"
                className={`sp-mobile-nav-item ${view === "sponsor" ? "active" : ""}`}
                onClick={() => navigateView("sponsor", "SPONSOR HUB")}
              >
                {t(locale, "navSponsor")}
              </button>
              <a href="/challenges" className="sp-mobile-nav-item" style={{ textDecoration: "none" }}>
                {t(locale, "navChallenges")}
              </a>
              <a href="/embed-games" className="sp-mobile-nav-item" style={{ textDecoration: "none" }}>
                {t(locale, "navEmbed")}
              </a>
              {currentUser && (currentUser.role === "admin" || currentUser.role === "moderator") && (
                <a
                  href={process.env.NEXT_PUBLIC_ADMIN_DOMAIN || "http://localhost:3001"}
                  target="_blank"
                  rel="noreferrer"
                  className="sp-mobile-nav-item"
                  style={{ color: "var(--cyan)" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(locale, "navAdmin")} ↗
                </a>
              )}
              {currentUser && (
                <button
                  type="button"
                  className="sp-mobile-nav-item"
                  style={{ color: "var(--vermilion)" }}
                  onClick={async () => {
                    await fetch("/api/auth/logout", { method: "POST" });
                    setCurrentUser(null);
                    setMobileMenuOpen(false);
                  }}
                >
                  {t(locale, "navSignOut")} (@{currentUser.username})
                </button>
              )}
            </div>

            <div className="sp-mobile-drawer-tools font-mono">
              <button
                type="button"
                onClick={toggleSfx}
                className="btn-steel sp-ctrl-pill"
                style={{ color: sfxOn ? "var(--volt)" : "var(--ink-muted)" }}
              >
                <IconVolume on={sfxOn} size={14} />
                <span>{sfxOn ? t(locale, "audioOn") : t(locale, "audioOff")}</span>
              </button>

              <select
                aria-label="Graphics Quality Tier"
                value={quality}
                onChange={(e) => setQuality(e.target.value as "ultra" | "balanced" | "lite")}
                className="sp-select sp-ctrl-select font-mono"
              >
                <option value="ultra">GPU: ULTRA</option>
                <option value="balanced">GPU: BALANCED</option>
                <option value="lite">GPU: LITE</option>
              </select>
            </div>
          </div>
        )}
      </header>

      {urlNotice && (
        <div className="sp-container" style={{ paddingTop: 14 }}>
          <div
            role="status"
            className="font-mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              padding: "11px 16px",
              borderRadius: 8,
              border: `1px solid ${urlNotice.type === "error" ? "var(--vermilion)" : "var(--cyan)"}`,
              background: urlNotice.type === "error" ? "rgba(255,42,60,0.12)" : "rgba(0,240,212,0.10)",
              color: urlNotice.type === "error" ? "#ff9ba3" : "var(--cyan)",
              fontSize: 12
            }}
          >
            <span>{t(locale, urlNotice.key)}</span>
            <button
              type="button"
              onClick={() => setUrlNotice(null)}
              aria-label="Dismiss notice"
              style={{
                background: "transparent",
                border: "none",
                color: "inherit",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 14,
                padding: "0 4px"
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE VIEW ROUTER */}
      {view === "studio" && (
        <StudioView
          locale={locale}
          currentUser={currentUser}
          onRequestSignIn={() => setAuthModalOpen(true)}
          onUploaded={(newGame) => {
            if (newGame.status === "published") {
              setGames((prev) => [newGame, ...prev]);
              refreshData(country);
            }
          }}
        />
      )}

      {view === "dashboard" && (
        <DashboardView
          locale={locale}
          onPlayGame={launchGame}
          currentUser={currentUser}
          onRequestSignIn={() => setAuthModalOpen(true)}
        />
      )}

      {view === "sponsor" && (
        <SponsorView
          locale={locale}
          onOrderCreated={() => {
            refreshData(country);
          }}
        />
      )}

      {view === "arcade" && heroGame && (
        <>
          {/* COMPACT MODERN STOREFRONT SPOTLIGHT (CONTENT-FIRST) */}
          <section className="sp-container" style={{ paddingTop: 22, paddingBottom: 8 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
                gap: 18,
                alignItems: "stretch"
              }}
            >
              {/* Left: Featured Game Spotlight Card */}
              <div
                className="cab-surface"
                style={{
                  gridColumn: "span 1",
                  position: "relative",
                  minHeight: 300,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: 26
                }}
              >
                <img
                  src={heroGame.coverImage}
                  alt={getLocalizedGameTitle(heroGame, locale)}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(15,17,23,0.18) 0%, rgba(15,17,23,0.72) 55%, rgba(15,17,23,0.96) 100%)"
                  }}
                />
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10, alignItems: "center" }}>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "var(--volt)",
                        color: "#fff"
                      }}
                    >
                      {locale === "zh-CN" ? "编辑精选" : "Featured"}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: 11,
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "rgba(15,17,23,0.75)",
                        border: "1px solid var(--hairline-strong)",
                        color: "var(--cyan)"
                      }}
                    >
                      {heroGame.category} · ★ {heroGame.rating.toFixed(1)}
                    </span>
                  </div>

                  <h1 className="font-display" style={{ margin: "0 0 8px", fontSize: "clamp(1.6rem, 2.8vw, 2.35rem)", fontWeight: 800, color: "#fff", lineHeight: 1.15 }}>
                    {getLocalizedGameTitle(heroGame, locale)}
                  </h1>
                  <p style={{ margin: "0 0 18px", fontSize: 14, color: "#d5dce8", lineHeight: 1.55, maxWidth: 540 }}>
                    {heroGame.translations?.[locale]?.tagline || (locale === "zh-CN" ? heroGame.taglineZh : heroGame.tagline)}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <a
                      href={`/games/${heroGame.slug}`}
                      className="btn-volt"
                      style={{ padding: "10px 22px", fontSize: 13.5, textDecoration: "none" }}
                    >
                      <IconPlay size={15} />
                      <span>{locale === "zh-CN" ? "立即免费开玩" : "Play Free Now"}</span>
                    </a>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {featuredList.slice(0, 5).map((g, idx) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => triggerHeroSwitch(idx)}
                          title={getLocalizedGameTitle(g, locale)}
                          style={{
                            width: 44,
                            height: 28,
                            padding: 0,
                            borderRadius: 6,
                            overflow: "hidden",
                            cursor: "pointer",
                            border: idx === heroIdx ? "2px solid var(--volt)" : "1px solid rgba(255,255,255,0.22)",
                            opacity: idx === heroIdx ? 1 : 0.65,
                            background: "#0f1117"
                          }}
                        >
                          <img src={g.coverImage} alt={g.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Clean Platform Value & Creator Publishing Card */}
              <div
                className="cab-surface"
                style={{
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 16,
                  background: "linear-gradient(160deg, #181d2b 0%, #131722 100%)"
                }}
              >
                <div>
                  <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", fontWeight: 600, marginBottom: 8 }}>
                    {locale === "zh-CN" ? "创作者开放发行计划" : "FOR INDIE & AI CREATORS"}
                  </div>
                  <h2 className="font-display" style={{ margin: "0 0 8px", fontSize: 21, fontWeight: 800, color: "#fff", lineHeight: 1.25 }}>
                    {locale === "zh-CN" ? "免费发布 HTML5 游戏，零抽成直连玩家" : "Publish HTML5 Games Free. Keep 100% of Tips."}
                  </h2>
                  <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                    {locale === "zh-CN"
                      ? "上传单文件 HTML 或 ZIP 即可秒级上线，自带全球排行榜、免费外站嵌入代码与创作者打赏页。"
                      : "Upload single-file HTML5 or ZIP builds with zero hosting fees, built-in global leaderboards, free blog embeds, and direct creator tips."}
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  <div style={{ padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid var(--hairline)" }}>
                    <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{publishedGames.length}+</div>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{locale === "zh-CN" ? "免费在线游戏" : "Free Games"}</div>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid var(--hairline)" }}>
                    <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: "var(--cyan)" }}>0%</div>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{locale === "zh-CN" ? "托管与打赏抽成" : "Hosting Cut"}</div>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid var(--hairline)" }}>
                    <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>
                      {Math.round(publishedGames.reduce((acc, g) => acc + g.totalValidPlays, 0) / 1000)}K+
                    </div>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{locale === "zh-CN" ? "累计游玩次数" : "Total Plays"}</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <button
                    type="button"
                    className="btn-volt"
                    onClick={() => navigateView("studio", "PUBLISH GAME")}
                    style={{ padding: "10px 18px", fontSize: 13, flex: "1 1 auto" }}
                  >
                    <IconUpload size={15} />
                    <span>{locale === "zh-CN" ? "免费发布我的游戏" : "Publish Your Game"}</span>
                  </button>
                  <a
                    href="/embed-games"
                    className="btn-steel"
                    style={{ padding: "10px 16px", fontSize: 13, textDecoration: "none" }}
                  >
                    &lt;/&gt; {locale === "zh-CN" ? "获取嵌入代码" : "Free Embeds"}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* MAIN WORKSPACE: CURATED SHELVES + CATALOG + LEADERBOARDS */}
          <main className="sp-container" style={{ paddingTop: 34, paddingBottom: 76 }}>
            {/* Curated Editorial Shelves (shown when browsing normally without active search) */}
            {!searchQuery.trim() && !onlyFavorites && country === "ALL" && catalogFilter === "ALL" && (() => {
              const poolPublished = games.filter(
                (g) => g.status === "published" && computeDiscoveryScore(g).eligibleForPool
              );
              const newcomerSorted = [...poolPublished].sort((a, b) => {
                const da = computeDiscoveryScore(a);
                const db = computeDiscoveryScore(b);
                if (da.isNewcomer7d !== db.isNewcomer7d) return da.isNewcomer7d ? -1 : 1;
                if (Math.abs(db.score - da.score) > 0.01) return db.score - da.score;
                return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
              });
              const byDiscovery = (list: GameRecord[]) =>
                [...list].sort((a, b) => computeDiscoveryScore(b).score - computeDiscoveryScore(a).score);

              return (
                <div style={{ marginBottom: 38 }}>
                  {[
                    {
                      id: "newcomer-pool",
                      title: locale === "zh-CN" ? "🌱 7 天新人池 · 首页保底曝光" : "🌱 7-Day Newcomer Pool",
                      href: "/play/all",
                      extraLinks: [
                        { href: "/ranking-rules", label: locale === "zh-CN" ? "透明排序规则 ↗" : "Ranking Rules ↗" },
                        { href: "/challenges", label: locale === "zh-CN" ? "60s 挑战赛 ↗" : "60s Challenge ↗" }
                      ],
                      items: newcomerSorted.slice(0, 8)
                    },
                    {
                      id: "cozy-tactile",
                      title: locale === "zh-CN" ? "🐾 解压治愈与手感模拟" : "🐾 Cozy & Tactile Simulators",
                      href: "/play/simulator",
                      extraLinks: [],
                      items: byDiscovery(poolPublished.filter((g) => g.category === "SIMULATOR")).slice(0, 8)
                    },
                    {
                      id: "puzzle-arcade",
                      title: locale === "zh-CN" ? "🧩 烧脑益智与轻量街机" : "🧩 Puzzles & Quick Arcade",
                      href: "/play/puzzle",
                      extraLinks: [],
                      items: byDiscovery(
                        poolPublished.filter((g) => g.category === "PUZZLE" || g.category === "ARCADE")
                      ).slice(0, 8)
                    }
                  ]
                    .filter((shelf) => shelf.items.length >= 2)
                    .map((shelf) => (
                      <section key={shelf.id} className="sp-shelf">
                        <div className="sp-shelf-head">
                          <h2 className="sp-shelf-title">{shelf.title}</h2>
                          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                            {shelf.extraLinks.map((lnk) => (
                              <a
                                key={lnk.href}
                                href={lnk.href}
                                className="font-mono"
                                style={{ fontSize: 11.5, color: "var(--volt)", fontWeight: 600 }}
                              >
                                {lnk.label}
                              </a>
                            ))}
                            <a
                              href={shelf.href}
                              className="font-mono"
                              style={{ fontSize: 12, color: "var(--cyan)", fontWeight: 600 }}
                            >
                              {locale === "zh-CN" ? "查看全部 →" : "View all →"}
                            </a>
                          </div>
                        </div>
                      <div className="sp-shelf-row">
                        {shelf.items.map((g) => (
                          <a
                            key={g.id}
                            href={`/games/${g.slug}`}
                            className="arcade-card"
                            style={{ display: "block", textDecoration: "none", color: "inherit" }}
                          >
                            <div className="arcade-card-img-wrap" style={{ aspectRatio: "16 / 9" }}>
                              <img
                                src={g.coverImage}
                                alt={getLocalizedGameTitle(g, locale)}
                                className="arcade-card-img"
                                loading="lazy"
                              />
                              <div className="arcade-card-play-overlay">
                                <span
                                  className="font-mono"
                                  style={{
                                    fontSize: 10,
                                    padding: "3px 8px",
                                    borderRadius: 6,
                                    background: "rgba(15,17,23,0.82)",
                                    color: "var(--cyan)"
                                  }}
                                >
                                  {g.category}
                                </span>
                                <span className="play-chip">{t(locale, "playChip")}</span>
                              </div>
                            </div>
                            <div style={{ padding: "12px 14px" }}>
                              <div
                                className="font-display"
                                style={{
                                  fontSize: 15,
                                  fontWeight: 700,
                                  color: "#fff",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis"
                                }}
                              >
                                {getLocalizedGameTitle(g, locale)}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: "var(--ink-muted)",
                                  marginTop: 4,
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center"
                                }}
                              >
                                <span>@{g.creatorName}</span>
                                <span className="font-mono" style={{ color: "var(--amber)", fontSize: 11 }}>
                                  ★ {g.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              );
            })()}

            {/* Full Browsable Catalog & Filter Bar */}
            <div className="section-bar">
              <div>
                <div className="section-index">DISCOVER BY CATEGORY &amp; REGION</div>
                <h2 className="section-heading" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <IconGlobe size={22} />
                  <span>{t(locale, "countrySectionTitle")}</span>
                </h2>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                {isSyncing && (
                  <div className="cyber-loader-bar font-mono">
                    <span className="cyber-radar-spinner" />
                    <span>SYNCING NODES...</span>
                  </div>
                )}
                {(["ALL", "AI", "WEBGL", "SINGLE"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`country-btn ${!onlyFavorites && catalogFilter === f ? "active" : ""}`}
                    onClick={() => { arcadeAudio.playSwitch(); setOnlyFavorites(false); setCatalogFilter(f); }}
                  >
                    {f === "ALL"
                      ? t(locale, "catalogFilterAll")
                      : f === "AI"
                        ? t(locale, "catalogFilterAi")
                        : f === "WEBGL"
                          ? t(locale, "catalogFilterWebgl")
                          : t(locale, "catalogFilterSingle")}
                  </button>
                ))}
                <button
                  type="button"
                  className={`country-btn ${onlyFavorites ? "active" : ""}`}
                  onClick={() => { arcadeAudio.playSwitch(); setOnlyFavorites((v) => !v); }}
                >
                  <span>★ {locale === "zh-CN" ? "收藏" : "SAVED"} ({favoriteIds.length})</span>
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ position: "relative", flex: "1 1 260px", maxWidth: 460 }}>
                <input
                  type="search"
                  className="sp-input font-mono"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH GAMES, AI TOOLS, CREATORS (EN / 中文 / 日本語 / 한국어)..."
                  style={{ fontSize: 12, paddingRight: searchQuery ? 96 : 14 }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="font-mono"
                    style={{
                      position: "absolute",
                      right: 8,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid var(--hairline)",
                      color: "var(--volt)",
                      fontSize: 10,
                      padding: "3px 8px",
                      cursor: "pointer"
                    }}
                  >
                    CLEAR ✕
                  </button>
                )}
              </div>
              <button
                type="button"
                className="btn-steel font-mono"
                style={{ padding: "9px 14px", fontSize: 11, borderColor: "rgba(0,240,212,0.45)", color: "var(--cyan)", whiteSpace: "nowrap" }}
                onClick={() => {
                  const pool = publishedGames.length > 0 ? publishedGames : allPublished;
                  if (pool.length === 0) return;
                  const pick = pool[Math.floor(Math.random() * pool.length)];
                  launchGame(pick);
                }}
              >
                <span>🎲 {locale === "zh-CN" ? "随机开玩" : "RANDOM PLAY"}</span>
              </button>
              {searchEngine && (
                <span className="font-mono" style={{ fontSize: 10, color: searchEngine === "meilisearch" ? "var(--cyan)" : "var(--ink-muted)", border: "1px solid var(--hairline)", padding: "4px 8px" }}>
                  ENGINE: {searchEngine.toUpperCase()} ({publishedGames.length} HITS)
                </span>
              )}
            </div>

            {/* Genre Filter Pills */}
            <div className="country-bar" style={{ marginBottom: 10 }}>
              <button
                type="button"
                className={`country-btn ${selectedGenre === "ALL" ? "active" : ""}`}
                style={{ padding: "5px 11px", fontSize: 11 }}
                onClick={() => { arcadeAudio.playSwitch(); setSelectedGenre("ALL"); }}
              >
                <span>{locale === "zh-CN" ? "全部分类" : "ALL GENRES"} ({allPublished.length})</span>
              </button>
              {availableGenres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`country-btn ${selectedGenre === genre ? "active" : ""}`}
                  style={{ padding: "5px 11px", fontSize: 11 }}
                  onClick={() => { arcadeAudio.playSwitch(); setSelectedGenre(genre); }}
                >
                  <span>{genre}</span>
                </button>
              ))}
            </div>

            <div className="country-bar">
              {COUNTRIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  className={`country-btn ${country === c.code ? "active" : ""}`}
                  onClick={() => { arcadeAudio.playSwitch(); setCountry(c.code); }}
                >
                  <span>[{c.flag}]</span>
                  <span>{getCountryName(c.code, locale)}</span>
                </button>
              ))}
            </div>

            {/* Split Grid: Left Game Catalog / Right Live Leaderboards */}
            <div className="arcade-main-grid">
              <div>
                {publishedGames.length === 0 ? (
                  <div className="cab-surface font-mono" style={{ padding: 28, textAlign: "center", color: "var(--ink-muted)", fontSize: 12 }}>
                    {onlyFavorites
                      ? (locale === "zh-CN" ? "你还没有收藏游戏，点击任意游戏卡片右上角的 ☆ 即可收藏！" : "No saved games yet — click ☆ on any game card to bookmark it!")
                      : (locale === "zh-CN" ? "当前筛选条件下暂无游戏，试试切换分类或清空搜索。" : "No games match the current filter. Try clearing filters or searching another keyword.")}
                  </div>
                ) : (
                <div className="catalog-grid">
                  {publishedGames.map((g, idx) => {
                    const isHovered = hoveredCardId === g.id;
                    const isSaved = favoriteIds.includes(g.id);
                    return (
                      <article
                        key={g.id}
                        className="arcade-card"
                        style={{ animationDelay: `${idx * 55}ms` }}
                        onMouseMove={handleCardMouseMove}
                        onMouseEnter={() => {
                          arcadeAudio.playHover();
                          setHoverAccent(g.accentColor);
                          setHoveredCardId(g.id);
                        }}
                        onMouseLeave={handleCardMouseLeave}
                        onClick={() => launchGame(g)}
                      >
                        <div className="arcade-card-img-wrap">
                          <img src={g.coverImage} alt={g.title} className="arcade-card-img" loading="lazy" decoding="async" />

                          {/* REAL-TIME 60FPS HOVER GAMEPLAY VIDEO PREVIEW */}
                          <GameCardLivePreview
                            category={g.category}
                            accentColor={g.accentColor}
                            active={isHovered && quality !== "lite"}
                            paused={Boolean(activeGame)}
                          />

                          {/* One-Click Favorite Bookmark Star */}
                          <button
                            type="button"
                            aria-label={isSaved ? "Remove from favorites" : "Save to favorites"}
                            onClick={(e) => {
                              e.stopPropagation();
                              arcadeAudio.playSwitch();
                              setFavoriteIds(toggleFavoriteId(g.id));
                            }}
                            className="font-mono"
                            style={{
                              position: "absolute",
                              top: 10,
                              left: 10,
                              zIndex: 8,
                              padding: "4px 8px",
                              borderRadius: 5,
                              border: `1px solid ${isSaved ? "var(--volt)" : "rgba(255,255,255,0.22)"}`,
                              background: isSaved ? "rgba(243,255,0,0.2)" : "rgba(6,7,10,0.78)",
                              color: isSaved ? "var(--volt)" : "#fff",
                              fontSize: 12,
                              cursor: "pointer"
                            }}
                          >
                            {isSaved ? "★" : "☆"}
                          </button>

                          <div className="arcade-card-play-overlay">
                            <div className="font-mono" style={{ display: "flex", gap: 6, fontSize: 10 }}>
                              <span style={{ padding: "3px 7px", borderRadius: 4, background: "rgba(6,7,10,0.86)", border: "1px solid var(--hairline-strong)", color: "#fff" }}>
                                {g.creatorCountryCode}
                              </span>
                              <span style={{ padding: "3px 7px", borderRadius: 4, background: "rgba(6,7,10,0.86)", border: "1px solid rgba(0,240,212,0.5)", color: "var(--cyan)" }}>
                                {g.category}
                              </span>
                            </div>
                            <span className="play-chip">{t(locale, "playNow")} ▶</span>
                          </div>
                        </div>

                        <div style={{ padding: "15px 17px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                            <h3 className="font-display" style={{ margin: 0, fontSize: 16, fontWeight: 700, color: isHovered ? "var(--volt)" : "#fff", transition: "color 0.2s ease" }}>
                              {g.translations?.[locale]?.title || (locale === "zh-CN" && g.titleZh ? g.titleZh : g.title)}
                            </h3>
                            <span className="font-mono" style={{ fontSize: 12, color: "var(--volt)", flexShrink: 0 }}>
                              ★ {g.rating.toFixed(2)}
                            </span>
                          </div>

                          <p style={{ fontSize: 12.5, color: "var(--ink-muted)", margin: "8px 0 12px", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                            {g.translations?.[locale]?.tagline || (locale === "zh-CN" ? g.taglineZh : g.tagline)}
                          </p>

                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--hairline)", fontSize: 11, gap: 8 }}>
                            <div className="font-mono" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                              <Link
                                href={`/u/${encodeURIComponent(g.creatorName)}`}
                                onClick={(e) => e.stopPropagation()}
                                style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 600 }}
                              >
                                @{g.creatorName}
                              </Link>
                              {g.aiTools.slice(0, 1).map((tool) => (
                                <span key={tool} style={{ color: "var(--ink-muted)" }}>#{tool}</span>
                              ))}
                            </div>
                            <div className="font-mono" style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                              <Link
                                href={`/games/${g.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                style={{ color: "var(--cyan)", textDecoration: "underline" }}
                              >
                                {t(locale, "detailsAndReviews")}
                              </Link>
                              <span style={{ color: "#fff", fontWeight: 700 }}>
                                {g.totalValidPlays.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
                )}
              </div>

              {/* Right Column: Live Dual Leaderboard Engine with Rotating Neon Perimeter */}
              <aside className="cab-energy-border" style={{ padding: 20, position: "sticky", top: 90 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div className="font-display" style={{ fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                    <IconTrophy size={18} />
                    <span>{t(locale, "rankingsTitle")}</span>
                  </div>
                  <span className="font-mono" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, border: "1px solid rgba(0,240,212,0.45)", color: "var(--cyan)", boxShadow: "0 0 12px rgba(0,240,212,0.16)" }}>
                    REDIS LIVE
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 16 }}>
                  {(
                    [
                      ["play", t(locale, "rankTabPlays")],
                      ["country", t(locale, "rankTabCountries")],
                      ["ai", t(locale, "rankTabAi")]
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => { arcadeAudio.playSwitch(); setRankTab(key); }}
                      className="font-mono"
                      style={{
                        padding: "8px 6px",
                        borderRadius: 6,
                        fontSize: 11,
                        fontWeight: 700,
                        border: "1px solid var(--hairline)",
                        cursor: "pointer",
                        background: rankTab === key ? "var(--volt)" : "#0a0c12",
                        color: rankTab === key ? "#07080b" : "var(--ink-muted)",
                        boxShadow: rankTab === key ? "0 0 18px rgba(243,255,0,0.38)" : "none",
                        transition: "all 0.18s ease"
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div style={{ display: "grid", gap: 8 }}>
                  {rankTab === "country"
                    ? countryPower.map((c, idx) => {
                        const maxPlays = Math.max(1, countryPower[0]?.totalPlays || 1);
                        const pct = Math.round((c.totalPlays / maxPlays) * 100);
                        return (
                          <div
                            key={c.countryCode}
                            className="rank-row"
                            style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}
                            onClick={() => { arcadeAudio.playSwitch(); setCountry(c.countryCode); }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span className={`rank-num ${idx === 0 ? "top-1" : idx === 1 ? "top-2" : idx === 2 ? "top-3" : ""}`}>
                                  {idx + 1}
                                </span>
                                <div>
                                  <div className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>
                                    [{c.countryCode}] {getCountryName(c.countryCode, locale)}
                                  </div>
                                  <div className="font-mono" style={{ fontSize: 10, color: "var(--ink-muted)" }}>
                                    {c.gameCount} TITLES · AVG ★ {c.avgRating}
                                  </div>
                                </div>
                              </div>
                              <span className="font-mono" style={{ fontSize: 12, color: "var(--volt)", fontWeight: 700 }}>
                                {c.totalPlays.toLocaleString()}
                              </span>
                            </div>
                            <div style={{ height: 5, borderRadius: 99, background: "#1e2334", overflow: "hidden" }}>
                              <div className="plasma-bar-fill" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })
                    : (rankTab === "ai" ? aiNative : topPlayed).map((g, idx) => (
                        <div key={g.id} className="rank-row" onClick={() => launchGame(g)}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                            <span className={`rank-num ${idx === 0 ? "top-1" : idx === 1 ? "top-2" : idx === 2 ? "top-3" : ""}`}>
                              {idx + 1}
                            </span>
                            <div style={{ minWidth: 0 }}>
                              <div className="font-display" style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {g.title}
                              </div>
                              <div className="font-mono" style={{ fontSize: 10, color: "var(--ink-muted)" }}>
                                [{g.creatorCountryCode}] {g.aiTools[0] || g.category}
                              </div>
                            </div>
                          </div>
                          <div className="font-mono" style={{ textAlign: "right", flexShrink: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--cyan)" }}>
                              {(country !== "ALL" && rankTab === "play"
                                ? g.countryPlays[country] ?? g.totalValidPlays
                                : g.totalValidPlays
                              ).toLocaleString()}
                            </div>
                            <div style={{ fontSize: 10, color: "var(--volt)" }}>★ {g.rating.toFixed(2)}</div>
                          </div>
                        </div>
                      ))}
                </div>
              </aside>
            </div>

            <AdSenseSlot
              slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HALL}
              isProSupporter={Boolean(currentUser?.isProSupporter)}
              onOpenSponsor={() => navigateView("sponsor", "SPONSOR HUB")}
              label={t(locale, "gameCabinetSponsor")}
              locale={locale}
            />

            {/* SPONSOR SHOWCASE SLOT #2: HALL OF PATRONS */}
            <section style={{ marginTop: 68 }}>
              <div className="section-bar">
                <div>
                  <div className="section-index">02 // DEDICATED SPONSOR SHOWCASE · SLOT #2</div>
                  <h2 className="section-heading">{t(locale, "hallTitle")}</h2>
                  <p style={{ color: "var(--ink-muted)", fontSize: 13, marginTop: 6 }}>{t(locale, "hallSub")}</p>
                </div>
                <button type="button" className="btn-volt" onClick={() => navigateView("sponsor", "SPONSOR HUB")}>
                  <IconSpark size={15} />
                  <span>{t(locale, "hallCta")}</span>
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20 }}>
                {diamondSponsors.map((sp) => {
                  const safeHref = sanitizeHttpUrl(sp.targetUrl);
                  const cardInner = (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                        <span className="font-mono" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "var(--volt)", color: "#07080b", fontWeight: 700 }}>
                          {sp.badgeLabel}
                        </span>
                        <span className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>[{sp.countryCode}] · {sp.provider.toUpperCase()}</span>
                      </div>
                      <div className="font-display" style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{sp.brandName}</div>
                      <p style={{ fontSize: 13, color: "#cfd5e3", lineHeight: 1.55, margin: "0 0 14px" }}>{sp.tagline}</p>
                      <span className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>OFFICIAL TITLE PARTNER ↗</span>
                    </>
                  );
                  return safeHref ? (
                    <a
                      key={sp.id}
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cab-energy-border"
                      style={{ padding: 24, display: "block", textDecoration: "none", color: "inherit" }}
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <div key={sp.id} className="cab-energy-border" style={{ padding: 24 }}>
                      {cardInner}
                    </div>
                  );
                })}

                {goldSponsors.map((sp) => {
                  const safeHref = sanitizeHttpUrl(sp.targetUrl);
                  const cardInner = (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                        <span className="font-mono" style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "rgba(0,240,212,0.14)", border: "1px solid rgba(0,240,212,0.4)", color: "var(--cyan)", fontWeight: 700 }}>
                          {sp.badgeLabel}
                        </span>
                        <span className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>[{sp.countryCode}] · {sp.provider.toUpperCase()}</span>
                      </div>
                      <div className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{sp.brandName}</div>
                      <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.55, margin: safeHref ? "0 0 12px" : 0 }}>{sp.tagline}</p>
                      {safeHref && (
                        <span className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>VISIT PARTNER ↗</span>
                      )}
                    </>
                  );
                  return safeHref ? (
                    <a
                      key={sp.id}
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cab-surface"
                      style={{ padding: 24, display: "block", textDecoration: "none", color: "inherit" }}
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <div key={sp.id} className="cab-surface" style={{ padding: 24 }}>
                      {cardInner}
                    </div>
                  );
                })}

                {/* Open Commercial Slot CTA */}
                <div
                  className="cab-surface"
                  onClick={() => navigateView("sponsor", "SPONSOR HUB")}
                  style={{
                    padding: 24,
                    borderStyle: "dashed",
                    borderColor: "rgba(243,255,0,0.38)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    cursor: "pointer"
                  }}
                >
                  <div className="font-mono" style={{ fontSize: 11, color: "var(--vermilion)", marginBottom: 6 }}>OPEN COMMUNITY SPOTLIGHT</div>
                  <div className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>FEATURE YOUR INDIE GAME OR STUDIO</div>
                  <p style={{ fontSize: 12.5, color: "var(--ink-muted)", margin: 0 }}>
                    Feature your indie/AI game ($29/7d) or become a $3/mo Ad-Free Supporter via Ko-fi &amp; Patreon.
                  </p>
                </div>
              </div>
            </section>

            {/* AIO / SEO VISIBLE PLATFORM FAQ (Matches FAQPage JSON-LD for Google AI Overviews, Perplexity & ChatGPT) */}
            <section style={{ marginTop: 64 }} aria-labelledby="faq-heading">
              <div className="section-bar">
                <div>
                  <div className="section-index">03 // PLATFORM GUIDE &amp; AI CREATOR FAQ</div>
                  <h2 id="faq-heading" className="section-heading">
                    {locale === "zh-CN" ? "关于 SYNTHPLAY 与免费托管常见问题" : "FREQUENTLY ASKED QUESTIONS"}
                  </h2>
                </div>
                <a href="/llms.txt" className="btn-steel font-mono" style={{ padding: "8px 14px", fontSize: 11, textDecoration: "none" }}>
                  AI INDEX: /LLMS.TXT ↗
                </a>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16 }}>
                {[
                  {
                    q: "What is SYNTHPLAY?",
                    a: "SYNTHPLAY (synthplay.games) is a global, 100% free browser arcade built for indie and AI-crafted HTML5 & WebGL games. Players launch games instantly on desktop, iPad, or mobile with zero downloads, while creators host their games free on isolated Cloudflare R2 sandboxes."
                  },
                  {
                    q: "How can indie or AI developers upload and host a game for free?",
                    a: "Open the UPLOAD bay on SYNTHPLAY, paste a single self-contained HTML5 file (such as games built with Cursor, Claude, Gemini, or ChatGPT) or upload an HTML5/WebGL ZIP bundle up to 100MB containing index.html. Hosting is 100% free with zero bandwidth fees and 0% platform cut on creator tips."
                  },
                  {
                    q: "How does SYNTHPLAY keep browser games safe for players?",
                    a: "Every community-submitted game is scanned before publication and executed inside an isolated cross-origin sandbox (play.synthplay.games) with strict Content Security Policy and iframe sandboxing, preventing game scripts from accessing player sessions or cookies on synthplay.games."
                  },
                  {
                    q: "Do SYNTHPLAY games support mobile phones, iPads, leaderboards, and cloud saves?",
                    a: "Yes. Built-in arcade games include responsive touch controls, global and per-country high-score leaderboards, and optional authenticated cloud saves via the SynthPlay Browser SDK."
                  }
                ].map((faq) => (
                  <article key={faq.q} className="cab-surface" style={{ padding: 20 }}>
                    <h3 className="font-display" style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "var(--volt)" }}>
                      {faq.q}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.65 }}>
                      {faq.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </main>
        </>
      )}

      {/* Full-Theater Playable Game Modal */}
      {activeGame && (
        <ArcadeCabinetModal
          game={activeGame}
          playerCountry={country}
          locale={locale}
          onClose={closeGame}
          onPlayCounted={(gameId, newTotal) => {
            setGames((prev) =>
              prev.map((g) => (g.id === gameId ? { ...g, totalValidPlays: newTotal } : g))
            );
            refreshData(country);
          }}
          onOpenSponsor={() => navigateView("sponsor", "SPONSOR HUB")}
        />
      )}

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          locale={locale}
          googleEnabled={initial.googleAuthEnabled}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(u) => setCurrentUser(u)}
        />
      )}

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--hairline)", padding: "24px", position: "relative", zIndex: 10, background: "rgba(6,7,10,0.92)" }}>
        <div className="sp-container font-mono" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, fontSize: 11, color: "var(--ink-muted)", padding: 0 }}>
          <span>SYNTHPLAY // SYNTHPLAY.GAMES · SANDBOX: PLAY.SYNTHPLAY.GAMES</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
            <a href="/guides" style={{ color: "var(--volt)", textDecoration: "none" }}>GUIDES</a>
            <a href="/challenges" style={{ color: "var(--cyan)", textDecoration: "none" }}>CHALLENGES</a>
            <a href="/ranking-rules" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>RANKING RULES</a>
            <a href="/embed-games" style={{ color: "var(--cyan)", textDecoration: "none" }}>EMBED GAMES</a>
            <a href="/play/all" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>GENRES</a>
            <a href="/about" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>ABOUT</a>
            <a href="/privacy" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>PRIVACY POLICY</a>
            <a href="/terms" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>TERMS OF SERVICE</a>
            <a href="/rss.xml" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>RSS</a>
            <a href="/llms.txt" style={{ color: "var(--ink-muted)", textDecoration: "none" }}>LLMS.TXT</a>
            {initial.platformKofiUrl ? (
              <a href={initial.platformKofiUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--volt)", textDecoration: "none" }}>
                KO-FI SHOP / KITS ↗
              </a>
            ) : null}
            {initial.platformPatreonUrl ? (
              <a href={initial.platformPatreonUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)", textDecoration: "none" }}>
                PATREON ($3/MO AD-FREE) ↗
              </a>
            ) : null}
            {!initial.platformKofiUrl && !initial.platformPatreonUrl && (
              <button
                type="button"
                onClick={() => navigateView("sponsor", "SPONSOR HUB")}
                className="font-mono"
                style={{ background: "none", border: 0, padding: 0, color: "var(--volt)", fontSize: 11, cursor: "pointer" }}
              >
                SPONSOR HUB
              </button>
            )}
            <a href="mailto:support@synthplay.games" style={{ color: "var(--cyan)", textDecoration: "none" }}>support@synthplay.games</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
