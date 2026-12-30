import type { ImportHistoryRow } from "@/lib/ApiClient";
import { type AdminList, AdminTable, type Column } from "../AdminTable";

const COLUMNS: Column[] = [
  { title: "Час" },
  { title: "Джерело" },
  { title: "Розпарс." },
  { title: "Створ." },
  { title: "Онов." },
  { title: "Видал." },
  { title: "Категор." },
  { title: "Помилки" },
  { title: "Тривал." },
];

function HistoryRow({ run }: { run: ImportHistoryRow }) {
  return (
    <tr
      className="border-t align-top"
      style={{ borderColor: "var(--ab-border)" }}
    >
      <td className="p-2">{new Date(run.createdAt).toLocaleString("uk")}</td>
      <td className="p-2">
        {run.source === "file" ? (
          <span title={run.fileName ?? ""}>📄 {run.fileName ?? "файл"}</span>
        ) : (
          <span title={run.url ?? ""}>🔗 URL</span>
        )}
      </td>
      <td className="p-2">{run.parsed}</td>
      <td className="p-2 text-green-700">+{run.toCreate}</td>
      <td className="p-2 text-sky-700">~{run.toUpdate}</td>
      <td
        className="p-2"
        style={{ color: run.toDelete > 0 ? "#c0392b" : undefined }}
      >
        −{run.toDelete}
      </td>
      <td className="p-2">+{run.categoriesCreated}</td>
      <td className="p-2">
        {run.errorsCount > 0 ? (
          <details>
            <summary style={{ color: "#c0392b" }}>{run.errorsCount}</summary>
            <ul className="ml-3 list-disc">
              {(run.errors ?? []).slice(0, 20).map((e) => (
                <li key={e.line}>
                  {e.line}: {e.message}
                </li>
              ))}
            </ul>
          </details>
        ) : (
          <span className="text-slate-500">0</span>
        )}
      </td>
      <td className="p-2">
        {run.durationMs == null
          ? "—"
          : `${(run.durationMs / 1000).toFixed(1)} с`}
      </td>
    </tr>
  );
}

export function ImportHistoryTable({
  list,
}: {
  list: AdminList<ImportHistoryRow>;
}) {
  return (
    <div className="border-t pt-4" style={{ borderColor: "var(--ab-border)" }}>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg">Історія синхронізацій</h2>
        <button
          className="rounded-sm border px-2 py-1 text-xs disabled:opacity-50"
          disabled={list.loading}
          onClick={list.reload}
          style={{ borderColor: "var(--ab-border)" }}
          type="button"
        >
          {list.loading ? "…" : "Оновити"}
        </button>
      </div>
      <AdminTable
        className="text-xs"
        columns={COLUMNS}
        emptyText="Немає завершених імпортів."
        list={list}
      >
        {list.rows.map((run) => (
          <HistoryRow key={run.id} run={run} />
        ))}
      </AdminTable>
    </div>
  );
}
