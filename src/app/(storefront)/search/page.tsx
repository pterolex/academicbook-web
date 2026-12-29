import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookGrid } from "@/components/BookGrid";
import { Pager } from "@/components/Pager";
import { SortSelect } from "@/components/SortSelect";
import { api } from "@/lib/api";
import { pageUrl, parsePage } from "@/lib/pagination";
import { noindexMetadata } from "@/lib/seo";
import { parseSort } from "@/lib/sort";

interface Props {
  searchParams: Promise<{ q?: string; page?: string; sort?: string }>;
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { q } = await searchParams;
  return noindexMetadata(q?.trim() ? "Пошук книг" : "Усі книги");
}

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const page = parsePage(sp.page);
  const sort = parseSort(sp.sort);
  if (page === null) {
    notFound();
  }

  const data = await api.books({ q, sort, page: String(page) });
  if (page > data.pages) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl">{q ? `Пошук: «${q}»` : "Усі книги"}</h1>
      {data.total > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[color:var(--ab-muted)] text-sm">
            Знайдено книг: {data.total}
          </p>
          <SortSelect />
        </div>
      ) : (
        <p>
          Нічого не знайдено. Спробуйте менше слів або лише прізвище автора чи
          перегляньте <Link href="/search">усі книги</Link>.
        </p>
      )}
      <BookGrid books={data.items} />
      <Pager
        hrefFor={(p) => pageUrl("/search", p, { q, sort })}
        page={data.page}
        pages={data.pages}
      />
    </div>
  );
}
