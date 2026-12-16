import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Text } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ProductCard } from "./ProductCard";
import { otherProducts } from "@/lib/products";

export function MoreConcepts({ slug }: { slug: string }) {
  const others = otherProducts(slug);

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="more-concepts-heading">
      <SectionHeading
        eyebrow="More MVP-Ready concepts"
        title="Pick a concept, make it yours."
        headingId="more-concepts-heading"
      />

      {others.length > 0 ? (
        <Stagger className="mx-auto mt-11 grid max-w-3xl gap-5 sm:grid-cols-2">
          {others.map((product) => (
            <StaggerItem key={product.slug}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </Stagger>
      ) : (
        <Text size="body-sm" className="mx-auto mt-11 max-w-sm text-center">
          More MVP-Ready concepts will appear here as they&apos;re added.
        </Text>
      )}
    </Section>
  );
}
