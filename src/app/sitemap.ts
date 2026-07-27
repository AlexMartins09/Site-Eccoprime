import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { TEACHING_LEVELS } from "@/lib/content";
import { getAllPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/sobre",
    "/metodologia",
    "/diferenciais",
    "/ensino",
    "/galeria",
    "/blog",
    "/contato",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const level of TEACHING_LEVELS) {
    entries.push({
      url: `${SITE.url}/ensino/${level.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const post of getAllPosts()) {
    entries.push({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly",
      priority: 0.6,
    });
  }

  return entries;
}
