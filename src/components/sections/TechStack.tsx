"use client";

import { techStack } from "@/lib/data";

/**
 * Infinite marquee of the tech stack. The row is duplicated so the
 * `translateX(-50%)` keyframe loops seamlessly. Edges fade via a mask.
 */
export function TechStack() {
  const row = [...techStack, ...techStack];
  return (
    <section
      aria-label="Tech stack"
      className="scroll-mt-24 overflow-hidden py-16"
    >
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted">
          My everyday tech stack
        </p>
      </div>

      <div
        className="group relative mt-8 flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div
          className="animate-marquee flex shrink-0 items-center gap-3 pr-3 group-hover:[animation-play-state:paused]"
          style={{ "--marquee-duration": "38s" } as React.CSSProperties}
        >
          {row.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="glass whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}