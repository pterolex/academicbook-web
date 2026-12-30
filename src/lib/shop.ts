// Facts about the shop, for page text and for the data Google reads.
export const SHOP = {
  email: "akadem7@iptelecom.net.ua",
  phone: "+38 (099) 386-26-55",
  // The same number for links and structured data.
  phoneE164: "+380993862655",
  street: "вул. Стрітенська, 17",
  // Whole hours; closed on Sunday.
  weekdays: { opens: 10, closes: 19 },
  saturday: { opens: 10, closes: 16 },
} as const;

export const PHONE_HREF = `tel:${SHOP.phoneE164}`;
export const EMAIL_HREF = `mailto:${SHOP.email}`;
