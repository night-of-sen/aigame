import { NextResponse } from "next/server";
import { appendAuditLog, loadFullStore } from "@synthplay/db";

export const dynamic = "force-dynamic";

const reportIpTimestamps = new Map<string, number[]>();
const REPORT_WINDOW_MS = 10 * 60 * 1000;
const REPORT_MAX_PER_WINDOW = 5;

function isReportRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (reportIpTimestamps.get(ip) || []).filter((ts) => now - ts < REPORT_WINDOW_MS);
  if (prev.length >= REPORT_MAX_PER_WINDOW) {
    reportIpTimestamps.set(ip, prev);
    return true;
  }
  prev.push(now);
  reportIpTimestamps.set(ip, prev);
  if (reportIpTimestamps.size > 2000) {
    for (const [k, list] of reportIpTimestamps) {
      if (list.every((ts) => now - ts >= REPORT_WINDOW_MS)) reportIpTimestamps.delete(k);
    }
  }
  return false;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (isReportRateLimited(ip)) {
      return NextResponse.json({ error: "Too many reports submitted. Please try again later." }, { status: 429 });
    }

    const body = (await req.json()) as { gameId?: string; slug?: string; gameSlug?: string; reason?: string };
    const gameId = typeof body.gameId === "string" ? body.gameId.trim() : "";
    const slug = typeof body.slug === "string" ? body.slug.trim() : typeof body.gameSlug === "string" ? body.gameSlug.trim() : "";
    const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 300) : "Game failed to load or respond";

    if (!gameId && !slug) {
      return NextResponse.json({ error: "gameId or slug is required" }, { status: 400 });
    }

    const store = await loadFullStore();
    const targetGame = store.games.find(
      (g) => (gameId && g.id === gameId) || (slug && g.slug === slug)
    );
    if (!targetGame) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    await appendAuditLog({
      id: `rpt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      actor: "player-report",
      action: "REPORT_BROKEN_GAME",
      target: `${targetGame.slug} (${targetGame.id})`,
      detail: `gameId=${targetGame.id} slug=${targetGame.slug} reason=${reason}`,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
