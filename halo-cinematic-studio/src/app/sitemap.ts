import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/packages", "/photos", "/contact"];
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
  }));
}

