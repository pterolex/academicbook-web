export function ImportActions({
  busy,
  canRun,
  canCommit,
  onRun,
}: {
  busy: boolean;
  canRun: boolean;
  canCommit: boolean;
  onRun: (dryRun: boolean) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        className="border px-4 py-2 disabled:opacity-50"
        disabled={busy || !canRun}
        onClick={() => onRun(true)}
        style={{ borderColor: "var(--ab-border)" }}
        type="button"
      >
        Пробний запуск
      </button>
      <button
        className="ab-btn-primary"
        disabled={busy || !canCommit}
        onClick={() => onRun(false)}
        type="button"
      >
        Підтвердити імпорт
      </button>
    </div>
  );
}
