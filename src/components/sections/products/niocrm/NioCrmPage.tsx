import { CtaBand } from "@/components/sections/CtaBand";
import { ProductsHero } from "@/components/sections/products/ProductsHero";
import { EnterpriseScreensCarousel } from "@/components/sections/products/EnterpriseScreensCarousel";
import type { Product } from "@/lib/products";
import { NioCrmHero } from "./NioCrmHero";
import { NioCrmModules } from "./NioCrmModules";
import { NioCrmAiHighlight } from "./NioCrmAiHighlight";
import { NioCrmIndustries } from "./NioCrmIndustries";

/**
 * NioCRM's own product-page template. The standard `/products/[slug]` page
 * (`ProductDeepDive`, `ProductRebrandStrip`, `WhyMvpReady`, `MoreConcepts`) is
 * built entirely around a customisable mobile-app concept — screens to
 * rebrand, a user journey, other MVP concepts to cross-link. None of that
 * fits a real enterprise CRM, so this reuses NioERP's separate template
 * shape (and its shared `EnterpriseScreensCarousel`) with NioCRM's own
 * content, plus a dedicated AI section NioERP doesn't have.
 */
export function NioCrmPage({ product }: { product: Product }) {
  return (
    <>
      <ProductsHero
        eyebrow="Our Products"
        heading="Business Software."
        description="Real business software Adpedia has built and runs in production — configured to your business, not a template reskin."
        activeTab="business"
        activeFilter="all"
      />
      <NioCrmHero product={product} />
      <NioCrmModules product={product} />
      <NioCrmAiHighlight product={product} />
      <EnterpriseScreensCarousel product={product} />
      <NioCrmIndustries product={product} />
      <CtaBand />
    </>
  );
}
