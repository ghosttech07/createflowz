import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

// Everyone, including the AI crawlers, may read every page. Only the form endpoint is off limits.
const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: aiCrawlers, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
