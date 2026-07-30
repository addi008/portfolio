import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
  // Honeypot: real users never see or fill this field. Any non-empty value
  // means a bot filled the form and we silently drop the submission.
  company: z.string().max(0, "").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
