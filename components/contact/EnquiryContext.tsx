"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { scrollToSection } from "@/lib/scroll";

type EnquiryContextValue = {
  pendingSlug: string | null;
  /**
   * Set the next project slug the contact form should preselect, then smooth-scroll to #contact.
   * Pass null to clear.
   */
  enquireAbout: (slug: string | null) => void;
  /**
   * Called by the form once it has applied `pendingSlug` so we don't keep re-applying it.
   */
  consume: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  const enquireAbout = useCallback((slug: string | null) => {
    setPendingSlug(slug);
    if (slug) {
      scrollToSection("contact");
    }
  }, []);

  const consume = useCallback(() => {
    setPendingSlug(null);
  }, []);

  const value = useMemo<EnquiryContextValue>(
    () => ({ pendingSlug, enquireAbout, consume }),
    [pendingSlug, enquireAbout, consume],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  return (
    useContext(EnquiryContext) ?? {
      pendingSlug: null,
      enquireAbout: () => {},
      consume: () => {},
    }
  );
}
