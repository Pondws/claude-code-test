import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  pageCount: number;
  /** Returns the URL for a page number. */
  hrefForPage: (page: number) => string;
}

type PageItem = number | "ellipsis-start" | "ellipsis-end";

/** First, last, current and its neighbours; gaps become ellipses. */
function getPageItems(page: number, pageCount: number): PageItem[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);

  const items: PageItem[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);
  if (start > 2) items.push("ellipsis-start");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < pageCount - 1) items.push("ellipsis-end");
  items.push(pageCount);
  return items;
}

const itemClass =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md px-3 text-sm transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none";

export function Pagination({ page, pageCount, hrefForPage }: PaginationProps) {
  if (pageCount <= 1) return null;

  const hasPrevious = page > 1;
  const hasNext = page < pageCount;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      {hasPrevious ? (
        <Link href={hrefForPage(page - 1)} className={cn(itemClass, "hover:bg-accent")}>
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
          <span className="sr-only sm:hidden">Previous page</span>
        </Link>
      ) : (
        <span className={cn(itemClass, "pointer-events-none opacity-40")} aria-hidden="true">
          <ChevronLeft className="size-4" />
          <span className="hidden sm:inline">Previous</span>
        </span>
      )}

      <ul className="flex items-center gap-1">
        {getPageItems(page, pageCount).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <Link
                href={hrefForPage(item)}
                aria-current={item === page ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={cn(
                  itemClass,
                  "px-0",
                  item === page ? "border bg-background font-medium" : "hover:bg-accent",
                )}
              >
                {item}
              </Link>
            </li>
          ) : (
            <li key={item} className="px-1 text-muted-foreground" aria-hidden="true">
              …
            </li>
          ),
        )}
      </ul>

      {hasNext ? (
        <Link href={hrefForPage(page + 1)} className={cn(itemClass, "hover:bg-accent")}>
          <span className="hidden sm:inline">Next</span>
          <span className="sr-only sm:hidden">Next page</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(itemClass, "pointer-events-none opacity-40")} aria-hidden="true">
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
