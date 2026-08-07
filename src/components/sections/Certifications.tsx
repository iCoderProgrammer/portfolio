import { certifications } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/utils";

/**
 * Credentials, as divided rows inside one panel.
 *
 * These were six standalone bordered cards — the third consecutive card grid
 * on the page, and the heaviest possible treatment for what is really a
 * reference list. One panel with hairline-divided rows says "supporting
 * material" at a glance and drops five borders' worth of visual noise.
 */
export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      /* `section-sm`: this is a supporting list, not a headline section.
         Giving it the same padding as Projects is what made the page feel
         evenly weighted and monotonous. */
      className="section-sm"
    >
      <div className="container-page">
        <SectionHeading
          id="certifications-title"
          eyebrow="Achievements"
          title="Certifications & wins"
          lead="Credentials and milestones that back up the craft."
          align="left"
        />

        <RevealGroup as="ul" stagger={0.06} className="panel mt-12 overflow-hidden">
          {certifications.map((c, i) => (
            <RevealItem
              key={c.title}
              as="li"
              className={cn(
                "group flex items-center gap-4 px-5 py-4 transition-colors duration-300 hover:bg-surface-2 sm:px-7",
                i > 0 && "border-t border-border",
              )}
            >
              {/* Accent rule that grows on hover — the only movement in the
                  row, so scanning the list stays calm. */}
              <span
                aria-hidden
                className="h-8 w-0.5 shrink-0 origin-center scale-y-50 rounded-full bg-gradient-to-b from-brand-1 to-brand-3 opacity-40 transition-all duration-300 group-hover:scale-y-100 group-hover:opacity-100"
              />

              <IconTile icon={c.icon} size="sm" />

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold leading-snug tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-0.5 truncate text-sm text-muted">{c.issuer}</p>
              </div>

              <span className="shrink-0 font-mono text-sm tabular-nums text-subtle">
                {c.year}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}