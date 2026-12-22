"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { FINE_POINTER, useMediaQuery } from "@/lib/useMedia";

/**
 * The browser window inside a project panel. It drifts a few percent while the panel crosses the
 * viewport, on mouse devices at desktop widths only. The panel never moves, so layout stays still.
 */
export default function ParallaxWindow({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useMediaQuery(FINE_POINTER);
  const wide = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["2.5%", "-2.5%"]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div className="absolute inset-0" style={{ y: fine && wide ? y : 0 }}>
        <div className={className}>{children}</div>
      </motion.div>
    </div>
  );
}
