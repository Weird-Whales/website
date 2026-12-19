import type { MetadataRoute } from "next";

const base = "https://weirdwhales.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: `${base}/about`, lastModified: "2026-12-19", priority: 0.9 },
    { url: `${base}/story`, priority: 0.8 },
    { url: `${base}/explore`, priority: 0.6 },
    { url: `${base}/stats`, priority: 0.6 },
    { url: `${base}/provenance`, priority: 0.5 },
  ];
}
