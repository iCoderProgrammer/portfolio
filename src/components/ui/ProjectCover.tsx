"use client";

import { cn } from "@/lib/utils";
import { LayoutDashboard, Layers, Zap, Cpu, Code2, Sparkles } from "lucide-react";

/**
 * High-end Browser/Dashboard Preview Cover Art for Portfolio Case Studies.
 */

const PREVIEW_ICONS = [LayoutDashboard, Layers, Zap, Cpu, Code2, Sparkles];

export function ProjectCover({
  title,
  emoji,
  gradient,
  index,
  className,
}: {
  title: string;
  emoji: string;
  gradient: string;
  index: number;
  className?: string;
}) {
  const IconComp = PREVIEW_ICONS[index % PREVIEW_ICONS.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-purple-500/20 bg-background/80 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:scale-[1.02]",
        className
      )}
    >
      {/* Dynamic Background Mesh Gradient */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-25 transition-opacity duration-500 group-hover:opacity-40",
          gradient
        )}
      />

      {/* Grid Pattern Overlay */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(168,85,247,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.06)_1px,transparent_1px)] bg-[size:1.25rem_1.25rem] opacity-60"
      />

      {/* Radial Glow Orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-purple-500/20 blur-3xl transition-transform duration-500 group-hover:scale-125"
      />

      {/* Window Chrome Header Bar */}
      <div className="relative flex items-center justify-between border-b border-purple-500/20 bg-surface/60 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red-500/70" />
          <span className="size-2.5 rounded-full bg-yellow-500/70" />
          <span className="size-2.5 rounded-full bg-green-500/70" />
          <span className="ml-2 font-mono text-[10px] font-medium text-purple-400/70">
            preview_v{index + 1}.0
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold tabular-nums text-purple-300/80">
            0{index + 1}
          </span>
        </div>
      </div>

      {/* Center Dynamic Graphic Preview Surface */}
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          {/* Glass Emoji Badge */}
          <div className="flex items-center gap-2.5 rounded-xl border border-purple-500/30 bg-purple-950/40 px-3 py-1.5 backdrop-blur-md shadow-lg">
            <span className="text-lg leading-none">{emoji}</span>
            <span className="text-xs font-semibold text-foreground tracking-tight">{title}</span>
          </div>

          <div className="grid size-9 place-items-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 backdrop-blur-md">
            <IconComp className="size-4" />
          </div>
        </div>

        {/* Dashboard Mock Visual Elements */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-purple-500/20 bg-purple-900/20 p-2.5 backdrop-blur-sm">
            <div className="h-1.5 w-8 rounded-full bg-purple-400/40" />
            <div className="mt-2 h-3.5 w-12 rounded bg-purple-500/30" />
          </div>
          <div className="rounded-lg border border-purple-500/20 bg-purple-900/20 p-2.5 backdrop-blur-sm">
            <div className="h-1.5 w-10 rounded-full bg-indigo-400/40" />
            <div className="mt-2 h-3.5 w-14 rounded bg-indigo-500/30" />
          </div>
          <div className="rounded-lg border border-purple-500/20 bg-purple-900/20 p-2.5 backdrop-blur-sm">
            <div className="h-1.5 w-6 rounded-full bg-pink-400/40" />
            <div className="mt-2 h-3.5 w-10 rounded bg-pink-500/30" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Wash */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background via-background/40 to-transparent"
      />
    </div>
  );
}