import { cn } from "@/lib/utils";
import type { IconType } from "@/lib/data";

const sizes = {
  sm: { box: "size-9 rounded-lg", icon: "size-[18px]" },
  md: { box: "size-11 rounded-xl", icon: "size-5" },
  lg: { box: "size-12 rounded-2xl", icon: "size-[22px]" },
} as const;

/**
 * The tinted, ringed square that sits above a card title. This exact
 * markup was copy-pasted into five sections; one component keeps the
 * tint, ring, and hover behaviour in sync.
 *
 * `hover` opts into the lift/rotate — only pass it when the tile lives
 * inside a `group` that the user can actually interact with.
 */
export function IconTile({
  icon: Icon,
  size = "lg",
  hover = false,
  className,
}: {
  icon: IconType;
  size?: keyof typeof sizes;
  hover?: boolean;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center",
        s.box,
        "bg-gradient-to-br from-brand-1/12 to-brand-3/12 text-accent-text",
        "ring-1 ring-inset ring-border",
        hover &&
          "transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
        className,
      )}
    >
      <Icon className={s.icon} />
    </span>
  );
}