import type { MetadataRoute } from "next";
import { SHOPIFY_ROUTES, shopifyUrl } from "@/lib/shopify-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return SHOPIFY_ROUTES.map((route) => ({
    url: shopifyUrl(route.path),
    priority: route.priority,
    changeFrequency: route.changeFrequency,
  }));
}
