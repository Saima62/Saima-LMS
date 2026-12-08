import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/siteConfig";

// Skip this file if your project already has app/robots.ts
export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/dashboard", "/api"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
