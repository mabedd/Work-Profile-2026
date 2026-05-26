import { motion } from "motion/react";
import { ArrowDown, Compass, ShieldCheck, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

const pillars: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Zap,
    title: "Build",
    description: "Full-stack delivery — APIs, frontends, and cloud-native services.",
  },
  {
    icon: Compass,
    title: "Architect",
    description: "Solution design with clear boundaries, interoperability, and scale in mind.",
  },
  {
    icon: Users,
    title: "Lead",
    description: "Technical leadership, mentoring, and alignment across teams.",
  },
  {
    icon: ShieldCheck,
    title: "Ship",
    description: "Reliable releases, observability, and systems teams can depend on.",
  },
];

function CrackDivider() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center py-6">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-right bg-gradient-to-l from-accent/80 to-transparent"
      />
      <motion.div
        initial={{ scale: 0, rotate: -45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.15 }}
        className="relative z-10 mx-4 flex h-14 w-14 items-center justify-center"
      >
        <span className="absolute inset-0 rounded-xl border border-accent/40 bg-accent/10 blur-sm" />
        <span className="absolute inset-0 animate-pulse rounded-xl border border-accent/30" />
        <Zap className="relative h-6 w-6 text-accent" strokeWidth={1.75} />
      </motion.div>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-left bg-gradient-to-r from-accent/80 to-transparent"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="pointer-events-none absolute left-1/2 top-full h-16 w-px -translate-x-1/2 bg-gradient-to-b from-accent/50 to-transparent"
      />
    </div>
  );
}

function FloatingOrb({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
      viewport={{ once: true }}
      transition={{
        opacity: { delay, duration: 0.8 },
        scale: { delay, duration: 0.8 },
        y: { duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay: delay + 0.8 },
      }}
      className={cn(
        "pointer-events-none absolute rounded-full bg-accent/20 blur-3xl",
        className,
      )}
    />
  );
}

export function FeatureBridge() {
  return (
    <section
      id="highlights"
      className="relative scroll-mt-24 overflow-hidden border-y border-border/60 bg-gradient-to-b from-background via-muted/20 to-background px-4 py-24 md:px-6"
    >
      <FloatingOrb className="left-[8%] top-12 h-48 w-48" delay={0} />
      <FloatingOrb className="right-[10%] bottom-8 h-56 w-56" delay={0.4} />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn className="text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            In the middle of it all
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Where engineering meets impact
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A quick pulse on how I work — from design to delivery, with animation and
            craft woven through the journey.
          </p>
        </FadeIn>

        <CrackDivider />

        <FadeInStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <FadeInStaggerItem key={pillar.title}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm"
                >
                  <motion.div
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/15 blur-2xl"
                    initial={{ opacity: 0.4 }}
                    whileHover={{ opacity: 0.9, scale: 1.2 }}
                  />
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </motion.div>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>

        <FadeIn delay={0.2} className="mt-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/40 px-6 py-8 text-center backdrop-blur-md md:px-12"
          >
            <motion.div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,var(--accent)_50%,transparent_75%)] opacity-[0.07]"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            <p className="relative text-lg font-medium text-foreground md:text-xl">
              Software that scales. Teams that align. Outcomes that last.
            </p>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent transition hover:underline"
            >
              Read the full story
              <ArrowDown className="h-4 w-4" />
            </motion.a>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
