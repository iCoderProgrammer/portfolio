import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-16">
      {/* Fading rule instead of a hard full-bleed border — a softer
          handoff from the last section. */}
      <div aria-hidden className="rule-fade container-page" />

      <div className="container-page flex flex-col gap-12 py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          {/* Brand + blurb */}
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5 rounded-full">
              <span
                aria-hidden
                className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-1 via-brand-2 to-brand-3 font-bold text-accent-contrast"
              >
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
          <nav aria-labelledby="footer-nav" className="flex flex-col gap-3">
            <h2 id="footer-nav" className="eyebrow">
              Navigate
            </h2>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex flex-col gap-3">
            <h2 className="eyebrow">Connect</h2>
            <SocialLinks />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-subtle">
            © {year} {profile.name}. Crafted with Next.js &amp; Motion.
          </p>
          {/* Was a `motion.a` with a `whileHover` lift — one spring, and it
              made the entire footer a Client Component. The same lift in CSS
              costs nothing and lets the footer render on the server. */}
          <a
            href="#home"
            className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-border-strong"
          >
            Back to top
            <ArrowUp
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </footer>
  );
}