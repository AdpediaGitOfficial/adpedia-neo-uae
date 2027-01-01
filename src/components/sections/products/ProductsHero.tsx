import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/** Top-level tab — which half of the Products page is showing. */
export type ProductTab = "mvp" | "business";

/** Sub-filter nested inside the "mvp" tab only. */
export type ProductFilter = "all" | "mvp-ready" | "live";

const tabs: { id: ProductTab; label: string; href: string }[] = [
  { id: "business", label: "Business Software", href: "/products?tab=business" },
  { id: "mvp", label: "MVP-Ready", href: "/products?tab=mvp" },
];

const filters: { id: ProductFilter; label: string; href: string }[] = [
  // "?tab=mvp" on every filter, not just the last two: "all" is still the
  // MVP-Ready tab's own sub-filter, and with "business" now the page's
  // default tab, a bare "/products" link would otherwise land there instead.
  { id: "all", label: "All", href: "/products?tab=mvp" },
  { id: "mvp-ready", label: "MVP-Ready", href: "/products?tab=mvp&filter=mvp-ready" },
  { id: "live", label: "Live Products", href: "/products?tab=mvp&filter=live" },
];

const pillClass = (active: boolean, size: "md" | "sm" = "md") =>
  cn(
    "border transition-colors",
    size === "md" ? "text-body-sm px-4 py-2.5" : "text-caption px-3 py-1.5",
    active ? "border-white/15 bg-ink-700 text-white" : "border-white/15 text-white/60 hover:text-white"
  );

type ProductsHeroProps = {
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  activeTab: ProductTab;
  /** Only meaningful while `activeTab === "mvp"`. */
  activeFilter: ProductFilter;
  /**
   * When set, the pills become buttons that filter the grid in place
   * (`ProductsBrowser` on /products) instead of navigating — matching the
   * local-state pattern `PortfolioBrowser` uses for the same reason: reading
   * the query live would opt the grid out of prerendering.
   */
  onTabChange?: (next: ProductTab) => void;
  onFilterChange?: (next: ProductFilter) => void;
  /**
   * The /products index has no other page-level heading, so this is its h1.
   * On /products/[slug] this same band repeats above `ProductDeepDive`,
   * whose heading (the product's own name) is the real h1 there — so it
   * stays h2 by default to keep exactly one h1 per page.
   */
  headingLevel?: "h1" | "h2";
};

/**
 * Shared hero band for the /products index and every /products/[slug] page —
 * same big heading + tab/filter-pill rows, so moving between "all products"
 * and a single concept's page feels like one section of the site rather than
 * two. Business Software (currently just NioERP) and MVP-Ready are separate
 * top-level tabs; the MVP-Ready/Live sub-filter only applies inside the
 * MVP-Ready tab, exactly as the single filter row worked before. Business
 * Software is listed — and defaults to active — first: it's Adpedia's real,
 * in-production software, not a sample concept, and was easy to miss sitting
 * second next to MVP-Ready's much longer list.
 */
export function ProductsHero({
  eyebrow,
  heading,
  description,
  activeTab,
  activeFilter,
  onTabChange,
  onFilterChange,
  headingLevel = "h2",
}: ProductsHeroProps) {
  return (
    <Section padded={false} innerClassName="pt-16 pb-10 lg:pt-20" aria-labelledby="products-hero-heading">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading id="products-hero-heading" as={headingLevel} size="xl" weight="semibold" className="mt-2">
            {heading}
          </Heading>
        </div>
        <Text size="body" tone="secondary" className="max-w-xs lg:text-right">
          {description}
        </Text>
      </div>

      <div className="mt-10 flex flex-wrap gap-2.5 border-t border-white/10 pt-8" role="tablist" aria-label="Product type">
        {tabs.map((tab) =>
          onTabChange ? (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === activeTab}
              onClick={() => onTabChange(tab.id)}
              className={pillClass(tab.id === activeTab)}
            >
              {tab.label}
            </button>
          ) : (
            <Link key={tab.id} href={tab.href} className={pillClass(tab.id === activeTab)}>
              {tab.label}
            </Link>
          )
        )}
      </div>

      {activeTab === "mvp" ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((filter) =>
            onFilterChange ? (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                className={pillClass(filter.id === activeFilter, "sm")}
              >
                {filter.label}
              </button>
            ) : (
              <Link key={filter.id} href={filter.href} className={pillClass(filter.id === activeFilter, "sm")}>
                {filter.label}
              </Link>
            )
          )}
        </div>
      ) : null}
    </Section>
  );
}
