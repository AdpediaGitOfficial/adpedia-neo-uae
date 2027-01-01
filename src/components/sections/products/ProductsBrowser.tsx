"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ProductsHero, type ProductFilter, type ProductTab } from "./ProductsHero";
import { ProductCard } from "./ProductCard";
import { products, productGroup, productStatuses } from "@/lib/products";

const heroCopy: Record<ProductTab, { heading: string; description: string }> = {
  mvp: {
    heading: "MVP-Ready.",
    description: "Explore every MVP-Ready concept Adpedia has built, from live apps to MVPs ready for your brand.",
  },
  business: {
    heading: "Business Software.",
    description: "Real business software Adpedia has built and runs in production — configured to your business, not a template reskin.",
  },
};

/**
 * Same local-state + `replaceState` pattern as `PortfolioBrowser`: the
 * unfiltered grid is server-rendered, and `?tab=`/`?filter=` from the mega
 * menu or a shared link is applied after hydration rather than opting the
 * grid out of prerendering.
 */
export function ProductsBrowser() {
  const [tab, setTab] = useState<ProductTab>("mvp");
  const [filter, setFilter] = useState<ProductFilter>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "business") setTab("business");
    const rawFilter = params.get("filter");
    if (rawFilter === "mvp-ready" || rawFilter === "live") setFilter(rawFilter);
  }, []);

  const writeQuery = (nextTab: ProductTab, nextFilter: ProductFilter) => {
    const params = new URLSearchParams();
    if (nextTab === "business") params.set("tab", "business");
    else if (nextFilter !== "all") params.set("filter", nextFilter);
    const query = params.toString();
    window.history.replaceState(null, "", `/products${query ? `?${query}` : ""}`);
  };

  const chooseTab = (next: ProductTab) => {
    setTab(next);
    writeQuery(next, filter);
  };

  const chooseFilter = (next: ProductFilter) => {
    setFilter(next);
    writeQuery(tab, next);
  };

  const byGroup = products.filter((p) => productGroup(p) === (tab === "business" ? "enterprise" : "mvp"));
  const visible =
    tab === "business" || filter === "all" ? byGroup : byGroup.filter((p) => productStatuses(p).includes(filter));

  return (
    <>
      <ProductsHero
        eyebrow="Our Products"
        heading={heroCopy[tab].heading}
        description={heroCopy[tab].description}
        activeTab={tab}
        activeFilter={filter}
        onTabChange={chooseTab}
        onFilterChange={chooseFilter}
        headingLevel="h1"
      />

      <Section padded={false} innerClassName="pb-section" aria-labelledby="products-grid-heading">
        <h2 id="products-grid-heading" className="sr-only">
          Products
        </h2>
        {visible.length > 0 ? (
          <Stagger key={`${tab}-${filter}`} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <StaggerItem key={product.slug}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Text size="body-sm">
            {tab === "business" ? "More business software is on the way." : "No live products yet — every concept below is MVP-Ready."}
          </Text>
        )}
      </Section>
    </>
  );
}
