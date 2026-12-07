import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  appendAuditLog,
  createSponsorOrderAndSlot,
  loadFullStore,
  verifySessionToken,
  type PaymentProvider,
  type SponsorPlacement
} from "@synthplay/db";
import { sanitizeHttpUrl } from "@/lib/safeHtml";

export async function GET() {
  const store = await loadFullStore();
  return NextResponse.json({
    slots: store.sponsorSlots.filter((s) => s.isActive),
    orders: store.sponsorOrders.slice(0, 20).map((o) => ({
      id: o.id,
      payerName: o.payerName,
      payerCountry: o.payerCountry,
      tier: o.tier,
      amountUsd: o.amountUsd,
      status: o.status,
      createdAt: o.createdAt
    })),
    monthlyFundingGoalUsd: store.monthlyFundingGoalUsd,
    monthlyFundingRaisedUsd: store.monthlyFundingRaisedUsd
  });
}

export async function POST(req: NextRequest) {
  const adminSession = verifySessionToken(req.cookies.get(ADMIN_SESSION_COOKIE)?.value, "admin");
  if (!adminSession || (adminSession.role !== "admin" && adminSession.role !== "moderator")) {
    return NextResponse.json(
      { error: "Administrator authentication required. Direct public sponsor creation is disabled." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const payerName = String(body.payerName || "").trim().slice(0, 80);
    const payerCountry = String(body.payerCountry || "US").toUpperCase().slice(0, 4);
    const provider = (body.provider || "creem") as PaymentProvider;
    const tier = (body.tier || "gold_patron") as "diamond_b2b" | "gold_patron" | "supporter" | "pro_monthly";
    const rawAmount = Number(body.amountUsd);
    const amountUsd = Number.isFinite(rawAmount) ? Math.min(50000, Math.max(5, Math.round(rawAmount))) : 25;
    const tagline = String(body.tagline || "Proud supporter of free AI indie games on SYNTHPLAY.")
      .trim()
      .slice(0, 160);
    const targetUrl = sanitizeHttpUrl(body.targetUrl) || "https://synthplay.games";

    if (!payerName) {
      return NextResponse.json({ error: "Sponsor / brand name is required." }, { status: 400 });
    }

    const orderId = `ord-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const order = {
      id: orderId,
      payerName,
      payerCountry,
      provider,
      tier,
      amountUsd,
      status: "paid" as const,
      createdAt: new Date().toISOString()
    };

    const slot =
      tier === "diamond_b2b" || tier === "gold_patron"
        ? {
            id: `sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            placement: (tier === "diamond_b2b" ? "hall_diamond" : "hall_gold") as SponsorPlacement,
            brandName: payerName.toUpperCase(),
            tagline,
            badgeLabel: tier === "diamond_b2b" ? "DIAMOND B2B" : "GOLD PATRON",
            targetUrl,
            countryCode: payerCountry,
            provider,
            monthlyUsd: amountUsd,
            isActive: true,
            clickCount: 0
          }
        : undefined;

    const { raisedUsd } = await createSponsorOrderAndSlot(order, slot);
    await appendAuditLog({
      id: `aud-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      actor: adminSession.email,
      action: "SPONSOR_ORDER_CREATED",
      target: `${orderId} ($${amountUsd} via ${provider})`,
      detail: `Tier: ${tier} (${payerName})`,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json(
      {
        ok: true,
        orderId,
        monthlyFundingRaisedUsd: raisedUsd
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid sponsorship payload." }, { status: 400 });
  }
}
