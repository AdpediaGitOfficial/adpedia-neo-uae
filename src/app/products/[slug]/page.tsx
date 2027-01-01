import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Script from "next/script";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductsHero } from "@/components/sections/products/ProductsHero";
import { WhyMvpReady } from "@/components/sections/products/WhyMvpReady";
import { ProductDeepDive } from "@/components/sections/products/ProductDeepDive";
import { ProductPrototype } from "@/components/sections/products/ProductPrototype";
import { BuildoraPrototype } from "@/components/sections/products/buildora-prototype/BuildoraPrototype";
import { ProductRebrandStrip } from "@/components/sections/products/ProductRebrandStrip";
import { ProductFeatures } from "@/components/sections/products/ProductFeatures";
import { ProductFaq } from "@/components/sections/products/ProductFaq";
import { MoreConcepts } from "@/components/sections/products/MoreConcepts";
import { mvpFaq, productBySlug, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};

  const title = `${product.name} Development — MVP-Ready Product`;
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

  const url = `${siteConfig.domain}/products/${product.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.summary,
    url,
    image: `${siteConfig.domain}${product.thumb.src}`,
    applicationCategory: product.category,
    operatingSystem: "iOS, Android",
    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.domain },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
      { "@type": "ListItem", position: 2, name: "Our Products", item: `${siteConfig.domain}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mvpFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <Script
        id="product-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Script
        id="product-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Script
        id="product-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ProductsHero
        eyebrow="Our Products"
        heading="MVP-Ready."
        description="Products we've already built and launched for clients — ready to be customised to your requirements and launched for you, fast."
        active="mvp-ready"
      />
      <WhyMvpReady />
      <ProductDeepDive product={product} />
      {product.slug === "buildora" ? <BuildoraPrototype /> : null}
      {product.prototype ? <ProductPrototype prototype={product.prototype} /> : null}
      <ProductRebrandStrip product={product} />
      <ProductFeatures product={product} />
      <ProductFaq />
      <MoreConcepts slug={product.slug} />
      <CtaBand />
    </>
  );
}
