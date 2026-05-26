import { motion } from "motion/react";
import { OrgLogo } from "@/components/OrgLogo";
import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { FadeIn } from "@/components/ui/fade-in";

export function Certifications() {
  return (
    <Section id="certifications">
      <FadeIn>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Industry-recognized credentials across project delivery, service management, and cloud."
        />
      </FadeIn>
      <motion.div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {profile.certificates.map((cert, idx) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-6 transition hover:border-accent/50"
          >
            <OrgLogo src={cert.logo} alt={cert.issuer} size="lg" />
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground">{cert.name}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
