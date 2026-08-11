"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { easeOutExpo, viewportOnce } from "@/lib/motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

/**
 * Circular progress ring drawn with SVG stroke-dashoffset so it animates
 * crisply on the GPU. Gradient stroke + soft glow, count-up centre label.
 *
 * The gradient stops read the brand tokens rather than taking hardcoded
 * hex props, so the ring now re-tints with the theme — before, it kept
 * its light-mode indigo/pink in dark mode.
 */
export function RadialProgress({
  value,
  size = 72,
  stroke = 7,
  suffix = "%",
}: {
  value: number;
  size?: number;
  stroke?: number;
  suffix?: string;
}) {
  const id = useId();
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);
  const c = size / 2;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-1)" />
            <stop offset="100%" stopColor="var(--brand-3)" />
          </linearGradient>
        </defs>
        <circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-surface-2"
        />
        <motion.circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={viewportOnce}
          transition={{ duration: 1.4, ease: easeOutExpo }}
          style={{
            filter:
              "drop-shadow(0 0 5px color-mix(in oklab, var(--brand-2) 55%, transparent))",
          }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-sm font-bold tabular-nums">
        <AnimatedCounter value={value} suffix={suffix} />
      </span>
    </div>
  );
}