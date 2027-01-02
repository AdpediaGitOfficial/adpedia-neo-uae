"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Title, Text, Label } from "@/components/ui/typography";
import type { Product } from "@/lib/products";
import { ScreenCursorAction } from "./ScreenCursorAction";

const DEFAULT_NATIVE_WIDTH = 1500;
const DEFAULT_NATIVE_HEIGHT = 1080;

const EASE = [0.16, 1, 0.3, 1] as const;
const SLIDE_MS = 4500;

/** Deterministic-enough shuffle for a one-time randomised viewing order; not cryptographic, just a display order. */
function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 36 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -36, transition: { duration: 0.35, ease: EASE } }),
};

/**
 * An enterprise product's real screens, shown one at a time in a single
 * device window that auto-advances through a randomised order, sliding
 * between screens — rather than a static grid — so the section reads as
 * "watching the product in use" instead of "browsing a catalogue of
 * screenshots". The cursor-click animation replays on whichever screen is
 * current. Shared across every Business Software product (NioERP, NioCRM,
 * …) — heading copy, aspect ratio and the closing note all come from the
 * product's own data rather than being hardcoded here.
 */
export function EnterpriseScreensCarousel({ product }: { product: Product }) {
  const enterprise = product.enterprise;
  const reduce = useReducedMotion();
  const order = useMemo(() => (enterprise ? shuffled(enterprise.screens) : []), [enterprise]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (next: number, dir: number) => {
    setDirection(dir);
    setIndex(((next % order.length) + order.length) % order.length);
  };

  useEffect(() => {
    if (!playing || order.length < 2) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % order.length);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing, order.length]);

  if (!enterprise || order.length === 0) return null;
  const screen = order[index];

  const headingId = `${product.slug}-screens-heading`;

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby={headingId}>
      <SectionHeading
        eyebrow={enterprise.screensHeading.eyebrow}
        title={enterprise.screensHeading.title}
        subtitle={enterprise.screensHeading.subtitle}
        headingId={headingId}
      />

      {/*
        Hidden preloaders for every screen, using the exact same `src` and
        `sizes` as the visible image below — next/image proxies real
        requests through its optimizer (`/_next/image?url=...&w=...`), a
        different URL than the raw file, so only a matching request here
        actually warms the cache entry the visible <Image> will reuse.
        Without this, a screen reached for the first time (autoplay or a
        dot click) can briefly paint blank while its bytes are still being
        fetched.
      */}
      <div aria-hidden className="sr-only">
        {order.map((s) => (
          <div key={s.label} className="relative h-px w-px overflow-hidden">
            <Image src={s.src} alt="" fill sizes="(max-width: 768px) 100vw, 768px" priority />
          </div>
        ))}
      </div>

      <div className="mt-11 flex flex-col items-center gap-6">
        <div
          className="relative w-full max-w-3xl overflow-hidden border border-white/10 bg-ink"
          style={{ aspectRatio: enterprise.screensAspect }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={screen.label}
              custom={direction}
              variants={reduce ? undefined : slideVariants}
              initial={reduce ? { opacity: 0 } : "enter"}
              animate={reduce ? { opacity: 1 } : "center"}
              exit={reduce ? { opacity: 0 } : "exit"}
              className="absolute inset-0"
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
              {screen.cursorTarget ? (
                <ScreenCursorAction
                  target={screen.cursorTarget}
                  nativeWidth={screen.nativeWidth ?? DEFAULT_NATIVE_WIDTH}
                  nativeHeight={screen.nativeHeight ?? DEFAULT_NATIVE_HEIGHT}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-center">
          <div>
            <Label className="block text-white/45">{screen.section}</Label>
            <Title as="h3" size="sm" weight="medium" className="mt-1">
              {screen.label}
            </Title>
            <Text size="body-sm" tone="muted" className="mx-auto mt-1.5 max-w-xl">
              {screen.caption}
            </Text>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause screen rotation" : "Play screen rotation"}
              className="text-white/45 transition-colors hover:text-white"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose a screen">
              {order.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={s.label}
                  onClick={() => go(i, i > index ? 1 : -1)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-accent-400" : "w-1.5 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Text size="body-sm" tone="muted" className="mx-auto mt-10 max-w-xl text-center">
        {enterprise.screensHeading.closingNote}
      </Text>
    </Section>
  );
}
