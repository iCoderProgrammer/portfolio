"use client";

import dynamic from "next/dynamic";

import { useWebGLEnabled } from "@/lib/useWebGLEnabled";

const ContactScene = dynamic(() => import("./ContactScene"), {
  ssr: false,
});

export function ContactBackdrop() {
  const { ref, enabled } = useWebGLEnabled<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {enabled && <ContactScene />}
      <div className="absolute inset-y-0 right-0 w-full lg:w-2/3 bg-gradient-to-l from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-background" />
    </div>
  );
}
