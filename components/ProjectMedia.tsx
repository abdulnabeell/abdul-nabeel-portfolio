"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMedia";

/**
 * Makes a project visual clickable. On mouse devices a small "Visit site" label follows the pointer
 * while it is over the image; the normal cursor stays visible, so nothing about usability changes.
 */
export default function ProjectMedia({ href, children }: { href?: string; children: ReactNode }) {
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  const reduce = useMediaQuery(REDUCED_MOTION);

  if (!href) return <>{children}</>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden
      className="group/media relative block"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
    >
      {children}
      <AnimatePresence>
        {hover && (
          <motion.span
            style={{ x: reduce ? x : sx, y: reduce ? y : sy }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute left-0 top-0 z-10 ml-4 mt-4 inline-flex items-center gap-1.5 whitespace-nowrap bg-ink px-3 py-2 text-[13px] font-medium text-paper"
          >
            Visit site
            <ArrowUpRight size={14} strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
    </a>
  );
}
