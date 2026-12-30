import type { ReactNode } from "react";
import { ListStatus } from "@/components/ListStatus";
import type { ApiData } from "@/hooks/useApiData";

export interface Column {
  className?: string;
  title: string;
}

// A list from one of the admin hooks.
export interface AdminList<Row>
  extends Pick<ApiData<Row[]>, "error" | "loading" | "reload"> {
  rows: Row[];
}

// Hidden on phones, where the table would not fit.
export const WIDE_ONLY = "hidden md:table-cell";

// The frame of an admin list. Without rows it says why instead: the list is
// loading, empty or failed to load.
export function AdminTable({
  columns,
  list,
  emptyText,
  className = "text-sm",
  children,
}: {
  columns: Column[];
  list: AdminList<unknown>;
  emptyText: string;
  className?: string;
  // One <tr> for each row of the list.
  children: ReactNode;
}) {
  return (
    <>
      <ListStatus
        count={list.rows.length}
        emptyText={emptyText}
        error={list.error}
        loading={list.loading}
        onRetry={list.reload}
      />
      {list.rows.length > 0 && (
        <table
          className={`w-full border ${className}`}
          style={{ borderColor: "var(--ab-border)" }}
        >
          <thead style={{ background: "var(--ab-bg-alt)" }}>
            <tr className="text-left">
              {columns.map((column) => (
                <th
                  className={`p-2 ${column.className ?? ""}`}
                  key={column.title}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      )}
    </>
  );
}
