import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BreadcrumbTitleSetter } from "@/components/BreadcrumbTitleSetter";
import { api, type Book } from "@/lib/api";
import { SITE_URL } from "@/lib/env";
import { publicPageMetadata } from "@/lib/seo";

async function getBook(code: string): Promise<Book | null> {
  try {
    return await api.bookByCode(code);
  } catch (e) {
    if ((e as Error & { status?: number }).status === 404) {
      return null;
    }
    throw e;
  }
}

const AUTHOR_SEPARATOR = /^\s*-\s+/;
const LESS_THAN = /</g;

// Escapes "<" so that a title containing "</script>" cannot end the script tag.
function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(LESS_THAN, "\\u003c");
}

// The catalogue stores titles as "Author - Title".
function titleWithoutAuthor({ author, titleUa }: Book): string {
  if (!(author && titleUa.startsWith(author))) {
    return titleUa;
  }
  return titleUa.slice(author.length).replace(AUTHOR_SEPARATOR, "");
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

  const title = titleWithoutAuthor(book);
  const titleParts = [title, book.author].filter(Boolean);
  const descParts = [
    book.author,
    title,
    book.publisher,
    book.city,
    book.year ? String(book.year) : null,
  ].filter(Boolean);
  const description = `${descParts.join(", ")}. Купити в магазині «Академкнига», Київ.`;
  const canonical = `/book/${encodeURIComponent(book.code)}`;

  return publicPageMetadata({
    title: titleParts.join(" — "),
    description,
    path: canonical,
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

  const canonical = `${SITE_URL}/book/${encodeURIComponent(book.code)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: titleWithoutAuthor(book),
    ...(book.author
      ? { author: { "@type": "Person", name: book.author } }
      : {}),
    ...(book.publisher ? { publisher: book.publisher } : {}),
    ...(book.year ? { datePublished: String(book.year) } : {}),
    ...(book.pages ? { numberOfPages: book.pages } : {}),
    inLanguage: "uk",
    url: canonical,
    ...(book.coverUrl ? { image: book.coverUrl } : {}),
    offers: {
      "@type": "Offer",
      price: String(book.price),
      priceCurrency: "UAH",
      availability:
        book.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: canonical,
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Головна", item: SITE_URL },
      ...(book.category
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: book.category.nameUa,
              item: `${SITE_URL}/c/${book.category.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: book.category ? 3 : 2,
        name: book.titleUa,
        item: canonical,
      },
    ],
  };

  return (
    <article className="space-y-3">
      <BreadcrumbTitleSetter title={book.titleUa} />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by toJsonLd
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
        type="application/ld+json"
      />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by toJsonLd
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbLd) }}
        type="application/ld+json"
      />
      <h1 className="text-2xl">{book.titleUa}</h1>
      {book.titleRu && book.titleRu !== book.titleUa && (
        <div className="text-[color:var(--ab-muted)]">{book.titleRu}</div>
      )}
      {book.author && <p className="text-lg">{book.author}</p>}
      <dl
        className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 rounded-sm border p-3 text-sm"
        style={{
          borderColor: "var(--ab-border)",
          background: "var(--ab-paper)",
        }}
      >
        {book.publisher && (
          <>
            <dt>Видавництво</dt>
            <dd>{book.publisher}</dd>
          </>
        )}
        {book.city && (
          <>
            <dt>Місто</dt>
            <dd>{book.city}</dd>
          </>
        )}
        {book.year && (
          <>
            <dt>Рік</dt>
            <dd>{book.year}</dd>
          </>
        )}
        {book.pages && (
          <>
            <dt>Сторінок</dt>
            <dd>{book.pages}</dd>
          </>
        )}
        {book.binding && (
          <>
            <dt>Обкладинка</dt>
            <dd>{book.binding}</dd>
          </>
        )}
        <dt>Код</dt>
        <dd>{book.code}</dd>
        {book.notes && (
          <>
            <dt>Примітки</dt>
            <dd>{book.notes}</dd>
          </>
        )}
      </dl>
      <div className="flex items-center gap-4">
        <div className="font-semibold text-2xl">{book.price} ₴</div>
        <AddToCartButton book={book} />
      </div>
    </article>
  );
}
