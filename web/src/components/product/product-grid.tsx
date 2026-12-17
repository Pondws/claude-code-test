import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  /** Number of leading cards whose images load eagerly. */
  priorityCount?: number;
  /** `full` spans the page; `sidebar` sits next to a filter column. */
  layout?: "full" | "sidebar";
}

export function ProductGrid({ products, priorityCount = 0, layout = "full" }: ProductGridProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:gap-x-6",
        layout === "full" && "lg:grid-cols-4",
      )}
    >
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
