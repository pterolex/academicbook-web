import Link from "next/link";
import type { Book } from "@/lib/api";
import { titleWithoutAuthor } from "@/lib/book";
import { AddToCartButton } from "./AddToCartButton";

export function BookCard({ book }: { book: Book }) {
  const edition = [book.publisher, book.year].filter(Boolean).join(", ");

  return (
    <article className="ab-card">
      {/* The link covers the whole card; the button sits above it. */}
      <Link
        className="font-semibold text-base leading-snug after:absolute after:inset-0"
        href={`/book/${encodeURIComponent(book.code)}`}
      >
        {titleWithoutAuthor(book)}
      </Link>
      {book.author && <div className="text-sm">{book.author}</div>}
      {edition && (
        <div className="text-[color:var(--ab-muted)] text-sm">{edition}</div>
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
        <span className="font-semibold text-base">{book.price} ₴</span>
        <div className="relative z-10">
          <AddToCartButton book={book} />
        </div>
      </div>
    </article>
  );
}
