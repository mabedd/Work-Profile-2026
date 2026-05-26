import { motion } from "motion/react";
import { OrgLogo } from "@/components/OrgLogo";
import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { FadeIn } from "@/components/ui/fade-in";

export function Education() {
  return (
    <Section id="education">
      <FadeIn>
        <SectionHeading
          eyebrow="Academics"
          title="Education"
          description="Combining engineering depth with strategic IT governance."
        />
      </FadeIn>
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {profile.education.map((edu, idx) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:border-accent/50"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
            <div className="relative z-10">
              {edu.logo && (
                <OrgLogo
                  src={edu.logo}
                  alt={edu.institution}
                  size="lg"
                  className="mb-5 bg-background/80"
                />
              )}
              <p className="text-xs font-medium uppercase tracking-wider text-accent">
                {edu.period}
              </p>
              <h3 className="mt-2 text-lg font-bold text-foreground">{edu.degree}</h3>
              <p className="mt-1 text-sm font-medium text-foreground/80">
                {edu.institution}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{edu.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
