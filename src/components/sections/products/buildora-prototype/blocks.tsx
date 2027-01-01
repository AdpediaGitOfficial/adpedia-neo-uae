"use client";

import Image from "next/image";
import { ChevronLeft, Home, Briefcase, Store, MessageCircle, User, Star, ShieldCheck, ShieldCheck as VerifiedBadge, Camera, Plus, Minus, Check } from "lucide-react";

/**
 * Shared building blocks for the real Buildora screen components — these
 * render Buildora's own UI (white surface, navy text, coral accent) rather
 * than this site's own dark/indigo design language, since the phone frame is
 * a faithful reproduction of Buildora's product, not a host-site section.
 */

export const navy = "#07103a";
export const coral = "#ee6a4d";

export function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      aria-label="Back"
      onClick={onBack}
      className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#07103a]"
    >
      <ChevronLeft className="h-5 w-5" aria-hidden />
    </button>
  );
}

/** Invisible hit target for screens whose hero photo already shows the real
 * back-arrow baked in — avoids drawing a second, visually duplicate circle. */
export function PhotoBackHit({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      aria-label="Back"
      onClick={onBack}
      className="absolute left-5 top-9 h-11 w-11 rounded-full"
    />
  );
}

/** Real photo, filling its container (use inside a sized wrapper). */
export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={"relative overflow-hidden rounded-xl " + className}>
      <Image src={src} alt={alt} fill sizes="350px" className="object-cover" />
    </div>
  );
}

/** Full-bleed top banner photo (hero), square corners, for profile screens. */
export function HeroPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={"relative w-full overflow-hidden " + className}>
      <Image src={src} alt={alt} fill sizes="390px" className="object-cover" />
    </div>
  );
}

export function ScreenHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[22px] font-bold leading-tight text-[#07103a]">{children}</h3>;
}

export function ScreenSubtext({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-[13px] text-[#07103a]/60">{children}</p>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h4 className="mt-6 mb-3 text-[15px] font-bold text-[#07103a]">{children}</h4>;
}

export function Chip({ active, children, onClick }: { active?: boolean; children: React.ReactNode; onClick?: () => void }) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={
        "rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-semibold " +
        (active ? "border-[#07103a] bg-[#07103a] text-white" : "border-black/15 text-[#07103a]")
      }
    >
      {children}
    </Tag>
  );
}

export function InfoCallout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-xl bg-[#07103a]/5 p-4 text-[13px] text-[#07103a]/80">
      {title ? <p className="mb-1 font-bold text-[#07103a]">{title}</p> : null}
      <p>{children}</p>
    </div>
  );
}

export function Avatar({ initials, tint = "#dbe2ea" }: { initials: string; tint?: string }) {
  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-[#07103a]"
      style={{ backgroundColor: tint }}
    >
      {initials}
    </div>
  );
}

export function PhotoBlock({ tint = "#dbe2ea", className = "" }: { tint?: string; className?: string }) {
  return <div className={"rounded-xl " + className} style={{ backgroundColor: tint }} />;
}

export function AvatarPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
      <Image src={src} alt={alt} fill sizes="56px" className="object-cover" />
    </div>
  );
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 align-middle">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < value ? "fill-[#07103a] text-[#07103a]" : "text-black/20"}
        />
      ))}
    </span>
  );
}

export function StarPicker({ value, onRate }: { value: number; onRate: (n: number) => void }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <button key={i} type="button" aria-label={`${i + 1} star${i === 0 ? "" : "s"}`} onClick={() => onRate(i + 1)}>
          <Star width={26} height={26} className={i < value ? "fill-[#07103a] text-[#07103a]" : "text-black/20"} />
        </button>
      ))}
    </span>
  );
}

export function ListRow({
  title,
  subtitle,
  meta,
  initials,
  photoSrc,
  onClick,
}: {
  title: string;
  subtitle?: string;
  meta?: string;
  initials?: string;
  photoSrc?: string;
  onClick?: () => void;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag type={onClick ? "button" : undefined} onClick={onClick} className="flex w-full items-center gap-3 border-b border-black/10 py-4 text-left">
      {photoSrc ? <Photo src={photoSrc} alt="" className="h-14 w-14 shrink-0" /> : initials ? <Avatar initials={initials} /> : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-bold text-[#07103a]">{title}</span>
        {subtitle ? <span className="block truncate text-[13px] text-[#07103a]/60">{subtitle}</span> : null}
      </span>
      {meta ? <span className="shrink-0 text-[13px] font-semibold text-[#07103a]/70">{meta}</span> : null}
    </Tag>
  );
}

export function PriceCard({
  tagline,
  name,
  meta,
  price,
  availability,
  onChoose,
}: {
  tagline: string;
  name: string;
  meta: string;
  price: string;
  availability: string;
  onChoose?: () => void;
}) {
  const Tag = onChoose ? "button" : "div";
  return (
    <Tag type={onChoose ? "button" : undefined} onClick={onChoose} className="mb-3 block w-full rounded-xl border border-black/10 p-4 text-left">
      <div className="flex items-start justify-between">
        <span className="text-[12px] text-[#07103a]/55">{tagline}</span>
        <span className="text-[18px] font-bold text-[#07103a]">{price}</span>
      </div>
      <p className="mt-1 text-[15px] font-bold text-[#07103a]">{name}</p>
      <p className="text-[12px] text-[#07103a]/55">{meta}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-[13px] text-[#07103a]/70">{availability}</span>
        {onChoose ? <span className="text-[13px] font-bold text-[#3b5bdb]">Choose</span> : null}
      </div>
    </Tag>
  );
}

export function StatCols({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="mt-5 flex gap-8">
      {stats.map((s) => (
        <div key={s.label}>
          <p className="text-[17px] font-bold text-[#07103a]">{s.value}</p>
          <p className="text-[12px] text-[#07103a]/55">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function TrustRow({ label, value, good = true }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="flex items-center gap-3 border-b border-black/10 py-3">
      <ShieldCheck className={"h-[18px] w-[18px] shrink-0 " + (good ? "text-[#3b5bdb]" : "text-[#07103a]/40")} aria-hidden />
      <span className="flex-1 text-[14px] text-[#07103a]/80">{label}</span>
      <span className="text-[13px] font-semibold text-[#07103a]">{value}</span>
    </div>
  );
}

export function PrimaryAction({ children, onClick, wide = true }: { children: React.ReactNode; onClick?: () => void; wide?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={"rounded-xl bg-[#07103a] px-5 py-4 text-[14px] font-bold text-white " + (wide ? "flex-1" : "")}
    >
      {children}
    </button>
  );
}

export function SecondaryAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex-1 rounded-xl border border-black/15 px-5 py-4 text-[14px] font-bold text-[#07103a]">
      {children}
    </button>
  );
}

/** Coral-filled CTA — reserved for the Welcome screen's primary action,
 * matching the real app's sparing use of the brand accent color. */
export function CoralAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full rounded-xl bg-[#ee6a4d] px-5 py-4 text-[14px] font-bold text-[#07103a]">
      {children}
    </button>
  );
}

export function OutlineAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full rounded-xl border border-white/30 px-5 py-4 text-[14px] font-bold text-white">
      {children}
    </button>
  );
}

export function LangChip({ active, children }: { active?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={
        "flex-1 rounded-xl border px-3 py-2.5 text-center text-[13px] font-bold " +
        (active ? "border-white bg-white text-[#07103a]" : "border-white/35 text-white")
      }
    >
      {children}
    </span>
  );
}

/** Fixed bottom "Action bar" overlay — one or two buttons. */
export function ActionBar({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full items-center gap-2.5 border-t border-black/10 bg-white px-5">{children}</div>;
}

const navIcon = { Home, Briefcase, Store, MessageCircle, User } as const;

const defaultTabs: { id: "home" | "jobs" | "shops" | "messages" | "account"; label: string; icon: keyof typeof navIcon }[] = [
  { id: "home", label: "Home", icon: "Home" },
  { id: "jobs", label: "My jobs", icon: "Briefcase" },
  { id: "shops", label: "Shops", icon: "Store" },
  { id: "messages", label: "Messages", icon: "MessageCircle" },
  { id: "account", label: "Account", icon: "User" },
];

/** Fixed bottom tab "Navigation" overlay. Pass `tabs` to use Contractor's or
 * Worker's own real tab set/labels instead of Customer's default one. */
export function BottomNav<T extends string = "home" | "jobs" | "shops" | "messages" | "account">({
  active,
  onNavigate,
  tabs,
}: {
  active: T;
  onNavigate: (tab: T) => void;
  tabs?: { id: T; label: string; icon: keyof typeof navIcon }[];
}) {
  const resolvedTabs = tabs ?? (defaultTabs as unknown as { id: T; label: string; icon: keyof typeof navIcon }[]);
  return (
    <div className="flex h-full items-center justify-around border-t border-black/10 bg-white px-1">
      {resolvedTabs.map((t) => {
        const Icon = navIcon[t.icon];
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onNavigate(t.id)}
            className={"flex flex-col items-center gap-1 px-1 text-[10px] font-semibold " + (isActive ? "text-[#07103a]" : "text-[#07103a]/40")}
          >
            <Icon className="h-5 w-5" aria-hidden />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export function GridTile({
  title,
  meta,
  tint = "#dbe2ea",
  photoSrc,
  onClick,
}: {
  title: string;
  meta?: string;
  tint?: string;
  photoSrc?: string;
  onClick?: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="text-left">
      {photoSrc ? <Photo src={photoSrc} alt="" className="mb-2 aspect-square" /> : <PhotoBlock tint={tint} className="mb-2 aspect-square" />}
      <p className="text-[14px] font-bold text-[#07103a]">{title}</p>
      {meta ? <p className="text-[12px] text-[#07103a]/55">{meta}</p> : null}
    </button>
  );
}

/** On/off toggle, e.g. "I am free for new projects". */
export function Toggle({ on }: { on: boolean }) {
  return (
    <span className={"relative inline-flex h-7 w-12 shrink-0 items-center rounded-full " + (on ? "bg-[#07103a]" : "bg-black/15")}>
      <span className={"absolute h-5 w-5 rounded-full bg-white transition-all " + (on ? "left-6" : "left-1")} />
    </span>
  );
}

export function ToggleRow({ title, subtitle, on }: { title: string; subtitle?: string; on: boolean }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-bold text-[#07103a]">{title}</span>
        {subtitle ? <span className="block text-[12px] text-[#07103a]/55">{subtitle}</span> : null}
      </span>
      <Toggle on={on} />
    </div>
  );
}

/** Quantity/price stepper with a central value, e.g. "₹950" with -/+ buttons. */
export function Stepper({ value, onChange }: { value: string; onChange?: (dir: "down" | "up") => void }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-black/10 px-3 py-3">
      <button type="button" aria-label="Decrease" onClick={() => onChange?.("down")} className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/5">
        <Minus className="h-4 w-4 text-[#07103a]" aria-hidden />
      </button>
      <span className="text-[22px] font-bold text-[#07103a]">{value}</span>
      <button type="button" aria-label="Increase" onClick={() => onChange?.("up")} className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/5">
        <Plus className="h-4 w-4 text-[#07103a]" aria-hidden />
      </button>
    </div>
  );
}

/** Step-progress dots for multi-step join/signup flows, e.g. "2 of 4". */
export function ProgressDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex flex-1 gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={"h-1 flex-1 rounded-full " + (i < step ? "bg-[#07103a]" : "bg-black/10")} />
        ))}
      </div>
      <span className="ml-3 shrink-0 text-[12px] text-[#07103a]/50">
        {step} of {total}
      </span>
    </div>
  );
}

/** Small verified checkmark badge shown next to a trusted business's name. */
export function VerifiedMark() {
  return <VerifiedBadge className="inline h-4 w-4 text-[#3b5bdb]" aria-hidden />;
}

export function CheckBox({ checked }: { checked: boolean }) {
  return (
    <span
      className={
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border " +
        (checked ? "border-[#07103a] bg-[#07103a]" : "border-black/20")
      }
    >
      {checked ? <Check className="h-4 w-4 text-white" aria-hidden /> : null}
    </span>
  );
}

export function CameraGalleryRow({ onCamera, onGallery }: { onCamera?: () => void; onGallery?: () => void }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      <button type="button" onClick={onCamera} className="flex h-28 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 text-[13px] font-semibold text-[#07103a]/70">
        <Camera className="h-5 w-5" aria-hidden /> Camera
      </button>
      <button type="button" onClick={onGallery} className="flex h-28 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 text-[13px] font-semibold text-[#07103a]/70">
        <Plus className="h-5 w-5" aria-hidden /> Gallery
      </button>
    </div>
  );
}
