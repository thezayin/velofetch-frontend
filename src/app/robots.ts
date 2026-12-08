import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/presentation/shared/seo/seo";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
