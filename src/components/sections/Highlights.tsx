"use client";

import { motion } from "motion/react";
import { engineeringHighlights } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Highlights() {
  return (
    <section
      id="highlights"
      className="relative container-page scroll-mt-24 py-24 sm:py-32"
    >
      <SectionHeading
        eyebrow="Impact"
        title="Engineering highlights"
        lead="Where I've moved the needle — the production work that backs up the résumé."
      />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {engineeringHighlights.map((h, i) => (
          <motion.article
            key={h.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="card-glow group relative overflow-hidden p-6 sm:p-7"
          >
            {/* editorial index */}
            <span className="pointer-events-none absolute right-5 top-4 font-mono text-sm font-semibold text-muted/40 transition-colors group-hover:text-brand-2/60">
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* hover accent line */}
            <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-brand-2 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

            <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-1/15 to-brand-3/15 text-brand-2 ring-1 ring-inset ring-border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <h.icon className="size-6" />
            </span>

            <h3 className="mt-5 text-lg font-semibold">{h.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
          </motion.article>
        ))}
      </RevealGroup>
    </section>
  );
}