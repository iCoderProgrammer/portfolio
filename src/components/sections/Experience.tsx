"use client";

import { Briefcase, MapPin, Check, Sparkles } from "lucide-react";
import { experiences } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineSpine } from "@/components/ui/TimelineSpine";
import { Tag } from "@/components/ui/Tag";
import { Magnetic } from "@/components/ui/Magnetic";
import { ExperienceBackdrop } from "@/components/three/ExperienceBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { cn } from "@/lib/utils";

export function Experience() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-exp-card]"),
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="experience" aria-labelledby="experience-title" className="relative section-lg overflow-hidden">
      <ExperienceBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Engineering journey"
          lead="Four years shipping and scaling production frontends — with measurable impact on performance, delivery speed, and product quality."
          align="left"
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <TimelineSpine />

          <RevealGroup as="ol" className="flex flex-col gap-7">
            {experiences.map((exp) => (
              <RevealItem
                key={`${exp.company}-${exp.period}`}
                as="li"
                data-exp-card
                className="relative pl-14 sm:pl-16"
              >
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 grid size-9 place-items-center rounded-full bg-background ring-4 ring-background sm:size-11"
                >
                  {exp.current && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-purple-500/30" />
                  )}
                  <span className="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-purple-600/30 via-violet-600/30 to-indigo-600/30 text-purple-300 ring-1 ring-inset ring-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                    {exp.current ? (
                      <Sparkles className="size-4.5 text-purple-400" />
                    ) : (
                      <Briefcase className="size-4.5 text-purple-400" />
                    )}
                  </span>
                </span>

                {/* Experience Card */}
                <Magnetic strength={0.1}>
                  <div
                    className={cn(
                      "glass rounded-2xl border p-6 sm:p-8 backdrop-blur-2xl transition-all duration-300",
                      exp.current
                        ? "border-purple-500/35 shadow-[0_8px_32px_rgba(168,85,247,0.25)] hover:border-purple-400/70 hover:shadow-[0_12px_40px_rgba(168,85,247,0.35)]"
                        : "border-purple-500/20 hover:border-purple-400/50 hover:shadow-[0_6px_25px_rgba(168,85,247,0.2)]",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{exp.role}</h3>
                        <p className="mt-1 text-sm font-semibold text-purple-400">
                          {exp.company}
                        </p>
                      </div>
                      {exp.current ? (
                        <Tag tone="success" className="font-bold px-3 py-1 text-xs">
                          <span className="relative flex size-1.5" aria-hidden>
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                          </span>
                          {exp.period}
                        </Tag>
                      ) : (
                        <Tag className="font-semibold text-xs py-1 px-3">{exp.period}</Tag>
                      )}
                    </div>

                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                      <MapPin className="size-3.5 text-purple-400" aria-hidden />
                      {exp.location}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {exp.description}
                    </p>

                    <ul className="mt-4 flex flex-col gap-2.5">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-purple-400"
                            aria-hidden
                          />
                          <span className="text-muted leading-snug">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <Tag key={t} className="text-xs">{t}</Tag>
                      ))}
                    </div>
                  </div>
                </Magnetic>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}