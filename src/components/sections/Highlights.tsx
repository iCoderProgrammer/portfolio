import { engineeringHighlights } from "@/lib/data";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/utils";

/**
 * Column spans for the bento layout, one per highlight.
 *
 * Highlights, Services and Certifications were three consecutive sections
 * rendering the same 3-column icon/title/body card grid, so by the third one
 * the page had nothing new to say visually. This one becomes a bento: a
 * 6-column track whose rows split 4+2, 2+4, 3+3. The alternating rhythm gives
 * the section a shape of its own, and the wide tiles get room for a larger
 * heading, so the set reads as ranked rather than uniform.
 */
const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="section">
      <div className="container-page">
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
                /* Hover lift comes from `.card-interactive`'s transition
                   rather than a second Motion spring on the same element
                   — one owner for the transform avoids the two fighting. */
                className={cn("card-interactive group overflow-hidden p-6 sm:p-7", span)}
              >
                {/* editorial index */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-5 top-4 font-mono text-sm font-semibold tabular-nums text-subtle/50 transition-colors duration-300 group-hover:text-accent-text"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* hover accent line */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-brand-2 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />

                <IconTile icon={h.icon} hover />

                <h3
                  className={cn(
                    "mt-5 font-semibold tracking-tight",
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
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}