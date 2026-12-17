import { cn, formatPrice, isOnSale } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
}

export function ProductPrice({ price, compareAtPrice, className }: ProductPriceProps) {
  const onSale = isOnSale({ price, compareAtPrice });

  return (
    <p className={cn("flex items-baseline gap-2 text-sm", className)}>
      <span className={cn("font-medium", onSale && "text-sale")}>
        {onSale && <span className="sr-only">Sale price </span>}
        {formatPrice(price)}
      </span>
      {onSale && compareAtPrice !== undefined && (
        <s className="text-muted-foreground">
          <span className="sr-only">Original price </span>
          {formatPrice(compareAtPrice)}
        </s>
      )}
    </p>
  );
}
