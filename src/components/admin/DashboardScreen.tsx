"use client";
import {
  OrdersByStatusPie,
  OrdersPerDayChart,
  RevenueAreaChart,
  TopBooksBar,
  TopCategoriesBar,
} from "@/components/admin/DashboardCharts";
import { DateFilter } from "@/components/admin/DateFilter";
import { KpiGrid } from "@/components/admin/KpiGrid";
import { NewOrdersTable } from "@/components/admin/NewOrdersTable";
import { useAdminStats } from "@/hooks/useAdminStats";
import { daysIn } from "@/lib/date-range";

export function DashboardScreen() {
  const { stats, range, setRange, loading, error, reload } = useAdminStats();

  const rangeLabel = stats ? `${daysIn(stats.range)} дн.` : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-semibold text-xl">Огляд</h1>
        <DateFilter
          loading={loading}
          onChange={setRange}
          onReload={reload}
          range={range}
        />
      </div>

      {error && (
        <div
          className="border p-2 text-sm"
          style={{ borderColor: "#c0392b", color: "#c0392b" }}
        >
          Помилка: {error}
        </div>
      )}

      {stats ? (
        <>
          <NewOrdersTable orders={stats.newOrders} />
          <KpiGrid kpis={stats.kpis} rangeLabel={rangeLabel} />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <RevenueAreaChart
              data={stats.revenueByDay}
              rangeLabel={rangeLabel}
            />
            <OrdersByStatusPie
              data={stats.ordersByStatus}
              rangeLabel={rangeLabel}
            />
            <OrdersPerDayChart
              data={stats.revenueByDay}
              rangeLabel={rangeLabel}
            />
            <TopCategoriesBar
              data={stats.topCategories}
              rangeLabel={rangeLabel}
            />
            <TopBooksBar data={stats.topBooks} rangeLabel={rangeLabel} />
          </div>

          <div className="text-slate-500 text-xs">
            Нових клієнтів за 7 днів: <b>{stats.kpis.newCustomers7d}</b>
          </div>
        </>
      ) : (
        <p>Завантаження…</p>
      )}
    </div>
  );
}
