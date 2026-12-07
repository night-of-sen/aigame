"use client";

import React, { useEffect, useState } from "react";
import type { CreatorTrafficStats, GameRecord, InviteCodeRecord, UserRecord } from "@synthplay/db";
import { COUNTRIES, getCountryName, type Locale, t } from "@synthplay/i18n";
import { AiToolsShelf } from "./AiToolsShelf";
import { copyTextToClipboard } from "./EmbedCodeModal";

export function DashboardView({
  locale,
  onPlayGame,
  currentUser,
  onRequestSignIn
}: {
  locale: Locale;
  onPlayGame: (g: GameRecord) => void;
  currentUser?: { id: string; username: string } | null;
  onRequestSignIn?: () => void;
}) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<UserRecord | null>(null);
  const [myGames, setMyGames] = useState<GameRecord[]>([]);
  const [trafficStats, setTrafficStats] = useState<CreatorTrafficStats | null>(null);
  const [myInvite, setMyInvite] = useState<InviteCodeRecord | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [kofi, setKofi] = useState("");
  const [patreon, setPatreon] = useState("");
  const [paypalMe, setPaypalMe] = useState("");
  const [country, setCountry] = useState("CN");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const mainDomain = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");

  useEffect(() => {
    let active = true;
    fetch("/api/user")
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        const isAuthed = Boolean(d.authenticated && d.user);
        setAuthenticated(isAuthed);
        setUser(isAuthed ? d.user : null);
        setMyGames(isAuthed ? d.myGames || [] : []);
        setTrafficStats(isAuthed ? d.trafficStats || null : null);
        setMyInvite(isAuthed ? d.myInvite || null : null);
        setKofi(d.user?.creatorTipLinks?.kofi || "");
        setPatreon(d.user?.creatorTipLinks?.patreon || "");
        setPaypalMe(d.user?.creatorTipLinks?.paypalMe || "");
        setCountry(d.user?.countryCode || "CN");
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      });
    return () => {
      active = false;
    };
  }, [currentUser?.id]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const saveSettings = async () => {
    if (saving) return;
    setSaving(true);
    setSaved(false);
    setSaveError(null);
    try {
      const res = await fetch("/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          countryCode: country,
          creatorTipLinks: { kofi, patreon, paypalMe }
        })
      });
      if (res.ok) {
        const d = await res.json();
        setUser(d.user);
        setSaved(true);
      } else {
        const errData = await res.json().catch(() => ({}));
        setSaveError(errData.error || "Authentication required.");
      }
    } catch {
      setSaveError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const personalShareUrl = user
    ? `${mainDomain}/u/${encodeURIComponent(user.username)}?ref=${encodeURIComponent(user.username)}`
    : "";

  return (
    <section className="sp-container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div className="section-bar">
        <div>
          <div className="section-index">03 // PLAYER &amp; CREATOR DASHBOARD</div>
          <h1 className="section-heading">{t(locale, "dashboardTitle")}</h1>
        </div>
        {user && (
          <div className="font-mono" style={{ display: "flex", gap: 10, fontSize: 12 }}>
            <span style={{ padding: "6px 12px", background: "var(--bg-panel)", border: "1px solid var(--hairline)" }}>
              HANDLE: <strong style={{ color: "var(--volt)" }}>@{user.username}</strong>
            </span>
            <span style={{ padding: "6px 12px", background: "var(--bg-panel)", border: "1px solid var(--cyan)" }}>
              {user.isProSupporter ? "PRO SUPPORTER ACTIVE" : "FREE PLAYER"}
            </span>
          </div>
        )}
      </div>

      {authenticated === null && (
        <div className="cab-surface cab-chamfer font-mono" style={{ padding: 28, color: "var(--ink-muted)" }}>
          LOADING DASHBOARD...
        </div>
      )}

      {authenticated === false && (
        <div
          className="cab-surface cab-chamfer"
          style={{
            padding: 28,
            display: "grid",
            gap: 14,
            maxWidth: 680,
            borderColor: "rgba(0,240,212,0.35)"
          }}
        >
          <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", letterSpacing: "0.08em" }}>
            CREATOR &amp; PLAYER ACCOUNT REQUIRED
          </div>
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-muted)", lineHeight: 1.65 }}>
            Sign in or create a free SynthPlay creator account to view your 30-day attribution metrics, manage 0%-cut
            Ko-fi / Patreon tip links, unlock your founding creator invite slot, and inspect submitted cabinets.
          </p>
          <div>
            <button
              type="button"
              className="btn-volt font-mono"
              style={{ padding: "10px 18px", fontSize: 12 }}
              onClick={() => onRequestSignIn?.()}
            >
              SIGN IN / CREATE ACCOUNT
            </button>
          </div>
        </div>
      )}

      {authenticated === true && (
        <>
      {/* W3 Creator Traffic & Attribution (Strictly traffic metrics, no payout/split UI) */}
      {trafficStats && (
        <div
          className="cab-surface"
          style={{
            padding: 22,
            marginBottom: 24,
            borderColor: "rgba(0,240,212,0.3)",
            display: "grid",
            gap: 16
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", letterSpacing: "0.08em" }}>
                CREATOR TRAFFIC &amp; ATTRIBUTION (30D)
              </div>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-muted)" }}>
                Track how many players enter via your personal share links or external website embeds (zero tracking bloat).
              </p>
            </div>
            {personalShareUrl && (
              <button
                type="button"
                className="btn-volt font-mono"
                style={{ padding: "8px 14px", fontSize: 11 }}
                onClick={() => void handleCopy("profile-ref", personalShareUrl)}
              >
                {copiedKey === "profile-ref" ? "✓ SHARE LINK COPIED" : "COPY PERSONAL ?REF LINK"}
              </button>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }} className="font-mono">
            {[
              { label: "TOTAL SESSIONS", val: trafficStats.totalSessions.toLocaleString(), color: "#fff" },
              { label: "CREATOR-DRIVEN", val: trafficStats.attributedSessions.toLocaleString(), color: "var(--cyan)" },
              { label: "SELF-TRAFFIC SHARE", val: `${trafficStats.selfTrafficRatio}%`, color: "var(--volt)" },
              { label: "EMBED PLAYS", val: trafficStats.embedSessions.toLocaleString(), color: "#c7d2fe" },
              { label: "SHARE LINK PLAYS", val: trafficStats.shareLinkSessions.toLocaleString(), color: "var(--cyan)" }
            ].map((m) => (
              <div key={m.label} style={{ padding: 12, background: "#0a0c12", border: "1px solid var(--hairline)", borderRadius: 6 }}>
                <div style={{ fontSize: 10, color: "var(--ink-muted)" }}>{m.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: m.color, marginTop: 4 }}>{m.val}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* W3 Cold-Start Founding Creator Invite Slot */}
      {myInvite && (
        <div
          className="cab-surface"
          style={{
            padding: 18,
            marginBottom: 24,
            borderColor: "rgba(243,255,0,0.35)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", letterSpacing: "0.08em" }}>
              FOUNDING CREATOR INVITE (1 TRANSFERABLE SLOT)
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 4 }}>
              Invite one fellow indie or AI game creator to submit directly (invited creators still pass full playtest review).
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }} className="font-mono">
            <code style={{ padding: "8px 12px", background: "#07080b", border: "1px solid var(--hairline-strong)", fontSize: 13, color: "#fff" }}>
              {myInvite.code}
            </code>
            <span
              style={{
                fontSize: 11,
                padding: "5px 9px",
                border: `1px solid ${myInvite.usedByUsername ? "var(--hairline-strong)" : "var(--cyan)"}`,
                color: myInvite.usedByUsername ? "var(--ink-muted)" : "var(--cyan)"
              }}
            >
              {myInvite.usedByUsername ? `REDEEMED BY @${myInvite.usedByUsername}` : "AVAILABLE"}
            </span>
            {!myInvite.usedByUsername && (
              <button
                type="button"
                className="btn-steel"
                style={{ padding: "8px 12px", fontSize: 11 }}
                onClick={() => void handleCopy("invite", myInvite.code)}
              >
                {copiedKey === "invite" ? "✓ COPIED" : "COPY CODE"}
              </button>
            )}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {/* Left: Creator Profile & Tip Links */}
        <div className="cab-surface cab-chamfer" style={{ padding: 24, display: "grid", gap: 14, alignContent: "start" }}>
          <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "var(--volt)" }}>
            CREATOR PROFILE &amp; 0%-CUT TIP LINKS
          </div>
          <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>
            Direct tips go straight to your Ko-fi / Patreon / PayPal.me so you keep 100% and avoid escrow delays.
          </p>
          <label>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 6 }}>COUNTRY BADGE</div>
            <select className="sp-select" value={country} onChange={(e) => setCountry(e.target.value)}>
              {COUNTRIES.filter((c) => c.code !== "ALL").map((c) => (
                <option key={c.code} value={c.code}>{c.code} — {getCountryName(c.code, locale)}</option>
              ))}
            </select>
          </label>
          <label>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 6 }}>KO-FI URL (0% TIP FEE -&gt; PAYPAL)</div>
            <input className="sp-input" value={kofi} onChange={(e) => setKofi(e.target.value)} />
          </label>
          <label>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 6 }}>PATREON URL (DIRECT TO PAYONEER)</div>
            <input className="sp-input" value={patreon} onChange={(e) => setPatreon(e.target.value)} />
          </label>
          <label>
            <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 6 }}>PAYPAL.ME URL (OPTIONAL · 0% CUT)</div>
            <input className="sp-input" value={paypalMe} onChange={(e) => setPaypalMe(e.target.value)} placeholder="https://paypal.me/yourname" />
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <button type="button" className="btn-volt" onClick={saveSettings} disabled={saving}>
              {saving ? "SAVING..." : "SAVE SETTINGS"}
            </button>
            {saved && <span className="font-mono" style={{ fontSize: 12, color: "var(--cyan)" }}>SAVED TO STORE</span>}
            {saveError && <span className="font-mono" style={{ fontSize: 12, color: "var(--vermilion)" }}>{saveError}</span>}
          </div>
        </div>

        {/* Right: My Published Games & Telemetry */}
        <div className="cab-surface cab-chamfer" style={{ padding: 24, display: "grid", gap: 14, alignContent: "start" }}>
          <div className="font-display" style={{ fontSize: 16, fontWeight: 700 }}>
            MY PUBLISHED CABINETS ({myGames.length})
          </div>
          {myGames.map((g) => {
            const rc = g.submissionMeta?.reviewChecklist;
            const shareHref = user
              ? `${mainDomain}/games/${g.slug}?ref=${encodeURIComponent(user.username)}`
              : `${mainDomain}/games/${g.slug}`;
            return (
              <div
                key={g.id}
                style={{
                  padding: 14,
                  background: "var(--bg-panel)",
                  border: "1px solid var(--hairline)",
                  display: "grid",
                  gap: 8
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <div>
                    <div className="font-display" style={{ fontWeight: 700, fontSize: 15 }}>{g.title}</div>
                    <div className="font-mono" style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 4, display: "flex", flexWrap: "wrap", gap: 6 }}>
                      <span>
                        STATUS:{" "}
                        <strong style={{ color: g.status === "published" ? "var(--cyan)" : g.status === "rejected" ? "var(--vermilion)" : "var(--amber)" }}>
                          {g.status.toUpperCase()}
                        </strong>
                      </span>
                      <span>· PLAYS: {g.totalValidPlays.toLocaleString()}</span>
                      <span>· SCAN: {g.securityScore}/100</span>
                      {typeof rc?.originalityScore === "number" && (
                        <span style={{ color: rc.originalityScore >= 60 ? "var(--volt)" : "var(--amber)" }}>
                          · ORIGINALITY: {rc.originalityScore}/100
                        </span>
                      )}
                      {g.status === "published" && rc?.reviewedAt && (
                        <span style={{ color: rc.featuredInPool ? "var(--cyan)" : "var(--amber)" }}>
                          · {rc.featuredInPool ? "IN DISCOVERY POOL" : "LIVE · NOT IN POOL"}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn-steel font-mono"
                      style={{ padding: "8px 10px", fontSize: 10 }}
                      onClick={() => void handleCopy(`game-${g.id}`, shareHref)}
                    >
                      {copiedKey === `game-${g.id}` ? "✓ COPIED" : "COPY ?REF LINK"}
                    </button>
                    <button type="button" className="btn-steel" style={{ padding: "8px 14px", fontSize: 11, flexShrink: 0 }} onClick={() => onPlayGame(g)}>
                      TEST PLAY
                    </button>
                  </div>
                </div>
                {(g.status === "draft" || g.status === "rejected") && rc?.rejectionReason && (
                  <div
                    className="font-mono"
                    style={{
                      padding: "8px 10px",
                      fontSize: 11,
                      background: g.status === "rejected" ? "rgba(255,42,60,0.08)" : "rgba(255,159,28,0.08)",
                      border: `1px solid ${g.status === "rejected" ? "rgba(255,42,60,0.35)" : "rgba(255,159,28,0.35)"}`,
                      color: g.status === "rejected" ? "#ff8b94" : "var(--amber)",
                      lineHeight: 1.5
                    }}
                  >
                    REVIEW FEEDBACK: {rc.rejectionReason}
                    {rc.notes ? ` (${rc.notes})` : ""}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
        </>
      )}

      <div style={{ marginTop: 32 }}>
        <AiToolsShelf locale={locale} />
      </div>
    </section>
  );
}
