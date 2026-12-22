"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMedia";

/**
 * Once its bottom reaches the bottom of the screen, this block stays put so the next section can
 * slide up over it. Uses native sticky positioning: scrolling itself is untouched.
 */
export default function HoldBack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useMediaQuery(REDUCED_MOTION);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={height && !reduce ? "sticky" : ""} style={{ top: `calc(100svh - ${height}px)` }}>
      {children}
    </div>
  );
}
