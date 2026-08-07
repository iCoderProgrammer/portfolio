"use client";

import { useGsapEffect } from "@/lib/useGsapEffect";

/**
 * The vertical rule behind the experience timeline, drawn as the reader
 * scrolls through it.
 *
 * A scrubbed draw is genuinely scroll-*linked*, not merely scroll-*triggered*:
 * the line's length is a function of scroll position, so scrolling back up
 * un-draws it. Motion cannot express that without re-rendering React on every
 * scroll frame; ScrollTrigger writes the transform directly.
 *
 * The fill's resting state is `scaleY: 1`, so with reduced motion — where
 * GSAP is never loaded — the spine simply renders complete.
 */
export function TimelineSpine() {
  const scopeRef = useGsapEffect<HTMLDivElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelector("[data-spine-fill]"),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: scope.parentElement,
          start: "top 78%",
          end: "bottom 72%",
          scrub: 0.6,
        },
      },
    );
  });

  return (
    <div
      ref={scopeRef}
      aria-hidden
      className="pointer-events-none absolute left-4 top-2 h-full w-px sm:left-5"
    >
      {/* Unlit track, so the path ahead is still implied. */}
      <div className="absolute inset-0 bg-border" />
      {/* Lit portion. */}
      <div
        data-spine-fill
        className="absolute inset-0 origin-top bg-gradient-to-b from-brand-1 via-brand-2 to-brand-3"
      />
    </div>
  );
}