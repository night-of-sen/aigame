import { NextRequest, NextResponse } from "next/server";
import {
  USER_SESSION_COOKIE,
  getCreatorTrafficStats,
  getOrCreateCreatorInvite,
  loadFullStore,
  updateUserRecord,
  verifySessionToken
} from "@synthplay/db";

function sanitizeHttpUrl(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  const trimmed = v.trim().slice(0, 200);
  if (!trimmed) return undefined;
  return /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
}

export async function GET(req: NextRequest) {
  const session = verifySessionToken(req.cookies.get(USER_SESSION_COOKIE)?.value, "user");
  const store = await loadFullStore();

  if (!session) {
    return NextResponse.json({
      authenticated: false,
      user: null,
      myGames: [],
      trafficStats: null,
      myInvite: null,
      totalPlatformGames: store.games.length
    });
  }

  const currentUser = store.users.find((u) => u.id === session.sub) ?? null;
  if (!currentUser || currentUser.status === "banned") {
    const res = NextResponse.json({
      authenticated: false,
      user: null,
      myGames: [],
      trafficStats: null,
      myInvite: null,
      totalPlatformGames: store.games.length
    });
    res.cookies.set(USER_SESSION_COOKIE, "", { path: "/", maxAge: 0 });
    return res;
  }

  const myGames = store.games.filter((g) => g.creatorId === currentUser.id);
  const { passwordHash: _omit, ...safeUser } = currentUser;

  const trafficStats = await getCreatorTrafficStats(
    currentUser.username,
    myGames.map((g) => g.id)
  );

  const inviteEligible = Boolean(
    currentUser.isVerifiedCreator ||
      currentUser.role === "admin" ||
      currentUser.role === "moderator" ||
      myGames.some((g) => g.status === "published")
  );
  const myInvite = inviteEligible
    ? await getOrCreateCreatorInvite(currentUser.id, currentUser.username)
    : null;

  return NextResponse.json({
    authenticated: true,
    user: safeUser,
    myGames,
    trafficStats,
    myInvite,
    totalPlatformGames: store.games.length
  });
}

export async function PATCH(req: NextRequest) {
  try {
    const session = verifySessionToken(req.cookies.get(USER_SESSION_COOKIE)?.value, "user");
    if (!session) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const store = await loadFullStore();
    const existing = store.users.find((u) => u.id === session.sub);
    if (!existing) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }
    if (existing.status === "banned") {
      const res = NextResponse.json({ error: "This account has been suspended." }, { status: 403 });
      res.cookies.set(USER_SESSION_COOKIE, "", { path: "/", maxAge: 0 });
      return res;
    }

    const body = await req.json();
    const targetId = session.sub;

    const linksInput =
      body.creatorTipLinks && typeof body.creatorTipLinks === "object"
        ? (body.creatorTipLinks as Record<string, unknown>)
        : null;
    const prevLinks = existing.creatorTipLinks || {};

    const updated = await updateUserRecord(targetId, {
      countryCode: typeof body.countryCode === "string" ? body.countryCode.toUpperCase().slice(0, 4) : undefined,
      creatorTipLinks: linksInput
        ? {
            kofi: "kofi" in linksInput ? sanitizeHttpUrl(linksInput.kofi) : prevLinks.kofi,
            patreon: "patreon" in linksInput ? sanitizeHttpUrl(linksInput.patreon) : prevLinks.patreon,
            paypalMe: "paypalMe" in linksInput ? sanitizeHttpUrl(linksInput.paypalMe) : prevLinks.paypalMe
          }
        : undefined
    });

    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }
    const { passwordHash: _omit, ...safeUser } = updated;
    return NextResponse.json({ ok: true, user: safeUser });
  } catch {
    return NextResponse.json({ error: "Failed to update profile." }, { status: 400 });
  }
}
