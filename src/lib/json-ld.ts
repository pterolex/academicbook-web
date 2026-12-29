const LESS_THAN = /</g;

// Escapes "<" so that a value containing "</script>" cannot end the script tag.
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(LESS_THAN, "\\u003c");
}
