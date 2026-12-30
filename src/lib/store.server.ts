import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  interest: string;
  message: string;
};

/**
 * Every enquiry is appended to a JSON Lines file, one object per line. Nothing
 * is sent anywhere else, and the file can be read, copied or imported into a
 * database whenever that becomes worth doing.
 */
export async function saveEnquiry(row: Enquiry): Promise<string> {
  const createdAt = new Date().toISOString();
  const dir = process.env.ENQUIRY_DIR ?? join(process.cwd(), "data");

  await mkdir(dir, { recursive: true });
  await appendFile(join(dir, "enquiries.jsonl"), `${JSON.stringify({ ...row, createdAt })}\n`, "utf8");

  return createdAt;
}
