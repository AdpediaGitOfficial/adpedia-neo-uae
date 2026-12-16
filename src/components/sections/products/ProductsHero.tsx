import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export type ProductFilter = "all" | "mvp-ready" | "live";

const filters: { id: ProductFilter; label: string; href: string }[] = [
  { id: "all", label: "All Products", href: "/products" },
  { id: "mvp-ready", label: "MVP-Ready", href: "/products?filter=mvp-ready" },
  { id: "live", label: "Live Products", href: "/products?filter=live" },
];

const pillClass = (active: boolean) =>
  cn(
    "text-body-sm border px-4 py-2.5 transition-colors",
    active ? "border-white/15 bg-ink-700 text-white" : "border-white/15 text-white/60 hover:text-white"
  );

type ProductsHeroProps = {
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  active: ProductFilter;
  /**
   * When set, the pills become buttons that filter the grid in place
   * (`ProductsBrowser` on /products) instead of navigating — matching the
   * local-state pattern `PortfolioBrowser` uses for the same reason: reading
   * the query live would opt the grid out of prerendering.
   */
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
 * same big heading + filter-pill row, so moving between "all products" and a
 * single concept's page feels like one section of the site rather than two.
 */
export function ProductsHero({
  eyebrow,
  heading,
  description,
  active,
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

      <div className="mt-10 flex flex-wrap gap-2.5 border-t border-white/10 pt-8">
        {filters.map((filter) =>
          onFilterChange ? (
            <button
              key={filter.id}
              type="button"
              onClick={() => onFilterChange(filter.id)}
              className={pillClass(filter.id === active)}
            >
              {filter.label}
            </button>
          ) : (
            <Link key={filter.id} href={filter.href} className={pillClass(filter.id === active)}>
              {filter.label}
            </Link>
          )
        )}
      </div>
    </Section>
  );
}
