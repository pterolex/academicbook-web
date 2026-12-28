import { connection } from "next/server";

/**
 * Awaits an API request and returns `fallback` if it fails, without letting the
 * page built from that fallback into the cache.
 *
 * `connection()` stops a cached page from being regenerated, so Next.js keeps
 * serving the last good version and tries again on the next request. On pages
 * rendered per request (cart, checkout) it does nothing and they still render.
 */
export async function withUncachedFallback<T>(
  request: Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await request;
  } catch {
    await connection();
    return fallback;
  }
}
