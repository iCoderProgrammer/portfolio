"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Infinite marquee of pill labels. The row is duplicated so the
 * `translateX(-50%)` keyframe loops seamlessly; edges fade via a mask.
 *
 * The pause control is not decoration — WCAG 2.2.2 requires a mechanism to
 * pause any motion that starts automatically and runs longer than five
 * seconds. The previous version paused on hover only, which is unreachable by
 * keyboard and by touch, so for those users the motion could not be stopped
 * at all. Hover pausing is kept as a convenience on top of the real control.
 */
export function Marquee({
  items,
  duration = "42s",
  label,
}: {
  items: string[];
  duration?: string;
  label: string;
}) {
  const [paused, setPaused] = useState(false);
  const row = [...items, ...items];

  return (
    <div className="relative mt-8">
      <div
        className="marquee-track relative flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <ul
          className="animate-marquee flex shrink-0 items-center gap-3 pr-3"
          style={
            {
              "--marquee-duration": duration,
              // Inline, so the explicit control always wins over the
              // hover rule — releasing the pointer must not resume a
              // marquee the visitor deliberately paused.
              ...(paused ? { "--marquee-state": "paused" } : null),
            } as React.CSSProperties
          }
        >
          {row.map((item, i) => (
            <li
              key={`${item}-${i}`}
              /* The duplicated half is decorative — hide it from the
                 accessibility tree so the list isn't read out twice. */
              aria-hidden={i >= items.length}
              className="glass whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-subtle transition-colors duration-200 hover:bg-surface-2 hover:text-foreground"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden />
          ) : (
            <Pause className="size-3.5" aria-hidden />
          )}
          {paused ? "Resume" : "Pause"} {label}
        </button>
      </div>
    </div>
  );
}