"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { Heading, Text, Title, Label } from "@/components/ui/typography";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { useContactModal } from "@/components/providers/ContactModalProvider";
import { cn } from "@/lib/utils";
import { isLandscapeAspect, productStatusLabel, type Product } from "@/lib/products";

/** The product's own tags, screens gallery, and build-journey stepper. */
export function ProductDeepDive({ product }: { product: Product }) {
  const { openContactModal } = useContactModal();
  // Only rendered for MVP-app products, which always set these fields.
  const screens = product.screens ?? [];
  const journey = product.journey ?? [];

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="product-deep-dive-heading">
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
              <Heading id="product-deep-dive-heading" as="h1" size="lg" weight="semibold" className="mt-3">
                {product.name}.
              </Heading>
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
                  message: `I'm interested in the ${product.name} concept — please tell me more about customising and launching it.`,
                })
              }
            >
              Enquire about this concept
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Button>
            <Text size="body-sm" tone="muted">
              Tell us a bit about your brand — we&rsquo;ll reply within a day.
            </Text>
          </div>

          <Label as="h3" className="mt-12 block text-white/45">
            Screens
          </Label>
          <div className="-mx-8 mt-5 flex gap-5 overflow-x-auto px-8 pb-2 lg:-mx-14 lg:px-14">
            {screens.map((screen) => {
              const aspect = screen.aspect ?? product.screenAspect ?? "1/1";
              const landscape = isLandscapeAspect(aspect);
              return (
              <figure
                key={screen.label}
                className={cn("shrink-0", landscape ? "w-[320px] sm:w-[380px]" : "w-[150px] sm:w-[170px]")}
              >
                <div
                  className="relative w-full overflow-hidden border border-white/10 bg-ink"
                  style={{ aspectRatio: aspect }}
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes={landscape ? "380px" : "170px"}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-center">
                  <Text size="caption" tone="muted">
                    {screen.label}
                  </Text>
                </figcaption>
              </figure>
              );
            })}
          </div>

          <Label className="mt-14 block text-white/45">Project journey</Label>
          <Stagger className="mt-5 grid gap-8 sm:grid-cols-5 sm:gap-4">
            {journey.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="relative">
                  <div
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      i <= 1 ? "bg-accent-400" : "bg-white/15"
                    )}
                  />
                  {i < journey.length - 1 ? (
                    <div
                      className={cn(
                        "absolute left-3 top-1 hidden h-px sm:block",
                        i <= 0 ? "bg-accent-400" : "bg-white/10"
                      )}
                      style={{ width: "calc(100% - 0.75rem)" }}
                    />
                  ) : null}
                </div>
                <Title as="h4" size="sm" className="mt-4">
                  {step.title}
                </Title>
                <Text size="caption" tone="muted" className="mt-2 max-w-[13rem]">
                  {step.body}
                </Text>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>
      </Reveal>
    </Section>
  );
}
