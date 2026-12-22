import type { ComponentProps } from "react";
import Appear from "./Appear";
import "./rise.css";

/** Content that rises and fades in; neighbours arriving together follow one after another. */
export default function Rise({ className = "", ...props }: ComponentProps<typeof Appear>) {
  return <Appear className={`rise ${className}`} {...props} />;
}
