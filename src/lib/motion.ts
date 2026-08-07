import type { Variants, Transition } from "motion/react";

export const easeOutExpo: Transition["ease"] = [0.22, 1, 0.36, 1];

/**
 * Fade + rise — the default for section content.
 *
 * `show` is a variant *function* so a delay can be threaded through
 * Motion's `custom` prop. Passing `transition={{ delay }}` on the
 * component instead (as this previously did) replaces the variant's
 * transition wholesale, silently dropping `duration` and `ease` and
 * falling back to Motion's default spring — which is why delayed
 * reveals used to move differently from undelayed ones.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOutExpo, delay },
  }),
};

/** Parent that staggers its children. */
export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Single word/line sliding up from behind a clip mask (text reveal). */
export const wordUp: Variants = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 0.5, ease: easeOutExpo } },
};

/** Shared viewport config so sections reveal once, slightly early. */
export const viewportOnce = { once: true, margin: "-80px" } as const;