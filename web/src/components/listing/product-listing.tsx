import { Breadcrumb, type BreadcrumbItem } from "@/components/breadcrumb";
import { ActiveFilters } from "@/components/listing/active-filters";
import { FilterPanel } from "@/components/listing/filter-panel";
import { ListingEmptyState } from "@/components/listing/listing-empty-state";
import {
  ListingNavigationProvider,
  ListingResultsRegion,
} from "@/components/listing/listing-navigation";
import { MobileFilters } from "@/components/listing/mobile-filters";
import { SearchInput } from "@/components/listing/search-input";
import { SortSelect } from "@/components/listing/sort-select";
import { Pagination } from "@/components/pagination";
import { ProductGrid } from "@/components/product/product-grid";
import { getCategories, getProducts } from "@/lib/data/products";
import {
  buildClearFiltersHref,
  buildListingHref,
  parseListingQuery,
  PRODUCTS_PER_PAGE,
  type RawSearchParams,
} from "@/lib/listing";

export async function ProductListing({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const query = parseListingQuery(await searchParams);
  const [result, allCategories] = await Promise.all([getProducts(query), getCategories()]);
  const categories = allCategories.map(({ slug, name }) => ({ slug, name }));

  // A single selected category becomes the page title.
  const singleCategory =
    query.categories.length === 1
      ? categories.find((category) => category.slug === query.categories[0])
      : undefined;
  const title = singleCategory?.name ?? "Shop all";

  const breadcrumb: BreadcrumbItem[] = singleCategory
    ? [{ label: "Home", href: "/" }, { label: "Shop", href: "/products" }, { label: title }]
    : [{ label: "Home", href: "/" }, { label: "Shop" }];

  const activeFilterCount =
    query.categories.length +
    (query.minPrice !== undefined || query.maxPrice !== undefined ? 1 : 0) +
    (query.onSale ? 1 : 0);

  const firstShown = (result.page - 1) * PRODUCTS_PER_PAGE + 1;
  const lastShown = firstShown + result.items.length - 1;
  const summary =
    result.total === 0
      ? "0 products"
      : result.pageCount > 1
        ? `Showing ${firstShown}–${lastShown} of ${result.total} products`
        : `${result.total} ${result.total === 1 ? "product" : "products"}`;

  return (
    <ListingNavigationProvider query={query}>
      <Breadcrumb items={breadcrumb} />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_1fr]">
        <aside aria-label="Filters" className="hidden lg:block">
          <h2 className="sr-only">Filters</h2>
          <div className="sticky top-24">
            <FilterPanel categories={categories} idPrefix="desktop" />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1 basis-64">
              <SearchInput />
            </div>
            <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
              <MobileFilters
                categories={categories}
                activeCount={activeFilterCount}
                total={result.total}
              />
              <SortSelect />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <ActiveFilters query={query} categories={categories} />
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {summary}
            </p>
          </div>

          <ListingResultsRegion>
            <h2 className="sr-only">Products</h2>
            <div className="mt-6">
              {result.total === 0 ? (
                <ListingEmptyState query={query.q} clearFiltersHref={buildClearFiltersHref(query)} />
              ) : (
                <ProductGrid products={result.items} priorityCount={3} layout="sidebar" />
              )}
            </div>

            <div className="mt-12">
              <Pagination
                page={result.page}
                pageCount={result.pageCount}
                hrefForPage={(page) => buildListingHref({ ...query, page })}
              />
            </div>
          </ListingResultsRegion>
        </div>
      </div>
    </ListingNavigationProvider>
  );
}
