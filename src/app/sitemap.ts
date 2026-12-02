import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/about", "/bulk-orders", "/contact"].map((path) => ({
    url: `https://rooztextile.co.in${path}`,
  }));
}
