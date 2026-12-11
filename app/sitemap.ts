import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { EXPERTISE_LIST } from "@/data/expertise";
import { PROJECTS } from "@/data/projects";

const BASE_URL = "https://monolith-atelier.example";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/studio`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/expertise`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/process`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/materials`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];

  const expertiseRoutes: MetadataRoute.Sitemap = EXPERTISE_LIST.map((item) => ({
    url: `${BASE_URL}/expertise/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...expertiseRoutes, ...projectRoutes];
}
