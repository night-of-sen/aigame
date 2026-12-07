import { NextRequest, NextResponse } from "next/server";
import { incrementGamePlay, recordReferralEvent } from "@synthplay/db";

const HANDLE_RE = /^[a-zA-Z0-9_-]{2,40}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const gameId = String(body.gameId || "");
    const cfCountry = req.headers.get("cf-ipcountry");
    const countryCode = (cfCountry && cfCountry.length === 2 ? cfCountry : String(body.countryCode || "JP"))
      .toUpperCase()
      .slice(0, 4);
    const visibleSeconds = Number(body.visibleSeconds || 0);

    if (!gameId) {
      return NextResponse.json({ error: "gameId required" }, { status: 400 });
    }

    if (visibleSeconds < 8) {
      return NextResponse.json({ ok: true, counted: false });
    }

    const updated = await incrementGamePlay(gameId, countryCode);
    if (!updated) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    const rawRef = String(body.ref || req.cookies.get("sp_ref")?.value || "").trim();
    const cleanRef = HANDLE_RE.test(rawRef) ? rawRef : "";
    const reqSource = String(body.source || "").trim();
    const source: "embed" | "share_link" | "direct" =
      reqSource === "embed" ? "embed" : cleanRef ? "share_link" : "direct";

    try {
      await recordReferralEvent({
        id: `ref-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        creatorHandle: cleanRef || updated.creatorName,
        gameId: updated.id,
        gameSlug: updated.slug,
        source,
        visibleSeconds: Math.max(8, Math.min(3600, Math.round(visibleSeconds))),
        completed: Boolean(body.completed),
        createdAt: new Date().toISOString()
      });
    } catch {
      // Telemetry write must never fail a verified play heartbeat
    }

    return NextResponse.json({
      ok: true,
      counted: true,
      countryCode,
      totalValidPlays: updated.totalValidPlays
    });
  } catch {
    return NextResponse.json({ error: "Invalid heartbeat payload" }, { status: 400 });
  }
}
