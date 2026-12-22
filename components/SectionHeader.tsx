import Words from "./Words";
import Rise from "./Rise";
import Rule from "./Rule";

type Props = { label: string; title: string; id: string };

/** Swiss-style section opener: running label in the left column, heading on the grid. */
export default function SectionHeader({ label, title, id }: Props) {
  return (
    <header className="container-grid relative border-t border-transparent pt-6 md:pt-8">
      <Rule />
      <Rise as="p" className="col-span-4 mb-6 text-sm text-muted-strong md:col-span-3 md:mb-0">
        {label}
      </Rise>
      <h2
        id={`${id}-title`}
        className="col-span-4 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] md:col-span-9"
      >
        <Words text={title} />
      </h2>
    </header>
  );
}
