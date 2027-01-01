import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/Reveal";
import { isLandscapeAspect, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductRebrandStrip({ product }: { product: Product }) {
  // Only rendered for MVP-app products, which always set this field.
  const rebrandScreens = product.rebrandScreens ?? [];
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
          <Card
            tone="dark"
            padding="lg"
            className="flex flex-wrap items-start justify-center gap-5 overflow-x-auto"
          >
            {rebrandScreens.map((screen) => {
              const aspect = screen.aspect ?? product.screenAspect ?? "1/1";
              const landscape = isLandscapeAspect(aspect);
              return (
                <div
                  key={screen.src}
                  className={cn(
                    "relative shrink-0 overflow-hidden border border-white/10 bg-ink",
                    landscape ? "w-[260px] sm:w-[300px]" : "w-[120px] sm:w-[140px]"
                  )}
                  style={{ aspectRatio: aspect }}
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes={landscape ? "300px" : "140px"}
                    className="object-cover"
                  />
                </div>
              );
            })}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
