import Link from "next/link";

import { Button } from "@/components/ui/button";

export function PromoBanner() {
  return (
    <section aria-labelledby="promo-heading" className="container-page py-12 lg:py-16">
      <div className="flex flex-col items-start gap-6 rounded-xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-sm font-medium tracking-wide uppercase opacity-70">Seasonal sale</p>
          <h2 id="promo-heading" className="text-3xl font-semibold tracking-tight text-balance">
            Selected favorites, now on sale
          </h2>
          <p className="opacity-80">
            Reduced prices on lamps, bags and accessories while stock lasts.
          </p>
        </div>
        <Button asChild size="lg" variant="secondary">
          <Link href="/products?onSale=true">Shop the sale</Link>
        </Button>
      </div>
    </section>
  );
}
