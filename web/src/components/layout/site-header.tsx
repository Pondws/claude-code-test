import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="container-page flex h-16 items-center gap-4">
        <MobileNav />

        <Link
          href="/"
          className="rounded-sm text-lg font-semibold tracking-tight focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="ml-8 hidden lg:block">
          <ul className="flex items-center gap-6">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" size="icon">
            <Link href="/products" aria-label="Search products">
              <Search className="size-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
            <Link href="/login" aria-label="Account">
              <User className="size-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="/cart" aria-label="Cart">
              <ShoppingBag className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
