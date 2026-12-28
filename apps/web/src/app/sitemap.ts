import type { MetadataRoute } from "next";
import { ALL_COMPONENTS } from "@/models/design-system-data";
import { SYSTEM_TOPICS } from "@/models/design-topics";
import { PROJECTS } from "@/models/project-data";
import { SIDE_PROJECTS } from "@/models/side-project-data";
import { SITE_URL } from "@/models/site-meta";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/work",
    "/side-projects",
    "/design",
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    ...SIDE_PROJECTS.map((p) => `/side-projects/${p.slug}`),
    ...SYSTEM_TOPICS.map((t) => `/design/system/${t.slug}`),
    ...ALL_COMPONENTS.map((c) => `/design/${c.slug}`),
  ];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
