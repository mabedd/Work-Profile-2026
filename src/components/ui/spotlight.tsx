import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type SpotlightProps = {
  className?: string;
};

export function Spotlight({ className }: SpotlightProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className="animate-spotlight pointer-events-none absolute -top-40 left-0 h-[169%] w-[138%] opacity-0 md:-top-20 md:left-20 lg:left-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, var(--accent), transparent)",
        }}
      />
    </div>
  );
}

export function TextGenerateEffect({
  words,
  className,
}: {
  words: string;
  className?: string;
}) {
  const tokens = words.split(" ");

  return (
    <motion.div className={cn("font-bold", className)}>
      {tokens.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

export function MovingBorder({
  children,
  className,
  containerClassName,
  borderClassName,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  borderClassName?: string;
}) {
  return (
    <div className={cn("relative p-[1px] overflow-hidden rounded-full", containerClassName)}>
      <motion.div
        className={cn(
          "absolute inset-[-1000%] animate-shimmer bg-[conic-gradient(from_90deg_at_50%_50%,var(--accent)_0%,transparent_50%,var(--accent)_100%)]",
          borderClassName,
        )}
        style={{ backgroundSize: "200% 100%" }}
      />
      <div
        className={cn(
          "relative z-10 flex items-center justify-center rounded-full bg-card px-6 py-2 text-sm font-medium",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
