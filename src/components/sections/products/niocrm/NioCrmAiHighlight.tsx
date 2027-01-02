import Image from "next/image";
import { Check, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Title, Text, Label } from "@/components/ui/typography";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/lib/products";

/**
 * NioCRM's AI layer gets its own section, not a line item in the module
 * list above — a static 2×2 grid of the 4 AI screens (not part of the
 * rotating screens carousel, so all four are visible at once without
 * waiting), plus the "what it can and cannot do" trust panel so the claim
 * isn't just "AI-powered" — it's specific about where the boundary is.
 */
export function NioCrmAiHighlight({ product }: { product: Product }) {
  const aiHighlight = product.enterprise?.aiHighlight;
  if (!aiHighlight) return null;

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="niocrm-ai-heading">
      <SectionHeading
        eyebrow={aiHighlight.eyebrow}
        title={aiHighlight.title}
        subtitle={aiHighlight.subtitle}
        headingId="niocrm-ai-heading"
      />

      <Stagger className="mt-11 grid gap-5 sm:grid-cols-2">
        {aiHighlight.screens.map((screen) => (
          <StaggerItem key={screen.label}>
            <Card tone="dark" padding="none" className="overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <Label className="text-accent-300">{screen.label}</Label>
                <Text size="body-sm" tone="secondary" className="mt-2">
                  {screen.caption}
                </Text>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-8">
        <Card tone="dark" padding="lg">
          <Title as="h3" size="sm" weight="medium">
            What it can and cannot do
          </Title>
          <ul className="mt-5 flex flex-col divide-y divide-white/10 border-y border-white/10">
            {aiHighlight.capabilities.map((capability) => (
              <li key={capability.label} className="flex items-start gap-4 py-4">
                <span
                  aria-hidden
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                    capability.allowed ? "bg-accent-600/15 text-accent-400" : "bg-white/10 text-white/60"
                  }`}
                >
                  {capability.allowed ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                </span>
                <span>
                  <Text size="body-sm" tone="primary" className="font-medium">
                    {capability.label}
                    <span className="sr-only">{capability.allowed ? " — yes" : " — no"}</span>
                  </Text>
                  <Text size="body-sm" tone="muted" className="mt-0.5">
                    {capability.detail}
                  </Text>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Section>
  );
}
