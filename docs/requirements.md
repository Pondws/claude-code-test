# Requirements

The full feature list per page lives in `CLAUDE.md` (section 4). This file records the decisions made while implementing it.

## Functional

- **Home**: hero, store benefits, featured products, categories (with product counts), new arrivals, promotional banner, best sellers.
- **Product listing**: grid, search, category and price filters, sorting, pagination. Filters live in the URL query string so results are shareable (see `sitemap.md`).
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
- Server Components by default; client JavaScript only for interactivity (currently only the mobile menu).
- Images through `next/image`.
