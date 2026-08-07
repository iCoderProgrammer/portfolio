/**
 * Lazy GSAP loader.
 *
 * GSAP + ScrollTrigger are ~36 kB gz and are only needed for the three
 * scrub/pin effects that Motion cannot express (Motion has no pinning and
 * no shared scrub timeline). Keeping them behind a dynamic `import()` means
 * they never enter the initial bundle, and users who prefer reduced motion
 * never download them at all — `loadGsap` resolves to `null` for them.
 *
 * The module promise is memoised so N callers share one network request and
 * one `registerPlugin` call.
 */

type GsapBundle = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let pending: Promise<GsapBundle> | null = null;

/** True when the browser can and should run scroll-driven animation. */
export function scrollFxEnabled() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function loadGsap(): Promise<GsapBundle | null> {
  if (!scrollFxEnabled()) return Promise.resolve(null);
  pending ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
    ([core, st]) => {
      core.gsap.registerPlugin(st.ScrollTrigger);
      // The page scrolls the document, and `html { scroll-behavior: smooth }`
      // is already set globally — tell ScrollTrigger to ignore the mobile
      // resize caused by URL-bar collapse so pinned sections don't jump.
      st.ScrollTrigger.config({ ignoreMobileResize: true });
      return { gsap: core.gsap, ScrollTrigger: st.ScrollTrigger };
    },
  );
  return pending;
}