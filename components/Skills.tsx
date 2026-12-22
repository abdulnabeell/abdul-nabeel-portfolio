"use client";

import { motion } from "motion/react";
import { skills } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <SectionHeader id="skills" label="Skills" title="The tools I work with." />

      <div className="group/skills mt-12 md:mt-20">
        {skills.map((group, gi) => (
          <div key={group.category} className="container-grid group/row transition-opacity duration-300 group-hover/skills:opacity-55 hover:opacity-100!">
            <div className="col-span-4 grid grid-cols-subgrid border-t border-line py-6 transition-colors duration-500 group-hover/row:border-ink md:col-span-12 md:py-8">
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
                  <motion.li
                    key={item}
                    className="motion-reduce:transform-none! motion-reduce:opacity-100!"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.04 * i + 0.02 * gi }}
                  >
                    <span className="inline-block cursor-default rounded-[3px] border border-line bg-paper px-3.5 py-2 text-[15px] leading-none transition-[background-color,border-color,transform] duration-300 motion-safe:hover:-translate-y-0.5 hover:border-sage hover:bg-sage">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
              <p aria-hidden className="hidden text-right text-sm tabular-nums text-muted-strong md:col-span-1 md:block">
                {String(group.items.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        ))}
        <div className="container-grid">
          <div className="col-span-4 border-t border-line md:col-span-12" />
        </div>
      </div>
    </section>
  );
}
