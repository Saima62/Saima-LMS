import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/siteConfig";

// Skip this file if your project already has app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const paths = ["", siteConfig.routes.courses, siteConfig.routes.about, siteConfig.routes.freeQuiz];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
