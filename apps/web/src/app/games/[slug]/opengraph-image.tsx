import fs from "fs/promises";
import path from "path";
import { loadFullStore } from "@synthplay/db";

export const dynamic = "force-dynamic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const PUBLIC_ROOTS = [
  path.resolve(process.cwd(), "public"),
  path.resolve(process.cwd(), "apps/web/public")
];

function mimeFromExt(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".svg") return "image/svg+xml";
  return "image/jpeg";
}

async function readLocalPublicImage(relPath: string): Promise<{ bytes: Buffer; mime: string } | null> {
  const normalized = relPath.replace(/^\/+/, "");
  if (!normalized || normalized.includes("..")) return null;
  for (const root of PUBLIC_ROOTS) {
    const fullPath = path.resolve(root, normalized);
    if (!fullPath.startsWith(root + path.sep)) continue;
    try {
      const bytes = await fs.readFile(fullPath);
      return { bytes, mime: mimeFromExt(fullPath) };
    } catch {
      // try next root
    }
  }
  return null;
}

export default async function GameOpenGraphImage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const store = await loadFullStore();
    const game = store.games.find((g) => g.slug === slug || g.id === slug);

    if (game?.coverImage) {
      if (game.coverImage.startsWith("/") && !game.coverImage.startsWith("//")) {
        const local = await readLocalPublicImage(game.coverImage);
        if (local) {
          return new Response(new Uint8Array(local.bytes), {
            status: 200,
            headers: {
              "Content-Type": local.mime,
              "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
              "X-Robots-Tag": "noindex"
            }
          });
        }
      } else if (/^https?:\/\//i.test(game.coverImage)) {
        return Response.redirect(game.coverImage, 302);
      }
    }

    const fallback =
      (await readLocalPublicImage("/brand-logo.png")) ||
      (await readLocalPublicImage("/games/tokyo-drift.jpg"));
    if (fallback) {
      return new Response(new Uint8Array(fallback.bytes), {
        status: 200,
        headers: {
          "Content-Type": fallback.mime,
          "Cache-Control": "public, max-age=86400, s-maxage=604800",
          "X-Robots-Tag": "noindex"
        }
      });
    }

    return new Response("Not Found", { status: 404 });
  } catch {
    const fallback = await readLocalPublicImage("/brand-logo.png");
    if (fallback) {
      return new Response(new Uint8Array(fallback.bytes), {
        status: 200,
        headers: {
          "Content-Type": fallback.mime,
          "Cache-Control": "public, max-age=3600",
          "X-Robots-Tag": "noindex"
        }
      });
    }
    return new Response("Image Unavailable", { status: 404 });
  }
}
