"use client";
import { useAdminCategories } from "@/hooks/useAdminCategories";
import { AdminTable, type Column } from "./AdminTable";

const COLUMNS: Column[] = [{ title: "Категорія" }, { title: "Книг" }];

export function CategoriesScreen() {
  const list = useAdminCategories();

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Категорії</h1>
      <AdminTable columns={COLUMNS} emptyText="Категорій немає." list={list}>
        {list.rows.map((c) => (
          <tr
            className="border-t"
            key={c.id}
            style={{ borderColor: "var(--ab-border)" }}
          >
            <td className="p-2">{c.nameUa}</td>
            <td className="p-2">{c.bookCount}</td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
