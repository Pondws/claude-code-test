# Architecture

## Stack

Next.js 16 (App Router, Turbopack, Cache Components enabled), React 19, TypeScript (strict), Tailwind CSS 4, shadcn/ui on Radix primitives, Lucide icons. npm (lockfile in `web/`).

> Next.js 16 differs from older versions. Check `web/node_modules/next/dist/docs/` before using a Next API (see `web/AGENTS.md`).

## Folder structure (`web/src`)

```
app/                 Routes (Server Components by default), layout, globals.css, not-found
components/
  ui/                shadcn/ui primitives (copied source, owned by the project)
  layout/            Header, mobile nav, footer
  product/           Product card, grid, price
  home/              Home page sections
config/site.ts       Site name and navigation links
lib/
  types.ts           Domain types (Product, Category, …)
  data/catalog.ts    Mock catalog
  data/products.ts   Data access functions (async)
  utils.ts           cn(), formatPrice()
```

## Principles

- **Server first.** Pages and sections are Server Components. Client Components are leaf-level and only where interaction needs state (today: `MobileNav`).
- **Data access behind functions.** UI calls `getFeaturedProducts()`, `getBestSellers()`, etc. They're async so swapping the mock catalog for an API doesn't change callers.
- **URL as state** for listing search, filters, sort and pagination (see `sitemap.md`).
- **Static by default.** The Home page prerenders fully static. Request-time data (cart, session) will stream inside `<Suspense>` boundaries, as Cache Components requires.

## shadcn/ui

`components.json` is configured. Components were added by copying their source because the registry host was not reachable from the build environment; `npx shadcn@latest add <name>` works normally on a developer machine.

## Scripts (`web/`)

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (Next.js config) |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
