"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ContactModal } from "@/components/ui/ContactModal";

/** Optional starting values for the modal — e.g. a product page scoping the enquiry to that concept. */
export type ContactModalPrefill = { message?: string; service?: string; concept?: string; source?: string };

type ContactModalContextValue = {
  openContactModal: (prefill?: ContactModalPrefill) => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

/**
 * Hosts the quick-contact modal once at the root and exposes `openContactModal`
 * to anything beneath it — the header's desktop CTA and the mobile menu's CTA
 * are siblings, so lifting the open state into a provider avoids prop-drilling
 * it between them.
 */
export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<ContactModalPrefill | undefined>(undefined);

  const openContactModal = useCallback((next?: ContactModalPrefill) => {
    setPrefill(next);
    setOpen(true);
  }, []);
  const closeContactModal = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openContactModal }), [openContactModal]);

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <ContactModal open={open} onClose={closeContactModal} prefill={prefill} />
    </ContactModalContext.Provider>
  );
}

export function useContactModal(): ContactModalContextValue {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error("useContactModal must be used within a ContactModalProvider");
  return ctx;
}
