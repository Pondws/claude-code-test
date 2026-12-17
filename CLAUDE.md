# CLAUDE.md

## 1. Project Overview

This project is a modern E-commerce website designed to provide customers with a seamless online shopping experience.

The application allows users to browse products, search and filter products, manage shopping carts, complete purchases, and manage their accounts.

The project is intended to be a professional portfolio project with clean UI, maintainable code, and scalable architecture.

**Repository layout:** the storefront is the Next.js app in `web/` (run npm commands there). The repository root holds the existing Express + Prisma auth API. Next.js in `web/` is version 16: read `web/AGENTS.md` and the bundled docs before using Next APIs.

## 2. Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

### General Rules

- Follow the existing project configuration.
- Use the package manager indicated by the existing lockfile.
- Do not install additional dependencies without a clear reason.
- Use TypeScript for application code.
- Avoid using `any` unless absolutely necessary.
- Prefer existing libraries and utilities over introducing alternatives.

## 3. Design Direction

Design style: **Minimal and Clean**

### Design Principles

- Clear visual hierarchy.
- Consistent spacing and alignment.
- Clean and readable typography.
- Balanced use of whitespace.
- Consistent color palette.
- Subtle transitions and micro-interactions.
- Consistent design across all pages.
- Responsive layouts for mobile, tablet, and desktop.

Avoid unnecessary decoration, excessive shadows, and inconsistent styling.

## 4. Pages and Features

### Home

- Hero section
- Featured products
- Product categories
- New arrivals
- Best sellers
- Promotional sections

### Product Listing

- Product grid
- Search products
- Filter products
- Sort products
- Category filtering
- Price filtering
- Pagination

### Product Detail

- Product image gallery
- Product name and price
- Product description
- Product variants
- Quantity selector
- Stock availability
- Add to Cart
- Related products

### Shopping Cart

- Cart item list
- Update quantity
- Remove products
- Subtotal and total
- Continue shopping
- Proceed to checkout

### Checkout

- Customer information
- Shipping address
- Delivery method
- Order summary
- Payment method
- Form validation
- Place order

### Login / Register

- Login form
- Registration form
- Form validation
- Password visibility toggle
- Authentication feedback

### Order History

- Order list
- Order status
- Order date
- Order total
- Order details

### User Profile

- Personal information
- Edit profile
- Manage addresses
- Account settings

## 5. Core UI Requirements

### Responsive Design

- Use a mobile-first approach.
- Support mobile, tablet, and desktop.
- Prevent horizontal overflow.
- Adapt navigation and layouts to screen size.

### Search, Filters, and Sorting

- Provide intuitive search functionality.
- Display active filters clearly.
- Allow users to clear filters.
- Provide useful sorting options.
- Maintain a consistent filtering experience.

### Reusable Components

Create reusable components when they provide clear value.

Examples:

- Header
- Footer
- Navigation
- ProductCard
- ProductGrid
- SearchInput
- FilterPanel
- SortSelect
- Pagination
- Breadcrumb
- FormField
- StatusBadge
- LoadingSkeleton

Avoid unnecessary abstractions.

## 6. UI States

Interactive components should handle relevant states:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Empty
- Error
- Success
- Selected

Use skeleton loading where appropriate.

Never leave interactive buttons without a meaningful action.

## 7. Code Quality and Architecture

- Keep components focused on a single responsibility.
- Separate UI, business logic, and data-fetching concerns.
- Prefer Server Components by default.
- Use Client Components only when client-side interactivity is required.
- Avoid unnecessary prop drilling.
- Use clear and consistent naming conventions.
- Reuse components when appropriate.
- Keep code readable and maintainable.
- Avoid overly complex abstractions and premature optimization.
- Follow existing project architecture before introducing new patterns.

## 8. Accessibility and Performance

- Use semantic HTML.
- Provide accessible labels for form controls.
- Support keyboard navigation.
- Maintain visible focus states.
- Use appropriate ARIA attributes when necessary.
- Optimize images using Next.js Image.
- Avoid unnecessary client-side JavaScript.
- Prevent unnecessary re-renders.

## 9. Development Rules

Before implementing a feature:

1. Inspect the existing project structure.
2. Understand existing components and conventions.
3. Identify reusable components.
4. Check whether similar functionality already exists.
5. Propose an implementation approach when the task has architectural impact.

During implementation:

- Keep changes focused on the requested task.
- Do not rewrite unrelated files.
- Do not create duplicate components.
- Do not invent API contracts.
- Use realistic mock data only when backend integration is unavailable.
- Explain important architectural decisions.

After implementation:

1. Run relevant lint checks.
2. Run TypeScript checks.
3. Run relevant tests if available.
4. Fix issues introduced by the changes.
5. Summarize modified files and implementation decisions.

## 10. Documentation

Refer to the following documents when relevant:

- `docs/project-overview.md`
- `docs/requirements.md`
- `docs/sitemap.md`
- `docs/user-flows.md`
- `docs/design-system.md`
- `docs/architecture.md`

Keep documentation consistent with the actual implementation.

## 11. Working Principles

Act as a Senior Frontend Engineer and UI/UX Designer.

Prioritize:

1. User experience
2. Visual consistency
3. Code quality
4. Maintainability
5. Accessibility
6. Performance
7. Scalability

Do not implement the entire application in one step.

Work incrementally, explain important decisions, and verify each implementation before moving to the next feature.
