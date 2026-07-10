"use client";

import { motion } from "motion/react";
import { Briefcase, MapPin, Check } from "lucide-react";
import { experiences } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Experience"
        title="Engineering journey"
        lead="Four years shipping and scaling production frontends — with measurable impact on performance, delivery speed, and product quality."
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        {/* Timeline spine */}
        <div
          aria-hidden
          className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-brand-2/60 via-border to-transparent sm:left-5"
        />

        <ol className="flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <motion.li
              key={`${exp.company}-${exp.period}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.05 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Node */}
              <span className="absolute left-0 top-1 grid size-9 place-items-center rounded-full bg-surface ring-4 ring-background sm:size-11">
                {exp.current && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand-2/30" />
                )}
                <span className="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border">
                  <Briefcase className="size-4" />
                </span>
              </span>

              <div className="card-glow p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-sm font-medium text-brand-2">{exp.company}</p>
                  </div>
                  <span
                    className={
                      exp.current
                        ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-500 ring-1 ring-inset ring-emerald-500/25"
                        : "glass rounded-full px-3 py-1 text-xs font-medium text-muted"
                    }
                  >
                    {exp.current && (
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-muted">
                  <MapPin className="size-3.5" />
                  {exp.location}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.description}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-2" />
                      <span className="text-muted">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}