import type { MetadataRoute } from "next";
import { content } from "@/config/content.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${content.project.name} — ${content.developer.name}`,
    short_name: content.project.shortName,
    description: content.hero.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ec",
    theme_color: content.colors.primaryDark,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
