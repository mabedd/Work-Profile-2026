import { cn } from "@/lib/utils";

type OrgLogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<
  OrgLogoSize,
  { box: string; image: string; padding: string }
> = {
  sm: {
    box: "h-14 w-14",
    image: "max-h-11 max-w-11",
    padding: "p-1.5",
  },
  md: {
    box: "h-16 w-16",
    image: "max-h-14 max-w-14",
    padding: "p-2",
  },
  lg: {
    box: "h-20 w-20",
    image: "max-h-[4.5rem] max-w-[4.5rem]",
    padding: "p-2.5",
  },
};

export function OrgLogo({
  src,
  alt,
  size = "md",
  className,
}: {
  src: string;
  alt: string;
  size?: OrgLogoSize;
  className?: string;
}) {
  const sizes = sizeClasses[size];

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl border border-border bg-muted/40",
        sizes.box,
        sizes.padding,
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        className={cn("h-full w-full object-contain", sizes.image)}
      />
    </div>
  );
}
