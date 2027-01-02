import { CtaBand } from "@/components/sections/CtaBand";
import { ProductsHero } from "@/components/sections/products/ProductsHero";
import type { Product } from "@/lib/products";
import { EnterpriseScreensCarousel } from "@/components/sections/products/EnterpriseScreensCarousel";
import { NioErpHero } from "./NioErpHero";
import { NioErpModules } from "./NioErpModules";
import { NioErpIndustries } from "./NioErpIndustries";

/**
 * NioERP's own product-page template. The standard `/products/[slug]` page
 * (`ProductDeepDive`, `ProductRebrandStrip`, `WhyMvpReady`, `MoreConcepts`) is
 * built entirely around a customisable mobile-app concept — screens to
 * rebrand, a user journey, other MVP concepts to cross-link. None of that
 * fits a real enterprise ERP, so this is a separate template, reusing the
 * same design system primitives.
 */
export function NioErpPage({ product }: { product: Product }) {
  return (
    <>
      <ProductsHero
        eyebrow="Our Products"
        heading="Business Software."
        description="Real business software Adpedia has built and runs in production — configured to your business, not a template reskin."
        activeTab="business"
        activeFilter="all"
      />
      <NioErpHero product={product} />
      <NioErpModules product={product} />
      <EnterpriseScreensCarousel product={product} />
      <NioErpIndustries product={product} />
      <CtaBand />
    </>
  );
}
