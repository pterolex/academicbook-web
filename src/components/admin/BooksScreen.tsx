"use client";
import { useAdminBooks } from "@/hooks/useAdminBooks";
import type { AdminBook } from "@/lib/ApiClient";
import { formatPrice } from "@/lib/money";
import { AdminTable, type Column, WIDE_ONLY } from "./AdminTable";
import { PageButtons } from "./PageButtons";

const COLUMNS: Column[] = [
  { title: "Код" },
  { title: "Назва" },
  { title: "Автор", className: WIDE_ONLY },
  { title: "Категорія", className: WIDE_ONLY },
  { title: "Ціна" },
  { title: "Залишок" },
];

function BookSearch({
  value,
  onChange,
  onSearch,
}: {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}) {
  return (
    <div className="flex gap-2">
      <input
        className="flex-1 border px-3 py-1"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        placeholder="Пошук за назвою, автором або кодом"
        style={{ borderColor: "var(--ab-border)" }}
        value={value}
      />
      <button
        className="border px-3"
        onClick={onSearch}
        style={{ borderColor: "var(--ab-border)" }}
        type="button"
      >
        Знайти
      </button>
    </div>
  );
}

function BookRow({ book }: { book: AdminBook }) {
  return (
    <tr className="border-t" style={{ borderColor: "var(--ab-border)" }}>
      <td className="p-2 font-mono text-xs">{book.code}</td>
      <td className="p-2">{book.titleUa}</td>
      <td className={`p-2 ${WIDE_ONLY}`}>{book.author}</td>
      <td className={`p-2 ${WIDE_ONLY}`}>{book.category?.nameUa}</td>
      <td className="p-2">{formatPrice(book.price)}</td>
      <td className="p-2">{book.stock}</td>
    </tr>
  );
}

export function BooksScreen() {
  const { q, setQ, search, page, pageCount, total, goToPage, ...list } =
    useAdminBooks();

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Книги</h1>
      <BookSearch onChange={setQ} onSearch={search} value={q} />
      <AdminTable columns={COLUMNS} emptyText="Книг не знайдено." list={list}>
        {list.rows.map((book) => (
          <BookRow book={book} key={book.id} />
        ))}
      </AdminTable>
      {!list.error && (
        <PageButtons hasNext={page < pageCount} onPage={goToPage} page={page}>
          Сторінка {page} з {pageCount} ({total})
        </PageButtons>
      )}
    </div>
  );
}
