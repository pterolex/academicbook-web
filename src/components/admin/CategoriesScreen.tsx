"use client";
import { ListStatus } from "@/components/ListStatus";
import { useAdminCategories } from "@/hooks/useAdminCategories";

export function CategoriesScreen() {
  const { rows, loading, error, reload } = useAdminCategories();

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Категорії</h1>
      <ListStatus
        count={rows.length}
        emptyText="Категорій немає."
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
            <th className="p-2">Категорія</th>
            <th className="p-2">Книг</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr
              className="border-t"
              key={c.id}
              style={{ borderColor: "var(--ab-border)" }}
            >
              <td className="p-2">{c.nameUa}</td>
              <td className="p-2">{c.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
