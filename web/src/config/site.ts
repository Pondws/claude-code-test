export const siteConfig = {
  name: "Aurel",
  description:
    "Considered everyday goods: clothing, bags, home objects and accessories made to last.",
};

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Shop all", href: "/products" },
  { label: "Clothing", href: "/products?category=clothing" },
  { label: "Bags", href: "/products?category=bags" },
  { label: "Home", href: "/products?category=home" },
  { label: "Accessories", href: "/products?category=accessories" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: mainNav,
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "Order history", href: "/account/orders" },
      { label: "Cart", href: "/cart" },
    ],
  },
];
