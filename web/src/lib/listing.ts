import { CATEGORY_SLUGS, type CategorySlug } from "@/lib/types";

// Product listing state lives in the URL. This module parses and serializes it
// and is shared by Server Components (reading) and Client Components (writing).

export const PRODUCTS_PER_PAGE = 9;

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best selling" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type ProductSort = (typeof SORT_OPTIONS)[number]["value"];

export const DEFAULT_SORT: ProductSort = "featured";

/** Preset price ranges. `min` is inclusive, `max` is exclusive. */
export const PRICE_RANGES = [
  { label: "Under $50", min: undefined, max: 50 },
  { label: "$50 – $99", min: 50, max: 100 },
  { label: "$100 – $149", min: 100, max: 150 },
  { label: "$150 & up", min: 150, max: undefined },
] as const satisfies readonly { label: string; min?: number; max?: number }[];

export interface ListingQuery {
  q: string;
  categories: CategorySlug[];
  minPrice?: number;
  maxPrice?: number;
  onSale: boolean;
  sort: ProductSort;
  page: number;
}

export type RawSearchParams = Record<string, string | string[] | undefined>;

const MAX_QUERY_LENGTH = 100;
const categorySlugs = new Set<string>(CATEGORY_SLUGS);
const sortValues = new Set<string>(SORT_OPTIONS.map((option) => option.value));

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePrice(value: string | undefined): number | undefined {
  if (value === undefined || value === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

function isCategorySlug(value: string): value is CategorySlug {
  return categorySlugs.has(value);
}

function isProductSort(value: string): value is ProductSort {
  return sortValues.has(value);
}

/** Turns raw search params into a valid query; unknown or bad values fall back to defaults. */
export function parseListingQuery(params: RawSearchParams): ListingQuery {
  const q = (first(params.q) ?? "").trim().slice(0, MAX_QUERY_LENGTH);

  const rawCategories = [params.category]
    .flat()
    .flatMap((value) => (value ?? "").split(","))
    .map((value) => value.trim());
  const selectedCategories = [...new Set(rawCategories.filter(isCategorySlug))];

  const sort = first(params.sort) ?? "";
  const page = Number.parseInt(first(params.page) ?? "", 10);

  return {
    q,
    categories: selectedCategories,
    minPrice: parsePrice(first(params.minPrice)),
    maxPrice: parsePrice(first(params.maxPrice)),
    onSale: first(params.onSale) === "true",
    sort: isProductSort(sort) ? sort : DEFAULT_SORT,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

/** Builds a /products URL, leaving out default values to keep URLs short. */
export function buildListingHref(query: ListingQuery): string {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.categories.length > 0) params.set("category", query.categories.join(","));
  if (query.minPrice !== undefined) params.set("minPrice", String(query.minPrice));
  if (query.maxPrice !== undefined) params.set("maxPrice", String(query.maxPrice));
  if (query.onSale) params.set("onSale", "true");
  if (query.sort !== DEFAULT_SORT) params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));

  const search = params.toString();
  return search ? `/products?${search}` : "/products";
}

/** Applies changes to a query. Any change other than `page` returns to page 1. */
export function updateListingQuery(
  query: ListingQuery,
  updates: Partial<ListingQuery>,
): ListingQuery {
  return { ...query, page: 1, ...updates };
}

/** The listing URL with every filter removed; the sort order is kept. */
export function buildClearFiltersHref(query: ListingQuery): string {
  return buildListingHref(
    updateListingQuery(query, {
      q: "",
      categories: [],
      minPrice: undefined,
      maxPrice: undefined,
      onSale: false,
    }),
  );
}

export function formatPriceRange(min?: number, max?: number): string {
  const preset = PRICE_RANGES.find((range) => range.min === min && range.max === max);
  if (preset) return preset.label;
  if (min !== undefined && max !== undefined) return `$${min} – $${max}`;
  if (min !== undefined) return `$${min} & up`;
  return `Under $${max}`;
}
