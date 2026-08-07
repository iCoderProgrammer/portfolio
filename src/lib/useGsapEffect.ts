"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";

type Bundle = NonNullable<Awaited<ReturnType<typeof loadGsap>>>;

/**
 * Runs a GSAP setup function against a scoped element, once the library has
 * finished loading, and tears everything it created back down on unmount.
 *
 * Two things make this safe rather than a plain `useEffect` with an import:
 *
 *   - `gsap.context(fn, scope)` records every tween and ScrollTrigger the
 *     callback creates, so `ctx.revert()` removes all of them plus any inline
 *     styles GSAP wrote. Hand-rolled cleanup reliably leaks a ScrollTrigger.
 *   - The load is async, so the component can unmount mid-flight. The
 *     `cancelled` flag stops a context being created against a dead node.
 *
 * Returns the ref to attach to the scope element.
 */
export function useGsapEffect<T extends HTMLElement>(
  setup: (bundle: Bundle, scope: T) => void,
) {
  const scopeRef = useRef<T>(null);
  // Kept in a ref so callers can pass an inline arrow without the setup
  // effect re-running — and tearing down and rebuilding every ScrollTrigger
  // it owns — on each render. Synced in its own effect rather than during
  // render, because a render can be discarded and must stay side-effect free.
  const setupRef = useRef(setup);
  useEffect(() => {
    setupRef.current = setup;
  });

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let cancelled = false;
    let ctx: ReturnType<Bundle["gsap"]["context"]> | undefined;

    loadGsap().then((bundle) => {
      // `null` means reduced motion — scroll effects are opt-out for those
      // users and the library was never fetched.
      if (!bundle || cancelled) return;
      ctx = bundle.gsap.context(() => setupRef.current(bundle, scope), scope);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return scopeRef;
}