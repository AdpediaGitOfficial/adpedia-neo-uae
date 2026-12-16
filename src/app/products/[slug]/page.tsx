import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductsHero } from "@/components/sections/products/ProductsHero";
import { WhyMvpReady } from "@/components/sections/products/WhyMvpReady";
import { ProductDeepDive } from "@/components/sections/products/ProductDeepDive";
import { ProductRebrandStrip } from "@/components/sections/products/ProductRebrandStrip";
import { ProductFeatures } from "@/components/sections/products/ProductFeatures";
import { ProductFaq } from "@/components/sections/products/ProductFaq";
import { MoreConcepts } from "@/components/sections/products/MoreConcepts";
import { productBySlug, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};

  const title = `${product.name} — MVP-Ready Product`;
  return {
    title,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title, description: product.summary, images: [{ url: product.thumb.src }] },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <ProductsHero
        eyebrow="Our Products"
        heading="MVP-Ready."
        description="Products we've already built and launched for clients — ready to be customised to your requirements and launched for you, fast."
        active="mvp-ready"
      />
      <WhyMvpReady />
      <ProductDeepDive product={product} />
      <ProductRebrandStrip product={product} />
      <ProductFeatures product={product} />
      <ProductFaq />
      <MoreConcepts slug={product.slug} />
      <CtaBand />
    </>
  );
}
