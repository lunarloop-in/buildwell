import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/projects", "/process-quality", "/estimator", "/book-a-visit", "/contact", "/vendors", "/brochure", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...sectors.map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
