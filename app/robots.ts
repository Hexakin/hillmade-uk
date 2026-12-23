import type { MetadataRoute } from "next";
import { localPreview } from "@/lib/preview";
import { shopifyUrl } from "@/lib/shopify-data";

const DISALLOWED_PATHS = [
  "/api/",
  "/novel",
  "/chapters",
  "/archive",
  "/start",
  "/hub",
  "/no-live",
  "/aether",
  "/wandwork",
];

const AI_CRAWLERS = [
  "*",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  if (localPreview()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      sitemap: shopifyUrl("/sitemap.xml"),
    };
  }

  return {
    rules: AI_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: DISALLOWED_PATHS,
    })),
    sitemap: shopifyUrl("/sitemap.xml"),
    host: "hillmade.uk",
  };
}
