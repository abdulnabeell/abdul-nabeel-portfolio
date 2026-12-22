"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Marks an element with `data-in` once it is 20% up into the screen. The effect itself is plain CSS
 * in the file of whoever uses it. Elements arriving together get `--batch` 0, 1, 2… so they can stagger.
 */
let observer: IntersectionObserver | undefined;
const waiting = new Set<Element>();

function show(el: Element, order: number) {
  (el as HTMLElement).style.setProperty("--batch", String(Math.min(order, 7)));
  el.setAttribute("data-in", "");
  observer?.unobserve(el);
  waiting.delete(el);
}

function watch(el: Element) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const e of entries) {
          const passed = e.boundingClientRect.bottom < 0;
          if (e.isIntersecting || passed) show(e.target, passed ? 0 : order++);
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    // The last items on the page can never reach the 20% line, so reveal them at the very end.
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 4) return;
        let order = 0;
        waiting.forEach((w) => w.getBoundingClientRect().top < window.innerHeight && show(w, order++));
      },
      { passive: true },
    );
  }
  waiting.add(el);
  observer.observe(el);
}

type Props = {
  as?: "div" | "li" | "p" | "span";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export default function Appear({ as = "div", children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.hasAttribute("data-in")) return;
    watch(el);
    return () => {
      observer?.unobserve(el);
      waiting.delete(el);
    };
  }, []);
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} {...rest}>
      {children}
    </Tag>
  );
}
