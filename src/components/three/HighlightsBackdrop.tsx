"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const HighlightsScene = dynamic(() => import("./HighlightsScene"), {
  ssr: false,
});

export function HighlightsBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      const raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {canRenderWebGL && <HighlightsScene />}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
