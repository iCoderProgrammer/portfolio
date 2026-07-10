"use client";

import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { navLinks, profile, socials } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="container-page flex flex-col gap-10 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          {/* Brand + blurb */}
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-1 via-brand-2 to-brand-3 font-bold text-white">
                {profile.firstName[0]}
              </span>
              <span className="text-lg font-semibold tracking-tight">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.role} at {profile.company}, based in {profile.location}.
              Building scalable, accessible, production-grade web applications.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              Navigate
            </span>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              Connect
            </span>
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="glass grid size-10 place-items-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-foreground"
                >
                  <s.icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} {profile.name}. Crafted with Next.js & Motion.
          </p>
          <motion.a
            href="#home"
            whileHover={{ y: -3 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
          >
            Back to top
            <ArrowUp className="size-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}