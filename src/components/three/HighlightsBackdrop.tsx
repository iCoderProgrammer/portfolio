"use client";

import dynamic from "next/dynamic";

import { useWebGLEnabled } from "@/lib/useWebGLEnabled";

const HighlightsScene = dynamic(() => import("./HighlightsScene"), {
  ssr: false,
});

export function HighlightsBackdrop() {
  const { ref, enabled } = useWebGLEnabled<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {enabled && <HighlightsScene />}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
