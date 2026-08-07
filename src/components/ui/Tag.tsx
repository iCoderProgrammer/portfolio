import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  /* Neutral chip — tech tags, years, plain metadata. */
  neutral: "bg-surface-2 text-muted ring-1 ring-inset ring-transparent",
  /* Accent chip — impact metrics, capability level. */
  accent:
    "bg-brand-2/10 text-accent-text ring-1 ring-inset ring-brand-2/20 font-semibold",
  /* Live/current state. */
  success:
    "bg-emerald-500/12 text-emerald-700 ring-1 ring-inset ring-emerald-500/25 font-semibold dark:text-emerald-400",
} as const;

/**
 * Small rounded label. Replaces three near-identical pill styles that
 * had drifted apart across Experience, Projects, and Certifications.
 */
export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}