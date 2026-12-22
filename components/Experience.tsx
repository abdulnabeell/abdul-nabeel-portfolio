import { experience } from "@/lib/data";
import CountUp from "./CountUp";
import SectionHeader from "./SectionHeader";
import Rise from "./Rise";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <SectionHeader id="experience" label="Experience" title="Where I've been building." />

      <ol className="mt-12 md:mt-20">
        {experience.map((job) => (
          <li key={job.company} className="container-grid">
            {/* Dates column */}
            <Rise className="col-span-4 pb-4 md:col-span-3 md:pb-0 md:pt-1">
              <p className="text-[15px] font-medium tabular-nums">{job.period}</p>
              <p className="mt-1 text-[15px] text-muted-strong">{job.location}</p>
            </Rise>

            {/* Timeline rail + entry */}
            <div className="relative col-span-4 border-l border-line pb-20 pl-6 md:col-span-9 md:pb-28 md:pl-10 [li:last-child_&]:pb-4">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-2.5 h-[9px] w-[9px] rounded-full ${
                  job.current ? "bg-sage ring-4 ring-sage-soft" : "border border-muted bg-paper"
                }`}
              />
              <Rise>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {job.role}
                </h3>
              </Rise>
              <Rise>
                <p className="mt-1 text-lg text-muted-strong">
                  {job.company}
                  {job.current && <span className="ml-3 align-middle text-sm text-ink">Current role</span>}
                </p>
              </Rise>

              {job.metrics && (
                <dl
                  className="mt-10 grid max-w-[760px] grid-cols-2 border-t border-line"
                >
                  {job.metrics.map((m, i) => (
                    <Rise
                      key={m.label}
                      className={`flex flex-col-reverse border-b border-line py-6 pr-4 md:py-8 ${
                        i % 2 === 1 ? "border-l pl-4 md:pl-8" : ""
                      }`}
                    >
                      <dt className="mt-3 max-w-[22ch] text-sm leading-snug text-muted-strong">{m.label}</dt>
                      <dd className="text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                        <CountUp value={m.value} />
                      </dd>
                    </Rise>
                  ))}
                </dl>
              )}

              <ul className="mt-10 max-w-[68ch] space-y-3.5">
                {job.highlights.map((h) => (
                  <Rise as="li" key={h} className="relative pl-5 text-[16px] leading-relaxed text-ink/85">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-muted" />
                    {h}
                  </Rise>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
