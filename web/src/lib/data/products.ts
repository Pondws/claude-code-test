import { categories, products } from "@/lib/data/catalog";
import { PRODUCTS_PER_PAGE, type ListingQuery, type ProductSort } from "@/lib/listing";
import type { Category, Product } from "@/lib/types";
import { isOnSale } from "@/lib/utils";

// Data access functions. They are async so callers do not change when the
// mock catalog is replaced by a real API.

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  return products.filter((product) => product.isFeatured).slice(0, limit);
}

export async function getNewArrivals(limit = 4): Promise<Product[]> {
  return [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export async function getBestSellers(limit = 4): Promise<Product[]> {
  return [...products]
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, limit);
}

export async function getProductCountByCategory(): Promise<
  Record<Category["slug"], number>
> {
  const counts: Record<Category["slug"], number> = {
    clothing: 0,
    bags: 0,
    home: 0,
    accessories: 0,
  };
  for (const product of products) counts[product.category] += 1;
  return counts;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  /** The page actually returned; requests past the end get the last page. */
  page: number;
  pageCount: number;
}

const categoryNames = new Map(categories.map((category) => [category.slug, category.name]));

function matchesSearch(product: Product, q: string): boolean {
  if (!q) return true;
  const haystack = [product.name, product.description, categoryNames.get(product.category) ?? ""]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((term) => haystack.includes(term));
}

const comparators: Record<ProductSort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.salesCount - a.salesCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "best-selling": (a, b) => b.salesCount - a.salesCount,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export async function getProducts(query: ListingQuery): Promise<ProductListResult> {
  const filtered = products.filter(
    (product) =>
      matchesSearch(product, query.q) &&
      (query.categories.length === 0 || query.categories.includes(product.category)) &&
      (query.minPrice === undefined || product.price >= query.minPrice) &&
      (query.maxPrice === undefined || product.price < query.maxPrice) &&
      (!query.onSale || isOnSale(product)),
  );

  const sorted = filtered.sort(comparators[query.sort]);
  const pageCount = Math.max(1, Math.ceil(sorted.length / PRODUCTS_PER_PAGE));
  const page = Math.min(query.page, pageCount);
  const start = (page - 1) * PRODUCTS_PER_PAGE;

  return {
    items: sorted.slice(start, start + PRODUCTS_PER_PAGE),
    total: sorted.length,
    page,
    pageCount,
  };
}
