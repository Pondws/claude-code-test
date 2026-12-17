import { SectionHeader } from "@/components/home/section-header";
import { ProductGrid } from "@/components/product/product-grid";
import type { Product } from "@/lib/types";

interface ProductSectionProps {
  id: string;
  title: string;
  description?: string;
  link: { label: string; href: string };
  products: Product[];
}

export function ProductSection({ id, title, description, link, products }: ProductSectionProps) {
  if (products.length === 0) return null;

  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="container-page scroll-mt-20 py-12 lg:py-16">
      <SectionHeader id={headingId} title={title} description={description} link={link} />
      <ProductGrid products={products} />
    </section>
  );
}
