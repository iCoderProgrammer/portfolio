"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, TrendingUp } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";
import { projects, type Project } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);

  // Subtle spotlight that follows the cursor across the card.
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      variants={fadeUp}
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "card-glow group relative overflow-hidden p-6 sm:p-7",
        project.featured ? "md:col-span-2" : "",
      )}
    >
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--brand-2) 14%, transparent), transparent 60%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span
          className={cn(
            "grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-3xl shadow-lg",
            project.gradient,
          )}
        >
          {project.emoji}
        </span>
        <div className="flex gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
              className="glass grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className="glass grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-foreground"
            >
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div className="relative mt-5">
        <h3 className="flex items-center gap-1.5 text-xl font-semibold">
          {project.title}
          {project.featured && (
            <span className="rounded-full bg-brand-2/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-2">
              Featured
            </span>
          )}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Case-study detail */}
        <dl className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-2">
              Problem
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              {project.problem}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-2">
              My contribution
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              {project.contribution}
            </dd>
          </div>
        </dl>

        {/* Impact metrics */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-2/10 px-3 py-1 text-xs font-semibold text-brand-2 ring-1 ring-inset ring-brand-2/20"
            >
              <TrendingUp className="size-3.5" />
              {m}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-2"
          >
            View case study
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="container-page scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Projects"
        title="Engineering case studies"
        lead="Production systems and platforms I've architected — the problem, my contribution, and the stack behind each."
      />

      <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </RevealGroup>

      <div className="mt-10 flex justify-center">
        <a
          href="https://github.com/premjarvis"
          target="_blank"
          rel="noopener noreferrer"
          className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-105"
        >
          <GithubIcon className="size-4" />
          More on GitHub
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </section>
  );
}