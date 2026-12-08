import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://velofetch.app"
  ).replace(/\/+$/, "");

  const lastModified = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/youtube", changeFrequency: "weekly", priority: 0.9 },
    { path: "/tiktok", changeFrequency: "weekly", priority: 0.9 },
    { path: "/instagram", changeFrequency: "weekly", priority: 0.9 },
    { path: "/facebook", changeFrequency: "weekly", priority: 0.85 },
    { path: "/twitter", changeFrequency: "weekly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
