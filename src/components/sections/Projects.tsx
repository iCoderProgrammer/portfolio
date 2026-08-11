import type { ReactNode } from "react";
import { ArrowUpRight, ExternalLink, TrendingUp } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";
import { projects, type Project } from "@/lib/data";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

/** Small circular external link. The repo and live-site buttons carried an
 *  identical 100-character class string; one component keeps them in sync. */
function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="glass grid size-9 place-items-center rounded-full text-muted transition-colors duration-200 hover:border-border-strong hover:text-foreground"
    >
      {children}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <SpotlightCard
      className={cn(
        "group relative overflow-hidden",
        /* Featured work gets the gradient-hairline tier and spans the
           grid; everything else stays tier 2. Previously every project
           and every certification shared one card style, so nothing
           read as more important than anything else. */
        project.featured ? "card-feature sm:col-span-2" : "card-interactive",
      )}
    >
      {/* Cover art. The frame clips at a fixed height; the art inside is
          overscaled to 120% and is what GSAP drifts. Moving the art rather
          than the frame keeps the card's own box static, so the parallax can
          never nudge the grid — and the 10% of slack above and below means
          the drift never exposes an edge. */}
      <div
        className={cn(
          "relative m-1.5 mb-0 overflow-hidden rounded-xl",
          project.featured ? "h-44 sm:h-56" : "h-36",
        )}
      >
        <div data-cover-art className="absolute inset-x-0 -top-[10%] h-[120%]">
          <ProjectCover
            title={project.title}
            emoji={project.emoji}
            gradient={project.gradient}
            index={index}
            className="h-full"
          />
        </div>
      </div>

      <div className="relative p-6 pt-5 sm:p-8 sm:pt-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="flex flex-wrap items-center gap-2 text-h3 font-semibold">
            {project.title}
            {project.featured && (
              <Tag tone="accent" className="text-[10px] uppercase tracking-wider">
                Featured
              </Tag>
            )}
          </h3>

          <div className="flex shrink-0 gap-2">
            {project.repoUrl && (
              <IconLink href={project.repoUrl} label={`${project.title} repository`}>
                <GithubIcon className="size-4" />
              </IconLink>
            )}
            {project.liveUrl && (
              <IconLink href={project.liveUrl} label={`${project.title} live site`}>
                <ExternalLink className="size-4" />
              </IconLink>
            )}
          </div>
        </div>

        <p className="mt-2.5 max-w-xl leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Case-study detail */}
        <dl
          className={cn(
            "mt-5 grid gap-4 border-t border-border pt-5",
            project.featured && "sm:grid-cols-2",
          )}
        >
          <div>
            <dt className="eyebrow text-accent-text">Problem</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.problem}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-accent-text">My contribution</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.contribution}
            </dd>
          </div>
        </dl>

        {/* Impact metrics */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <li key={m}>
              <Tag tone="accent">
                <TrendingUp className="size-3.5" aria-hidden />
                {m}
              </Tag>
            </li>
          ))}
        </ul>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 rounded-full text-sm font-semibold text-accent-text"
          >
            View case study
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-lg">
      {/* Two columns from `lg`, with the heading sticky beside the cards.
          Every heading on the page was centred above its content, which gave
          all ten sections the same silhouette. Anchoring this one to the side
          — and letting it hold while four long case studies scroll past —
          makes the page's most important section read differently from the
          rest, and gives the reader a persistent label for what they are
          looking at.

          `position: sticky` rather than a ScrollTrigger pin on purpose: the
          browser does this on the compositor with no pin-spacer element and
          no re-measure on resize. GSAP is worth its weight for scrubbed
          motion, not for holding an element still. */}
      <div className="container-page lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="projects-title"
              eyebrow="Projects"
              title="Engineering case studies"
              lead="Production systems and platforms I've architected — the problem, my contribution, and the stack behind each."
              align="left"
            />

            <div className="mt-8 hidden lg:block">
              <Button
                href="https://github.com/premjarvis"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <GithubIcon className="size-4" />
                More on GitHub
                <ArrowUpRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
        </div>

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center lg:hidden">
          <Button
            href="https://github.com/premjarvis"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <GithubIcon className="size-4" />
            More on GitHub
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}