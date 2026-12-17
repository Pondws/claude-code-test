"use client";

import { ChevronDown } from "lucide-react";

import { useListingNavigation } from "@/components/listing/listing-navigation";
import { SORT_OPTIONS, type ProductSort } from "@/lib/listing";

export function SortSelect() {
  const { query, navigate } = useListingNavigation();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="product-sort" className="shrink-0 text-sm text-muted-foreground">
        Sort by
      </label>
      <div className="relative">
        <select
          id="product-sort"
          value={query.sort}
          onChange={(event) => navigate({ sort: event.target.value as ProductSort })}
          className="h-10 cursor-pointer appearance-none rounded-md border bg-background pr-9 pl-3 text-sm transition-[color,box-shadow] outline-none hover:bg-accent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
