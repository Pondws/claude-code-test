# Project Overview

**Aurel** is a portfolio e-commerce storefront for everyday goods: clothing, bags, home objects and accessories.

## Goals

- A complete, realistic shopping journey: browse, search, filter, product detail, cart, checkout, account.
- A minimal, clean, consistent UI that works on mobile, tablet and desktop.
- Maintainable, typed code that can move from mock data to a real API without UI rewrites.

## Repository layout

| Path | What it is |
| --- | --- |
| `web/` | The storefront: Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Lucide |
| `src/`, `prisma/`, `tests/` | The existing authentication API (Express, Prisma, PostgreSQL) |
| `docs/` | Product and engineering documentation (this folder) |

The storefront uses a mock catalog for now (`web/src/lib/data/catalog.ts`). Login and registration will be wired to the auth API in this repository when those pages are built.

## Status

| Area | Status |
| --- | --- |
| Foundation (tokens, layout, header, footer, 404) | Done |
| Home | Done |
| Product listing | Planned |
| Product detail | Planned |
| Cart | Planned |
| Checkout | Planned |
| Login / Register | Planned |
| Order history | Planned |
| User profile | Planned |
