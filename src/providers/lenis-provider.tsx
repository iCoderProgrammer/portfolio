"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { loadGsap } from "@/lib/gsap";

interface LenisContextType {
  lenis: Lenis | null;
  scrollTo: (target: string | HTMLElement | number, options?: Parameters<Lenis["scrollTo"]>[1]) => void;
}

const LenisContext = createContext<LenisContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const useLenis = () => useContext(LenisContext);

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);

    let gsapTickerCb: ((time: number) => void) | null = null;
    let gsapRef: typeof import("gsap").gsap | null = null;

    // Synchronize Lenis smooth scroll with GSAP ScrollTrigger
    loadGsap().then((bundle) => {
      if (!bundle) return;
      const { gsap, ScrollTrigger } = bundle;
      gsapRef = gsap;

      lenis.on("scroll", ScrollTrigger.update);

      gsapTickerCb = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(gsapTickerCb);
      gsap.ticker.lagSmoothing(0);
    });

    // Handle internal anchor clicks smoothly with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement as HTMLElement, { offset: -20 });
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      if (gsapRef && gsapTickerCb) {
        gsapRef.ticker.remove(gsapTickerCb);
      }
      lenis.destroy();
    };
  }, []);

  const scrollTo = (target: string | HTMLElement | number, options?: Parameters<Lenis["scrollTo"]>[1]) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, options);
    } else if (typeof target === "string" && target.startsWith("#")) {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
