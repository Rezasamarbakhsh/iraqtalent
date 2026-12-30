import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { saveEnquiry } from "../store.server";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional(),
  email: z.string().trim().email().max(200),
  interest: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(4000),
});

export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator(schema)
  .handler(async ({ data }) => {
    try {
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
      return { ok: false as const, error: "That did not send. Email us directly and we will pick it up." };
    }
  });
