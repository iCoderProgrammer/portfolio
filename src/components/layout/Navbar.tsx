"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { buttonClass } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Add glass once the user scrolls past the top of the page.
  //
  // This used to be a `scroll` listener calling `setScrolled(scrollY > 24)`.
  // React bailed out of the re-render when the boolean was unchanged, but the
  // handler itself still ran on the main thread for every scroll event of the
  // whole page to answer one yes/no question. A zero-height sentinel at the
  // top lets the browser answer it off-thread and call back twice, ever.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    // Return focus to the control that opened the drawer, so keyboard
    // users aren't dropped back at the top of the document.
    toggleRef.current?.focus();
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape to dismiss, and keep Tab inside the drawer while it's open.
  // Without this the drawer was a visual overlay only — focus walked
  // straight through it into the page behind.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Move focus into the panel on open.
    drawerRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <>
      {/* Scroll sentinel: a 24px marker pinned to the top of the *document*,
          watched by the observer above.

          It is deliberately a sibling of the header, not a child. The header
          is `fixed`, which makes it a containing block, so a sentinel inside
          it would be anchored to the header and never scroll out of view.
          Out here it has no positioned ancestor, so it resolves against the
          initial containing block — document origin, scrolls with the page,
          and occupies no space in the layout. */}
      <div
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-6 w-px"
      />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-page">
          <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            aria-label="Main"
            className={cn(
              "mt-3 flex items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:mt-4 sm:px-4",
              scrolled ? "glass py-2" : "border border-transparent py-3",
            )}
          >
            {/* Brand */}
            <a
              href="#home"
              className="group flex shrink-0 items-center gap-2.5 rounded-full"
              aria-label="Back to top"
            >
              <span
                aria-hidden
                className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-1 via-brand-2 to-brand-3 font-bold text-accent-contrast shadow-elev-2 transition-transform duration-300 group-hover:rotate-6"
              >
                {profile.firstName[0]}
              </span>
              <span className="text-base font-semibold tracking-tight">
                {profile.firstName}
                <span className="text-accent-text">.</span>
              </span>
            </a>

            {/* Desktop links. Shown from `lg` rather than `xl` — at the old
                breakpoint every 13" laptop and tablet fell back to the
                hamburger drawer despite having room for the full bar. */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative block rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 xl:px-4 xl:text-sm",
                        isActive
                          ? "text-foreground"
                          : "text-muted hover:text-foreground",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          aria-hidden
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <a
                href={profile.resumeUrl}
                download
                className={cn(
                  buttonClass({ variant: "secondary", size: "sm" }),
                  "hidden sm:inline-flex",
                )}
              >
                <Download className="size-4" />
                Resume
              </a>
              <button
                ref={toggleRef}
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => (open ? close() : setOpen(true))}
                className="glass grid size-10 place-items-center rounded-full text-foreground transition-colors duration-300 hover:border-border-strong lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </motion.nav>
        </div>

        {/* Mobile drawer. Positioned with its own `container-page` so its
            gutters match the nav bar's exactly. */}
        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={close}
                className="fixed inset-0 -z-10 bg-background/70 backdrop-blur-sm lg:hidden"
              />
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
                className="container-page absolute inset-x-0 top-[4.5rem] lg:hidden"
              >
                <div
                  ref={drawerRef}
                  id="mobile-nav"
                  className="glass flex flex-col gap-1 rounded-2xl p-3"
                >
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-base font-medium text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href={profile.resumeUrl}
                    download
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonClass({ size: "lg" }),
                      "mt-2 w-full rounded-xl",
                    )}
                  >
                    <Download className="size-4" />
                    Download Resume
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}