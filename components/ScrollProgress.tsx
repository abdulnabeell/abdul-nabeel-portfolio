"use client";

import { motion, useScroll } from "motion/react";

/** Sage bar on a light track along the top, showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[5px] bg-line motion-reduce:hidden">
      <motion.div className="h-full origin-left bg-sage" style={{ scaleX: scrollYProgress }} />
    </div>
  );
}
