"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, ExternalLink, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";
import { projects, type Project } from "@/lib/data";
import { RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProjectsBackdrop } from "@/components/three/ProjectsBackdrop";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { cn } from "@/lib/utils";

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
    <Magnetic strength={0.2}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="glass grid size-9 place-items-center rounded-xl text-muted border border-purple-500/20 transition-all duration-300 hover:border-purple-400/60 hover:text-foreground hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:scale-105"
      >
        {children}
      </a>
    </Magnetic>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <SpotlightCard
      className={cn(
        "group relative overflow-hidden glass rounded-3xl border border-purple-500/25 p-5 sm:p-7 backdrop-blur-2xl transition-all duration-500 hover:border-purple-400/60 hover:shadow-[0_12px_40px_rgba(168,85,247,0.25)] hover:-translate-y-1.5",
        project.featured ? "sm:col-span-2" : "",
      )}
    >
      {/* Cover Header Graphic */}
      <div className={cn("relative overflow-hidden", project.featured ? "h-52 sm:h-64" : "h-44")}>
        <ProjectCover
          title={project.title}
          emoji={project.emoji}
          gradient={project.gradient}
          index={index}
          className="h-full w-full"
        />
      </div>

      {/* Main Content Info */}
      <div className="mt-6 flex flex-col gap-4">
        {/* Title & Quick Actions */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl group-hover:text-purple-300 transition-colors duration-300">
                {project.title}
              </h3>
              {project.featured && (
                <Tag tone="accent" className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5">
                  Featured
                </Tag>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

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

        {/* Case Study Problem & Contribution Cards */}
        <div
          className={cn(
            "grid gap-3.5 pt-2",
            project.featured ? "sm:grid-cols-2" : "grid-cols-1"
          )}
        >
          <div className="rounded-2xl border border-purple-500/15 bg-purple-950/20 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-purple-400">
              <AlertCircle className="size-4 shrink-0" />
              <span className="eyebrow text-purple-400 font-semibold">Problem</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-purple-500/15 bg-purple-950/20 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-purple-400">
              <Sparkles className="size-4 shrink-0" />
              <span className="eyebrow text-purple-400 font-semibold">My Contribution</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Impact Metrics Badges */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.metrics.map((m) => (
            <Tag key={m} tone="accent" className="text-xs font-semibold py-1 px-3">
              <TrendingUp className="size-3.5 text-purple-400" aria-hidden />
              {m}
            </Tag>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Tag key={t} className="text-xs">{t}</Tag>
          ))}
        </div>

        {/* Action Button */}
        {project.liveUrl && (
          <div className="pt-2">
            <Magnetic strength={0.15}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(168,85,247,0.6)] hover:scale-105"
              >
                View case study
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </Magnetic>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.fromTo(
      scope.querySelectorAll("[data-project-card]"),
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section ref={scopeRef} id="projects" aria-labelledby="projects-title" className="relative section-lg overflow-clip">
      <ProjectsBackdrop />

      <div className="container-page relative z-10 lg:grid lg:grid-cols-12 lg:gap-12">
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
              <Magnetic strength={0.2}>
                <Button
                  href="https://github.com/premjarvis"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="glass border border-purple-500/30 hover:border-purple-400/70 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
                >
                  <GithubIcon className="size-4" />
                  More on GitHub
                  <ArrowUpRight className="size-4" aria-hidden />
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
          {projects.map((p, i) => (
            <div key={p.title} data-project-card className={p.featured ? "sm:col-span-2" : ""}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center lg:hidden">
          <Magnetic strength={0.2}>
            <Button
              href="https://github.com/premjarvis"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="glass border border-purple-500/30 hover:border-purple-400/70 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
            >
              <GithubIcon className="size-4" />
              More on GitHub
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}