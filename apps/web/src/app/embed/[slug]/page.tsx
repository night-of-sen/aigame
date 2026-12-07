import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadFullStore } from "@synthplay/db";
import { EmbedPlayerClient } from "@/components/EmbedPlayerClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await loadFullStore();
  const game = store.games.find((g) => (g.slug === slug || g.id === slug) && g.status === "published");
  if (!game) return { title: "Game Not Found" };

  return {
    title: `${game.title} — Embed Player | SYNTHPLAY`,
    description: `Play ${game.title} free online via SYNTHPLAY Embed Widget.`,
    robots: { index: false, follow: true }
  };
}

const HANDLE_RE = /^[a-zA-Z0-9_-]{2,40}$/;

export default async function EmbedGamePage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ref?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const store = await loadFullStore();
  const game = store.games.find((g) => (g.slug === slug || g.id === slug) && g.status === "published");
  if (!game) notFound();

  const rawRef = String(query?.ref || "").trim();
  const refHandle = HANDLE_RE.test(rawRef) ? rawRef : game.creatorName;

  return <EmbedPlayerClient game={game} refHandle={refHandle} />;
}
