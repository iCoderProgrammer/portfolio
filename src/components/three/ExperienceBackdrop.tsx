"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ExperienceScene = dynamic(() => import("./ExperienceScene"), {
  ssr: false,
});

export function ExperienceBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      const raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {canRenderWebGL && <ExperienceScene />}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_90%)] opacity-70" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
