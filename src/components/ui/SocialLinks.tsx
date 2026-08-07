import { socials } from "@/lib/data";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { box: "size-10", icon: "size-[18px]" },
  md: { box: "size-11", icon: "size-5" },
} as const;

/**
 * The social icon row. Was copy-pasted into Hero, Footer, and Contact
 * at three different sizes with three slightly different hover states;
 * now one component with a size prop.
 */
export function SocialLinks({
  size = "sm",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={cn(
              "glass grid place-items-center rounded-full text-muted",
              "transition-[transform,color,border-color] duration-300",
              "hover:-translate-y-1 hover:border-border-strong hover:text-foreground",
              s.box,
            )}
          >
            <social.icon className={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}