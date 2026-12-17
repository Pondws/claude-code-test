import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container-page grid items-center gap-10 pt-8 pb-16 md:grid-cols-2 md:gap-12 md:pt-12 lg:pb-24">
      <div className="order-2 flex flex-col items-start gap-6 md:order-1">
        <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Winter collection 2026
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Everyday goods, made to last.
        </h1>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Natural materials, honest construction and quiet design for the things
          you reach for every day.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/products">
              Shop the collection
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#new-arrivals">See what&apos;s new</Link>
          </Button>
        </div>
      </div>

      <div className="relative order-1 aspect-[6/5] overflow-hidden rounded-xl bg-secondary md:order-2">
        <Image
          src="/images/hero.svg"
          alt="A linen table lamp, ceramic vase and stoneware mug on a shelf"
          fill
          preload
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
