import type { MetadataRoute } from "next";
import { ME, PAGES } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({ url: `${ME.url}${page.href === "/" ? "" : page.href}` }));
}
