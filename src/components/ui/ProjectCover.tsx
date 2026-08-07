import { cn } from "@/lib/utils";

/**
 * Abstract cover art for a project card.
 *
 * The card's only visual was a large emoji in a gradient square. Emoji render
 * differently on every platform, carry no information about the work, and were
 * the single element on the page that undercut the "senior engineer" read the
 * rest of the design is going for.
 *
 * This draws a contour field instead: a stack of sine curves whose amplitude,
 * phase and frequency are derived from a hash of the project title. Every
 * project therefore gets a stable, distinct figure that still belongs to one
 * family, and it costs no network request, no image decode, and no layout
 * shift — it is inline SVG rendered on the server.
 *
 * The emoji is kept as a small corner badge rather than discarded, since it is
 * authored content in `data.ts`.
 */

const VIEW_W = 400;
const VIEW_H = 200;
const LINES = 15;
const SAMPLES = 34;

/** FNV-1a. Small, stable across runs, and good enough to decorrelate titles. */
function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic LCG so server and client render byte-identical markup. */
function seeded(seed: number) {
  let state = seed || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function contourPaths(seed: string) {
  const rand = seeded(hash(seed));
  const freqA = 1.4 + rand() * 2.2;
  const freqB = 2.6 + rand() * 3.4;
  const phase = rand() * Math.PI * 2;
  const tilt = (rand() - 0.5) * 26;

  return Array.from({ length: LINES }, (_, line) => {
    const t = line / (LINES - 1);
    // Lines bunch toward the middle of the panel and spread at the edges,
    // which is what gives the field its sense of relief.
    const baseY = VIEW_H * (0.12 + t * 0.76);
    const amp = 10 + Math.sin(t * Math.PI) * 22;

    let d = "";
    for (let s = 0; s <= SAMPLES; s++) {
      const x = (s / SAMPLES) * VIEW_W;
      const u = x / VIEW_W;
      const y =
        baseY +
        Math.sin(u * freqA * Math.PI * 2 + phase + t * 2.4) * amp +
        Math.sin(u * freqB * Math.PI * 2 - phase * 1.7 + t * 1.1) * amp * 0.35 +
        (u - 0.5) * tilt;
      d += `${s === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      if (s < SAMPLES) d += " ";
    }
    // Nearer contours read slightly stronger.
    return { d, opacity: 0.18 + Math.sin(t * Math.PI) * 0.5 };
  });
}

export function ProjectCover({
  title,
  emoji,
  gradient,
  index,
  className,
}: {
  title: string;
  emoji: string;
  /** Per-project Tailwind gradient from `data.ts`, used as a low-opacity wash. */
  gradient: string;
  index: number;
  className?: string;
}) {
  const paths = contourPaths(title);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-surface-2 ring-1 ring-inset ring-border",
        className,
      )}
    >
      {/* The per-project gradient sits at low opacity behind the line work.
          At full strength these raw palette gradients fought the OKLCH brand
          ramp the rest of the site is built on; as a wash they give each
          project an identity without breaking the family. */}
      <div
        aria-hidden
        className={cn("absolute inset-0 bg-gradient-to-br opacity-[0.18]", gradient)}
      />

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full text-accent-text"
        aria-hidden
        focusable="false"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          {paths.map((p) => (
            <path key={p.d} d={p.d} opacity={p.opacity.toFixed(3)} />
          ))}
        </g>
      </svg>

      {/* Soften the bottom edge into the card surface. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface to-transparent"
      />

      <div className="relative flex h-full items-start justify-between p-4">
        <span
          aria-hidden
          className="glass grid size-11 place-items-center rounded-xl text-xl leading-none"
        >
          {emoji}
        </span>
        <span
          aria-hidden
          className="font-mono text-xs font-semibold tabular-nums text-subtle"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}