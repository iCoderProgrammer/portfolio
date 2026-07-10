"use client";

import { motion } from "motion/react";
import { ArrowRight, FileText, MapPin, FolderGit2, Briefcase } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { staggerContainer, fadeUp, wordUp } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";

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
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-32"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid" />
        <div className="animate-aurora absolute -left-40 top-0 size-[24rem] rounded-full bg-brand-1/25 blur-[60px] sm:size-[38rem] sm:blur-[110px]" />
        <div className="animate-float absolute -right-32 top-24 size-[22rem] rounded-full bg-brand-3/20 blur-[60px] sm:size-[34rem] sm:blur-[120px]" />
        <div className="animate-aurora absolute bottom-0 left-1/3 hidden size-[30rem] rounded-full bg-brand-4/20 blur-[120px] sm:block" />
      </div>

      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="show"
        className="container-page flex flex-col items-center text-center"
      >
        <motion.a
          variants={fadeUp}
          href="#experience"
          className="glass group inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl py-1.5 pl-2 pr-4 text-center text-[13px] font-medium sm:rounded-full sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-1 to-brand-2 px-2.5 py-1 text-xs font-semibold text-white">
            <Briefcase className="size-3.5" />
            SDE II
          </span>
          <span className="text-muted">
            Frontend Engineer{" "}
            <span className="text-foreground">@ {profile.company.split(" ")[0]}</span>
          </span>
          <ArrowRight className="size-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <motion.h1
          variants={staggerContainer(0.05, 0)}
          className="mt-8 max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="flex flex-wrap justify-center gap-x-[0.28em]">
            <Word>I&apos;m</Word>
            <Word className="text-gradient">{profile.firstName}</Word>
            <Word>—</Word>
            <Word>I</Word>
            <Word>build</Word>
          </span>
          <span className="mt-1 flex flex-wrap justify-center gap-x-[0.28em]">
            <Word className="shine-text">scalable</Word>
            <Word className="shine-text">web</Word>
            <Word className="shine-text">products.</Word>
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted"
        >
          <MapPin className="size-4 text-brand-2" />
          {profile.location}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Magnetic className="inline-block">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3 px-7 text-sm font-semibold text-white shadow-lg shadow-brand-2/30 transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              <FolderGit2 className="size-4" />
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
          <a
            href="#experience"
            className="glass inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <Briefcase className="size-4" />
            Experience
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-muted transition-colors duration-300 hover:text-foreground"
          >
            <FileText className="size-4" />
            Résumé
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div variants={fadeUp} className="mt-10 flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="glass grid size-11 place-items-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
            >
              <s.icon className="size-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue — only when there's real vertical room, so it never
          collides with the socials/CTA stack on short or zoomed viewports. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block [@media(max-height:780px)]:!hidden"
      >
        <div className="grid h-10 w-6 place-items-start justify-center rounded-full border border-border p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="size-1.5 rounded-full bg-muted"
          />
        </div>
      </motion.div>
    </section>
  );
}