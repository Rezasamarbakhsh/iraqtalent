import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { checkCaptcha, clientKey, issueCaptcha, sameOrigin, tooManyAttempts } from "../console.server";
import { saveEnquiry } from "../store.server";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional(),
  email: z.string().trim().email().max(200),
  interest: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(4000),
  answer: z.string().trim().max(6),
  token: z.string().trim().max(300),
  /** honeypot: a real person never fills this, bots usually do */
  trap: z.string().max(200).optional(),
});

export const getEnquiryCaptcha = createServerFn({ method: "POST" }).handler(async () => issueCaptcha());

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator(schema)
  .handler(async ({ data }) => {
    try {
      if (!sameOrigin()) return { ok: false as const, code: "rejected" as const };

      // Silently accept and drop anything that fills the honeypot.
      if (data.trap && data.trap.trim().length > 0) return { ok: true as const };

      if (tooManyAttempts(clientKey("enquiry"), 6, 10 * 60 * 1000)) {
        return { ok: false as const, code: "rate" as const };
      }

      if (!(await checkCaptcha(data.token, data.answer))) {
        return { ok: false as const, code: "captcha" as const };
      }

      await saveEnquiry({
        name: data.name,
        company: data.company ?? "",
        email: data.email,
        interest: data.interest,
        message: data.message,
      });

      return { ok: true as const };
    } catch (error) {
      console.error("[iraqtalent] enquiry not stored", error);
      return { ok: false as const, code: "failed" as const };
    }
  });
