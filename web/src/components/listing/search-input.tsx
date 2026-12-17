"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

import { useListingNavigation } from "@/components/listing/listing-navigation";

const DEBOUNCE_MS = 350;

export function SearchInput() {
  const { query, navigate } = useListingNavigation();
  const [value, setValue] = useState(query.q);
  const [syncedQ, setSyncedQ] = useState(query.q);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Follow URL changes made elsewhere (e.g. "Clear all") without
  // resetting what the user is typing.
  if (query.q !== syncedQ) {
    setSyncedQ(query.q);
    setValue(query.q);
  }

  useEffect(() => () => clearTimeout(timeout.current), []);

  function submit(next: string) {
    clearTimeout(timeout.current);
    if (next.trim() !== query.q) navigate({ q: next.trim() }, { replace: true });
  }

  function handleChange(next: string) {
    setValue(next);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => submit(next), DEBOUNCE_MS);
  }

  return (
    <form
      role="search"
      className="relative w-full"
      onSubmit={(event) => {
        event.preventDefault();
        submit(value);
      }}
    >
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Search products"
        autoComplete="off"
        maxLength={100}
        className="h-10 w-full rounded-md border bg-background pr-9 pl-9 text-sm transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            setValue("");
            submit("");
          }}
          className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          aria-label="Clear search"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}
