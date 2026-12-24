import { SITE_URL } from "@/content/profile";
import { projects } from "@/content/projects";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...projects.map(({ slug }) => ({ url: `${SITE_URL}/projects/${slug}` })),
  ];
}
