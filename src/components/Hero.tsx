import { motion } from "motion/react";
import { Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Spotlight, TextGenerateEffect, MovingBorder } from "@/components/ui/spotlight";

export function Hero() {
  return (
    <header className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <BackgroundBeams />
      <Spotlight />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-20 text-center md:flex-row md:items-center md:text-left md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative shrink-0"
        >
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent/60 to-primary/60 blur-lg" />
          <img
            src={profile.image}
            alt={profile.name}
            className="relative h-40 w-40 rounded-full border-4 border-card object-cover shadow-2xl md:h-52 md:w-52"
          />
        </motion.div>

        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-2 text-sm font-medium uppercase tracking-widest text-accent"
          >
            Work Profile
          </motion.p>

          <TextGenerateEffect
            words={profile.name}
            className="text-4xl md:text-5xl lg:text-6xl text-foreground"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-lg font-medium text-accent md:text-xl"
          >
            {profile.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-4 text-base text-muted-foreground md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <a href="#contact">
              <MovingBorder containerClassName="cursor-pointer">
                Get in touch →
              </MovingBorder>
            </a>
            <a
              href="#experience"
              className="rounded-full border border-border px-6 py-2 text-sm font-medium transition hover:border-accent/50 hover:bg-muted"
            >
              View experience
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground md:justify-start"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              {profile.email}
            </span>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
