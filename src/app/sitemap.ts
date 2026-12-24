import { getProjects } from "@/sanity/lib/queries";
import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: SITE_URL },
    ...projects.map(({ slug }) => ({ url: `${SITE_URL}/projects/${slug}` })),
  ];
}
