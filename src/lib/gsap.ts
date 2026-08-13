/**
 * Lazy GSAP loader.
 *
 * GSAP + ScrollTrigger + SplitText are only needed for the effects Motion
 * cannot express — scrub, pinning, and per-line text splitting. Keeping them
 * behind a dynamic `import()` means they never enter the initial bundle, and
 * users who prefer reduced motion never download them at all: `loadGsap`
 * resolves to `null` for them.
 *
 * Enter/exit reveals are deliberately *not* in here. Those belong to Motion
 * (`ui/Reveal`), and running both engines against one element makes them
 * fight over `opacity` and `transform` — which is exactly the bug this
 * split-of-responsibility exists to prevent.
 *
 * The module promise is memoised so N callers share one network request and
 * one `registerPlugin` call.
 */

type GsapBundle = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  SplitText: typeof import("gsap/SplitText").SplitText;
};

let pending: Promise<GsapBundle> | null = null;

/** True when the browser can and should run scroll-driven animation. */
export function scrollFxEnabled() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function loadGsap(): Promise<GsapBundle | null> {
  if (!scrollFxEnabled()) return Promise.resolve(null);
  pending ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/SplitText"),
  ]).then(([core, st, split]) => {
    core.gsap.registerPlugin(st.ScrollTrigger, split.SplitText);
    // Ignore the mobile resize caused by URL-bar collapse so scrubbed and
    // pinned sections don't jump as the bar hides.
    st.ScrollTrigger.config({ ignoreMobileResize: true });
    return {
      gsap: core.gsap,
      ScrollTrigger: st.ScrollTrigger,
      SplitText: split.SplitText,
    };
  });
  return pending;
}