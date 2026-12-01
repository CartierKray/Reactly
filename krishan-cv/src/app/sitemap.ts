import type { MetadataRoute } from "next";

import { pdfOptions } from "@/data/cv";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}${pdfOptions.publicPath}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
