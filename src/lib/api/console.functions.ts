import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  checkCaptcha,
  checkCredentials,
  cleanText,
  clientKey,
  createSession,
  destroySession,
  issueCaptcha,
  readSession,
  sameOrigin,
  tooManyAttempts,
} from "../console.server";
import { getSettings, listEnquiries, updateSettings } from "../store.server";
import { copy } from "../../content/site";
import type { SiteSettings, StoredEnquiry } from "../store-types";

export type PublicContact = { phone: string; email: string; address: string; addressAr: string };

/* ------------------------------------------------------------ public bit --- */

let cache: { value: PublicContact; at: number } | null = null;

export const getPublicContact = createServerFn({ method: "GET" }).handler(async () => {
  if (cache && Date.now() - cache.at < 30_000) return cache.value;

  let value: PublicContact = {
    phone: copy.en.brand.phone,
    email: copy.en.brand.email,
    address: copy.en.brand.city,
    addressAr: copy.ar.brand.city,
  };

  try {
    const settings = await getSettings();
    value = {
      phone: settings.phone,
      email: settings.email,
      address: settings.address,
      addressAr: settings.addressAr,
    };
  } catch (error) {
    // never let a storage problem take the whole site down
    console.error("[iraqtalent] contact details unavailable, using defaults", error);
  }

  cache = { value, at: Date.now() };
  return value;
});

/* ----------------------------------------------------------------- auth --- */

export const consoleCaptcha = createServerFn({ method: "POST" }).handler(async () => issueCaptcha());

export const consoleLogin = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      user: z.string().max(120),
      password: z.string().max(200),
      answer: z.string().max(6),
      token: z.string().max(300),
    }),
  )
  .handler(async ({ data }) => {
    if (!sameOrigin()) return { ok: false as const, code: "rejected" as const };

    if (tooManyAttempts(clientKey("console-login"), 6, 15 * 60 * 1000)) {
      return { ok: false as const, code: "rate" as const };
    }

    if (!(await checkCaptcha(data.token, data.answer))) {
      return { ok: false as const, code: "captcha" as const };
    }

    if (!(await checkCredentials(data.user, data.password))) {
      return { ok: false as const, code: "credentials" as const };
    }

    await createSession(data.user.trim());
    return { ok: true as const };
  });

export const consoleLogout = createServerFn({ method: "POST" }).handler(async () => {
  destroySession();
  return { ok: true as const };
});

export const consoleSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = await readSession();
  return session ? { authed: true as const, user: session.user } : { authed: false as const };
});

/* ------------------------------------------------------------- console --- */

export const consoleInbox = createServerFn({ method: "POST" }).handler(async () => {
  const session = await readSession();
  if (!session) return { ok: false as const, code: "unauthorised" as const };

  const [items, settings] = await Promise.all([listEnquiries(200), getSettings()]);
  return {
    ok: true as const,
    items: items as StoredEnquiry[],
    settings: settings as SiteSettings,
  };
});

export const consoleSaveSettings = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      phone: z.string().trim().min(6).max(32),
      email: z.string().trim().email().max(200),
      address: z.string().trim().min(3).max(160),
      addressAr: z.string().trim().min(3).max(160),
    }),
  )
  .handler(async ({ data }) => {
    const session = await readSession();
    if (!session) return { ok: false as const, code: "unauthorised" as const };
    if (!sameOrigin()) return { ok: false as const, code: "rejected" as const };

    const settings = await updateSettings({
      phone: cleanText(data.phone, 32),
      email: cleanText(data.email, 200).toLowerCase(),
      address: cleanText(data.address, 160),
      addressAr: cleanText(data.addressAr, 160),
    });

    cache = null;
    return { ok: true as const, settings };
  });
