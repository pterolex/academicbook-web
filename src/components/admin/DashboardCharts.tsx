"use client";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Stats } from "@/lib/ApiClient";
import { ORDER_STATUSES } from "@/lib/order-status";
import { Card } from "./Card";
import { fmtUah } from "./format";

export function RevenueAreaChart({
  data,
  rangeLabel,
}: {
  data: Stats["revenueByDay"];
  rangeLabel: string;
}) {
  return (
    <Card className="lg:col-span-2" title={`Виторг (${rangeLabel})`}>
      <ResponsiveContainer height={280} width="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis
            dataKey="day"
            fontSize={11}
            tickFormatter={(d) => d.slice(5)}
          />
          <YAxis
            fontSize={11}
            tickFormatter={(v) => `${Math.round(v / 1000)}k`}
          />
          <Tooltip
            formatter={(v) => fmtUah(Number(v))}
            labelFormatter={(l) => `Дата: ${l}`}
          />
          <Area
            dataKey="revenue"
            fill="url(#rev)"
            stroke="#16a34a"
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function OrdersByStatusPie({
  data,
  rangeLabel,
}: {
  data: Stats["ordersByStatus"];
  rangeLabel: string;
}) {
  const slices = data
    .filter(({ count }) => count > 0)
    .map(({ status, count }) => ({ ...ORDER_STATUSES[status], count, status }));

  return (
    <Card title={`Замовлення за статусом (${rangeLabel})`}>
      <ResponsiveContainer height={280} width="100%">
        <PieChart>
          <Pie
            data={slices}
            dataKey="count"
            innerRadius={50}
            nameKey="plural"
            outerRadius={90}
            paddingAngle={2}
          >
            {slices.map((s) => (
              <Cell fill={s.color} key={s.status} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function OrdersPerDayChart({
  data,
  rangeLabel,
}: {
  data: Stats["revenueByDay"];
  rangeLabel: string;
}) {
  return (
    <Card className="lg:col-span-2" title={`Замовлень на день (${rangeLabel})`}>
      <ResponsiveContainer height={240} width="100%">
        <LineChart
          data={data}
          margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
        >
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis
            dataKey="day"
            fontSize={11}
            tickFormatter={(d) => d.slice(5)}
          />
          <YAxis allowDecimals={false} fontSize={11} />
          <Tooltip />
          <Line
            dataKey="orders"
            dot={false}
            stroke="#0ea5e9"
            strokeWidth={2}
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function TopCategoriesBar({
  data,
  rangeLabel,
}: {
  data: Stats["topCategories"];
  rangeLabel: string;
}) {
  return (
    <Card title={`Топ категорії (${rangeLabel})`}>
      <ResponsiveContainer height={240} width="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
        >
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis
            angle={-20}
            dataKey="nameUa"
            fontSize={10}
            height={60}
            interval={0}
            textAnchor="end"
          />
          <YAxis
            fontSize={11}
            tickFormatter={(v) => `${Math.round(v / 1000)}k`}
          />
          <Tooltip formatter={(v) => fmtUah(Number(v))} />
          <Bar dataKey="revenue" fill="#a78bfa" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function TopBooksBar({
  data,
  rangeLabel,
}: {
  data: Stats["topBooks"];
  rangeLabel: string;
}) {
  return (
    <Card
      className="lg:col-span-3"
      title={`Топ-10 книг за продажами (${rangeLabel})`}
    >
      <ResponsiveContainer
        height={Math.max(240, data.length * 32)}
        width="100%"
      >
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 24, bottom: 0, left: 16 }}
        >
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
          <XAxis allowDecimals={false} fontSize={11} type="number" />
          <YAxis
            dataKey="titleUa"
            fontSize={11}
            tick={{ fill: "#334155" }}
            type="category"
            width={260}
          />
          <Tooltip
            formatter={(v, name) =>
              name === "Виторг" ? fmtUah(Number(v)) : String(v)
            }
          />
          <Legend />
          <Bar dataKey="units" fill="#0ea5e9" name="Шт." />
          <Bar dataKey="revenue" fill="#22c55e" name="Виторг" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
