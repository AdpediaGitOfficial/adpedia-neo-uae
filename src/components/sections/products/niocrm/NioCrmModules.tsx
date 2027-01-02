import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Title, Text } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import type { Product } from "@/lib/products";

/** NioCRM's 22 real modules, grouped into readable categories instead of one flat list. */
export function NioCrmModules({ product }: { product: Product }) {
  const enterprise = product.enterprise;
  if (!enterprise) return null;

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="niocrm-modules-heading">
      <SectionHeading
        eyebrow="Every function, one system"
        title="Modules built for how a distribution desk actually runs."
        subtitle="Not a generic feature list — every module below is wired to the real screens shown further down this page."
        headingId="niocrm-modules-heading"
      />

      <Stagger className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {enterprise.moduleGroups.map((group) => (
          <StaggerItem key={group.title}>
            <Card tone="dark" padding="lg" className="h-full">
              <Title as="h3" size="sm" weight="medium">
                {group.title}
              </Title>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.modules.map((module) => (
                  <li key={module}>
                    <Text size="body-sm" tone="secondary">
                      {module}
                    </Text>
                  </li>
                ))}
              </ul>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
