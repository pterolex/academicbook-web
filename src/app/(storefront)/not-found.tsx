import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-xl">Сторінку не знайдено</h1>
      <p>
        Можливо, книгу вже продано або адреса сторінки змінилася. Спробуйте
        пошук за автором чи назвою або оберіть розділ у тематичному каталозі.
      </p>
      <p>
        <Link href="/">На головну</Link>
      </p>
    </div>
  );
}
