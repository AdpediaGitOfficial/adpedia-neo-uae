import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Text, Title } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import type { Product } from "@/lib/products";

/** Industries served, plus the supporting tablet/desk/TV shots — NioERP isn't only a laptop product. */
export function NioErpIndustries({ product }: { product: Product }) {
  const enterprise = product.enterprise;
  if (!enterprise) return null;

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="nioerp-industries-heading">
      <SectionHeading
        eyebrow="Built for more than one industry"
        title="Configured to how your business actually works."
        headingId="nioerp-industries-heading"
      />

      <Stagger className="mx-auto mt-11 grid max-w-3xl grid-cols-2 gap-px overflow-hidden bg-white/10 sm:grid-cols-5">
        {enterprise.industries.map((industry) => (
          <StaggerItem key={industry} className="bg-ink-800 px-4 py-5 text-center">
            <Text size="body-sm">{industry}</Text>
          </StaggerItem>
        ))}
      </Stagger>

      <Stagger className="mt-14 grid gap-5 sm:grid-cols-3">
        {enterprise.deviceImages.map((device) => (
          <StaggerItem key={device.label}>
            <Card tone="dark" padding="none" className="overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-ink">
                <Image
                  src={device.src}
                  alt={device.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <Title as="h3" size="sm" weight="medium">
                  {device.label}
                </Title>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
