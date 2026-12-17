"use client";

import { SlidersHorizontal } from "lucide-react";

import { FilterPanel } from "@/components/listing/filter-panel";
import { useListingNavigation } from "@/components/listing/listing-navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Category } from "@/lib/types";

interface MobileFiltersProps {
  categories: Pick<Category, "slug" | "name">[];
  activeCount: number;
  total: number;
}

export function MobileFilters({ categories, activeCount, total }: MobileFiltersProps) {
  const { isPending } = useListingNavigation();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="h-10 lg:hidden">
          <SlidersHorizontal />
          Filters
          {activeCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
              {activeCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader className="border-b">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription className="sr-only">
            Filter products by category, price and offers.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4">
          <FilterPanel categories={categories} idPrefix="mobile" />
        </div>
        <div className="border-t p-4">
          <SheetClose asChild>
            <Button className="w-full" size="lg" disabled={isPending}>
              {isPending ? "Updating…" : `Show ${total} ${total === 1 ? "product" : "products"}`}
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
