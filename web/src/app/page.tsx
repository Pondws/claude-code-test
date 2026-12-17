import { CategoryGrid } from "@/components/home/category-grid";
import { Hero } from "@/components/home/hero";
import { ProductSection } from "@/components/home/product-section";
import { BenefitsStrip } from "@/components/home/benefits-strip";
import { PromoBanner } from "@/components/home/promo-banner";
import {
  getBestSellers,
  getCategories,
  getFeaturedProducts,
  getNewArrivals,
  getProductCountByCategory,
} from "@/lib/data/products";

export default async function HomePage() {
  const [featured, categories, productCounts, newArrivals, bestSellers] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
    getProductCountByCategory(),
    getNewArrivals(),
    getBestSellers(),
  ]);

  return (
    <>
      <Hero />
      <BenefitsStrip />
      <ProductSection
        id="featured"
        title="Featured"
        description="Pieces we keep coming back to."
        link={{ label: "Shop all", href: "/products" }}
        products={featured}
      />
      <CategoryGrid categories={categories} productCounts={productCounts} />
      <ProductSection
        id="new-arrivals"
        title="New arrivals"
        description="Fresh additions to the collection."
        link={{ label: "Shop new", href: "/products?sort=newest" }}
        products={newArrivals}
      />
      <PromoBanner />
      <ProductSection
        id="best-sellers"
        title="Best sellers"
        description="What everyone is reaching for."
        link={{ label: "Shop best sellers", href: "/products?sort=best-selling" }}
        products={bestSellers}
      />
    </>
  );
}
