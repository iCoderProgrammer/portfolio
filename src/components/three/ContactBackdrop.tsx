"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ContactScene = dynamic(() => import("./ContactScene"), {
  ssr: false,
});

export function ContactBackdrop() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      const raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {canRenderWebGL && <ContactScene />}
      <div className="absolute inset-y-0 right-0 w-full lg:w-2/3 bg-gradient-to-l from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
