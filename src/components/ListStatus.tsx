import { ErrorNotice } from "./ErrorNotice";

// Says why a list shows no rows: it failed to load, is still loading or is empty.
// Shows nothing when the list loaded and has rows.
export function ListStatus({
  count,
  emptyText,
  error,
  loading,
  onRetry,
}: {
  count: number;
  emptyText: string;
  error: string | null;
  loading: boolean;
  onRetry: () => void;
}) {
  if (error) {
    return <ErrorNotice message={error} onRetry={onRetry} />;
  }
  if (count > 0) {
    return null;
  }
  return <p className="text-sm">{loading ? "Завантаження…" : emptyText}</p>;
}
