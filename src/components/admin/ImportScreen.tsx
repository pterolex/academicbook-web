"use client";
import { ImportActions } from "@/components/admin/import/ImportActions";
import { ImportHistoryTable } from "@/components/admin/import/ImportHistoryTable";
import { ImportReportView } from "@/components/admin/import/ImportReportView";
import { ImportSourcePicker } from "@/components/admin/import/ImportSourcePicker";
import { useImport } from "@/hooks/useImport";

export function ImportScreen() {
  const {
    mode,
    changeMode,
    file,
    setFile,
    url,
    setUrl,
    defaultUrl,
    report,
    deleteConfirmed,
    setDeleteConfirmed,
    busy,
    error,
    history,
    historyLoading,
    loadHistory,
    run,
  } = useImport();

  const canRun = mode === "file" ? !!file : !!url;
  const canCommit =
    canRun && !!report && (!report.needsDeleteConfirmation || deleteConfirmed);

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
        mode={mode}
        onFile={setFile}
        onMode={changeMode}
        onUrl={setUrl}
        url={url}
      />

      <ImportActions
        busy={busy}
        canCommit={canCommit}
        canRun={canRun}
        onRun={run}
      />

      {busy && <div className="text-sm">Виконується…</div>}
      {error && <div style={{ color: "#c0392b" }}>{error}</div>}
      {report && (
        <ImportReportView
          deleteConfirmed={deleteConfirmed}
          onDeleteConfirmed={setDeleteConfirmed}
          report={report}
        />
      )}

      <ImportHistoryTable
        loading={historyLoading}
        onReload={loadHistory}
        rows={history}
      />
    </div>
  );
}
