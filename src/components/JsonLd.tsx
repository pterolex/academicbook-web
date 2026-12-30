import { toJsonLd } from "@/lib/json-ld";

// Structured data for search engines.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by toJsonLd
      dangerouslySetInnerHTML={{ __html: toJsonLd(data) }}
      type="application/ld+json"
    />
  );
}
