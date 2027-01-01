import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Title, Text } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

export function ProductFeatures({ product }: { product: Product }) {
  // Only rendered for MVP-app products, which always set this field.
  const features = product.features ?? [];
  // 6 features read best as 3 columns, 8 as 4 — both divide evenly so no row
  // is left half-empty.
  const columns = features.length % 3 === 0 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="product-features-heading">
      <SectionHeading
        eyebrow="Product features"
        title="Everything your customers expect."
        headingId="product-features-heading"
      />

      <Stagger className={cn("mt-11 grid gap-px overflow-hidden bg-white/10", columns)}>
        {features.map((feature, i) => (
          <StaggerItem key={feature.title} className="bg-ink-800 p-7">
            <span className="mono-label text-accent-400">{String(i + 1).padStart(2, "0")}</span>
            <Title as="h3" size="sm" className="mt-3.5">
              {feature.title}
            </Title>
            <Text size="body-sm" className="mt-2.5">
              {feature.body}
            </Text>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
