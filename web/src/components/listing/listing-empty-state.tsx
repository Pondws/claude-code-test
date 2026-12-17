import Link from "next/link";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ListingEmptyStateProps {
  query: string;
  clearFiltersHref: string;
}

export function ListingEmptyState({ query, clearFiltersHref }: ListingEmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed px-6 py-16 text-center">
      <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
      <h2 className="mt-4 text-lg font-medium">No products found</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {query
          ? `Nothing matches “${query}” with the current filters. Try a different word or remove a filter.`
          : "No products match these filters. Try removing one or two."}
      </p>
      <Button asChild variant="outline" className="mt-6">
        <Link href={clearFiltersHref}>Clear all filters</Link>
      </Button>
    </div>
  );
}
