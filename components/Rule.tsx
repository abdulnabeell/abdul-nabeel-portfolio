"use client";

import { motion } from "motion/react";

/** Hairline that draws across the top of a section. The parent reserves its 1px. */
export default function Rule() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-0 -top-px h-px origin-left bg-line motion-reduce:transform-none!"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
