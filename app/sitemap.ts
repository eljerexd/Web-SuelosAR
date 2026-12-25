import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Significant content/link changes verified in Git, not production deployment dates.
  // Keep dates explicit; omit lastModified for routes without a verified date.
  const lastModifiedByRoute: Partial<Record<string, string>> = {
    "": "2026-12-25", // San Luis coverage and links to every provincial page.
    "/mapa-suelos-buenos-aires": "2026-12-25", // Patagones and Villarino series sheets.
    "/mapa-suelos-santa-fe": "2026-12-25", // Title and coverage copy.
    "/mapa-suelos-cordoba": "2026-12-25", // Page created.
    "/mapa-suelos-san-luis": "2026-12-25", // Page created.
    "/mapas-de-suelos": "2026-12-25", // Four provinces and explanatory text.
    "/privacy": "2026-11-05", // 27bdb02: substantial privacy policy rewrite.
    "/terms": "2026-07-15", // 552ee17: current terms content.
    "/data-sources": "2026-12-25", // Córdoba and San Luis provenance.
    "/disclaimer": "2026-07-15", // 552ee17: current disclaimer content.
  };
  const routes = ["", "/mapa-suelos-buenos-aires", "/mapa-suelos-santa-fe", "/mapa-suelos-cordoba", "/mapa-suelos-san-luis", "/mapas-de-suelos", "/privacy", "/terms", "/data-sources", "/disclaimer"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    ...(lastModifiedByRoute[route] ? { lastModified: lastModifiedByRoute[route] } : {}),
    changeFrequency: route === "" || route.startsWith("/mapa-suelos") || route === "/mapas-de-suelos" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route.startsWith("/mapa-suelos") || route === "/mapas-de-suelos" ? 0.8 : 0.5,
  }));
}
