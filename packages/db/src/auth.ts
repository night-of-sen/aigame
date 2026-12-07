import crypto from "node:crypto";

export interface SessionPayload {
  sub: string; // userId or "admin-root"
  username: string;
  email: string;
  role: "player" | "creator" | "moderator" | "admin";
  countryCode: string;
  scope?: "user" | "admin";
  exp: number; // unix ms
}

export const USER_SESSION_COOKIE = "synthplay_session";
export const ADMIN_SESSION_COOKIE = "synthplay_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const DEV_FALLBACK_SECRET = "synthplay-dev-secret-change-in-production-env";
const MAX_PASSWORD_LEN = 128;

let runtimeFallbackSecret: string | null = null;
let warnedMissingSecret = false;

function getAuthSecret(): string {
  const configured = (process.env.AUTH_SECRET || "").trim();
  if (configured && configured !== DEV_FALLBACK_SECRET) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    if (!runtimeFallbackSecret) {
      const entropy = `${process.env.ADMIN_PASSWORD || ""}:${process.env.DATABASE_URL || ""}`;
      runtimeFallbackSecret =
        entropy.length > 2
          ? crypto.createHash("sha256").update(`synthplay-ephemeral:${entropy}`).digest("hex")
          : crypto.randomBytes(32).toString("hex");
      if (!warnedMissingSecret) {
        warnedMissingSecret = true;
        console.error(
          "[auth] SECURITY WARNING: AUTH_SECRET is unset or uses placeholder in production; derived isolated server secret."
        );
      }
    }
    return runtimeFallbackSecret;
  }
  return DEV_FALLBACK_SECRET;
}

export function hashPassword(password: string): string {
  const safePw = password.slice(0, MAX_PASSWORD_LEN);
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(safePw, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!password || password.length > MAX_PASSWORD_LEN) return false;
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const full: SessionPayload = {
    ...payload,
    exp: Date.now() + SESSION_TTL_MS
  };
  const body = Buffer.from(JSON.stringify(full), "utf-8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  expectedScope?: "user" | "admin"
): SessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto
    .createHmac("sha256", getAuthSecret())
    .update(body)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf-8")) as SessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    if (expectedScope === "admin" && parsed.scope !== "admin") return null;
    if (expectedScope === "user" && parsed.scope === "admin") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminConfig() {
  const email = (process.env.ADMIN_EMAIL || "admin@synthplay.games").trim().toLowerCase();
  const isDefaultPassword =
    !process.env.ADMIN_PASSWORD &&
    (!process.env.ADMIN_API_SECRET || process.env.ADMIN_API_SECRET === "change_me_admin_secret");
  const rawPassword = process.env.ADMIN_PASSWORD || process.env.ADMIN_API_SECRET || "";
  const password =
    process.env.NODE_ENV === "production" && isDefaultPassword
      ? ""
      : rawPassword || "synthplay-admin-2026";
  return { email, password, isDefaultPassword };
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const cfg = getAdminConfig();
  if (!cfg.password || !password || password.length > MAX_PASSWORD_LEN) return false;
  const emailMatch = email.trim().toLowerCase() === cfg.email;
  const a = Buffer.from(password);
  const b = Buffer.from(cfg.password);
  const passMatch = a.length === b.length && crypto.timingSafeEqual(a, b);
  return emailMatch && passMatch;
}
