"use client";

import { motion } from "motion/react";
import { services } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Expertise"
        title="How I add value"
        lead="Where I focus on a product team — from frontend architecture to the details users feel."
      />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={fadeUp}
            className="card-glow group p-6 sm:p-7"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <s.icon className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {s.description}
            </p>
          </motion.div>
        ))}
      </RevealGroup>
    </section>
  );
}