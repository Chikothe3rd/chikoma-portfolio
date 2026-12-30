import type { MetadataRoute } from "next";
import { ME } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${ME.url}/sitemap.xml` };
}
