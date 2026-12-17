"use client";

import { useListingNavigation } from "@/components/listing/listing-navigation";
import { PRICE_RANGES } from "@/lib/listing";
import type { Category } from "@/lib/types";

const inputClass =
  "size-4 shrink-0 cursor-pointer accent-primary rounded-sm focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";
const optionClass =
  "flex cursor-pointer items-center gap-3 rounded-md py-1.5 text-sm transition-colors hover:text-foreground";

interface FilterPanelProps {
  categories: Pick<Category, "slug" | "name">[];
  /** Prefix for input ids so the panel can render twice (sidebar and mobile sheet). */
  idPrefix: string;
}

export function FilterPanel({ categories, idPrefix }: FilterPanelProps) {
  const { query, navigate } = useListingNavigation();

  function toggleCategory(slug: Category["slug"], checked: boolean) {
    const next = checked
      ? [...query.categories, slug]
      : query.categories.filter((selected) => selected !== slug);
    navigate({ categories: next });
  }

  const selectedRangeIndex = PRICE_RANGES.findIndex(
    (range) => range.min === query.minPrice && range.max === query.maxPrice,
  );
  const anyPrice = query.minPrice === undefined && query.maxPrice === undefined;

  return (
    <div className="flex flex-col gap-8">
      <fieldset>
        <legend className="mb-3 text-sm font-medium">Category</legend>
        <div className="flex flex-col">
          {categories.map((category) => {
            const id = `${idPrefix}-category-${category.slug}`;
            const checked = query.categories.includes(category.slug);
            return (
              <label key={category.slug} htmlFor={id} className={optionClass}>
                <input
                  id={id}
                  type="checkbox"
                  className={inputClass}
                  checked={checked}
                  onChange={(event) => toggleCategory(category.slug, event.target.checked)}
                />
                <span className={checked ? "text-foreground" : "text-muted-foreground"}>
                  {category.name}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Price</legend>
        <div className="flex flex-col">
          <label htmlFor={`${idPrefix}-price-any`} className={optionClass}>
            <input
              id={`${idPrefix}-price-any`}
              type="radio"
              name={`${idPrefix}-price`}
              className={inputClass}
              checked={anyPrice}
              onChange={() => navigate({ minPrice: undefined, maxPrice: undefined })}
            />
            <span className={anyPrice ? "text-foreground" : "text-muted-foreground"}>
              Any price
            </span>
          </label>
          {PRICE_RANGES.map((range, index) => {
            const id = `${idPrefix}-price-${index}`;
            const checked = index === selectedRangeIndex;
            return (
              <label key={range.label} htmlFor={id} className={optionClass}>
                <input
                  id={id}
                  type="radio"
                  name={`${idPrefix}-price`}
                  className={inputClass}
                  checked={checked}
                  onChange={() => navigate({ minPrice: range.min, maxPrice: range.max })}
                />
                <span className={checked ? "text-foreground" : "text-muted-foreground"}>
                  {range.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Offers</legend>
        <label htmlFor={`${idPrefix}-on-sale`} className={optionClass}>
          <input
            id={`${idPrefix}-on-sale`}
            type="checkbox"
            className={inputClass}
            checked={query.onSale}
            onChange={(event) => navigate({ onSale: event.target.checked })}
          />
          <span className={query.onSale ? "text-foreground" : "text-muted-foreground"}>
            On sale
          </span>
        </label>
      </fieldset>
    </div>
  );
}
