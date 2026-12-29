"use client";
import { useRouter } from "next/navigation";
import type { Book } from "@/lib/api";
import { useCart } from "@/store/cart";

export function AddToCartButton({ book }: { book: Book }) {
  const add = useCart((s) => s.add);
  const inCart = useCart((s) => s.items.some((i) => i.code === book.code));
  const router = useRouter();

  if (book.stock < 1) {
    return (
      <span className="text-[color:var(--ab-muted)] text-sm">
        Немає в наявності
      </span>
    );
  }

  // One button for both states: swapping it for a link would lose the focus.
  return (
    <button
      className={`ab-btn-primary text-sm ${inCart ? "ab-btn-done" : ""}`}
      onClick={() => {
        if (inCart) {
          router.push("/cart");
          return;
        }
        add({
          code: book.code,
          titleUa: book.titleUa,
          titleRu: book.titleRu,
          price: Number(book.price),
          stock: book.stock,
        });
      }}
      type="button"
    >
      {inCart ? "У кошику →" : "У кошик"}
    </button>
  );
}
