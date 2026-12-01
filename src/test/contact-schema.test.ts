import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/schemas";

const valid = {
  name: "Alem Tesfaye",
  email: "hiring@studio.example",
  type: "Job opportunity",
  message: "We are looking for a junior designer to join our housing team from March.",
};

describe("Contact inquiry validation", () => {
  it("accepts a complete inquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi there" }).success).toBe(false);
  });

  it("rejects a missing email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "" }).success).toBe(false);
  });

  it("rejects a name that is only whitespace", () => {
    expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
  });

  it("rejects an inquiry with no type chosen", () => {
    expect(contactSchema.safeParse({ ...valid, type: "" }).success).toBe(false);
  });
});
