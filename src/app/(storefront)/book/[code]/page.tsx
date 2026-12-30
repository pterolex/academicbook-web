import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BookDetails } from "@/components/BookDetails";
import { BreadcrumbTrail } from "@/components/BreadcrumbTrail";
import { JsonLd } from "@/components/JsonLd";
import { api, type Book } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import {
  bookJsonLd,
  bookPath,
  bookSummary,
  buyingSummary,
  titleWithoutAuthor,
} from "@/lib/book";
import { breadcrumbJsonLd } from "@/lib/breadcrumb";
import { categoryName } from "@/lib/category";
import { formatPrice } from "@/lib/money";
import { publicPageMetadata } from "@/lib/seo";

async function getBook(code: string): Promise<Book | null> {
  try {
    return await api.bookByCode(code);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) {
      return null;
    }
    throw e;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const book = await getBook(code);
  if (!book) {
    return { title: "Книгу не знайдено" };
  }

  const titleParts = [titleWithoutAuthor(book), book.author].filter(Boolean);
  const description = `${bookSummary(book)}. Купити в магазині «Академкнига», Київ.`;

  return publicPageMetadata({
    title: titleParts.join(" — "),
    description,
    path: bookPath(book),
    images: book.coverUrl ? [book.coverUrl] : undefined,
  });
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const book = await getBook(code);
  if (!book) {
    notFound();
  }

  const title = titleWithoutAuthor(book);
  const path = bookPath(book);
  const crumbs = [
    ...(book.category
      ? [
          {
            href: `/c/${book.category.slug}`,
            label: categoryName(book.category),
          },
        ]
      : []),
    { label: title },
  ];

  return (
    <article className="space-y-3">
      <JsonLd data={bookJsonLd(book)} />
      <JsonLd data={breadcrumbJsonLd(crumbs, path)} />
      <BreadcrumbTrail crumbs={crumbs} />
      <h1 className="text-2xl">{title}</h1>
      {book.titleRu && book.titleRu !== title && (
        <div className="text-[color:var(--ab-muted)]">{book.titleRu}</div>
      )}
      {book.author && <p className="text-lg">{book.author}</p>}
      <div className="flex items-center gap-4 py-1">
        <div className="font-semibold text-2xl">{formatPrice(book.price)}</div>
        <AddToCartButton book={book} />
      </div>
      <BookDetails book={book} />
      <p>{buyingSummary(book)}</p>
    </article>
  );
}
