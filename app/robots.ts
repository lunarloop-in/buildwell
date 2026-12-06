import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// The demo stays out of search engines until SITE_NOINDEX is set to "false".
export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.SITE_NOINDEX === "false";
  return {
    rules: indexable ? { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] } : { userAgent: "*", disallow: "/" },
    sitemap: indexable ? `${site.url}/sitemap.xml` : undefined,
  };
}
