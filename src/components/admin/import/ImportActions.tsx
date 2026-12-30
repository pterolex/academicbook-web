export function ImportActions({
  canRun,
  canCommit,
  onRun,
}: {
  canRun: boolean;
  canCommit: boolean;
  onRun: (dryRun: boolean) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        className="border px-4 py-2 disabled:opacity-50"
        disabled={!canRun}
        onClick={() => onRun(true)}
        style={{ borderColor: "var(--ab-border)" }}
        type="button"
      >
        Пробний запуск
      </button>
      <button
        className="ab-btn-primary"
        disabled={!canCommit}
        onClick={() => onRun(false)}
        type="button"
      >
        Підтвердити імпорт
      </button>
    </div>
  );
}
