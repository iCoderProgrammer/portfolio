"use client";

import { motion } from "motion/react";
import { ArrowRight, FileText, MapPin, FolderGit2, Briefcase } from "lucide-react";
import { profile } from "@/lib/data";
import { staggerContainer, fadeUp, wordUp } from "@/lib/motion";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { Magnetic } from "@/components/ui/Magnetic";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";

/** Clip-masked word that slides up as part of a staggered headline reveal. */
function Word({ children, className }: { children: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span variants={wordUp} className={`hero-word inline-block ${className ?? ""}`}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  /* Scroll-linked exit. Motion drives the *entrance* (staggered, time-based);
     GSAP drives the *departure* (scrubbed, scroll-based). They never touch the
     same element: Motion owns the inner stagger container and its children,
     GSAP owns the plain `[data-hero-parallax]` wrapper around them.

     This is the one thing Motion cannot express well — `useScroll` + `useTransform`
     would work but re-renders React on every scroll frame, where ScrollTrigger
     writes the transform directly. */
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.to(scope.querySelector("[data-hero-parallax]"), {
      yPercent: 14,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        // Finish well before the hero fully leaves, so the copy is gone
        // rather than half-faded when TechStack arrives.
        end: "65% top",
        scrub: 0.4,
      },
    });
  });

  return (
    <section
      ref={scopeRef}
      id="home"
      aria-labelledby="hero-title"
      /* Two rows rather than one centred block with an absolutely
         positioned cue: the cue now occupies real space, so it can
         never collide with the CTA stack on a short viewport. That
         removes the `[@media(max-height:780px)]` override this used
         to need. */
      className="relative grid min-h-svh grid-rows-[1fr_auto] overflow-hidden"
    >
      <HeroBackdrop />

      {/* Plain wrapper that exists purely so GSAP has an element to transform
          which Motion does not also write to. It stretches into the `1fr`
          grid row and centres the stagger container inside it. */}
      <div data-hero-parallax className="flex items-center justify-center">
        <motion.div
          variants={staggerContainer(0.11, 0.1)}
          initial="hidden"
          animate="show"
          className="container-page flex flex-col items-center justify-center py-28 text-center sm:py-32"
        >
          {/* Status badge */}
          <motion.a
            variants={fadeUp}
            href="#experience"
            className="glass group inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full py-1.5 pl-2 pr-4 text-[13px] font-medium transition-colors duration-300 hover:border-border-strong"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-1 to-brand-2 px-2.5 py-1 text-xs font-semibold text-accent-contrast">
              <Briefcase className="size-3.5" />
              SDE II
            </span>
            <span className="text-muted">
              Frontend Engineer{" "}
              <span className="font-semibold text-foreground">
                @ {profile.company.split(" ")[0]}
              </span>
            </span>
            <ArrowRight className="size-3.5 shrink-0 text-subtle transition-transform duration-300 group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            id="hero-title"
            variants={staggerContainer(0.05, 0)}
            className="mt-8 max-w-5xl text-balance text-display font-semibold"
          >
            <span className="flex flex-wrap justify-center gap-x-[0.26em]">
              <Word>I&apos;m</Word>
              <Word className="text-gradient">{profile.firstName}</Word>
              <Word>—</Word>
              <Word>I</Word>
              <Word>build</Word>
            </span>
            <span className="mt-[0.08em] flex flex-wrap justify-center gap-x-[0.26em]">
              <Word className="shine-text">scalable</Word>
              <Word className="shine-text">web</Word>
              <Word className="shine-text">products.</Word>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-pretty text-lead text-muted"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-subtle"
          >
            <MapPin className="size-4 text-accent-text" aria-hidden />
            {profile.location}
          </motion.p>

          {/* CTAs — one primary, one secondary, one ghost, so the eye has
              an unambiguous order instead of three equal-weight buttons. */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          >
            <Magnetic className="w-full sm:w-auto">
              <Button href="#projects" size="lg" className="w-full sm:w-auto">
                <FolderGit2 className="size-4" />
                View Projects
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Magnetic>
            <Button
              href="#experience"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Briefcase className="size-4" />
              Experience
            </Button>
            <Button
              href={profile.resumeUrl}
              download
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto"
            >
              <FileText className="size-4" />
              Résumé
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10">
            <SocialLinks size="md" className="justify-center" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue — in flow, so it reserves its own space. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="pointer-events-none hidden justify-center pb-8 sm:flex"
        aria-hidden
      >
        <div className="grid h-10 w-6 place-items-start justify-center rounded-full border border-border-strong p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="size-1.5 rounded-full bg-subtle"
          />
        </div>
      </motion.div>
    </section>
  );
}