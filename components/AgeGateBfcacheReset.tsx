"use client";

import { useEffect } from "react";

/**
 * Po návrate Späť z inej domény obnoví stránku z bfcache bez plného načítania —
 * potom prvý klik nemusí správne znova spustiť gate. Plný reload obnoví stav.
 */
export function AgeGateBfcacheReset() {
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        window.location.reload();
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);
  return null;
}
