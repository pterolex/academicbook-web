import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookGrid } from "@/components/BookGrid";
import { api, type Category } from "@/lib/api";
import { noindexMetadata, publicPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; sort?: string; q?: string }>;
}

const PAGE_NUMBER = /^[1-9]\d{0,5}$/;

// Throws if the API is down, so an outage never turns a real category into a 404.
async function findCategory(slug: string): Promise<Category | undefined> {
  const cats = await api.categories();
  return cats.find((c) => c.slug === slug);
}

function parsePage(page: string | undefined): number | null {
  if (page === undefined) {
    return 1;
  }
  return PAGE_NUMBER.test(page) ? Number(page) : null;
}

// Page 1 is always the bare URL, so it has a single address.
function pagePath(slug: string, page: number, sort?: string): string {
  const qs = new URLSearchParams();
  if (page > 1) {
    qs.set("page", String(page));
  }
  if (sort) {
    qs.set("sort", sort);
  }
  const query = qs.toString();
  return `/c/${slug}${query ? `?${query}` : ""}`;
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const category = await findCategory(slug);
  const page = parsePage(sp.page);
  if (!category || page === null) {
    return { title: "Сторінку не знайдено" };
  }

  const name = category.nameUa;
  const title =
    page > 1 ? `${name} — книги, сторінка ${page}` : `${name} — книги`;
  // Sorted and filtered lists repeat the books of the plain ones.
  if (sp.sort || sp.q) {
    return noindexMetadata(title);
  }

  return publicPageMetadata({
    title,
    description: `${name} — каталог видань у магазині «Академкнига», Київ.`,
    // Each page is its own canonical: books on page 2+ are listed nowhere else.
    path: pagePath(slug, page),
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = parsePage(sp.page);
  if (page === null) {
    notFound();
  }

  const [data, category] = await Promise.all([
    api.books({
      category: slug,
      page: String(page),
      sort: sp.sort,
      q: sp.q,
    }),
    findCategory(slug),
  ]);
  if (!category || page > data.pages) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl">{category.nameUa}</h1>
      <p className="text-[color:var(--ab-muted)] text-sm">
        Знайдено {data.total} книг
      </p>

      <BookGrid books={data.items} />

      {data.pages > 1 && (
        <nav className="mt-4 flex gap-2 text-sm">
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
            <Link
              className={
                p === data.page
                  ? "border px-2 py-1 font-bold"
                  : "border px-2 py-1"
              }
              href={pagePath(slug, p, sp.sort)}
              key={p}
              style={{ borderColor: "var(--ab-border)" }}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
