"use client";

import { createContext, use, useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";

import { buildListingHref, updateListingQuery, type ListingQuery } from "@/lib/listing";
import { cn } from "@/lib/utils";

interface ListingNavigation {
  /** The query the controls show: updated immediately, before the new results arrive. */
  query: ListingQuery;
  /** True while the results for a new query are loading. */
  isPending: boolean;
  /** Updates the URL with the changes. Filter changes return to page 1. */
  navigate: (updates: Partial<ListingQuery>, options?: { replace?: boolean }) => void;
}

const ListingNavigationContext = createContext<ListingNavigation | null>(null);

export function ListingNavigationProvider({
  query,
  children,
}: {
  query: ListingQuery;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticQuery, setOptimisticQuery] = useOptimistic(query);

  function navigate(updates: Partial<ListingQuery>, options?: { replace?: boolean }) {
    // Build from the optimistic query so quick successive changes combine.
    const nextQuery = updateListingQuery(optimisticQuery, updates);
    const href = buildListingHref(nextQuery);
    startTransition(() => {
      setOptimisticQuery(nextQuery);
      if (options?.replace) router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    });
  }

  return (
    <ListingNavigationContext value={{ query: optimisticQuery, isPending, navigate }}>
      {children}
    </ListingNavigationContext>
  );
}

export function useListingNavigation(): ListingNavigation {
  const context = use(ListingNavigationContext);
  if (!context) {
    throw new Error("useListingNavigation must be used inside ListingNavigationProvider");
  }
  return context;
}

/** Wraps server-rendered results and dims them while new results load. */
export function ListingResultsRegion({ children }: { children: React.ReactNode }) {
  const { isPending } = useListingNavigation();

  return (
    <div
      aria-busy={isPending}
      className={cn("transition-opacity duration-200", isPending && "opacity-50")}
    >
      {children}
    </div>
  );
}
