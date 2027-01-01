// The shop's name and contact: change them here.
export const BRAND = {
  name: "নিত্যায়ন",
  nameEn: "Nityayon",
  tagline: "নিত্য প্রয়োজনে, নিত্যায়ন",
  headline: "আলো, সময় ও প্রযুক্তির বিশ্বস্ত ঠিকানা।",
  intro: "লাইটিং, ইলেকট্রনিকস ও দৈনন্দিন প্রয়োজনীয় পণ্য — ক্যাশ অন ডেলিভারিতে, সারা বাংলাদেশে পৌঁছে যায়।",
  description:
    "নিত্যায়ন থেকে কিনুন রিচার্জেবল LED টেবিল ল্যাম্প ও নিত্যপ্রয়োজনীয় পণ্য — সারা বাংলাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি, ৭ দিনের রিটার্ন সুবিধা।",
  phone: "01723502740",
  phoneIntl: "+8801723502740",
} as const;

// The same numbers as the API, which has the last word on the price.
export const DELIVERY = { sameday: 70, nationwide: 120 } as const;

export const telUrl = `tel:${BRAND.phoneIntl}`;
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${BRAND.phoneIntl.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export interface OrderSummary {
  ref: string;
  name: string;
  phone: string;
  address: string;
  area: string;
  lines: { name: string; variant?: string; quantity: number; price: number }[];
  delivery: number;
  total: number;
}

export function orderWhatsAppUrl(o: OrderSummary) {
  return whatsappUrl(
    [
      `নতুন অর্ডার — ${BRAND.name}`,
      `Order ID: ${o.ref}`,
      "",
      ...o.lines.map((l) => `• ${l.name}${l.variant ? ` (${l.variant})` : ""} × ${l.quantity} = ৳${l.price * l.quantity}`),
      "",
      `ডেলিভারি চার্জ: ৳${o.delivery}`,
      `সর্বমোট: ৳${o.total} (ক্যাশ অন ডেলিভারি)`,
      "",
      `নাম: ${o.name}`,
      `মোবাইল: ${o.phone}`,
      `ঠিকানা: ${o.address}`,
      `এলাকা: ${o.area}`,
    ].join("\n"),
  );
}
