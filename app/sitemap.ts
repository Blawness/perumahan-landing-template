import type { MetadataRoute } from "next";
import { content } from "@/config/content.config";
import { env } from "@/lib/env";
import { unitSlug } from "@/lib/slug";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.NEXT_PUBLIC_SITE_URL ?? "https://anara.example.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/tipe",
    "/kpr",
    "/galeri",
    "/tentang",
    "/kontak",
  ].map((route, i) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: i === 0 ? 1 : 0.8,
  }));

  const unitRoutes = content.units.items.map((u) => ({
    url: `${base}/tipe/${unitSlug(u.name)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...unitRoutes];
}
