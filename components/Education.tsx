import { certifications, education } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import Rise from "./Rise";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 md:py-28">
      <SectionHeader id="education" label="Education" title="Education and certifications." />
      <div className="container-grid mt-12 md:mt-20">
        <Rise className="col-span-4 md:col-span-4 md:col-start-4">
          <h3 className="text-sm text-muted-strong">Degree</h3>
          <p className="mt-4 text-2xl font-semibold tracking-[-0.025em]">{education.degree}</p>
          <p className="mt-1 text-[16px] text-muted-strong">{education.school}</p>
          <p className="mt-1 text-[16px] tabular-nums text-muted-strong">{education.period}</p>
        </Rise>
        <div className="col-span-4 mt-14 md:col-span-5 md:mt-0">
          <h3 className="text-sm text-muted-strong">Certifications</h3>
          <ul className="mt-4">
            {certifications.map((c) => (
              <Rise as="li" key={c.name} className="flex items-baseline justify-between gap-6 border-t border-line py-4 last:border-b">
                <div>
                  <p className="text-[17px] font-medium tracking-[-0.01em]">{c.name}</p>
                  <p className="mt-0.5 text-[15px] text-muted-strong">{c.issuer}</p>
                </div>
                <span className="text-[15px] tabular-nums text-muted-strong">{c.year}</span>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
