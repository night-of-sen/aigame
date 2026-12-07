import type { GameRecord } from "@synthplay/db";

export function computeDiscoveryScore(game: GameRecord): {
  score: number;
  eligibleForPool: boolean;
  isNewcomer7d: boolean;
} {
  const rc = game.submissionMeta?.reviewChecklist;
  const eligibleForPool = rc?.featuredInPool !== false;
  const publishedMs = Date.parse(game.publishedAt || "");
  const isNewcomer7d =
    Number.isFinite(publishedMs) && Date.now() - publishedMs <= 7 * 24 * 60 * 60 * 1000;

  const originalityScore = typeof rc?.originalityScore === "number" ? rc.originalityScore : 80;
  const ratingNorm = Math.min(5, Math.max(0, game.rating || 4.8)) / 5;
  const completionRate = Math.min(1, 0.55 + Math.min(0.4, (game.plays24h || 0) / 50));
  const favoriteRate = Math.min(1, 0.35 + ((game.rating || 4.8) >= 4.7 ? 0.25 : 0.1));

  const score = Number(
    (
      completionRate * 40 +
      favoriteRate * 25 +
      ratingNorm * 20 +
      (Math.max(0, Math.min(100, originalityScore)) / 100) * 15
    ).toFixed(2)
  );

  return { score, eligibleForPool, isNewcomer7d };
}
