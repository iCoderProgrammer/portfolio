import { profile } from "@/lib/data";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

const approach = [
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
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          eyebrow="About"
          title="Engineer, product-first"
          lead={profile.bio}
        />

        {/* Stats. One divided strip rather than four separate boxes —
            these are a single related set, and four bordered cards read
            as four unrelated things. */}
        <Reveal className="card mx-auto mt-16 max-w-4xl overflow-hidden">
          <dl className="grid grid-cols-2 sm:grid-cols-4">
            {profile.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  /* `flex-col-reverse` renders the number above the
                     label while keeping <dt> before <dd> in the DOM,
                     which is both valid markup and the right reading
                     order ("Years Experience, 4+"). */
                  "flex flex-col-reverse items-center gap-1.5 px-4 py-7",
                  /* 2×2 on mobile, 1×4 from sm — the seams differ per
                     layout, so each cell picks its own. */
                  i < 2 && "border-b border-border sm:border-b-0",
                  i % 2 === 1 && "border-l border-border",
                  i > 0 && "sm:border-l sm:border-border",
                  i === 0 && "sm:border-l-0",
                )}
              >
                <dt className="eyebrow text-center">{stat.label}</dt>
                <dd className="text-gradient text-4xl font-semibold tabular-nums sm:text-[2.75rem]">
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

        {/* Approach */}
        <RevealGroup className="mx-auto mt-6 grid max-w-5xl gap-4 md:grid-cols-3">
          {approach.map((c) => (
            /* Previously a <Reveal> wrapping a motion.div that carried
               the same fadeUp variant and its own whileInView — the two
               animations fought and the cards visibly jittered. One
               motion element per card now, and it inherits its state
               from the group rather than re-triggering. */
            <RevealItem key={c.title} className="card-interactive p-6 sm:p-7">
              <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{c.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}