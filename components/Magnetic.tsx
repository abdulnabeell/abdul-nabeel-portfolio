"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { FINE_POINTER, useMediaQuery } from "@/lib/useMedia";

const spring = { stiffness: 250, damping: 20, mass: 0.4 };
const clamp = (v: number) => Math.max(-6, Math.min(6, v));

/**
 * Pulls its child a few pixels towards the mouse. Does nothing on touch screens or with reduced motion.
 * The outer box stays put, so the hover area and the layout never move.
 */
export default function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const enabled = useMediaQuery(FINE_POINTER);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(clamp((e.clientX - r.left - r.width / 2) * 0.15));
    y.set(clamp((e.clientY - r.top - r.height / 2) * 0.3));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={className} onPointerMove={move} onPointerLeave={reset}>
      <motion.div className="flex flex-col" style={enabled ? { x: sx, y: sy } : { x: 0, y: 0 }}>
        {children}
      </motion.div>
    </div>
  );
}
