"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin gradient bar pinned to the top edge that tracks page scroll —
 * a premium, Linear-style reading indicator. Uses transform (GPU) only.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3"
    />
  );
}