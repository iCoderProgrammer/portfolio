"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Clock, Sparkles, ArrowUpRight } from "lucide-react";
import { techDomains, techByName, type Tech } from "@/lib/data";
import { easeOutExpo, fadeUp, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RadialProgress } from "@/components/ui/RadialProgress";
import { IconTile } from "@/components/ui/IconTile";
import { Tag } from "@/components/ui/Tag";
import { Magnetic } from "@/components/ui/Magnetic";
import { SkillsBackdrop } from "@/components/three/SkillsBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { cn } from "@/lib/utils";

function levelLabel(level: number) {
  if (level >= 92) return "Expert";
  if (level >= 85) return "Advanced";
  if (level >= 75) return "Proficient";
  return "Working";
}

/** Left column: engineering domains, each with selectable technology chips. */
function DomainList({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (name: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {techDomains.map((domain) => (
        <motion.div key={domain.title} variants={fadeUp} className="glass rounded-2xl border border-purple-500/20 p-5 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/40 hover:shadow-[0_4px_20px_rgba(168,85,247,0.15)]">
          <div className="flex items-center gap-3">
            <IconTile icon={domain.icon} size="sm" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              {domain.title}
            </h3>
            <span className="ml-auto text-xs tabular-nums text-subtle font-mono">
              {domain.techs.length}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {domain.techs.map((tech) => {
              const active = selected === tech.name;
              return (
                <Magnetic key={tech.name} strength={0.15}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelect(tech.name)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300",
                      active
                        ? "bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] scale-105"
                        : "glass text-muted border border-purple-500/15 hover:border-purple-400/50 hover:text-foreground hover:bg-purple-500/10"
                    )}
                  >
                    {tech.name}
                  </button>
                </Magnetic>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/** Right column: rich detail for the selected technology. */
function DetailPanel({
  tech,
  onSelect,
}: {
  tech: Tech;
  onSelect: (name: string) => void;
}) {
  return (
    <div className="glass relative min-h-[30rem] overflow-hidden rounded-3xl border border-purple-500/25 p-7 sm:p-9 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
      {/* Ambient glowing accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 size-80 rounded-full bg-gradient-to-br from-purple-600/30 via-indigo-600/20 to-transparent blur-3xl opacity-70"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: easeOutExpo }}
          className="relative z-10"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="eyebrow text-purple-600 dark:text-purple-400">{tech.category}</span>
              <h3 className="mt-1.5 text-h3 font-semibold sm:text-4xl text-foreground">
                {tech.name}
              </h3>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <Tag>
                  <Clock className="size-3.5 text-purple-500" aria-hidden />
                  {tech.years}+ yrs
                </Tag>
                <Tag tone="accent">{levelLabel(tech.level)}</Tag>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <RadialProgress value={tech.level} size={84} />
              <span className="eyebrow text-purple-600 dark:text-purple-400">Capability</span>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-6 text-pretty leading-relaxed text-muted">
            {tech.summary}
          </p>

          {/* Production usage */}
          <div className="mt-6 flex gap-3.5 rounded-2xl glass border border-purple-500/20 p-4 backdrop-blur-xl">
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md"
            >
              <Sparkles className="size-[18px]" />
            </span>
            <div>
              <p className="eyebrow text-purple-600 dark:text-purple-400">In production</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground font-medium">{tech.production}</p>
            </div>
          </div>

          {/* Strengths */}
          <div className="mt-7">
            <p className="eyebrow text-purple-600 dark:text-purple-400">Key strengths</p>
            <motion.ul
              className="mt-3.5 grid gap-2.5 sm:grid-cols-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
            >
              {tech.strengths.map((s) => (
                <motion.li
                  key={s}
                  variants={{
                    hidden: { opacity: 0, x: -8 },
                    show: { opacity: 1, x: 0 },
                  }}
                  className="flex items-start gap-2 text-sm"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-purple-500"
                    aria-hidden
                  />
                  <span className="text-muted">{s}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Related */}
          <div className="mt-7 border-t border-purple-500/20 pt-5">
            <p className="eyebrow text-purple-600 dark:text-purple-400">Related</p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {tech.related.map((r) => (
                <Magnetic key={r} strength={0.15}>
                  <button
                    type="button"
                    onClick={() => onSelect(r)}
                    className="group inline-flex items-center gap-1 rounded-full border border-purple-500/20 glass px-3.5 py-1.5 text-sm font-medium text-muted transition-all duration-300 hover:border-purple-400/60 hover:text-foreground hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                  >
                    {r}
                    <ArrowUpRight
                      className="size-3.5 text-purple-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </button>
                </Magnetic>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Skills() {
  const [selected, setSelected] = useState(techDomains[0].techs[0].name);
  const tech = techByName[selected];

  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelector("[data-skills-grid]"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section
      ref={scopeRef}
      id="skills"
      aria-labelledby="skills-title"
      className="relative section overflow-x-clip"
    >
      <SkillsBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical Matrix"
          title="Engineering expertise"
          lead="Not percentages for their own sake — the technologies I use in production, and how I apply them on enterprise-scale work."
        />

        <p aria-live="polite" className="sr-only">
          Showing details for {tech.name}
        </p>

        <motion.div
          data-skills-grid
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-16 grid gap-5 lg:grid-cols-5 lg:items-start"
        >
          {/* Left: interactive domains */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <DomainList selected={selected} onSelect={setSelected} />
          </motion.div>

          {/* Right: detail panel (sticky on desktop) */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <DetailPanel tech={tech} onSelect={setSelected} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}