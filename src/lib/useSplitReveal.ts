"use client";

import { useGsapEffect } from "@/lib/useGsapEffect";

/**
 * Per-line text reveal for a heading, via GSAP SplitText.
 *
 * Three details make this safe to point at server-rendered copy:
 *
 *   - The element ships fully visible in the HTML. GSAP only ever *adds* a
 *     reveal, so if the library never loads — reduced motion, a failed chunk
 *     — the heading is simply already there. Nothing is hidden up front.
 *   - `mask: "lines"` wraps each line in its own overflow clip, so the lines
 *     slide out from behind themselves rather than the whole block fading.
 *   - `autoSplit` re-splits on a webfont swap or a resize. Without it, lines
 *     measured against the fallback font stay wrapped at the wrong words once
 *     Geist arrives, and the clip masks land mid-word.
 *
 * A heading already on screen when GSAP resolves is left alone: animating it
 * from nothing at that point reads as a glitch, not a reveal.
 */
export function useSplitReveal<T extends HTMLElement>() {
  return useGsapEffect<T>(({ gsap, SplitText }, el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      // Returning the tween lets GSAP kill the previous one when a resize or
      // font load triggers a re-split, instead of leaving orphans running.
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }),
    });
  });
}