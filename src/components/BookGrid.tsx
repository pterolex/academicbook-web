import type { Book } from "@/lib/api";
import { BookCard } from "./BookCard";

export function BookGrid({ books }: { books: Book[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {books.map((b) => (
        <BookCard book={b} key={b.id} />
      ))}
    </div>
  );
}
