import type { DateRange } from "@/lib/ApiClient";

const DAY_MS = 86_400_000;

// Formats a date as 2026-06-01 in the store's time zone, as the API counts days.
// Older browsers know only this spelling of Kyiv.
const shopDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Kiev",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

// The last `days` days, today included.
export function presetRange(days: number): DateRange {
  const to = shopDate.format(new Date());
  const from = new Date(Date.parse(to) - (days - 1) * DAY_MS);
  return { from: from.toISOString().slice(0, 10), to };
}

// For the range in the statistics, which ends in the last second of its last day.
export function daysIn({ from, to }: DateRange): number {
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return Math.round(ms / DAY_MS);
}
