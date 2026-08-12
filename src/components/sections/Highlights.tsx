"use client";

import { engineeringHighlights } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Magnetic } from "@/components/ui/Magnetic";
import { HighlightsBackdrop } from "@/components/three/HighlightsBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { cn } from "@/lib/utils";

const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function Highlights() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-bento-tile]"),
      { y: 35, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="highlights" aria-labelledby="highlights-title" className="relative section overflow-hidden">
      <HighlightsBackdrop />

      <div className="container-page relative z-10">
        <SectionHeading
          id="highlights-title"
          eyebrow="Impact"
          title="Engineering highlights"
          lead="Where I've moved the needle — the production work that backs up the résumé."
        />

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {engineeringHighlights.map((h, i) => {
            const span = SPANS[i % SPANS.length];
            const wide = span === "lg:col-span-4";
            return (
              <RevealItem
                key={h.title}
                as="article"
                data-bento-tile
                className={cn("group overflow-hidden", span)}
              >
                <Magnetic strength={0.1}>
                  <SpotlightCard className="glass relative h-full rounded-2xl border border-purple-500/20 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/60 hover:shadow-[0_8px_30px_rgba(168,85,247,0.25)] hover:-translate-y-1">
                    {/* Editorial index */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-5 top-4 font-mono text-sm font-semibold tabular-nums text-purple-400/60 transition-colors duration-300 group-hover:text-purple-400"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Hover accent line */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-gradient-to-r from-transparent via-purple-500 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    />

                    <IconTile icon={h.icon} hover />

                    <h3
                      className={cn(
                        "mt-5 font-semibold tracking-tight text-foreground group-hover:text-purple-300 transition-colors duration-300",
                        wide ? "text-h3" : "text-lg",
                      )}
                    >
                      {h.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 leading-relaxed text-muted",
                        wide ? "max-w-lg text-[15px]" : "text-sm",
                      )}
                    >
                      {h.body}
                    </p>
                  </SpotlightCard>
                </Magnetic>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}