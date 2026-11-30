"use client";

import { isValidLocale, type Locale } from "@synthplay/i18n";

export const LOCALE_COOKIE_NAME = "synthplay_locale";

export function readClientLocaleCookie(): Locale | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)synthplay_locale=([^;]+)/);
  if (!match) return null;
  const val = decodeURIComponent(match[1]);
  return isValidLocale(val) ? val : null;
}

export function persistClientLocale(next: Locale): void {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${encodeURIComponent(next)}; path=/; max-age=31536000; samesite=lax`;
}
