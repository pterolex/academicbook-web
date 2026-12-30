import { type CartItem, isShort } from "@/store/cart";

// Says that the cart has more copies of a book than the shop. Shows nothing when
// there are enough.
export function StockNotice({ item }: { item: CartItem }) {
  if (!isShort(item)) {
    return null;
  }
  return (
    <p className="text-red-600 text-xs" role="status">
      {item.stock > 0
        ? `Залишилось примірників: ${item.stock}. Зменште кількість.`
        : "Немає в наявності. Видаліть книгу з кошика."}
    </p>
  );
}
