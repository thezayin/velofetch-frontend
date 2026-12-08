import type { MetadataRoute } from "next";
import { getSiteUrl, PLATFORM_SEO_CONFIGS } from "@/presentation/shared/seo/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = Object.values(PLATFORM_SEO_CONFIGS).map((cfg) => ({
    url: `${siteUrl}${cfg.path === "/" ? "" : cfg.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: cfg.path === "/" ? 1 : 0.85,
  }));

  return [
    ...routes,
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/dmca`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
