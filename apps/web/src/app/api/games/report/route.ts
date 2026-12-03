import { NextResponse } from "next/server";
import { appendAuditLog } from "@synthplay/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { gameId?: string; slug?: string; reason?: string };
    const gameId = typeof body.gameId === "string" ? body.gameId.trim() : "";
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 300) : "Game failed to load or respond";

    if (!gameId && !slug) {
      return NextResponse.json({ error: "gameId or slug is required" }, { status: 400 });
    }

    await appendAuditLog({
      id: `rpt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      actor: "player-report",
      action: "REPORT_BROKEN_GAME",
      target: slug || gameId,
      detail: `gameId=${gameId} slug=${slug} reason=${reason}`,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
