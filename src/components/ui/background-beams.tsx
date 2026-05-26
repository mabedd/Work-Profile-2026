import { cn } from "@/lib/utils";

export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-border/40"
            />
          </pattern>
          <radialGradient id="beam-gradient" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="url(#beam-gradient)" />
      </svg>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute h-px w-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          style={{
            top: `${15 + i * 14}%`,
            left: `${i % 2 === 0 ? "0" : "50%"}`,
            transform: `rotate(${i % 2 === 0 ? -12 : 12}deg)`,
          }}
        />
      ))}
    </div>
  );
}
