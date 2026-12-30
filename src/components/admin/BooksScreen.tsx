"use client";
import { ListStatus } from "@/components/ListStatus";
import { useAdminBooks } from "@/hooks/useAdminBooks";

export function BooksScreen() {
  const {
    q,
    setQ,
    search,
    rows,
    page,
    pageCount,
    total,
    goToPage,
    loading,
    error,
    reload,
  } = useAdminBooks();

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Книги</h1>
      <div className="flex gap-2">
        <input
          className="flex-1 border px-3 py-1"
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Пошук за назвою, автором або кодом"
          style={{ borderColor: "var(--ab-border)" }}
          value={q}
        />
        <button
          className="border px-3"
          onClick={search}
          style={{ borderColor: "var(--ab-border)" }}
          type="button"
        >
          Знайти
        </button>
      </div>
      <ListStatus
        count={rows.length}
        emptyText="Книг не знайдено."
        error={error}
        loading={loading}
        onRetry={reload}
      />
      <table
        className="w-full border text-sm"
        style={{ borderColor: "var(--ab-border)" }}
      >
        <thead style={{ background: "var(--ab-bg-alt)" }}>
          <tr className="text-left">
            <th className="p-2">Код</th>
            <th className="p-2">Назва</th>
            <th className="hidden p-2 md:table-cell">Автор</th>
            <th className="hidden p-2 md:table-cell">Категорія</th>
            <th className="p-2">Ціна</th>
            <th className="p-2">Залишок</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr
              className="border-t"
              key={b.id}
              style={{ borderColor: "var(--ab-border)" }}
            >
              <td className="p-2 font-mono text-xs">{b.code}</td>
              <td className="p-2">{b.titleUa}</td>
              <td className="hidden p-2 md:table-cell">{b.author}</td>
              <td className="hidden p-2 md:table-cell">{b.category?.nameUa}</td>
              <td className="p-2">{b.price} ₴</td>
              <td className="p-2">{b.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!error && (
        <div className="flex items-center gap-3 text-sm">
          <button
            className="border px-3 py-1 disabled:opacity-40"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
            style={{ borderColor: "var(--ab-border)" }}
            type="button"
          >
            ← Назад
          </button>
          <span>
            Сторінка {page} з {pageCount} ({total})
          </span>
          <button
            className="border px-3 py-1 disabled:opacity-40"
            disabled={page >= pageCount}
            onClick={() => goToPage(page + 1)}
            style={{ borderColor: "var(--ab-border)" }}
            type="button"
          >
            Вперед →
          </button>
        </div>
      )}
    </div>
  );
}
