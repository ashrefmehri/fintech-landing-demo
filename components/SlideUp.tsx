"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function SlideUp({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const cellRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cellRef, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  return (
    <div ref={cellRef} className="grid">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={inView || reducedMotion ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
