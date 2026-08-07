"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import { useGsapEffect } from "@/lib/useGsapEffect";

/**
 * Project card shell. Owns the three things on a card that need the client:
 * the reveal, the cursor spotlight, and the cover-art parallax.
 *
 * Split out of `Projects` so the section itself can be a Server Component.
 * None of these behaviours need to know anything about the card's *content*,
 * so everything passed as `children` — headings, case-study copy, metric
 * tags, the inline-SVG cover — renders on the server and never enters the
 * client bundle.
 *
 * Spotlight position is written to CSS custom properties rather than React
 * state, so a mouse move repaints one gradient instead of re-rendering the
 * subtree on every pointer event.
 */
export function SpotlightCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  /* Scrub the cover art against the scroll direction. Because it is driven by
     scroll position rather than time, the art holds its offset when the reader
     stops — which is what makes it read as depth instead of as an animation.
     Motion's `useScroll` could drive this too, but only by re-rendering React
     for every card on every scroll frame. */
  const ref = useGsapEffect<HTMLElement>(({ gsap }, card) => {
    const cover = card.querySelector("[data-cover-art]");
    if (!cover) return;
    gsap.fromTo(
      cover,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      onMouseMove={onMove}
      className={className}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklab, var(--brand-2) 12%, transparent), transparent 60%)",
        }}
      />
      {children}
    </motion.article>
  );
}