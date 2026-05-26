import { resolveBrandIcon, type BrandIconSlug } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";

export function BrandIcon({
  slug,
  className,
  title,
  colored = true,
}: {
  slug: BrandIconSlug | string;
  className?: string;
  title?: string;
  /** When false, uses currentColor instead of brand hex. */
  colored?: boolean;
}) {
  const resolved = resolveBrandIcon(slug);
  if (!resolved) return null;

  if (resolved.kind === "lucide" && resolved.lucide) {
    const Icon = resolved.lucide;
    return (
      <Icon
        className={cn("shrink-0 text-accent", className)}
        strokeWidth={2}
        aria-hidden={title ? undefined : true}
        aria-label={title}
      />
    );
  }

  const icon =
    resolved.kind === "custom"
      ? resolved.custom
      : resolved.kind === "simple"
        ? resolved.simple
        : null;

  if (!icon) return null;

  const label = title ?? icon.title;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label={label}
    >
      <title>{label}</title>
      <path
        d={icon.path}
        fill={colored ? `#${icon.hex}` : "currentColor"}
      />
    </svg>
  );
}
