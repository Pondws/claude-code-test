# Requirements

The full feature list per page lives in `CLAUDE.md` (section 4). This file records the decisions made while implementing it.

## Functional

- **Home**: hero, store benefits, featured products, categories (with product counts), new arrivals, promotional banner, best sellers.
- **Product listing**: 9 products per page; search (debounced while typing, Enter applies at once); multi-select categories; preset price ranges; "On sale"; five sort options; numbered pagination. All state is in the URL (see `sitemap.md`), so results are shareable and the back button works.
  - Active filters show as removable chips with "Clear all" (keeps the sort order).
  - A single selected category becomes the page title and breadcrumb.
  - Desktop shows filters in a sidebar; mobile opens them in a sheet with a "Show N products" button and a count of active filters.
  - Controls update instantly (optimistic state) while results load; the results dim until they arrive.
  - Empty state explains why there are no results and offers to clear filters. A skeleton shows while the page first streams in.
- **Product detail**: gallery, name, price (with sale price), description, variants, quantity, stock state, add to cart, related products.
- **Cart**: item list, quantity update, remove, subtotal/total, continue shopping, checkout.
- **Checkout**: customer info, shipping address, delivery method, order summary, payment method, validation, place order.
- **Auth**: login and registration with validation, password visibility toggle and clear feedback.
- **Account**: order history (status, date, total, details) and profile (personal info, addresses, settings).

## Product rules (mock catalog)

- Prices are in USD. A product is **on sale** when `compareAtPrice > price`.
- A product is **sold out** when `stock === 0`; sold-out products show a "Sold out" badge instead of "Sale".
- **New arrivals** are sorted by `createdAt` (newest first); **best sellers** by `salesCount`.

## Non-functional

- Mobile-first responsive layout, no horizontal overflow.
- WCAG-minded: semantic landmarks, skip link, labelled icon buttons, visible focus rings, keyboard-operable menus.
- Server Components by default; client JavaScript only for interactivity (mobile menu, listing search, sort and filters).
- Images through `next/image`.
