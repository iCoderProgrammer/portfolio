"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Clock, Sparkles, ArrowUpRight } from "lucide-react";
import { techDomains, techByName, type Tech } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RadialProgress } from "@/components/ui/RadialProgress";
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
        <motion.div
          key={domain.title}
          variants={fadeUp}
          className="card-glow p-5"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border">
              <domain.icon className="size-[18px]" />
            </span>
            <h3 className="text-sm font-semibold">{domain.title}</h3>
            <span className="ml-auto text-xs text-muted">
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
                      ? "bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3 text-white shadow-sm shadow-brand-2/30"
                      : "bg-surface-2 text-muted hover:text-foreground",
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
    <div
      aria-live="polite"
      className="card-glow relative min-h-[30rem] overflow-hidden p-7 sm:p-9"
    >
      {/* ambient accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-56 rounded-full bg-brand-2/10 blur-3xl"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-2">
                {tech.category}
              </span>
              <h3 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                {tech.name}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                  <Clock className="size-3.5" />
                  {tech.years}+ yrs
                </span>
                <span className="rounded-full bg-brand-2/12 px-3 py-1 text-xs font-semibold text-brand-2 ring-1 ring-inset ring-brand-2/20">
                  {levelLabel(tech.level)}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <RadialProgress
                value={tech.level}
                size={84}
                from="#6366f1"
                to="#ec4899"
                glow="168,85,247"
              />
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                Capability
              </span>
            </div>
          </div>

          {/* Summary */}
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted">
            {tech.summary}
          </p>

          {/* Production usage */}
          <div className="mt-5 flex gap-3 rounded-2xl bg-surface-2/70 p-4 ring-1 ring-inset ring-border">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-1 to-brand-2 text-white">
              <Sparkles className="size-[18px]" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                In production
              </p>
              <p className="mt-0.5 text-sm leading-relaxed">{tech.production}</p>
            </div>
          </div>

          {/* Strengths */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Key strengths
            </p>
            <motion.ul
              className="mt-3 grid gap-2.5 sm:grid-cols-2"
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
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-2" />
                  <span className="text-muted">{s}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Related */}
          <div className="mt-6 border-t border-border pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Related
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tech.related.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onSelect(r)}
                  className="group inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:border-brand-2/40 hover:text-foreground"
                >
                  {r}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
    <section id="skills" className="relative container-page scroll-mt-24 py-24 sm:py-32">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[22rem] -translate-x-1/2 rounded-full bg-brand-2/10 blur-[70px] sm:size-[36rem] sm:blur-[130px]"
      />

      <SectionHeading
        eyebrow="Technical Matrix"
        title="Engineering expertise"
        lead="Not percentages for their own sake — the technologies I use in production, and how I apply them on enterprise-scale work."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="mt-14 grid gap-5 lg:grid-cols-5 lg:items-start"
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
    </section>
  );
}