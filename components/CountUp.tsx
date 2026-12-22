"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "@/lib/useMedia";

/**
 * Counts the number inside a value such as "40%" or "<100ms" up from zero, once, when the whole metrics block is on screen.
 * The real value is what the server renders and what screen readers hear, and it reserves the
 * width so nothing shifts while counting.
 */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(\D*)$/);
    if (!el || !match || window.matchMedia(REDUCED_MOTION).matches) return;
    const [, prefix, digits, suffix] = match;
    const show = (n: number) => (el.textContent = `${prefix}${Math.round(n)}${suffix}`);
    show(0);

    // Watch the block, so the four numbers start together. On a screen too short to hold it,
    // ask for as much as can fit.
    const block = el.closest("dl") ?? el;
    const full = Math.min(0.98, (window.innerHeight * 0.9) / block.getBoundingClientRect().height);
    let controls: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < full) return;
        io.disconnect();
        controls = animate(0, Number(digits), {
          duration: 1.5,
          ease: [0.33, 0, 0.3, 1],
          onUpdate: show,
          onComplete: () => (el.textContent = value),
        });
      },
      { threshold: full },
    );
    io.observe(block);

    return () => {
      io.disconnect();
      controls?.stop();
      el.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="relative inline-block">
        <span className="invisible">{value}</span>
        <span ref={ref} className="absolute left-0 top-0 whitespace-nowrap">
          {value}
        </span>
      </span>
    </>
  );
}
