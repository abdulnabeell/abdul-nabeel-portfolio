"use client";

import { MotionConfig, MotionGlobalConfig } from "motion/react";
import { useEffect } from "react";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/useMedia";

export default function Providers({ children }: { children: React.ReactNode }) {
  const reduce = useMediaQuery(REDUCED_MOTION);

  // `reducedMotion="user"` still fades opacity; this makes every Motion animation instant.
  useEffect(() => {
    MotionGlobalConfig.skipAnimations = reduce;
  }, [reduce]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
