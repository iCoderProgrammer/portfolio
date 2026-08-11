import { socials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";

const sizes = {
  sm: { box: "size-10", icon: "size-[18px]" },
  md: { box: "size-11", icon: "size-5" },
} as const;

/**
 * Social link icons with silky smooth magnetic hover physics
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
          <Magnetic strength={0.25}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={cn(
                "glass grid place-items-center rounded-full text-muted border border-purple-500/20 backdrop-blur-xl",
                "transition-all duration-300 ease-out",
                "hover:border-purple-400/80 hover:text-foreground hover:bg-purple-500/15 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] active:scale-95",
                s.box,
              )}
            >
              <social.icon className={cn(s.icon, "transition-transform duration-300 hover:scale-110")} />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}