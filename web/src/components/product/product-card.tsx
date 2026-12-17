import Image from "next/image";
import Link from "next/link";

import { ProductPrice } from "@/components/product/product-price";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  /** Set on above-the-fold cards so the image loads eagerly. */
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const image = product.images[0];
  const soldOut = product.stock === 0;
  const onSale =
    product.compareAtPrice !== undefined && product.compareAtPrice > product.price;

  return (
    <article className="group relative flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {soldOut ? (
            <Badge variant="secondary">Sold out</Badge>
          ) : (
            onSale && <Badge variant="sale">Sale</Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-medium">
          <Link
            href={`/products/${product.slug}`}
            className="rounded-sm after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
          >
            {product.name}
          </Link>
        </h3>
        <ProductPrice price={product.price} compareAtPrice={product.compareAtPrice} />
      </div>
    </article>
  );
}
