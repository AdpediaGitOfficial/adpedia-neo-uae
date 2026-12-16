"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ProductsHero, type ProductFilter } from "./ProductsHero";
import { ProductCard } from "./ProductCard";
import { products } from "@/lib/products";

/**
 * Same local-state + `replaceState` pattern as `PortfolioBrowser`: the
 * unfiltered grid is server-rendered, and `?filter=` from the mega menu or a
 * shared link is applied after hydration rather than opting the grid out of
 * prerendering.
 */
export function ProductsBrowser() {
  const [filter, setFilter] = useState<ProductFilter>("all");

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("filter");
    if (raw === "mvp-ready" || raw === "live") setFilter(raw);
  }, []);

  const chooseFilter = (next: ProductFilter) => {
    setFilter(next);
    const query = next === "all" ? "" : `?filter=${next}`;
    window.history.replaceState(null, "", `/products${query}`);
  };

  // Every product today is MVP-Ready — "live" has no matches yet, which
  // surfaces the real empty state rather than a fabricated count.
  const visible =
    filter === "all" ? products : products.filter((p) => (filter === "mvp-ready" ? p.status === "mvp-ready" : false));

  return (
    <>
      <ProductsHero
        eyebrow="Our Products"
        heading="Real Products. Ready to Launch."
        description="Explore every product Adpedia has built, from live apps to MVPs ready for your brand."
        active={filter}
        onFilterChange={chooseFilter}
        headingLevel="h1"
      />

      <Section padded={false} innerClassName="pb-section" aria-labelledby="products-grid-heading">
        <h2 id="products-grid-heading" className="sr-only">
          Products
        </h2>
        {visible.length > 0 ? (
          <Stagger key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <StaggerItem key={product.slug}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Text size="body-sm">No live products yet — every concept below is MVP-Ready.</Text>
        )}
      </Section>
    </>
  );
}
