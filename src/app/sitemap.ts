import type { MetadataRoute } from "next";
import { site, services, cases, posts } from "@/lib/content";

// Every page, including the service, case-study and blog routes, generated from content.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified = site.updated) => ({ url: `${site.url}${path}`, lastModified });
  return [
    page("/"),
    page("/services"),
    ...services.map((s) => page(`/services/${s.slug}`)),
    page("/process"),
    page("/work"),
    ...cases.map((c) => page(`/work/${c.slug}`)),
    page("/about"),
    page("/careers"),
    page("/contact"),
    page("/blog", posts[0]?.updated),
    ...posts.map((p) => page(`/blog/${p.slug}`, p.updated)),
    page("/privacy"),
    page("/terms"),
  ];
}
