import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = (process.env.NEXT_PUBLIC_MAIN_DOMAIN || "https://synthplay.games").replace(/\/$/, "");
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-9713722525832645";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "SYNTHPLAY — Play & Publish Free HTML5 & Indie Web Games",
    template: "%s | SYNTHPLAY"
  },
  description:
    "Play free HTML5, WebGL & indie browser games instantly with zero downloads. Independent & AI creators publish single-file HTML5 or ZIP games 100% free on isolated sandboxes.",
  keywords: [
    "indie web games",
    "free browser games",
    "HTML5 games",
    "WebGL games",
    "AI games",
    "play games online free",
    "free HTML5 game hosting",
    "embed HTML5 games",
    "SYNTHPLAY"
  ],
  authors: [{ name: "SYNTHPLAY", url: BASE_URL }],
  creator: "SYNTHPLAY",
  publisher: "SYNTHPLAY",
  category: "gaming",
  alternates: {
    canonical: BASE_URL
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "SYNTHPLAY",
    locale: "en_US",
    alternateLocale: ["zh_CN", "ja_JP", "ko_KR", "es_ES", "pt_BR"],
    title: "SYNTHPLAY — Play & Publish Free HTML5 & Indie Web Games",
    description:
      "Instant free browser gaming platform for indie & AI-crafted HTML5/WebGL games. Zero downloads, global leaderboards, free embeds, and 100% free developer hosting."
  },
  twitter: {
    card: "summary_large_image",
    title: "SYNTHPLAY — Play & Publish Free HTML5 & Indie Web Games",
    description:
      "Play free indie & AI-crafted HTML5 & WebGL games in your browser with zero downloads, or publish your own game 100% free."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
        <link rel="alternate" type="text/plain" title="LLMs.txt — AI Crawler Index" href="/llms.txt" />
        <link rel="alternate" type="application/rss+xml" title="SYNTHPLAY RSS Feed" href="/rss.xml" />
        {ADSENSE_CLIENT.startsWith("ca-pub-") && (
          <>
            <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
              crossOrigin="anonymous"
            />
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
