// Rounded to whole hryvnias, for statistics. Use formatPrice for prices and totals.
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
