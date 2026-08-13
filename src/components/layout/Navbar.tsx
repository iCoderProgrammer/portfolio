"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { buttonClass } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLenis } from "@/providers/lenis-provider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const { scrollTo, stop, start } = useLenis();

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
  //
  // The observer tracks a *set* rather than assigning from each entry as it
  // arrives. The previous version only ever wrote `setActive` on the way in
  // and never cleared, so once a section had been visited its dot stayed lit
  // forever: scrolling back to the hero — which has no nav entry of its own —
  // left "Contact" marked as the current section. Sections leaving the band
  // now remove themselves, and with the set empty nothing is marked active.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const inView = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target.id);
          else inView.delete(e.target.id);
        }
        // Two sections can share the band mid-transition; the earlier one in
        // document order wins so the indicator never jumps backwards.
        setActive(ids.find((id) => inView.has(id)) ?? "");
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

  // Lock scrolling while the mobile drawer is open.
  //
  // `overflow: hidden` alone was not enough. Lenis does not scroll the
  // document by overflowing it — it listens for wheel and touch events and
  // writes a transform — so the page carried on moving behind the open
  // drawer. It has to be told to hold as well.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    stop();
    return () => {
      document.body.style.overflow = "";
      start();
    };
  }, [open, stop, start]);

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
            /* The bar condenses once the page moves: tighter padding, a
               closer top margin, a real edge and shadow. At the top of the
               hero it sits open and nearly frameless so it reads as part of
               the page rather than a chrome bar bolted over it.

               `scrolled` was already being computed by the sentinel observer
               above but was not referenced by anything — the nav carried the
               full glass treatment at every scroll position, so the observer
               ran for a value nothing consumed. */
            className={cn(
              "flex items-center justify-between rounded-full transition-all duration-300",
              scrolled
                ? "glass mt-2 border border-purple-500/20 px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_20px_rgba(168,85,247,0.15)] backdrop-blur-2xl sm:mt-3 sm:px-5"
                : "mt-3 border border-transparent bg-transparent px-4 py-2.5 sm:mt-4 sm:px-5",
            )}
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => {
                // Go through Lenis, not `window.scrollTo`. Both used to fire
                // — this handler *and* the provider's document-level anchor
                // listener — so a native smooth scroll and a Lenis scroll
                // raced each other to the top.
                e.preventDefault();
                scrollTo(0);
                window.history.pushState(null, "", "#home");
              }}
              className="group flex shrink-0 items-center gap-2.5 rounded-full"
              aria-label="Back to top"
            >
              <span
                aria-hidden
                className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-transform duration-300 group-hover:rotate-6 text-sm"
              >
                {profile.firstName[0]}
              </span>
              <span className="text-base font-bold tracking-tight text-foreground">
                {profile.firstName}
                <span className="text-purple-500 dark:text-purple-400">.</span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative flex flex-col items-center justify-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 xl:px-4 xl:text-sm",
                        isActive
                          ? "font-semibold text-foreground"
                          : "text-muted hover:text-foreground",
                      )}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          aria-hidden
                          layoutId="nav-active-dot"
                          className="absolute -bottom-1 size-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_#c084fc]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2.5">
              <Magnetic>
                <ThemeToggle />
              </Magnetic>
              <Magnetic className="hidden sm:inline-flex">
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] active:scale-95"
                >
                  <Download className="size-3.5" />
                  Resume
                </a>
              </Magnetic>
              <button
                ref={toggleRef}
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => (open ? close() : setOpen(true))}
                className="glass grid size-9 place-items-center rounded-full text-foreground transition-colors duration-300 hover:border-purple-400 lg:hidden"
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