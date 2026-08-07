import { services } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Expertise, as an editorial numbered list rather than a card grid.
 *
 * This sat directly under Highlights running the identical 3-column card
 * layout. Cards are the right container when the items are things you might
 * click; these are capabilities you read top to bottom, so the boxes were
 * pure decoration and made two adjacent sections indistinguishable.
 *
 * The list has no card chrome at all — a large ghost numeral, a hairline per
 * row, and a hover tint. That contrast is what lets the reader feel they have
 * moved to a different kind of content.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Expertise"
          title="How I add value"
          lead="Where I focus on a product team — from frontend architecture to the details users feel."
          align="left"
        />

        <RevealGroup
          as="ol"
          className="mt-14 grid border-t border-border md:grid-cols-2 md:gap-x-12"
        >
          {services.map((s, i) => (
            <RevealItem
              key={s.title}
              as="li"
              className="group flex gap-5 border-b border-border py-7 sm:gap-7"
            >
              <span
                aria-hidden
                className="font-mono text-2xl font-semibold tabular-nums leading-none text-subtle/40 transition-colors duration-300 group-hover:text-accent-text sm:text-3xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                  <s.icon className="size-[18px] shrink-0 text-accent-text" aria-hidden />
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}