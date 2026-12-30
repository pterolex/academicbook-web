import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BreadcrumbTrail } from "@/components/BreadcrumbTrail";
import { api, type Book } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { bindingName, titleWithoutAuthor } from "@/lib/book";
import { categoryName } from "@/lib/category";
import { SITE_URL } from "@/lib/env";
import { toJsonLd } from "@/lib/json-ld";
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

const TRAILING_PERIOD = /\.\s*$/;

function bookSummary(book: Book): string {
  return [
    book.author,
    titleWithoutAuthor(book),
    book.publisher,
    book.city,
    book.year ? String(book.year) : null,
  ]
    .filter(Boolean)
    .join(", ");
}

// One plain sentence with the facts a buyer, or a chatbot answering one, needs.
function buyingSummary(book: Book): string {
  const title = titleWithoutAuthor(book).replace(TRAILING_PERIOD, "");
  const details = [book.author, book.publisher, book.city, book.year]
    .filter(Boolean)
    .join(", ");
  const name = details ? `${title} (${details})` : title;
  return book.stock > 0
    ? `${name}: ціна ${book.price} ₴, є в наявності, самовивіз у Києві або доставка Новою поштою.`
    : `${name}: зараз немає в наявності.`;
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

  const title = titleWithoutAuthor(book);
  const canonical = `${SITE_URL}/book/${encodeURIComponent(book.code)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    // Google shows prices only for Product; Book adds the author and pages.
    "@type": ["Product", "Book"],
    name: titleWithoutAuthor(book),
    description: bookSummary(book),
    sku: book.code,
    ...(book.author
      ? { author: { "@type": "Person", name: book.author } }
      : {}),
    ...(book.publisher ? { publisher: book.publisher } : {}),
    ...(book.year ? { datePublished: String(book.year) } : {}),
    ...(book.pages ? { numberOfPages: book.pages } : {}),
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
              name: categoryName(book.category),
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
      <BreadcrumbTrail
        crumbs={[
          ...(book.category
            ? [
                {
                  href: `/c/${book.category.slug}`,
                  label: categoryName(book.category),
                },
              ]
            : []),
          { label: title },
        ]}
      />
      <h1 className="text-2xl">{title}</h1>
      {book.titleRu && book.titleRu !== title && (
        <div className="text-[color:var(--ab-muted)]">{book.titleRu}</div>
      )}
      {book.author && <p className="text-lg">{book.author}</p>}
      <div className="flex items-center gap-4 py-1">
        <div className="font-semibold text-2xl">{book.price} ₴</div>
        <AddToCartButton book={book} />
      </div>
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
            <dd>{bindingName(book.binding)}</dd>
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
      <p>{buyingSummary(book)}</p>
    </article>
  );
}
