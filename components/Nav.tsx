"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/data";
import Magnetic from "./Magnetic";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > last && y > 400);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in view.
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const highlighted = hovered ?? active;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-130%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
      >
        <nav aria-label="Primary" className="container-grid items-center">
          <a
            href="#top"
            className={`pointer-events-auto col-span-2 w-fit rounded-full px-3 py-2 text-[15px] font-semibold tracking-[-0.01em] transition-colors md:col-span-3 ${
              scrolled || open ? "bg-white/90 shadow-[0_6px_24px_-8px_rgba(23,23,23,0.18)] backdrop-blur-md" : ""
            }`}
          >
            {site.name}
          </a>

          {/* Floating pill with a sliding indicator */}
          <ul
            onMouseLeave={() => setHovered(null)}
            className="pointer-events-auto hidden items-center gap-1 justify-self-center rounded-full border border-line/70 bg-white/90 p-1.5 shadow-[0_10px_30px_-12px_rgba(23,23,23,0.25)] backdrop-blur-md md:col-span-6 md:flex"
          >
            {nav.map((item) => {
              const on = highlighted === item.id;
              return (
                <li key={item.id} className="relative">
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-sage"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    onMouseEnter={() => setHovered(item.id)}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`relative z-10 flex items-center rounded-full px-4 py-2 text-[14px] font-medium transition-colors lg:px-5 ${
                      on ? "text-ink" : "text-muted-strong hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden justify-self-end md:col-span-3 md:block">
            <Magnetic className="ml-auto w-fit">
              <a
                href={`mailto:${site.email}`}
                className="btn-fill pointer-events-auto inline-flex rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-paper shadow-[0_10px_30px_-12px_rgba(23,23,23,0.35)] [--fill-ink:var(--color-ink)] [--fill:var(--color-sage)]"
              >
                Get in touch
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="pointer-events-auto col-span-2 flex h-11 w-11 items-center justify-center justify-self-end rounded-full border border-line/70 bg-white/90 shadow-[0_10px_30px_-12px_rgba(23,23,23,0.25)] backdrop-blur-md md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-paper px-5 pb-8 pt-24 md:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex items-center justify-between py-4 text-4xl font-semibold tracking-[-0.03em]"
                  >
                    {item.label}
                    {active === item.id && (
                      <span className="rounded-full bg-sage px-3 py-1 text-xs font-medium tracking-normal text-ink">
                        You&rsquo;re here
                      </span>
                    )}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-2 text-[15px] text-muted-strong">
              <a href={`mailto:${site.email}`} className="link-underline w-fit text-ink">
                {site.email}
              </a>
              <div className="flex gap-6">
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-underline">GitHub</a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">LinkedIn</a>
                <a href={site.resume} download className="link-underline">Resume</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
