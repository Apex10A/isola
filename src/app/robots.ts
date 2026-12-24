import type { MetadataRoute } from "next";

// Private concept preview: block all crawlers. No sitemap on purpose.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
