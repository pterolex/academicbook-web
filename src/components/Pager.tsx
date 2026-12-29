import Link from "next/link";
import { listedPages } from "@/lib/pagination";

const itemClass =
  "flex min-h-11 min-w-11 items-center justify-center border px-2 sm:min-h-8 sm:min-w-8";
const itemStyle = { borderColor: "var(--ab-border)" };

export function Pager({
  page,
  pages,
  hrefFor,
}: {
  page: number;
  pages: number;
  hrefFor: (page: number) => string;
}) {
  if (pages < 2) {
    return null;
  }
  const listed = listedPages(page, pages);

  return (
    <nav aria-label="Сторінки" className="mt-4 flex flex-wrap gap-2 text-sm">
      {listed.map((p, i) => (
        <span className="flex items-center gap-2" key={p}>
          {i > 0 && p - listed[i - 1] > 1 && <span aria-hidden="true">…</span>}
          {p === page ? (
            <span
              aria-current="page"
              className={`${itemClass} font-bold`}
              style={{ ...itemStyle, background: "var(--ab-bg-alt)" }}
            >
              {p}
            </span>
          ) : (
            <Link className={itemClass} href={hrefFor(p)} style={itemStyle}>
              {p}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
