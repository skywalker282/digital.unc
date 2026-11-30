import type { MetadataRoute } from "next";
import { news } from "@/data/news";
import { publicRoutes, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const newsRoutes = news.map(({ id }) => ({
    path: `/fr/actualites/article-${id}`,
    priority: 0.6,
  }));

  return [...publicRoutes, ...newsRoutes].map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
