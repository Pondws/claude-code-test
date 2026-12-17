export const CATEGORY_SLUGS = ["clothing", "bags", "home", "accessories"] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariant {
  /** Option name shown to the shopper, e.g. "Color" or "Size". */
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Price in US dollars. */
  price: number;
  /** Original price, set only when the product is on sale. */
  compareAtPrice?: number;
  category: CategorySlug;
  images: ProductImage[];
  variants: ProductVariant[];
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  /** Units sold, used to rank best sellers. */
  salesCount: number;
  /** ISO date the product was added, used to rank new arrivals. */
  createdAt: string;
}
