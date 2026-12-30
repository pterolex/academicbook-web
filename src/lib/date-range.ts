import type { DateRange } from "@/lib/ApiClient";

const DAY_MS = 86_400_000;

const ymd = (d: Date): string => d.toISOString().slice(0, 10);

// The last `days` days, today included.
export function presetRange(days: number): DateRange {
  const to = new Date();
  const from = new Date(to.getTime() - (days - 1) * DAY_MS);
  return { from: ymd(from), to: ymd(to) };
}

// For the range in the statistics, which ends in the last second of its last day.
export function daysIn({ from, to }: DateRange): number {
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return Math.round(ms / DAY_MS);
}
