import type { Book } from "@/lib/api";
import { formatPrice } from "@/lib/money";
import { absoluteUrl } from "@/lib/seo";

const AUTHOR_SEPARATOR = /^\s*-\s+/;
const TRAILING_PERIOD = /\.\s*$/;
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

export const bookPath = ({ code }: Pick<Book, "code">): string =>
  `/book/${encodeURIComponent(code)}`;

// One line that names the edition.
export function bookSummary(book: Book): string {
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
export function buyingSummary(book: Book): string {
  const title = titleWithoutAuthor(book).replace(TRAILING_PERIOD, "");
  const details = [book.author, book.publisher, book.city, book.year]
    .filter(Boolean)
    .join(", ");
  const name = details ? `${title} (${details})` : title;
  return book.stock > 0
    ? `${name}: ціна ${formatPrice(book.price)}, є в наявності, самовивіз у Києві або доставка Новою поштою.`
    : `${name}: зараз немає в наявності.`;
}

export function bookJsonLd(book: Book) {
  const url = absoluteUrl(bookPath(book));
  return {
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
    url,
    ...(book.coverUrl ? { image: book.coverUrl } : {}),
    offers: {
      "@type": "Offer",
      price: String(book.price),
      priceCurrency: "UAH",
      availability:
        book.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url,
    },
  };
}
