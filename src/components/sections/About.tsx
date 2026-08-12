"use client";

import { profile } from "@/lib/data";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Magnetic } from "@/components/ui/Magnetic";
import { AboutBackdrop } from "@/components/three/AboutBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { cn } from "@/lib/utils";
import { Sparkles, Terminal, Rocket } from "lucide-react";

const approach = [
  {
    title: "Product-minded",
    body: "I sweat the details users feel — motion, latency, empty states — not just the ones on the ticket.",
    icon: Sparkles,
  },
  {
    title: "Architecture-first",
    body: "Clean boundaries, typed contracts, and code that the next engineer can read without a map.",
    icon: Terminal,
  },
  {
    title: "Ship & iterate",
    body: "Bias for shipping. Measure, learn, and refine — momentum beats perfection every time.",
    icon: Rocket,
  },
];

export function About() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-about-card]"),
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 78%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="about" aria-labelledby="about-title" className="relative section-lg overflow-hidden">
      <AboutBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="about-title"
          eyebrow="About"
          title="Engineer, product-first"
          lead={profile.bio}
        />

        {/* Stats Strip */}
        <Reveal className="card glass mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-purple-500/25 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-purple-400/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.2)]">
          <dl className="grid grid-cols-2 sm:grid-cols-4">
            {profile.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col-reverse items-center gap-1.5 px-4 py-7 transition-colors duration-200 hover:bg-purple-500/10",
                  i < 2 && "border-b border-purple-500/15 sm:border-b-0",
                  i % 2 === 1 && "border-l border-purple-500/15",
                  i > 0 && "sm:border-l sm:border-purple-500/15",
                  i === 0 && "sm:border-l-0"
                )}
              >
                <dt className="eyebrow text-center font-semibold text-muted">{stat.label}</dt>
                <dd className="bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent tabular-nums sm:text-[2.75rem]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Approach Cards */}
        <RevealGroup className="mx-auto mt-7 grid max-w-5xl gap-5 md:grid-cols-3">
          {approach.map((c) => {
            const IconComp = c.icon;
            return (
              <RevealItem key={c.title} data-about-card className="h-full">
                <Magnetic strength={0.15} className="h-full">
                  <div className="glass group h-full rounded-2xl border border-purple-500/20 p-6 sm:p-7 backdrop-blur-2xl transition-all duration-300 hover:border-purple-400/60 hover:shadow-[0_10px_35px_rgba(168,85,247,0.25)] hover:-translate-y-1">
                    <div className="flex items-center gap-3">
                      <div className="grid size-9 place-items-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 transition-colors duration-300 group-hover:bg-purple-500/20 group-hover:text-purple-300">
                        <IconComp className="size-4.5" />
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-purple-300">
                        {c.title}
                      </h3>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-muted">{c.body}</p>
                  </div>
                </Magnetic>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}