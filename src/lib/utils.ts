/** Tiny classnames joiner (no deps). Falsy values are skipped. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}