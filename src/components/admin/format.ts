export const STATUS_COLOR: Record<string, string> = {
  NEW: "#38bdf8",
  CONFIRMED: "#a78bfa",
  SHIPPED: "#f59e0b",
  DONE: "#22c55e",
  CANCELLED: "#ef4444",
};

export const STATUS_LABEL: Record<string, string> = {
  NEW: "Нові",
  CONFIRMED: "Підтверджені",
  SHIPPED: "Відправлені",
  DONE: "Виконані",
  CANCELLED: "Скасовані",
};

export function fmtUah(v: string | number): string {
  const n = typeof v === "number" ? v : Number(v);
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(n);
}

export const fullName = (p: {
  name: string;
  surname: string | null;
  fatherName: string | null;
}) => [p.surname, p.name, p.fatherName].filter(Boolean).join(" ");
