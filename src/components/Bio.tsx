import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/ui/fade-in";

export function Bio() {
  const paragraphs = profile.bio.split("\n\n");

  return (
    <Section id="about">
      <FadeIn>
        <SectionHeading
          eyebrow="About Me"
          title="Bio"
          description="Engineer, architect, and technical lead — focused on craft, clarity, and dependable delivery."
        />
      </FadeIn>
      <FadeIn delay={0.1}>
        <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-border bg-card/50 p-8 text-muted-foreground leading-relaxed backdrop-blur-sm">
          <FadeInStagger className="space-y-5">
            {paragraphs.map((paragraph, idx) => (
              <FadeInStaggerItem key={idx}>
                <p>{paragraph}</p>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </FadeIn>
    </Section>
  );
}
