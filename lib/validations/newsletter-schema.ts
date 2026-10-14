import { z } from "zod";

export const newsletterSchema = z.object({
  first_name: z.string().trim().max(120).optional(),
  email: z.string().trim().email("Invalid email address").max(254),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;
