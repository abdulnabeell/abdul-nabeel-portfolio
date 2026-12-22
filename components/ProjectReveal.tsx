import type { ReactNode } from "react";
import Appear from "./Appear";
import "./shot.css";

export default function ProjectReveal({ children }: { children: ReactNode }) {
  return <Appear className="shot">{children}</Appear>;
}
