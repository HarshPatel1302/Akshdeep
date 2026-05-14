import { z } from "zod";

import { projects } from "@/data/projects";

const projectSlugs = projects.map((project) => project.slug) as [string, ...string[]];

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number starting 6–9"),
  email: z.string().trim().email("Enter a valid email"),
  projectSlug: z.enum(projectSlugs, {
    message: "Select a project",
  }),
  message: z.string().trim().min(10, "Message should be at least 10 characters"),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export const contactCtaSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export type ContactCtaPayload = z.infer<typeof contactCtaSchema>;
