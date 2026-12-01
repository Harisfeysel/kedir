import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { contactSchema } from "@/lib/schemas";

const submissionSchema = contactSchema.extend({
  // Honeypot: a field real visitors never see or fill in.
  company_website: z.string().max(200).optional(),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { company_website: honeypot, ...inquiry } = data;
    if (honeypot && honeypot.trim() !== "") return { ok: true } as const;

    // Visitors hold no read or write access to this table, so only server code can file an inquiry.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert(inquiry);
    if (error) {
      console.error("contact submission rejected", error.message);
      return { ok: false } as const;
    }
    return { ok: true } as const;
  });
