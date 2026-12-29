export const SORTS = [
  // Titles in the catalogue start with the author.
  { value: "title", label: "За автором" },
  { value: "newest", label: "Спочатку нові" },
  { value: "priceAsc", label: "Спочатку дешевші" },
  { value: "priceDesc", label: "Спочатку дорожчі" },
] as const;

export type Sort = (typeof SORTS)[number]["value"];

export const DEFAULT_SORT: Sort = "title";

// Undefined for the default order, whose URL has no sort parameter.
export function parseSort(sort: string | undefined): Sort | undefined {
  return SORTS.find(({ value }) => value === sort && value !== DEFAULT_SORT)
    ?.value;
}
