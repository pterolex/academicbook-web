const NO_KOPIYKAS = /\.00$/;

// A price or a total: "250 ₴", or "250.50 ₴" when it is not whole.
export const formatPrice = (value: string | number): string =>
  `${Number(value).toFixed(2).replace(NO_KOPIYKAS, "")} ₴`;
