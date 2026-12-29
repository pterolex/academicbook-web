import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";

// Bots that find and open pages for AI chatbot answers. They follow only their
// own rule, so a block added to "*" later does not hide the shop from chatbots.
const AI_SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // Private pages are noindex. Blocking them here would hide that from Google.
        allow: "/",
      },
      { userAgent: AI_SEARCH_BOTS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
