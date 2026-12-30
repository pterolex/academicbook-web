import { Fragment } from "react";
import type { Book } from "@/lib/api";
import { bindingName } from "@/lib/book";

// Facts about the edition. Leaves out the ones the catalogue does not have.
export function BookDetails({ book }: { book: Book }) {
  const details = [
    { term: "Видавництво", value: book.publisher },
    { term: "Місто", value: book.city },
    { term: "Рік", value: book.year },
    { term: "Сторінок", value: book.pages },
    { term: "Обкладинка", value: book.binding && bindingName(book.binding) },
    { term: "Код", value: book.code },
    { term: "Примітки", value: book.notes },
  ].filter(({ value }) => value);

  return (
    <dl
      className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 rounded-sm border p-3 text-sm"
      style={{
        borderColor: "var(--ab-border)",
        background: "var(--ab-paper)",
      }}
    >
      {details.map(({ term, value }) => (
        <Fragment key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
