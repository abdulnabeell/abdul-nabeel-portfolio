import { Fragment, type CSSProperties } from "react";
import Appear from "./Appear";
import "./words.css";

/** Heading text that rises word by word. Screen readers get the sentence in one piece. */
export default function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <Appear as="span" className="block">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="word-mask">
              <span className="word" style={{ "--w": from + i } as CSSProperties}>
                {word}
              </span>
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </Appear>
  );
}
