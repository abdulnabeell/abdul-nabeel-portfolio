import type { CSSProperties } from "react";
import { skills } from "@/lib/data";
import Appear from "./Appear";
import SectionHeader from "./SectionHeader";
import "./skills.css";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <SectionHeader id="skills" label="Skills" title="The tools I work with." />

      <div className="mt-12 md:mt-20">
        {skills.map((group) => (
          <Appear key={group.category} className="skill-row container-grid group/row">
            <div className="skill-body relative isolate col-span-4 border-t border-line py-6 transition-colors duration-500 group-hover/row:border-ink md:col-span-12 md:py-8">
              <div className="skill-shift grid grid-cols-4 gap-x-5 md:grid-cols-12 md:gap-x-6">
                <h3 className="relative col-span-4 mb-4 flex items-baseline gap-3 md:col-span-3 md:mb-0">
                  <span
                    aria-hidden
                    className="absolute left-0 top-[0.6em] h-2 w-2 origin-left scale-0 bg-sage transition-transform duration-500 ease-out-expo group-hover/row:scale-100"
                  />
                  <span className="text-xl font-medium tracking-[-0.02em] transition-transform duration-500 ease-out-expo group-hover/row:translate-x-5">
                    {group.category}
                  </span>
                  <span aria-hidden className="ml-auto text-sm tabular-nums text-muted-strong md:hidden">
                    {group.items.length}
                  </span>
                </h3>
                <ul className="col-span-4 flex flex-wrap gap-2 md:col-span-8">
                  {group.items.map((item, i) => (
                    <li key={item} className="skill-chip" style={{ "--i": i } as CSSProperties}>
                      <span className="inline-block cursor-default rounded-[3px] border border-line bg-paper px-3.5 py-2 text-[15px] leading-none transition-[background-color,border-color,transform] duration-300 motion-safe:hover:-translate-y-0.5 hover:border-sage hover:bg-sage">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p aria-hidden className="hidden text-right text-sm tabular-nums text-muted-strong md:col-span-1 md:block">
                  {String(group.items.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </Appear>
        ))}
        <div className="container-grid">
          <div className="col-span-4 border-t border-line md:col-span-12" />
        </div>
      </div>
    </section>
  );
}
