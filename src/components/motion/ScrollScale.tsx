"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

const MIN_OPACITY = 0.5;

type ScrollScaleProps = {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
  fromOpacity?: number;
  toOpacity?: number;
};

/** Scales children from `from` → `to` while in viewport, then back. Great for big text. */
export function ScrollScale({
  children,
  className,
  from = 0.7,
  to = 1.05,
  fromOpacity = 0.4,
  toOpacity = 1,
}: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const wrapperClassName = ["relative", className].filter(Boolean).join(" ");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [from, to, from]);
  // Never fade below MIN_OPACITY so large headings keep WCAG contrast
  // (3:1 for large text) even at the start/end of the scroll range.
  const edgeOpacity = Math.max(fromOpacity, MIN_OPACITY);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [edgeOpacity, toOpacity, toOpacity, edgeOpacity],
  );

  if (reduce) {
    return (
      <div ref={ref} className={wrapperClassName}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={wrapperClassName}
    >
      {children}
    </motion.div>
  );
}
