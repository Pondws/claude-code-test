import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** A product is on sale when it has a higher original price. */
export function isOnSale(product: { price: number; compareAtPrice?: number }): boolean {
  return product.compareAtPrice !== undefined && product.compareAtPrice > product.price;
}

export function formatPrice(amount: number): string {
  return currencyFormatter.format(amount);
}
