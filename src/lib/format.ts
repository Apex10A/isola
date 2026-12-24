import { brand } from "@/config/brand";

const number = new Intl.NumberFormat(brand.currency.locale, { maximumFractionDigits: 0 });

/** "From ₦45,000", or "From ₦[PRICE]" while the owner has not supplied a price. */
export function formatFromPrice(price: number | null): string {
  return `From ${formatPrice(price)}`;
}

export function formatPrice(price: number | null): string {
  return `${brand.currency.symbol}${price === null ? "[PRICE]" : number.format(price)}`;
}
