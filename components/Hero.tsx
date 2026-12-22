import { ArrowDown, Download } from "lucide-react";
import Magnetic from "./Magnetic";
import { hero, site } from "@/lib/data";

/* Opening timing lives here; the keyframes are in globals.css. Everything has settled by 1.5s. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em] -mb-[0.02em]">
      <span className="intro-line block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

function FadeIn({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <div className={`intro-fade ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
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
            <Line delay={0.1}>{site.firstName}</Line>
            <Line delay={0.28}>{site.lastName}</Line>
          </span>
        </h1>
      </div>

      <div className="container-grid relative z-30 border-t border-line bg-paper pb-8 pt-6 md:pb-10 md:pt-8">
        <FadeIn delay={0.7} className="col-span-4 mb-8 md:col-span-3 md:mb-0">
          <a href="#contact" className="inline-flex items-center gap-2.5 text-[15px] text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            <span className="link-underline">{site.availability}</span>
          </a>
          <p className="mt-2 text-[15px] text-muted-strong">{site.location}</p>
        </FadeIn>

        <FadeIn delay={0.8} className="col-span-4 md:col-span-6">
          <p className="max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.025em]">
            {hero.headline}
          </p>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-muted-strong">{hero.intro}</p>
        </FadeIn>

        <FadeIn
          delay={0.9}
          className="col-span-4 mt-8 flex flex-col gap-3 sm:flex-row md:col-span-3 md:mt-0 md:flex-col md:items-stretch"
        >
          <Magnetic>
            <a
              href="#work"
              className="group inline-flex h-12 items-center justify-between gap-3 btn-fill bg-ink px-5 text-[15px] font-medium text-paper [--fill-ink:var(--color-ink)] [--fill:var(--color-sage)]"
            >
              Explore my work
              <ArrowDown size={17} strokeWidth={1.75} className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.resume}
              download
              className="group inline-flex h-12 items-center justify-between gap-3 btn-fill border border-ink px-5 text-[15px] font-medium [--fill-ink:var(--color-paper)] [--fill:var(--color-ink)]"
            >
              Download resume
              <Download size={17} strokeWidth={1.75} />
            </a>
          </Magnetic>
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
