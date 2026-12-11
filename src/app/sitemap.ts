import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://ramil-bonifacio.vercel.app", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://ramil-bonifacio.vercel.app/projects/jeep-ps-tracker", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
