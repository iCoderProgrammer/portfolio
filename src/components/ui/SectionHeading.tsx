"use client";

import { motion } from "motion/react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Consistent section header: eyebrow label, display title, optional lead.
 *
 * The eyebrow is a bare uppercase label with a short accent rule rather
 * than the glass pill it used to be — ten identical glass pills down
 * the page was a big part of why every section looked the same.
 *
 * `id` is required so the owning `<section>` can point at it with
 * `aria-labelledby`, giving screen-reader users a real landmark name.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <motion.div
      variants={staggerContainer(0.07)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <motion.span
        variants={fadeUp}
        className="eyebrow inline-flex items-center gap-2.5"
      >
        <span
          aria-hidden
          className="h-px w-6 bg-gradient-to-r from-transparent to-brand-2"
        />
        {eyebrow}
        {centered && (
          <span
            aria-hidden
            className="h-px w-6 bg-gradient-to-l from-transparent to-brand-2"
          />
        )}
      </motion.span>

      <motion.h2
        id={id}
        variants={fadeUp}
        className="mt-5 max-w-3xl text-balance text-h2 font-semibold"
      >
        {title}
      </motion.h2>

      {lead && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "mt-5 max-w-2xl text-pretty text-lead text-muted",
            centered && "mx-auto",
          )}
        >
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}