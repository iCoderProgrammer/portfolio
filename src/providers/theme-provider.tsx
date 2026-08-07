"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import type { ComponentProps } from "react";

export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemeProvider>) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {/* `reducedMotion="user"` makes every Motion animation on the site
          honour `prefers-reduced-motion`: transforms and layout animations
          are skipped, opacity still cross-fades so nothing pops in blank.

          The CSS-only `@media (prefers-reduced-motion)` block in globals.css
          could never reach these — Motion drives transforms from JS via the
          Web Animations API, so `transition-duration: 0.001ms !important`
          had no effect on any reveal, stagger, counter, or drawer. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </NextThemeProvider>
  );
}