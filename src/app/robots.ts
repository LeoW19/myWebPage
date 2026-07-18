import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Required for `output: "export"` — metadata route handlers must be forced static.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
