import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { BentoGrid, BentoGridItem } from "@/components/ui/aceternity";
import { FadeIn } from "@/components/ui/fade-in";
import { skillIcons } from "@/lib/skill-icons";

export function Skills() {
  return (
    <Section id="skills" className="bg-muted/30">
      <FadeIn>
        <SectionHeading
          eyebrow="Expertise"
          title="Skills"
          description="Technical depth, delivery leadership, and the tools that power modern platforms."
        />
      </FadeIn>
      <FadeIn delay={0.12}>
        <BentoGrid>
        {profile.skills.map((category, idx) => (
          <BentoGridItem
            key={category.title}
            title={category.title}
            icon={skillIcons[category.icon]}
            className={idx === 0 || idx === 3 ? "md:col-span-1" : undefined}
          >
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground transition hover:border-accent/40 hover:text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </BentoGridItem>
        ))}
        </BentoGrid>
      </FadeIn>
    </Section>
  );
}
