import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";

const SITE_URL =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
  process.env.NEXT_PUBLIC_SITE_URL.trim().length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.trim()
    : "https://www.akshdeepbuilders.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = ["", "/about", "/projects", "/contact", "/privacy", "/terms"].map(
    (path) => ({
      changeFrequency: path === "" ? "weekly" : "monthly",
      lastModified: new Date(),
      priority: path === "" ? 1 : 0.7,
      url: `${SITE_URL}${path}`,
    }),
  );

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    changeFrequency: "monthly" as const,
    lastModified: new Date(),
    priority: 0.65,
    url: `${SITE_URL}/projects/${project.slug}`,
  }));

  return [...staticRoutes, ...projectRoutes];
}
