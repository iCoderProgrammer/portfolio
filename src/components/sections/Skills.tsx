"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RadialProgress } from "@/components/ui/RadialProgress";
import { cn } from "@/lib/utils";

/** Per-category accent — gives every card its own visual identity. */
const accents = [
  { grad: "from-indigo-500 to-violet-500", from: "#6366f1", to: "#a855f7", glow: "99,102,241" },
  { grad: "from-cyan-500 to-blue-500", from: "#06b6d4", to: "#3b82f6", glow: "6,182,212" },
  { grad: "from-emerald-500 to-teal-500", from: "#10b981", to: "#14b8a6", glow: "16,185,129" },
  { grad: "from-amber-500 to-orange-500", from: "#f59e0b", to: "#f97316", glow: "245,158,11" },
];

/** Asymmetric bento layout so cards feel balanced, not repetitive. */
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-4"];

const avg = (nums: number[]) =>
  Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);

function SkillBar({
  name,
  level,
  accent,
}: {
  name: string;
  level: number;
  accent: (typeof accents)[number];
}) {
  return (
    <li className="group/skill -mx-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface-2/60">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="tabular-nums text-xs font-semibold text-muted">
          <AnimatedCounter value={level} suffix="%" />
        </span>
      </div>
      <div className="relative h-2.5 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className={cn("absolute inset-y-0 left-0 rounded-full bg-gradient-to-r", accent.grad)}
          style={{ boxShadow: `0 0 12px rgba(${accent.glow}, 0.5)` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* travelling shimmer */}
          <motion.span
            aria-hidden
            className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-12 bg-white/35 blur-[2px]"
            initial={{ x: 0 }}
            whileInView={{ x: ["-20%", "420%"] }}
            viewport={viewportOnce}
            transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
          />
        </motion.div>
      </div>
    </li>
  );
}

export function Skills() {
  const allLevels = skillCategories.flatMap((c) => c.skills.map((s) => s.level));

  return (
    <section id="skills" className="relative container-page scroll-mt-24 py-24 sm:py-32">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-brand-2/10 blur-[130px]"
      />

      <SectionHeading
        eyebrow="Skills"
        title="Tools I reach for"
        lead="A pragmatic toolkit sharpened across frontend, backend, mobile, and cloud — each honed on production work."
      />

      {/* At-a-glance stats */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="glass mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl px-8 py-5 text-center"
      >
        {[
          { label: "Avg proficiency", value: avg(allLevels), suffix: "%" },
          { label: "Technologies", value: allLevels.length, suffix: "+" },
          { label: "Categories", value: skillCategories.length, suffix: "" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col">
            <span className="text-2xl font-bold text-gradient sm:text-3xl">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              {s.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Bento of category cards */}
      <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((cat, i) => {
          const accent = accents[i % accents.length];
          const wide = spans[i % spans.length].includes("col-span-4") ||
            spans[i % spans.length].includes("col-span-3");
          return (
            <motion.div
              key={cat.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={cn(
                "card-glow group relative overflow-hidden p-6 sm:p-7",
                spans[i % spans.length],
              )}
            >
              {/* accent wash on hover */}
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30",
                  accent.grad,
                )}
              />

              {/* header */}
              <div className="relative flex items-center gap-4">
                <span
                  className={cn(
                    "grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
                    accent.grad,
                  )}
                  style={{ boxShadow: `0 10px 30px -8px rgba(${accent.glow}, 0.6)` }}
                >
                  <cat.icon className="size-7" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{cat.title}</h3>
                  <p className="text-xs text-muted">{cat.skills.length} technologies</p>
                </div>
                <RadialProgress
                  value={avg(cat.skills.map((s) => s.level))}
                  from={accent.from}
                  to={accent.to}
                  glow={accent.glow}
                />
              </div>

              {/* skills */}
              <ul
                className={cn(
                  "mt-6 grid gap-x-8 gap-y-1",
                  wide ? "sm:grid-cols-2" : "grid-cols-1",
                )}
              >
                {cat.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    accent={accent}
                  />
                ))}
              </ul>
            </motion.div>
          );
        })}
      </RevealGroup>
    </section>
  );
}