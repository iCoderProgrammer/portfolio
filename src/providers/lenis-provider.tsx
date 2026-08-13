"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { loadGsap } from "@/lib/gsap";

type ScrollToOptions = Parameters<Lenis["scrollTo"]>[1];

/**
 * Only behaviour is exposed, never the instance itself.
 *
 * The context used to publish the `Lenis` object through `useState`, which
 * re-rendered every consumer of the provider the moment scrolling initialised
 * — and no component ever read it. Handing out three stable callbacks instead
 * means this context value never changes identity for the life of the page.
 */
interface LenisContextType {
  scrollTo: (target: string | HTMLElement | number, options?: ScrollToOptions) => void;
  /** Freeze the page behind a modal layer. No-op when Lenis is inactive. */
  stop: () => void;
  /** Release a `stop()`. */
  start: () => void;
}

const LenisContext = createContext<LenisContextType>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export const useLenis = () => useContext(LenisContext);

/**
 * Distance an anchor target must clear to sit below the fixed header.
 *
 * Read from `html { scroll-padding-top }` rather than hardcoded: that
 * property is already the site's single source of truth for the header
 * offset, but it only governs *native* scrolling. Lenis drives the scroll
 * itself, so the browser never applies it and anchor jumps landed with the
 * section title tucked underneath the navbar.
 */
function headerOffset() {
  const padding = getComputedStyle(document.documentElement).scrollPaddingTop;
  const parsed = Number.parseFloat(padding);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Lenis honours `prefers-reduced-motion` itself, but bail before
    // constructing it at all: no instance means no wheel listeners, no RAF,
    // and native scrolling is left completely untouched.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      // Ease-out exponential: quick to respond to the wheel, settles softly.
      // Shorter than the previous 1.2s, which trailed the pointer far enough
      // to read as scroll-jacking on a trackpad.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let gsapTickerCb: ((time: number) => void) | null = null;
    let gsapRef: typeof import("gsap").gsap | null = null;

    // Drive Lenis from GSAP's ticker so both run on one RAF, and feed every
    // Lenis frame back into ScrollTrigger — otherwise ScrollTrigger reads
    // native scroll position, which lags the smoothed one.
    loadGsap().then((bundle) => {
      if (!bundle || lenisRef.current !== lenis) return;
      const { gsap, ScrollTrigger } = bundle;
      gsapRef = gsap;

      lenis.on("scroll", ScrollTrigger.update);

      gsapTickerCb = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(gsapTickerCb);
      gsap.ticker.lagSmoothing(0);
      // Triggers registered before Lenis was wired measured against a
      // document that had not settled yet.
      ScrollTrigger.refresh();
    });

    // Route in-page anchor clicks through Lenis, offset so the target clears
    // the fixed header.
    const handleAnchorClick = (e: MouseEvent) => {
      // Let the browser handle modified clicks (new tab, download, etc).
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href?.startsWith("#") || href.length < 2) return;

      const targetElement = document.querySelector(href);
      if (!targetElement) return;

      e.preventDefault();
      // `force` because the mobile drawer calls `stop()` while it is open and
      // the links inside it are exactly these anchors. Closing the drawer
      // restores Lenis on the *next* render, which lands after this handler,
      // so without `force` a tap on a drawer link scrolled nowhere at all.
      lenis.scrollTo(targetElement as HTMLElement, {
        offset: -headerOffset(),
        force: true,
      });
      window.history.pushState(null, "", href);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      if (gsapRef && gsapTickerCb) {
        gsapRef.ticker.remove(gsapTickerCb);
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, options?: ScrollToOptions) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { offset: -headerOffset(), ...options });
        return;
      }
      // Reduced motion, or before Lenis has mounted: native scrolling still
      // works, and `scroll-padding-top` supplies the same offset.
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [],
  );

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  const value = useMemo(() => ({ scrollTo, stop, start }), [scrollTo, stop, start]);

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}