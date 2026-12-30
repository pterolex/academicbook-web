import type { ReactNode } from "react";

const buttonClass = "border px-3 py-1 disabled:opacity-40";
const buttonStyle = { borderColor: "var(--ab-border)" };

export function PageButtons({
  page,
  hasNext,
  onPage,
  previousLabel = "Назад",
  nextLabel = "Вперед",
  children,
}: {
  page: number;
  hasNext: boolean;
  onPage: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
  // Text between the buttons, such as the page number.
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <button
        className={buttonClass}
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
        style={buttonStyle}
        type="button"
      >
        ← {previousLabel}
      </button>
      <span>{children}</span>
      <button
        className={buttonClass}
        disabled={!hasNext}
        onClick={() => onPage(page + 1)}
        style={buttonStyle}
        type="button"
      >
        {nextLabel} →
      </button>
    </div>
  );
}
