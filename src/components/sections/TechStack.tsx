import { techStack } from "@/lib/data";
import { Marquee } from "@/components/ui/Marquee";

/**
 * The everyday-tech strip. The section stays a Server Component; only the
 * marquee's pause control needs the client.
 */
export function TechStack() {
  return (
    <section aria-labelledby="stack-label" className="section-sm overflow-hidden">
      <div className="container-page">
        <p id="stack-label" className="eyebrow text-center">
          My everyday tech stack
        </p>
      </div>

      <Marquee items={techStack} label="tech stack" />
    </section>
  );
}