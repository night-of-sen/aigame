import { NextRequest, NextResponse } from "next/server";
import {
  USER_SESSION_COOKIE,
  appendAuditLog,
  createGameRecord,
  loadFullStore,
  redeemInviteCode,
  verifySessionToken,
  type GameRecord
} from "@synthplay/db";
import {
  deleteQuarantineObject,
  downloadQuarantineObject,
  pickCategoryCoverFallback,
  processAndPublishZipBundle,
  saveGameCoverImage
} from "@/lib/r2Storage";
import { translateGameMetadata } from "@/lib/aiTranslate";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { sanitizeHttpUrl } from "@/lib/safeHtml";
import {
  checkWeeklySubmissionQuota,
  computeContentHash,
  validateSubmissionMetadata
} from "@/lib/submissionGuard";

export async function POST(req: NextRequest) {
  let quarantineKeyToClean: string | null = null;

  try {
    const session = verifySessionToken(req.cookies.get(USER_SESSION_COOKIE)?.value, "user");
    if (!session) {
      return NextResponse.json({ error: "Please sign in with Google or email before uploading a game." }, { status: 401 });
    }

    const contentType = req.headers.get("content-type") || "";
    const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0];
    const safeUserPrefix = session.sub.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || "anon";

    let zipBytesDirect: Uint8Array | null = null;
    let pendingQuarantineKey: string | null = null;
    let title = "";
    let tagline = "Community HTML5/WebGL game deployed via SYNTHPLAY Sandbox.";
    let category = "ARCADE";
    let aiTools: string[] = ["HTML5", "WebGL"];
    let aiPromptNote = "";
    let creatorTipUrl = "";
    let turnstileToken = "";
    let coverDataUrl = "";
    let howToPlay = "";
    let supportedDevices = "both";
    let evidenceUrl = "";
    let adaptationNote = "";
    let challengeSlug = "";
    let inviteCode = "";
    let aiCode: unknown = "assisted";
    let aiArt: unknown = "assisted";
    let aiAudio: unknown = "none";
    let aiWriting: unknown = "none";
    let screenshots: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Missing .zip file in upload." }, { status: 400 });
      }
      if (!file.name.toLowerCase().endsWith(".zip")) {
        return NextResponse.json({ error: "Only .zip HTML5/WebGL bundles are supported." }, { status: 400 });
      }
      zipBytesDirect = new Uint8Array(await file.arrayBuffer());
      title = String(form.get("title") || file.name.replace(/\.zip$/i, "")).trim();
      tagline = String(form.get("tagline") || tagline).trim();
      category = String(form.get("category") || category).toUpperCase();
      aiTools = String(form.get("aiTools") || "HTML5,WebGL")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      aiPromptNote = String(form.get("aiPromptNote") || "").trim();
      creatorTipUrl = sanitizeHttpUrl(form.get("creatorTipUrl")) || "";
      turnstileToken = String(form.get("turnstileToken") || "").trim();
      coverDataUrl = String(form.get("coverDataUrl") || "").trim();
      howToPlay = String(form.get("howToPlay") || "").trim();
      supportedDevices = String(form.get("supportedDevices") || "both").trim();
      evidenceUrl = String(form.get("evidenceUrl") || "").trim();
      adaptationNote = String(form.get("adaptationNote") || aiPromptNote).trim();
      challengeSlug = String(form.get("challengeSlug") || "").trim();
      inviteCode = String(form.get("inviteCode") || "").trim();
      aiCode = form.get("aiCode") || "assisted";
      aiArt = form.get("aiArt") || "assisted";
      aiAudio = form.get("aiAudio") || "none";
      aiWriting = form.get("aiWriting") || "none";
      const rawShots = String(form.get("screenshotsJson") || "").trim();
      if (rawShots) {
        try {
          const parsed = JSON.parse(rawShots);
          if (Array.isArray(parsed)) screenshots = parsed.map(String);
        } catch {}
      }
    } else {
      const body = await req.json();
      const quarantineKey = String(body.quarantineKey || "").trim();
      if (!quarantineKey || !quarantineKey.startsWith(`quarantine/${safeUserPrefix}/`)) {
        return NextResponse.json({ error: "Unauthorized or invalid quarantine upload key." }, { status: 403 });
      }
      pendingQuarantineKey = quarantineKey;
      quarantineKeyToClean = quarantineKey;
      title = String(body.title || "").trim();
      tagline = String(body.tagline || tagline).trim();
      category = String(body.category || category).toUpperCase();
      aiTools = Array.isArray(body.aiTools) && body.aiTools.length > 0 ? body.aiTools.map(String) : ["HTML5", "WebGL"];
      aiPromptNote = String(body.aiPromptNote || "").trim();
      creatorTipUrl = sanitizeHttpUrl(body.creatorTipUrl) || "";
      turnstileToken = String(body.turnstileToken || "").trim();
      coverDataUrl = String(body.coverDataUrl || "").trim();
      howToPlay = String(body.howToPlay || "").trim();
      supportedDevices = String(body.supportedDevices || "both").trim();
      evidenceUrl = String(body.evidenceUrl || "").trim();
      adaptationNote = String(body.adaptationNote || aiPromptNote).trim();
      challengeSlug = String(body.challengeSlug || "").trim();
      inviteCode = String(body.inviteCode || "").trim();
      aiCode = body.aiCode ?? "assisted";
      aiArt = body.aiArt ?? "assisted";
      aiAudio = body.aiAudio ?? "none";
      aiWriting = body.aiWriting ?? "none";
      screenshots = Array.isArray(body.screenshots) ? body.screenshots.map(String) : [];
    }

    const turnstile = await verifyTurnstileToken(turnstileToken, ip);
    if (!turnstile.ok) {
      return NextResponse.json(
        { error: turnstile.error || "Human verification failed. Please complete the Turnstile check." },
        { status: 403 }
      );
    }

    const store = await loadFullStore();
    const userRecord = store.users.find((u) => u.id === session.sub);
    if (!userRecord || userRecord.status === "banned" || userRecord.status === "muted") {
      return NextResponse.json({ error: "Your account is currently restricted from publishing games." }, { status: 403 });
    }

    const quota = checkWeeklySubmissionQuota({
      creatorId: session.sub,
      userRecord,
      sessionRole: session.role,
      allGames: store.games
    });
    if (!quota.allowed) {
      return NextResponse.json({ error: quota.reason, quota }, { status: 429 });
    }

    const creatorName = userRecord.username || session.username;
    const creatorCountryCode = (userRecord.countryCode || session.countryCode || "US").toUpperCase().slice(0, 4);

    if (!title) {
      return NextResponse.json({ error: "Game title is required." }, { status: 400 });
    }

    const zipBytes = zipBytesDirect ?? (await downloadQuarantineObject(pendingQuarantineKey!));

    const isStaff = Boolean(
      userRecord.role === "admin" ||
        userRecord.role === "moderator" ||
        session.role === "admin" ||
        session.role === "moderator"
    );
    const contentHash = computeContentHash(zipBytes);
    const metaCheck = validateSubmissionMetadata({
      isStaff,
      howToPlay,
      supportedDevices,
      evidenceUrl,
      adaptationNote,
      aiCode,
      aiArt,
      aiAudio,
      aiWriting,
      screenshots,
      challengeSlug: challengeSlug || undefined,
      inviteCode: inviteCode || undefined,
      contentHash,
      allGames: store.games
    });
    if (!metaCheck.ok) {
      return NextResponse.json({ error: metaCheck.error }, { status: 400 });
    }

    const id = `gm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "game"}-${id.slice(-4)}`;

    const publishRes = await processAndPublishZipBundle({ zipBytes, gameId: id });
    if (!publishRes.ok) {
      return NextResponse.json(
        {
          error: publishRes.error || "ZIP bundle rejected by security sandbox.",
          scanReport: publishRes.scanReport
        },
        { status: 422 }
      );
    }

    if (inviteCode) {
      const redeemRes = await redeemInviteCode(inviteCode, session.sub, creatorName);
      if (!redeemRes.ok) {
        return NextResponse.json({ error: redeemRes.error || "Invalid invite code." }, { status: 400 });
      }
    }

    const [i18nRes, uploadedCover] = await Promise.all([
      translateGameMetadata({ title: title.toUpperCase(), tagline, aiPromptNote: adaptationNote || aiPromptNote }),
      saveGameCoverImage(id, coverDataUrl || undefined)
    ]);

    const coverImage = uploadedCover || pickCategoryCoverFallback(category);
    const accentPalette = ["#F3FF00", "#FF2A3C", "#00F0D4"];
    const accentColor = accentPalette[store.games.length % accentPalette.length];

    const isTrustedCreator = Boolean(userRecord.isVerifiedCreator || isStaff);
    const shouldAutoPublish = isTrustedCreator && publishRes.scanReport.verdict === "SAFE";

    const newGame: GameRecord = {
      id,
      slug,
      title: i18nRes.translations.en?.title || title.toUpperCase(),
      titleZh: i18nRes.translations["zh-CN"]?.title || title,
      tagline: i18nRes.translations.en?.tagline || tagline,
      taglineZh: i18nRes.translations["zh-CN"]?.tagline || tagline,
      translations: i18nRes.translations,
      creatorId: session.sub,
      creatorName,
      creatorCountryCode,
      playType: "html5_zip",
      category,
      isAiCreated: true,
      aiTools,
      aiPromptNote: adaptationNote || aiPromptNote,
      coverImage,
      accentColor,
      status: shouldAutoPublish ? "published" : "pending_review",
      totalValidPlays: 0,
      plays24h: 0,
      rating: 5.0,
      countryPlays: {},
      sandboxUrl: publishRes.sandboxUrl,
      securityScore: publishRes.scanReport.score,
      securityVerdict: publishRes.scanReport.verdict,
      creatorTipUrl: creatorTipUrl || undefined,
      submissionMeta: metaCheck.meta,
      publishedAt: new Date().toISOString()
    };

    await createGameRecord(newGame);
    await appendAuditLog({
      id: `aud-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      actor: creatorName,
      action: shouldAutoPublish ? "ZIP_AUTO_PUBLISHED" : "ZIP_SUBMITTED_FOR_REVIEW",
      target: `${id} (${newGame.title})`,
      detail: `${publishRes.fileCount} files (${(publishRes.totalBytes / 1024).toFixed(1)}KB) · Trusted: ${isTrustedCreator} · Storage: ${publishRes.storageMode} · Security: ${publishRes.scanReport.verdict} (${publishRes.scanReport.score}/100) · CustomCover: ${Boolean(uploadedCover)}`,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json(
      {
        game: newGame,
        scanReport: publishRes.scanReport,
        storageMode: publishRes.storageMode,
        fileCount: publishRes.fileCount,
        translated: i18nRes.translated,
        autoPublished: shouldAutoPublish
      },
      { status: 201 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to process ZIP upload.";
    return NextResponse.json({ error: msg }, { status: 400 });
  } finally {
    if (quarantineKeyToClean) {
      await deleteQuarantineObject(quarantineKeyToClean);
    }
  }
}
