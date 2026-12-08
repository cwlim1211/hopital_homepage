import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { CONDITIONS } from "@/lib/conditions-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: siteConfig.siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/conditions`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...CONDITIONS.map((condition) => ({
      url: `${siteConfig.siteUrl}/conditions/${condition.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
