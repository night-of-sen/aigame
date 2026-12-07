import crypto from "node:crypto";
import type { AiUsageLevel, CreatorSubmissionMeta, GameRecord, UserRecord } from "@synthplay/db";

const VALID_AI_LEVELS = new Set<AiUsageLevel>(["none", "assisted", "primary"]);

export function computeContentHash(bytesOrText: Uint8Array | string): string {
  return crypto.createHash("sha256").update(bytesOrText).digest("hex");
}

export function normalizeAiLevel(val: unknown, fallback: AiUsageLevel = "assisted"): AiUsageLevel {
  const s = String(val || "").trim().toLowerCase() as AiUsageLevel;
  return VALID_AI_LEVELS.has(s) ? s : fallback;
}

export interface QuotaCheckResult {
  allowed: boolean;
  usedThisWeek: number;
  weeklyLimit: number;
  reason?: string;
}

/**
 * PRD Section 7 Quota Gate:
 * - New creators: max 2 submissions per 7 days
 * - Creators with 3+ published games and 0 rejected/suspended: max 5 per 7 days
 * - Creators with >50% rejection rate (min 2 reviewed): quota halved (min 1)
 * - Admins & moderators: unlimited
 */
export function checkWeeklySubmissionQuota(params: {
  creatorId: string;
  userRecord?: UserRecord;
  sessionRole?: string;
  allGames: GameRecord[];
}): QuotaCheckResult {
  const { creatorId, userRecord, sessionRole, allGames } = params;
  const isStaff =
    userRecord?.role === "admin" ||
    userRecord?.role === "moderator" ||
    sessionRole === "admin" ||
    sessionRole === "moderator";

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const myGames = allGames.filter((g) => g.creatorId === creatorId);
  const usedThisWeek = myGames.filter((g) => {
    const ts = Date.parse(g.publishedAt || "");
    return Number.isFinite(ts) && ts >= sevenDaysAgo;
  }).length;

  if (isStaff) {
    return { allowed: true, usedThisWeek, weeklyLimit: 999 };
  }

  const publishedCount = myGames.filter((g) => g.status === "published").length;
  const rejectedCount = myGames.filter((g) => g.status === "rejected" || g.status === "suspended").length;
  const reviewedCount = publishedCount + rejectedCount;

  let weeklyLimit = 2;
  if (publishedCount >= 3 && rejectedCount === 0) {
    weeklyLimit = 5;
  } else if (reviewedCount >= 2 && rejectedCount / reviewedCount > 0.5) {
    weeklyLimit = 1;
  }

  if (usedThisWeek >= weeklyLimit) {
    return {
      allowed: false,
      usedThisWeek,
      weeklyLimit,
      reason: `Weekly submission quota reached (${usedThisWeek}/${weeklyLimit} in the last 7 days). Quality comes first — try again next week or once earlier submissions are approved.`
    };
  }

  return { allowed: true, usedThisWeek, weeklyLimit };
}

/**
 * PRD Section 6 & 7 Evidence Gate + Duplicate Fingerprint Gate:
 * Requires AI usage disclosure, a short original adaptation note, and creation-process evidence URL
 * (devlog / git repo / 1-min video link) for non-staff creators.
 */
export function validateSubmissionMetadata(params: {
  isStaff: boolean;
  howToPlay?: string;
  supportedDevices?: string;
  evidenceUrl?: string;
  adaptationNote?: string;
  aiCode?: unknown;
  aiArt?: unknown;
  aiAudio?: unknown;
  aiWriting?: unknown;
  screenshots?: string[];
  challengeSlug?: string;
  inviteCode?: string;
  contentHash: string;
  allGames: GameRecord[];
}): { ok: true; meta: CreatorSubmissionMeta } | { ok: false; error: string } {
  const evidenceUrl = String(params.evidenceUrl || "").trim();
  const adaptationNote = String(params.adaptationNote || "").trim();
  const howToPlay = String(params.howToPlay || "").trim();
  const challengeSlug = String(params.challengeSlug || "").trim();
  const inviteCode = String(params.inviteCode || "").trim().toUpperCase();
  const rawDevice = String(params.supportedDevices || "both").trim().toLowerCase();
  const supportedDevices: "desktop" | "mobile" | "both" =
    rawDevice === "desktop" || rawDevice === "mobile" ? rawDevice : "both";

  // Duplicate fingerprint check (always enforced)
  const dup = params.allGames.find(
    (g) => g.status !== "rejected" && g.submissionMeta?.contentHash && g.submissionMeta.contentHash === params.contentHash
  );
  if (dup) {
    return {
      ok: false,
      error: `Duplicate build detected: an identical package is already on SYNTHPLAY ("${dup.title}"). Direct re-uploads or clones are not allowed.`
    };
  }

  if (!params.isStaff) {
    if (adaptationNote.length < 10) {
      return {
        ok: false,
        error: "Please write a brief originality & adaptation note (at least 10 characters) describing what you designed or modified."
      };
    }
    if (!evidenceUrl || !/^https?:\/\/.+/i.test(evidenceUrl)) {
      return {
        ok: false,
        error: "Creation-process evidence URL is required (e.g., devlog, GitHub repo, X/YouTube 1-min demo, or itch.io post)."
      };
    }
  }

  const screenshots = (params.screenshots || [])
    .map((s) => String(s || "").trim())
    .filter((s) => s.startsWith("data:image/") || /^https?:\/\//i.test(s) || s.startsWith("/"))
    .slice(0, 2);

  const meta: CreatorSubmissionMeta = {
    sourceType: "creator_submission",
    howToPlay: howToPlay || undefined,
    supportedDevices,
    screenshots: screenshots.length > 0 ? screenshots : undefined,
    evidenceUrl: evidenceUrl || undefined,
    challengeSlug: challengeSlug || undefined,
    inviteCode: inviteCode || undefined,
    aiDisclosure: {
      code: normalizeAiLevel(params.aiCode, "assisted"),
      art: normalizeAiLevel(params.aiArt, "assisted"),
      audio: normalizeAiLevel(params.aiAudio, "none"),
      writing: normalizeAiLevel(params.aiWriting, "none"),
      adaptationNote
    },
    contentHash: params.contentHash
  };

  return { ok: true, meta };
}
