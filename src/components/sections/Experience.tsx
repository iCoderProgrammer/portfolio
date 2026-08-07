import { Briefcase, MapPin, Check } from "lucide-react";
import { experiences } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineSpine } from "@/components/ui/TimelineSpine";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Engineering journey"
          lead="Four years shipping and scaling production frontends — with measurable impact on performance, delivery speed, and product quality."
          align="left"
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <TimelineSpine />

          <RevealGroup as="ol" className="flex flex-col gap-6">
            {experiences.map((exp) => (
              <RevealItem
                key={`${exp.company}-${exp.period}`}
                as="li"
                className="relative pl-14 sm:pl-16"
              >
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1 grid size-9 place-items-center rounded-full bg-background ring-4 ring-background sm:size-11"
                >
                  {exp.current && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-brand-2/25" />
                  )}
                  <span className="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-brand-1/12 to-brand-3/12 text-accent-text ring-1 ring-inset ring-border">
                    <Briefcase className="size-4" />
                  </span>
                </span>

                {/* The current role gets the feature treatment so the
                    timeline has a clear focal point instead of three
                    identically weighted cards. */}
                <div
                  className={cn(
                    exp.current ? "card-feature" : "card-interactive",
                    "p-6 sm:p-7",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-h3 font-semibold">{exp.role}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-accent-text">
                        {exp.company}
                      </p>
                    </div>
                    {exp.current ? (
                      <Tag tone="success">
                        <span className="relative flex size-1.5" aria-hidden>
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                        </span>
                        {exp.period}
                      </Tag>
                    ) : (
                      <Tag>{exp.period}</Tag>
                    )}
                  </div>

                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-subtle">
                    <MapPin className="size-3.5" aria-hidden />
                    {exp.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {exp.description}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-accent-text"
                          aria-hidden
                        />
                        <span className="text-muted">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}