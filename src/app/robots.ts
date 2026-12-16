import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://demiurge-opus-pranshu125.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/projects", "/profiles"],
        disallow: ["/api/github/refresh", "/api/concierge"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
