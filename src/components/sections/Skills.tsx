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
        <motion.div key={domain.title} variants={fadeUp} className="card p-5">
          <div className="flex items-center gap-3">
            <IconTile icon={domain.icon} size="sm" />
            <h3 className="text-sm font-semibold tracking-tight">
              {domain.title}
            </h3>
            <span className="ml-auto text-xs tabular-nums text-subtle">
              {domain.techs.length}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {domain.techs.map((tech) => {
              const active = selected === tech.name;
              return (
                <button
                  key={tech.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(tech.name)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                    active
                      ? "bg-gradient-to-r from-brand-1 to-brand-2 text-accent-contrast shadow-elev-1"
                      : "bg-surface-2 text-muted hover:bg-surface-3 hover:text-foreground",
                  )}
                >
                  {tech.name}
                </button>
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
    <div className="panel relative min-h-[30rem] overflow-hidden p-7 sm:p-9">
      {/* ambient accent */}
      <div
        aria-hidden
        className="bg-halo pointer-events-none absolute -right-32 -top-32 size-80 opacity-60"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: easeOutExpo }}
          className="relative"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="eyebrow text-accent-text">{tech.category}</span>
              <h3 className="mt-1.5 text-h3 font-semibold sm:text-4xl">
                {tech.name}
              </h3>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <Tag>
                  <Clock className="size-3.5" aria-hidden />
                  {tech.years}+ yrs
                </Tag>
                <Tag tone="accent">{levelLabel(tech.level)}</Tag>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <RadialProgress value={tech.level} size={84} />
              <span className="eyebrow">Capability</span>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-6 text-pretty leading-relaxed text-muted">
            {tech.summary}
          </p>

          {/* Production usage */}
          <div className="mt-6 flex gap-3.5 rounded-2xl bg-surface-2 p-4 ring-1 ring-inset ring-border">
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-1 to-brand-2 text-accent-contrast"
            >
              <Sparkles className="size-[18px]" />
            </span>
            <div>
              <p className="eyebrow">In production</p>
              <p className="mt-1 text-sm leading-relaxed">{tech.production}</p>
            </div>
          </div>

          {/* Strengths */}
          <div className="mt-7">
            <p className="eyebrow">Key strengths</p>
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
                    className="mt-0.5 size-4 shrink-0 text-accent-text"
                    aria-hidden
                  />
                  <span className="text-muted">{s}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Related */}
          <div className="mt-7 border-t border-border pt-5">
            <p className="eyebrow">Related</p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {tech.related.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onSelect(r)}
                  className="group inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:border-border-strong hover:text-foreground"
                >
                  {r}
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </button>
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

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      /* `overflow-x: clip`, not `hidden`. The ambient halo below is 60rem
         wide and centred, so between roughly 640px and 960px it hangs past
         both edges of the viewport and pushed the document's scrollWidth out
         — a horizontal scrollbar on tablets.

         `hidden` would fix that too, but it turns the section into a scroll
         container, which silently kills the `lg:sticky` detail panel inside
         it. `clip` stops the overflow without creating one. (Same reasoning
         as the `overflow-x: clip` on `body` in globals.css.) */
      className="section overflow-x-clip"
    >
      <div className="container-page relative">
        {/* ambient glow */}
        <div
          aria-hidden
          className="bg-halo pointer-events-none absolute left-1/2 top-10 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 opacity-60"
        />

        <SectionHeading
          id="skills-title"
          eyebrow="Technical Matrix"
          title="Engineering expertise"
          lead="Not percentages for their own sake — the technologies I use in production, and how I apply them on enterprise-scale work."
        />

        {/* One short status message instead of `aria-live` on the whole
            panel, which re-announced the heading, summary, every
            strength and every related chip on each chip press. */}
        <p aria-live="polite" className="sr-only">
          Showing details for {tech.name}
        </p>

        <motion.div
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