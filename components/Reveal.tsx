"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
};

/** Masked line reveal: the text rises out of its own baseline. Used for headings only. */
export default function Reveal({ children, delay = 0, className = "", immediate = false }: Props) {
  // Observe the (unclipped) wrapper, not the translated child, so visibility is detected reliably.
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const show = immediate || inView;

  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block will-change-transform motion-reduce:transform-none!"
        initial={{ y: "105%" }}
        animate={{ y: show ? "0%" : "105%" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
