"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AboutScene = dynamic(() => import("./AboutScene"), {
  ssr: false,
});

export function AboutBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      const raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {canRenderWebGL && <AboutScene />}
      {/* Soft Center Text Protection Mask & Edge Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_85%)] opacity-80" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
