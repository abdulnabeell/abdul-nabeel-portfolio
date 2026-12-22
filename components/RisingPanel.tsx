"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Dark background that slides up into place as its section arrives. Only the background moves.
 * The 64px travel is less than the section's top padding, so text always sits on the dark panel.
 */
export default function RisingPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const y = useTransform(scrollYProgress, [0, 1], [64, 0]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10">
      <motion.div className="h-full w-full bg-ink motion-reduce:transform-none!" style={{ y }} />
    </div>
  );
}
