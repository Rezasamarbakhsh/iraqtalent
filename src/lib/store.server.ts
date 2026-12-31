import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { copy } from "../content/site";
import type { Enquiry, SiteSettings, SiteSettingsPatch, StoredEnquiry } from "./store-types";

/**
 * Node storage: enquiries append to a JSON Lines file, settings live in a small
 * JSON file next to it. Both sit in $DATA_DIR (default ./data), which the host
 * should treat as the only writable, backup-worthy directory.
 */

const dir = () => process.env.DATA_DIR ?? process.env.ENQUIRY_DIR ?? join(process.cwd(), "data");
const enquiriesFile = () => join(dir(), "enquiries.jsonl");
const settingsFile = () => join(dir(), "settings.json");

const defaultSettings = (): SiteSettings => ({
  phone: copy.en.brand.phone,
  email: copy.en.brand.email,
  address: copy.en.brand.city,
  addressAr: copy.ar.brand.city,
  updatedAt: null,
});

async function ensureDir(): Promise<void> {
  await mkdir(dir(), { recursive: true });
}

export async function saveEnquiry(row: Enquiry): Promise<string> {
  const createdAt = new Date().toISOString();
  await ensureDir();
  await appendFile(
    enquiriesFile(),
    `${JSON.stringify({ ...row, id: crypto.randomUUID(), createdAt })}\n`,
    "utf8",
  );
  return createdAt;
}

export async function listEnquiries(limit = 200): Promise<StoredEnquiry[]> {
  try {
    const raw = await readFile(enquiriesFile(), "utf8");
    const rows = raw
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line) => {
        try {
          return JSON.parse(line) as StoredEnquiry;
        } catch {
          return null;
        }
      })
      .filter((row): row is StoredEnquiry => row !== null)
      .reverse();
    return rows.slice(0, limit);
  } catch {
    return [];
  }
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    const raw = await readFile(settingsFile(), "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return { ...defaultSettings(), ...parsed };
  } catch {
    return defaultSettings();
  }
}

export async function updateSettings(patch: SiteSettingsPatch): Promise<SiteSettings> {
  const current = await getSettings();
  const next: SiteSettings = {
    phone: patch.phone?.trim() || current.phone,
    email: patch.email?.trim() || current.email,
    address: patch.address?.trim() || current.address,
    addressAr: patch.addressAr?.trim() || current.addressAr,
    updatedAt: new Date().toISOString(),
  };
  await ensureDir();
  await writeFile(settingsFile(), `${JSON.stringify(next, null, 2)}\n`, "utf8");
  return next;
}
