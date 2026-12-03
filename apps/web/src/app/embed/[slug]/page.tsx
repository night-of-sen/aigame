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

export default async function EmbedGamePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await loadFullStore();
  const game = store.games.find((g) => (g.slug === slug || g.id === slug) && g.status === "published");
  if (!game) notFound();

  return <EmbedPlayerClient game={game} />;
}
