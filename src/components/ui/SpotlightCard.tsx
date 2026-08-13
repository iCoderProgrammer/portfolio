"use client";

import { useRef, type ReactNode } from "react";
import { useGsapEffect } from "@/lib/useGsapEffect";

/**
 * Card shell that owns two pointer/scroll behaviours and nothing else:
 * a cursor spotlight, a 3D tilt, and the cover-art parallax.
 *
 * It deliberately does *not* animate itself into view. It used to be a
 * `motion.article` carrying `fadeUp`, which meant Motion owned the element's
 * `transform` — and then `onMouseMove` wrote a `perspective(...) rotate...`
 * string straight to `style.transform` on top of it. The two took turns
 * clobbering each other, so the tilt stuttered and a card could settle at the
 * wrong offset. Reveals now belong to the `RevealItem` the caller wraps this
 * in, leaving `transform` here uncontested.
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

  // Resolved once on first move rather than on every event: `matchMedia` in a
  // pointermove handler is a layout-thread call at 60–120 Hz for an answer
  // that cannot change mid-gesture.
  const tiltAllowed = useRef<boolean | null>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    tiltAllowed.current ??=
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!tiltAllowed.current) return;

    const rotateX = ((y - r.height / 2) / (r.height / 2)) * -4;
    const rotateY = ((x - r.width / 2) / (r.width / 2)) * 4;
    el.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--tilt-scale", "1.015");
    el.style.setProperty("--tilt-ease", "0.1s");
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-scale", "1");
    // Slower on the way out, so releasing a card settles rather than snaps.
    el.style.setProperty("--tilt-ease", "0.5s");
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`card-tilt ${className ?? ""}`}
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
    </article>
  );
}