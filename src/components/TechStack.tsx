import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { InfiniteMovingCards } from "@/components/ui/aceternity";
import { FadeIn } from "@/components/ui/fade-in";

export function TechStack() {
  return (
    <Section id="stack">
      <FadeIn>
        <SectionHeading
          eyebrow="Technologies"
          title="Tech Stack"
          description="Frameworks, languages, and platforms I work with daily."
        />
      </FadeIn>
      <FadeIn delay={0.1}>
        <InfiniteMovingCards
        items={profile.techStack}
        direction="left"
        speed="slow"
      />
      <InfiniteMovingCards
        items={[...profile.techStack].reverse()}
        direction="right"
        speed="slow"
        className="mt-4"
        />
      </FadeIn>
    </Section>
  );
}
