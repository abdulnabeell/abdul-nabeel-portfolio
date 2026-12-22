"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "@/lib/useMedia";

/**
 * Counts the number inside a value such as "40%" or "<100ms" up from zero, once, when first seen.
 * The real value is what the server renders and what screen readers hear, and it reserves the
 * width so nothing shifts while counting.
 */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(\D*)$/);
    if (!el || !match || window.matchMedia(REDUCED_MOTION).matches) return;
    // Already on screen (reload or deep link): leave the finished number alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const [, prefix, digits, suffix] = match;
    const show = (n: number) => (el.textContent = `${prefix}${Math.round(n)}${suffix}`);
    show(0);

    let controls: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        controls = animate(0, Number(digits), {
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: show,
          onComplete: () => (el.textContent = value),
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);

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
