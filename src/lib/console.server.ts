import { getRequest, getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";

/**
 * Console auth, captcha and throttling. Runtime agnostic: Web Crypto and the
 * request/response helpers work on both Node and Cloudflare Workers.
 */

const DEFAULT_USER = "rezaadmin";
const DEFAULT_PASSWORD = "RezaIraQ96//";
const COOKIE = "it_console";
const SESSION_HOURS = 8;
const CAPTCHA_MIN_MS = 1500;
const CAPTCHA_MAX_MS = 15 * 60 * 1000;

function env(name: string): string | undefined {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[name];
}

export const consoleUser = () => env("CONSOLE_USER") ?? DEFAULT_USER;
const consolePassword = () => env("CONSOLE_PASSWORD") ?? DEFAULT_PASSWORD;
const secret = () => env("CONSOLE_SECRET") ?? `iraq-talent::${consoleUser()}::${consolePassword()}`;

/* --------------------------------------------------------------- crypto --- */

const encoder = new TextEncoder();

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Constant time string comparison, so a wrong password leaks no timing. */
function safeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i += 1) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function cookieValue(name: string): string | null {
  const raw = getRequestHeader("cookie") ?? "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function writeCookie(value: string, maxAge: number) {
  const secure = getRequest().url.startsWith("https://");
  const attributes = [
    `${COOKIE}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
    secure ? "Secure" : "",
  ].filter(Boolean);
  setResponseHeader("Set-Cookie", attributes.join("; "));
}

/* -------------------------------------------------------------- session --- */

export async function createSession(user: string): Promise<void> {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = `${expires}.${user}`;
  writeCookie(`${payload}.${await hmac(payload)}`, SESSION_HOURS * 60 * 60);
}

export function destroySession(): void {
  writeCookie("", 0);
}

export async function readSession(): Promise<{ user: string } | null> {
  const raw = cookieValue(COOKIE);
  if (!raw) return null;

  const index = raw.lastIndexOf(".");
  if (index < 1) return null;

  const payload = raw.slice(0, index);
  const signature = raw.slice(index + 1);
  if (!safeEqual(signature, await hmac(payload))) return null;

  const [expiresRaw, user] = payload.split(".");
  const expires = Number(expiresRaw);
  if (!expires || Number.isNaN(expires) || Date.now() > expires) return null;
  if (!safeEqual(user ?? "", consoleUser())) return null;

  return { user };
}

export async function checkCredentials(user: string, password: string): Promise<boolean> {
  const [userOk, passwordOk] = await Promise.all([
    Promise.resolve(safeEqual(user.trim(), consoleUser())),
    Promise.resolve(safeEqual(password, consolePassword())),
  ]);
  return userOk && passwordOk;
}

/* --------------------------------------------------------------- limits --- */

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

/** Best effort, per isolate: a burst stop, not a substitute for a WAF. */
export function tooManyAttempts(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}

export function clientKey(scope: string): string {
  const ip =
    getRequestHeader("cf-connecting-ip") ??
    getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ??
    getRequestHeader("x-real-ip") ??
    "unknown";
  return `${scope}:${ip}`;
}

export function sameOrigin(): boolean {
  const host = getRequestHeader("host");
  const origin = getRequestHeader("origin") ?? getRequestHeader("referer");
  if (!host || !origin) return true; // direct server call, no browser context
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------- captcha --- */

export type Captcha = { a: number; b: number; token: string };

export async function issueCaptcha(): Promise<Captcha> {
  const a = 2 + Math.floor(Math.random() * 8);
  const b = 1 + Math.floor(Math.random() * 8);
  const issued = Date.now();
  const nonce = Math.random().toString(36).slice(2, 10);
  const payload = `${a + b}.${issued}.${nonce}`;
  return { a, b, token: `${payload}.${await hmac(`captcha:${payload}`)}` };
}

export async function checkCaptcha(token: string, answer: string): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 4) return false;

  const [expected, issuedRaw, nonce, signature] = parts;
  const payload = `${expected}.${issuedRaw}.${nonce}`;
  if (!safeEqual(signature, await hmac(`captcha:${payload}`))) return false;

  const issued = Number(issuedRaw);
  const age = Date.now() - issued;
  if (!issued || Number.isNaN(issued) || age < CAPTCHA_MIN_MS || age > CAPTCHA_MAX_MS) return false;

  return safeEqual(answer.trim(), expected);
}

/* ------------------------------------------------------------ sanitising --- */

/**
 * Contact input is never trusted. This strips control characters, bidi
 * overrides (which can visually reorder text in the console), angle brackets,
 * collapses runs of whitespace and enforces a hard length cap. React escapes
 * output, so the goal here is clean data and no log or UI tricks, not escaping.
 */
export function cleanText(value: string, max = 4000): string {
  return value
    .normalize("NFC")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

export function cleanEmail(value: string): string {
  return cleanText(value, 200).toLowerCase().replace(/\s+/g, "");
}
