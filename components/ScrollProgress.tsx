"use client";

import { motion, useScroll } from "motion/react";

/** Thin sage line along the top showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-sage motion-reduce:hidden"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
