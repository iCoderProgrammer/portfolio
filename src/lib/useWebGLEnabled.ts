"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decides whether a section should mount its decorative WebGL scene, and
 * hands back the ref to attach to the layer that holds it.
 *
 * Every section backdrop used to answer this with its own copy of a
 * `pointer: fine` check, which got three things wrong:
 *
 *   - it ignored `prefers-reduced-motion`, so a user who had asked the whole
 *     site to hold still still got eight continuously animating scenes;
 *   - a fine pointer says "this is a mouse", not "this GPU can afford a
 *     particle system" — a low-core laptop passed the test;
 *   - it mounted on load regardless of position, so all eight scenes fetched
 *     their chunk and allocated a WebGL context while the reader was still
 *     looking at the hero. Each context holds GPU memory whether or not its
 *     render loop is running, and browsers cap how many may exist at once.
 *
 * Scenes mount once the section is within a viewport's reach and then stay
 * mounted: tearing a context down and rebuilding it on every scroll reversal
 * costs far more than keeping an idle one, and the scenes already park their
 * own render loops when off screen.
 *
 * Returns `false` on the server and on the first client render, so a scene is
 * only ever mounted from an effect and never affects hydration.
 */
export function useWebGLEnabled<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // `hardwareConcurrency` is the only power hint that is both standard and
    // widely implemented. Four cores is the floor at which a second render
    // pass (the hero orb's `transmission` material) stops costing frames.
    const enoughCores = (navigator.hardwareConcurrency ?? 8) >= 4;

    let observer: IntersectionObserver | undefined;

    const capable = () => fine.matches && !reduce.matches && enoughCores;

    const sync = () => {
      observer?.disconnect();
      observer = undefined;

      if (!capable()) {
        setEnabled(false);
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          setEnabled(true);
          // One-shot: nothing left to watch once the scene is up.
          observer?.disconnect();
          observer = undefined;
        },
        { rootMargin: "100% 0px" },
      );
      observer.observe(host);
    };

    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);

    return () => {
      observer?.disconnect();
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return { ref, enabled };
}
