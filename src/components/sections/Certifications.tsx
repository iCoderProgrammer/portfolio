"use client";

import { motion } from "motion/react";
import { certifications } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="container-page scroll-mt-24 py-24 sm:py-32"
    >
      <SectionHeading
        eyebrow="Achievements"
        title="Certifications & wins"
        lead="Credentials and milestones that back up the craft."
      />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            className="card-glow group flex items-start gap-4 p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border transition-transform duration-300 group-hover:scale-110">
              <c.icon className="size-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-xs text-muted">{c.issuer}</p>
              <span className="mt-2 inline-block rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-muted">
                {c.year}
              </span>
            </div>
          </motion.div>
        ))}
      </RevealGroup>
    </section>
  );
}