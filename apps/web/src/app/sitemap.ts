import type { MetadataRoute } from "next";
import { ACTIVE_CHALLENGES, listAllPublishedSeoArticleSlugs, loadFullStore } from "@synthplay/db";
import { GUIDE_ARTICLES } from "@/lib/guides";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");
  const [store, seoArticleSlugs] = await Promise.all([
    loadFullStore(),
    listAllPublishedSeoArticleSlugs()
  ]);
  const published = store.games.filter((g) => g.status === "published");
  const activeChallengeSlug = ACTIVE_CHALLENGES[0]?.slug;
  const hasChallengeEntries = Boolean(
    activeChallengeSlug &&
      published.some((g) => g.submissionMeta?.challengeSlug === activeChallengeSlug)
  );

  const staticEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "hourly", priority: 1.0 },
    { url: `${baseUrl}/guides`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    ...(hasChallengeEntries
      ? [{ url: `${baseUrl}/challenges`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.8 }]
      : []),
    { url: `${baseUrl}/ranking-rules`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 }
  ];

  const gameEntries: MetadataRoute.Sitemap = published.map((game) => ({
    url: `${baseUrl}/games/${game.slug}`,
    lastModified: new Date(game.publishedAt),
    changeFrequency: "daily",
    priority: 0.9
  }));

  const seoSlugSet = new Set(seoArticleSlugs.map((a) => a.slug));
  const seoGuideEntries: MetadataRoute.Sitemap = seoArticleSlugs.map((article) => ({
    url: `${baseUrl}/guides/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "weekly",
    priority: 0.85
  }));

  const builtinGuideEntries: MetadataRoute.Sitemap = GUIDE_ARTICLES.filter(
    (article) => !seoSlugSet.has(article.slug)
  ).map((article) => ({
    url: `${baseUrl}/guides/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85
  }));

  return [
    ...staticEntries,
    ...gameEntries,
    ...seoGuideEntries,
    ...builtinGuideEntries
  ];
}
