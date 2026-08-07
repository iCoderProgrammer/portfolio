"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type Tag = "div" | "section" | "ul" | "ol" | "li" | "article" | "span";

/**
 * Scroll-reveal wrapper. Fades + rises its children into view once.
 * Use `as` to render a semantic element, `delay` to offset the reveal.
 *
 * The delay travels via Motion's `custom` prop into the `fadeUp`
 * variant function. It must not be passed as `transition={{ delay }}`
 * — a component-level `transition` replaces the variant's own, which
 * loses the shared duration and easing.
 *
 * Use this for a *standalone* reveal. Inside a `RevealGroup`, use
 * `RevealItem` instead — see the note there.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent that staggers its `RevealItem` children as they enter view.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: Tag;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  );
}

/**
 * A staggered child of `RevealGroup`. Carries the `fadeUp` variants but
 * *no* `initial` / `whileInView` of its own — it inherits the animation
 * state from the group, which is what drives the stagger.
 *
 * This exists so section files no longer need `"use client"`. Each section
 * used to import `motion` directly just to wrap static copy in
 * `<motion.div variants={fadeUp}>`, and that one import pulled the whole
 * section — headings, paragraphs, tag lists, icon markup — into the client
 * bundle. With the motion element isolated here, a server section can pass
 * server-rendered children into it and only this thin wrapper hydrates.
 */
export function RevealItem({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={fadeUp} custom={delay}>
      {children}
    </MotionTag>
  );
}