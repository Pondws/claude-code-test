# Sitemap

| Route | Page | Status |
| --- | --- | --- |
| `/` | Home | Done |
| `/products` | Product listing | Planned |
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

Links from the header, Home and footer already use these, so the listing page must support them:

| Parameter | Values | Example |
| --- | --- | --- |
| `category` | `clothing`, `bags`, `home`, `accessories` | `/products?category=bags` |
| `sort` | `newest`, `best-selling` (plus price sorts to be added) | `/products?sort=newest` |
| `onSale` | `true` | `/products?onSale=true` |
