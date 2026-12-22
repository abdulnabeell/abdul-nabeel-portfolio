import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";
import { projects, type Project } from "@/lib/data";
import ProjectMedia from "./ProjectMedia";
import ProjectReveal from "./ProjectReveal";
import ProjectVisual from "./ProjectVisual";
import SectionHeader from "./SectionHeader";
import Rise from "./Rise";

function VisitLink({ project }: { project: Project }) {
  if (!project.url) return null;
  return (
    <Magnetic className="w-fit">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-[15px] font-medium"
      >
        Visit {project.domain}
        <span className="relative block h-[17px] w-[17px] overflow-hidden">
          <ArrowUpRight
            size={17}
            strokeWidth={1.75}
            className="absolute transition-transform duration-500 ease-out-expo group-hover:-translate-y-full group-hover:translate-x-full"
          />
          <ArrowUpRight
            size={17}
            strokeWidth={1.75}
            className="absolute -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Magnetic>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <p className="text-[15px] text-muted-strong">
      {project.kind}
      {project.context && <span className="block">Built at {project.context}</span>}
    </p>
  );
}

function BuiltList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <div>
      <h4 className="text-sm text-muted-strong">What I built</h4>
      <ul className={`mt-3 border-t border-line ${columns ? "sm:columns-2 sm:gap-x-8" : ""}`}>
        {items.map((b) => (
          <li key={b} className="break-inside-avoid border-b border-line py-2.5 text-[15px] leading-snug">
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tech({ tech }: { tech?: string[] }) {
  if (!tech) return null;
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-1.5 text-[14px] text-muted-strong">
      {tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function ProjectRow({ project, index, priority = false }: { project: Project; index: number; priority?: boolean }) {
  return (
    <article className="group container-grid border-t border-line py-10 md:py-14">
      <div className="col-span-4 md:col-span-7">
        <ProjectReveal>
          <ProjectMedia href={project.url}>
            <ProjectVisual project={project} variant={index} priority={priority} />
          </ProjectMedia>
        </ProjectReveal>
      </div>

      <div className="col-span-4 mt-8 flex flex-col md:col-span-5 md:mt-0 md:pl-6 lg:pl-10">
        <Rise>
          <Meta project={project} />
        </Rise>
        <Rise>
          <h3 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {project.name}
          </h3>
        </Rise>
        <Rise>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink/80">{project.description}</p>
        </Rise>
        <Rise className="mt-8">
          <BuiltList items={project.built} />
        </Rise>
        {project.tech && (
          <Rise className="mt-6">
            <Tech tech={project.tech} />
          </Rise>
        )}
        {project.url && (
          <Rise className="mt-8 md:mt-auto md:pt-8">
            <VisitLink project={project} />
          </Rise>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <SectionHeader id="work" label="Selected work" title="Things I've helped ship." />
      <div className="mt-12 md:mt-20">
        {projects.map((p, i) => (
          <ProjectRow key={p.name} project={p} index={i} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}
