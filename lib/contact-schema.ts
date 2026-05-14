import { z } from "zod";

/**
 * Explicit allow-list of slugs that may appear in the contact dropdown.
 * Excludes the two "comingSoon" teasers so a buyer cannot enquire about
 * an unnamed project. Update this list (and the contact dropdown will
 * follow) when a new project is named.
 */
export const contactProjectSlugs = [
  "evergreen-residency",
  "prayag-galaxy",
  "heritage-heights",
  "green-tower",
  "serene-villas",
  "grand-township",
  "skyline-one",
  "urban-nest",
  "the-springs-two",
  "varona-2",
  "eternia",
] as const;

const projectSlugEnum = contactProjectSlugs as unknown as [string, ...string[]];

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number starting 6–9"),
  email: z.string().trim().email("Enter a valid email"),
  projectSlug: z.enum(projectSlugEnum, {
    message: "Select a project",
  }),
  message: z.string().trim().min(10, "Message should be at least 10 characters"),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export const contactCtaSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export type ContactCtaPayload = z.infer<typeof contactCtaSchema>;
