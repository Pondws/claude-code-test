import Link from "next/link";
import { X } from "lucide-react";

import {
  buildClearFiltersHref,
  buildListingHref,
  formatPriceRange,
  updateListingQuery,
  type ListingQuery,
} from "@/lib/listing";
import type { Category } from "@/lib/types";

interface ActiveFiltersProps {
  query: ListingQuery;
  categories: Pick<Category, "slug" | "name">[];
}

interface Chip {
  label: string;
  href: string;
}

function getChips(query: ListingQuery, categories: ActiveFiltersProps["categories"]): Chip[] {
  const chips: Chip[] = [];
  const href = (updates: Partial<ListingQuery>) =>
    buildListingHref(updateListingQuery(query, updates));

  if (query.q) chips.push({ label: `“${query.q}”`, href: href({ q: "" }) });

  for (const slug of query.categories) {
    const name = categories.find((category) => category.slug === slug)?.name ?? slug;
    chips.push({
      label: name,
      href: href({ categories: query.categories.filter((selected) => selected !== slug) }),
    });
  }

  if (query.minPrice !== undefined || query.maxPrice !== undefined) {
    chips.push({
      label: formatPriceRange(query.minPrice, query.maxPrice),
      href: href({ minPrice: undefined, maxPrice: undefined }),
    });
  }

  if (query.onSale) chips.push({ label: "On sale", href: href({ onSale: false }) });

  return chips;
}

export function ActiveFilters({ query, categories }: ActiveFiltersProps) {
  const chips = getChips(query, categories);
  if (chips.length === 0) return null;

  const clearAllHref = buildClearFiltersHref(query);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <h2 className="sr-only">Active filters</h2>
      <ul className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.label}>
            <Link
              href={chip.href}
              scroll={false}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border bg-secondary pr-2.5 pl-3 text-sm transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {chip.label}
              <X className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span className="sr-only">(remove filter)</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={clearAllHref}
        scroll={false}
        className="ml-1 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Clear all
      </Link>
    </div>
  );
}
