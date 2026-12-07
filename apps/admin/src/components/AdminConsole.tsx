"use client";

import React, { useState } from "react";
import type { GameRecord, InviteCodeRecord, SynthPlayStore } from "@synthplay/db";
import { DICTIONARY, SUPPORTED_LOCALES } from "@synthplay/i18n";

import type { GeneratedLaunchKit, GrowthChannelsStatus } from "@/lib/autoPromote";

interface AdminData extends SynthPlayStore {
  invites?: InviteCodeRecord[];
  countryPower: Array<{ countryCode: string; totalPlays: number; gameCount: number; avgRating: number }>;
}

export interface AdminIntegrationsStatus {
  r2: boolean;
  creem: boolean;
  kofi: boolean;
  patreon: boolean;
  paypal: boolean;
  aiTranslate: boolean;
  aiProvider: string;
  meili?: boolean;
  turnstile?: boolean;
}

const REVISION_REASONS = [
  "White screen / JS error on load",
  "Missing win/end condition or stuck loop",
  "Unplayable on mobile touch screen",
  "Asset load too heavy (>10MB first screen)",
  "Insufficient original adaptation (template-like)",
  "Creation-process evidence missing or invalid"
];

const REDLINE_CLAUSES = [
  "Redline 1: Bulk template spam / flooding",
  "Redline 2: IP/copyright infringement or clone",
  "Redline 3: Play/rating manipulation",
  "Redline 4: Prohibited content or malicious script",
  "Redline 5: Undisclosed AI impersonating handmade"
];

export function AdminConsole({
  initial,
  adminEmail,
  isDefaultPassword,
  engine,
  integrations,
  growthChannels = { bluesky: false, x: false, mastodon: false, devto: false, discord: false, telegram: false }
}: {
  initial: AdminData;
  adminEmail: string;
  isDefaultPassword: boolean;
  engine: { pg: boolean; redis: boolean };
  integrations: AdminIntegrationsStatus;
  growthChannels?: GrowthChannelsStatus;
}) {
  const [data, setData] = useState<AdminData>(initial);
  const [tab, setTab] = useState<"overview" | "games" | "users" | "sponsors" | "finance" | "i18n" | "growth">("overview");
  const [userSearch, setUserSearch] = useState("");
  const [inspectGame, setInspectGame] = useState<GameRecord | null>(null);
  const [queueFilter, setQueueFilter] = useState<"pending" | "creator" | "all">(
    initial.games.some((g) => g.status === "pending_review") ? "pending" : "all"
  );
  const [rvCanStart, setRvCanStart] = useState(true);
  const [rvCanFinish, setRvCanFinish] = useState(true);
  const [rvMobilePlayable, setRvMobilePlayable] = useState(true);
  const [rvNotes, setRvNotes] = useState("");
  const [rvGameplay, setRvGameplay] = useState(28);
  const [rvAdaptation, setRvAdaptation] = useState(20);
  const [rvArtAudio, setRvArtAudio] = useState(14);
  const [rvPolish, setRvPolish] = useState(8);
  const [rvReason, setRvReason] = useState("");
  const [rvRedline, setRvRedline] = useState("");
  const [rvBusy, setRvBusy] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const [growthGameId, setGrowthGameId] = useState<string>(initial.games.find((g) => g.status === "published")?.id || "");
  const [launchKit, setLaunchKit] = useState<GeneratedLaunchKit | null>(null);
  const [growthBusy, setGrowthBusy] = useState(false);
  const [publishResults, setPublishResults] = useState<Array<{ channel: string; status: string }>>([]);

  const mainDomain = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");
  const resolveAdminSandboxUrl = (url?: string) => {
    if (!url) return undefined;
    if (url.startsWith("https://") || url.startsWith("http://")) return url;
    return `${mainDomain}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const openReviewWorkbench = (g: GameRecord) => {
    const rc = g.submissionMeta?.reviewChecklist;
    setInspectGame(g);
    setRvCanStart(rc?.canStart ?? true);
    setRvCanFinish(rc?.canFinish ?? true);
    setRvMobilePlayable(rc?.mobilePlayable ?? true);
    setRvNotes(rc?.notes ?? "");
    setRvGameplay(typeof rc?.gameplayScore === "number" ? rc.gameplayScore : 28);
    setRvAdaptation(typeof rc?.adaptationScore === "number" ? rc.adaptationScore : 20);
    setRvArtAudio(typeof rc?.artAudioScore === "number" ? rc.artAudioScore : 14);
    setRvPolish(typeof rc?.polishScore === "number" ? rc.polishScore : 8);
    setRvReason(rc?.rejectionReason ?? "");
    setRvRedline(rc?.redlineClause ?? "");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  };

  const runAction = async (payload: Record<string, unknown>, message: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.status === 401) {
        window.location.reload();
        return false;
      }
      const updated = await res.json().catch(() => ({}));
      if (res.ok && updated.store) {
        setData((prev) => ({
          ...prev,
          ...updated.store,
          ...(Array.isArray(updated.countryPower) ? { countryPower: updated.countryPower } : {})
        }));
        setToast(message);
        setTimeout(() => setToast(null), 4000);
        return true;
      }
      setToast(`ERROR: ${updated.error || "Action failed"}`);
      setTimeout(() => setToast(null), 4500);
      return false;
    } catch {
      setToast("ERROR: Network request failed");
      setTimeout(() => setToast(null), 4500);
      return false;
    }
  };

  const pendingGames = data.games.filter((g) => g.status === "pending_review");
  const totalPlays = data.games.reduce((a, g) => a + g.totalValidPlays, 0);
  const totalRevenue = data.sponsorOrders.reduce((a, o) => a + (o.status === "paid" ? o.amountUsd : 0), 0);

  const filteredUsers = data.users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.username.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.countryCode.toLowerCase().includes(q)
    );
  });

  const exportCsv = () => {
    const escapeCsvCell = (val: unknown): string => {
      const s = String(val ?? "");
      const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const header = "OrderID,Payer,Country,Provider,Tier,AmountUSD,Status,CreatedAt";
    const rows = data.sponsorOrders.map((o) =>
      [o.id, o.payerName, o.payerCountry, o.provider, o.tier, o.amountUsd, o.status, o.createdAt]
        .map(escapeCsvCell)
        .join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "synthplay-finance-ledger.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ops-shell">
      {/* Left Sidebar */}
      <aside className="ops-sidebar">
        <div style={{ padding: "4px 8px 14px", borderBottom: "1px solid var(--line)", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src="/brand-logo.png"
              alt="SYNTHPLAY"
              width={32}
              height={32}
              style={{ borderRadius: 6, border: "1px solid rgba(243,255,0,0.45)", flexShrink: 0 }}
            />
            <div>
              <div className="font-display" style={{ fontSize: 18, fontWeight: 700, color: "var(--volt)", lineHeight: 1.1 }}>
                SYNTHPLAY OPS
              </div>
              <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 3 }}>
                ADMIN.SYNTHPLAY.GAMES // RBAC
              </div>
            </div>
          </div>
          <div className="font-mono" style={{ fontSize: 10, marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span style={{ padding: "2px 6px", border: `1px solid ${engine.pg ? "var(--cyan)" : "var(--amber)"}`, color: engine.pg ? "var(--cyan)" : "var(--amber)" }}>
              {engine.pg ? "PG 16 LIVE" : "JSON DEV"}
            </span>
            <span style={{ padding: "2px 6px", border: `1px solid ${engine.redis ? "var(--volt)" : "var(--line-strong)"}`, color: engine.redis ? "var(--volt)" : "var(--muted)" }}>
              {engine.redis ? "REDIS 7 LIVE" : "REDIS OFF"}
            </span>
            <span style={{ padding: "2px 6px", border: `1px solid ${integrations.r2 ? "var(--cyan)" : "var(--line-strong)"}`, color: integrations.r2 ? "var(--cyan)" : "var(--muted)" }}>
              {integrations.r2 ? "R2 CDN LIVE" : "R2 STANDBY"}
            </span>
            <span style={{ padding: "2px 6px", border: `1px solid ${integrations.aiTranslate ? "var(--volt)" : "var(--line-strong)"}`, color: integrations.aiTranslate ? "var(--volt)" : "var(--muted)" }}>
              {integrations.aiTranslate ? `AI ${integrations.aiProvider}` : "AI I18N OFF"}
            </span>
            <span style={{ padding: "2px 6px", border: `1px solid ${integrations.meili ? "var(--cyan)" : "var(--line-strong)"}`, color: integrations.meili ? "var(--cyan)" : "var(--muted)" }}>
              {integrations.meili ? "MEILI LIVE" : "SEARCH LOCAL"}
            </span>
            <span style={{ padding: "2px 6px", border: `1px solid ${integrations.turnstile ? "var(--volt)" : "var(--line-strong)"}`, color: integrations.turnstile ? "var(--volt)" : "var(--muted)" }}>
              {integrations.turnstile ? "TURNSTILE ON" : "BOT GUARD OFF"}
            </span>
          </div>
        </div>

        <button className={`ops-nav-btn ${tab === "overview" ? "active" : ""}`} onClick={() => setTab("overview")}>
          <span>01. OVERVIEW &amp; AUDIT</span>
        </button>
        <button className={`ops-nav-btn ${tab === "games" ? "active" : ""}`} onClick={() => setTab("games")}>
          <span>02. GAME SANDBOX QUEUE</span>
          {pendingGames.length > 0 && (
            <span style={{ padding: "1px 6px", background: "var(--red)", color: "#fff", fontSize: 10 }}>
              {pendingGames.length}
            </span>
          )}
        </button>
        <button className={`ops-nav-btn ${tab === "users" ? "active" : ""}`} onClick={() => setTab("users")}>
          <span>03. USER GOVERNANCE</span>
          <span>{data.users.length}</span>
        </button>
        <button className={`ops-nav-btn ${tab === "sponsors" ? "active" : ""}`} onClick={() => setTab("sponsors")}>
          <span>04. SPONSOR SLOTS CMS</span>
          <span>{data.sponsorSlots.length}</span>
        </button>
        <button className={`ops-nav-btn ${tab === "finance" ? "active" : ""}`} onClick={() => setTab("finance")}>
          <span>05. FINANCE &amp; PAYOUTS</span>
        </button>
        <button className={`ops-nav-btn ${tab === "i18n" ? "active" : ""}`} onClick={() => setTab("i18n")}>
          <span>06. I18N LANGUAGES</span>
          <span>{SUPPORTED_LOCALES.length}</span>
        </button>
        <button className={`ops-nav-btn ${tab === "growth" ? "active" : ""}`} onClick={() => setTab("growth")}>
          <span>07. AUTO GROWTH</span>
          <span style={{ color: tab === "growth" ? "#07080b" : "var(--cyan)", fontSize: 10 }}>AI</span>
        </button>

        <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--line)", display: "grid", gap: 8 }}>
          <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis" }}>
            SIGNED IN: {adminEmail}
          </div>
          <a
            href={process.env.NEXT_PUBLIC_MAIN_DOMAIN || "http://localhost:3000"}
            target="_blank"
            rel="noreferrer"
            className="ops-btn"
            style={{ display: "block", textAlign: "center", textDecoration: "none" }}
          >
            OPEN STOREFRONT ↗
          </a>
          <button className="ops-btn ops-btn-red" onClick={handleLogout}>
            SIGN OUT OPS
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ops-main">
        {isDefaultPassword && (
          <div className="font-mono" style={{ marginBottom: 16, padding: "10px 14px", border: "1px solid rgba(255,159,28,0.5)", background: "rgba(255,159,28,0.1)", color: "var(--amber)", fontSize: 12 }}>
            SECURITY ALERT: Update <strong>ADMIN_PASSWORD</strong> &amp; <strong>AUTH_SECRET</strong> in <code>/opt/synthplay/.env</code> and run <code>docker compose up -d</code>!
          </div>
        )}
        {toast && (
          <div className="font-mono" style={{ marginBottom: 16, padding: "10px 14px", border: "1px solid var(--cyan)", background: "rgba(0,240,212,0.1)", color: "var(--cyan)", fontSize: 12 }}>
            {toast}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div style={{ display: "grid", gap: 22 }}>
            <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>PLATFORM TELEMETRY &amp; AUDIT LOG</h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14 }}>
              {[
                { label: "VERIFIED PLAYS", value: totalPlays.toLocaleString(), color: "var(--volt)" },
                { label: "PENDING MODERATION", value: String(pendingGames.length), color: pendingGames.length > 0 ? "var(--red)" : "var(--cyan)" },
                { label: "REGISTERED USERS", value: String(data.users.length), color: "#fff" },
                { label: "SPONSOR REVENUE (MTD)", value: `$${totalRevenue} USD`, color: "var(--cyan)" }
              ].map((kpi) => (
                <div key={kpi.label} className="ops-card">
                  <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)" }}>{kpi.label}</div>
                  <div className="font-mono" style={{ fontSize: 26, fontWeight: 700, color: kpi.color, marginTop: 8 }}>{kpi.value}</div>
                </div>
              ))}
            </div>

            <div className="ops-card">
              <div className="font-display" style={{ fontSize: 15, marginBottom: 12 }}>IMMUTABLE AUDIT LOG</div>
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>TIME</th>
                    <th>ACTOR</th>
                    <th>ACTION</th>
                    <th>TARGET</th>
                    <th>DETAIL</th>
                  </tr>
                </thead>
                <tbody>
                  {data.auditLogs.slice(0, 12).map((log) => (
                    <tr key={log.id}>
                      <td className="font-mono" style={{ fontSize: 11, color: "var(--muted)" }}>{log.createdAt.slice(0, 19).replace("T", " ")}</td>
                      <td className="font-mono" style={{ fontSize: 12 }}>{log.actor}</td>
                      <td className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>{log.action}</td>
                      <td className="font-mono" style={{ fontSize: 12 }}>{log.target}</td>
                      <td style={{ fontSize: 12, color: "var(--muted)" }}>{log.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: GAME REVIEW & PLAYTEST WORKBENCH */}
        {tab === "games" && (() => {
          const creatorSubmissions = data.games.filter((g) => g.submissionMeta?.sourceType === "creator_submission");
          const filteredGames = (
            queueFilter === "pending"
              ? pendingGames
              : queueFilter === "creator"
                ? creatorSubmissions
                : data.games
          ).slice().sort((a, b) => {
            if (a.status === "pending_review" && b.status !== "pending_review") return -1;
            if (b.status === "pending_review" && a.status !== "pending_review") return 1;
            return 0;
          });

          const totalOriginality = rvGameplay + rvAdaptation + rvArtAudio + rvPolish;
          const gateTier =
            totalOriginality >= 60
              ? { label: "ELIGIBLE FOR DISCOVERY POOL (>=60)", color: "var(--cyan)" }
              : totalOriginality >= 40
                ? { label: "PUBLISHABLE · EXCLUDED FROM POOL (40-59)", color: "var(--amber)" }
                : { label: "BELOW THRESHOLD (<40) — RETURN OR REJECT", color: "var(--red)" };

          const resolvedInspectUrl = inspectGame ? resolveAdminSandboxUrl(inspectGame.sandboxUrl) : undefined;

          const handleSubmitReview = async (verdict: "approved" | "returned" | "rejected") => {
            if (!inspectGame || rvBusy) return;
            setRvBusy(true);
            try {
              const ok = await runAction(
                {
                  action: "REVIEW_GAME",
                  gameId: inspectGame.id,
                  verdict,
                  canStart: rvCanStart,
                  canFinish: rvCanFinish,
                  mobilePlayable: rvMobilePlayable,
                  notes: rvNotes,
                  gameplayScore: rvGameplay,
                  adaptationScore: rvAdaptation,
                  artAudioScore: rvArtAudio,
                  polishScore: rvPolish,
                  rejectionReason: rvReason,
                  redlineClause: rvRedline,
                  controlGameSlug: "pebble-miner"
                },
                verdict === "approved"
                  ? `Approved ${inspectGame.title} (${totalOriginality}/100 · ${totalOriginality >= 60 ? "Discovery Pool" : "Published Only"})`
                  : verdict === "returned"
                    ? `Returned ${inspectGame.title} for revision.`
                    : `Rejected ${inspectGame.title} under redline rules.`
              );
              if (ok) {
                setInspectGame(null);
              }
            } finally {
              setRvBusy(false);
            }
          };

          return (
            <div style={{ display: "grid", gap: 18 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>
                  W2 REVIEW WORKBENCH &amp; PLAYTEST QUEUE
                </h1>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className={`ops-btn ${queueFilter === "pending" ? "ops-btn-volt" : ""}`}
                    onClick={() => setQueueFilter("pending")}
                  >
                    PENDING REVIEW ({pendingGames.length})
                  </button>
                  <button
                    type="button"
                    className={`ops-btn ${queueFilter === "creator" ? "ops-btn-cyan" : ""}`}
                    onClick={() => setQueueFilter("creator")}
                  >
                    CREATOR SUBMISSIONS ({creatorSubmissions.length})
                  </button>
                  <button
                    type="button"
                    className={`ops-btn ${queueFilter === "all" ? "ops-btn-volt" : ""}`}
                    onClick={() => setQueueFilter("all")}
                  >
                    ALL GAMES ({data.games.length})
                  </button>
                </div>
              </div>

              {inspectGame && (
                <div className="ops-card" style={{ borderColor: "var(--cyan)", display: "grid", gap: 16 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, borderBottom: "1px solid var(--line)", paddingBottom: 12 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>
                        W2 PLAYTEST &amp; ORIGINALITY WORKBENCH · @{inspectGame.creatorName} [{inspectGame.creatorCountryCode}]
                      </div>
                      <div className="font-display" style={{ fontSize: 20, fontWeight: 700, marginTop: 2 }}>
                        {inspectGame.title} ({inspectGame.id})
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <a
                        href={`${mainDomain}/games/pebble-miner`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ops-btn"
                        style={{ textDecoration: "none", color: "var(--volt)" }}
                      >
                        OPEN CONTROL GAME (PEBBLE MINER) ↗
                      </a>
                      <a
                        href={resolvedInspectUrl || `${mainDomain}/games/${inspectGame.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ops-btn ops-btn-cyan"
                        style={{ textDecoration: "none" }}
                      >
                        OPEN GAME TAB ↗
                      </a>
                      <button type="button" className="ops-btn" onClick={() => setInspectGame(null)}>CLOSE</button>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 18 }}>
                    {/* Left Panel: Submission Dossier + Live Sandbox Playtest */}
                    <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                      <div style={{ padding: 12, background: "#07090d", border: "1px solid var(--line)", display: "grid", gap: 8, fontSize: 12 }}>
                        <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 11 }}>
                          <span style={{ color: inspectGame.securityScore >= 90 ? "var(--cyan)" : "var(--amber)" }}>
                            SCAN: {inspectGame.securityScore}/100 ({inspectGame.securityVerdict})
                          </span>
                          <span style={{ color: "var(--muted)" }}>·</span>
                          <span>TYPE: {inspectGame.playType.toUpperCase()}</span>
                          {inspectGame.submissionMeta?.supportedDevices && (
                            <>
                              <span style={{ color: "var(--muted)" }}>·</span>
                              <span style={{ color: "var(--volt)" }}>DEVICES: {inspectGame.submissionMeta.supportedDevices.toUpperCase()}</span>
                            </>
                          )}
                        </div>

                        {inspectGame.submissionMeta?.aiDisclosure && (
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }} className="font-mono">
                            {(
                              [
                                ["CODE", inspectGame.submissionMeta.aiDisclosure.code],
                                ["ART", inspectGame.submissionMeta.aiDisclosure.art],
                                ["AUDIO", inspectGame.submissionMeta.aiDisclosure.audio],
                                ["TEXT", inspectGame.submissionMeta.aiDisclosure.writing]
                              ] as const
                            ).map(([k, v]) => (
                              <div key={k} style={{ padding: "5px 6px", background: "var(--panel)", border: "1px solid var(--line)", fontSize: 10 }}>
                                <div style={{ color: "var(--muted)" }}>{k}</div>
                                <div style={{ color: v === "none" ? "var(--cyan)" : "var(--ink)", fontWeight: 700 }}>{v.toUpperCase()}</div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div>
                          <span className="font-mono" style={{ fontSize: 10, color: "var(--muted)" }}>ADAPTATION NOTE: </span>
                          <span>{inspectGame.submissionMeta?.aiDisclosure?.adaptationNote || inspectGame.aiPromptNote || "—"}</span>
                        </div>
                        {inspectGame.submissionMeta?.howToPlay && (
                          <div>
                            <span className="font-mono" style={{ fontSize: 10, color: "var(--muted)" }}>HOW TO PLAY: </span>
                            <span>{inspectGame.submissionMeta.howToPlay}</span>
                          </div>
                        )}
                        <div className="font-mono" style={{ fontSize: 11, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                          {inspectGame.submissionMeta?.evidenceUrl ? (
                            <a
                              href={inspectGame.submissionMeta.evidenceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: "var(--cyan)" }}
                            >
                              CREATION EVIDENCE ↗
                            </a>
                          ) : (
                            <span style={{ color: "var(--muted)" }}>NO EVIDENCE URL</span>
                          )}
                          {inspectGame.submissionMeta?.contentHash && (
                            <span style={{ color: "var(--muted)" }}>
                              SHA256: {inspectGame.submissionMeta.contentHash.slice(0, 12)}…
                            </span>
                          )}
                        </div>
                      </div>

                      {resolvedInspectUrl ? (
                        <iframe
                          title={inspectGame.title}
                          sandbox={
                            resolvedInspectUrl.startsWith("/arcade/") ||
                            (resolvedInspectUrl.startsWith("https://") &&
                              typeof window !== "undefined" &&
                              !resolvedInspectUrl.startsWith(window.location.origin + "/"))
                              ? "allow-scripts allow-same-origin allow-pointer-lock"
                              : "allow-scripts allow-pointer-lock"
                          }
                          allow="fullscreen; pointer-lock; autoplay"
                          src={resolvedInspectUrl}
                          style={{ width: "100%", height: 340, border: "1px solid var(--line-strong)", background: "#000" }}
                        />
                      ) : inspectGame.sandboxHtml ? (
                        <iframe
                          title={inspectGame.title}
                          sandbox="allow-scripts allow-pointer-lock"
                          allow="fullscreen; pointer-lock; autoplay"
                          srcDoc={inspectGame.sandboxHtml}
                          style={{ width: "100%", height: 340, border: "1px solid var(--line-strong)", background: "#000" }}
                        />
                      ) : (
                        <div className="font-mono" style={{ padding: 24, border: "1px dashed var(--line-strong)", color: "var(--muted)", textAlign: "center" }}>
                          No sandbox HTML/URL attached.
                        </div>
                      )}
                    </div>

                    {/* Right Panel: 4-Item Playtest + 0-100 Rubric + Quick Reason Library + Verdicts */}
                    <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
                      <div style={{ padding: 12, background: "#07090d", border: "1px solid var(--line)", display: "grid", gap: 10 }}>
                        <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>
                          1. PLAYTEST VERIFICATION CHECKLIST (PRD SECTION 6)
                        </div>
                        <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12 }}>
                          <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                            <input type="checkbox" checked={rvCanStart} onChange={(e) => setRvCanStart(e.target.checked)} />
                            <span>CAN START</span>
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                            <input type="checkbox" checked={rvCanFinish} onChange={(e) => setRvCanFinish(e.target.checked)} />
                            <span>CAN FINISH / WIN-LOSE</span>
                          </label>
                          <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                            <input type="checkbox" checked={rvMobilePlayable} onChange={(e) => setRvMobilePlayable(e.target.checked)} />
                            <span>MOBILE PLAYABLE</span>
                          </label>
                        </div>
                        <textarea
                          className="ops-input"
                          rows={2}
                          placeholder="Playtest notes (controls tested, stuck points, device observations)..."
                          value={rvNotes}
                          onChange={(e) => setRvNotes(e.target.value)}
                        />
                      </div>

                      <div style={{ padding: 12, background: "#07090d", border: "1px solid var(--line)", display: "grid", gap: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                          <span className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>
                            2. ORIGINALITY RUBRIC (0-100)
                          </span>
                          <span className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: gateTier.color }}>
                            {totalOriginality} / 100
                          </span>
                        </div>
                        <div className="font-mono" style={{ fontSize: 11, color: gateTier.color }}>
                          {gateTier.label}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }} className="font-mono">
                          <label style={{ fontSize: 11 }}>
                            GAMEPLAY NOVELTY ({rvGameplay}/40)
                            <input type="range" min={0} max={40} value={rvGameplay} onChange={(e) => setRvGameplay(Number(e.target.value))} style={{ width: "100%" }} />
                          </label>
                          <label style={{ fontSize: 11 }}>
                            LEVEL / ADAPTATION ({rvAdaptation}/30)
                            <input type="range" min={0} max={30} value={rvAdaptation} onChange={(e) => setRvAdaptation(Number(e.target.value))} style={{ width: "100%" }} />
                          </label>
                          <label style={{ fontSize: 11 }}>
                            ART &amp; AUDIO ({rvArtAudio}/20)
                            <input type="range" min={0} max={20} value={rvArtAudio} onChange={(e) => setRvArtAudio(Number(e.target.value))} style={{ width: "100%" }} />
                          </label>
                          <label style={{ fontSize: 11 }}>
                            COMPLETENESS ({rvPolish}/10)
                            <input type="range" min={0} max={10} value={rvPolish} onChange={(e) => setRvPolish(Number(e.target.value))} style={{ width: "100%" }} />
                          </label>
                        </div>
                      </div>

                      <div style={{ padding: 12, background: "#07090d", border: "1px solid var(--line)", display: "grid", gap: 8 }}>
                        <div className="font-mono" style={{ fontSize: 11, color: "var(--amber)" }}>
                          3. REVISION &amp; REDLINE REASON LIBRARY
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {REVISION_REASONS.map((r) => (
                            <button
                              key={r}
                              type="button"
                              className="ops-btn"
                              style={{ fontSize: 10, padding: "4px 8px", borderColor: rvReason === r ? "var(--amber)" : undefined }}
                              onClick={() => { setRvReason(r); setRvRedline(""); }}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {REDLINE_CLAUSES.map((c) => (
                            <button
                              key={c}
                              type="button"
                              className="ops-btn ops-btn-red"
                              style={{ fontSize: 10, padding: "4px 8px", outline: rvRedline === c ? "1px solid #fff" : undefined }}
                              onClick={() => { setRvRedline(c); setRvReason(c); }}
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                        <input
                          className="ops-input"
                          placeholder="Custom revision instructions or rejection reason (required for Return/Reject)..."
                          value={rvReason}
                          onChange={(e) => setRvReason(e.target.value)}
                        />
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        <button
                          type="button"
                          className="ops-btn ops-btn-volt"
                          disabled={rvBusy}
                          onClick={() => void handleSubmitReview("approved")}
                        >
                          APPROVE &amp; PUBLISH
                        </button>
                        <button
                          type="button"
                          className="ops-btn"
                          style={{ borderColor: "var(--amber)", color: "var(--amber)" }}
                          disabled={rvBusy}
                          onClick={() => void handleSubmitReview("returned")}
                        >
                          RETURN FOR REVISION
                        </button>
                        <button
                          type="button"
                          className="ops-btn ops-btn-red"
                          disabled={rvBusy}
                          onClick={() => void handleSubmitReview("rejected")}
                        >
                          REJECT (REDLINE)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="ops-card" style={{ padding: 0 }}>
                <table className="ops-table">
                  <thead>
                    <tr>
                      <th>TITLE / CREATOR</th>
                      <th>SOURCE / TYPE</th>
                      <th>SCAN &amp; ORIGINALITY</th>
                      <th>STATUS / POOL</th>
                      <th>PLAYS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredGames.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="font-mono" style={{ textAlign: "center", padding: 28, color: "var(--muted)" }}>
                          No games matching this queue filter.
                        </td>
                      </tr>
                    ) : (
                      filteredGames.map((g) => {
                        const rc = g.submissionMeta?.reviewChecklist;
                        const isCreatorSub = g.submissionMeta?.sourceType === "creator_submission";
                        return (
                          <tr key={g.id}>
                            <td>
                              <div className="font-display" style={{ fontWeight: 700 }}>{g.title}</div>
                              <div className="font-mono" style={{ fontSize: 11, color: "var(--muted)" }}>by @{g.creatorName} · {g.aiTools.join(", ")}</div>
                            </td>
                            <td className="font-mono" style={{ fontSize: 11 }}>
                              <span style={{ padding: "2px 6px", marginRight: 6, border: `1px solid ${isCreatorSub ? "var(--cyan)" : "var(--line-strong)"}`, color: isCreatorSub ? "var(--cyan)" : "var(--muted)" }}>
                                {isCreatorSub ? "CREATOR" : "CURATED"}
                              </span>
                              <span>[{g.creatorCountryCode}] {g.playType}</span>
                            </td>
                            <td className="font-mono" style={{ fontSize: 11 }}>
                              <div style={{ color: g.securityScore >= 90 ? "var(--cyan)" : "var(--amber)" }}>
                                SCAN: {g.securityScore}/100
                              </div>
                              <div style={{ color: typeof rc?.originalityScore === "number" ? (rc.originalityScore >= 60 ? "var(--volt)" : "var(--amber)") : "var(--muted)" }}>
                                {typeof rc?.originalityScore === "number" ? `ORG: ${rc.originalityScore}/100` : "ORG: UNSCORED"}
                              </div>
                            </td>
                            <td className="font-mono" style={{ fontSize: 11 }}>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                                <span style={{
                                  padding: "3px 7px",
                                  background: g.status === "published" ? "rgba(0,240,212,0.14)" : g.status === "pending_review" ? "rgba(255,159,28,0.2)" : "rgba(255,42,60,0.2)",
                                  color: g.status === "published" ? "var(--cyan)" : g.status === "pending_review" ? "var(--amber)" : "#ff8b94"
                                }}>
                                  {g.status.toUpperCase()}
                                </span>
                                {rc?.reviewedAt && (
                                  <span style={{
                                    padding: "3px 6px",
                                    border: `1px solid ${rc.featuredInPool ? "var(--volt)" : "var(--line-strong)"}`,
                                    color: rc.featuredInPool ? "var(--volt)" : "var(--muted)"
                                  }}>
                                    {rc.featuredInPool ? "POOL" : "EXCLUDED"}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="font-mono">{g.totalValidPlays.toLocaleString()}</td>
                            <td>
                              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                <button className="ops-btn ops-btn-cyan" onClick={() => openReviewWorkbench(g)}>
                                  REVIEW / PLAYTEST
                                </button>
                                <button
                                  className="ops-btn ops-btn-volt"
                                  onClick={() => runAction({ action: "MODERATE_GAME", gameId: g.id, status: "published" }, `Approved ${g.title} to Storefront!`)}
                                >
                                  QUICK APPROVE
                                </button>
                                <button
                                  className="ops-btn ops-btn-red"
                                  onClick={() => runAction({ action: "MODERATE_GAME", gameId: g.id, status: "suspended" }, `Suspended ${g.title}.`)}
                                >
                                  SUSPEND
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* TAB 3: USER GOVERNANCE */}
        {tab === "users" && (
          <div style={{ display: "grid", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>USER &amp; CREATOR GOVERNANCE</h1>
              <input
                className="ops-input"
                style={{ maxWidth: 280 }}
                placeholder="Search handle, email, country..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
              />
            </div>

            <div className="ops-card" style={{ padding: 0 }}>
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>USER</th>
                    <th>ROLE / COUNTRY</th>
                    <th>BADGES</th>
                    <th>STATUS</th>
                    <th>CONTROLS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>@{u.username}</div>
                        <div className="font-mono" style={{ fontSize: 11, color: "var(--muted)" }}>{u.email}</div>
                      </td>
                      <td className="font-mono" style={{ fontSize: 12 }}>{u.role.toUpperCase()} · [{u.countryCode}]</td>
                      <td className="font-mono" style={{ fontSize: 11 }}>
                        {u.isVerifiedCreator && <span style={{ marginRight: 6, color: "var(--cyan)" }}>VERIFIED</span>}
                        {u.isProSupporter && <span style={{ color: "var(--volt)" }}>PRO</span>}
                      </td>
                      <td className="font-mono" style={{ fontSize: 11, color: u.status === "active" ? "var(--cyan)" : "var(--red)" }}>
                        {u.status.toUpperCase()}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button
                            className="ops-btn ops-btn-cyan"
                            onClick={() => runAction({ action: "UPDATE_USER", userId: u.id, isVerifiedCreator: !u.isVerifiedCreator }, `Toggled verified creator for @${u.username}`)}
                          >
                            {u.isVerifiedCreator ? "UNVERIFY" : "VERIFY CREATOR"}
                          </button>
                          <button
                            className="ops-btn"
                            onClick={() => runAction({ action: "UPDATE_USER", userId: u.id, isProSupporter: !u.isProSupporter }, `Toggled Pro Supporter for @${u.username}`)}
                          >
                            {u.isProSupporter ? "REVOKE PRO" : "GRANT PRO"}
                          </button>
                          <button
                            className="ops-btn ops-btn-red"
                            onClick={() => runAction({ action: "UPDATE_USER", userId: u.id, status: u.status === "banned" ? "active" : "banned" }, `Updated account status for @${u.username}`)}
                          >
                            {u.status === "banned" ? "UNBAN" : "BAN"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ops-card" style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div>
                  <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>
                    COLD-START INVITE CODES ({(data.invites || []).length})
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
                    Mint single-use founding creator invite codes for targeted outreach (10–20 first wave creators).
                  </div>
                </div>
                <button
                  type="button"
                  className="ops-btn ops-btn-volt"
                  onClick={() => runAction({ action: "MINT_INVITE" }, "Minted new founding creator invite code!")}
                >
                  + MINT NEW INVITE CODE
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 8 }} className="font-mono">
                {(data.invites || []).length === 0 ? (
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>
                    No invite codes minted yet. Click &quot;MINT NEW INVITE CODE&quot; above.
                  </div>
                ) : (
                  (data.invites || []).map((inv) => (
                    <div
                      key={inv.code}
                      style={{
                        padding: "9px 11px",
                        background: "#07090d",
                        border: `1px solid ${inv.usedByUsername ? "var(--line)" : "rgba(0,240,212,0.45)"}`,
                        fontSize: 11
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                        <strong style={{ color: "#fff" }}>{inv.code}</strong>
                        <span style={{ color: inv.usedByUsername ? "var(--muted)" : "var(--cyan)", fontSize: 10 }}>
                          {inv.usedByUsername ? "REDEEMED" : "AVAILABLE"}
                        </span>
                      </div>
                      <div style={{ color: "var(--muted)", fontSize: 10, marginTop: 4 }}>
                        Issuer: @{inv.issuerUsername}
                        {inv.usedByUsername ? ` → Used by @${inv.usedByUsername}` : ""}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SPONSOR SLOTS CMS */}
        {tab === "sponsors" && (
          <div style={{ display: "grid", gap: 18 }}>
            <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>5-SLOT SPONSOR SHOWCASE CMS</h1>
            <div className="ops-card" style={{ padding: 0 }}>
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>PLACEMENT</th>
                    <th>BRAND / PATRON</th>
                    <th>PAYMENT RAIL</th>
                    <th>VALUE</th>
                    <th>CLICKS</th>
                    <th>STATE</th>
                  </tr>
                </thead>
                <tbody>
                  {data.sponsorSlots.map((sp) => (
                    <tr key={sp.id}>
                      <td className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>{sp.placement}</td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{sp.brandName}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>{sp.tagline}</div>
                      </td>
                      <td className="font-mono" style={{ fontSize: 11 }}>{sp.provider.toUpperCase()}</td>
                      <td className="font-mono" style={{ fontSize: 12 }}>${sp.monthlyUsd}</td>
                      <td className="font-mono">{sp.clickCount}</td>
                      <td>
                        <button
                          className={`ops-btn ${sp.isActive ? "ops-btn-cyan" : "ops-btn-red"}`}
                          onClick={() => runAction({ action: "TOGGLE_SPONSOR_SLOT", slotId: sp.id }, `Toggled showcase slot ${sp.brandName}`)}
                        >
                          {sp.isActive ? "LIVE (CLICK PAUSE)" : "PAUSED (CLICK ENABLE)"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: FINANCE & PAYOUTS */}
        {tab === "finance" && (
          <div style={{ display: "grid", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>FINANCE LEDGER (KO-FI · PATREON · PAYPAL · PAYONEER)</h1>
              <button className="ops-btn ops-btn-volt" onClick={exportCsv}>EXPORT CSV FOR SETTLEMENT</button>
            </div>

            <div className="ops-card" style={{ display: "grid", gap: 10 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>
                LIVE PAYMENT WEBHOOK ENDPOINTS (PASTE INTO PROVIDER DASHBOARDS)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 10 }} className="font-mono">
                {[
                  { name: "KO-FI (0% TIP CUT → PAYPAL)", live: integrations.kofi, url: "https://synthplay.games/api/webhooks/kofi" },
                  { name: "PATREON ($3/MO PRO → PAYONEER)", live: integrations.patreon, url: "https://synthplay.games/api/webhooks/patreon" },
                  { name: "PAYPAL BUSINESS (OPTIONAL)", live: integrations.paypal, url: "https://synthplay.games/api/webhooks/paypal" }
                ].map((wh) => (
                  <div key={wh.name} style={{ padding: 10, border: "1px solid var(--line)", background: "rgba(255,255,255,0.02)", fontSize: 11 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <strong>{wh.name}</strong>
                      <span style={{ color: wh.live ? "var(--cyan)" : "var(--amber)" }}>
                        {wh.live ? "SECRET ARMED" : "ADD SECRET IN .ENV"}
                      </span>
                    </div>
                    <div style={{ color: "var(--muted)", wordBreak: "break-all" }}>{wh.url}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ops-card" style={{ padding: 0 }}>
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>PAYER</th>
                    <th>RAIL</th>
                    <th>TIER</th>
                    <th>AMOUNT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {data.sponsorOrders.map((o) => (
                    <tr key={o.id}>
                      <td className="font-mono" style={{ fontSize: 11 }}>{o.id}</td>
                      <td>{o.payerName} [{o.payerCountry}]</td>
                      <td className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>{o.provider.toUpperCase()}</td>
                      <td className="font-mono" style={{ fontSize: 11 }}>{o.tier}</td>
                      <td className="font-mono" style={{ fontWeight: 700, color: "var(--volt)" }}>${o.amountUsd} USD</td>
                      <td className="font-mono" style={{ fontSize: 11 }}>{o.status.toUpperCase()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: I18N COVERAGE & AI AUTO-TRANSLATION */}
        {tab === "i18n" && (
          <div style={{ display: "grid", gap: 18 }}>
            <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>
              MULTI-LANGUAGE COVERAGE &amp; AI AUTO-TRANSLATION ({integrations.aiTranslate ? `${integrations.aiProvider} LIVE` : "ADD AI_TRANSLATE_API_KEY IN .ENV"})
            </h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
              {SUPPORTED_LOCALES.map((loc) => {
                const count = Object.keys(DICTIONARY[loc.code]).length;
                return (
                  <div key={loc.code} className="ops-card">
                    <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>{loc.code}</div>
                    <div className="font-display" style={{ fontSize: 20, margin: "6px 0" }}>{loc.native}</div>
                    <div className="font-mono" style={{ fontSize: 12, color: "var(--cyan)" }}>{count} / {count} UI KEYS (100%)</div>
                  </div>
                );
              })}
            </div>

            <div className="ops-card" style={{ padding: 0 }}>
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>GAME</th>
                    <th>LOCALIZED LOCALES</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {data.games.map((g) => {
                    const locales = g.translations ? Object.keys(g.translations) : ["en", "zh-CN"];
                    return (
                      <tr key={g.id}>
                        <td>
                          <div style={{ fontWeight: 700 }}>{g.title}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>{g.tagline}</div>
                        </td>
                        <td className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>
                          {locales.join(" · ").toUpperCase()}
                        </td>
                        <td>
                          <button
                            className="ops-btn ops-btn-volt"
                            onClick={() => runAction({ action: "AI_TRANSLATE_GAME", gameId: g.id }, `AI translated ${g.title} into EN/ZH/JA/KO/ES/PT!`)}
                          >
                            AI TRANSLATE 6 LOCALES
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: AUTO GROWTH & LAUNCH KIT */}
        {tab === "growth" && (
          <div style={{ display: "grid", gap: 18 }}>
            <h1 className="font-display" style={{ margin: 0, fontSize: 24 }}>
              AUTO GROWTH ENGINE &amp; 1-CLICK LAUNCH KIT (DEEPSEEK + OFFICIAL APIS)
            </h1>

            {/* Official Automated Channel Status */}
            <div className="ops-card" style={{ display: "grid", gap: 12 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)" }}>
                AUTOMATED DAILY CRON CHANNELS (GITHUB ACTIONS 14:00 UTC + 1-CLICK PUSH BELOW)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }} className="font-mono">
                {[
                  { name: "BLUESKY (FREE)", live: growthChannels.bluesky, env: "BLUESKY_HANDLE + APP_PASSWORD" },
                  { name: "X / TWITTER (FREE)", live: growthChannels.x, env: "X_API_KEY + ACCESS_TOKEN" },
                  { name: "DEV.TO (SEO BLOG)", live: growthChannels.devto, env: "DEVTO_API_KEY" },
                  { name: "MASTODON (FREE)", live: growthChannels.mastodon, env: "MASTODON_INSTANCE + TOKEN" },
                  { name: "DISCORD WEBHOOK", live: growthChannels.discord, env: "DISCORD_WEBHOOK_URL" },
                  { name: "TELEGRAM CHANNEL", live: growthChannels.telegram, env: "TELEGRAM_BOT_TOKEN + CHAT_ID" }
                ].map((ch) => (
                  <div key={ch.name} style={{ padding: 10, border: "1px solid var(--line)", background: "rgba(255,255,255,0.02)", fontSize: 11 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <strong>{ch.name}</strong>
                      <span style={{ color: ch.live ? "var(--cyan)" : "var(--amber)" }}>
                        {ch.live ? "ARMED" : "STANDBY"}
                      </span>
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: 10 }}>{ch.env}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Game Selector + Generate + Push */}
            <div className="ops-card" style={{ display: "grid", gap: 14 }}>
              <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>
                SELECT SPOTLIGHT GAME &amp; GENERATE AI LAUNCH COPY
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                <select
                  className="ops-input"
                  style={{ maxWidth: 360 }}
                  value={growthGameId}
                  onChange={(e) => setGrowthGameId(e.target.value)}
                >
                  {data.games
                    .filter((g) => g.status === "published")
                    .map((g) => (
                      <option key={g.id} value={g.id}>
                        [{g.category}] {g.title} — /{g.slug}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  className="ops-btn ops-btn-volt"
                  disabled={growthBusy}
                  onClick={async () => {
                    setGrowthBusy(true);
                    setPublishResults([]);
                    try {
                      const res = await fetch("/api/admin", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ action: "GENERATE_LAUNCH_KIT", gameId: growthGameId })
                      });
                      const json = await res.json();
                      if (res.ok && json.kit) {
                        setLaunchKit(json.kit);
                        setToast("Generated fresh DeepSeek launch copy for all platforms!");
                      } else {
                        setToast(`ERROR: ${json.error || "Generation failed"}`);
                      }
                    } finally {
                      setGrowthBusy(false);
                      setTimeout(() => setToast(null), 4000);
                    }
                  }}
                >
                  {growthBusy ? "GENERATING WITH AI..." : "1. GENERATE AI COPY"}
                </button>
                <button
                  type="button"
                  className="ops-btn ops-btn-cyan"
                  disabled={growthBusy}
                  onClick={async () => {
                    setGrowthBusy(true);
                    try {
                      const res = await fetch("/api/admin", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ action: "PUBLISH_GROWTH_NOW", gameId: growthGameId, kit: launchKit })
                      });
                      const json = await res.json();
                      if (res.ok) {
                        if (json.kit) setLaunchKit(json.kit);
                        if (Array.isArray(json.results)) setPublishResults(json.results);
                        if (json.store) setData((prev) => ({ ...prev, ...json.store }));
                        setToast(
                          json.results?.length > 0
                            ? `Pushed to ${json.results.length} armed API channel(s)!`
                            : "Copy ready! Add any social API secret in .env or GitHub Secrets to enable 1-click auto-posting."
                        );
                      } else {
                        setToast(`ERROR: ${json.error || "Publish failed"}`);
                      }
                    } finally {
                      setGrowthBusy(false);
                      setTimeout(() => setToast(null), 4500);
                    }
                  }}
                >
                  2. AUTO-PUSH TO ARMED APIS ▶
                </button>
              </div>

              {publishResults.length > 0 && (
                <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 11 }}>
                  {publishResults.map((r) => (
                    <span
                      key={r.channel}
                      style={{
                        padding: "4px 10px",
                        border: `1px solid ${r.status.startsWith("PUBLISHED") ? "var(--cyan)" : "var(--red)"}`,
                        color: r.status.startsWith("PUBLISHED") ? "var(--cyan)" : "var(--red)"
                      }}
                    >
                      {r.channel}: {r.status}
                    </span>
                  ))}
                </div>
              )}

              {launchKit && (
                <div style={{ display: "grid", gap: 14, marginTop: 6 }}>
                  {/* 1-Click Pre-Filled Human-Safe Launch Buttons */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(launchKit.shortSocialPost)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ops-btn ops-btn-volt"
                      style={{ textDecoration: "none" }}
                    >
                      OPEN X POST ↗
                    </a>
                    <a
                      href={`https://www.reddit.com/r/WebGames/submit?url=${encodeURIComponent(launchKit.gameUrl)}&title=${encodeURIComponent(launchKit.redditTitle)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ops-btn ops-btn-cyan"
                      style={{ textDecoration: "none" }}
                    >
                      POST TO r/WebGames ↗
                    </a>
                    <a
                      href={`https://www.reddit.com/r/SideProject/submit?title=${encodeURIComponent(launchKit.redditTitle)}&text=${encodeURIComponent(launchKit.redditBody)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ops-btn ops-btn-cyan"
                      style={{ textDecoration: "none" }}
                    >
                      POST TO r/SideProject ↗
                    </a>
                    <a
                      href={`https://news.ycombinator.com/submitlink?u=${encodeURIComponent(launchKit.gameUrl)}&t=${encodeURIComponent(launchKit.hnTitle)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ops-btn"
                      style={{ textDecoration: "none" }}
                    >
                      SUBMIT SHOW HN ↗
                    </a>
                    <a
                      href="https://www.producthunt.com/posts/new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ops-btn"
                      style={{ textDecoration: "none" }}
                    >
                      PRODUCT HUNT ↗
                    </a>
                  </div>

                  {/* Editable/Copyable Blocks */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
                    <div style={{ display: "grid", gap: 6 }}>
                      <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)" }}>SHORT SOCIAL POST (X / BLUESKY / MASTODON)</div>
                      <textarea className="ops-input" rows={5} value={launchKit.shortSocialPost} readOnly />
                    </div>
                    <div style={{ display: "grid", gap: 6 }}>
                      <div className="font-mono" style={{ fontSize: 10, color: "var(--cyan)" }}>REDDIT / COMMUNITY BODY</div>
                      <textarea className="ops-input" rows={5} value={`${launchKit.redditTitle}\n\n${launchKit.redditBody}`} readOnly />
                    </div>
                    <div style={{ display: "grid", gap: 6 }}>
                      <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)" }}>SHOW HN &amp; PRODUCT HUNT</div>
                      <textarea className="ops-input" rows={5} value={`HN: ${launchKit.hnTitle}\n\nPH Tagline: ${launchKit.productHuntTagline}\n\nURL: ${launchKit.gameUrl}`} readOnly />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
