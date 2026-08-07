"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/**
 * Decides whether this device should run the WebGL hero and, if so, loads it.
 *
 * `next/dynamic` only fetches the chunk when the component actually renders,
 * and `HeroScene` is not rendered until the probe below passes on the client.
 * So a phone, a low-core laptop, a Save-Data connection, or a visitor who
 * prefers reduced motion never downloads three.js at all — the ~120 kB is
 * spent only where it will look good and hold frame rate.
 *
 * The CSS layer underneath always renders, on every device and during the
 * chunk fetch, so the hero is never a blank rectangle.
 */

const HeroScene = dynamic(() => import("./HeroScene"), {
  // Depends on WebGL and window size; there is nothing meaningful to render
  // on the server, and prerendering it would only add markup to the HTML.
  ssr: false,
});

type NetworkInfo = { saveData?: boolean };
type CapabilityNavigator = Navigator & {
  deviceMemory?: number;
  connection?: NetworkInfo;
};

function deviceCanRunWebGL() {
  const nav = navigator as CapabilityNavigator;

  const matches = (q: string) => window.matchMedia(q).matches;

  // Phones and touch tablets: the fill cost of a full-viewport additive
  // point pass is exactly what tanks their frame rate and battery.
  if (!matches("(min-width: 768px)")) return false;
  if (!matches("(pointer: fine)")) return false;
  // The scene is continuous ambient motion with no pause control, so it has
  // no business rendering for someone who asked for reduced motion.
  if (matches("(prefers-reduced-motion: reduce)")) return false;

  if (nav.connection?.saveData) return false;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency < 4)
    return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;

  // Probe an actual context rather than trusting feature strings — a driver
  // blocklist can refuse one on a machine that otherwise looks capable.
  // Discarded immediately; HeroScene creates its own.
  const probe = document.createElement("canvas");
  const gl = probe.getContext("webgl2");
  if (!gl) return false;
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

export function HeroBackdrop() {
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Deferred to idle so the probe (and the chunk request it triggers) never
    // competes with hydration or the LCP paint of the headline.
    const schedule =
      window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;

    const id = schedule(() => {
      if (!cancelled && deviceCanRunWebGL()) setWebgl(true);
    });

    return () => {
      cancelled = true;
      cancel(id as number);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* Always-on CSS layer: the grid and two soft halos. This is the whole
          backdrop on mobile and the placeholder while the WebGL chunk loads. */}
      <div className="absolute inset-0 bg-grid" />
      <div className="bg-halo animate-aurora absolute -left-1/4 -top-1/3 h-[70rem] w-[70rem] opacity-70" />
      <div className="bg-halo animate-float absolute -right-1/4 top-0 h-[55rem] w-[55rem] opacity-50" />

      {webgl && <HeroScene />}

      {/* Fade the whole field into the page below. */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}