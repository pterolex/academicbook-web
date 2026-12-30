"use client";
import { ImportActions } from "@/components/admin/import/ImportActions";
import { ImportHistoryTable } from "@/components/admin/import/ImportHistoryTable";
import { ImportReportView } from "@/components/admin/import/ImportReportView";
import { ImportSourcePicker } from "@/components/admin/import/ImportSourcePicker";
import { ErrorNotice } from "@/components/ErrorNotice";
import { useImport } from "@/hooks/useImport";
import { useImportHistory } from "@/hooks/useImportHistory";

export function ImportScreen() {
  const history = useImportHistory();
  const {
    source,
    setSource,
    defaultUrl,
    report,
    deleteConfirmed,
    setDeleteConfirmed,
    busy,
    error,
    canRun,
    canCommit,
    run,
  } = useImport({ onCommitted: history.reload });

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-xl">Імпорт каталогу (CSV)</h1>
      <p className="text-[color:var(--ab-muted)] text-sm">
        Колонки: Код, Автор, Название, Заголовок, Год, Город, Издательство,
        Обложка, Количество страниц, Цена, Примечания, Тема. Розділювач: tab,
        кома або крапка з комою — визначається автоматично.
      </p>

      <ImportSourcePicker
        defaultUrl={defaultUrl}
        disabled={busy}
        onChange={setSource}
        source={source}
      />

      <ImportActions canCommit={canCommit} canRun={canRun} onRun={run} />

      {busy && <div className="text-sm">Виконується…</div>}
      {error && <ErrorNotice message={error} />}
      {report && (
        <ImportReportView
          deleteConfirmed={deleteConfirmed}
          onDeleteConfirmed={setDeleteConfirmed}
          report={report}
        />
      )}

      <ImportHistoryTable
        error={history.error}
        loading={history.loading}
        onReload={history.reload}
        rows={history.rows}
      />
    </div>
  );
}
