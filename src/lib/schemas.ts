import { z } from "zod";

export const CONTACT_TYPES = [
  "Job opportunity",
  "Internship",
  "Residential commission",
  "Collaboration",
  "Competition",
  "Other",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  type: z.string().min(1, "Choose what this is about").max(60),
  message: z.string().trim().min(10, "Tell me a little more (10+ characters)").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
