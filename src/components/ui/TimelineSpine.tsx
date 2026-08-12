"use client";

import { useGsapEffect } from "@/lib/useGsapEffect";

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
      className="pointer-events-none absolute left-4 top-2 h-full w-0.5 sm:left-5"
    >
      {/* Unlit track */}
      <div className="absolute inset-0 bg-purple-500/20" />
      {/* Lit portion with scroll scrub glow */}
      <div
        data-spine-fill
        className="absolute inset-0 origin-top bg-gradient-to-b from-purple-500 via-violet-500 to-indigo-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]"
      />
    </div>
  );
}