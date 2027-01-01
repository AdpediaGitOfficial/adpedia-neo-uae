import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Title, Text, Label } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import type { Product, EnterpriseScreen } from "@/lib/products";

function groupBySection(screens: EnterpriseScreen[]) {
  const order: string[] = [];
  const bySection = new Map<string, EnterpriseScreen[]>();
  for (const screen of screens) {
    if (!bySection.has(screen.section)) {
      order.push(screen.section);
      bySection.set(screen.section, []);
    }
    bySection.get(screen.section)!.push(screen);
  }
  return order.map((section) => ({ section, screens: bySection.get(section)! }));
}

/** The real 11-screen gallery, grouped into sections rather than one flat strip. */
export function NioErpScreens({ product }: { product: Product }) {
  const enterprise = product.enterprise;
  if (!enterprise) return null;
  const sections = groupBySection(enterprise.screens);

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="nioerp-screens-heading">
      <SectionHeading
        eyebrow="The real product"
        title="Real screens, real figures — not a mockup."
        subtitle="Every screen below is the actual product, running real data for a multi-plant manufacturer."
        headingId="nioerp-screens-heading"
      />

      <div className="mt-11 flex flex-col gap-12">
        {sections.map(({ section, screens }) => (
          <div key={section}>
            <Label className="block text-white/45">{section}</Label>
            <Stagger className="mt-5 grid gap-6 sm:grid-cols-2">
              {screens.map((screen) => (
                <StaggerItem key={screen.label}>
                  <figure>
                    <div className="relative aspect-[1500/1080] w-full overflow-hidden border border-white/10 bg-ink">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <Title as="h3" size="sm" weight="medium">
                        {screen.label}
                      </Title>
                      <Text size="body-sm" tone="muted" className="mt-1.5">
                        {screen.caption}
                      </Text>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ))}
      </div>
    </Section>
  );
}
