import type { Stats } from "@/lib/ApiClient";
import { fmtUah } from "./format";

function Kpi({
  title,
  value,
  accent,
}: {
  title: string;
  value: string;
  accent: string;
}) {
  return (
    <div
      className="rounded-md border bg-white p-3"
      style={{ borderColor: "#e2e8f0", borderLeft: `4px solid ${accent}` }}
    >
      <div className="text-slate-500 text-xs">{title}</div>
      <div className="mt-1 font-semibold text-lg" style={{ color: "#0f172a" }}>
        {value}
      </div>
    </div>
  );
}

export function KpiGrid({
  kpis,
  rangeLabel,
}: {
  kpis: Stats["kpis"];
  rangeLabel: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Kpi
        accent="#22c55e"
        title="Виторг сьогодні"
        value={fmtUah(kpis.revenueToday)}
      />
      <Kpi
        accent="#22c55e"
        title="Виторг 7 днів"
        value={fmtUah(kpis.revenue7d)}
      />
      <Kpi
        accent="#22c55e"
        title={`Виторг (${rangeLabel})`}
        value={fmtUah(kpis.revenueRange)}
      />
      <Kpi
        accent="#0ea5e9"
        title={`Сер. чек (${rangeLabel})`}
        value={fmtUah(kpis.avgOrderValue)}
      />
      <Kpi
        accent="#0ea5e9"
        title="Замовлень сьогодні"
        value={String(kpis.ordersToday)}
      />
      <Kpi
        accent="#0ea5e9"
        title="Замовлень 7 днів"
        value={String(kpis.orders7d)}
      />
      <Kpi
        accent={kpis.ordersNew > 0 ? "#f59e0b" : "#94a3b8"}
        title="Нові (потребують уваги)"
        value={String(kpis.ordersNew)}
      />
    </div>
  );
}
