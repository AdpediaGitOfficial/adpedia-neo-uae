"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { Eyebrow, Heading, Text, Label } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/Reveal";
import { useContactModal } from "@/components/providers/ContactModalProvider";
import { productStatusLabel, type Product } from "@/lib/products";

/** NioCRM's own hero — a laptop mockup of the real quote screen instead of a mobile-screen collage. */
export function NioCrmHero({ product }: { product: Product }) {
  const { openContactModal } = useContactModal();
  const enterprise = product.enterprise;
  if (!enterprise) return null;

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="niocrm-hero-heading">
      <Reveal>
        <Card tone="dark" padding="lg" className="lg:p-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <div>
              <div className="flex items-center gap-2">
                <Label className="text-accent-300">{product.category}</Label>
                <span aria-hidden className="text-white/25">
                  ·
                </span>
                <Label className="text-white/45">{productStatusLabel(product)}</Label>
              </div>
              <Heading id="niocrm-hero-heading" as="h1" size="lg" weight="semibold" className="mt-3">
                {product.name}.
              </Heading>
              <Eyebrow className="mt-2">{enterprise.tagline}</Eyebrow>
            </div>
            <Text size="body" tone="secondary" className="max-w-sm lg:text-right">
              {product.summary}
            </Text>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {product.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button
              onClick={() =>
                openContactModal({
                  source: "product_concept",
                  concept: product.name,
                  service: "Product Development",
                  message: `I'm interested in ${product.name} — please tell me more about configuring it for our business.`,
                })
              }
            >
              Enquire about {product.name}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Button>
            <Text size="body-sm" tone="muted">
              Tell us a bit about your business — we&rsquo;ll reply within a day.
            </Text>
          </div>

          <div className="relative mt-10 aspect-[3200/2224] w-full overflow-hidden bg-ink">
            <Image
              src={enterprise.heroImage.src}
              alt={enterprise.heroImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
