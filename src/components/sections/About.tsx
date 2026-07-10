"use client";

import { motion } from "motion/react";
import { profile } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function About() {
  return (
    <section id="about" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="About"
        title="Engineer, product-first"
        lead={profile.bio}
      />

      {/* Stats */}
      <RevealGroup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
        {profile.stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="card-glow flex flex-col items-center gap-1 p-6 text-center"
          >
            <span className="text-4xl font-bold text-gradient sm:text-5xl">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
              />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </RevealGroup>

      {/* Approach cards */}
      <div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3">
        {[
          {
            title: "Product-minded",
            body: "I sweat the details users feel — motion, latency, empty states — not just the ones on the ticket.",
          },
          {
            title: "Architecture-first",
            body: "Clean boundaries, typed contracts, and code that the next engineer can read without a map.",
          },
          {
            title: "Ship & iterate",
            body: "Bias for shipping. Measure, learn, and refine — momentum beats perfection every time.",
          },
        ].map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08} className="card-glow p-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={fadeUp}
            >
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}