"use client";

import { services } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { ServicesBackdrop } from "@/components/three/ServicesBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";

export function Services() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-service-card]"),
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="services" aria-labelledby="services-title" className="relative section overflow-clip">
      <ServicesBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="services-title"
          eyebrow="Expertise"
          title="How I add value"
          lead="Where I focus on a product team — from frontend architecture to the details users feel."
          align="left"
        />

        <RevealGroup
          as="div"
          className="mt-12 grid gap-6 sm:grid-cols-2"
        >
          {services.map((s, i) => (
            <RevealItem
              key={s.title}
              as="div"
              data-service-card
              className="group relative"
            >
              <Magnetic strength={0.1}>
                <div className="glass flex items-start gap-5 rounded-3xl border border-purple-500/20 p-6 backdrop-blur-2xl transition-all duration-500 group-hover:border-purple-400/60 group-hover:shadow-[0_12px_36px_rgba(168,85,247,0.22)] group-hover:-translate-y-1.5 sm:gap-6">
                  <span
                    aria-hidden
                    className="font-mono text-2xl font-bold tabular-nums leading-none text-purple-400/60 transition-colors duration-300 group-hover:text-purple-400 sm:text-3xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground group-hover:text-purple-300 transition-colors duration-300">
                      <div className="grid size-8 place-items-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 transition-all duration-300 group-hover:bg-purple-500/20 group-hover:border-purple-400/40">
                        <s.icon className="size-4 shrink-0" aria-hidden />
                      </div>
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {s.description}
                    </p>
                  </div>
                </div>
              </Magnetic>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}