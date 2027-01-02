"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { EnterpriseScreen } from "@/lib/products";

const EASE = [0.16, 1, 0.3, 1] as const;

const cursorVariants: Variants = {
  hidden: { opacity: 0, x: -26, y: -20 },
  show: {
    opacity: [0, 1, 1, 0],
    x: [-26, 0, 0, 0],
    y: [-20, 0, 0, 0],
    transition: { duration: 2.2, times: [0, 0.4, 0.82, 1], ease: EASE },
  },
};

const ringVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: [0, 0, 0.75, 0],
    scale: [0.5, 0.5, 1.8, 2.2],
    transition: { duration: 2.2, times: [0, 0.4, 0.56, 0.82], ease: "easeOut" },
  },
};

const labelVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: {
    opacity: [0, 0, 1, 1, 0],
    y: [4, 4, 0, 0, 0],
    transition: { duration: 2.2, times: [0, 0.42, 0.5, 0.82, 1], ease: EASE },
  },
};

/**
 * A one-shot "someone just clicked this" animation overlaid on a static
 * screenshot — a cursor moves to a real button, clicks it, and a label
 * names it — so the real-screens gallery reads as a live product instead of
 * flat images. Plays once when scrolled into view; skipped entirely under
 * reduced motion, since it's decorative rather than informational.
 */
export function ScreenCursorAction({
  target,
  nativeWidth,
  nativeHeight,
}: {
  target: NonNullable<EnterpriseScreen["cursorTarget"]>;
  /** The screen image's own native pixel size — cursorTarget coordinates are in this space. */
  nativeWidth: number;
  nativeHeight: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  const leftPct = (target.x / nativeWidth) * 100;
  const topPct = (target.y / nativeHeight) * 100;

  return (
    <motion.div
      className="pointer-events-none absolute z-10"
      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
    >
      <motion.span
        aria-hidden
        variants={ringVariants}
        className="absolute left-0 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400"
      />
      <motion.span
        aria-hidden
        variants={cursorVariants}
        className="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-ink"
      />
      <motion.span
        aria-hidden
        variants={labelVariants}
        className="mono-label absolute left-3 top-3 whitespace-nowrap border border-white/10 bg-ink-700 px-2 py-1 text-white"
      >
        {target.label}
      </motion.span>
    </motion.div>
  );
}
