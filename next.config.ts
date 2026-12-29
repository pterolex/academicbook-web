import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      // Legacy Drupal auth paths.
      { source: "/user/login", destination: "/login", permanent: true },
      { source: "/user/register", destination: "/register", permanent: true },
      { source: "/user", destination: "/account", permanent: true },
      // Legacy Drupal info pages.
      { source: "/node/317", destination: "/contacts", permanent: true },
      { source: "/node/318", destination: "/physics-math", permanent: true },
      {
        source: "/node/319",
        destination: "/history-religion",
        permanent: true,
      },
      { source: "/node/320", destination: "/", permanent: true },
      // Old order and question form, dropped on the new site.
      { source: "/node/10765", destination: "/contacts", permanent: true },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  // Source map upload runs only when these are set (e.g. in CI/Railway build).
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  // Suppress SDK build logs unless debugging.
  silent: !process.env.CI,
  // Route Sentry requests through Next.js to dodge ad-blockers.
  tunnelRoute: "/monitoring",
  disableLogger: true,
});
