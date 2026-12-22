import Appear from "./Appear";
import "./rule.css";

/** Line that visibly draws across the top of a section. The parent reserves its 1px. */
export default function Rule() {
  return (
    <Appear as="span" className="absolute inset-x-0 top-0 h-0">
      <span aria-hidden className="rule-line" />
      <span aria-hidden className="rule-ink" />
    </Appear>
  );
}
