import { about, aboutFacts } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import Rise from "./Rise";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <SectionHeader id="about" label="About" title="A little about me." />
      <div className="container-grid mt-12 md:mt-16">
        <div className="col-span-4 space-y-6 md:col-span-6 md:col-start-4">
          {about.map((p, i) => (
            <Rise
              as="p"
              key={i}
              className={
                i === 0
                  ? "text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.35] tracking-[-0.015em]"
                  : "max-w-[60ch] text-[17px] leading-relaxed text-muted-strong"
              }
            >
              {p}
            </Rise>
          ))}
        </div>
        <dl className="col-span-4 mt-12 md:col-span-3 md:mt-1">
          {aboutFacts.map((f) => (
            <Rise key={f.label} className="flex justify-between gap-4 border-t border-line py-3 text-[15px] last:border-b md:block">
              <dt className="text-muted-strong">{f.label}</dt>
              <dd className="text-right md:mt-0.5 md:text-left">{f.value}</dd>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  );
}
