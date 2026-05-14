import type { MetadataRoute } from "next";

const SITE_URL =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
  process.env.NEXT_PUBLIC_SITE_URL.trim().length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.trim()
    : "https://www.akshdeepbuilders.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/privacy", "/terms"] as const;

  return paths.map((path) => ({
    changeFrequency: path === "" ? "weekly" : "monthly",
    lastModified: new Date(),
    priority: path === "" ? 1 : 0.7,
    url: `${SITE_URL}${path}`,
  }));
}
