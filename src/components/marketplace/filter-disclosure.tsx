"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Keep desktop filters visible and collapse an initially unfiltered mobile view. */
export function FilterDisclosure({ children, activeCount, label }: { children: ReactNode; activeCount: number; label: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const sync = () => { if (details.current) details.current.open = !media.matches || activeCount > 0; };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [activeCount]);
  return <details ref={details} className="filter-disclosure" open><summary>{label}{activeCount > 0 && <span className="filter-active">{activeCount} active</span>}<span aria-hidden="true">⌄</span></summary><div className="filter-fields">{children}</div></details>;
}
