import { cookies, headers } from "next/headers";
import { detectLocaleFromHeader, isValidLocale, type Locale } from "@synthplay/i18n";

export const LOCALE_COOKIE_NAME = "synthplay_locale";

export async function detectServerLocale(): Promise<Locale> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const savedLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  if (isValidLocale(savedLocale)) {
    return savedLocale;
  }
  return detectLocaleFromHeader(headerStore.get("accept-language"));
}
