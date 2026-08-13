"use client";

import dynamic from "next/dynamic";

import { useWebGLEnabled } from "@/lib/useWebGLEnabled";

const AboutScene = dynamic(() => import("./AboutScene"), {
  ssr: false,
});

export function AboutBackdrop() {
  const { ref, enabled } = useWebGLEnabled<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {enabled && <AboutScene />}
      {/* Soft Center Text Protection Mask & Edge Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_85%)] opacity-80" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
