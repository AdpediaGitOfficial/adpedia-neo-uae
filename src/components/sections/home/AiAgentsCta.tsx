"use client";

import { Button } from "@/components/ui/Button";
import { useContactModal } from "@/components/providers/ContactModalProvider";

/** Client-only CTA so the rest of AiAgentsSection stays a server component. */
export function AiAgentsCta({ label }: { label: string }) {
  const { openContactModal } = useContactModal();
  return (
    <Button size="lg" onClick={() => openContactModal({ source: "ai_agents_section" })}>
      {label}
    </Button>
  );
}
