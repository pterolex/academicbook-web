// Tells the API that a request comes from this server, so that pages rendered for
// all visitors do not share one visitor's rate limit. The key has no NEXT_PUBLIC_
// prefix, so in the browser it is undefined and no header is sent.
export function internalHeaders(): Record<string, string> {
  const key = process.env.INTERNAL_API_KEY;
  return key ? { "X-Internal-Key": key } : {};
}
