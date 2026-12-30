import { ListStatus } from "@/components/ListStatus";
import type { ImportHistoryRow } from "@/lib/ApiClient";

export function ImportHistoryTable({
  rows,
  error,
  loading,
  onReload,
}: {
  rows: ImportHistoryRow[];
  error: string | null;
  loading: boolean;
  onReload: () => void;
}) {
  return (
    <div className="border-t pt-4" style={{ borderColor: "var(--ab-border)" }}>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg">Історія синхронізацій</h2>
        <button
          className="rounded-sm border px-2 py-1 text-xs disabled:opacity-50"
          disabled={loading}
          onClick={onReload}
          style={{ borderColor: "var(--ab-border)" }}
          type="button"
        >
          {loading ? "…" : "Оновити"}
        </button>
      </div>
      <ListStatus
        count={rows.length}
        emptyText="Немає завершених імпортів."
        error={error}
        loading={loading}
        onRetry={onReload}
      />
      {rows.length > 0 && (
        <table
          className="w-full border text-xs"
          style={{ borderColor: "var(--ab-border)" }}
        >
          <thead style={{ background: "var(--ab-bg-alt)" }}>
            <tr className="text-left">
              <th className="p-2">Час</th>
              <th className="p-2">Джерело</th>
              <th className="p-2">Розпарс.</th>
              <th className="p-2">Створ.</th>
              <th className="p-2">Онов.</th>
              <th className="p-2">Видал.</th>
              <th className="p-2">Категор.</th>
              <th className="p-2">Помилки</th>
              <th className="p-2">Тривал.</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((h) => (
              <tr
                className="border-t align-top"
                key={h.id}
                style={{ borderColor: "var(--ab-border)" }}
              >
                <td className="p-2">
                  {new Date(h.createdAt).toLocaleString("uk")}
                </td>
                <td className="p-2">
                  {h.source === "file" ? (
                    <span title={h.fileName ?? ""}>
                      📄 {h.fileName ?? "файл"}
                    </span>
                  ) : (
                    <span title={h.url ?? ""}>🔗 URL</span>
                  )}
                </td>
                <td className="p-2">{h.parsed}</td>
                <td className="p-2 text-green-700">+{h.toCreate}</td>
                <td className="p-2 text-sky-700">~{h.toUpdate}</td>
                <td
                  className="p-2"
                  style={{ color: h.toDelete > 0 ? "#c0392b" : undefined }}
                >
                  −{h.toDelete}
                </td>
                <td className="p-2">+{h.categoriesCreated}</td>
                <td className="p-2">
                  {h.errorsCount > 0 ? (
                    <details>
                      <summary style={{ color: "#c0392b" }}>
                        {h.errorsCount}
                      </summary>
                      <ul className="ml-3 list-disc">
                        {(h.errors ?? []).slice(0, 20).map((e) => (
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
                  {h.durationMs == null
                    ? "—"
                    : `${(h.durationMs / 1000).toFixed(1)} с`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
