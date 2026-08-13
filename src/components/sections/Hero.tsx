"use client";

import { motion } from "motion/react";
import { ArrowRight, FileText, MapPin, FolderGit2, Briefcase } from "lucide-react";
import { profile } from "@/lib/data";
import { staggerContainer, fadeUp, wordUp, easeOutExpo } from "@/lib/motion";
import { useGsapEffect } from "@/lib/useGsapEffect";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";

/** Clip-masked word wrapper for staggered entrance reveal */
function Word({ children, className }: { children: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      {/* `hero-word` is the hook for the mobile rule in globals.css that
          paints the headline immediately instead of sliding it up — the LCP
          element should not wait on a reveal on a phone. The class had been
          dropped from this element at some point, leaving that rule matching
          nothing. */}
      <motion.span
        variants={wordUp}
        className={`hero-word inline-block ${className ?? ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const scopeRef = useGsapEffect<HTMLElement>(({ gsap }, scope) => {
    gsap.to(scope.querySelector("[data-hero-parallax]"), {
      yPercent: 14,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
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
      className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-28 pb-8 sm:pt-36 sm:pb-12"
    >
      <HeroBackdrop />

      <div data-hero-parallax className="container-page my-auto w-full">
        <motion.div
          variants={staggerContainer(0.08, 0.04)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          {/* Left Column: Content */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Status badge */}
            <motion.a
              variants={fadeUp}
              href="#experience"
              className="glass group inline-flex items-center gap-2.5 rounded-full border border-purple-500/25 py-1.5 pl-2 pr-4 text-xs font-medium backdrop-blur-xl transition-all duration-300 hover:border-purple-400/60 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] active:scale-95"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Briefcase className="size-3" />
                SDE II
              </span>
              <span className="text-muted">
                Frontend Engineer{" "}
                <span className="font-semibold text-foreground">
                  @ {profile.company.split(" ")[0]}
                </span>
              </span>
              <ArrowRight className="size-3.5 text-purple-500 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            {/* Headline with Staggered Clip-Mask Word Reveal */}
            <motion.h1
              id="hero-title"
              variants={staggerContainer(0.05, 0)}
              className="mt-6 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl xl:text-7xl leading-[1.1] text-foreground"
            >
              <span className="flex flex-wrap gap-x-[0.24em]">
                <Word>I&apos;m</Word>
                <Word className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
                  {profile.firstName}
                </Word>
                <Word>—</Word>
                <Word>I</Word>
                <Word>build</Word>
              </span>
              <span className="mt-[0.08em] flex flex-wrap gap-x-[0.24em]">
                <Word className="bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-400 bg-clip-text text-transparent">
                  scalable
                </Word>
                <Word className="bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-400 bg-clip-text text-transparent">
                  web
                </Word>
                <Word className="bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-400 bg-clip-text text-transparent">
                  products.
                </Word>
              </span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-pretty text-base sm:text-lg leading-relaxed text-muted font-normal"
            >
              {profile.headline}
            </motion.p>

            {/* Location Tag */}
            <motion.p
              variants={fadeUp}
              className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-400"
            >
              <MapPin className="size-4 text-purple-500" aria-hidden />
              {profile.location}
            </motion.p>

            {/* Action Buttons with Ultra-Smooth Magnetic Physics */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex w-full flex-wrap items-center gap-3.5 sm:w-auto"
            >
              {/* Primary CTA: View Projects */}
              <Magnetic strength={0.25} className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 px-6.5 py-3.5 text-sm font-bold text-white shadow-[0_4px_20px_rgba(168,85,247,0.35)] transition-all duration-300 ease-out hover:shadow-[0_8px_32px_rgba(168,85,247,0.65)] active:scale-[0.97] sm:w-auto"
                >
                  {/* Subtle liquid sheen glow */}
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <FolderGit2 className="size-4 transition-transform duration-300 ease-out group-hover:scale-110" />
                  <span>View Projects</span>
                  <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </a>
              </Magnetic>

              {/* Secondary CTA: Experience */}
              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <a
                  href="#experience"
                  className="glass group inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-500/25 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-xl transition-all duration-300 ease-out hover:border-purple-400/80 hover:bg-purple-500/12 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] active:scale-[0.97] sm:w-auto"
                >
                  <Briefcase className="size-4 text-purple-500 transition-transform duration-300 group-hover:scale-110" />
                  <span>Experience</span>
                </a>
              </Magnetic>

              {/* Tertiary CTA: Résumé */}
              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <a
                  href={profile.resumeUrl}
                  download
                  className="glass group inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-500/20 px-6 py-3.5 text-sm font-semibold text-muted backdrop-blur-xl transition-all duration-300 ease-out hover:border-purple-400/80 hover:text-foreground hover:bg-purple-500/12 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] active:scale-[0.97] sm:w-auto"
                >
                  <FileText className="size-4 text-purple-500 transition-transform duration-300 group-hover:scale-110" />
                  <span>Résumé</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={fadeUp} className="mt-8">
              <SocialLinks size="md" className="justify-start" />
            </motion.div>
          </div>

          {/* Right Column: Visual Area for Dynamic 3D WebGL Scene */}
          <div className="hidden lg:block lg:col-span-5 min-h-[420px] pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6, ease: easeOutExpo }}
        className="flex flex-col items-center justify-center gap-2 pt-6"
        aria-hidden
      >
        <span className="text-[11px] font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400/80">
          Scroll
        </span>
        <div className="grid h-8 w-5 place-items-start justify-center rounded-full border border-purple-500/30 p-1 backdrop-blur-md">
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="size-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_#c084fc]"
          />
        </div>
      </motion.div>
    </section>
  );
}