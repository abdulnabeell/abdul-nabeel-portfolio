import Image from "next/image";
import type { Project } from "@/lib/data";
import ParallaxWindow from "./ParallaxWindow";

/**
 * A browser window on a neutral panel. Holds the project's real screenshot when one is set,
 * otherwise an abstract wireframe of the kind of product it is.
 */
export default function ProjectVisual({
  project,
  variant,
  priority = false,
  featured = false,
}: {
  project: Project;
  variant: number;
  priority?: boolean;
  featured?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden border border-line bg-panel ${featured ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[16/10]"}`}>
      <ParallaxWindow
        className={`absolute flex flex-col overflow-hidden border border-line bg-paper shadow-[0_24px_48px_-24px_rgba(23,23,23,0.18)] transition-transform duration-[1.2s] ease-out-expo motion-safe:group-hover:-translate-y-[2.5%] ${
          featured ? "inset-x-[6%] top-[8%] -bottom-[6%] md:inset-x-[14%] md:top-[10%]" : "inset-x-[7%] top-[8%] -bottom-[6%]"
        }`}
      >
        <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-line bg-paper px-3">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 truncate text-[11px] text-muted-strong">{project.domain ?? project.kind}</span>
        </div>
        {project.image ? (
          <div className="relative flex-1 overflow-hidden">
            <Image
              src={project.image}
              alt={`Home page of ${project.name}`}
              fill
              priority={priority}
              placeholder={project.blur ? "blur" : "empty"}
              blurDataURL={project.blur}
              sizes={featured ? "(min-width: 768px) 72vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="origin-top object-cover object-top transition-transform duration-700 ease-out-expo motion-safe:group-hover/media:scale-[1.06]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-sage opacity-0 transition-opacity duration-500 group-hover/media:opacity-[0.24]"
            />
          </div>
        ) : (
          <div aria-hidden className="relative flex-1 p-[5%] pb-[11%]">
            {wireframes[variant % wireframes.length]}
          </div>
        )}
      </ParallaxWindow>
    </div>
  );
}

const bar = "bg-line";
const accentHover = "transition-colors duration-700 group-hover:bg-sage";

const wireframes = [
  // SaaS catalog: sidebar + product grid
  <div key="saas" className="flex h-full gap-[4%]">
    <div className="flex w-[18%] flex-col gap-2">
      {[70, 90, 60, 80, 50].map((w, i) => (
        <div key={i} className={`h-1.5 ${i === 1 ? `bg-ink/70` : bar}`} style={{ width: `${w}%` }} />
      ))}
    </div>
    <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-[4%]">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1.5">
          <div className={`flex-1 ${i === 1 ? `bg-panel ${accentHover}` : "bg-panel"}`} />
          <div className={`h-1.5 w-3/4 ${bar}`} />
        </div>
      ))}
    </div>
  </div>,
  // Corporate site: hero statement + service columns
  <div key="corp" className="flex h-full flex-col justify-between">
    <div className="space-y-2">
      <div className="h-3 w-[62%] bg-ink/80" />
      <div className="h-3 w-[44%] bg-ink/80" />
      <div className={`mt-3 h-1.5 w-[30%] ${bar}`} />
    </div>
    <div className="grid h-[42%] grid-cols-5 gap-[3%]">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={`bg-panel ${i === 2 ? accentHover : ""}`} />
      ))}
    </div>
  </div>,
  // Business site: split hero with image blocks
  <div key="biz" className="grid h-full grid-cols-2 gap-[6%]">
    <div className="flex flex-col justify-center gap-2">
      <div className="h-3 w-[90%] bg-ink/80" />
      <div className="h-3 w-[70%] bg-ink/80" />
      <div className={`mt-2 h-1.5 w-[80%] ${bar}`} />
      <div className={`h-1.5 w-[60%] ${bar}`} />
      <div className={`mt-3 h-5 w-[40%] bg-ink/80 ${accentHover}`} />
    </div>
    <div className="grid grid-rows-[2fr_1fr] gap-[6%]">
      <div className="bg-panel" />
      <div className="grid grid-cols-3 gap-[6%]">
        <div className="bg-panel" />
        <div className="bg-panel" />
        <div className="bg-panel" />
      </div>
    </div>
  </div>,
  // Real-time ops app: request list with live status markers
  <div key="ops" className="flex h-full flex-col gap-[5%]">
    {[1, 0, 0, 1, 0].map((live, i) => (
      <div key={i} className="flex flex-1 items-center gap-3 border-b border-line">
        <span className={`h-2 w-2 shrink-0 rounded-full ${live ? "bg-sage" : "bg-line"}`} />
        <div className={`h-1.5 ${i === 0 ? "bg-ink/70" : bar}`} style={{ width: `${[38, 52, 30, 46, 40][i]}%` }} />
        <div className={`ml-auto h-1.5 w-[12%] ${bar}`} />
      </div>
    ))}
  </div>,
  // Storefront: product grid with cart
  <div key="shop" className="flex h-full flex-col gap-[5%]">
    <div className="flex items-center justify-between">
      <div className="h-2 w-[20%] bg-ink/80" />
      <div className={`h-4 w-4 rounded-full bg-panel ${accentHover}`} />
    </div>
    <div className="grid flex-1 grid-cols-4 gap-[3%]">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1.5">
          <div className="flex-1 bg-panel" />
          <div className={`h-1.5 w-4/5 ${bar}`} />
          <div className="h-1.5 w-2/5 bg-ink/60" />
        </div>
      ))}
    </div>
  </div>,
];
