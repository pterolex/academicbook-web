import type { DateRange } from "@/lib/ApiClient";
import { presetRange } from "@/lib/date-range";

const PRESETS: Array<{ label: string; days: number }> = [
  { label: "7 дн.", days: 7 },
  { label: "30 дн.", days: 30 },
  { label: "90 дн.", days: 90 },
  { label: "365 дн.", days: 365 },
];

export function DateFilter({
  range,
  onChange,
  loading,
  onReload,
}: {
  range: DateRange;
  onChange: (r: DateRange) => void;
  loading: boolean;
  onReload: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {PRESETS.map((p) => (
        <button
          className="rounded-sm border bg-white px-2 py-1"
          key={p.days}
          onClick={() => onChange(presetRange(p.days))}
          style={{ borderColor: "#e2e8f0" }}
          type="button"
        >
          {p.label}
        </button>
      ))}
      <input
        className="rounded-sm border bg-white px-2 py-1"
        max={range.to}
        onChange={(e) => onChange({ ...range, from: e.target.value })}
        style={{ borderColor: "#e2e8f0" }}
        type="date"
        value={range.from}
      />
      <span className="text-slate-500">→</span>
      <input
        className="rounded-sm border bg-white px-2 py-1"
        min={range.from}
        onChange={(e) => onChange({ ...range, to: e.target.value })}
        style={{ borderColor: "#e2e8f0" }}
        type="date"
        value={range.to}
      />
      <button
        className="rounded-sm px-3 py-1 text-white disabled:opacity-50"
        disabled={loading}
        onClick={onReload}
        style={{ background: "#0f172a" }}
        type="button"
      >
        {loading ? "…" : "Оновити"}
      </button>
    </div>
  );
}
