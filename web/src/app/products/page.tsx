import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductListing } from "@/components/listing/product-listing";
import { ProductListingSkeleton } from "@/components/listing/product-listing-skeleton";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse clothing, bags, home objects and accessories.",
};

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <div className="container-page py-8 lg:py-12">
      {/* Search params are request-time data: the listing streams in behind a skeleton. */}
      <Suspense fallback={<ProductListingSkeleton />}>
        <ProductListing searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
