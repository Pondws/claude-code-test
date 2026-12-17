import { Skeleton } from "@/components/ui/skeleton";
import { PRODUCTS_PER_PAGE } from "@/lib/listing";

/** Placeholder shown while the listing streams in. Mirrors ProductListing's layout. */
export function ProductListingSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="mt-4 h-9 w-48" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_1fr]">
        <div className="hidden flex-col gap-3 lg:flex">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="h-5 w-32" />
          ))}
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 flex-1 basis-64" />
            <Skeleton className="h-10 w-48" />
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:gap-x-6">
            {Array.from({ length: PRODUCTS_PER_PAGE }, (_, i) => (
              <li key={i} className="flex flex-col gap-3">
                <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="sr-only">Loading products…</span>
    </div>
  );
}
