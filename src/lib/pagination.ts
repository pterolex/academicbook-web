const PAGE_NUMBER = /^[1-9]\d{0,5}$/;

// Up to this many pages are all listed.
const MAX_LISTED = 9;

// Null for a page parameter that is not a valid number.
export function parsePage(page: string | undefined): number | null {
  if (page === undefined) {
    return 1;
  }
  return PAGE_NUMBER.test(page) ? Number(page) : null;
}

// Page 1 is always the bare URL, so it has a single address.
export function pageUrl(
  path: string,
  page: number,
  params: Record<string, string | undefined> = {}
): string {
  const qs = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    if (value) {
      qs.set(name, value);
    }
  }
  if (page > 1) {
    qs.set("page", String(page));
  }
  const query = qs.toString();
  return query ? `${path}?${query}` : path;
}

// Pages to link to, in order: the first, the last and those around the current
// one. A long list has gaps between them.
export function listedPages(current: number, pages: number): number[] {
  const all = Array.from({ length: pages }, (_, i) => i + 1);
  if (pages <= MAX_LISTED) {
    return all;
  }
  return all.filter(
    (p) => p === 1 || p === pages || Math.abs(p - current) <= 1
  );
}
