import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: { name: string; logo: string; category: string }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;

    const scrollerContent = Array.from(scrollerRef.current.children);
    scrollerContent.forEach((item) => {
      scrollerRef.current?.appendChild(item.cloneNode(true));
    });

    if (direction === "left") {
      containerRef.current.style.setProperty("--animation-direction", "forwards");
    } else {
      containerRef.current.style.setProperty("--animation-direction", "reverse");
    }

    const duration = speed === "fast" ? "25s" : speed === "normal" ? "40s" : "80s";
    containerRef.current.style.setProperty("--animation-duration", duration);
    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {items.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            className="relative w-[180px] max-w-full shrink-0 rounded-2xl border border-border bg-card/80 backdrop-blur-sm px-6 py-5"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <img
                src={item.logo}
                alt={item.name}
                className="h-10 w-10 object-contain"
                loading="lazy"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.category}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  icon: Icon,
  children,
}: {
  className?: string;
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_-10px] hover:shadow-accent/20",
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
      <div className="relative z-10">
        <div className="mb-3 flex items-center gap-2">
          {Icon && (
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
              <Icon className="h-4 w-4 text-accent" strokeWidth={2} />
            </span>
          )}
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Timeline({
  data,
}: {
  data: {
    title: string;
    content: ReactNode;
  }[];
}) {
  return (
    <div className="relative mx-auto w-full max-w-6xl">
      {data.map((item, index) => (
        <div key={index} className="relative flex gap-6 pb-10 md:gap-10 md:pb-16">
          <div className="sticky top-24 z-10 flex w-24 shrink-0 flex-col items-center self-start md:w-36">
            <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-accent via-border to-transparent" />
            <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_12px] shadow-accent/40">
              <div className="h-2 w-2 rounded-full bg-accent" />
            </div>
            <h3 className="relative z-10 mt-3 text-center text-sm font-bold leading-snug text-foreground md:text-base">
              {item.title}
            </h3>
          </div>
          <div className="relative min-w-0 flex-1 pt-0.5">{item.content}</div>
        </div>
      ))}
    </div>
  );
}
