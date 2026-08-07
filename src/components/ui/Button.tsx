import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap " +
  "transition-[transform,background-color,border-color,color,box-shadow] duration-300 " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  /* Filled accent. `text-accent-contrast` rather than a hardcoded white:
     on dark ground the accents are lifted, so white type on them only
     reached 2.5:1. The token flips to dark ink there. */
  primary:
    "bg-gradient-to-r from-brand-1 via-brand-2 to-brand-3 text-accent-contrast " +
    "shadow-elev-2 hover:shadow-elev-3",
  /* Glass, for the second-priority action beside a primary. */
  secondary: "glass text-foreground hover:border-border-strong",
  /* Text-only, for the third action — no box, so it never competes. */
  ghost: "text-muted hover:bg-surface-2 hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

/** Shared class string, for the cases that must render a raw element. */
export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

/**
 * One button style for the whole site. Renders an `<a>` when `href` is
 * passed and a `<button>` otherwise, so links and actions can never
 * drift apart visually the way the hero CTA and the contact submit had
 * (identical role, different radius and height).
 */
export function Button(
  props: CommonProps & Omit<ComponentProps<"button">, "className" | "children">,
): React.JSX.Element;
export function Button(
  props: CommonProps &
    Omit<ComponentProps<"a">, "className" | "children"> & { href: string },
): React.JSX.Element;
export function Button({
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & Record<string, unknown>) {
  const cls = buttonClass({ variant, size, className });

  if (typeof rest.href === "string") {
    return (
      <a {...(rest as ComponentProps<"a">)} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      {...(rest as ComponentProps<"button">)}
      className={cls}
    >
      {children}
    </button>
  );
}