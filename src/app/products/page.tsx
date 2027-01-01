import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductsBrowser } from "@/components/sections/products/ProductsBrowser";

const description =
  "Products Adpedia has built — MVP-Ready concepts you can re-brand and launch, alongside live products already in the market.";

export const metadata: Metadata = {
  title: "Our Products",
  description,
  alternates: { canonical: "/products" },
  openGraph: { type: "website", title: "Our Products", description, images: ["/opengraph-image.png"] },
};

export default function ProductsPage() {
  return (
    <>
      <ProductsBrowser />
      <CtaBand />
    </>
  );
}
