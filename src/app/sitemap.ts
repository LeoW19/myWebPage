import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Individual /hobbies/[slug] posts are intentionally left out: the hobbies index
// currently shows an "under construction" placeholder and the posts themselves are
// sample content, not real ones. Add them back (e.g. via getAllHobbyPosts()) once
// real posts are published.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/cv",
    "/hobbies",
    "/contact",
    "/imprint",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
