"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I reach for"
        lead="A pragmatic toolkit sharpened across frontend, backend, mobile, and cloud."
      />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2">
        {skillCategories.map((cat) => (
          <motion.div
            key={cat.title}
            variants={fadeUp}
            className="card-glow p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border">
                <cat.icon className="size-5" />
              </span>
              <h3 className="text-lg font-semibold">{cat.title}</h3>
            </div>

            <ul className="mt-6 flex flex-col gap-4">
              {cat.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-xs text-muted">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={viewportOnce}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </RevealGroup>
    </section>
  );
}