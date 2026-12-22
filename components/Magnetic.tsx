"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { FINE_POINTER, useMediaQuery } from "@/lib/useMedia";
import "./fill.css";

const spring = { stiffness: 180, damping: 14, mass: 0.4 };
/** Furthest the button travels, in px: reached when the pointer is at its edge. */
const PULL_X = 14;
const PULL_Y = 11;

/**
 * Pulls its child towards the mouse. Does nothing on touch screens or with reduced motion.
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
    x.set(((e.clientX - r.left) / r.width - 0.5) * 2 * PULL_X);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 2 * PULL_Y);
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
