"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically load the Three.js 3D WebGL Canvas Scene
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
});

export function HeroBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    // Enable WebGL 3D scene on fine-pointer / capable devices
    if (window.matchMedia("(pointer: fine)").matches) {
      const raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Dynamic 3D WebGL Three.js Scene: 3D Animated Circle/Orb, Rings & Particles */}
      {canRenderWebGL && <HeroScene />}

      {/* Ambient Text Protection Gradient Masks */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}