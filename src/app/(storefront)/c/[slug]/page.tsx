import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookGrid } from "@/components/BookGrid";
import { BreadcrumbTrail } from "@/components/BreadcrumbTrail";
import { Pager } from "@/components/Pager";
import { SortSelect } from "@/components/SortSelect";
import { api, type Category } from "@/lib/api";
import { categoryName } from "@/lib/category";
import { pageUrl, parsePage } from "@/lib/pagination";
import { noindexMetadata, publicPageMetadata } from "@/lib/seo";
import { parseSort } from "@/lib/sort";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; sort?: string; q?: string }>;
}

// Throws if the API is down, so an outage never turns a real category into a 404.
async function findCategory(slug: string): Promise<Category | undefined> {
  const cats = await api.categories();
  return cats.find((c) => c.slug === slug);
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

  const name = categoryName(category);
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
    path: pageUrl(`/c/${slug}`, page),
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = parsePage(sp.page);
  const sort = parseSort(sp.sort);
  if (page === null) {
    notFound();
  }

  const [data, category] = await Promise.all([
    api.books({
      category: slug,
      page: String(page),
      sort,
      q: sp.q,
    }),
    findCategory(slug),
  ]);
  if (!category || page > data.pages) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <BreadcrumbTrail crumbs={[{ label: categoryName(category) }]} />
      <h1 className="text-xl">{categoryName(category)}</h1>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[color:var(--ab-muted)] text-sm">
          Книг: {data.total}
        </p>
        <SortSelect />
      </div>

      <BookGrid books={data.items} />

      <Pager
        hrefFor={(p) => pageUrl(`/c/${slug}`, p, { sort, q: sp.q })}
        page={data.page}
        pages={data.pages}
      />
    </div>
  );
}
