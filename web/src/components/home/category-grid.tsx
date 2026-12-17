import Image from "next/image";
import Link from "next/link";

import { SectionHeader } from "@/components/home/section-header";
import type { Category } from "@/lib/types";

interface CategoryGridProps {
  categories: Category[];
  productCounts: Record<Category["slug"], number>;
}

export function CategoryGrid({ categories, productCounts }: CategoryGridProps) {
  return (
    <section aria-labelledby="categories-heading" className="container-page py-12 lg:py-16">
      <SectionHeader
        id="categories-heading"
        title="Shop by category"
        link={{ label: "View all products", href: "/products" }}
      />
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/products?category=${category.slug}`}
              className="group block rounded-lg focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-medium">{category.name}</h3>
                <span className="text-xs text-muted-foreground">
                  {productCounts[category.slug]} products
                </span>
              </div>
              <p className="mt-1 hidden text-sm text-muted-foreground sm:block">
                {category.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
