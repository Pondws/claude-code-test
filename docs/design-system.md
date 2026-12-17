# Design System

Style: **minimal and clean**. Warm neutrals, generous whitespace, one accent reserved for sale prices.

## Tokens

Defined as CSS variables in `web/src/app/globals.css` (shadcn/ui convention) and exposed as Tailwind colors.

| Token | Use |
| --- | --- |
| `background` / `foreground` | Page surface and body text |
| `primary` / `primary-foreground` | Near-black primary buttons, promo banner |
| `secondary`, `muted`, `accent` | Stone surfaces: image backdrops, strips, hover fills |
| `muted-foreground` | Secondary text, descriptions, nav links at rest |
| `border`, `input`, `ring` | Hairlines, inputs, focus rings |
| `sale` | Sale price text and "Sale" badge only |
| `destructive` | Errors and destructive actions |

Radius: `--radius` 0.625rem (cards `rounded-lg`, hero and banners `rounded-xl`).

## Typography

Geist Sans (via `next/font`). Headings `font-semibold tracking-tight`:

- Page hero: `text-4xl` → `sm:text-5xl` → `lg:text-6xl`
- Section heading: `text-2xl sm:text-3xl`
- Body: `text-sm`/`text-base`; supporting text in `text-muted-foreground`
- Eyebrows: `text-sm font-medium uppercase tracking-wide text-muted-foreground`

## Layout

- `container-page` utility: `max-w-7xl`, padding `px-4 sm:px-6 lg:px-8`.
- Section rhythm: `py-12 lg:py-16`.
- Product grid: 2 columns → `sm:` 3 → `lg:` 4 (`layout="full"`), or 3 at most beside the listing sidebar (`layout="sidebar"`).
- Listing: `14rem` filter sidebar from `lg:`; filters move into a left sheet below that.
- Product images 4:5, category images 1:1, hero 6:5.

## Interaction

- Hover: links go from muted to foreground; images scale to 1.03 over 500 ms.
- Focus: `focus-visible:ring-[3px] ring-ring/50` on every interactive element.
- No heavy shadows; separation comes from borders and surface tints.

## Components

| Component | Path |
| --- | --- |
| Button, Badge, Sheet, Skeleton (shadcn/ui) | `web/src/components/ui/` |
| Breadcrumb, Pagination | `web/src/components/` |
| ProductListing, FilterPanel, MobileFilters, SearchInput, SortSelect, ActiveFilters, ListingEmptyState, ProductListingSkeleton | `web/src/components/listing/` |
| SiteHeader, MobileNav, SiteFooter | `web/src/components/layout/` |
| ProductCard, ProductGrid, ProductPrice | `web/src/components/product/` |
| Hero, BenefitsStrip, CategoryGrid, ProductSection, PromoBanner, SectionHeader | `web/src/components/home/` |

## Form controls

Search and sort use native `<input>` and `<select>` styled to match buttons (`h-10`, `border`, `rounded-md`, same focus ring). Filters use native checkboxes and radios with `accent-primary`: they are accessible and need no extra JavaScript.

## Imagery

Product images are generated, flat SVG illustrations (`web/scripts/generate-product-images.mjs`) so the demo has no third-party image dependencies. Swap them for photography by changing image paths in the catalog.
