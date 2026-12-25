import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { PROJECTS_DATA } from "@/lib/projects-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS_DATA.map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/hero-himalaya.jpg`,
        `${SITE_URL}/hero-ooty.jpg`,
        `${SITE_URL}/og-image.png`,
      ],
    },
    ...projectRoutes,
  ];
}
