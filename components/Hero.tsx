"use client";

import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { hero, site } from "@/lib/data";
import Reveal from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;
const base = 0.95; // starts as the intro curtain lifts

function FadeIn({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay: base + delay }}
    >
      {children}
    </motion.div>
  );
}

/** Opening screen: the name set large across the grid. */
export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="flex flex-col pt-16 md:min-h-[100svh]">
      {/* The name, set across the full width of the grid. */}
      <div className="container-grid flex-1 content-end pb-8 pt-16 md:pb-10">
        <h1 className="col-span-4 text-[clamp(3.5rem,18vw,18rem)] font-bold leading-[0.86] tracking-[-0.055em] [word-spacing:0.12em] md:col-span-12 md:text-[clamp(4rem,min(18.5vw,30svh),18rem)]">
          <span className="sr-only">
            {site.name}, {site.role}
          </span>
          <span aria-hidden>
            <Reveal immediate delay={base}>
              {site.firstName}
            </Reveal>
            <Reveal immediate delay={base + 0.08}>
              {site.lastName}
            </Reveal>
          </span>
        </h1>
      </div>

      <div className="container-grid relative z-30 border-t border-line bg-paper pb-8 pt-6 md:pb-10 md:pt-8">
        <FadeIn delay={0.25} className="col-span-4 mb-8 md:col-span-3 md:mb-0">
          <a href="#contact" className="inline-flex items-center gap-2.5 text-[15px] text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            <span className="link-underline">{site.availability}</span>
          </a>
          <p className="mt-2 text-[15px] text-muted-strong">{site.location}</p>
        </FadeIn>

        <FadeIn delay={0.35} className="col-span-4 md:col-span-6">
          <p className="max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.025em]">
            {hero.headline}
          </p>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-muted-strong">{hero.intro}</p>
        </FadeIn>

        <FadeIn
          delay={0.45}
          className="col-span-4 mt-8 flex flex-col gap-3 sm:flex-row md:col-span-3 md:mt-0 md:flex-col md:items-stretch"
        >
          <a
            href="#work"
            className="group inline-flex h-12 items-center justify-between gap-3 bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-[#2b2b2b]"
          >
            Explore my work
            <ArrowDown size={17} strokeWidth={1.75} className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5" />
          </a>
          <a
            href={site.resume}
            download
            className="group inline-flex h-12 items-center justify-between gap-3 border border-ink px-5 text-[15px] font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Download resume
            <Download size={17} strokeWidth={1.75} />
          </a>
          <div className="mt-2 flex gap-6 text-[15px] text-muted-strong">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
              LinkedIn
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
