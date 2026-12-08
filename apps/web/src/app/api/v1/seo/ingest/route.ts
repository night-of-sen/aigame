import crypto from "crypto";
import { NextResponse } from "next/server";
import { upsertSeoArticle, type SeoArticleStatus } from "@synthplay/db";
import { sanitizeHttpUrl, sanitizeSeoHtml } from "@/lib/safeHtml";
import { resolveLocalGuideCover } from "@/lib/guides";

export const dynamic = "force-dynamic";

interface IngestFeaturedImage {
  url?: string | null;
  alt?: string | null;
  credit?: string | null;
}

interface SeoIngestPayload {
  site_id?: string;
  status?: string;
  title?: string;
  slug?: string;
  meta_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  featured_image?: IngestFeaturedImage | null;
  content_html?: string;
  faq?: unknown;
  tags?: unknown;
  published_at?: string | null;
}

function isAuthorized(req: Request): boolean {
  const expected = process.env.SEO_INGEST_TOKEN?.trim();
  if (!expected) return false;
  const authHeader = req.headers.get("authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  const provided = match[1].trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function resolveBaseUrl(req: Request): string {
  const configured = process.env.NEXT_PUBLIC_MAIN_DOMAIN?.trim();
  if (configured) return configured.replace(/\/$/, "");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "synthplay.games";
  const proto = req.headers.get("x-forwarded-proto") || "https";
  return `${proto}://${host}`.replace(/\/$/, "");
}

function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");
}

export async function POST(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: SeoIngestPayload;
  try {
    body = (await req.json()) as SeoIngestPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const slug = typeof body.slug === "string" ? normalizeSlug(body.slug) : "";
  const title = typeof body.title === "string" ? body.title.trim() : "";

  if (!slug || !title) {
    return NextResponse.json(
      { error: "Both 'slug' and 'title' are required non-empty strings" },
      { status: 400 }
    );
  }

  const rawStatus = typeof body.status === "string" ? body.status.trim().toLowerCase() : "draft";
  if (rawStatus !== "publish" && rawStatus !== "draft") {
    return NextResponse.json(
      { error: "Invalid 'status': expected 'publish' or 'draft'" },
      { status: 400 }
    );
  }
  const status: SeoArticleStatus = rawStatus;

  const featured = body.featured_image && typeof body.featured_image === "object" ? body.featured_image : null;
  const rawFeaturedUrl = sanitizeHttpUrl(featured?.url) ?? null;
  const resolvedFeatured = resolveLocalGuideCover(rawFeaturedUrl, slug);
  const featuredImageUrl = resolvedFeatured.url;
  const featuredImageAlt = featured && typeof featured.alt === "string" && featured.alt.trim() ? featured.alt.trim() : null;
  const featuredImageCredit =
    !resolvedFeatured.localized && featured && typeof featured.credit === "string" && featured.credit.trim()
      ? featured.credit.trim()
      : null;

  const faqJson = Array.isArray(body.faq) ? body.faq : [];
  const tagsJson = Array.isArray(body.tags)
    ? body.tags.map((tag) => String(tag).trim()).filter(Boolean)
    : [];

  try {
    const saved = await upsertSeoArticle({
      siteId: typeof body.site_id === "string" ? body.site_id.trim() : "",
      status,
      title,
      slug,
      metaTitle: typeof body.meta_title === "string" && body.meta_title.trim() ? body.meta_title.trim() : title,
      metaDescription: typeof body.meta_description === "string" ? body.meta_description.trim() : "",
      focusKeyword: typeof body.focus_keyword === "string" ? body.focus_keyword.trim() : "",
      featuredImageUrl,
      featuredImageAlt,
      featuredImageCredit,
      contentHtml: sanitizeSeoHtml(typeof body.content_html === "string" ? body.content_html : ""),
      faqJson,
      tagsJson,
      publishedAt: typeof body.published_at === "string" && body.published_at.trim() ? body.published_at.trim() : null
    });

    const baseUrl = resolveBaseUrl(req);
    return NextResponse.json(
      {
        id: saved.id,
        url: `${baseUrl}/guides/${saved.slug}`,
        status: saved.status
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[seo/ingest] failed to upsert article:", err);
    return NextResponse.json({ error: "Failed to persist SEO article" }, { status: 500 });
  }
}
