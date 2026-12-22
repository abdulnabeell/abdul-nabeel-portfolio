"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** The section arrives as an inset card with round corners, which flatten as it reaches the top. */
export default function CoverPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] });
  const k = useTransform(scrollYProgress, [0.2, 1], [1, 0]);
  const clipPath = useMotionTemplate`inset(0px calc(min(3.2vw, 44px) * ${k}) 0px round calc(64px * ${k}) calc(64px * ${k}) 0px 0px)`;

  return (
    <div ref={ref} className="relative z-10">
      <motion.div className="motion-reduce:[clip-path:none]!" style={{ clipPath }}>
        {children}
      </motion.div>
    </div>
  );
}
