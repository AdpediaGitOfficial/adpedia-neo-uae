"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagButton } from "@/components/ui/Tag";
import { Text } from "@/components/ui/typography";
import { customerScreens, customerStartId, type ScreenAction } from "./customerScreens";
import { contractorScreens, contractorStartId } from "./contractorScreens";
import { workerScreens, workerStartId } from "./workerScreens";

const WIDTH = 390;
const HEIGHT = 844;

const DISPLAY_WIDTH = 260;
const SCALE = DISPLAY_WIDTH / WIDTH;
const DISPLAY_HEIGHT = HEIGHT * SCALE;

/**
 * The phone chrome renders a fixed 390×844 virtual canvas (matching
 * Buildora's real Figma frame) and scales it down to a fixed display size —
 * simpler and more robust than measuring the container at runtime, since
 * every screen's real layout (not pixel-positioned hotspots on an image)
 * needs a stable canvas width to lay out against.
 */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto overflow-hidden border border-white/10 bg-white" style={{ width: DISPLAY_WIDTH, height: DISPLAY_HEIGHT }}>
      <div className="relative" style={{ width: WIDTH, height: HEIGHT, transform: `scale(${SCALE})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}

type RoleScreenDef = {
  id: string;
  Content: React.ComponentType<{ onAction: (action: ScreenAction) => void }>;
  overlay?: { height: number; Render: React.ComponentType<{ onAction: (action: ScreenAction) => void }> };
};

/** Shared player for all three roles — a real array-based back-stack (push on
 * navigate, pop on back), a scrollable content layer sized to each screen's
 * own height, and a separately fixed-position overlay (action bar / bottom
 * nav) when the screen has one. */
function RolePlayer({ screens, startId }: { screens: RoleScreenDef[]; startId: string }) {
  const [stack, setStack] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState(startId);

  const screen = screens.find((s) => s.id === currentId) ?? screens[0];
  const Content = screen.Content;
  const Overlay = screen.overlay?.Render;
  const overlayHeight = screen.overlay?.height ?? 0;

  const handleAction = (action: ScreenAction) => {
    if (action.type === "back") {
      setStack((prev) => {
        if (prev.length === 0) return prev;
        const next = [...prev];
        const last = next.pop()!;
        setCurrentId(last);
        return next;
      });
      return;
    }
    setStack((prev) => [...prev, currentId]);
    setCurrentId(action.target);
  };

  const restart = () => {
    setStack([]);
    setCurrentId(startId);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <PhoneFrame>
        <div className="absolute inset-x-0 top-0 overflow-y-auto overscroll-contain" style={{ bottom: overlayHeight, width: WIDTH }}>
          <div key={currentId} style={{ minHeight: HEIGHT - overlayHeight }}>
            <Content onAction={handleAction} />
          </div>
        </div>
        {Overlay ? (
          <div className="absolute inset-x-0 bottom-0" style={{ height: overlayHeight, width: WIDTH }}>
            <Overlay onAction={handleAction} />
          </div>
        ) : null}
      </PhoneFrame>
      <button
        type="button"
        onClick={restart}
        disabled={stack.length === 0 && currentId === startId}
        className="mono-label inline-flex items-center gap-2 text-white/45 transition-colors hover:text-white disabled:opacity-30"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
        Restart
      </button>
    </div>
  );
}

/**
 * Buildora's clickable prototype — all three roles are the full, real app
 * journey (every real screen, real scroll, real back-navigation), built from
 * actual Figma content rather than a screenshot, since a flat image can't
 * show what's below the fold.
 */
export function BuildoraPrototype() {
  const [role, setRole] = useState<"Customer" | "Contractor" | "Worker">("Customer");

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="buildora-prototype-heading">
      <SectionHeading
        eyebrow="Try it yourself"
        title="Tap through the real flow."
        subtitle="Every role is the full real app — every real screen, real scrolling, and real back-navigation, not a recording."
        headingId="buildora-prototype-heading"
      />

      <div className="mt-11 flex flex-col items-center gap-4">
        <div role="tablist" aria-label="Choose a user role" className="flex flex-wrap justify-center gap-2">
          {(["Customer", "Contractor", "Worker"] as const).map((label) => (
            <TagButton key={label} role="tab" aria-selected={role === label} active={role === label} onClick={() => setRole(label)}>
              {label}
            </TagButton>
          ))}
        </div>

        {role === "Customer" ? (
          <RolePlayer screens={customerScreens} startId={customerStartId} />
        ) : role === "Contractor" ? (
          <RolePlayer screens={contractorScreens} startId={contractorStartId} />
        ) : (
          <RolePlayer screens={workerScreens} startId={workerStartId} />
        )}

        <Text size="caption" tone="muted" className="max-w-xs text-center">
          Tap the highlighted area to move to the next screen.
        </Text>
      </div>
    </Section>
  );
}
