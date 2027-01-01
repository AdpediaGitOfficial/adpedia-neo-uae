"use client";

import { useState } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagButton } from "@/components/ui/Tag";
import { Text } from "@/components/ui/typography";
import type { ProductPrototype as ProductPrototypeData } from "@/lib/products";

/**
 * A curated, clickable walkthrough built from the product's real Figma
 * prototype — tap targets are positioned from the actual frame coordinates,
 * not a video or an embedded Figma iframe, so it's fast, self-hosted, and
 * doesn't depend on the Figma file staying shared.
 *
 * Multi-sided products (e.g. Buildora's Customer/Contractor/Worker apps) get
 * one tab per role; each tab has its own independent loop and resets to its
 * own start screen when selected.
 */
export function ProductPrototype({ prototype }: { prototype: ProductPrototypeData }) {
  const [flowIndex, setFlowIndex] = useState(0);
  const flow = prototype.flows[flowIndex];
  const [currentId, setCurrentId] = useState(flow.startId);

  const screen = flow.screens.find((s) => s.id === currentId) ?? flow.screens[0];
  const showTabs = prototype.flows.length > 1;

  const selectFlow = (index: number) => {
    setFlowIndex(index);
    setCurrentId(prototype.flows[index].startId);
  };

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="product-prototype-heading">
      <SectionHeading
        eyebrow="Try it yourself"
        title="Tap through the real flow."
        subtitle="This is a short, curated loop from the actual prototype, not a recording — tap the highlighted area on each screen to continue."
        headingId="product-prototype-heading"
      />

      <div className="mt-11 flex flex-col items-center gap-4">
        {showTabs ? (
          <div role="tablist" aria-label="Choose a user role" className="flex flex-wrap justify-center gap-2">
            {prototype.flows.map((f, i) => (
              <TagButton key={f.label} role="tab" aria-selected={i === flowIndex} active={i === flowIndex} onClick={() => selectFlow(i)}>
                {f.label}
              </TagButton>
            ))}
          </div>
        ) : null}

        <div
          className="relative w-full max-w-[260px] overflow-hidden border border-white/10 bg-ink"
          style={{ aspectRatio: `${prototype.width}/${prototype.height}` }}
        >
          <Image
            key={`${flow.label}-${screen.id}`}
            src={screen.src}
            alt={screen.alt}
            fill
            sizes="260px"
            className="object-cover"
            priority
          />
          {screen.hotspots.map((hotspot) => (
            <button
              key={hotspot.label}
              type="button"
              aria-label={hotspot.label}
              onClick={() => setCurrentId(hotspot.next)}
              className="group absolute focus-visible:outline-none"
              style={{
                left: `${(hotspot.x / prototype.width) * 100}%`,
                top: `${(hotspot.y / prototype.height) * 100}%`,
                width: `${(hotspot.w / prototype.width) * 100}%`,
                height: `${(hotspot.h / prototype.height) * 100}%`,
              }}
            >
              <span className="block h-full w-full bg-accent-400/0 ring-1 ring-inset ring-accent-400/0 transition-colors duration-150 group-hover:bg-accent-400/15 group-hover:ring-accent-400/60 group-focus-visible:bg-accent-400/15 group-focus-visible:ring-accent-400/60" />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCurrentId(flow.startId)}
          className="mono-label inline-flex items-center gap-2 text-white/45 transition-colors hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          Restart
        </button>

        <Text size="caption" tone="muted" className="max-w-xs text-center">
          Tap the highlighted area to move to the next screen.
        </Text>
      </div>
    </Section>
  );
}
