import { categories, products } from "@/lib/data/catalog";
import type { Category, Product } from "@/lib/types";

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
