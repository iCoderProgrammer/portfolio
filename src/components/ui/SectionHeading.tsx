"use client";

import { motion } from "motion/react";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Consistent section header: small eyebrow label, big gradient title,
 * optional lead paragraph. Centered by default.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted">
        <span className="size-1.5 rounded-full bg-brand-2" />
        {eyebrow}
      </span>
      <h2 className="max-w-2xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {lead}
        </p>
      )}
    </motion.div>
  );
}