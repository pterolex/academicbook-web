import { ApiError } from "./api-error";
import { API_URL_SERVER } from "./env";
import { internalHeaders } from "./internal-headers";
import { withUncachedFallback } from "./uncached-fallback";

export interface Category {
  _count?: { books: number };
  id: string;
  nameRu: string | null;
  nameUa: string;
  slug: string;
}

export interface Book {
  author: string | null;
  binding: string | null;
  category?: Category;
  city: string | null;
  code: string;
  coverUrl: string | null;
  id: string;
  notes: string | null;
  pages: number | null;
  price: string;
  publisher: string | null;
  stock: number;
  titleRu: string;
  titleUa: string;
  year: number | null;
}

export interface BookList {
  items: Book[];
  page: number;
  pageSize: number;
  pages: number;
  total: number;
}

// Runs on the server only. The tags name the cached answers.
async function apiFetch<T>(path: string, tags: string[]): Promise<T> {
  const res = await fetch(`${API_URL_SERVER}${path}`, {
    headers: internalHeaders(),
    next: { tags },
  });
  if (!res.ok) {
    throw await ApiError.from(res);
  }
  return (await res.json()) as T;
}

export const api = {
  categories: () => apiFetch<Category[]>("/categories", ["categories"]),
  books: (params: Record<string, string | undefined>) => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v) {
        qs.set(k, v);
      }
    }
    return apiFetch<BookList>(`/books?${qs.toString()}`, ["books"]);
  },
  bookByCode: (code: string) =>
    apiFetch<Book>(`/books/${encodeURIComponent(code)}`, [`book:${code}`]),
  // The book an address from the old site led to, or a null code.
  resolveLegacyBook: (slug: string) =>
    apiFetch<{ code: string | null }>(
      `/books/resolve-legacy?slug=${encodeURIComponent(slug)}`,
      ["books"]
    ),
  bookSitemap: () =>
    apiFetch<Array<{ code: string; updatedAt: string }>>("/books/sitemap", [
      "books",
    ]),
};

// Resolve a category slug by matching its Ukrainian name. Used by the themed
// landing pages (physics-math, history-religion) so the lookup lives once.
export async function categorySlugMatching(
  test: (nameUa: string) => boolean
): Promise<string | undefined> {
  const cats = await withUncachedFallback(api.categories(), []);
  return cats.find((c) => test(c.nameUa))?.slug;
}
