# Sitemap

| Route | Page | Status |
| --- | --- | --- |
| `/` | Home | Done |
| `/products` | Product listing | Done |
| `/products/[slug]` | Product detail | Planned |
| `/cart` | Shopping cart | Planned |
| `/checkout` | Checkout | Planned |
| `/login` | Sign in | Planned |
| `/register` | Create account | Planned |
| `/account/orders` | Order history | Planned |
| `/account/orders/[id]` | Order details | Planned |
| `/account/profile` | User profile | Planned |

Routes that don't exist yet render the shared 404 page (`web/src/app/not-found.tsx`).

## Product listing query parameters

All listing state lives in the URL, parsed and serialized by `web/src/lib/listing.ts`. Invalid values fall back to defaults; defaults are left out of generated URLs.

| Parameter | Values | Default | Example |
| --- | --- | --- | --- |
| `q` | Search text (max 100 chars); every word must match name, description or category | none | `/products?q=wool` |
| `category` | `clothing`, `bags`, `home`, `accessories`; comma-separated for several | all | `/products?category=bags,home` |
| `minPrice` / `maxPrice` | Numbers; `minPrice` inclusive, `maxPrice` exclusive | none | `/products?minPrice=50&maxPrice=100` |
| `onSale` | `true` | off | `/products?onSale=true` |
| `sort` | `featured`, `newest`, `best-selling`, `price-asc`, `price-desc` | `featured` | `/products?sort=price-asc` |
| `page` | Integer ≥ 1; past the end shows the last page | `1` | `/products?page=2` |

Changing any filter, the search or the sort returns to page 1.
