import type { Book } from "@/lib/api";

const AUTHOR_SEPARATOR = /^\s*-\s+/;
const HARD_COVER = /^тв\.?$/i;
const SOFT_COVER = /^м\.?$/i;

// The catalogue stores titles as "Author - Title".
export function titleWithoutAuthor({ author, titleUa }: Book): string {
  if (!(author && titleUa.startsWith(author))) {
    return titleUa;
  }
  return titleUa.slice(author.length).replace(AUTHOR_SEPARATOR, "");
}

// Spells out the catalogue's short forms and leaves anything else as it is.
export function bindingName(binding: string): string {
  const text = binding.trim();
  if (HARD_COVER.test(text)) {
    return "тверда";
  }
  return SOFT_COVER.test(text) ? "м’яка" : text;
}
