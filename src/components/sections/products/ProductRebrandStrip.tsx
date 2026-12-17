import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/lib/products";

export function ProductRebrandStrip({ product }: { product: Product }) {
  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="product-rebrand-heading">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:gap-16">
        <div>
          <Heading id="product-rebrand-heading" as="h2" size="md" weight="medium" balance={false}>
            See it as your product.
          </Heading>
          <Text size="body" tone="secondary" className="mt-4 max-w-md">
            Your logo, colours and content dropped into the same proven screens, so you can picture your own
            launch before we build.
          </Text>
        </div>

        <Reveal direction="scale">
          <Card tone="dark" padding="lg" className="flex justify-center gap-5 overflow-x-auto">
            {product.rebrandScreens.map((screen) => (
              <div
                key={screen.src}
                className="relative w-[120px] shrink-0 overflow-hidden border border-white/10 bg-ink sm:w-[140px]"
                style={{ aspectRatio: screen.aspect ?? product.screenAspect }}
              >
                <Image src={screen.src} alt={screen.alt} fill sizes="140px" className="object-cover" />
              </div>
            ))}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
