"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { viewportOnce } from "@/lib/motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

/**
 * Circular progress ring drawn with SVG stroke-dashoffset so it animates
 * crisply on the GPU. Gradient stroke + soft glow, count-up center label.
 */
export function RadialProgress({
  value,
  size = 72,
  stroke = 7,
  from,
  to,
  glow,
  suffix = "%",
}: {
  value: number;
  size?: number;
  stroke?: number;
  from: string;
  to: string;
  glow: string;
  suffix?: string;
}) {
  const id = useId();
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);
  const c = size / 2;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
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
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: `drop-shadow(0 0 5px rgba(${glow}, 0.55))` }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-sm font-bold tabular-nums">
        <AnimatedCounter value={value} suffix={suffix} />
      </span>
    </div>
  );
}